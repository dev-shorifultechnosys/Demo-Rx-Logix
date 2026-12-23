# RxLogix V10 — Homepage QC & EN/JA editorial draft
**22 December 2026 · Private contest preview · Not a production sign-off**

## Workbook review
Read both original workbook worksheets in their entirety: Overview (29 rows), Requirements (118 rows, 113 numbered requirements). Overview counts: Navigation 7, Home 11, Platform 5, Modules 14, Solutions 2, Domains 8, PVOne.AI 3, Value 8, Interact 8, Company 6, Demo 7, Utilities 5, Delivery 14, Usability 15. All 113 IDs are retained in requirements-trace.csv; all original client statuses remain Proposed. The client workbook remains unchanged. The launch goal is unassisted product discovery, media playback and demo request. The usability acceptance standard is at least 4/5 visitors on each tested device type, not an aesthetic score.

## Homepage requirement review
| ID | V10 evidence | Remaining acceptance |
|---|---|---|
| HOM-01 | Exact headline, immediate Explore the Platform + Watch Film, original hero cube assembly | First-time 10-second comprehension test |
| HOM-02 | Embedded concept film; use native play/pause/seek/fullscreen, volume, captions, transcript, Expand/Reduce, Close and Escape focus return | Approved corporate film and actual browser playback |
| HOM-03 | Four immediately following clickable 3 × 14 × 8 × 1 items | Device/visitor tests |
| HOM-04 | Three task-first product cards with official RxLogix product artwork, one benefit each | Product owner approval and visitor test |
| HOM-05 | Eight labelled domain links, consistent line icons | Product mapping/regional validation |
| HOM-06 | AI suggestion and human decision side-by-side, same synthetic SYN-104 record linked to the example | Scientific/Product team validation |
| HOM-07 | Efficiency, productivity, business case links and official maze illustration | Approved metrics, scope, units, evidence, permission |
| HOM-08 | Official-source customer logos in original color, approval/expiry gate; regional links and Trust Center | Written permissions, current certifications and regulator approvals; do not imply endorsement |
| HOM-09 | Source-linked qualitative case reference; unpublishing removes teaser and generated detail/search entry | Approved named attribution and case result |
| HOM-10 | Dated Interact source records with archived webinar labels, sorted newest first; drafts hidden | Live CMS, approved recent articles, published/expired event management |
| HOM-11 | Header and closing CTA use same demo route; source=home | Real submission destination, consent-aware analytics and CRM |

## A–Z visual and interaction decisions
- Reviewed supplied V9 screenshot from header to footer; kept the original distinctive light enterprise direction, official logo, hero platform artwork, screenshots, customer logos, and RxLogix-inspired orange/navy identity. No speculative brand redesign or invented product imagery.
- Typography: maintain readable hierarchy, short 8–17-word homepage English intros; Japanese system font stack, neutral letter spacing, natural line breaks, appropriate heading/body leading. No remote font requests. Exact available fonts differ by OS; not a pixel-locked font family across devices.
- Content/context: task-first headlines, one benefit per core card, consistent 14 module and 8 domain labels, human accountability, source-linked credibility, qualitative business value, About and optional visual story. Illustrative visuals/records explicitly identified. No unapproved ROI or regulatory claims.
- Color/borders/boxes: retain clinical off-white, subtle cool-blue and warm cream card surfaces, dark ink, orange action accent, calm blue AI section, restrained borders and shadows. Additional bottom button has readable light text on navy, clear focus and 44px target. Retain existing homepage card styles rather than recoloring everything.
- Icons/buttons/navigation: consistent currentColor vector icons, text-only menu triggers, direct module links, separate search/language, minimum target refinements on small screens. Footer retains social links, contact routing, legal and privacy. Added bottommost Back to Homepage link on every route, localized and linked to the page top of the equivalent language homepage. It is not floating.
- Motion: hero 3 decorative reveal masks finish after ~1.98 seconds, original static art preserved; no animated headline delay. Logo movement test uses continuous 40-second simulation, wraps, pauses for focus/hover, reduced motion and hidden tabs. No scrollbar shown; motion control is available on interaction (needed for accessibility).
- Video: kept embedded playback, not a new page. Added Close & Escape behavior even while paused; resets position and restores initiating control; fallback transcript remains available. Browser-level playback and iOS system volume behavior require real-device test.
- Accessibility: alt, reduced-motion fallback, English/Japanese captions, localized forms and validation, keyboard focus styles. Full WCAG 2.2 AA (incl. screen reader and 200% zoom) is not asserted.
- User requested chat earlier. Kept footer contact panel rather than floating live chat to satisfy USA-11 (avoid interruptions). No live chat connection or external form delivery simulated as real.

## Localization progress
64 EN and 64 equivalent JA routes. All 128 switch links statically verified; 14 module-specific problem/workflow/record translations, eight domain scenarios, article summaries, business value descriptions, conceptual dashboard labels, calculator, navigation/breadcrumbs, search, countries, demo forms, footer and notices refined. Official embedded product artwork and brand names remain unchanged; some source artwork is English. Japanese is an editorial draft, not a native-reviewed regulated translation. Current static demo form is local and uses fictional inputs only; Japanese routing to Japan team needs client CRM configuration. The official localized corporate recording and final notices remain pending.

## Measured local results
- 128 index routes; 19,002 internal references; 388 anchors; 334 images with alt; zero static errors.
- 179 HTTP checks passed: pages, 42 assets, MP4/WebM byte ranges, invalid range handling, missing routes and protected paths.
- 128 locale-aware footer links and equivalent language switches passed.
- Homepage source checks for 13 sections, 4 equation links, 9 distinct official-source customer logos, 3 product links, 8 domains, 5 lifecycle stages, 2 AI review steps, 2 media sources and 2 caption tracks.
- Mock DOM JS tests pass release gate, 40-second logo loop and both language film controls, close/reset/focus restoration. Offline gate test: draft resource and unpublished case no longer appear on either homepage, in generated detail routes or search index.
- Node syntax and CSS structure checks pass. Previous source visual audit and official asset provenance retained in docs.

## Remaining release gates
Chromium launcher exists but browser binary is missing. Actual rendered V10 is not reviewed in a real browser; no claim of complete responsive/retina, animation smoothness, media or accessibility acceptance. Test Chrome, Edge, Firefox, iOS Safari, Android Chrome at 360/768/1024/1440, including 200% zoom. Run the workbook's 4/5 usability tasks, 4G cold-load tests, and post-launch Core Web Vitals; obtain native Japanese review. Client must approve corporate media, product mapping, actual logos/regulator references/certifications, results and brand copy; connect CMS, claims register, CRM Japan routing, approved privacy/safety process and production operations. Do not publish private preview without approval.
