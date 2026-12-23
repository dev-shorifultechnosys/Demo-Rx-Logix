# RxLogix V17 — premium bilingual inner-page refinement
23 December 2026 · private HTML/CSS/JS preview

## Design rationale
V16 screenshots showed the same capability heading, mini record, broad whitespace and related-product grid on nearly every page. V17 retains the accepted homepage, site shell, global navigation behavior, footer and supplied artwork, while changing the rhythm of inner-page presentation.

- A product-specific editorial headline and concise business problem replace the repeated generic challenge copy. All 14 modules have distinct English and Japanese capability and example headings.
- Three original RxLogix core-product visuals remain intact, in image stages with restrained framing. Eleven additional products use honest, clearly labeled fictional workflow diagrams, not counterfeit UI screenshots. Case, reporting, signal and shared-data groups use restrained cool blue, warm copper, teal, and lavender tints, with the same orange CTA and navy brand identity.
- Gateway shows sender → recipient and acknowledgement; Triage separates urgent and standard routing; Portal shows request/response; Central highlights pending workload; Publisher relates input and output; Agreements emphasizes obligation; Quality/Risk use trace layouts; Analytics shows identical synthetic comparison figures; Clinical combines event and group; DataHub visualizes sources and clickable consumers.
- Workflow steps and example record are side-by-side on wide screens and stacked on narrow screens. Capability cards are a connected grid, AI suggestion and human decision remain distinct, and related-product grids adapt to the actual count. The primary demo CTA precedes the illustrative visual in the markup.
- Domain details use specific task headings and preserve synthetic scenarios, recommended product link, availability caveat, and contextual demo.
- Platform, AI, business value, Interact, company, search, forms and utility pages inherit a refined inner-only visual system; their existing content, purpose-specific structures and controller functions were retained rather than rewriting unapproved facts.
- No external graphic-generation services received the workbook or screenshots. Existing supplied image assets were retained; no new photography or product claims were invented.

## Research references (design principles and public context only)
- RxLogix platform: https://rxlogix.com/platform/
- RxLogix Gateway: https://rxlogix.com/platform/pv-gateway/
- Veeva Safety Suite: https://www.veeva.com/products/vault-safety/
- ArisGlobal safety ecosystem: https://www.arisglobal.com/lifesphere/safety/
- Nielsen Norman Group, progressive disclosure: https://www.nngroup.com/articles/progressive-disclosure/
The references support task-based workflows, purposeful hierarchy, and secondary detail disclosure. No competitor interface, marketing claims, or copyrighted artwork was copied. Workbook requirements remain authoritative for site information architecture and module count.

## Workbook review
Both workbook sheets, all rows and columns were reviewed: Overview 29 × 8 and Requirements 118 × 11, with 113 requirement IDs. All statuses are Proposed. See V17-WORKBOOK-LINE-BY-LINE.md for a requirement-by-requirement acceptance trace including prior evidence and outstanding action. Do not mark any requirement Accepted based on design source alone.

## Executed checks
- 69 English + 69 Japanese routes; 136 inner pages new stylesheet; both HTML homepages byte-identical to V16; 138 unchanged header/footer/breadcrumb/dialog comparisons.
- 28 localized product pages, 16 domain pages; 44 contextual demo actions; 14 unique bilingual capability headings; 12 product hero visual modes across 14 modules.
- 114 English introduction source checks, each ≤30 words; 48 actual image dimensions and 1,102 image alt attributes checked.
- 22,584 strict file references; 19,468 local clickable URLs; 584 fragments; 138 language switches and 3,864 direct module menu links. No broken local link found.
- 334 local HTTP requests pass, including direct routes, assets, range responses and missing/private route handling.
- Existing module filters, cost/ROI calculations, consent/expiry gates, navigation routing and V16 controller behavior passed isolated source/DOM fixture tests. These are not a real-browser test.

## Remaining before release
- Render and inspect every template in real Chrome/Edge/Firefox/iOS Safari/Android Chrome, including 360/390/768/1024/1440 viewports, menu, focus, 200% zoom, WCAG 2.2 AA, actual media playback, mobile load and real visitor usability threshold. Chromium executable is unavailable here. Run source/v17-browser-qa.cjs and source/v15-browser-qa.cjs with a local Playwright browser; no visual-browser pass has been claimed.
- Product proof/imagery or approved overview recordings for all remaining modules, approved AI capability and availability/dependency statements; Japanese native review and any market-specific mapping needed.
- Current approved film, case results, certification/regulatory/customer permissions, restricted content, leadership/office/job data and approved release/event source evidence where not provided.
- Production CMS/review operations, server validation, Salesforce routing, privacy policies/consent, secure hosting, infrastructure, live analytics and acceptance testing are not completed by a static preview. Demo is local simulation only.

## Run
Extract the whole ZIP. Double-click index.html, then use navigation or the Japanese switch. For complete preview with local storage and media, run START-PREVIEW.bat or node source/serve.mjs and open the local preview URL. Source files: source/editorial-v17.mjs, source/build.mjs, assets/css/inner-v17.css. Previous versions' reports remain historical.
