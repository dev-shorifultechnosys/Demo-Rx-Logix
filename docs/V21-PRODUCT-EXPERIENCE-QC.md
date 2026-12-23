# V21 — Premium Product Experience & Interactive Workflow
23 December 2026 · Private bilingual HTML/CSS/JS concept. Not a production release.

## Scope
- PV Case Management, PV Triage, PV Gateway and PV Portal: original product-specific instructional text, explicit synthetic examples, accessible user-operated workflow highlights, and coherent human review examples in English and Japanese.
- All 14 module templates (28 pages): typography, color, border and focus refinement; technical evaluation questions in open, labeled native expandable sections; compact connected-product links; clearer source/video controls.
- PV Analytics: a user-operated chart replay and a textual summary explicitly identifying the same population, period and values. PV DataHub retains its two-source/downstream diagram. No statistical chart has been invented for the four case modules.
- Existing authentic public RxLogix artwork retained only in private preview with pending approval label. No substitute product screenshot, stock illustration or invented technical performance metric was added.
- Existing public campaign source/video references retained with exact vs related-product distinction. Embed only after explicit activation on HTTP(S); no playback, title/duration/caption verification claimed. File preview falls back to the external official campaign source.
- Release-builder branch excludes unapproved module hero product art and video embed controls across all 28 localized module pages; catalog/domain product artwork also suppressed in this branch. This gate is NOT whole-site asset clearance: the prior homepage and resource templates retain their own approval requirements, and the private package contains media files. Do not publish it as-is.
- Shared navigation, header, footer, dialogs and both homepages unchanged. No live service integration or public publishing.

## Client workbook trace
Actual private workbook: RxLogix_Website_Requirements.xlsx.
SHA256: 83595f479eac5775e232e535924f6a3dbea5b47fe361457338e56be84b87c428.
Overview: 29 rows × 8 columns (144 non-empty cells). Requirements: 118 rows × 11 columns (1,143 non-empty cells). All 113 requirement IDs and workbook row numbers cross-checked against the existing 113-row audit in docs/V17-WORKBOOK-LINE-BY-LINE.md. All 113 remain Proposed in the client's unmodified workbook; not client acceptance. Historical evidence is distinguished from V21 validation below.

| ID | V21 implementation / current verification | Outstanding |
|---|---|---|
| NAV-01–05 | 138 shared shell comparisons; 3,864 module menu links, 138 locale links and explicit targets; existing isolated menu/focus substests pass | Real mouse, touch, keyboard, sticky-header and user testing |
| NAV-06 | Module-only CSS preserves brand palette and logo; improved typography, stroke/contrast and focus; reduced-motion CSS | Actual rendered comparison at all device widths, font installation, accessibility audit |
| NAV-07 | Short lead/capability copy, labeled native technical details, step summaries | Physical expansion and scroll-position test |
| PLA-01–02 | Existing catalog and architecture unchanged in private preview; filters regression passes | Product relationship approval and visitor test |
| PLA-03 | 28 localized module pages: benefit, challenge, capabilities, workflow, evidence, AI review, value, related links, contextual demo | Product approval of scope, dependencies and AI claims |
| PLA-04 | 12 locale pages have exact public art from 6 products; 16 have no approved dedicated art. All actual intrinsic image dimensions and alt checked; 12 localized campaign video references retained. No fake product UI. | Approved synthetic-data screenshots OR verified 60–90 second overviews with captions/transcripts, rights and identifier clearance; media playback |
| MOD-01 | SYN-104 receipt, missing onset date, returned fictional 2026-01-15, completeness review; step highlight both locales | Product signs off scenario |
| MOD-02 | SYN-201 and SYN-202 separate reason, priority, next action; highlight report/priority/routing columns instead of hiding rows | Product confirms workflow terminology |
| MOD-03 | Demo Organizations A/B and SYN-ACK-004; receipt not regulatory approval. AI suggestion checks the acknowledged record, human decision is consistent. | Product confirms terminology and accepted formats |
| MOD-04 | Event onset date request, read-only fictional response 2026-01-15, return to original review | Product confirms actual portal scope; legacy Intake source is related, not proof of PV Portal |
| MOD-05–11, MOD-13 | Prior module examples retained, shared evidence/accessibility updates | Individual actual product/AI approval and browser review |
| MOD-12 | Cohort A, Q1, A=12/B=8, difference 4. Visible text matches chart; user-controlled replay; no motion when reduced-motion enabled | Real browser visual replay and scientific interpretation sign-off |
| MOD-14 | Existing diagram connects case and study sources to PV Reports and PV Signal; shared DataHub | Product approval and browser test |
| USA-05 | Primary contextual demo next to product name and benefit in hero; questions expandable | 390×844 and 1440×900 rendered fold acceptance |
| All other IDs | Prior documented scope and historical evidence retained; both homepage and all 110 non-module pages byte-identical in private preview; regression run across all routes | See full existing 113-row audit. No new acceptance is inferred. |

## A-to-Z checks and design decisions
- Typography, content, context: system fallback stack remains because no licensed local web font was supplied. Strong H1 hierarchy, 16px-equivalent main text, 14–16px supplementary text, Japanese local fallback. Native Japanese editorial review remains pending.
- Color: contrast computed from declared colors, not pixel samples: white / #b94c18 5.11:1; #12334a / white 13.14:1; #9ab5c4 / #1b3a50 5.53:1; step-control outline #7897a6 / white 3.10:1; status #235b45 / #e3f0e9 6.75:1; #88380c / #ffebd9 6.93:1. No claim of whole-site WCAG conformance.
- Layout: use restrained navy, white, pale blue and copper palette, no extra decorative visualization; avoid different-height image cards in connected products. CSS mobile table wraps text, 44px controls and focus rings. Geometry remains unverified until actual browser run.
- Animation: intentional, short highlight transition; every step, example row and explanation remains accessible without JS; no auto-playing counter or chart; chart visual replay only in Analytics.
- Technical details: expanded by default, can collapse using standard details/summary; all questions remain in DOM. Browser layout/focus and screen-reader testing outstanding.
- Product media: CM public artwork is not certified synthetic; must not be treated as approved launch visual. Gateway, Triage and Portal no verified dedicated screenshot. Public related sources retain traceability, not exact-product evidence. Keep files private.
- Demo: existing context query maintained; form is private prototype, not real CRM.
- User asked charts: no fabricated distribution or efficiency numbers for case workflow pages. Only the workbook's synthetic Analytics comparison is charted.

## Test evidence
- 138 locale pages, 28 module pages, 8 interactive case page instances, 84 technical questions; 110 non-module pages unchanged and 138 shared shells compared.
- Static QA: 22,740 internal reference checks, 610 anchors, 1,128 images with alt, 0 errors.
- Strict file navigation: 23,056 file references, 618 fragments, 19,526 clickable local links, 138 language switches, 3,864 module menu links, 142 HTML files.
- HTTP: 344 requests, 138 pages, 59 assets, MP4/WebM ranges, missing/private routes pass.
- Controller isolation: 53 shared navigation checks; 84 V21 interaction assertions (workflow selection, highlights, reset, focus, reduced-motion chart replay); 4 video controller paths. EN/JA catalog and ROI logic passes.
- Release-gate temporary build: 28 module pages contained no unapproved module artwork or video embed controls.
- Confirmed source/document checks, not visual or browser E2E. Local Chromium wrapper exists but executable is missing; current environment cannot render a real browser matrix. No playback or user study conducted. Need desktop, tablet/mobile, zoom 200%, touch, keyboard, screen-reader, actual video controls and real user tasks (minimum 4/5 each device) before saying 100% QC or release accepted.

## Open preview
Extract ZIP, open index.html or OPEN-HOMEPAGE.bat. Use Platform menu or direct platform/pv-case-management/index.html etc. Select the Japanese language switch to see localized versions. For inline video playback testing use START-PREVIEW.bat (requires Node.js) or start-preview.sh, then inspect the public campaign player; playback remains externally dependent.

Developer files: source/build.mjs, source/experience-v21.mjs, assets/css/inner-v21.css, assets/js/inner-v21.js. Fresh tests source/v21-qa.py and source/v21-interaction-qa.mjs. Prior trace retained in docs.
