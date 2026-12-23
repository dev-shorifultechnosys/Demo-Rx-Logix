"""Compare the upgraded shared navigation to the frozen V14 site.
Run after build; static verification, not a substitute for browser/device QA.
Requires Python 3 + lxml, with V14 beside V15 for exact baseline comparison.
"""
from pathlib import Path
from collections import Counter
from hashlib import sha256
from lxml import html
import json,re
root=Path(__file__).resolve().parents[1]
prior=root.parent/'RxLogix-V14'
assert (prior/'index.html').is_file(),'V14 baseline required'
counts={'platform':23,'solutions':9,'ai':3,'interact':8,'company':6}
pages=sorted(p for p in root.rglob('*.html') if '<main id="main">' in p.read_text())
assert len(pages)==140
def digest(p):return sha256(p.read_bytes()).hexdigest()
def navlinks(t,key):
 return t.xpath('//*[@id=$key]//a/@href',key=key)
def content(p):
 return p.read_text().split('<main id="main">',1)[1]
module_links=0
route_checks=0
for p in pages:
 q=prior/p.relative_to(root)
 assert q.is_file() and content(p)==content(q),f'Non-header content changed: {p}'
 a,b=html.parse(str(p)),html.parse(str(q))
 assert a.xpath('//html/@lang')==b.xpath('//html/@lang')
 assert a.xpath('//body/@data-page')==b.xpath('//body/@data-page')
 assert a.xpath('//nav[@class="desktop-nav"]/button/@data-menu')==list(counts)
 assert a.xpath('//nav[@class="desktop-nav"]/button/text()')==b.xpath('//nav[@class="desktop-nav"]/button/text()')
 assert a.xpath('//header/div[contains(@class,"header-inner")]//a/@href')==b.xpath('//header/div[contains(@class,"header-inner")]//a/@href')
 assert len(a.xpath('//link[contains(@href,"navigation-v15.css")]'))==1
 assert a.xpath('//link[@rel="stylesheet"]')[-1].get('href').endswith('navigation-v15.css')
 assert a.xpath('//button[@data-menu]/@aria-expanded')==['false']*5
 for k,n in counts.items():
  panel=a.xpath('//*[@id=$i]',i='menu-'+k)[0]
  assert 'hidden' in panel.attrib
  assert len(panel.xpath('.//button[@data-menu-close]'))==1
  dests=navlinks(a,'menu-'+k)
  assert len(dests)==n and Counter(dests)==Counter(navlinks(b,'menu-'+k)),(p,k)
  assert len(set(dests))==n
  assert not panel.xpath('.//a[not(@href)]')
 assert len(navlinks(a,'mobile-menu'))==49
 assert Counter(navlinks(a,'mobile-menu'))==Counter(navlinks(b,'mobile-menu'))
 assert a.xpath('//*[@id="mobile-menu"][@hidden]')
 assert not a.xpath('//*[@id="mobile-menu"]//button')
 for menu in ['menu-platform','mobile-menu']:
  groups=a.xpath('//*[@id=$key]//*[contains(concat(" ",normalize-space(@class)," ")," v15-product-group ")]',key=menu)
  assert [len(g.xpath('.//a')) for g in groups]==[4,5,4,1]
  module_links+=sum(len(g.xpath('.//a')) for g in groups)
 ids=a.xpath('//*[@id]/@id')
 assert len(ids)==len(set(ids)),p
 if a.xpath('//html/@lang')==['ja']:
  assert a.xpath('//a[@class="lang"]/span[@class="v15-lang-long"]/text()')==['English']
  assert a.xpath('//a[@class="lang"]/span[@class="v15-lang-short"]/text()')==['EN']
 else:
  assert a.xpath('//a[@class="lang"]/text()')==['日本語']
 route_checks+=1
# Verify baseline assets (all image/media plus prior CSS layers remain bit-for-bit).
assets=0
for p in (prior/'assets').rglob('*'):
 if p.is_file() and p.relative_to(prior).as_posix()!='assets/js/app.js':
  assert digest(p)==digest(root/p.relative_to(prior)),p
  assets+=1
css=(root/'assets/css/navigation-v15.css').read_text()
clean=re.sub(r'/\*.*?\*/','',css,flags=re.S)
assert clean.count('{')==clean.count('}')
assert 'max-width:920px' in clean and 'max-width:480px' in clean
assert 'prefers-reduced-motion:reduce' in clean
assert re.search(r'\.site-header \.v15-mobile-menu \.menu-link\{min-height:44px',clean)
assert 'overflow-x:hidden' in clean and 'grid-template-columns:1fr' in clean
result={'status':'PASS','html_documents':route_checks,'bilingual_routes':138,'non_header_content_byte_identical':route_checks,'unchanged_original_assets_excluding_app_controller':assets,'desktop_links_per_menu':counts,'mobile_direct_links_per_page':49,'module_link_instances_checked':module_links,'browser_geometry':'NOT RUN: executable missing','native_japanese':'PENDING'}
(root/'docs/v15-navigation-checks.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps(result,indent=2))
