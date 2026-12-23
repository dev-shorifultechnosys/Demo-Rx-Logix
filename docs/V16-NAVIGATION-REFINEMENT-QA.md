# V16 — Premium navigation hover + click
23 December 2026 · private website preview

## Screenshot assessment and refinement
The five supplied V15 desktop screenshots show a coherent menu system with compact context-specific panels, well-scanned product workflow grouping, eight direct solution domains, differentiated navy AI cards, and resource/company choices. No unintended overlap or clipping is visible in those supplied screenshots. Platform is intentionally the largest because it has 23 required destinations. No wholesale redesign is justified. V16 keeps this visual composition and the V14 homepage baseline. Minor changes: replace the dated "upcoming webinar" catalogue poster with existing official PV Signal product artwork and a clear "Browse webinars" target; use more meaningful company and publication/news icons. The earlier company editorial image remains labeled illustrative. No new image or made-up claims.

## Interaction specification
- Desktop/fine mouse: open after 180ms hover intent, switch when another menu is hovered. Close transient menus 320ms after leaving the trigger/panel. Moving between trigger and panel cancels closing so the menu remains directly usable.
- A first click opens a closed menu or pins an already hover-open menu. The pinned menu remains open when the mouse leaves, until a second click, outside click, Escape, close button, or a different menu is opened. Hover does not hide a keyboard-focused link in another dropdown.
- Keyboard/touch: the existing explicit activation, direct links, keyboard focus restoration and responsive flat tap directory remain. No hover-only navigation.
- Pending timers cancel on outside click, Escape, close and breakpoint/pointer capability change. Only one menu stays open. CSS reduced-motion behavior preserved.

## Excel checks
Both supplied workbook sheets (Overview 29 rows, Requirements 118 rows / 113 proposed IDs) reviewed for NAV-01 (five ordered visible labels and demo), NAV-02 (all 14 product module links), NAV-03 (one level, keyboard/touch and Escape, one menu), NAV-06 (brand styling), USA-03 (direct task and resource links, no hover-only links), USA-04 (flat mobile 44px targets), USA-11 and UTI-02. Hover is an additional shortcut, not a replacement for these criteria; all five menus and both languages remain in the same order. Client approval and actual usability thresholds remain outstanding.

## Test evidence
- 53 deterministic controller assertions of hover delay, close delay, crossing into panel, switching, brief accidental hover, click persistence, touch fallback, Escape, close, pending-timer cancellation and keyboard focus protection.
- Previous V15 structural baseline regression passed: 140 navigation-bearing documents have byte-identical V14 main-through-end content; all 46 original static assets exclusive of app controller unchanged. 138 bilingual routes, 49 menu destinations per desktop/mobile locale, all 14 modules.
- 22,414 strict file references, 19,436 local clickable links, 556 fragments and 138 language switches passed. Regression source logic for homepage logo rail and inline film also passed.
- Actual browser executable remains unavailable in this environment. The user's screenshots cover V15 desktop, not V16. A runnable Playwright test recipe in source/v15-browser-qa.cjs now includes real hover/click journeys in both locales, in addition to its prior responsive geometry tests. Actual desktop/mobile visual and interaction acceptance still required.
- See V14/V15 records for pending approved content, native Japanese QA, production demo integration, real visitor tests and other launch controls.

Open the fully extracted folder's index.html or START-PREVIEW.bat. Developer source: assets/js/app.js (hover/click controller), source/build.mjs (shared menu and icons), assets/css/navigation-v15.css (visuals), source/v15-controller-qa.mjs (actual controller fixture). Keeping V15 class names intentionally avoids unnecessary template regressions.
