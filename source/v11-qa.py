"""V11 inner-page structural assertions (not browser-rendering or native review)."""
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from lxml import html
from PIL import Image
import hashlib,json,sys
root=Path(__file__).resolve().parent.parent
old=root.parent/'RxLogix-V10'
def read(p): return html.parse(str(p))
counts={'module_pages':0,'domain_pages':0,'hero_dimensions':0,'inner_stylesheets':0,'contextual_demo_links':0,'unchanged_home_main':0}
for locale in ('','ja'):
 loc=root/locale
 home=read(loc/'index.html')
 if (old/locale/'index.html').exists():
  oldmain=read(old/locale/'index.html').xpath('//main')[0]
  assert html.tostring(home.xpath('//main')[0])==html.tostring(oldmain)
  counts['unchanged_home_main']+=1
 platform=read(loc/'platform/index.html')
 assert len(platform.xpath('//*[@id="module-catalog"]//*[@data-item]'))==14
 assert len(platform.xpath('//*[@id="module-catalog"]//*[@data-core="true"]'))==3
 assert sorted([len(platform.xpath('//*[@id="module-catalog"]//*[@data-group=$g]',g=g)) for g in ('case','report','signal','data')])==[1,4,4,5]
 for p in (loc/'platform').glob('pv-*/index.html'):
  d=read(p); slug=p.parent.name
  for i in ['capabilities','workflow','intelligence','related-products']: assert len(d.xpath('//*[@id=$i]',i=i))==1,(p,i)
  assert len(d.xpath('//*[contains(@class,"v11-capabilities")]/article'))==3
  assert len(d.xpath('//*[contains(@class,"v11-ai-record")]/div'))==2
  href=d.xpath('//main//a[contains(@href,"request-a-demo")]/@href')
  assert any(parse_qs(urlsplit(h).query).get('product')==[slug] for h in href),(p,href)
  counts['contextual_demo_links']+=1;counts['module_pages']+=1
 for p in (loc/'solutions').glob('*/index.html'):
  d=read(p);slug=p.parent.name
  assert d.xpath('//*[@data-concept-record]')
  href=d.xpath('//main//a[contains(@href,"request-a-demo")]/@href')
  assert any(parse_qs(urlsplit(h).query).get('domain')==[slug] and parse_qs(urlsplit(h).query).get('product') for h in href),(p,href)
  counts['contextual_demo_links']+=1;counts['domain_pages']+=1
 assert len(read(loc/'platform/pv-reports/index.html').xpath('//*[@data-report-tab]'))==2
 assert read(loc/'platform/pv-analytics/index.html').xpath('//*[contains(@class,"v11-chart")]')
 assert read(loc/'platform/pv-portal/index.html').xpath('//*[contains(@class,"v11-followup")]//input[@readonly]')
 assert read(loc/'pvone-ai/index.html').xpath('//*[@id="example"]//*[contains(@class,"ai-workflow")]')
 assert len(read(loc/'pvone-ai/governance/index.html').xpath('//*[@id="example"]//*[contains(@class,"v11-audit-trace")]/article'))==4
 assert read(loc/'ownership-costs/index.html').xpath('//*[@data-cost-schedule]')
 for slug in ('case-studies','webinars','events','podcasts','insights','publications','news'):
  assert read(loc/slug/'index.html').xpath('//*[@data-resource-filter]')
 for slug in ('company','leadership','locations','careers','partners','contact'):
  assert read(loc/slug/'index.html').xpath('//main//h1')
for p in root.rglob('index.html'):
 d=read(p); assert len(d.xpath('//main//h1'))==1,p
 is_home=p in [root/'index.html',root/'ja/index.html']
 css=d.xpath('//link[contains(@href,"inner-v11.css")]')
 assert bool(css)==(not is_home),p
 counts['inner_stylesheets']+=len(css)
 for i in d.xpath('//figure[contains(@class,"v11-visual-image")]//img'):
  src=(p.parent/urlsplit(i.get('src')).path).resolve()
  with Image.open(src) as img:
   assert img.size==(int(i.get('width')),int(i.get('height'))),(p,img.size)
  counts['hero_dimensions']+=1
assert counts['module_pages']==28 and counts['domain_pages']==16
out={'status':'PASS',**counts,'browser_rendering':'NOT RUN','native_Japanese':'PENDING'}
print(json.dumps(out,indent=2))
(root/'docs/inner-v11-checks.json').write_text(json.dumps(out,indent=2)+'\n')
