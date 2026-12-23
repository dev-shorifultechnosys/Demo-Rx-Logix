# RxLogix V24 — World-Class Visual-First Enterprise Concept
Private bilingual website concept, 23 December 2026. English and Japanese, 74 routes per locale (148 in total), including all 138 V23 routes. This is a static preview, not a release-approved or production-integrated website.

## Open the website
1. Extract the entire ZIP into a new folder.
2. Open top-level index.html or OPEN-HOMEPAGE.bat. Use the language toggle to open the matching Japanese page.
3. For local HTTP preview, install Node.js 20+ and double-click START-PREVIEW.bat (Windows), or run node source/serve.mjs and open http://127.0.0.1:8080/.
4. External videos and official references require internet access; availability and captions are not verified.

## V24 changes
- Retains cinematic home headline, two primary actions, 3×14×8×1 platform entry and three product tasks. Global shared visual refinements: typography, icons, borders, spacing, semantic group colors, focus/touch targets, Japanese wrapping and responsive rules.
- Fourteen product detail designs per language, purpose-built workflow proof, review responsibility, compact technical disclosure and connected products. Product examples are identified as synthetic, not real UI. Four historical official product artworks remain with approval-pending captions. Case Management and Risk Manager artwork withheld due to visible name/account-like strings. Homepage Case Management task uses clearly identified authentic shared platform artwork instead.
- Eight domain pages per language show the recommended starting product immediately. AI agent/governance pages clarify task and human decision.
- Visitor-input charts on ROI and ownership cost, with accessible textual equivalents, no claimed customer metric. Existing PV Analytics synthetic example and DataHub functional architecture retained.
- Five new dated official webinar announcement archive pages per locale. Historical announcements are not promoted as currently registerable or playable.
- All source editable. HTML generated from source/build.mjs; V24-specific copy in source/experience-v24.mjs; visual layer assets/css/visual-v24.css; interaction code assets/js/app.js and existing controllers.
- Rebuild preview: node source/build.mjs. Release gate: SITE_ORIGIN=https://your-approved-domain.example node source/build.mjs (in a separate copy; verify current configuration in source/publication.mjs before deployment).

## Latest QC documentation
- docs/V24-FINAL-QC.md — current test evidence, limitations, and launch gates.
- docs/V24-WORKBOOK-TRACE.md — all 113 requirements, original Proposed status, previous baseline and V24 disposition. Private client document; do not deploy publicly.
- docs/v24-source-checks.json, docs/v24-calculator-checks.json, docs/static-qa.json, docs/v13-file-navigation-qa.json and docs/http-qa.json — current source/fixture evidence.
- Older README, documents and JSONs are historical evidence only; version-specific counts and artwork descriptions may no longer apply.
- Native browser/device visual QC, 10-second / first-time user test, native Japanese and accessibility review, approved artwork/videos/case metrics/trust references, Salesforce/production infrastructure remain outstanding. No 100% acceptance claim.
