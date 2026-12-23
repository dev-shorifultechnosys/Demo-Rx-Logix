"""V19 static source/media integrity regression, not browser visual QA."""
from pathlib import Path
from collections import Counter
from urllib.parse import urlsplit, parse_qs, unquote
from lxml import html
from PIL import Image
import json
root=Path(__file__).resolve().parent.parent
prior=root.parent/'RxLogix-V18'
actual={
 'pv-case-management':'official/case-poster.webp',
 'pv-reports':'official/report-poster.webp',
 'pv-signal':'official/signal-poster.webp',
 'pv-quality':'product-media/quality.png',
 'pv-publisher':'product-media/publisher.png',
 'pv-risk-manager':'product-media/risk.png',
}
counts=Counter()
for p in sorted(root.rglob('index.html')):
 d=html.parse(str(p))
 rel=p.relative_to(root)
 home=rel.as_posix() in ('index.html','ja/index.html')
 assert bool(d.xpath('//link[contains(@href,"inner-v19.css")]'))!=home,p
 if prior.exists():
  q=prior/rel
  assert q.is_file(),p
  if home:
   assert p.read_bytes()==q.read_bytes(),p
   counts['unchanged_homepages']+=1
  prev=html.parse(str(q))
  for sel in ('//header[contains(@class,"site-header")]','//footer','//body/dialog'):
   assert [html.tostring(x) for x in d.xpath(sel)]==[html.tostring(x) for x in prev.xpath(sel)],(p,sel)
  counts['shared_shell_comparisons']+=1
 if home: continue
 counts['inner_pages']+=1
 assert not d.xpath('//*[@data-v18-story] | //script[contains(@src,"inner-v18.js")]'),p
 hero=d.xpath('//main/section[contains(@class,"v19-module-hero")]')
 if not hero: continue
 h=hero[0]
 slug=p.parent.name
 counts['module_pages']+=1
 assert h.xpath('.//h1') and len(h.xpath('.//h1'))==1,p
 assert h.xpath('.//p'),p
 assert any(parse_qs(urlsplit(a).query).get('product')==[slug] for a in h.xpath('.//a/@href')),p
 counts['contextual_demo_links']+=1
 assert len(d.xpath('//*[@id="capabilities"]//*[contains(@class,"v11-capabilities")]/article'))==3,p
 assert len(d.xpath('//*[@id="workflow"]//*[contains(@class,"workflow-steps")]/div'))==3,p
 assert d.xpath('//*[@id="workflow"]//*[contains(@class,"example-rows")]/div'),p
 assert d.xpath('//*[@id="intelligence"]//*[contains(@class,"v19-ai-narrative")]'),p
 assert d.xpath('//*[@id="related-products"]//a'),p
 assert len(d.xpath('//*[@id="technical"]//dt'))==3,p
 assert d.xpath('//*[contains(@class,"v19-evidence-links")]//a[starts-with(@href,"https://rxlogix.com/")]'),p
 counts['technical_questions']+=3
 if slug in actual:
  figs=h.xpath('.//figure[@data-public-product-media]')
  assert len(figs)==1 and figs[0].get('data-public-product-media')==slug,p
  im=figs[0].xpath('.//img')[0]
  assert im.get('alt') and im.get('src').endswith(actual[slug]),p
  file=(p.parent/unquote(im.get('src'))).resolve()
  with Image.open(file) as image:
   assert image.size==(int(im.get('width')),int(im.get('height'))),p
   image.verify()
  with Image.open(file) as image: image.load()
  assert figs[0].xpath('.//a[starts-with(@href,"https://rxlogix.com/")]'),p
  counts['actual_product_media_pages']+=1
 else:
  assert not h.xpath('.//img|.//figure|.//*[@data-concept-record]'),p
  assert h.xpath('.//*[contains(@class,"v19-task-list")]'),p
  counts['text_led_module_pages']+=1
assert counts['module_pages']==28 and counts['actual_product_media_pages']==12 and counts['text_led_module_pages']==16
assert counts['inner_pages']==136
result={'status':'PASS','actual_products':len(actual),**counts,'scope':'Source/asset integrity and bilingual content structure; visual browser, permissions and media approval unverified.'}
(root/'docs/v19-media-checks.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps(result,indent=2))
