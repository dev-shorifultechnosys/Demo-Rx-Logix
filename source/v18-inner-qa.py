from pathlib import Path
from lxml import html
from collections import Counter
import json
root=Path(__file__).resolve().parent.parent
prior=root.parent/'RxLogix-V17'
counts=Counter()
for p in root.rglob('index.html'):
 d=html.parse(str(p));rel=p.relative_to(root)
 home=rel.as_posix() in ('index.html','ja/index.html')
 assert bool(d.xpath('//link[contains(@href,"inner-v18.css")]'))!=home,p
 assert bool(d.xpath('//script[contains(@src,"inner-v18.js")]'))!=home,p
 if home:
  assert p.read_bytes()==(prior/rel).read_bytes();counts['unchanged_home']+=1
 else: counts['v18_inner_routes']+=1
 for st in d.xpath('//*[@data-v18-story]'):
  assert len(st.xpath('.//*[@data-v18-step]'))==3,p
  assert len(st.xpath('.//*[@data-v18-step][@disabled]'))==3,p
  assert len(st.xpath('.//*[@data-v18-replay][@hidden]'))==1,p
  assert st.xpath('.//*[@data-hero-kind] | .//*[@data-concept-record]'),p
  counts['motion_stories']+=1
 if d.xpath('//*[@id="technical"]'):
  assert len(d.xpath('//*[@id="technical"]//article'))==3,p
  assert d.xpath('//a[@href="#technical"]'),p
  assert len(d.xpath('//*[@id="technical"]//a[starts-with(@href,"https://")]'))==1,p
  counts['module_technical_sections']+=1
 if 'pv-gateway/index.html' in rel.as_posix():
  assert d.xpath('//*[contains(@class,"v18-gateway-node")]')
  assert d.xpath('//*[contains(@class,"v18-ack-note")]')
 if 'pv-case-management/index.html' in rel.as_posix():
  assert '2026-01-15' in d.xpath('//*[@id="workflow"]')[0].text_content()
assert counts=={'v18_inner_routes':136,'unchanged_home':2,'motion_stories':44,'module_technical_sections':28},counts
result={'status':'PASS',**counts,'browser':'NOT RUN','client_acceptance':'PENDING'}
(root/'docs/v18-inner-checks.json').write_text(json.dumps(result,indent=2))
print(json.dumps(result,indent=2))
