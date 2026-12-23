# V19 — Authentic product media and acceptance delta

This release supersedes V18's synthetic product hero scenes. It preserves the approved homepage and shared navigation/footer in English and Japanese. It is a private concept preview, not a verified production release.

## Media provenance and coverage
All six images are public RxLogix product artwork, not recreated UI. The three newly collected PNGs are the original bytes from their respective public assets; the three existing core product WebPs were retained. Full images open from the hero and are captioned in both languages. Actual usage rights, currency, synthetic-data status and absence of patient/customer identifiers must be confirmed by the client before publishing.

| Module | V19 media status | Public source |
|---|---|---|
| PV Case Management | Existing product artwork | https://rxlogix.com/platform/pv-case-management/ |
| PV Triage | No exact verified screenshot; text-led hero, related Case Management source | https://rxlogix.com/platform/pv-case-management/ |
| PV Gateway | No exact verified screenshot; text-led hero | https://rxlogix.com/platform/pv-gateway/ |
| PV Portal | No exact verified screenshot; text-led hero, related legacy Intake context (not a Portal UI) | https://rxlogix.com/pv-intake-go-live-on-rxlogix-aws-cloud/ |
| PV Reports | Existing product artwork | https://rxlogix.com/platform/pv-reports/ |
| PV Central | No exact verified screenshot; text-led hero, official combined demo resource | https://rxlogix.com/request-a-demo/pv-central-pv-quality/ |
| PV Quality | New intact official PNG; visible PV Quality product mark | https://rxlogix.com/platform/pv-quality/ ; https://rxlogix.com/wp-content/uploads/2025/12/PVQ.png |
| PV Publisher | New intact official PNG; visible PV Publisher product mark | https://rxlogix.com/platform/pv-publisher/ ; https://rxlogix.com/wp-content/uploads/2025/12/PVP-1.png |
| PV Agreements | No exact verified screenshot; text-led hero, related Publisher source | https://rxlogix.com/platform/pv-publisher/ |
| PV Signal | Existing product artwork | https://rxlogix.com/platform/pv-signal/ |
| PV Risk Manager | New intact official PNG; visible PV Risk Manager product mark | https://rxlogix.com/platform/pv-risk-manager/ ; https://rxlogix.com/wp-content/uploads/2025/12/PVRM_11.png |
| PV Analytics | No exact verified screenshot; text-led hero, official combined demo resource | https://rxlogix.com/request-a-demo/pv-signal-analytics/ |
| PV Clinical | No exact verified screenshot; text-led hero, official clinical resource | https://rxlogix.com/manage-all-signaling-activities-on-pv-clinical-data-in-one-integrated-environment/ |
| PV DataHub | No exact verified screenshot; text-led hero | https://rxlogix.com/platform/pv-datahub/ |

The official Central page diagram and Intake mobile marketing graphic were not used as product screenshots. Combined demos/webinar pages are external resources; duration, captions, transcript and product-specific approved coverage were not verified. No registration or demo recording obtained. Product screens are not cross-labeled. The source registry is source/media-v19.mjs.

## Client workbook
Overview and Requirements are the governing source; the 113-row trace in V17-WORKBOOK-LINE-BY-LINE.md and V18-RESEARCH-AND-ACCEPTANCE.md describes earlier versions. Read this delta alongside those historical reports.

- PLA-03: 14 module templates in two languages include positioning, problem, capabilities, workflow, evidence, AI with human oversight, qualitative business value, related products and contextual demo CTA. Technical evaluation questions are subordinate to evidence and do not assert released features. Product approval for AI/dependencies and media remains open.
- PLA-04: six product-specific public artwork assets in 12 localized module heroes. Eight products (16 localized pages) require approved screenshots using synthetic data or a 60–90 second approved product overview with captions/transcript. Public artwork here is not yet signed off as synthetic-only, current, identifier-free or licensed for publication. No fake dashboard or generated UI is provided.
- MOD-01–14: retain the required fictional examples as plain case/exchange/task records. The workbook explicitly calls for a synthetic follow-up form (MOD-04), chart with population/period/result (MOD-12), and two-source diagram feeding Reports/Signal (MOD-14); retain exactly those necessary explanatory examples, clearly distinct from authentic product media. These are not marketed as screenshots.
- Domain heroes use text-led content rather than fabricated software panels. Six verified product visuals also appear where the corresponding product is listed in catalog/related cards.
- No new claims about compliance, measurable ROI or AI availability. No client-supplied private workbook or art sent to an external service.

## Executed QC
- 69 EN and 69 JA pages; 136 inner routes use the V19 stylesheet. Both homepages byte-identical to V18. Shared header/footer/dialog comparison: 138 routes.
- All 28 product pages: 3 capabilities, 3 workflow steps, sample records, evidence, AI-review content, related products, contextual demo link, 3 technical evaluation questions. 12 product-specific media heroes with image integrity, dimensions, alt and correct slug checked; 16 text-led module heroes.
- Static QA: 22,642 references, 592 anchors, 1,160 image-alt checks, zero errors.
- Strict file navigation: 22,958 references, 600 fragments, 19,508 clickable local links, 138 language switches, pass. Dynamic route verification: 2,208 checks, 32 history fallback checks.
- HTTP preview: 340 requests, 138 routes, 55 assets, MP4/WebM ranges and missing/private routes pass.
- Browser visual geometry, accessibility interactions, native Japanese review, client asset approvals and production integrations remain unverified. Browser binary unavailable in the environment; public browser access timed out. Do not treat static checks as rendered UX signoff.
- Rebuild with node source/build.mjs; static integrity check with python source/v19-media-qa.py (lxml/Pillow). Previous version-specific motion tests are historical, since the story controller was intentionally removed.
