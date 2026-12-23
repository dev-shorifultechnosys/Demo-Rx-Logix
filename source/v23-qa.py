"""V23 static integrity checks; not browser render/playback verification."""
from pathlib import Path
from collections import Counter
from lxml import html
from urllib.parse import urlsplit, parse_qs, unquote
from PIL import Image
import json
root=Path(__file__).resolve().parents[1]
prior=root.parent/'RxLogix-V22'
photos={'pv-case-management','pv-reports','pv-signal','pv-quality','pv-publisher','pv-risk-manager'}
videos={'pv-case-management','pv-triage','pv-central','pv-quality','pv-signal','pv-analytics'}
counts=Counter()
for p in sorted(root.rglob('index.html')):
 d=html.parse(str(p))
 rel=p.relative_to(root)
 if prior.exists():
  q=prior/rel
  assert q.is_file(),p
  prev=html.parse(str(q))
  for sel in ('//header[contains(@class,"site-header")]','//footer','//body/dialog'):
   assert [html.tostring(x) for x in d.xpath(sel)]==[html.tostring(x) for x in prev.xpath(sel)],(p,sel)
  counts['shared_shell_comparisons']+=1
  if rel.as_posix() in ('index.html','ja/index.html'):
   assert [x.text_content().strip() for x in d.xpath('//main//h1')],p
   if rel.as_posix()=='index.html':
    assert d.xpath('//main//h1')[0].text_content().split()==['You','discover','medicines.','We','power','drug','safety.'],p
   links=lambda doc:set(doc.xpath('//main//a/@href'))
   assert links(prev).issubset(links(d)),(p,links(prev)-links(d))
   assert len(d.xpath('//main//*[contains(@class,"v23-product-heading")]'))==3,p
   assert len(d.xpath('//main//*[contains(@class,"v5-product-image")]//img'))==3,p
   assert len(d.xpath('//main//*[@data-v20-video="Q9_NvTK4Ihk"]'))==1,p
   assert d.xpath('//main//*[@id="film-video"]//track[@kind="captions"]'),p
   assert len(d.xpath('//main//*[contains(@class,"v5-equation") and contains(@class,"equation")]/a'))==4,p
   assert d.xpath('//main//*[@data-logo-original]'),p
   assert d.xpath('//link[contains(@href,"visual-v23.css")]'),p
   assert not d.xpath('//main//iframe'),p
   counts['updated_homepages']+=1
   continue
 h=d.xpath('//main/section[contains(@class,"v20-module-hero")]')
 if not h:
  if prior.exists():
   assert p.read_bytes()==(prior/rel).read_bytes(),p
   counts['unchanged_nonmodule_pages']+=1
  assert not d.xpath('//link[contains(@href,"inner-v20.css")]'),p
  continue
 slug=p.parent.name
 counts['module_pages']+=1
 assert len(h)==1 and len(h[0].xpath('.//h1'))==1,p
 assert len(d.xpath('//main//*[@id="capabilities"]//article'))==3,p
 assert len(d.xpath('//main//*[@id="workflow"]//ol[contains(@class,"v20-workflow-list")]/li'))==3,p
 assert len(d.xpath('//main//*[@id="workflow"]//table/thead/tr/th'))==(4 if slug=='pv-triage' else 3),p
 assert len(d.xpath('//main//*[@id="workflow"]//table/tbody/tr'))>=2,p
 assert len(d.xpath('//main//*[@id="intelligence"]//*[contains(@class,"v20-ai-narrative")]/div'))==4,p
 assert len(d.xpath('//main//*[@id="technical"]//dt'))==3,p
 assert d.xpath('//main//*[@id="product-evidence"]//a[starts-with(@href,"https://rxlogix.com/")]'),p
 assert d.xpath('//main//*[@id="related-products"]//a') and not d.xpath('//main//*[@id="related-products"]//img'),p
 assert any(parse_qs(urlsplit(a).query).get('product')==[slug] for a in h[0].xpath('.//a/@href')),p
 assert len(d.xpath('//main//section[contains(@class,"v11-jump")]//a'))==5,p
 counts['technical_questions']+=3
 if slug in photos:
  fig=h[0].xpath('.//figure[@data-public-product-media]');assert len(fig)==1 and fig[0].get('data-public-product-media')==slug,p
  im=fig[0].xpath('.//img')[0]; assert im.get('alt')
  file=(p.parent/unquote(im.get('src'))).resolve()
  with Image.open(file) as img:
   assert img.size==(int(im.get('width')),int(im.get('height'))),p
   img.load()
  assert len(fig[0].xpath('.//a[@data-v23-zoom]'))==2,p
  counts['exact_product_art_pages']+=1
 else:
  assert not h[0].xpath('.//img|.//figure'),p
  assert h[0].xpath('.//*[contains(@class,"v20-resource-hero")]'),p
  counts['text_led_pages']+=1
 assert not d.xpath('//main//iframe'),p
 vid=d.xpath('//main//a[@data-v20-video]')
 assert bool(vid)==(slug in videos),p
 if vid:
  assert vid[0].get('href').startswith('https://rxlogix.com/request-a-demo/'),p
  assert len(vid[0].get('data-v20-video'))==11,p
  counts['official_video_resource_pages']+=1
 assert d.xpath('//main//details[@id="technical"]/summary'),p
 assert d.xpath('//link[contains(@href,"inner-v22.css")]'),p
 assert len(d.xpath('//main//*[@id="capabilities"]//article//*[local-name()="svg"]'))==3,p
 for row in d.xpath('//main//*[@id="workflow"]//table/tbody/tr'):
  assert row.get('role')=='row',p
  assert row.xpath('./th[@scope="row"][@role="rowheader"]'),p
  for cell in row.xpath('./td'):
   assert cell.get('role')=='cell' and cell.xpath('./span[contains(@class,"v22-cell-label")][@aria-hidden="true"]'),p
  counts['responsive_records']+=1
 assert len(d.xpath('//main//*[@id="intelligence"]//*[contains(@class,"v22-ai-copy")]'))==4,p
 if slug in {'pv-triage','pv-gateway','pv-portal'}:
  facts=d.xpath('//main//dl[@class="v22-hero-facts"]/div')
  assert len(facts)==(2 if slug=='pv-triage' else 3),p
  assert all([x.tag for x in f]==['dt','dd'] for f in facts),p
  assert h[0].xpath('.//*[contains(@class,"v23-proof-hero")]//a[@href="#workflow"]'),p
  counts['product_specific_text_heroes']+=1
 if slug in {'pv-case-management','pv-triage','pv-gateway','pv-portal'}:
  assert 'v23-case-hero' in h[0].get('class'),p
  assert not d.xpath('//main//details[@id="technical"][@open]'),p
  buttons=d.xpath('//main//*[@data-v21-step]')
  assert len(buttons)==3 and all(b.get('hidden') is not None and b.get('aria-pressed')=='false' and b.get('aria-controls')=='workflow-record' and b.get('aria-label') for b in buttons),p
  assert len(d.xpath('//main//*[@id="workflow-record"][@tabindex="-1"][@aria-labelledby="workflow-example-title"]'))==1,p
  assert d.xpath('//main//*[@data-v21-announcement][@aria-live="polite"]'),p
  counts['interactive_case_workflows']+=1
  if slug=='pv-triage':
   assert len(d.xpath('//main//*[@id="workflow"]//tbody/tr[1]/td'))==3,p
   assert 'SYN-201' in d.xpath('//main//*[@id="workflow"]')[0].text_content()
  if slug=='pv-gateway':
   ai=d.xpath('//main//*[@id="intelligence"]')[0].text_content()
   assert 'SYN-ACK-004' in ai and 'regulatory approval' in ai if d.getroot().get('lang')=='en' else 'SYN-ACK-004' in ai,p
 if slug=='pv-portal': assert d.xpath('//main//*[@id="workflow"]//input[@readonly]'),p
 if slug=='pv-analytics': assert d.xpath('//main//*[@id="workflow"]//*[contains(@class,"v11-chart")]//*[@data-v21-chart]'),p
 if slug=='pv-datahub': assert d.xpath('//main//*[@id="workflow"]//*[contains(@class,"v11-data-flow")]'),p
 if slug=='pv-reports': assert len(d.xpath('//main//*[@data-report-tab]'))==2 and len(d.xpath('//main//*[@data-report-row]'))==2,p
assert counts['updated_homepages']==2 and counts['unchanged_nonmodule_pages']==108 and counts['module_pages']==28 and counts['exact_product_art_pages']==12 and counts['official_video_resource_pages']==12 and counts['interactive_case_workflows']==8,counts
result={'status':'PASS',**counts,'scope':'Homepage link and asset retention, exact headline, film and platform equation, bilingual workflow, source link and shared-shell integrity. Browser rendering, video playback and release approvals not verified.'}
(root/'docs/v23-checks.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps(result,indent=2))
