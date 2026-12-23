# RxLogix V13 — Homepage workbook review & navigation correction
**22 December 2026 | Private bilingual concept | Not client acceptance**

## Scope
Reviewed both workbook worksheets (Overview: 29 rows; Requirements: 118 rows). The requirement ID/priority/status matrix contains all 113 original IDs across 14 areas; no omissions or changed original statuses. Every original requirement remains **Proposed**. All 11 Homepage rows are accounted for, including the launch acceptance gates listed below. The 13 visual sections are retained from the approved working concept, not expanded for decoration. English and Japanese share equivalent destinations and structure.

## Part-by-part Homepage review against the Requirements worksheet

| ID | Actual V13 implementation and checked evidence | Remaining before acceptance |
|---|---|---|
| HOM-01 | Exact seven-word headline: “You discover medicines. We power drug safety.” Explore the Platform opens platform/index.html; Watch Film reaches the inline brand-film area. Official cube and unchanged integrated hero. | Five first-time visitors per device; at least four must identify RxLogix as drug-safety technology provider in the proposed 10-second test. |
| HOM-02 | Still poster, native inline play/pause, two caption tracks, English/Japanese transcript, volume, expand/reduce, close, Escape/focus restoration and error fallback. Concept film only; approved-media gate exists; isolated media logic passes. | Actual approved cinematic film/media rights and caption/transcript review; actual playback, failure, keyboard and focus QA in target browsers. File-origin caption restrictions may require local HTTP. |
| HOM-03 | 3 × 14 × 8 × 1 immediately after hero; each number and its whole label are a single link. 3 -> platform/index.html?group=core; 14 -> full unfiltered platform/index.html; 8 -> solutions/index.html; 1 -> pvone-ai/index.html. Both languages verified; customer rail follows, not interposed. | Real keyboard/touch and usability checks. |
| HOM-04 | Real official core-product visuals, task-first labels “Manage cases”, “Prepare reports”, “Detect signals”, one benefit per card; each points to exact matching product/index.html. All 14 modules and hero Explore point to full platform index. | Product/editorial approval and real tap testing. |
| HOM-05 | 8 labeled domain icons, compact grid. Matching labels and ordered direct targets compared against Solutions index in both locales. | Product confirmation of domain mappings and availability; keyboard/touch testing. |
| HOM-06 | Same SYN-104 illustrative AI suggestion and separate human reviewer action, detail link opens pvone-ai/index.html#example. Exact anchor verified. | Actual Product/safety approval of example, workflow and language. |
| HOM-07 | Efficiency, productivity and business case rows link to build-vs-buy, ownership-costs and ROI pages, plus public reference. Approved metric registry requires qualified unit/scope, period, baseline, method, evidence and independent approval. Unapproved rates are not shown. Synthetic approval/expiry build tested. | Client must supply approved efficiency, productivity and ROI figures, scope and evidence. No invented values. |
| HOM-08 | Moving source-derived nine-color customer-logo rail, Trust Center, governance/validation, public regulator references and locations links. Credential/logo/regulator approval and expiry gates. Home trust links and hosting fragment verified. | Written permission for logo and regulator references, genuine certification validity/scope. The rail is private preview only, not permission to publish. |
| HOM-09 | Qualitative public consolidation case teaser links to actual complete local case reference; common approved outcome register, permission and expiry gate. Unpublishing removes the teaser/detail at rebuild. | Client-approved attributed result consistent with full case, verified baseline/period and permission. |
| HOM-10 | Three recent known public-source records featured: Nordic PV Day (past event), PV Signal & PV Analytics (archive webinar announcement), PVOne.AI (news). Each links to actual local detail. Event archive/upcoming and expiry gates, drafts excluded; release-only approved resource gate tested. | Presently no approved webinar recording or live upcoming registration. Current approved Interact editorial feed/CMS and ongoing expiry rebuild required. |
| HOM-11 | Closing Request a Demo identical header form destination (request-a-demo/index.html?source=home); local consent gates known-page source attribution; direct confirmation file target. No personal details transmitted. | Real Salesforce/CRM, secure server receipt, territory routing, consent & attribution configuration and acceptance testing. |

## Overview and cross-cutting checks
The Overview launch goal is to find a product, play a recording and request a demo without help. The workbook specifies 4/5 completion on each device type, search and Japanese at launch, 14 modules including three core products and PV DataHub, native Japanese review and Product confirmation of regional availability. All 113 original IDs and priorities are represented in requirements-trace.csv (Navigation 7, Home 11, Platform 5, Modules 14, Solutions 2, Domains 8, PVOne.AI 3, Value 8, Interact 8, Company 6, Demo 7, Utilities 5, Delivery 14, Usability 15).

- NAV-01–05 / USA-01–04: five menu labels retained in exact order; 14 distinct product destinations in desktop and mobile menus on every route, equivalent bilingual breadcrumb/footer/header paths, search and language controls. Actual browser keyboard/touch/viewport acceptance pending.
- NAV-06–07: existing original visual direction retained. English homepage headline and eleven section introductions counted, each 30 words or fewer (longest 17). Final design approval, accessibility and inner-page copy audit remain client/browser gates.
- USA-07–11: direct Interact, webinar/search/contextual demo routes fixed. No floating chat overlay, newsletter interruption or autoplay. File-origin history/storage handling is defensive, but actual back/forward state and consent tests should use HTTP.
- USA-12–15: actual first-time visitor test and approved recordings / sandbox receipt still required. Do not mark rows Accepted prematurely.
- About + inline film and connected safety lifecycle map are deliberate design additions supporting customer understanding, not separate mandatory Home rows. No unnecessary sections added.
- The English/Japanese page structure remains unchanged and real existing product artwork is preserved; formal brand/legal and Japanese native review pending.

## Regression: local Windows directory-listing symptom
**Before:** clicking a path such as ./platform/ in a file:// page navigated to a directory index. This works only when an HTTP server maps the directory to index.html.

**After:** private-preview URLs use explicit filenames, e.g. ./platform/index.html, ./ja/index.html, ./platform/pv-reports/index.html, ./pvone-ai/index.html#example. Both static HTML generation and dynamic JavaScript URL creation use the same convention. Query/anchor routing remains intact. Standalone publication returns corrected. Canonical/hreflang metadata follow preview mode; release SITE_ORIGIN retains clean directory routes. No user-side edit needed.

Extract the full ZIP first. Open index.html or OPEN-HOMEPAGE.bat (Windows). For a browser-standard HTTP experience, use START-PREVIEW.bat or node source/serve.mjs. A browser may scope cookie preferences and session state differently for file origins; captions may also require HTTP. Local form has no real sending. External references require internet.

## QA results
- 142 HTML files (138 app routes, two standalone 404s, two standalone publications).
- 21,434 local file references including 19,436 local clickable links, 556 fragment checks. Strict URL checking in an extracted temporary folder containing spaces and Unicode. No silent directory-to-index resolution. Zero missing/directory targets.
- 100 homepage main local links total (EN + JA), exact homepage destinations and labels verified. 3,864 menu module link checks, 138 equivalent-language checks.
- 2,208 dynamic URL tests across languages, depths and URL modes; 32 history-error fallback tests. Includes dynamic search, typo, filter redirects and confirmation route helper.
- 331 HTTP request checks: all clean and explicit page URLs, assets, media byte range, source/docs protection and localized 404. All passed.
- Existing module/domain structure, video/logo control logic, filters, calculations, approval gates and consent tests rerun. These are static, isolated logic or local HTTP checks; not actual screen/device QA.
- Real browser rendering, click journeys, performance, accessibility, native Japanese, client source permissions and production integrations pending. Optional browser suite includes a file navigation regression.
