# V15 — Premium bilingual enterprise mega-navigation
23 December 2026 | Private working preview

## Scope and visual direction
V14 is the frozen homepage and content baseline. The only newly designed surface is the shared header's disclosed navigation. V15 reuses the logo, typography palette, original icons, platform cube/optimized artwork, official webinar banner and existing illustrative research-office image. It does not add a new image asset or alter the 13 homepage sections, footer, inner pages, media, contact and demo behavior, language destinations, or published content. Illustrative human imagery is labeled as such. No new approved webinar replay, numbers, certifications or endorsements are asserted.

- **Platform**: four pastel workflow group cards (4 / 5 / 4 / 1 direct module links), three core products emphasized, shared data foundation, and two compact groups for platform/innovation and business value/trust with 9 more direct links.
- **Solutions**: eight compact icon tiles and all-solutions link.
- **PVOne.AI**: narrower navy panel with three direct links and short task descriptions.
- **Interact**: six content types + visual link to webinar catalogue + All resources; seven direct categories on mobile. If a genuinely current approved feature is present, the approved detail can be featured and the separate category link retained. Current private preview has no approved featured webinar. No repeat catalogue link in the default desktop layout.
- **Company**: six direct links in two columns plus existing image (illustrative, not actual RxLogix people). Image/context is omitted on handheld screens to keep navigation compact.
- **Language**: all non-brand descriptions and labels EN/JA, official product names retained. Japanese toggle is English on desktop, EN on mobile. Existing corresponding page switch retained.
- **Interaction**: click/touch disclosure, single open desktop panel, explicit close, outside click/focus departure, Escape restores trigger, keyboard activation moves to first link, Arrow Down and logical Tab endpoints, current-page indication, accessible names and reduced-motion CSS. Mobile directory shows all 14 links immediately with no extra accordions, uses vertical scroll and 44px+ source minimum tap heights; fixed header demo stays outside. CSS responsive cutoff matches existing 920px header breakpoint.

## Workbook trace (both Overview and Requirements)
The workbook's 113 items are all Proposed. Scope unchanged. Sources checked: NAV-01–07, USA-03, USA-04, USA-07, USA-11, UTI-02, MOD-01–14, SOL-01, VAL-01–08, COM-01–06. V15 retains all links, no nested dropdown, separate search/language controls, original logo and demo target, five labels in required order. Full native-device, native Japanese, user acceptance and backend routing remain open. See earlier V14 homepage audit for HOM-01–11 approval gates.

Public research basis: RxLogix's current platform page; Veeva Safety Suite and ArisGlobal Safety ecosystem for task/product organization; Nielsen Norman Group Mega Menus Work Well for Site Navigation and Menu-Design Checklist; W3C APG Example Disclosure Navigation Menu. Not a replica of a competitor interface.

## Verification results
- 138 localized routes (69 EN + 69 JA), 140 navigation-bearing HTML files including standalone 404s, 2 unchanged publication files.
- **140 main-through-end HTML byte comparisons passed** against V14. 46 original static assets excluding the navigation controller byte-identical, including all original image and media files, and all old CSS.
- **49 existing links per locale** across the five menus: 23 Platform, 9 Solutions, 3 AI, 8 Interact, 6 Company. Exact destination multiset unchanged across every generated route, and mobile retains 49. 3,920 module link instances verified including 404 standalone pages.
- **22,414 strict local file references**, 19,436 clickable local links, 556 fragments, 138 language switch links, 3,864 module links on the 138 routes. No missing links or implicit directory fallbacks. 100 homepage main local links unchanged.
- Static QA: 138 routes, 22,104 internal references, 1,102 image alt checks, no errors. HTTP smoke test: 333 requests passed. Dynamic URLs: 2,208 checks and 32 fallback checks. V15 controller: isolated DOM fixture passed 24 open-state and focus assertions, plus auxiliary state checks. 
- Regression checks for the unchanged logo rail + inline film, calculator/filter logic, publication approvals, and unchanged inner-page structure also pass.
- Actual browser executable missing in this workspace. **No rendered browser viewport, screenshot, computed tap geometry, real interactive keyboard or screen-reader acceptance pass claimed**. A dedicated optional Playwright recipe is included, source/v15-browser-qa.cjs, covering both locales at 320/360/390/768/920/921/1024/1280/1440/1920 and 5 desktop panels, mobile direct navigation, focus/Escape and overflow. User can run locally with Node and Playwright; verify Japanese editorial wording with native reviewer.
- The V14 content approval, publication, brand-film, CRM and native usability gates remain unchanged. This package is a private static frontend preview, not client launch acceptance. 

## Local QA commands
From the extracted V15 folder:
```sh
node source/build.mjs
python source/v15-navigation-qa.py  # Requires original V14 sibling folder and Python lxml
node source/v15-controller-qa.mjs
python source/v13-file-navigation-qa.py
python source/static-qa.py
node source/v13-navigation-logic-qa.mjs
python source/http-qa.py
# Real browser: install Playwright and Chromium, then run local server separately:
# node source/serve.mjs
# node source/v15-browser-qa.cjs
```
