"""V17 source-level acceptance regression; browser/native-language QA separate."""
from pathlib import Path
from lxml import html
from urllib.parse import parse_qs,urlsplit
import json,re
from collections import Counter
root=Path(__file__).resolve().parent.parent
old=root.parent/'RxLogix-V16'
counts=Counter(); kinds={}
def read(p):return html.parse(str(p))
for p in sorted(root.rglob('index.html')):
    d=read(p)
    home=p.relative_to(root).as_posix() in ('index.html','ja/index.html')
    assert len(d.xpath('//main//h1'))==1,p
    assert bool(d.xpath('//link[contains(@href,"inner-v17.css")]'))!=home,p
    if old.exists():
        q=old/p.relative_to(root)
        assert q.is_file(),p
        if home:
            assert p.read_bytes()==q.read_bytes(),p
            counts['unchanged_homepages']+=1
        # Ensure identical shared markup and no accidental action loss.
        prior=read(q)
        for selector in ('//header[contains(@class,"site-header")]','//footer','//body/nav[contains(@class,"breadcrumb")]','//body/dialog'):
            assert [html.tostring(el) for el in d.xpath(selector)]==[html.tostring(el) for el in prior.xpath(selector)],(p,selector)
        counts['shared_shell_comparisons']+=1
    if not home:counts['inner_pages']+=1
    if d.getroot().get('lang')=='en':
        selectors='//main//*[contains(concat(" ",normalize-space(@class)," ")," section-heading ")]//p | //main//section[contains(@class,"page-hero")]//div[contains(@class,"page-hero-inner")]/div[1]/p | //main//*[contains(@class,"v11-problem")]/p'
        for el in d.xpath(selectors):
            n=len(re.findall(r"\b[\w]+(?:[-’'][\w]+)*\b",' '.join(el.itertext())))
            assert n<=30,(p,n)
            counts['english_intro_checks']+=1
    if d.xpath('//main/section[contains(@class,"v17-module-hero")]'):
        counts['module_pages']+=1
        h=d.xpath('//main/section[1]//h1')[0].text_content()
        assert h.startswith('PV '),p
        slug=p.parent.name
        hero=d.xpath('//main/section[1]//*[@data-hero-kind]')[0]
        kinds.setdefault(slug,hero.get('data-hero-kind'))
        assert len(d.xpath('//*[@id="workflow"]//*[contains(@class,"v17-workflow-layout")]'))==1,p
        assert len(d.xpath('//*[@id="workflow"]//*[contains(@class,"workflow-steps")]/div'))==3,p
        assert d.xpath('//*[@id="workflow"]//*[contains(@class,"example-rows")]/div'),p
        assert len(d.xpath('//*[@id="capabilities"]//*[contains(@class,"v11-capabilities")]/article'))==3,p
        assert d.xpath('//*[@id="intelligence"]//*[contains(@class,"v11-ai-record")]/div[2]'),p
        related=d.xpath('//*[@id="related-products"]//*[contains(@class,"v17-related-grid")]')[0]
        assert len(related.xpath('./a'))==int(related.get('style').split(':')[-1])
        assert any(parse_qs(urlsplit(a).query).get('product')==[slug] for a in d.xpath('//main/section[1]//a/@href'))
        counts['contextual_module_demo_checks']+=1
    if d.xpath('//main/section[contains(@class,"v17-domain-hero")]'):
        counts['domain_pages']+=1
        assert d.xpath('//*[@data-concept-record]'),p
        assert any(parse_qs(urlsplit(a).query).get('domain')==[p.parent.name] for a in d.xpath('//main/section[1]//a/@href'))
        counts['contextual_domain_demo_checks']+=1
assert counts['module_pages']==28 and counts['domain_pages']==16 and counts['inner_pages']==136
assert len(kinds)==14 and len(set(kinds.values()))==12,kinds
for locale in ('','ja/'):
    heads=[read(root/locale/'platform'/slug/'index.html').xpath('//*[@id="capabilities"]//h2')[0].text_content() for slug in kinds]
    assert len(set(heads))==14
    for slug,selector in {'pv-triage':'//*[@data-priority="high"]','pv-gateway':'//*[contains(@class,"v17-exchange")]','pv-portal':'//*[contains(@class,"v11-followup")]//input[@readonly]','pv-reports':'//*[@data-report-tab="adhoc"]','pv-analytics':'//*[contains(@class,"v11-chart")]','pv-datahub':'//*[contains(@class,"v11-data-flow")]'}.items():
        assert read(root/locale/'platform'/slug/'index.html').xpath(selector),(locale,slug)
out={'status':'PASS',**counts,'hero_kinds':kinds,'browser':'NOT RUN','native_Japanese':'PENDING'}
(root/'docs/v17-inner-checks.json').write_text(json.dumps(out,indent=2,ensure_ascii=False)+'\n')
print(json.dumps(out,indent=2,ensure_ascii=False))
