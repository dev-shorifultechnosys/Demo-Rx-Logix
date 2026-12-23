"""V12 inner-page and homepage structural assertions (not browser-rendering or native review)."""
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from lxml import html
from PIL import Image
import hashlib,json,sys
root=Path(__file__).resolve().parent.parent
old=root.parent/'RxLogix-V13'
def read(p): return html.parse(str(p))
counts={'module_pages':0,'domain_pages':0,'hero_dimensions':0,'inner_stylesheets':0,'contextual_demo_links':0,'preserved_core_home_layouts':0}
for locale in ('','ja'):
 loc=root/locale
 home=read(loc/'index.html')
 assert len(home.xpath('//*[@data-film-approval="concept"]'))==1
 assert home.xpath('//*[@data-home-feature]/@data-home-feature')==['nordic-pharmacovigilance-day-2026','pv-signal-and-analytics','pvone-ai-announcement']
 assert not home.xpath('//*[@data-approved-metrics or @data-approved-credentials or @data-approved-regulators or @data-approved-case]')
 assert home.xpath('//section[contains(@class,"v5-equation-section")]/preceding-sibling::section[1][contains(@class,"v6-hero")]')
 assert len(home.xpath('//*[contains(@class,"v7-summary-surface")]/a'))==4
 events=read(loc/'events/index.html')
 assert len(events.xpath('//*[@data-event-group="archive"]//*[@data-event-end]'))==4
 assert not events.xpath('//*[@data-event-group="upcoming"]//*[@data-event-end]')
 assert not events.xpath('//*[@data-event-register]')
 for event in (loc/'events').glob('*/index.html'):
  assert read(event).xpath('//*[@data-event-detail]')
 if (old/locale/'index.html').exists():
  prior=read(old/locale/'index.html')
  for css in ['v6-hero','v5-equation-section','v5-lifecycle','v5-domain-section','v5-ai','v5-cta']:
   select='//main/section[contains(@class,$css)]'
   # V14 intentionally localizes copy and date labels. Assert retained
   # section identity, ordered destinations and all original artwork instead.
   current=home.xpath(select,css=css)[0]; original=prior.xpath(select,css=css)[0]
   assert current.get('class')==original.get('class'),css
   assert current.xpath('.//a/@href')==original.xpath('.//a/@href'),css
   assert current.xpath('.//img/@src')==original.xpath('.//img/@src'),css
  counts['preserved_core_home_layouts']+=1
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
(root/'docs/v12-structure-checks.json').write_text(json.dumps(out,indent=2)+'\n')
