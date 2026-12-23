"""V14 bilingual design/source regressions, not computed browser styles.
Tests localized date semantics, unchanged navigation, source CSS rules,
artwork/media checksums, section structure, and selected color pairs.
The prior sibling V13 is optional for the full exact-navigation comparison.
"""
from pathlib import Path
from datetime import date
from hashlib import sha256
from lxml import html
import re,json
root=Path(__file__).resolve().parent.parent
prior=root.parent/'RxLogix-V13'
css=(root/'assets/css/polish-v14.css').read_text()
clean=re.sub(r'/\*.*?\*/','',css,flags=re.S)
assert clean.count('{')==clean.count('}')
assert all(k in clean for k in ['@media(max-width:920px)','@media(max-width:760px)','@media(max-width:420px)','@media(max-width:340px)','@media(prefers-reduced-motion:reduce)'])
assert re.search(r'\.v8-logo-toggle\{[^}]*min-width:44px;min-height:44px;width:44px;height:44px',clean)
assert re.search(r'\.site-header \.lang,\.site-header \.search-icon,\.site-header \.mobile-toggle\{\s*min-width:44px;min-height:44px',clean)
assert 'display:list-item' in clean and 'line-break:strict' in clean
assert '.v7-summary-surface small{font-size:.79rem;' in clean
assert '.v6-hero-copy h1' in clean and 'font-size:clamp(1.95rem,8.8vw,3.15rem)' in clean
# Check exact unchanged local asset bytes, including the official original cube,
# original product screenshots, all nine logos, and inline concept media.
assets=0
for line in (root/'docs/v14-asset-baseline.sha256').read_text().splitlines():
 expected,rel=line.split('  ',1)
 assert sha256((root/rel).read_bytes()).hexdigest()==expected,rel
 assets+=1
pages=sorted(root.rglob('index.html'))
locale_times={'en':0,'ja':0};route_preserve=0
date_fmt=lambda dt:f'{dt.year}年{dt.month}月{dt.day}日'
for p in pages:
 d=html.parse(str(p))
 lang=d.xpath('//html/@lang')[0]
 assert d.xpath('//link[contains(@href,"polish-v14.css")]')
 assert d.xpath('//link[@rel="stylesheet"]')[-1].get('href').endswith('polish-v14.css')
 assert len(d.xpath('//header//a[contains(@class,"header-demo")]'))==1
 for tm in d.xpath('//time[@datetime]'):
  dt=date.fromisoformat(tm.get('datetime'))
  if lang=='ja':assert tm.text_content()==date_fmt(dt),(p,tm.text_content())
  locale_times[lang]+=1
 old=prior/p.relative_to(root)
 if old.is_file():
  before=html.parse(str(old))
  # No static navigational anchor, form action, or image destination changed.
  assert d.xpath('//a/@href')==before.xpath('//a/@href'),p
  assert d.xpath('//form/@action')==before.xpath('//form/@action'),p
  assert d.xpath('//img/@src')==before.xpath('//img/@src'),p
  route_preserve+=1
assert len(pages)==138
for locale in ('','ja'):
 p=root/locale/'index.html';d=html.parse(str(p))
 section_classes=[x.get('class').strip() for x in d.xpath('//main/section')]
 assert len(section_classes)==13
 assert len(d.xpath('//*[@id="core-products"]//a[@class="v5-product-link"]'))==3
 assert len(d.xpath('//section[contains(@class,"v5-domain-section")]//a[@class="domain-card"]'))==8
 assert len(d.xpath('//section[contains(@class,"v5-equation-section")]//a'))==4
 assert len(d.xpath('//*[@data-logo-original]//img'))==9
 assert d.xpath('//video[@id="film-video"][@controls][@poster][not(@autoplay)]')
 assert d.xpath('//button[@data-logo-toggle][@aria-label][@aria-controls]')
 assert d.xpath('//section[contains(@class,"v5-cta")]//a/@href')==d.xpath('//header//a[contains(@class,"header-demo")]/@href')
 assert d.xpath('//section[contains(@class,"v5-resource-section")]//div[@class="meta"]/time/@datetime')==['2026-11-11','2026-10-14','2026-04-23']
 assert not d.xpath('//*[@data-approved-metrics or @data-approved-credentials or @data-approved-regulators or @data-approved-case]')
 heading=' '.join(d.xpath('//h1')[0].text_content().split())
 if locale:
  assert heading=='医薬品の発見を担う皆さま。医薬品の安全性を支えるRxLogix。'
  assert '製品画面は英語版です。' in d.xpath('//*[@id="core-products"]//p')[0].text_content()
  assert d.xpath('//*[@data-home-feature="nordic-pharmacovigilance-day-2026"]//strong/time/text()')==['2026年11月11日']
 else:assert heading=='You discover medicines. We power drug safety.' and len(heading.split())==7
 if (prior/locale/'index.html').exists():
  old=html.parse(str(prior/locale/'index.html'))
  assert section_classes==[x.get('class').strip() for x in old.xpath('//main/section')]
# WCAG formula on representative solid color combinations (not a page-wide audit).
def luminance(h):
 rgb=[int(h[i:i+2],16)/255 for i in (1,3,5)]
 vals=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in rgb]
 return sum(a*b for a,b in zip(vals,(.2126,.7152,.0722)))
pairs={
 'hero_primary_white_on_orange':('#ffffff','#bf5019'),
 'header_primary_white_on_orange':('#ffffff','#b94c18'),
 'hero_orange_on_white':('#b64c18','#ffffff'),
 'equation_caption_on_pale_blue':('#3f596c','#eef6f9'),
 'footer_link_on_navy':('#c3d4e0','#0c253b'),
 'cta_copy_on_darkest_gradient_stop':('#112438','#e47832')}
ratios={}
for label,(fg,bg) in pairs.items():
 lo,hi=sorted((luminance(fg),luminance(bg)));ratio=(hi+.05)/(lo+.05)
 assert ratio>=4.5,(label,ratio);ratios[label]=round(ratio,2)
result={'status':'PASS','bilingual_routes':len(pages),'retained_image_and_media_assets':assets,'original_route_comparisons':route_preserve,'localized_time_elements':locale_times,'sections_preserved_per_homepage':13,'selected_color_contrast_ratios':ratios,'css_breakpoint_and_touch_source_rules':'PASS (declaration assertions only)','browser_geometry':'NOT RUN','native_japanese':'PENDING'}
(root/'docs/v14-polish-checks.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(result,ensure_ascii=False,indent=2))
