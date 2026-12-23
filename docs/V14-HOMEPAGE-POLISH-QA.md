# V14 — Bilingual Homepage final polish
22 December 2026 · Private working design; not production acceptance.

## Chosen refinements from four user screenshots
V13's full-width desktop hero, cube assembly, four platform links, original-color customer rail, three core product cards, lifecycle, eight safety domains, AI example, business value, trust, case story, about/film, resource cards, closing CTA and footer are preserved. No new marketing sections or decorative cards. The original English headline and client imagery stay intact.

- **Japanese editorial copy:** the revised hero reads 「医薬品の発見を担う皆さま。医薬品の安全性を支えるRxLogix。」. Supporting copy now explicitly identifies case management, reporting and signal detection on the unified pharmacovigilance platform. Headings, line breaks and wording in several other Japanese home sections are refined without changing claims, names, links or meaning. All drafts still need native client review.
- **Japanese type and authentic visuals:** native Japanese font stack, relaxed line height, proper CJK wrapping. Japanese core-product intro/alt text explains that the official product screenshots are the English UI; no recreated or recolored client artwork.
- **Date presentation:** a shared semantic time helper localizes all rendered resource, event and approved evidence dates. ISO values, sorting, publication dates, event time zones and expiry logic remain unchanged. EN event art uses unambiguous 11 Nov 2026; JA uses 2026年11月11日.
- **Mobile header:** retains logo, Search, EN/JA, full Request a Demo wording and menu button. Compact spacing, larger demo/language text, 44 CSS px minimum control areas provided in CSS at handheld breakpoints.
- **Mobile body:** bigger equation captions, body text, domain labels and film/AI controls; consistent 44px interactive source rules; section whitespace compacted without hiding product links or changing the visual rhythm. Footer keeps all links and two-column layout where appropriate. Single-column contact group retained at small sizes if needed for readable labels.
- **Motion and focus:** existing cube animation, continuous customer-logo rail, reduced-motion and pause behavior, inline film (no autoplay) unchanged. Pause button's mobile source size now 44px. Visible focus rings on dark/light backgrounds, transcript retains its standard disclosure marker.
- **Contrast:** darker closing CTA paragraph; representative contrast checks use the worst selected orange gradient stop. No blanket accessibility compliance or responsive browser pass claimed.

## Workbook review
Both sheets: Overview 29 rows and Requirements 118 rows. 113 original requirement IDs/priorities/statuses matched. All remain Proposed. All eleven homepage rows are retained. For individual HOM-01–11 details see HOMEPAGE-REQUIREMENT-AUDIT.md and requirements-trace.csv.

| Requirement | V14 update/remaining acceptance |
|---|---|
| HOM-01 | Exact EN text and links retained; JA draft strengthened; 10-second actual visitor test pending. |
| HOM-02 | Original inline concept preview and captions/controls remain; approved actual film required. |
| HOM-03 | Bigger mobile labels and accessible group label; 3 × 14 × 8 × 1 destination order preserved. |
| HOM-04 | Three task-first official product images and exact links preserved. JA image language clarified. |
| HOM-05 | Eight exact domain labels/links, mobile layout and readable line height. |
| HOM-06 | AI suggestion/human decision synthetic case and matching anchor preserved. |
| HOM-07 | Qualitative benefits retained. Approved metrics still required. |
| HOM-08 | Official-source customer logo rail retained as private preview. Actual current permissions and certifications needed. |
| HOM-09 | Public-source case reference remains, no unapproved quantitative or attributed result invented. |
| HOM-10 | Three home featured cards and exact dates, localized date labels and approval/expiry gating retained. |
| HOM-11 | Same localized header and closing demo form destination, source context unchanged. Real CRM remains pending. |

Cross-cutting NAV-01–07, USA-01–04, USA-11 and UTI-02 source-level implementation retained. Actual keyboard/touch, 360px viewport, native JA, 4/5 new visitor task success and approved content acceptance remain distinct gates.

## Verification
- 138 EN/JA routes; 142 HTML files with standalones. All 138 app routes retain exactly the same anchor destinations, form actions and image references as V13. All 31 original image and media asset checksums match V13.
- 21,574 strict file references including 19,436 local clickable links; 556 fragments; 100 main-homepage links; 3,864 module menu links; 138 language switch links. No missing or directory-only local targets.
- 332 loopback HTTP request checks, including all 138 clean routes and explicit .html pages, assets, media ranges and private / missing route behavior.
- 2,208 dynamic route helper checks and 32 history fallback checks.
- 90 Japanese time elements and 90 English time elements with unchanged ISO data. 13 sections per home and 11 EN section introductions <=30 words.
- All six illustrative solid-color contrast pairs >=4.5:1 (see v14-polish-checks.json). These are calculations on selected palette pairs, not computed/visual contrast on every element.
- V8 logo/film controller tests, V11 filters/calculators and V12 publication/approval gate tests pass. New V14 source assertions check CSS breakpoint/declaration and touch target minima, and asset hashes. 
- Real-browser executable unavailable in this environment: no actual screenshot, animation, 320/360/390/768/desktop geometry, cross-browser or screen reader testing. Optional source/browser-qa.cjs now includes a V14 handheld header/toggle geometry test in addition to the original viewport matrix. Run with the local HTTP server on the user's computer.

## Remaining client requirements
Approved corporate film and recordings; approved efficiency/productivity/ROI proof; customer/regulator permission and valid certificates; approved attribution/case result; editorial approval feed; Salesforce/production CMS/privacy/security/analytics and safety intake; visual, native Japanese and user acceptance. No fabricated claims, real lead transmission, or public publishing.

## Use 
Extract complete folder. Open index.html directly for file-safe navigation; use START-PREVIEW.bat (Node 20+) for the recommended local HTTP experience including full media and storage behavior. Developers edit source/build.mjs and assets/css/polish-v14.css, then node source/build.mjs.
