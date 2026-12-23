# RxLogix V11 — Bilingual inner-page redesign and QA
22 December 2026 · Private contest preview · Not a production sign-off

## Workbook review
Both original worksheets reviewed in full: Overview (29 rows) and Requirements (118 rows). All 113 requirement IDs, original priorities, routes, and Proposed status remain recorded in requirements-trace.csv. The workbook is not altered or redistributed. V10 homepage acceptance evidence is retained in HOMEPAGE-V10-QA.md; its EN and JA main markup was verified identical between V10 and V11.

## Implementation
- 64 EN + 64 JA index routes (128 total, 126 inner pages). Shared header, footer, original homepage palette, fonts, spacing, orange CTA, restrained cool/warm surfaces, consistent icons and original assets. New inner stylesheet does not affect either homepage.
- Platform: 3 core / 14 modules / 8 domains / 1 intelligence, click-through directory, relational architecture, module filters. Three core product artwork heroes; 11 bespoke fictional module records per locale. All module pages have challenge, capabilities, workflow, AI recommendation and decision owner, business value and linked products. Special reports tabs, portal follow-up, analytics comparison and DataHub diagram.
- Solutions: 8 distinct domain scenarios, meaningful fields, proposed product association and explanation, context-aware demo CTA.
- PVOne.AI: same SYN-104 hero example as home, task-oriented agent directory, and synthetic 4-stage governance trace. Fictional score/model and human decision clearly distinguished from released behavior.
- Business value: separate build/buy, ownership cost, ROI, regulator references, innovation and trust layouts with transparent comparison/calculators; no invented ROI, certification or regulatory endorsement.
- Interact: seven resource categories, combined filters, dated public-source news and archived webinars, concept signal clip with native playback and caption options, downloadable EN/JA HTML overview. Genuine empty states for unverified podcasts/events; no invented replay or registration.
- Company: differentiated About, Leadership, Locations, Careers, Partners and Contact pages; public source references, region filter, real official names/roles where verified. No made-up portraits, jobs or partnerships.
- Utility: equivalent locale routes, contextual demo form, local-only receipt, search and typo suggestions, privacy/safety paths and custom 404. Whitelisted query context retained on language switch; no form data copied between URLs.

## Measured QA
| Check | Result |
|---|---|
| Build | 64 English + 64 Japanese |
| Static HTML references | 19,496 internal references; 516 anchors; 406 images checked for alt; 0 errors |
| Local HTTP | 182 requests; all 128 routes and 45 assets; valid/invalid MP4/WebM ranges; missing and private path responses PASS |
| Inner structural assertions | 28 module pages, 16 domain pages, 44 contextual demo links, 48 accurate image dimensions, 126 stylesheet links PASS |
| Homepage preservation | Both EN and JA main markup byte-equivalent after serialization |
| Locale links and Back to Homepage | 128 each PASS |
| Isolated JS controller tests | EN/JA filter counts, 5-year accumulation, ROI, zero-cost/negative validation PASS |
| Existing mock DOM media and logo loop | Both languages, 40-second loop, pause/resume and release gate PASS |
| Actual browser/device renders | NOT RUN — browser binary unavailable; local HTTP/file not reachable by cloud browser |
| Native Japanese review | PENDING |
| Workbook acceptance | Proposed; no client approval assumed |

## Pending gates
This is a working local HTML/CSS/JS preview, not a production site or full release acceptance. CSS responsive rules, raster dimensions and high-resolution cube alternatives are present; actual viewport rendering, performance, animations, keyboard/screen-reader behavior and video playback on real devices have not been independently validated. Run browser-qa.cjs with Playwright/Chromium across 360/390/768/1024/1440/1920 widths, and repeat on Safari, Android and Firefox as required; perform workbook 4/5 first-time visitor tasks and WCAG 2.2 AA acceptance. Native review is necessary for Japanese regulated language. Product/media/release scope, case attribution, logo rights, certifications, official film, podcast/event/recording availability, authored content and careers need client confirmation.

The demo submits no personal information to a real service. Actual Salesforce lead creation and Japan routing, validation, retry/recovery, consent storage, analytics, secure CMS, claims register, publication approvals, access security, backups, redirects, production privacy/safety processes and launch verification require client-side integration and acceptance. Do not deploy this private preview until authorized.
