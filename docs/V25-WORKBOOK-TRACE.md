# V25 workbook trace — private client concept

Both Overview and Requirements sheets reread. Overview lists 113 proposed, 0 accepted; all 113 row statuses unchanged. Launch goal: unaided product discovery, recording and demo. V25 is inner-page refinement only; V24 Home and shared assets are byte-identical. Original wording, acceptance, V23/V24 dispositions retained. V25 below records the specific delta or explicit carry-forward; it is not acceptance.

## NAV-01 — All pages: Site header
- Requirement: Keep the official logo, five menus and Request a Demo visible while scrolling.
- Acceptance criteria: Logo returns home. Platform, Solutions, PVOne.AI, Interact and Company appear in order. One click opens the demo form on desktop and mobile.
- Workbook status: Proposed; priority: Launch; lead: Web team; proposed path: Sitewide
- V23 baseline [T]: Shared shell and demo links present; verify sticky header at every breakpoint, compact mobile CTA and official logo proportions.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## NAV-02 — All pages: Product access
- Requirement: Show all 14 direct links in the Platform menu, grouped by product and shared data.
- Acceptance criteria: Open Platform and select each module in two clicks. On mobile, opening the menu exposes all module links without another expansion.
- Workbook status: Proposed; priority: Launch; lead: Web team; proposed path: Sitewide
- V23 baseline [T]: 14 direct product links in each locale; test two-action route and 360px mobile links without expansion.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## NAV-03 — All pages: Menus
- Requirement: Use one level of dropdowns. Show search and language controls separately.
- Acceptance criteria: Touch and keyboard open each menu. Escape closes it and restores focus. Only one menu is open at a time.
- Workbook status: Proposed; priority: Launch; lead: Web team; proposed path: Sitewide
- V23 baseline [T]: 53 isolated menu checks pass; test keyboard, touch, single open menu, outside click, Escape and focus.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## NAV-04 — All detail pages: Breadcrumbs
- Requirement: Display Home, the parent section and the current title.
- Acceptance criteria: Parent links open the correct index. Screen readers identify the current page. The sticky header leaves target headings visible.
- Workbook status: Proposed; priority: Launch; lead: Web team; proposed path: Sitewide
- V23 baseline [T]: Breadcrumbs and anchor links present; test aria-current and sticky-header anchor offset at zoom.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## NAV-05 — All pages: Footer
- Requirement: Link contact, careers, Trust Center, privacy, cookie choices and safety reporting.
- Acceptance criteria: Each link opens the intended page or preference panel in both languages. No placeholder links remain.
- Workbook status: Proposed; priority: Launch; lead: Web team; proposed path: Sitewide
- V23 baseline [T]: Footer routes exist; verify contact, careers, Trust, privacy, preferences and safety destinations live; remove broken external links.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## NAV-06 — All pages: Visual design
- Requirement: Use white backgrounds, RxLogix orange accents, bold headings and approved human or product imagery.
- Acceptance criteria: Check each template against the approved design. Logo proportions match the source. Text stays legible over images and reduced motion disables decorative transitions.
- Workbook status: Proposed; priority: Launch; lead: Web team; proposed path: Sitewide
- V23 baseline [U]: V23 dark hero differs from white-background direction; keep white content and orange accents, obtain approval for dark hero; standardize icon grid, border, spacing, contrast and imagery; test reduced motion.
- V24 disposition: New common light/clean inner-page visual system, semantic group accents, line icon alignment, borders, type and Japanese wrapping. Fresh rendering and contrast/accessibility matrix still required.
- V25 disposition: New inner-only stylesheet on 146 routes; white surfaces, color-semantic product family accents, aligned icon tiles, typography/borders and responsive record layouts. Homepage and shared assets byte-identical. Generic illustrative primary-content photos removed; actual product art remains approval-pending. No rendered browser sign-off.

## NAV-07 — All pages: Short copy
- Requirement: Limit section introductions to 30 words. Keep details behind labeled links or expandable panels.
- Acceptance criteria: Count words in every English section introduction. Each is 30 words or fewer. Expand and collapse supporting content without losing the page position.
- Workbook status: Proposed; priority: Launch; lead: Web team; proposed path: Sitewide
- V23 baseline [U]: 173 direct heading-following EN paragraph checks across 69 pages found no over-30 item; audit remaining introductions in independent wrappers individually (30 words max), put details in accessible disclosure, remove repetitive headings and preview notes from live marketing.
- V24 disposition: 195 directly adjacent English heading introductions checked at ≤30 words; modular descriptions streamlined. Full editorial/native Japanese review required.
- V25 disposition: Reduced repeated hero actions on 20 product routes and repeated recommendation copy on 16 domain routes; compact 132 text resource cards and 2 format-first resource heroes.

## HOM-01 — Homepage: Headline
- Requirement: Lead with “You discover medicines. We power drug safety.” Show Explore the Platform and Watch Film.
- Acceptance criteria: Headline has at most 10 words. In a proposed 10-second test, at least four of five new visitors identify RxLogix as a drug safety technology provider.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /
- V23 baseline [T]: Exact 7-word headline, two CTAs present; visual hierarchy and 10-second recognition test still required.
- V24 disposition: Exact seven-word headline, Explore the Platform and Watch Film remain; 4-of-5 visitor test outstanding.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## HOM-02 — Homepage: Brand film
- Requirement: Open the approved cinematic film on demand with a still image before play.
- Acceptance criteria: Play, pause, captions, transcript and close work. Escape restores focus. No audio starts automatically. A failed load leaves the transcript available.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /
- V23 baseline [B]: Local concept film and separate campaign are not approved corporate cinematic film. Obtain approved film/still, captions/transcript both languages, verify playback/fallback/Escape.
- V24 disposition: Existing still/film controls retained; concept film is not the approved brand film. Live playback/captions/transcript/rights and keyboard tests required.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## HOM-03 — Homepage: Platform equation
- Requirement: Show 3 × 14 × 8 × 1 directly below the hero as four selectable numbers.
- Acceptance criteria: Labels read 3 Core Products, 14 Connected Modules, 8 Domains and 1 Intelligence Layer. Links open the product list, full module list, Solutions and PVOne.AI respectively.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /
- V23 baseline [T]: Four equation destinations exist; preserve directly below hero, verify label as one accessible link and clear mobile layout.
- V24 disposition: The existing 3 × 14 × 8 × 1 direct navigation retained.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## HOM-04 — Homepage: Core products
- Requirement: Display three linked visuals with one benefit each.
- Acceptance criteria: Each opens the matching PV Case Management, PV Reports or PV Signal page. Explore the Platform opens the full platform index.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /
- V23 baseline [U]: Three task-first linked images exist; current public artwork has orange fade and legacy visuals. Replace with current clean approved synthetic product artwork; no extra click.
- V24 disposition: Three direct task shortcuts retained; Case Management uses explicitly labeled authentic shared platform artwork, not a product screenshot. Four historical product artwork sources retained; media approval outstanding.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## HOM-05 — Homepage: Domains
- Requirement: Show eight labeled icons in a compact grid.
- Acceptance criteria: All eight labels match the Solutions index. Each opens its own domain page using keyboard or touch.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /
- V23 baseline [T]: Eight domain links exist; unify icon strokes, 4x2 desktop/2x4 mobile; verify all labels and touch.
- V24 disposition: Eight linked domain choices retained; domain detail now immediately recommends a linked product.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## HOM-06 — Homepage: AI example
- Requirement: Illustrate one AI suggestion and the reviewer’s action.
- Acceptance criteria: The visual distinguishes suggestion from decision. The detail link opens the same example on PVOne.AI.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /
- V23 baseline [T]: Shared synthetic AI suggestion/reviewer example exists; prioritize visual distinction and matching linked use case; Product approval.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## HOM-07 — Homepage: Business value
- Requirement: Show approved efficiency, productivity and return on investment metrics.
- Acceptance criteria: Each number has a unit, qualified scope and a link to evidence. Unapproved metrics stay hidden.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /
- V23 baseline [B]: Qualitative value only; get approved efficiency/productivity/ROI numbers with unit, scope, evidence and dates; do not fabricate or substitute decorative chart.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## HOM-08 — Homepage: Global trust
- Requirement: Display approved regulator references, customer logos and certifications.
- Acceptance criteria: Each item has current permission. Certification details open in Trust Center. Expired approvals disappear from the page.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /
- V23 baseline [B]: Logo assets and carousel present; obtain current rights, named regulator reference and certification detail, suppress each without permission and expiry.
- V24 disposition: Public customer references label; logos suppressed in release mode until approved.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## HOM-09 — Homepage: Success stories
- Requirement: Feature a short case result and link to the complete story.
- Acceptance criteria: The result and customer attribution match the linked case study. Unpublishing it removes the teaser.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /
- V23 baseline [B]: Concept case lacks verified customer/result; publish teaser only after approved measurable outcome and attribution match case.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## HOM-10 — Homepage: What’s new
- Requirement: Show recent innovations, events and announcements from Interact.
- Acceptance criteria: Published items link to their detail pages. Expired events leave the upcoming list. Drafts stay hidden.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /
- V23 baseline [U]: Resources and past events exist; broaden verified official content, auto-expire upcoming, test publish/draft filtering.
- V24 disposition: Five sourced past webinar records added in EN/JA; no unsupported replay or live registration.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## HOM-11 — Homepage: Closing action
- Requirement: End the page with Request a Demo.
- Acceptance criteria: One click opens the same form as the header and records the homepage as the source when permitted.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /
- V23 baseline [T]: Closing demo link exists; check same form, context/source and permitted tracking.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## PLA-01 — Platform overview: Explorer
- Requirement: Group 14 modules by PV Case Management, PV Reports, PV Signal and shared data.
- Acceptance criteria: Filters return 4, 5, 4 and 1 items respectively. All restores 14 distinct links, including the three core products.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/
- V23 baseline [T]: 14-module grouped directory present; verify 4/5/4/1 and reset 14 on both locales with keyboard.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: Both Platform directories have exactly 14 direct contextual product cards, counts 4/5/4/1; uniform icon/text layout eliminates mixed artwork sizing. Existing filter behavior retained; browser interaction pending.

## PLA-02 — Platform architecture: Relationships
- Requirement: Show PV DataHub as the common data foundation and PVOne.AI across all three groups.
- Acceptance criteria: Selecting a product reveals its connected modules. A text alternative provides the same links. PVOne.AI is not counted as a module.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/architecture/
- V23 baseline [T]: Architecture and connected foundation diagram present; keep functional relationship diagram, confirm links and equal accessible text alternative.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## PLA-03 — All module pages: Content template
- Requirement: Show positioning, business problem, capabilities, workflow, approved visuals, AI use, business value, related products and demo.
- Acceptance criteria: On each of 14 pages verify one clear benefit, a workflow, supporting evidence and at least one relevant link. Product approves any AI statement and dependencies.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: Shared template
- V23 baseline [U]: All 14 module pages present; four case-family heroes differentiated; 10 other modules require task-specific visual treatment, verified evidence, compressed copy and approved AI/dependencies.
- V24 disposition: 28 module routes with product-specific proof and concise technical disclosure, all differentiated by product task. Client product review pending.
- V25 disposition: 28 localized modules use 14 task-specific variant identifiers, 3 capabilities, required workflow, 4-part AI human review and 3 technical questions; 14 technical context notes. Authenticated product art remains historical and approval-pending.

## PLA-04 — All module pages: Product media
- Requirement: Use screenshots with synthetic data or a 60–90 second product overview.
- Acceptance criteria: Every image has alternative text. Each overview is 60–90 seconds with captions and transcript. No customer or patient identifiers appear.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: Shared template
- V23 baseline [B]: 6 products have product-specific public artwork, 8 lack it; inspect every asset for identity/data/rights. Obtain approved clean synthetic screenshots OR 60–90s accessible product overviews; existing campaign video duration/captions not certified.
- V24 disposition: Four historical exact product artworks retained; Case Management and Risk Manager images withheld for data-like visible names. Remaining product pages use explicitly synthetic textual examples, not fake interfaces. Dedicated approved videos, images and media rights remain blocking.
- V25 disposition: No new fabricated product screenshots. Four existing public historical product artworks retained, with release approval pending. Case/Risk screenshots remain withheld. Missing dedicated 60–90 s overviews still blocked.

## PLA-05 — All module pages: Direct access
- Requirement: Give each module its own URL, parent link and contextual demo action.
- Acceptance criteria: Load all 14 URLs directly. Each returns HTTP 200, links back to Platform and opens the demo form with that module selected.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: Shared template
- V23 baseline [T]: All 14 direct paths and locale links pass local route checks; test contextual demo across both locales and production.
- V24 disposition: Direct related module links and clear task-first routes retained; actual journey tests pending.
- V25 disposition: 56 hero/closing demo links verify exact product context; all 14 URLs per locale retained, local HTTP 200. Production route and Salesforce not verified.

## MOD-01 — PV Case Management: Case management
- Requirement: Show a case from receipt through follow-up and review.
- Acceptance criteria: The example identifies the missing detail, the follow-up response and the reviewed case.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-case-management/
- V23 baseline [U]: SYN-104 receipt/missing onset/returned date/review exists; enlarge clean real case artwork, replace account-name/email-like fields in source poster with approved synthetic version, compact follow-up chronology.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: case intake → missing onset date → review; public artwork withheld. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## MOD-02 — PV Triage: Case management
- Requirement: Illustrate intake and prioritization.
- Acceptance criteria: Two sample reports show distinct priorities with a reason and next action.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-triage/
- V23 baseline [U]: Two reports, priority reason and next action present; dedicated product asset missing; visual focus on priority and owner, not invented product UI.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: two priority routes and reason → reviewer. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## MOD-03 — PV Gateway: Case management
- Requirement: Illustrate electronic safety data exchange.
- Acceptance criteria: A sample exchange identifies sender, recipient and acknowledgement.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-gateway/
- V23 baseline [U]: Sender/recipient/ACK present; dedicated product asset missing; emphasize exchange and receipt (not approval), actual gateway product screen/video.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: sender → recipient → ACK; receipt is not regulatory approval. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## MOD-04 — PV Portal: Case management
- Requirement: Show collection of missing information.
- Acceptance criteria: A synthetic follow-up form shows the requested item and its return to case review.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-portal/
- V23 baseline [U]: Requested item and returned synthetic date present; dedicated product asset missing; obtain real follow-up portal asset, not historical PV Intake mislabeled.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: request → fictional date → returned review; labeled synthetic form. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## MOD-05 — PV Reports: Reporting
- Requirement: Compare aggregate and ad hoc reporting.
- Acceptance criteria: Visitors can view a periodic summary and a one-off query with its result.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-reports/
- V23 baseline [U]: Periodic summary vs ad hoc example present; legacy dashboard artwork exists; two accessible mode tabs and current reporting screenshot; verify query output.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: periodic vs ad hoc mode switch; historical public artwork. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## MOD-06 — PV Central: Reporting
- Requirement: Illustrate operational oversight.
- Acceptance criteria: The example identifies pending workload and a task requiring attention.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-central/
- V23 baseline [U]: Pending work/attention example present; no dedicated image; real operations workload view and reviewed work assignment; avoid fabricated KPI.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: work item → operational exception → accountable owner. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## MOD-07 — PV Quality: Reporting
- Requirement: Trace a quality issue.
- Acceptance criteria: The example shows the initial finding, responsible role and resolution.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-quality/
- V23 baseline [U]: Finding/owner/resolution present and public artwork; actual quality finding view, clean synthetic asset, compact resolution trace.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: quality issue → owner → reviewed resolution; historical artwork. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## MOD-08 — PV Publisher: Reporting
- Requirement: Show report authoring and publishing.
- Acceptance criteria: The example connects an input table to a report section and final output.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-publisher/
- V23 baseline [U]: Input table to report/output present and public art; authentic authoring/publishing media, show the input and document outcome clearly.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: source → document → review; historical artwork. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## MOD-09 — PV Agreements: Reporting
- Requirement: Explain partner obligations.
- Acceptance criteria: An example shows the parties, obligation, due date and responsible role.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-agreements/
- V23 baseline [U]: Parties/obligation/due/owner present; no dedicated art; approved obligation calendar/table, meaningful linked owner and next step.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: partner agreement → obligation → responsible owner. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## MOD-10 — PV Signal: Signal
- Requirement: Explain signal assessment.
- Acceptance criteria: A sample alert shows supporting cases, assessment and recorded disposition.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-signal/
- V23 baseline [U]: Alert/supporting cases/assessment/disposition present and public art; current clean signal screenshot, compact evidence-to-disposition trace; verified webinar.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: alert → supporting evidence → scientific review; historical artwork. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## MOD-11 — PV Risk Manager: Signal
- Requirement: Show how a risk is managed.
- Acceptance criteria: One example pairs the risk with a mitigation action and follow-up measure.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-risk-manager/
- V23 baseline [U]: Risk/action/measure present and public art; authentic mitigation review visual and sample follow-up measure; no fabricated trend.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: risk → mitigation → measure; public artwork withheld. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## MOD-12 — PV Analytics: Signal
- Requirement: Illustrate a scientific comparison.
- Acceptance criteria: A chart and text summary identify the same population, period and result.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-analytics/
- V23 baseline [U]: Synthetic chart and text show Q1 cohort 12 vs 8; keep accessible labeled comparison, no inference of clinical risk; obtain actual Analytics media.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: defined population/period; accessible synthetic category comparison, no causal inference. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## MOD-13 — PV Clinical: Signal
- Requirement: Illustrate clinical trial safety review.
- Acceptance criteria: A synthetic trial example identifies the event, study group and review question.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-clinical/
- V23 baseline [U]: Synthetic trial event/group/review question present; obtain approved clinical safety screenshot, retain cohort-specific example.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: clinical study event → question → safety review. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## MOD-14 — PV DataHub: Shared data
- Requirement: Show how safety data supports reporting and analysis.
- Acceptance criteria: A diagram traces two sources to PV Reports and PV Signal. The page identifies DataHub as shared.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /platform/pv-datahub/
- V23 baseline [U]: Source-to-DataHub-to-Reports/Signal diagram exists; keep explicit functional diagram and equivalent text, obtain real data integration media.
- V24 disposition: Product-specific V24 hero and workflow retained/refined: relationship diagram from sources to reporting and analysis. Dedicated approved media and product behavior confirmation pending.
- V25 disposition: Reviewed the exact workbook requirement and retained its specific synthetic example, with variant-based layout and scoped technical evaluation. Semantic state colors avoid implying every item is complete; product data, media and availability still require approval.

## SOL-01 — Solutions overview: Domain directory
- Requirement: List the eight safety and medical domains with a short description and a product filter.
- Acceptance criteria: All shows eight unique links. Filtering by a module returns only mapped domains. Reset restores all eight.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /solutions/
- V23 baseline [T]: Eight directory links and product filter present; check mapped only, count and reset; make compact visual task cards.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: Directory remains eight domains with product filter. Solutions hero now uses authentic shared platform artwork explicitly labeled, not generic illustrative stock photo.

## SOL-02 — All domain pages: Domain template
- Requirement: Connect a buyer problem to one reviewed example, relevant products and a demo.
- Acceptance criteria: Each page links to at least one product and passes the domain to the demo form. Show market availability and label future features separately.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: Shared template
- V23 baseline [U]: Eight domain examples and demo links present; product/region availability approvals pending; clarify recommended product and caveat, avoid mismatched screenshots.
- V24 disposition: 16 localized domain pages now expose the recommended starting product in the hero.
- V25 disposition: All 16 bilingual domain pages retain three-field synthetic scenario with next action; recommendation only once, direct mapped product workflow and both contextual demo buttons; market fit pending Product approval.

## DOM-01 — Human Health: Use case
- Requirement: Show a suspected adverse event and the team’s next action.
- Acceptance criteria: Example identifies the event report and follow-up question. Verify the proposed PV Case Management link with Product before publication.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /solutions/human-health/
- V23 baseline [U]: Human adverse event/follow-up example and CM link; obtain validated use case and rights; show report-to-next-action with approved media.
- V24 disposition: Domain-specific workflow retained and direct recommended starting module visible in hero, both locales. Product fit, source claims and actual user journey require client validation.
- V25 disposition: Specific synthetic inputs and next action retained; direct mapped module workflow replaces duplicated product recommendation, all seven alternative domain links visible. Product mapping and market availability still need approval.

## DOM-02 — Animal Health: Use case
- Requirement: Show a veterinary safety report and the team’s next action.
- Acceptance criteria: Example identifies the species and suspected reaction. Verify the proposed PV Case Management link with Product before publication.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /solutions/animal-health/
- V23 baseline [U]: Species/reaction and CM link; customer-approved animal safety context/visual; confirm mapping and market.
- V24 disposition: Domain-specific workflow retained and direct recommended starting module visible in hero, both locales. Product fit, source claims and actual user journey require client validation.
- V25 disposition: Specific synthetic inputs and next action retained; direct mapped module workflow replaces duplicated product recommendation, all seven alternative domain links visible. Product mapping and market availability still need approval.

## DOM-03 — Medical Devices: Use case
- Requirement: Show a device incident and the team’s next action.
- Acceptance criteria: Example identifies the device model and incident description. Verify the proposed PV Triage link with Product before publication.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /solutions/medical-devices/
- V23 baseline [U]: Device model/incident and Triage link; approved medical-device context and relevant product evidence.
- V24 disposition: Domain-specific workflow retained and direct recommended starting module visible in hero, both locales. Product fit, source claims and actual user journey require client validation.
- V25 disposition: Specific synthetic inputs and next action retained; direct mapped module workflow replaces duplicated product recommendation, all seven alternative domain links visible. Product mapping and market availability still need approval.

## DOM-04 — Cosmetovigilance: Use case
- Requirement: Show a cosmetic reaction and the team’s next action.
- Acceptance criteria: Example identifies the product and reported skin reaction. Verify the proposed PV Signal link with Product before publication.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /solutions/cosmetovigilance/
- V23 baseline [U]: Skin reaction and Signal link; approved cosmetics context, signal vs individual event distinction; validate mapping.
- V24 disposition: Domain-specific workflow retained and direct recommended starting module visible in hero, both locales. Product fit, source claims and actual user journey require client validation.
- V25 disposition: Specific synthetic inputs and next action retained; direct mapped module workflow replaces duplicated product recommendation, all seven alternative domain links visible. Product mapping and market availability still need approval.

## DOM-05 — Product Safety & Complaints: Use case
- Requirement: Show a product defect and the team’s next action.
- Acceptance criteria: Example identifies the quality complaint and associated safety concern. Verify the proposed PV Quality link with Product before publication.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /solutions/product-safety-complaints/
- V23 baseline [U]: Quality defect/safety concern and Quality link; approved complaint context and quality media.
- V24 disposition: Domain-specific workflow retained and direct recommended starting module visible in hero, both locales. Product fit, source claims and actual user journey require client validation.
- V25 disposition: Specific synthetic inputs and next action retained; direct mapped module workflow replaces duplicated product recommendation, all seven alternative domain links visible. Product mapping and market availability still need approval.

## DOM-06 — Medical Affairs: Use case
- Requirement: Show a scientific inquiry and the team’s next action.
- Acceptance criteria: Example identifies the evidence question and supporting analysis. Verify the proposed PV Analytics link with Product before publication.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /solutions/medical-affairs/
- V23 baseline [U]: Scientific question and Analytics link; approved evidence comparison, product/availability confirmation.
- V24 disposition: Domain-specific workflow retained and direct recommended starting module visible in hero, both locales. Product fit, source claims and actual user journey require client validation.
- V25 disposition: Specific synthetic inputs and next action retained; direct mapped module workflow replaces duplicated product recommendation, all seven alternative domain links visible. Product mapping and market availability still need approval.

## DOM-07 — Medical Inquiries: Use case
- Requirement: Show a request for information and the team’s next action.
- Acceptance criteria: Example identifies the inquiry and potential safety follow-up. Verify the proposed PV Portal link with Product before publication.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /solutions/medical-inquiries/
- V23 baseline [U]: Inquiry and potential safety follow-up plus Portal link; real intake/follow-up product evidence, separate safety from general inquiry.
- V24 disposition: Domain-specific workflow retained and direct recommended starting module visible in hero, both locales. Product fit, source claims and actual user journey require client validation.
- V25 disposition: Specific synthetic inputs and next action retained; direct mapped module workflow replaces duplicated product recommendation, all seven alternative domain links visible. Product mapping and market availability still need approval.

## DOM-08 — Medication Errors: Use case
- Requirement: Show a dosing error and the team’s next action.
- Acceptance criteria: Example identifies the intended dose and reported dose. Verify the proposed PV Reports link with Product before publication.
- Workbook status: Proposed; priority: Launch; lead: Product; proposed path: /solutions/medication-errors/
- V23 baseline [U]: Intended vs reported dose and Reports link; clear two-value comparison (synthetic), no medical guidance, approved mapping.
- V24 disposition: Domain-specific workflow retained and direct recommended starting module visible in hero, both locales. Product fit, source claims and actual user journey require client validation.
- V25 disposition: Specific synthetic inputs and next action retained; direct mapped module workflow replaces duplicated product recommendation, all seven alternative domain links visible. Product mapping and market availability still need approval.

## PVO-01 — PVOne.AI: AI capabilities
- Requirement: Show how the same intelligence layer supports cases, reporting and signal review.
- Acceptance criteria: Each of three product links opens a reviewed use case with input, output and the person responsible for the decision.
- Workbook status: Proposed; priority: Launch; lead: AI lead; proposed path: /pvone-ai/
- V23 baseline [U]: Three workflow examples/links present; visual input–suggestion–review–outcome; approve all AI capability wording and dependencies.
- V24 disposition: Product-specific AI scenarios; input, suggestion, decision owner, human review remain separate; not a released-feature claim.
- V25 disposition: AI human review examples are retained, with normalized 4-row icon alignment and contrast. Product sign-off of AI capabilities pending.

## PVO-02 — AI agents: Agent directory
- Requirement: List approved agents by workflow, with purpose, trigger, output and review point.
- Acceptance criteria: Select a workflow to see matching agents. A selected agent shows a sample task, required review and related module. Unreleased agents are labeled.
- Workbook status: Proposed; priority: Launch; lead: AI lead; proposed path: /pvone-ai/agents/
- V23 baseline [B]: Synthetic agent directory not approved agent catalog; obtain actual released/planned list, trigger, output, review point; retain workflow filter and module link.
- V24 disposition: Agent directory task shortcuts and distinct content; actual agent capabilities need product approval.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## PVO-03 — AI governance: Decision history
- Requirement: Show a synthetic input, suggested field, confidence score, correction and final outcome.
- Acceptance criteria: A reviewer can trace the original suggestion, model version, reviewer edit and recorded decision. The example links to a demo.
- Workbook status: Proposed; priority: Launch; lead: AI lead; proposed path: /pvone-ai/governance/
- V23 baseline [U]: Synthetic decision history present; show correction/version/confidence and final decision as labeled trace; Product approves semantics and demo link.
- V24 disposition: Direct navigation to the actual illustrative governance trace; duplicate hero example removed.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## VAL-01 — Why RxLogix: Differentiators
- Requirement: Group platform breadth, regulatory adoption, innovation and business results under Platform.
- Acceptance criteria: Every claim opens a case study, approved reference or release note. Visitors can reach Build vs. Buy, ROI and Trust Center.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /why-rxlogix/
- V23 baseline [U]: Value navigation and differentiators present; replace thin generic claims with approved evidence-linked benefits and case results.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## VAL-02 — Build vs. Buy: Comparison
- Requirement: Compare staffing, maintenance, validation, duplicate work and AI operating costs.
- Acceptance criteria: Both options use the same categories. Expand cost, ongoing work and AI questions independently. Links to ownership costs and a webinar work.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /build-vs-buy/
- V23 baseline [U]: Build/buy categories exist; visual side-by-side matrix with equal assumptions; test independent panels and obtain webinar.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## VAL-03 — Ownership costs: Cost breakdown
- Requirement: Explain staffing, infrastructure, integration, validation, upgrades and fees.
- Acceptance criteria: One-time and recurring costs are separated for both options. The example includes the time period, currency and assumptions.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /ownership-costs/
- V23 baseline [U]: One-time/recurring cost comparison present; show same units, period and assumptions with accessible visual.
- V24 disposition: Cost categories retained; readable dynamic chart from visitor-provided inputs, no fabricated customer outcomes.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## VAL-04 — Ownership costs: Interactive calculator
- Requirement: Compare build and subscription costs over three or five years using visitor inputs.
- Acceptance criteria: Equal cost inputs produce zero difference. Negative amounts trigger errors. Changing the period recalculates annual and cumulative totals.
- Workbook status: Proposed; priority: Later; lead: Finance; proposed path: /ownership-costs/
- V23 baseline [T]: Optional calculator present; verify equal=0, negative errors, period recalculation in browser. Later priority, never gate required navigation.
- V24 disposition: Accessible input-driven annual/cumulative bars, invalid input and zero handling; tested actual JS with 36 assertions in EN/JA isolated fixture.
- V25 disposition: V24 visitor-input ownership chart preserved; calculator fixture rerun passed 36 assertions across cost/ROI.

## VAL-05 — ROI: Business case
- Requirement: Explain a documented customer result using baseline, benefit, cost and period.
- Acceptance criteria: For a synthetic benefit of 150 and cost of 100, ROI displays 50%. Zero cost shows unavailable. Published examples link to approved evidence.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /roi/
- V23 baseline [B]: Fictional 150/100=50% example present; needs documented customer baseline/benefit/cost/period; verify zero unavailable, never present example as actual.
- V24 disposition: Input-driven ROI chart with explicit currency, period and result; no invented customer statistics. Business and accessibility approval pending.
- V25 disposition: V24 visitor-input ROI behavior and labeled synthetic inputs preserved; no documented customer metric invented.

## VAL-06 — Regulatory adoption: References
- Requirement: Publish authorized regulator use cases with product and deployment scope.
- Acceptance criteria: Each reference matches approved wording and date. Missing permissions suppress names and logos. No endorsement is implied.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /regulatory-adoption/
- V23 baseline [B]: Names/endorsement suppressed pending permission; obtain approved scoped regulator references and dates.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## VAL-07 — Innovation: Release history
- Requirement: List approved product updates by release date and module.
- Acceptance criteria: Newest releases appear first. Product filters and links to release notes work. Planned features are labeled separately.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /innovation/
- V23 baseline [B]: Two announcement entries, not approved module release history. Obtain versioned release notes; sort/filter newest and separate roadmap.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## VAL-08 — Trust Center: Security and validation
- Requirement: Explain hosting, integrations, migration, validation and security review.
- Acceptance criteria: Only current certifications display with scope and dates. Restricted documents require a reviewed request and have no public download URL.
- Workbook status: Proposed; priority: Launch; lead: IT; proposed path: /trust/
- V23 baseline [B]: Trust copy present; approved hosting/security/validation/cert scope/expiry and request process required; restricted docs never public.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## RES-01 — Interact: Search and filters
- Requirement: Filter by format, product and domain. Include case studies, webinars, podcasts, events, publications, insights and news.
- Acceptance criteria: Combine two filters and reload the URL. Results persist. An empty list offers Reset. Back restores filters after opening an item.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /interact/
- V23 baseline [T]: Resource filter UI and URL state present; test two filters, Back scroll/query persistence, empty reset.
- V24 disposition: Five past webinar entries added to resource catalogue, metadata and direct official announcement links; archive/recording distinction retained.
- V25 disposition: Both Interact index heroes now directly expose seven resource formats before filtering; catalog card typography and icon alignment improved; 132 compact text-first cards avoid generic abstract art. Existing filters/back state retained; actual browser tests pending.

## RES-02 — Case studies: Customer evidence
- Requirement: Show challenge, solution, module and measured outcome.
- Acceptance criteria: Result includes scope, period and source. Related product and demo links work. Anonymous studies contain no identifying assets.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /case-studies/
- V23 baseline [B]: Concept case lacks measurable approved customer outcome. Obtain permitted challenge/solution/scope/period/source; replace sample.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## RES-03 — Webinars: Registration and replay
- Requirement: Show date, time zone, speaker and registration or recording.
- Acceptance criteria: An upcoming session opens registration. After the event, registration closes and a published replay plays with captions.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /webinars/
- V23 baseline [B]: 3 official webinar announcements and concept preview; obtain actual accessible replays and approved speaker/time-zone registration details; archive expired sessions.
- V24 disposition: Five official historical webinar announcements added; Case Management links to its announcement directly. No verified replay, captions, actual register integration or media rights.
- V25 disposition: Historical announcements, explicit archive labels and real source links retained. No current registration or published replay invented; public video caption/playback and rights pending.

## RES-04 — Events: Calendar
- Requirement: Separate upcoming and past events. Include venue, time zone and meeting link.
- Acceptance criteria: Upcoming events sort earliest first. Passing the end time moves the event to the archive and removes booking.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /events/
- V23 baseline [U]: Four past event details available; verify all dates, venue/time zone, archive expiry, current official schedule; no fake upcoming events.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## RES-05 — Podcasts: Audio player
- Requirement: Show guest, topic, duration, player and transcript.
- Acceptance criteria: Play, seek and pause work by keyboard. The transcript remains readable if audio fails.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /podcasts/
- V23 baseline [B]: Podcasts empty; approved recording, guest, duration, transcript missing; add accessible keyboard player only with assets.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## RES-06 — Insights: Article
- Requirement: Publish articles with author, date, topic and related content.
- Acceptance criteria: Article loads directly and appears under its topic. Related article and product links open the stated destinations.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /insights/
- V23 baseline [B]: Concept insight article exists; approve author/date/topics/editorial copy; add relevant approved article media.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## RES-07 — Publications: Document access
- Requirement: List publication title, date, summary, file type and size.
- Acceptance criteria: Selecting a publication opens the matching accessible file. Retired files disappear from listings and search.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /publications/
- V23 baseline [B]: Concept publication HTML exists; acquire real accessible approved files, date/type/size, retirement/search rules.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## RES-08 — News: Announcements
- Requirement: Publish dated company and product announcements.
- Acceptance criteria: Newest item appears first. Its URL opens directly and approved homepage features update after publication.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /news/
- V23 baseline [U]: Two public-source preview announcements; verify published dates/copy/rights, newest first, homepage update and draft suppression.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## COM-01 — About RxLogix: Company overview
- Requirement: Show purpose, company milestones, global presence and links to company pages.
- Acceptance criteria: Leadership, Locations, Careers, Partners and Contact are reachable from Company. Facts match approved copy.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /company/
- V23 baseline [U]: Company overview and links present; approve milestones, accurate global scope and corporate image, visible purpose.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: About uses original shared platform artwork, not illustrative worker imagery. Approved corporate photos/history remain outstanding.

## COM-02 — Leadership: Profiles
- Requirement: Display approved names, roles, portraits and short biographies.
- Acceptance criteria: Selecting each profile opens the corresponding biography. Closing it restores focus. Unpublished people disappear.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /leadership/
- V23 baseline [B]: Names/roles referenced with initials, but approved portraits/bios missing. Provide real headshots, corresponding bio, focus restoration and removal.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## COM-03 — Locations: Office directory
- Requirement: Group offices by country with address and approved contact links.
- Acceptance criteria: Each regional filter shows only matching offices. Operations confirms addresses and tests each contact link.
- Workbook status: Proposed; priority: Launch; lead: Operations; proposed path: /locations/
- V23 baseline [B]: Office directory has public references; Operations verify addresses, country filter and contact links.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## COM-04 — Careers: Open positions
- Requirement: Filter jobs by location and team. Link to the recruitment system.
- Acceptance criteria: Open roles link to the correct application. Closed roles disappear. No matches offers a reset.
- Workbook status: Proposed; priority: Launch; lead: HR; proposed path: /careers/
- V23 baseline [B]: Official recruitment link only, no verified roles; integrate approved live role feed/filter and reset.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: Removed generic culture cards/illustrative recruitment photo; official recruitment link prioritized. Real current vacancies, filters and verified application feed still required.

## COM-05 — Partners: Partner inquiries
- Requirement: Explain partnership options and route inquiries to the partner team.
- Acceptance criteria: A test inquiry reaches the designated partner queue and displays confirmation without generating a demo request.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /partners/
- V23 baseline [B]: Partner inquiry context and contact link only; designated queue, separate confirmation and end-to-end delivery required.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: Removed generic illustrative hero photo; direct partner contact retained. Approved partner contact routing pending.

## COM-06 — Contact: Inquiry routing
- Requirement: Offer separate destinations for sales, support, careers, partners and safety reporting.
- Acceptance criteria: Test each option. Every destination matches the selected purpose. Safety inquiries bypass marketing forms.
- Workbook status: Proposed; priority: Launch; lead: Marketing; proposed path: /contact/
- V23 baseline [B]: Routing destinations present; verify actual sales, support, careers, partner, safety destinations; safety bypasses marketing.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEM-01 — Request a Demo: Fields
- Requirement: Collect name, work email, organization, country and product interest. Keep marketing consent optional.
- Acceptance criteria: Valid details submit with consent unchecked. Product context remains editable. Show privacy and safety links. Exclude uploads and clinical free text.
- Workbook status: Proposed; priority: Launch; lead: Sales Ops; proposed path: /request-a-demo/
- V23 baseline [T]: Local form required fields, editable product, optional consent/privacy/safety present; verify unchecked consent submission and no health free text.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: Existing form content preserved, inner-only form spacing and input bounds normalized; no live data transmission.

## DEM-02 — Request a Demo: Validation
- Requirement: Validate required fields and email in browser and on server.
- Acceptance criteria: Blank fields and invalid email show accessible inline errors. Focus moves to the first error. Valid entries remain and no record is created.
- Workbook status: Proposed; priority: Launch; lead: Web team; proposed path: /request-a-demo/
- V23 baseline [B]: Local preview validation only; implement authoritative server validation and confirm focus/error/retained values/no record.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEM-03 — Request a Demo: Reliable submission
- Requirement: Store the request before showing success. Prevent duplicates.
- Acceptance criteria: Double-click and refresh yield one request and one reference. Simulated storage failure shows Retry without a success message.
- Workbook status: Proposed; priority: Launch; lead: Engineering; proposed path: /request-a-demo/
- V23 baseline [B]: Local preview receipt no real storage; transactional store/idempotency/retry, simulate failed storage before success.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEM-04 — Confirmation: Receipt
- Requirement: Display a reference, next step and return link after submission.
- Acceptance criteria: Reference matches the saved request. Reload creates no new lead. No personal data appears in the URL or tracking events.
- Workbook status: Proposed; priority: Launch; lead: Sales Ops; proposed path: /confirmation/
- V23 baseline [B]: Local confirmation exists; bind receipt to saved server record, no personal data URL/tracking, reload no duplicate.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEM-05 — Salesforce: Field mapping
- Requirement: Send name, email, account, country, product, domain, source page, campaign, UTM values and consent state with timestamp.
- Acceptance criteria: Compare a test record with the form and campaign URL in the sandbox. Missing optional values remain blank. Consent reflects the submitted choice.
- Workbook status: Proposed; priority: Launch; lead: Sales Ops; proposed path: Integration
- V23 baseline [B]: No Salesforce sandbox delivery. Map all fields/UTMs/consent timestamp; check missing optional fields blank.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEM-06 — Salesforce: Routing
- Requirement: Route by territory, retain existing owners and use a fallback queue.
- Acceptance criteria: Test US, India, Japan and an unmapped country. Existing contacts keep their owner. Unmapped records enter the fallback queue.
- Workbook status: Proposed; priority: Launch; lead: Sales Ops; proposed path: Integration
- V23 baseline [B]: Production routing absent; test US/India/Japan/unmapped and existing owner preservation.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEM-07 — Salesforce: Recovery
- Requirement: Queue failed deliveries for retry and alert Operations.
- Acceptance criteria: Simulate an outage. An alert identifies the request. Recovery creates one record with the original reference and receipt time.
- Workbook status: Proposed; priority: Launch; lead: Engineering; proposed path: Integration
- V23 baseline [B]: No live durable retry queue/alert; outage simulation and deduplicated recovery, preserve original receipt.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## UTI-01 — Site search: Search results
- Requirement: Index approved pages by product, domain, topic and language. Recognize abbreviations.
- Acceptance criteria: PVR returns PV Reports and PVCM returns PV Case Management. Drafts stay hidden. Unknown terms offer categories and Contact.
- Workbook status: Proposed; priority: Launch; lead: Web team; proposed path: /site-search/
- V23 baseline [T]: Static search index and abbreviations exist; verify PVR/PVCM, unknown and draft-free approved-only results.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## UTI-02 — Language switch: English and Japanese
- Requirement: Provide localized navigation, page content, captions, notices, forms and validation messages under /ja/.
- Acceptance criteria: Switching language retains the equivalent page. Native review covers all templates. Japanese demo requests reach the Japan team.
- Workbook status: Proposed; priority: Launch; lead: Japan team; proposed path: /ja/
- V23 baseline [B]: 69 equivalent JA paths exist; need native Japanese review of layout/words/captions/errors, correct retention and Japan lead routing.
- V24 disposition: 148 reciprocal EN/JA routes verified by static checks. Native Japanese and real browser navigation pending.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## UTI-03 — Privacy: Preferences
- Requirement: Publish regional notices with accept, reject and withdrawal options.
- Acceptance criteria: Test all choices. Where consent is required, optional tracking waits for approval and stops after withdrawal. Verify retention settings against the approved policy.
- Workbook status: Proposed; priority: Launch; lead: Privacy; proposed path: /privacy/
- V23 baseline [B]: Preview privacy/preferences exist; legal approve regional policy, retention/withdrawal and analytics gating.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## UTI-04 — Safety reporting: Safety handoff
- Requirement: Display approved reporting guidance on contact and demo pages. Route misdirected reports to trained staff.
- Acceptance criteria: A fictional report records receipt time, restricted transfer and acknowledgement under the approved procedure. No case details enter marketing analytics.
- Workbook status: Proposed; priority: Launch; lead: Safety lead; proposed path: /safety-reporting/
- V23 baseline [B]: Safety guidance preview separated from sales; approve reporting channels, trained staff restricted handoff and acknowledgement test.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## UTI-05 — Page not found: Recovery
- Requirement: Offer search, home and contact options for unknown paths.
- Acceptance criteria: A missing URL returns HTTP 404 and all three recovery options work in the selected language.
- Workbook status: Proposed; priority: Launch; lead: Web team; proposed path: Unknown URL
- V23 baseline [T]: Local HTTP missing route passes; test 404 localized recovery search/home/contact on production.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEL-01 — CMS: Editorial workflow
- Requirement: Provide draft, preview, review, scheduled publication and rollback. Store owner, locale, version and review date.
- Acceptance criteria: An editor publishes an approved webinar without code and restores the previous version. Public search excludes drafts and previews.
- Workbook status: Proposed; priority: Launch; lead: Marketing Ops; proposed path: Sitewide
- V23 baseline [B]: Static generator not live editorial CMS; implement role-based draft/preview/schedule/rollback with record metadata and public indexing exclusion.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEL-02 — CMS: Claims register
- Requirement: Store wording, scope, baseline, calculation, source, rights, reviewer and expiry for every claim, including film figures.
- Acceptance criteria: Test expired, unsupported and approved items. Only approved current claims publish. Authors cannot approve their own restricted claims.
- Workbook status: Proposed; priority: Launch; lead: Legal; proposed path: Sitewide
- V23 baseline [B]: Approval register document only; enforce claim rights/scope/reviewer/expiry workflow, independent approval.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEL-03 — Search engines: Indexing
- Requirement: Set unique titles, descriptions, canonical links, language alternates and an XML sitemap. Provide readable text and structured data for AI search.
- Acceptance criteria: Crawl all templates. Metadata matches visible copy. Structured data validates. Sitemap excludes staging, private files and drafts. English and Japanese alternates are reciprocal.
- Workbook status: Proposed; priority: Launch; lead: Web team; proposed path: Sitewide
- V23 baseline [U]: Preview metadata/noindex design exists; validate unique descriptions, reciprocal alternates, canonical, structured data and production-only sitemap.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEL-04 — Migration: Legacy links
- Requirement: Inventory pages, downloads, backlinks and traffic. Mark each URL to keep, redirect or retire.
- Acceptance criteria: Retained URLs load directly or through one permanent redirect. Crawl finds no broken internal links. Check existing Japanese URLs and key downloads.
- Workbook status: Proposed; priority: Launch; lead: Web team; proposed path: Sitewide
- V23 baseline [B]: No validated current site redirect/traffic/download inventory; create legacy URL map and one-hop redirects, JA QA.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEL-05 — Accessibility: WCAG 2.2 AA
- Requirement: Check keyboard use, contrast, visible focus, zoom, text alternatives and screen reader feedback.
- Acceptance criteria: Complete the demo journey with keyboard and screen reader at 200% zoom. Check captions, menus and forms. Resolve documented A and AA failures on each template.
- Workbook status: Proposed; priority: Launch; lead: QA; proposed path: Sitewide
- V23 baseline [U]: Alt/contrast/focus/zoom fixtures pass limited checks; full WCAG 2.2 AA test with keyboard, screen reader, 200% zoom and media.
- V24 disposition: CSS reduced-motion, visible focus, labels, touch targets and JP wrapping source improvements; no WCAG certification or completed assistive technology test.
- V25 disposition: Source-level focus, icon semantics, labeled record rendering and reduced motion improvements. Fresh actual keyboard, screen reader, contrast and 200% reflow testing still required.

## DEL-06 — Responsive layout: Browser matrix
- Requirement: Test desktop Chrome, Edge and Firefox plus iOS Safari and Android Chrome.
- Acceptance criteria: At 360, 768, 1024 and 1440 px verify no clipping, overlap or sideways scrolling. Menus, filters, media and demo submission remain usable.
- Workbook status: Proposed; priority: Launch; lead: QA; proposed path: Sitewide
- V23 baseline [U]: CSS responsive rules exist; fresh browser renders not available; test mandated 360/768/1024/1440 across Chrome/Edge/Firefox/iOS Safari/Android Chrome; also exact product fold viewports.
- V24 disposition: Responsive CSS improved; actual full browser/device rendering NOT RUN in this environment.
- V25 disposition: Source breakpoints 760/385/1000 with semantic mobile tables. New local optional Playwright matrix script provided. Runtime cannot launch browser here; 0 rendered viewport checks.

## DEL-07 — Performance: Initial load
- Requirement: Optimize responsive images, reserve media space and defer video until playback.
- Acceptance criteria: For each template, run three cold mobile tests on a fixed 4G profile. Median load event occurs in under 3 seconds. Record profile and results.
- Workbook status: Proposed; priority: Launch; lead: QA; proposed path: Sitewide
- V23 baseline [U]: Deferred video and media dimensions exist; obtain responsive AVIF/WebP where appropriate, 3 cold 4G runs per template <3s median load event.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEL-08 — Performance: Field measurements
- Requirement: Monitor mobile performance after launch.
- Acceptance criteria: At the 75th percentile check LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1. Report insufficient data separately and assign missed targets.
- Workbook status: Proposed; priority: Monitor; lead: Web team; proposed path: Sitewide
- V23 baseline [M]: Postlaunch measure mobile p75 LCP <=2.5s, INP <=200ms, CLS <=0.1; record insufficient data separately.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEL-09 — Hosting: Secure access
- Requirement: Enforce HTTPS, restricted CMS roles, multifactor authentication, server validation, rate limits and redacted logging.
- Acceptance criteria: HTTP redirects to HTTPS. Editors cannot administer users. Excess test requests are throttled. No secrets in client files or personal data in logs.
- Workbook status: Proposed; priority: Launch; lead: IT; proposed path: Sitewide
- V23 baseline [B]: Local server only; HTTPS redirect, roles/MFA, server checks, rate limits and no PII logs/secrets.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEL-10 — Hosting: Automated backups
- Requirement: Schedule backups of content, configuration and assets. Monitor backup failures.
- Acceptance criteria: Restore a scheduled snapshot in staging. Compare a page, image and form configuration with the originals. A failed backup alerts IT.
- Workbook status: Proposed; priority: Launch; lead: IT; proposed path: Sitewide
- V23 baseline [B]: No production backup restore test; scheduled monitored snapshots and staged restore comparison.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEL-11 — Analytics: Visitor events
- Requirement: Track product_view, film_start, film_complete, demo_start and demo_submit subject to consent.
- Acceptance criteria: One permitted test journey emits each event once. A rejected form emits no success event. No field values appear in tracking requests.
- Workbook status: Proposed; priority: Launch; lead: Revenue Ops; proposed path: Sitewide
- V23 baseline [B]: Local consent-aware event ledger, not production verification; test once-events, no rejected submit or field values, withdrawal.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEL-12 — Analytics: Sales outcomes
- Requirement: Connect campaign IDs to qualified meetings and opportunities in Salesforce.
- Acceptance criteria: Trace one synthetic campaign through a demo and opportunity. Monthly reporting includes pipeline by source and meetings per 100 requests. Zero requests shows unavailable.
- Workbook status: Proposed; priority: Launch; lead: Revenue Ops; proposed path: Sitewide
- V23 baseline [B]: No actual CRM opportunity chain; trace campaign to meeting/opportunity, source pipeline and meetings/100.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEL-13 — Launch: Release checks
- Requirement: Back up the current site, stage DNS and certificate changes, rehearse rollback and assign monitoring owners.
- Acceptance criteria: Record content, privacy, IT and sales sign-off. Rehearsal restores the old site and verifies a working demo form before DNS changes.
- Workbook status: Proposed; priority: Launch; lead: Release lead; proposed path: Sitewide
- V23 baseline [B]: No signed launch/rollback rehearsal; stage DNS/certs, current backup, stakeholder sign-off and old site recovery.
- V24 disposition: Test release build generated 112 localized eligible routes with unapproved artwork/film/logo/preview archive omitted. No production deployment or client acceptance.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## DEL-14 — Launch: Live verification
- Requirement: Verify key pages, redirects, search, languages and demo delivery at launch and after 24 hours.
- Acceptance criteria: Record both test runs and Salesforce receipt IDs. Unresolved lead loss triggers the rehearsed rollback and owner notification.
- Workbook status: Proposed; priority: Launch; lead: Release lead; proposed path: Sitewide
- V23 baseline [B]: Production launch not performed; verify at launch and +24h with real sandbox/live receipts as authorized; rollback on lead loss.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## USA-01 — Homepage: Start with the task
- Requirement: Use the three existing product visuals as shortcuts. Put the task above each product name.
- Acceptance criteria: “Manage cases”, “Prepare reports” and “Detect signals” each open the matching product directly. All three links work without watching the film.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Existing templates
- V23 baseline [T]: Three task-first linked product shortcuts present; verify direct movement without film.
- V24 disposition: Direct product task shortcuts retained; 10-second user test pending.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## USA-02 — Homepage: Explain the numbers
- Requirement: Make each number and its full label a single link. Show what the visitor will find.
- Acceptance criteria: Selecting 14 or Connected Modules opens the same unfiltered list. Selecting 1 or Intelligence Layer opens PVOne.AI. All four links show keyboard focus.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Existing templates
- V23 baseline [T]: Equation direct links present; ensure whole number/label clickable and focus visible.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## USA-03 — Main menu: Clear choices
- Requirement: Keep the five menu labels. Add short descriptions inside each menu to distinguish Platform, Solutions and Interact.
- Acceptance criteria: Platform lists products by task. Solutions lists domains. Interact exposes Webinars, Case Studies, Events and Podcasts directly. No nested menus or hover-only links.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Existing templates
- V23 baseline [T]: Five menu labels and context present; actual keyboard/touch/no hover-only test; Interact direct key routes.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## USA-04 — Mobile menu: Find a product
- Requirement: Show product links grouped by task when the menu opens. Keep Request a Demo outside the collapsed menu.
- Acceptance criteria: At 360 px, one tap opens the menu and one selects a product. No horizontal swiping or extra expansion is needed. Tap targets measure at least 44 × 44 CSS pixels.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Existing templates
- V23 baseline [U]: Mobile menu links present; measure 44x44, no nested expansion, no sideways scroll at 360px; test demo outside menu.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## USA-05 — Product pages: Show the next step
- Requirement: Lead with the problem solved, a benefit and one primary action. Put technical details in labeled sections.
- Acceptance criteria: At 390 × 844 and 1440 × 900, the product name, benefit and demo action are visible before scrolling. Expanding details keeps the heading in view.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Existing templates
- V23 baseline [U]: Name/lead/demo before media in source; verify at 390x844 and 1440x900; collapse technical details without losing heading.
- V24 disposition: Distinct workflow proof and clear primary demo action across 28 module routes; technical questions kept in disclosure.
- V25 disposition: Module product names/benefit/one primary demo plus workflow secondary action retained; 20 duplicate hero workflow actions removed and visible evidence action targets exact evidence. Browser fold test pending.

## USA-06 — Domain pages: Recommend a starting point
- Requirement: Name the relevant task and recommend a product with one sentence explaining why.
- Acceptance criteria: Each of eight domain pages links directly to a reviewed product. Back restores the selected domain. No visitor must know a module acronym.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Existing templates
- V23 baseline [U]: Domain starting product links present; approve recommendation language, back-state and market availability.
- V24 disposition: 16 localized domain hero recommendations link directly to mapped product.
- V25 disposition: All 16 domain pages provide direct recommended product and direct workflow; both CTA links retain domain and product parameters. All 7 alternative domains directly linked.

## USA-07 — Interact: Find content
- Requirement: Present content types first. Allow a visitor to find a webinar without knowing a product name.
- Acceptance criteria: From the homepage, opening Interact and selecting Webinars displays the webinar list in two actions. Upcoming sessions show Register and recordings show Watch.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Existing templates
- V23 baseline [B]: Webinar menu direct links exist, actual approved registration/replay missing. Add verified Watch/Register states and test 2 actions.
- V24 disposition: Five sourced archive records, direct official reference, no unverified replay option; real usability test pending.
- V25 disposition: Interact format-first links available directly in hero; 7 links each locale; archive cards visibly identify resource type. No verified published signal replay; test pending.

## USA-08 — Search: Plain language
- Requirement: Match common tasks and abbreviations to the same destinations. Offer a spelling correction for near matches.
- Acceptance criteria: “aggregate reporting” and “PVR” return PV Reports in the first three results. “PV Reprots” offers PV Reports. Selecting the suggestion opens the correct page.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Existing templates
- V23 baseline [T]: Search logic exists; verify aggregate reporting/PVR rank top 3, PV Reprots correction and linked result.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## USA-09 — Results lists: Keep the visitor’s place
- Requirement: Retain filters, query and scroll position when someone returns from a detail page.
- Acceptance criteria: Filter Interact by Webinars and PV Reports, open a result and go back. Both selections and the same result remain visible. Clear all restores the full list.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Existing templates
- V23 baseline [T]: Filter/query state present; actual Back scroll-restoration and Clear all test.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## USA-10 — Demo form: Minimize repeat entry
- Requirement: Preselect known product context and use browser autofill for name, organization and work email. Explain errors beside the field.
- Acceptance criteria: Start from PV Signal. Enter an invalid email and submit. Focus moves to email, all other fields persist and correcting the email allows one successful submission.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Existing templates
- V23 baseline [B]: Local preview context/validation exists; test actual sandbox PV Signal preselection, autofill, invalid email focus, single receipt.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: 32 domain CTA links and 56 product CTA links verified. Resource detail closing CTA explicitly passes related product and domain. Preview validation remains local.

## USA-11 — All pages: Avoid interruptions
- Requirement: Keep essential tasks available without a newsletter prompt, autoplay, account creation or a chat overlay.
- Acceptance criteria: With optional cookies declined, a visitor can browse products, play a public webinar and open the demo form. No floating element covers the action or keyboard focus.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Existing templates
- V23 baseline [B]: No forced sign-in/autoplay in preview; approved public webinar required; verify declined cookies and no obscuring overlay.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## USA-12 — Usability test: First visit
- Requirement: Recruit five first-time visitors on desktop and five on mobile. Give each the tasks below in varied order without naming menu items.
- Acceptance criteria: Record device, first click, time, completion and wrong turns per task. At least four of five per device must finish each task unaided. Retest failed tasks after fixes.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Staging
- V23 baseline [B]: No recruited first-time visitor test; 5 desktop + 5 mobile, varied tasks, first click/time/wrong turns; >=4/5 per device.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## USA-13 — Usability test: Find reporting
- Requirement: Ask “Where would you go to prepare an aggregate safety report?” Start on the homepage.
- Acceptance criteria: Reach PV Reports in 20 seconds or less without hints. Apply the per-device pass threshold and attach results.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Staging
- V23 baseline [B]: No user task data; test reporting from homepage <=20s and per-device threshold.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## USA-14 — Usability test: Find a recording
- Requirement: Ask “Where can you watch a past session about signal detection?” Provide one published recording in staging.
- Acceptance criteria: Start the matching recording within 30 seconds without hints. Apply the per-device pass threshold and attach results.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Staging
- V23 baseline [B]: No approved signal recording; supply actual staging replay, <=30s and per-device first-visit threshold.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.

## USA-15 — Usability test: Request a demo
- Requirement: Ask “Arrange a demonstration of the product you are viewing.” Start on PV Signal with synthetic contact details.
- Acceptance criteria: Open the form in one action and reach confirmation within 60 seconds with PV Signal selected. Apply the per-device threshold and verify a single sandbox receipt.
- Workbook status: Proposed; priority: Launch; lead: UX and QA; proposed path: Staging
- V23 baseline [B]: Local preview not sandbox receipt; real sandbox PV Signal demo <=60s, one action to form, single saved request and >=4/5 per device.
- V24 disposition: Prior behavior retained; no V24-specific functional change. Carry forward the baseline gap/approval and validate in the full acceptance matrix.
- V25 disposition: No requirement-specific V25 change; V24 implementation and unresolved approval/acceptance findings carry forward. Inner-page visual system applies where relevant.
