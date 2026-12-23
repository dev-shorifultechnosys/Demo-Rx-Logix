"""Strict file:// navigation regression; never silently substitute index.html for a directory.
Run against the extracted package (Python 3 + lxml). Uses a temporary path with spaces
and Unicode to exercise URL escaping, like the client's Windows folder.
"""
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote, parse_qs
from lxml import html
import collections, json, shutil, tempfile, re
root=Path(__file__).resolve().parent.parent
counts=collections.Counter()
with tempfile.TemporaryDirectory() as temp:
    site=Path(temp)/'RxLogix V13 – bilingual 日本語'
    shutil.copytree(root,site)
    pages=sorted(site.rglob('*.html'))
    docs={p:html.parse(str(p)) for p in pages}
    def target(p,ref):
        u=urlsplit(urljoin(p.as_uri(),ref))
        assert u.scheme=='file',(p,ref,u)
        dest=Path(unquote(u.path)).resolve()
        assert dest.is_relative_to(site.resolve()),(p,ref,'outside package')
        assert dest.is_file(),(p.relative_to(site),ref,'not an explicit existing file')
        if u.fragment and dest.suffix=='.html':
            assert docs[dest].xpath('//*[@id=$id]',id=unquote(u.fragment)),(p,ref,'fragment')
            counts['fragment_checks']+=1
        return dest
    for p,d in docs.items():
        for el in d.xpath('//*[@href or @src or @poster or @srcset or @action]'):
            refs=[el.get(a) for a in ('href','src','poster','action') if el.get(a)]
            refs+= [v.strip().split()[0] for v in el.get('srcset','').split(',') if v.strip()]
            for ref in refs:
                if urlsplit(ref).scheme or urlsplit(ref).netloc:continue
                target(p,ref);counts['file_reference_checks']+=1
                if el.tag=='a':counts['clickable_local_links']+=1
        if p.name=='index.html':
            lang=d.xpath('//html/@lang')[0]
            switch=d.xpath('//a[@class="lang"]')[0]
            other=target(p,switch.get('href'));assert docs[other].xpath('//html/@lang')[0]!=lang
            assert docs[other].xpath('//body/@data-page')==d.xpath('//body/@data-page')
            counts['language_switches']+=1
            # Both desktop and mobile menus must lead to 14 distinct actual module files.
            for menu in ('menu-platform','mobile-menu'):
                links=d.xpath('//*[@id=$menu]//*[contains(@class,"product-menu")]//a',menu=menu)
                assert len(links)==14
                dests={target(p,a.get('href')) for a in links}
                assert len(dests)==14
                assert all(x.parent.name.startswith('pv-') and x.parent.parent.name=='platform' for x in dests)
                counts['module_menu_links']+=len(links)
    for locale in ('','ja'):
        p=site/locale/'index.html';d=docs[p]
        def actual(q):
            return [target(p,a.get('href')).relative_to(site/locale).as_posix() for a in d.xpath(q)]
        eq=d.xpath('//section[contains(@class,"v5-equation-section")]//a')
        assert [x.xpath('./strong/text()')[0] for x in eq]==['3','14','8','1']
        assert actual('//section[contains(@class,"v5-equation-section")]//a')==['platform/index.html','platform/index.html','solutions/index.html','pvone-ai/index.html']
        assert parse_qs(urlsplit(eq[0].get('href')).query)=={'group':['core']}
        assert not urlsplit(eq[1].get('href')).query
        assert actual('//*[@id="core-products"]//a[@class="v5-product-link"]')==['platform/pv-case-management/index.html','platform/pv-reports/index.html','platform/pv-signal/index.html']
        home_domains=d.xpath('//section[contains(@class,"v5-domain-section")]//a[@class="domain-card"]')
        idx=docs[site/locale/'solutions/index.html']
        domain_index=idx.xpath('//main//a[contains(@class,"domain-card")]')
        assert len(home_domains)==len(domain_index)==8
        assert {a.xpath('.//strong/text()')[0] for a in home_domains}=={a.xpath('.//h3/text()')[0] for a in domain_index}
        assert actual('//section[contains(@class,"v5-domain-section")]//a[@class="domain-card"]')==[target(site/locale/'solutions/index.html',a.get('href')).relative_to(site/locale).as_posix() for a in domain_index]
        ai=d.xpath('//section[contains(@class,"v5-ai")]//a[contains(@class,"btn")]')[0].get('href')
        assert urlsplit(ai).fragment=='example' and target(p,ai)==site/locale/'pvone-ai/index.html'
        cta=d.xpath('//a[contains(@class,"header-demo")]/@href')+d.xpath('//section[contains(@class,"v5-cta")]//a/@href')
        assert len(cta)==2 and cta[0]==cta[1]
        assert target(p,cta[0])==site/locale/'request-a-demo/index.html' and parse_qs(urlsplit(cta[0]).query)=={'source':['home']}
        assert len(d.xpath('//main//*[@data-home-feature]//a'))==3
        assert d.xpath('//video[@id="film-video"][@controls][@poster][not(@autoplay)]')
        assert d.xpath('//details[@data-film-transcript]')
        counts['homepage_main_local_links']+=len([a for a in d.xpath('//main//a[@href]') if not urlsplit(a.get('href')).scheme])
        counts['homepage_intent_checks']+=1
        if not locale:
            heading=' '.join(d.xpath('//h1')[0].text_content().split())
            assert heading=='You discover medicines. We power drug safety.' and len(heading.split())==7
            intros=d.xpath('//main/section//div[contains(@class,"section-heading")]//p | //main/section//div[contains(@class,"v6-hero-copy")]/p | //main/section//div[contains(@class,"v5-lifecycle-head")]/p | //main/section//div[contains(@class,"v5-ai-copy")]/p | //main/section//div[contains(@class,"v5-trust-copy")]/p | //main/section//div[contains(@class,"v5-case-copy")]/p | //main/section//div[contains(@class,"v5-about-copy")]/p | //main/section//div[contains(@class,"v5-cta-inner")]/div/p')
            assert all(len(x.text_content().split())<=30 for x in intros)
            counts['english_home_intro_checks']=len(intros)
    counts['html_files_checked']=len(pages)
result={'status':'PASS',**counts,'scope':'Strict file URL resolution on disk; no implicit index.html fallback; no browser rendering or click automation'}
(root/'docs/v13-file-navigation-qa.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps(result,indent=2))
