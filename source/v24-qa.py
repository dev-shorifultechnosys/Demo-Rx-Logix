"""V24 standalone source/regression checks; no claims of browser rendering."""
from pathlib import Path
from collections import Counter
from lxml import html
from urllib.parse import urlsplit,parse_qs
import json,re
root=Path(__file__).resolve().parents[1]
prior=root.parent/'RxLogix-V23'
files=list(root.rglob('index.html'))
docs={p.relative_to(root).as_posix():html.parse(str(p)) for p in files}
count=Counter()
assert len(docs)==148
if prior.is_dir():
 old={p.relative_to(prior).as_posix() for p in prior.rglob('index.html')}
 assert old<=set(docs)
 count['prior_routes_retained']=len(old)
for p,d in docs.items():
 lang='ja' if p.startswith('ja/') else 'en'
 assert d.xpath('//html/@lang')==[lang]
 assert d.xpath('//link[contains(@href,"visual-v24.css")]')
 assert len(d.xpath('//h1'))==1
 assert len(d.xpath('//*[@id]'))==len(set(d.xpath('//@id')))
 assert not d.xpath('//*[contains(@src,"case-poster.webp") or contains(@href,"case-poster.webp") or contains(@src,"product-media/risk.png") or contains(@href,"product-media/risk.png")]')
 count['shared_visual_system_pages']+=1
 if lang=='en':
  for h in d.xpath('//main//h1|//main//h2'):
   ps=[x for x in h.itersiblings() if x.tag=='p']
   if ps:
    n=len(re.findall(r"\b[\w]+(?:[-’'][\w]+)*\b",ps[0].text_content()))
    assert n<=30,(p,h.text_content(),n)
    count['direct_heading_intro_checks']+=1
 if re.match(r'^(ja/)?platform/pv-[^/]+/index.html$',p):
  slug=p.split('/')[-2]
  assert d.xpath('//section[contains(@class,"v24-module-hero")]//h1')
  demo=d.xpath('//section[contains(@class,"v24-module-hero")]//a[contains(@href,"request-a-demo")][1]')[0]
  assert parse_qs(urlsplit(demo.get('href')).query)['product']==[slug]
  assert len(d.xpath('//*[@id="technical"]//dt'))==3 and not d.xpath('//*[@id="technical"][@open]')
  assert d.xpath('//*[@id="intelligence"]//strong')
  assert bool(d.xpath('//figure[@data-public-product-media]'))==bool(slug in ['pv-reports','pv-signal','pv-quality','pv-publisher'])
  if slug in ['pv-reports','pv-signal','pv-quality','pv-publisher']:count['public_artwork_module_pages']+=1
  else:
   assert len(d.xpath('//aside[contains(@class,"v23-proof-hero")]//dd'))>=2
   count['explicit_example_hero_pages']+=1
  if slug=='pv-reports':
   assert len(d.xpath('//*[@data-report-tab]'))==2
   count['report_mode_pages']+=1
  else:
   assert len(d.xpath('//*[@data-v21-step]'))==3
   assert len(d.xpath('//*[@data-v21-row]')) in [2,3]
   count['interactive_review_pages']+=1
  if slug=='pv-analytics':
   assert d.xpath('//*[@data-v21-chart]') and all(x in d.xpath('//*[contains(@class,"v11-chart")]')[0].text_content() for x in ['12','8'])
   count['analytics_chart_pages']+=1
  if slug=='pv-datahub':
   assert d.xpath('//*[@id="workflow"]//*[contains(text(),"PV Reports")]') and d.xpath('//*[@id="workflow"]//*[contains(text(),"PV Signal")]')
   count['datahub_pages']+=1
  count['module_pages']+=1
 if re.match(r'^(ja/)?solutions/[^/]+/index.html$',p):
  proof=d.xpath('//aside[contains(@class,"v24-domain-proof")]')
  assert len(proof)==1 and proof[0].xpath('.//a[contains(@href,"platform/pv-")]')
  demo=d.xpath('//section[contains(@class,"v24-domain-hero")]//a[contains(@href,"request-a-demo")]')[0]
  assert parse_qs(urlsplit(demo.get('href')).query)['domain']==[p.split('/')[-2]]
  count['direct_domain_recommendations']+=1
 if re.match(r'^(ja/)?(roi|ownership-costs)/index.html$',p):
  assert d.xpath('//*[@data-v24-costchart]')
  count['cost_chart_pages']+=1
 if re.match(r'^(ja/)?webinars/(safety-in-a-box-march-2026|pv-central-and-quality|pv-case-management-webinar|pv-publisher-october-2025|safety-in-a-box-october-2025)/index.html$',p):
  assert not d.xpath('//main//*[@data-event-register] | //main//video | //main//*[@data-v20-video]')
  assert d.xpath('//main//a[contains(@href,"https://rxlogix.com/")]')
  count['new_archived_webinar_pages']+=1
for banned in ['assets/images/official/case-poster.webp','assets/images/product-media/risk.png']:
 assert not (root/banned).exists()
report={'status':'PASS',**count,'scope':'Generated markup and source integrity only; no fresh rendered browser, live Salesforce or client acceptance.'}
print(json.dumps(report,indent=2));(root/'docs/v24-source-checks.json').write_text(json.dumps(report,indent=2)+'\n')
