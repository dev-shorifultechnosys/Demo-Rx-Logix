from pathlib import Path
from lxml import html
from urllib.parse import urlsplit, unquote
import json,re
root=Path(__file__).resolve().parents[1]
files=sorted(root.rglob('index.html'))
errors=[]; links=0; image_count=0; anchors=0
for file in files:
 doc=html.parse(str(file))
 path=file.relative_to(root)
 # Internal references and media, including alternate pages.
 for el in doc.xpath('//*[@href or @src or @poster or @srcset]'):
  refs=[]
  for a in ['href','src','poster']:
   if el.get(a):refs.append(el.get(a))
  if el.get('srcset'):refs.extend(x.strip().split()[0] for x in el.get('srcset').split(','))
  for ref in refs:
   u=urlsplit(ref)
   if u.scheme or u.netloc:continue
   links+=1
   dest=(file.parent/unquote(u.path)).resolve() if u.path else file
   if dest.is_dir():errors.append([str(path),ref,'directory link breaks file:// navigation']);continue
   if not dest.exists():errors.append([str(path),ref,'missing']);continue
   if u.fragment and dest.suffix=='.html':
    anchors+=1
    target=html.parse(str(dest)); ok=bool(target.xpath('//*[@id=$id]',id=u.fragment))
    if not ok:errors.append([str(path),ref,'missing fragment'])
 for img in doc.xpath('//img'):
  image_count+=1
  if img.get('alt') is None:errors.append([str(path),img.get('src'),'missing alt'])
 if len(doc.xpath('//h1'))!=1:errors.append([str(path),'h1','not one'])
 if len(doc.xpath('//nav[contains(@class,"desktop-nav")]/button'))!=5:errors.append([str(path),'navigation','not five'])
 if len(doc.xpath('//*[@id="menu-platform"]//*[contains(@class,"product-menu")]//a'))!=14:errors.append([str(path),'platform menu','not fourteen'])
 ids=[x.get('id') for x in doc.xpath('//*[@id]')]
 if len(ids)!=len(set(ids)):errors.append([str(path),'ids','duplicate'])
 if len(doc.xpath('//link[@rel="alternate"]'))!=2:errors.append([str(path),'hreflang','missing'])
result={'routes':len(files),'english':sum('ja' not in f.relative_to(root).parts[:1] for f in files),'japanese':sum('ja' in f.relative_to(root).parts[:1] for f in files),'internal_reference_checks':links,'anchor_checks':anchors,'images_with_alt_checked':image_count,'errors':errors,'browser_matrix':'NOT RUN: browser binary unavailable; cloud browser refused file protocol and local server connection.'}
(root/'docs'/'static-qa.json').write_text(json.dumps(result,indent=2))
print(json.dumps(result,indent=2))
if errors:raise SystemExit(1)
