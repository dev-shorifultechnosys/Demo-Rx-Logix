# RxLogix V13 — Offline navigation correction and homepage QA
22 December 2026 · Private bilingual website concept. Not production sign-off.

See **HOMEPAGE-REQUIREMENT-AUDIT.md** for all 11 original Homepage lines, acceptance gaps, Overview review and cross-cutting usability/navigation checks. All 113 original requirement IDs are tracked; all workbook statuses remain Proposed.

## Defect fixed
Folder-only relative links caused the local file browser to show "Index of C:\..." instead of the actual webpage. V13 uses explicit index.html URLs in the private static build (all 138 routes, English and Japanese). Generated JS paths use the same routing convention; query strings and fragments remain functional. Release-mode production builds retain pretty folder paths.
 
## Tests — PASS
- Strict file:// URL resolution: 142 HTML files; 21,434 local refs, 19,436 local clickable links, 556 fragments, 0 missing or directory targets.
- 100 homepage local links across two locales; 138 corresponding locale-switch links; 3,864 direct desktop/mobile module menu links.
- 2,208 dynamic URL helper tests and 32 safe History API failure tests.
- 331 HTTP requests: explicit filename and clean-route content identical for all 138 routes; asset bytes, media seeking ranges, localized missing-route recovery, private source/docs protection.
- 28 module pages, 16 domain pages, 44 contextual demo links, 48 image dimensions, 136 stylesheet references. Existing V12 core layout equality (after normalizing only route filenames).
- V8 media/logo control logic, V11 calculator/filter tests, V12 approval/release gating, source/consent policy checks all rerun. 
- 11 English home intros <= 30 words, exact 7-word hero, 4 platform equation links, 3 core product cards, 8 domains, original 9 client-logo preview.

## Reports
v13-file-navigation-qa.json, v13-navigation-logic-qa.json, http-qa.json, static-qa.json, v12-structure-checks.json, v12-logic-qa.json, v11-logic-qa.json, v8-source-logic-qa.json and workbook trace. Library ZIP contains complete self-contained website.

## Still pending
Actual browser visual/click/keyboard/device tests (no Chromium binary available in build environment), WCAG, performance, native JA, actual visitor tests. Actual approved brand film, qualified metrics/ROI, logo/regulator/certification permissions, attributed case results, approved current content and production Salesforce/CMS/privacy/security/analytics/safety workflows remain client-dependent. A file-origin may restrict captions/storage/history; launch the provided local HTTP server for full interactive checks. No personal information or live lead transmitted. External websites require internet.
