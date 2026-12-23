# V20 — Product detail final QC and public media trace
23 December 2026 | private bilingual website concept

## Scope and baseline
The four user-reviewed case-workflow pages were the starting point. The same fixes were applied to all 14 module pages in EN and JA: 28 updated index files. All 110 other index pages, including both homepages, compare byte-identical with V19. Header, footer, dialog shell compared across all 138 index routes; no changes. The existing hover/click mega-menu retains the V16 controller.

## Workbook trace
The two supplied xlsx copies have matching SHA-256. Both Overview (29 rows / 8 columns) and Requirements (118 rows / 11 columns) were read; 113 Proposed requirement entries remain the authority. Full existing row-level trace: V17-WORKBOOK-LINE-BY-LINE.md. This is a delta, not a claim that 113 requirements achieved launch acceptance.

| Requirement | V20 acceptance evidence | Status |
|---|---|---|
| PLA-01 | Existing module directory preserves 14 modules, 4/5/4/1 group selection and three core products. Controller fixture passed. | Source PASS |
| PLA-02 | Unchanged platform architecture with common data foundation and cross-group intelligence. | Baseline preserved |
| PLA-03 | All 28 localized pages have module-specific benefit, business challenge, three capabilities, workflow, evidence, AI scenario with decision owner and explicit human decision, value, related products, contextual demo. 84 technical questions visible. Product approval required for AI statements, dependencies and actual functionality. | Structure PASS; product approval open |
| PLA-04 | Six exact public product artworks with image alt and dimensions; three original official video campaign sources scoped to six modules. No fabricated product UI; synthetic workflow examples separate. Eight modules lack exact product artwork. Neither public screenshot contents nor video length/captions/transcript and publication approval are established. | **OPEN** |
| PLA-05 | 14 distinct module paths in both languages, parent links, context-specific demo query. Local HTTP route test and strict file links passed. Actual browser interaction and live CRM integration unverified. | Source/HTTP PASS |
| MOD-01 | Missing onset date, returned 2026-01-15, completeness review. | Synthetic example present |
| MOD-02 | Two reports, high vs standard, priority rationale and routing. | Synthetic example present |
| MOD-03 | Sender, recipient, SYN-ACK-004; receipt does not indicate regulatory approval. | Synthetic example present |
| MOD-04 | Requested onset date, fictional response, return to case review; readonly example form. | Synthetic example present |
| MOD-05 | Aggregate vs ad hoc sample with controller tabs. | Synthetic example present |
| MOD-06 | Pending workload and priority task. | Synthetic example present |
| MOD-07 | Finding, quality reviewer, resolution. | Synthetic example present |
| MOD-08 | Source table, report section, draft output. | Synthetic example present |
| MOD-09 | Parties, obligation, due date, responsible role. | Synthetic example present |
| MOD-10 | Alert, supporting case count, assessment, recorded disposition. | Synthetic example present |
| MOD-11 | Risk, mitigation, follow-up measure. | Synthetic example present |
| MOD-12 | Synthetic chart and matching cohort/period/values in text. | Synthetic example present |
| MOD-13 | Synthetic event, trial group, review question. | Synthetic example present |
| MOD-14 | Two source data types, PV DataHub, downstream Reports and Signal. | Synthetic example present |

## Exact media mapping
The six local product artwork files are retained from V19. See source/media-v19.mjs for direct original image URLs. These are public assets only, not client-approved synthetic-data art. The CM image includes visible names/record identifiers that require review and replacement/redaction approval before release. Do not claim absence of customer/patient identifiers.

| Module | Hero | Video / public source |
|---|---|---|
| PV Case Management | Exact public artwork | [Case Management campaign](https://rxlogix.com/request-a-demo/pv-case-management-2/) — public source contains YouTube iframe Dj0wnwzd1PI. Remote thumbnail placeholder observed; availability not verified. |
| PV Triage | Resource panel | Related Case Management campaign, not a dedicated Triage demo. |
| PV Gateway | Resource panel | [Gateway product information](https://rxlogix.com/platform/pv-gateway/). Old URL redirects to current page; retrieved gateway_bk.png is decorative background, not a product screenshot, excluded. |
| PV Portal | Resource panel | [Historical PV Intake article](https://rxlogix.com/pv-intake-go-live-on-rxlogix-aws-cloud/) explicitly related product, not Portal screenshot. |
| PV Reports | Exact public artwork | Related official webinar; campaign video scope not verified, no video embedded. |
| PV Central | Resource panel | [Central & Quality joint campaign](https://rxlogix.com/request-a-demo/pv-central-pv-quality/), YouTube iframe 9P9q82bASag. |
| PV Quality | Exact public artwork | Same Central & Quality joint campaign scope. |
| PV Publisher | Exact public artwork | Related official webinar. |
| PV Agreements | Resource panel | Related PV Publisher product information; no dedicated video/image asserted. |
| PV Signal | Exact public artwork | [Signal & Analytics joint campaign](https://rxlogix.com/request-a-demo/pv-signal-analytics/), YouTube iframe jWsDUoMbDcg. |
| PV Risk Manager | Exact public artwork | Official product page link. |
| PV Analytics | Resource panel | Same Signal & Analytics joint campaign scope. |
| PV Clinical | Resource panel | Historical PV Clinical article. |
| PV DataHub | Resource panel | Official product page link. |

Search of public old URLs, current official site media catalogue and campaign resources did not establish missing exact product images. No claim that none exists. Joint video thumbnails are promotional, one with a performance claim; excluded to avoid passing marketing artwork or unverified metrics off as product evidence. No video downloaded or modified. No third-party video requests occur until intentional activation. In HTTP preview, privacy-enhanced YouTube embed is loaded on action; the official source remains available; file:// uses external official source. Individual videos may be unavailable, blocked, time-dependent, or require new approval.

## Design changes
- Stronger legibility and main heading rhythm, responsive source panel, restrained brand navy, copper and blue-green tones.
- Consistent complete capability borders; no stretched empty related-product cards.
- Accessible semantic workflow table and status labels; numbered steps represent actual sequence. No synthetic product-interface art.
- Product resource section and three technical questions are directly visible; added jump target. AI scenario now includes input, suggestion, owner and reviewer decision. Synthetic form, chart and shared-data diagram retained because workbook expressly requires them.
- Video activation has native link fallback, close control and focus restore. Motion is restrained and respects reduced-motion.
- Both languages use existing approved design fonts. Native Japanese copy acceptance and actual font metrics still require review.

## Executed QC
- v20-qa.py: PASS 138 shell comparisons, 2 unchanged homepages, 28 module pages, 12 exact product artwork pages, 16 resource-led pages, 12 official-video-resource pages and 84 technical questions.
- 28 changed index files; 110 unchanged.
- static-qa.py: PASS 138 index routes, 22,684 internal references, 610 anchors, 1,128 image alt attributes, zero errors.
- v13-file-navigation-qa.py: PASS strict file references, 138 language switches, 3,864 module menu links.
- http-qa.py: PASS 342 requests / 138 pages; local MP4/WebM range requests and missing/private route checks.
- v15-controller-qa.mjs: PASS 53 isolated disclosure/focus assertions; 180ms hover open and 320ms hover close.
- v11-logic-qa.mjs: PASS EN/JA module filters and calculator fixtures.
- v20-video-qa.mjs: PASS 4 mocked paths: HTTP/HTTPS lazy iframe lifecycle, file fallback, invalid ID. This does not establish remote playback.
- Browser executable unavailable (system Chromium wrapper has no binary); full-size desktop/mobile visual rendering, actual focus/touch navigation, text wrapping, contrast across rendered gradients, video playback and accessibility are **not verified**. No 100% launch certification.

## Remaining gates
1. Obtain approved synthetic-data screenshot or exact 60–90s overview for every module, including eight without exact imagery; caption/transcript and no customer/patient identifiers. Verify existing six public screenshots too.
2. Product/legal approval of AI, dependencies, regulatory claims, images, videos and permissions.
3. Browser matrix at 360/390/768/1024/1440 and larger desktop; keyboard/touch, Japanese wrapping/font, video playback/captions, contrast, CTA/destination/integration verification.
4. Production records, forms/CRM, analytics/privacy/cookie configuration, approved content and security; the package is an offline concept only.
