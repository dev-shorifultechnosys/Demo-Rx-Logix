# RxLogix V22 — bilingual module final design and technical QC
23 December 2026 · Private static concept, not an approved production release.

## Decision
Retain the shared approved visual system and navigation. Make the four case management family pages distinct through actual product artwork when available, specific workflow context, semantic icons, differentiated titles, examples, related links and tailored AI review. Do not invent product screen artwork, videos, quantitative claims or charts. The four module acceptance criteria call for synthetic cases, priorities, exchange and follow-up, not charts; the existing PV Analytics chart is retained for MOD-12. No additional stock illustration used.

## Supplied V21 screenshot inspection
All sixteen full-page views supplied by the user (four products × desktop/mobile × EN/JA) and the Japanese mega-menu screenshot reviewed. The full-page captures are scaled, so exact pixel geometry, font metrics, contrast and keyboard behavior cannot be inferred from them.
| Page | Desktop EN & JA findings | Mobile EN & JA findings | V22 correction |
|---|---|---|---|
| PV Case Management | Product art visible; Japanese challenge heading orphaned suffix; AI icon centering inconsistent. | workflow/record cramped, status labels wrap sharply. | Real public artwork retained; shorter JA heading, semantic icons, record labels, distinct review headline. |
| PV Triage | Hero similar text-only panel; video button text/icon misaligned; generic repeated capability icons. | Four data columns squeezed; priority and next action hard to scan. | Two priority facts, contextual icons, aligned video/source links, labeled record rows at <=600px, distinct reviewer heading. |
| PV Gateway | Hero similar generic text panel; capability icons too generic. | Acknowledged badge breaks; sender and recipient hard to read. | Sender/recipient/ack facts, exchange/route/receipt icons, mobile record layout, distinct verification headline; acknowledgement not regulatory approval. |
| PV Portal | Hero too generic; request/response role not visible initially; repetitive AI heading. | Long Japanese phrases, narrow example values/form, common icon alignment issue. | Requested item/response/return facts, contextual chat/mail/check-file icons, distinct review title, labeled narrow records, better wrapping. |
| JA desktop mega menu | Product groups, active PV Portal, brand and common visual shell appear intact; Interact and product names are retained client labels. | Cannot infer tap behavior from desktop screenshot. | Preserve menu structure and controller; direct links/checks pass. Native Japanese review and device behavior still pending. |

## Verified on regenerated V22 source
- 138 HTML routes (69 EN + 69 JA), 28 localized product pages, 8 interactive case-family pages, 84 product-specific technical questions, 82 table records with responsive cell labels.
- 138 shared shell comparisons match V21; 110 non-module routes unchanged byte-for-byte, including both homepages. Source changes apply only to module templates. Logo, menu, CTA colors, footer, language URLs and existing media retained.
- 6 localized new textual hero examples; each marked synthetic and not represented as a product screenshot. PV Case Management uses existing public artwork with disclosure. Public artwork/video resources not publication-approved; related references not misrepresented as dedicated media.
- Explicit icon container 44px, graphic 23px; grid alignment for AI and capability rows, distinct product-specific SVGs, borders and semantic status tones. Shorter Japanese headline, strict Japanese line breaking, stacked labels at narrow widths, 44px step control target style.
- Workflow content available without JS; explicit show evidence controls progressively enhanced, highlight corresponding rows/columns, announce selected step, mobile selection moves focus to record and reset restores initiating button; no autoplay. Reduced motion supported in the CSS and chart replay controller.
- No fake metric or product capability claims added. All module-specific AI availability and publication rights need client approval.

## Fresh checks
See machine-readable files v22-checks.json, v22-interaction-checks.json, static-qa.json, v13-file-navigation-qa.json and http-qa.json:
- 22,768 internal reference checks / 610 anchor checks / 1,128 image-alt checks: no errors.
- 23,084 strict local-file reference checks; 618 fragment checks; 19,526 clickable local links; 138 reciprocal language switches; 3,864 module menu link checks.
- 345 loopback HTTP requests: 138 routes, 60 assets, media byte ranges, private-route restrictions, and 404 handling passed.
- 216 isolated workflow/chart assertions; 53 menu controller assertions; 4 video controller paths passed. These are deterministic source-level fixtures, not real browser clicks or video playback.
- Full workbook trace: V22-WORKBOOK-LINE-BY-LINE.md lists all 113 IDs with exact source acceptance criteria, fresh scoped observations and retained historical evidence for unmodified areas. Both sheets read. All source statuses remain Proposed.

## Open before production / acceptance
1. Browser engine unavailable locally; cloud browser could not open private file/loopback. New V22 screenshot render, actual font geometry, live keyboard/AT tests, 200% zoom, touch/click and real iOS/Android/Firefox/Chrome/Edge matrix have not been completed. The user-provided V21 captures support visual issue identification, not V22 visual acceptance.
2. PLA-04: Dedicated product media for Gateway, Triage and Portal are not approved/verified; source links and labeled educational text only. Confirm six available public artwork assets' rights/data, dedicated product captures for remaining eight products, video rights, duration, captions/transcript and playback. Related Case Management video is not a Triage demo.
3. Product approval for all AI/technical statements and dependencies, native Japanese professional proofreading and Japan lead routing. No unsupported claim of release capability.
4. Live Salesforce, CMS editorial workflow, legacy migration, release/monitoring/backup/consent/security and actual performance tests depend on client systems. 4-of-5 first-visit usability tests, 10-second business recognition and timed demo/recording tasks are unperformed. No claim of 100% client acceptance or production readiness.
5. Recheck on user's browser after extraction using both languages on 360, 390, 768, 1024, 1440 widths; screenshots at native resolution preferred.
