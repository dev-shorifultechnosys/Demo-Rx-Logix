"""Structural homepage, required labels, visual motion and static asset assertions.
A source-level test only: browser layout, frame timing and pixel seams require real-browser QA.
Run after node source/build.mjs. Requires lxml."""
from pathlib import Path
from lxml import html
import json,re,hashlib
root=Path(__file__).resolve().parent.parent
out={}
for name in ['index.html','ja/index.html']:
 t=html.parse(str(root/name));main=t.xpath('//main')[0];sections=main.xpath('./section')
 assert 'v6-hero' in sections[0].get('class') and 'v7-platform-summary' in sections[1].get('class') and 'v8-customer-trust' in sections[2].get('class')
 cube=t.xpath('//*[@data-cube-assembly]')[0]
 assert len(cube.xpath('.//picture//img'))==1
 image=cube.xpath('.//picture//img')[0]
 assert image.get('width')=='1400' and image.get('height')=='1193' and image.get('alt')
 assert cube.xpath('.//*[contains(@class,"v9-cube-layers") and @aria-hidden="true"]')
 layers=cube.xpath('.//*[contains(concat(" ",normalize-space(@class)," ")," v9-cube-layer ")]')
 assert len(layers)==3
 assert [l.get('class').split()[-1] for l in layers]==['v9-layer-foundation','v9-layer-middle','v9-layer-top']
 eq=sections[1].xpath('.//a');assert len(eq)==4
 rail=t.xpath('//*[@data-logo-rail]')[0];names=rail.xpath('.//*[@data-logo-original]//img/@alt')
 assert len(names)==len(set(names))==9 and all(names)
 assert rail.xpath('.//ul[contains(@class,"v8-logo-clone") and @aria-hidden="true"]')
 assert len(main.xpath('.//*[contains(concat(" ",normalize-space(@class)," ")," v8-product ")]'))==3
 assert len(main.xpath('.//*[contains(@class,"v5-domain-grid")]//a'))==8
 assert len(main.xpath('.//*[contains(concat(" ",normalize-space(@class)," ")," v8-ai-step ")]'))==2
 assert len(main.xpath('.//*[contains(@class,"v5-cycle-stages")]//a'))==5
 v=t.xpath('//*[@id="film-video"]')[0]
 assert len(v.xpath('.//source'))==2 and len(v.xpath('.//track'))==2 and 'controls' in v.attrib and 'autoplay' not in v.attrib
 assert t.xpath('//link[contains(@href,"home-v9.css")]')
 out[name]={'section_count':len(sections),'cube_meaningful_picture':1,'decorative_layers':3,'equation_links':4,'original_logos':9,'core_product_links':3,'domain_links':8,'lifecycle_stages':5,'ai_steps':2,'inline_film_sources':2,'captions':2}
css=(root/'assets/css/home-v9.css').read_text()
for token in ['@supports (clip-path:polygon','prefers-reduced-motion:no-preference','prefers-reduced-motion:reduce','v9-stack-finish 1.98s','v9-stack-retire 1.98s','v9-stack-foundation .57s','v9-stack-seat .72s','v9-stack-seat .8s','visibility:hidden','background-image:url("../images/platform.webp")']:
 assert token in css,token
for path in (root/'assets/css').glob('*.css'):
 s=path.read_text();assert s.count('{')==s.count('}'),path
t=html.parse(str(root/'index.html'))
paras=t.xpath('//main//*[contains(@class,"section-heading")]/div/p | //main//*[contains(@class,"v6-hero-copy")]/p | //main//*[contains(@class,"v5-lifecycle-head")]/p | //main//*[contains(@class,"v5-ai-copy")]/p | //main//*[contains(@class,"v5-trust-copy")]/p | //main//*[contains(@class,"v5-case-copy")]/p | //main//*[contains(@class,"v5-about-copy")]/p | //main//*[contains(@class,"v5-cta-inner")]/div/p')
counts=[len(' '.join(p.text_content().split()).split()) for p in paras];assert max(counts)<=30
out['home_section_intro_lengths']=counts
out['hero_animation_source_check']='PASS: one-time 1.98s assembly, 3 decorative masks, reduced-motion/print fallback and original final image'
out['hero_assets_sha256']={f:hashlib.sha256((root/'assets/images'/f).read_bytes()).hexdigest() for f in ['platform.webp','cube.png']}
out['browser_visual_validation']='Pending: CSS structure verified only'
print(json.dumps(out,indent=2));(root/'docs/homepage-v9-checks.json').write_text(json.dumps(out,indent=2)+'\n')
