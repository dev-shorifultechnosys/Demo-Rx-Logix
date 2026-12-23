"""V25 static regression checks; not a rendered browser test."""
from pathlib import Path
from urllib.parse import parse_qs,urlsplit
from collections import Counter
from lxml import html
import hashlib,json,re
root=Path(__file__).resolve().parents[1]
prior=root.parent/'RxLogix-V24'
counts=Counter()
paths=sorted(root.rglob('index.html'))
assert len(paths)==148
if prior.exists():
 assert {f.relative_to(root) for f in paths}=={f.relative_to(prior) for f in prior.rglob('index.html')}
 for rel in ['index.html','ja/index.html']:
  assert (root/rel).read_bytes()==(prior/rel).read_bytes()
  counts['unchanged_homepages']+=1
 for p in (prior/'assets').rglob('*'):
  if p.is_file():
   assert (root/p.relative_to(prior)).read_bytes()==p.read_bytes(),p
 counts['prior_assets_byte_identical']=sum(p.is_file() for p in (prior/'assets').rglob('*'))
 counts['previous_routes_retained']=len(paths)
for f in paths:
 p=f.relative_to(root).as_posix()
 d=html.parse(str(f))
 if p in ('index.html','ja/index.html'):
  assert not d.xpath('//link[contains(@href,"inner-v25.css")]')
  continue
 counts['inner_routes_with_new_css']+=1
 assert d.xpath('//link[contains(@href,"inner-v25.css")]')
 assert len(d.xpath('//main//h1'))==1
 assert len(d.xpath('//@id'))==len(set(d.xpath('//@id')))
 if re.match(r'^(ja/)?platform/pv-[^/]+/index.html$',p):
  slug=p.split('/')[-2]
  assert d.xpath('//body[@data-module-group]')
  variants=re.findall(r'v25-variant-[\w-]+',' '.join(d.xpath('//section[contains(@class,"v24-module-hero")]/@class')))
  assert len(variants)==1
  counts['module_specific_variant_routes']+=1
  assert len(d.xpath('//*[@id="capabilities"]//article'))==3
  assert len(d.xpath('//*[@id="workflow"]//ol/li'))==3
  assert len(d.xpath('//*[@id="technical"]//dt'))==3
  assert len(d.xpath('//*[@id="technical"]//div[contains(@class,"v25-technical-context")]'))==1
  assert len(d.xpath('//*[@id="intelligence"]//*[contains(@class,"v22-ai-copy")]'))==4
  for sel in ['//main//section[contains(@class,"v24-module-hero")]//a[contains(@href,"request-a-demo")]', '//main//section[contains(@class,"cta-band")]//a[contains(@href,"request-a-demo")]']:
   a=d.xpath(sel)[0]
   assert parse_qs(urlsplit(a.get('href')).query)['product']==[slug]
   counts['contextual_module_demo_links']+=1
  for tone in d.xpath('//*[@id="workflow"]//*[@class="v20-status"]/@data-status-tone'):
   assert tone in ['pending','progress','complete','neutral']
   counts['semantic_status_labels']+=1
  assert not d.xpath('//*[@id="related-products"]//img')
  assert d.xpath('//*[@id="related-products"]//a[contains(@class,"v25-product-card")]')
  # Image-free related directories, no invented screenshot.
  if slug not in ['pv-reports','pv-signal','pv-quality','pv-publisher']:
   assert d.xpath('//main//aside[contains(@class,"v23-proof-hero")]')
   assert not d.xpath('//main//aside[contains(@class,"v23-proof-hero")]//a[@href="#workflow"]')
   counts['repeated_hero_action_removed']+=1
 elif re.match(r'^(ja/)?solutions/[^/]+/index.html$',p):
  slug=p.split('/')[-2]
  a=d.xpath('//main//aside[contains(@class,"v24-domain-proof")]//a')[0]
  product=urlsplit(a.get('href')).path.split('/')[-2]
  assert len(d.xpath('//main//div[contains(@class,"v25-domain-scenario")]//article'))==3
  assert len(d.xpath('//main//section[contains(@class,"v25-domain-next")]//a[contains(@href,"#workflow")]'))==1
  assert d.xpath('//main//section[contains(@class,"v25-domain-next")]//a[contains(@href,"#workflow")]')[0].get('href').endswith(product+'/index.html#workflow')
  for a in [d.xpath('//main//section[contains(@class,"v24-domain-hero")]//a[contains(@href,"request-a-demo")]')[0],d.xpath('//main//section[contains(@class,"cta-band")]//a[contains(@href,"request-a-demo")]')[0]]:
   q=parse_qs(urlsplit(a.get('href')).query)
   assert q['product']==[product] and q['domain']==[slug]
   counts['contextual_domain_demo_links']+=1
  assert len(d.xpath('//main//a[contains(@class,"domain-card")]'))==7
  counts['domain_scenario_and_direct_workflow_routes']+=1
 elif p in ('platform/index.html','ja/platform/index.html'):
  assert len(d.xpath('//*[@id="module-catalog"]//a[contains(@class,"v25-product-card")]'))==14
  assert len(d.xpath('//*[@id="module-catalog"]//img'))==0
  assert Counter(d.xpath('//*[@id="module-catalog"]//*[@data-item]/@data-group'))=={'case':4,'report':5,'signal':4,'data':1}
  counts['consistent_directory_routes']+=1
 if p in ('interact/index.html','ja/interact/index.html'):
  assert len(d.xpath('//main//nav[contains(@class,"v25-resource-hero")]/a'))==7
  assert not d.xpath('//main//div[contains(@class,"format-links")]')
  counts['format_first_resource_heroes']+=1
 assert not d.xpath('//main//img[contains(@src,"context-safety.webp") or contains(@src,"film-context.webp")]'),p
 counts['inner_primary_content_without_generic_illustrative_photos']+=1
 for r in d.xpath('//main//article[contains(@class,"v25-text-card")]'):
  assert len(r.xpath('.//*[contains(@class,"v25-resource-symbol")]'))==1
  assert not r.xpath('.//*[contains(@class,"art-grid")]')
  counts['compact_text_resource_cards']+=1
assert counts['module_specific_variant_routes']==28
assert counts['domain_scenario_and_direct_workflow_routes']==16
assert counts['inner_routes_with_new_css']==146
out={'status':'PASS',**counts,'scope':'Static markup and byte-for-byte preservation; no rendered browser, live submission, client approval or native language sign-off.'}
(root/'docs/v25-source-checks.json').write_text(json.dumps(out,indent=2)+'\n')
print(json.dumps(out,indent=2))
