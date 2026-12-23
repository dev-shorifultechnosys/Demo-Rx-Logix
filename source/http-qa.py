"""Local preview smoke test; run from any directory. Uses an isolated loopback server."""
import urllib.request, urllib.error, subprocess, time, json, pathlib, os
root=pathlib.Path(__file__).resolve().parent.parent
port='18172';base='http://127.0.0.1:'+port
proc=subprocess.Popen(['node','source/serve.mjs'],cwd=root,env={**os.environ,'PORT':port},stdout=subprocess.DEVNULL)
count=0
try:
 for _ in range(20):
  try:
   with urllib.request.urlopen(base+'/',timeout=.5):break
  except Exception:time.sleep(.15)
 def req(route,status=200,headers=None):
  global count
  try:r=urllib.request.urlopen(urllib.request.Request(base+route,headers=headers or {}),timeout=5)
  except urllib.error.HTTPError as e:r=e
  with r:
   blob=r.read();assert r.status==status,(route,r.status,status);count+=1;return r.headers,blob
 pages=list(root.rglob('index.html'))
 for p in pages:
  path=p.parent.relative_to(root).as_posix()
  _,clean=req('/' if path=='.' else '/'+path+'/')
  _,explicit=req('/'+p.relative_to(root).as_posix())
  assert clean==explicit==p.read_bytes(),p
 assets=[p for p in (root/'assets').rglob('*') if p.is_file()]
 for p in assets:
  _,b=req('/'+p.relative_to(root).as_posix());assert b==p.read_bytes(),p
 for f,typ in [('brand.mp4','video/mp4'),('brand-fallback.webm','video/webm')]:
  headers,b=req('/assets/media/'+f,206,{'Range':'bytes=100-199'})
  assert len(b)==100 and headers['Content-Type']==typ and b==(root/'assets/media'/f).read_bytes()[100:200]
  req('/assets/media/'+f,416,{'Range':'bytes=99999999999-'})
 for path in ['/source/build.mjs','/docs/QA-REPORT.md','/source/']:req(path,403)
 for path in ['/missing-route/','/ja/missing-route/']:req(path,404)
 report={'status':'PASS','requests':count,'pages':len(pages),'assets':len(assets),'video_ranges':'MP4 and WebM: PASS','missing_and_private_routes':'PASS'}
 print(json.dumps(report,indent=2));(root/'docs/http-qa.json').write_text(json.dumps(report,indent=2)+'\n')
finally:proc.terminate();proc.wait()
