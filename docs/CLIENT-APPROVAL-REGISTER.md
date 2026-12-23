# Client approval and source evidence — V12
Private reviewer worklist, NOT approval. Do not publish this register. Values are candidates from existing public material, not validated claims for the new website.

## HOM-07: business outcomes
Public source: https://rxlogix.com/world-drug-safety-congress-americas-2025/
| ID | Candidate | Qualification pending |
|---|---|---|
| metric-cases | 10M+ cases/year | Population, year, counting method |
| metric-reports | 55K+ reports/month | Population, period, report definition |
| metric-efficiency | 80% faster reporting | Baseline, comparison and methodology |
| metric-productivity | 60–80% fewer manual touchpoints | Scope, denominator, baseline, period |
| metric-cost | 40% cost reduction | Cost categories, baseline, comparison period |
| metric-roi | No approved value | Separate ROI measure, total investment, benefit and period; cost reduction is not ROI |

## HOM-08: security and trust
Public source: https://rxlogix.com/cloud-operations/hosting/
Hosting page mentions SOC 2 Type II, ISO/IEC 27001 and EU–US Data Privacy Framework. Supply current scope, issuing body/document, validity, entity and rights. SOC 2 is an attestation; do not equate all frameworks to certification. Candidate labels are hidden from generated webpages until approval. No fabricated badges.
Regulator candidate: https://rxlogix.com/rxlogix-successfully-expands-the-european-medicines-agency-ema-pv-platform-seamlessly-onboarding-31-national-competent-authorities/
Source identifies a 28 July 2026 expanded PV Signal/PV Reports deployment. Named attribution and quantified onboarding are not published as approved. Obtain written permission and qualified scope; do not imply endorsement.

## HOM-09: case story
The same public announcement is a candidate for a measured case outcome; obtain permission, outcome, scope, baseline, method, period and attributable wording. Shared approvedCase record powers both teaser and detailed evidence components; until then qualitative reference only. Release requires case resource and evidence approval.

## HOM-10: archive data
- https://rxlogix.com/events/ — Nordic Pharmacovigilance Day, 11 November 2026, Kastrup venue.
- https://rxlogix.com/italian-pharmacovigilance-day-2026/ — 22 October 2026, Rome.
- https://rxlogix.com/dia-annual-meeting-japan-2026/ — 18 October 2026, duration three days, Tokyo.
- https://rxlogix.com/world-drug-safety-congress-americas-2026-2/ — 13–15 October 2026, Boston.
- https://rxlogix.com/rxlogix-pv-signal-pv-analytics-webinar/ — 14 October 2026; time as advertised; no replay confirmed.
- https://rxlogix.com/press-release/ — PVOne.AI announcement, 23 April 2026. No numerical AI performance claims copied.
Public-source candidates only. Event date windows are day-level in the venue timezone, not verified session hours. All listed events are past at preview date; no booking or invented replay.

## Developer instructions
1. Edit source/evidence.mjs for claims, certificates, case and film; source/content.mjs for event/news. source/publication.mjs validates eligibility.
2. Independent named reviewer and distinct owner, approval date/deadline, evidence URL, bilingual text and applicable rights required. Never deploy synthetic test approvals.
3. Approved film: local licensed MP4/optional WebM, poster, EN/JA VTT, exact transcripts, duration and rights; rebuild and test.
4. Run node source/build.mjs for private preview; node source/v12-qa.mjs for tests. Configure scheduled rebuild after approval expiry, event dates or scheduled publication in controlled approved staging. A real CMS needs role-enforced review, versions and audit logs.
5. Server lead endpoint must validate listed business contact fields, optional consent metadata, durable request persistence and idempotency. Salesforce sandbox must verify territory, existing owner, fallback queue, retries/alerts and consent fields. No credentials, real personal data or RxLogix submission included.
