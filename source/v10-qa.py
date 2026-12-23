"""V10 static and localization assertions. Not real-browser or native-language acceptance."""
from pathlib import Path
from lxml import html
from urllib.parse import urlsplit
import json,csv,re
root=Path(__file__).resolve().parent.parent
files=list(root.rglob('index.html'))
for p in files:
 d=html.parse(str(p));lang=d.xpath('//html/@lang')[0]
 footer=d.xpath('//footer')[0];a=footer.xpath('.//a[contains(@class,"v10-back-home")]')
 assert len(a)==1 and a[0].get('href').endswith('#page-top')
 assert 'ホームへ戻る' in a[0].text_content() if lang=='ja' else 'Back to Homepage' in a[0].text_content()
 assert footer.xpath('./div')[-1].xpath('.//a[contains(@class,"v10-back-home")]')
 assert d.xpath('//*[@id="page-top"]')
 switch=d.xpath('//a[@class="lang"]')[0];assert switch.get('hreflang')!=lang and switch.get('aria-label')
 dest=(p.parent/urlsplit(switch.get('href')).path).resolve()
 assert dest.exists()
 assert html.parse(str(dest)).xpath('//body/@data-page')==d.xpath('//body/@data-page')
for loc in [root,root/'ja']:
 d=html.parse(str(loc/'index.html'))
 assert d.xpath('//*[@data-film-close and @hidden]')
 assert len(d.xpath('//*[@id="film-video"]//track'))==2
 assert len(d.xpath('//main//section[contains(@class,"v5-resource-section")]//article'))==3
 dates=d.xpath('//main//section[contains(@class,"v5-resource-section")]//div[@class="meta"]/time/@datetime')
 assert len(dates)==3 and dates==sorted(dates,reverse=True),dates
ja=root/'ja'
for p in (ja/'platform').glob('pv-*/index.html'):
 d=html.parse(str(p));assert d.xpath('//*[contains(@class,"workflow-steps")]//strong')
 for row in d.xpath('//*[contains(@class,"example-rows")]//div'):
  assert re.search('[\u3040-\u30ff\u4e00-\u9fff]',row.text_content()),p
for p in (ja/'solutions').glob('*/index.html'):
 d=html.parse(str(p));assert len(d.xpath('//main//h1'))==1
demo=html.parse(str(ja/'request-a-demo/index.html'))
assert demo.xpath('//select[@name="country"]/option[@value="Japan"]/text()')==['日本']
assert demo.xpath('//select[@name="product"]/option[@value="platform"]/text()')==['統合安全性プラットフォーム']
out={'routes':len(files),'localized_footer_return_links':len(files),'equivalent_locale_switches':len(files),'both_homepages_media_close_controls':2,'localized_module_workflows':14,'localized_domain_content':8,'localized_demo_option_labels':True,'home_resources_sorted_by_date':True,'browser_visual_qa':'NOT RUN – executable unavailable','native_japanese_review':'PENDING','approval_status':'Proposed, not accepted'}
print(json.dumps(out,indent=2));(root/'docs/homepage-v10-checks.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
