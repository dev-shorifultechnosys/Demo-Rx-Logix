# V25 inner-page QC — private client concept, 23 December 2026

V25 is a refinement of V24, not a deployment or a representation of client acceptance. Both homepage HTML files and all 61 prior assets are byte-identical. V25-specific CSS is loaded only on 146 inner routes. Original workbook contains 113 Proposed, zero Accepted. The two sheets were reread and V25-WORKBOOK-TRACE.md contains each requirement and acceptance criterion, prior gaps, and the V25 disposition.

## Implemented design and content
- 14 product-specific variants in English/Japanese (28 routes), consistent family accents and icon placement, distinct triage priority comparison, sender/recipient/acknowledgement, case and portal follow-up, analytics comparison, shared data context. Semantic status colors distinguish open/attention, work in progress, completed and neutral. No fake product artwork.
- 20 example-only hero routes remove the repetitive "Explore the example" action from the right side; existing primary demo/secondary workflow actions stay on the left. Related official video shortcut where previously available; it does not assert verified dedicated product demo. The four historical product images are still pending privacy/rights/release approval and remain suppressed in release mode. No new dedicated screenshots.
- 28 product pages contain 3 capabilities, 3 actual workflow steps, 4 scoped human oversight fields and 3 technical evaluation questions; product-specific context strengthens technical questions without making regulated compliance or feature availability promises.
- 16 localized domain routes now present a single recommendation in the hero, the original exact synthetic scenario, and a direct product workflow link. All 7 alternative domain links retained. No duplicate recommendation section. Both product and domain context on both demo actions.
- Platform directories use consistent task/name/benefit cards and direct links; no mismatched heights from missing product artwork. All 4/5/4/1 groups preserved.
- Interact type-first navigation in both heroes. 132 compact text-first resource card occurrences, with real public artwork only where previously available. Removed generic illustrative primary-content images throughout inner pages (existing shared header/menu and homepage preserved); Solutions/About use authentic shared platform artwork with explicit captions. Career route prioritizes official recruitment rather than placeholder culture tiles. Native company imagery, leadership portraits and current vacancy feed require client approval.
- Resource detail closing CTA passes relevant module/domain. All prior app runtime and assets unchanged. Native browser device test not executed.

## Public technical source review
Public descriptions consulted; source marketing metrics not promoted as approved facts:
- https://rxlogix.com/platform/pv-gateway/ — electronic regulatory data exchange and configured acknowledgement/protocol discussion.
- https://rxlogix.com/platform/pv-datahub/ — PV data warehouse, ICH E2B(R3) model, mapping and access evaluation.
- https://rxlogix.com/platform/pv-central/ — workload, deadlines and oversight.
- https://rxlogix.com/platform/pv-risk-manager/ — risk management plan and RMP/REMS scope evaluation, not compliance guarantee.
- https://rxlogix.com/platform/pv-quality/ — issue management, CAPA and closure evidence evaluation.
- https://rxlogix.com/platform/pv-publisher/ — document authoring, appropriate output format checks such as PBRER/DSUR.
- https://rxlogix.com/platform/pv-case-management/ and https://rxlogix.com/platform/pv-signal/ — intake/follow-up and assessment; no unapproved published performance estimates.
- https://rxlogix.com/rxlogix-pv-reports-analytics-webinar-2/ and https://rxlogix.com/webinars/ — announcement and archive references; replay rights/availability unverified.

## Executed tests, final V25
| Check | Result |
|---|---|
| Previous routes | PASS: 148 of 148 |
| Homepage preservation | PASS: both HTML files byte-identical |
| Shared asset preservation | PASS: 61 original assets byte-identical |
| New inner-only style | PASS: 146 routes |
| V25 module-specific variants | PASS: 28 |
| Domain-specific next action and direct workflow | PASS: 16 |
| Hero and closing module demo context | PASS: 56 links |
| Hero and closing domain demo context | PASS: 32 links |
| Semantic status labels | PASS: 82 statuses |
| Repetitive hero workflow action removed | PASS: 20 |
| Format-first resource heroes | PASS: 2, seven links each |
| Compact text-first resource cards | PASS: 132 occurrences |
| Consistent 14-card directory | PASS: 2 locales, counts 4,5,4,1 |
| Generic illustrative primary-content photos | None on 146 inner pages |
| Static markup integrity | PASS: 24,816 internal checks, 686 anchors, 1,176 image-alt checks; 0 errors |
| Strict local file navigation | PASS: 25,136 references, 694 fragments, 21,002 clickable links, 148 language switches, 4,144 menu module links |
| HTTP smoke | PASS: 367 requests, 148 pages, 62 assets, video ranges and missing/private paths |
| Workflow fixture | PASS: 216 assertions |
| Menu fixture | PASS: 53 assertions |
| Zoom fixture | PASS: 20 assertions |
| Calculator fixture | PASS: 36 assertions |
| Dynamic URL/history logic | PASS: 2,368 routes and 32 fallback checks |
| Video controller fixture | PASS: 4 paths |
| Release gate in temporary copy | PASS: 112 eligible localized routes, unapproved product art and preview archive suppressed |
| Actual rendering | NOT COMPLETED: 0 viewport checks; browser executable missing; no screenshots generated |

## Outstanding acceptance / visual review
- Private local browser screenshot script provided in source/v25-browser-qa.cjs. Requires Playwright and installed browser. It can capture 146 inner pages at 390 and 1440 widths, with optional 360/768/1024 matrix. It is source/geometry smoke testing only; manually inspect the actual screens, icon positions, text and animation. Actual renderer was attempted here but failed because /usr/lib/chromium/chromium is missing.
- Native Japanese review and actual accessibility WCAG 2.2 AA validation, all keyboard/touch, 200% reflow and reduced-motion behavior.
- Approved dedicated 60–90s product demos and screenshots with synthetic data, captions and transcript, approved corporate film, customer evidence/logo rights, release catalog, actual source playback.
- Approved product/domain availability, precise AI claims, technical and regulatory review. 
- Client's exact usability tests (4 of 5 per device, 10-second headline recognition, 20-second reporting discovery, 30-second recording, 60-second demo). No results fabricated.
- Real validated submissions, Salesforce/CRM, CMS, hosting, privacy, backups, analytics and final release checks. No public deployment.
