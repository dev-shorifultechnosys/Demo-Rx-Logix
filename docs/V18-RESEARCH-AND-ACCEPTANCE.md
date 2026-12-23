# V18 — Precision Safety / research-led inner-page refinement
Private bilingual prototype · 23 December 2026

## Workbook audit and disposition
Both client workbook sheets were read in their entirety: Overview (29 rows × 8 columns) and Requirements (118 rows × 11 columns), with 113 individual requirement IDs. The 113-row itemized audit remains available in V17-WORKBOOK-LINE-BY-LINE.md, with exact acceptance wording, evidence and unresolved conditions. V18 rechecks structural preservation and adds the following targeted improvements. No proposed workbook row is reclassified as client-accepted. This design is not a production safety system.

| IDs | V18 change / evidence | Outstanding |
|---|---|---|
| NAV-01–05 | Shared shell unchanged across 138 routes; explicit directory-free file links, bilingual menu/controller, breadcrumb, footer and contact actions retained | Actual touch, focus and viewport tests |
| NAV-06 | All 136 inner routes use scoped V18 CSS. White/safety navy/orange, legible darker copy, lower-density cards, original imagery and reduced-motion support | Rendered visual and contrast audit |
| NAV-07 | 114 English introduction checks passed; supporting product evaluation content separated | Expanded-detail scroll-position test; native Japanese review |
| HOM-01–11 | Both homepage files match V17 and V16 byte-for-byte, and shared CSS/scripts not changed | Original approval/film/customer permission/metrics/production gates remain |
| PLA-03 | 14 distinct product templates: benefit, challenge, capabilities, three-phase illustrated workflow, AI suggestion and accountable human review, qualitative value, reference, related products, contextual demo; 42 technical evaluation questions in each language | Product signoff for feature descriptions, dependencies, AI and scope |
| PLA-04 | Three original product-art assets remain unchanged; concept-only diagrams identify fictional data; 28 module stories with replay | Verified current approved media for each module, 60–90-second videos/captions/transcripts if needed; approved image privacy audit |
| PLA-05 | 28 module context links; HTTP/file route checks, platform breadcrumb | Browser demo-form selection and submission QA; live integration |
| MOD-01 | Case SYN-104, missing onset date, returned fictional date 2026-01-15, review outcome; official artwork | Product signoff |
| MOD-02 | Two report pathways, seriousness flag and non-urgent example, distinct high/standard routing | Product signoff |
| MOD-03 | Sender → PV Gateway → recipient; synthetic ACK ID, explicit note that acknowledgement is not regulatory approval | Confirm exchange modes/terminology |
| MOD-04 | Missing field, synthetic 2026-01-15 response, return to case review | Confirm portal-specific capability |
| MOD-05 | Aggregate/ad hoc report tabs and common review step | Real browser tab QA |
| MOD-06 | 18 synthetic tasks, review due, assigned owner | Product signoff |
| MOD-07 | Finding, quality reviewer, documented resolution | Product signoff |
| MOD-08 | Input table, section and example output | Product signoff |
| MOD-09 | Parties, due obligation and responsible coordinator | Product signoff |
| MOD-10 | Alert, supporting information assessment and disposition | Product signoff |
| MOD-11 | Risk, mitigation and scheduled measurement | Product signoff |
| MOD-12 | Same Q1 sample cohort, A=12/B=8, difference=4; wording corrected from period comparison to category comparison | Scientific/product signoff |
| MOD-13 | Reported study event, group B and review question | Product signoff |
| MOD-14 | Two source examples, shared data foundation and linked Reports/Signal consumers | Actual mapping & integration validation |
| SOL requirements | Eight domain-specific scenario heroes, recommended product and availability qualification, bilingual demo context | Domain mapping and regional availability |
| USA-05 | Name, benefit and primary demo action precede visual; responsive CSS; new tests for 390×844, 1440×900 | Actual rendered fold geometry and details interaction not executed |
| Remaining IDs | Preserved V17 route-specific trace in 113-row matrix; unchanged content, approval gates and controller except targeted inner enhancement | See each row's prior conditions. No blanket pass. |

## Design and technical research
- RxLogix public product information: https://rxlogix.com/platform/pv-case-management/ ; https://rxlogix.com/platform/pv-gateway/ ; https://rxlogix.com/platform/pv-reports/ ; https://rxlogix.com/platform/pv-signal/ ; https://rxlogix.com/platform/pv-datahub/ ; https://rxlogix.com/platform/
- ICH E2B(R3) standards and technical acknowledgement context: https://www.ich.org/page/e2br3-individual-case-safety-report-icsr-specification-and-related-files
- Enterprise life-sciences website patterns: Veeva Safety Suite and ArisGlobal LifeSphere Safety. Use specific workflow value, technical evidence, restrained visual language and clear demo access; no proprietary screen layouts copied.
- W3C WCAG animation-from-interaction guidance: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- Technical evaluation questions deliberately avoid implying that all modules support a particular configuration, certification, AI automation or standard. Product and regional availability remain approval-dependent.

## Original visual design
- Dark technical story stage against a light editorial hero, brand-compatible orange status accents, category-specific diagrams, three-step manual selectors and replay. Animation runs once on intersection, 900ms per phase, no audio or loop, no essential text is hidden. Reduced motion suppresses decorative transitions and disables automatic sequence.
- Case Management, Reports, Signal preserve the three actual graphics; others use custom illustrative diagrams (not screenshots of released software). Gateway, Portal, Triage, DataHub, Analytics, Central, Quality, Risk, Publisher, Agreements and Clinical present task-specific visual concepts.
- 14 sets of technical evaluation questions, shown in both languages; 8 domain workflow hero stories.
- Original assets and homepage remain locked. No workbook or proprietary client screenshot was published or sent to a third-party design service.

## Executed checks and limits
- 69 English + 69 Japanese routes; 136 inner styles/scripts; 44 motion stories; 28 technical sections; 2 unchanged homepages; 138 shared shell comparisons.
- 22,572 internal reference checks, 604 anchor checks, 1,102 image-alt checks, 0 static errors.
- 7 deterministic motion controller tests passed. Browser geometry, screenshot, actual reduced-motion rendering, keyboard/touch and native Japanese validation are NOT RUN in this environment (browser executable unavailable).
- Use source/v18-browser-qa.cjs with Playwright/Chromium installed and START-PREVIEW.bat or node source/serve.mjs. Real services, demo lead submission, approved metrics/permissions, approved films and regulatory/product claims are not represented as launch complete.
