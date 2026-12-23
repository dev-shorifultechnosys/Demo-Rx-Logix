# V9 homepage end-to-end visual review
Reviewed the user-supplied V8 full-page screenshot, both client workbook sheets, existing RxLogix assets and source templates. Visual observations concern the screenshot supplied by the user. V9 changes were implemented in source; its rendered appearance and animation-frame quality still need browser validation.

## Competitive design research
- Veeva Safety Suite: https://www.veeva.com/products/veeva-safety-suite/ — product-led suite narrative, distinct case processing/reporting/signal workflows and explicit next actions.
- ArisGlobal LifeSphere Safety: https://www.arisglobal.com/lifesphere/safety/ — cohesive end-to-end safety narrative, efficiency, compliance and insight framing.
- Official RxLogix PV DataHub: https://rxlogix.com/platform/pv-datahub/ — governed, centralized safety data foundation. Preserve RxLogix product names and actual architecture image.
- Official public case reference: https://rxlogix.com/the-rxlogix-safety-platform-has-been-operational-at-the-fda-for-four-years-consolidating-many-systems-and-saving-several-millions-annually-the-ema-follows-suit-with-a-digital-transformation-set-for/ — consolidation and integrated surveillance context. Do not add numerical claims without workbook HOM-07/HOM-08 and DEL-02 approval.
- W3C: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html — motion preferences and avoiding unnecessary animation. Persistent logo movement retains a pause mechanism; the hero animation is finite and disabled for reduced motion.

## Screenshot observations and source changes
| Area | V8 screenshot / source finding | V9 adjustment |
|---|---|---|
| Header | Official identity and five menus correct; smaller type at full-page scale | Refine desktop menu text, higher-contrast demo action; preserve destinations |
| Hero | Official cube memorable but static | Three existing visible bands assemble, original image restores; readable copy and neutral clinical background |
| Equation | Mandatory four links, secondary labels subdued | Readable hierarchy, compact light group; directly below hero |
| Customer logos | Continuous original-colour row works | Preserve seamless loop, no scrollbar, accessible pause and approval gate |
| Core products | Task-first cards work, labels and CTA can be stronger | Larger titles, clearer product/benefit hierarchy; official screenshots unchanged |
| Lifecycle | Smaller workflow labels dense | Increase labels, clear data foundation band, five linked stages |
| Domains | Eight-icon grid explains scope, longer labels need room | Improve icon and text dimensions, responsive grid; exact domain names and links |
| AI | Dark band appropriate, compact input/status text | More legible text, two colors and same SYN-104 synthetic example |
| Business value | Real maze artwork, three pathways | Improve qualitative value card typography and spacing; no unapproved metrics |
| Trust | Repeated dark panels across page | Change global-presence panel to light evidence card with navy copy and orange region markers; actual regions only |
| Case reference | Dark diagram suitable, small labels | Improve diagram and evidence copy, preserve public source link |
| About and inline film | Inline native player and volume/size tools present | Improve caption and transcript legibility; no approved film claim |
| News/resources | Official artwork, dense meta | Refine title, date and action typography; no fabricated current news |
| Closing CTA | Strong orange band | Smooth gradient, contrast and demo action |
| Footer | Deep navy, contact routes and social icons | Legibility, 44px social and mobile link targets; no floating overlay |

## Hero animation specification
- Official local platform.webp and cube.png remain byte-identical to V8; one meaningful responsive picture has its existing alt text.
- Three decorative CSS clip-path slices follow the visible boundaries of the composite. The hidden top faces of lower layers cannot be reconstructed reliably. This is a layered reveal, not a true 3D model.
- Foundation starts 0.03s, middle 0.35s, top 0.78s; original composite restored before 1.98s. One page-load entrance; no autoplay video or sound, fixed aspect ratio, no third-party animation library.
- Original lettering travels with the bands. No modified logo, invented labels or overlays.
- Reduced-motion, print and unsupported clip-path browsers display static image. On a slow connection, image download may outlast the entrance; static picture remains.
- Browser verification needed: 360/768/1024/1440 widths, seam alignment at DPR1/DPR2, reduced motion, final art, field performance/LCP. Do not claim measured performance.
