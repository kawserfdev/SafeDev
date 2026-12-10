# SafeDev Technologies — Phase 08A Owner Decision Register

- **Date:** 8 December 2026 (Targeted Corrections Applied)
- **Phase:** 08A — Owner Decision Register Preparation (Documentation-Only)
- **Active Application:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`
- **Authoritative Status Preserved:**
  - Phase 08 Assessment: `PRODUCTION_READINESS_ASSESSMENT_COMPLETE`
  - Phase 08 Final Status: `PHASE_08_ASSESSMENT_COMPLETE_PENDING_OWNER_REVIEW`
  - All Launch Gates (`Gate A`–`Gate F`): `OPEN / NOT APPROVED`
  - Phase 09: `NOT STARTED`
  - Public Launch: **`NO-GO / NOT LIVE`**

---

## Section A — Executive Summary

The SafeDev Technologies website has passed local-preview verification (`BUILD_ID=m6VzvepmK8OwAMySGwsGJ`, Chromium `36` screenshots, `0px` overflow, `6/6` Playwright E2E, `35/35` production HTTP/SSR/API, and `12/12` static DOM/contrast audits). However, **completing a technical readiness assessment does not grant launch authorization**. Moving from a local preview to a live public website requires business, legal, security, billing, and account-ownership decisions that only the SafeDev Technologies project owner can make.

This register organizes all **seven** owner decisions (`OD-01` through `OD-07`) and separates them cleanly from technical-only security/route remediations across the eight Phase 08 reports (`08_Production_Readiness_Assessment.md` through `08_Phase_Completion_Report.md`). **Every decision starts as `PENDING_OWNER_DECISION`** and remains pending until the owner explicitly records their selection and approval.

---

## Section B — Decision Register

| ID | Decision Category | Scope & Options to Decide | Required Owner Decision | Technical Implications | Related Phase 08 Risks & Gates | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| **OD-01** | **Hosting, Production Domain & Release Governance** | **Three distinct sub-decisions:** **(OD-01a) Hosting & Domain:** Hosting provider (Vercel recommended or any Node `>=22` host), production domain confirmation (`SITE_CONFIG.plannedWebsite`), DNS & TLS ownership, canonical host (`apex` vs. `www`), and 3-tier environment strategy (Local / auth-gated Restricted Preview / Public Production). **(OD-01b) Git Remote & Release Governance:** Private Git remote or immutable release-artifact pinning *(public Git repository publication is NOT mandatory)*. **(OD-01c) `/verify-states` Exposure Disposition:** Confirm removal or hard access-control gating of `/verify-states` as a required pre-public-launch technical remediation. | Record separate owner choices for hosting/domain/DNS (`OD-01a`), private Git/release governance (`OD-01b`), and `/verify-states` pre-launch remediation approach (`OD-01c`) (`OWNER_INPUT_REQUIRED`). | Determines runtime environment (must support Next.js `16.4.6` Node.js API routes), secret manager, HTTPS redirect, canonical URLs, preview auth gating, and public route hygiene. Approving `OD-01` does **not** automatically authorize or complete `P08-R04` HTTP security headers. | Risks: `P08-R06`, `P08-R07`, `P08-R09` · Gates: `Gate A`, `Gate E`, `Gate F` | `PENDING_OWNER_DECISION` |
| **OD-02** | **Supabase Account & Project** | Confirmation of a dedicated **alternate Supabase account** (the previously supplied Supabase account must **NOT** be used; `safedev-dev` remains `PENDING`); organization & project ownership; database region & billing responsibility; secret/credential ownership. | Confirm alternate Supabase account/organization, target project names (dev/staging vs. production), region, billing owner, and secure secret-manager handover (`OWNER_INPUT_REQUIRED`). | Required before creating private `project_inquiries` storage, DB-enforced unique `idempotency_key`, strict RLS (zero `anon` access), and database backup/restore policies. Marketing pages stay static and do not need a DB. | Risks: `P08-R01` · Gates: `Gate B` | `PENDING_OWNER_DECISION` |
| **OD-03** | **Official Contact Recipient** | Official SafeDev Technologies inquiry inbox; responsible person or team monitoring leads; single recipient vs. shared/multiple recipients. *(No email address is invented here.)* | Provide the official verified recipient email address(es) and name the team/person responsible for responding to incoming leads (`OWNER_INPUT_REQUIRED`). | Configures the server-only notification destination for live `POST /api/inquiry` submissions and replaces the pending inbox note on `/contact`. | Risks: `P08-R01` · Gates: `Gate B`, `Gate F` | `PENDING_OWNER_DECISION` |
| **OD-04** | **Transactional Email Provider** | Email provider selection (**Resend** is a recommendation only, not an approved choice; SMTP/Postmark/other providers are alternatives); sending-domain ownership; DNS SPF/DKIM/DMARC setup ownership; approved sender identity (`From` name/address). | Select email provider, confirm who controls sending-domain DNS records (SPF/DKIM/DMARC), and approve sender identity (`OWNER_INPUT_REQUIRED`). | Enables decoupled, retryable lead notifications from `POST /api/inquiry`. Approving `OD-04` does **not** automatically authorize or complete `P08-R03` rate limiting/anti-spam remediation. | Risks: `P08-R01` · Gates: `Gate B` | `PENDING_OWNER_DECISION` |
| **OD-05** | **Privacy, Legal & Data Retention** | Drafting and local `/privacy` page implementation authorized (`[REVIEW-ONLY DRAFT — NOT LEGALLY APPROVED]`). Reconciled with prior owner decisions: Production Supabase `gxofiooshytssdgvrwxw` selected (separate Dev/Staging required; not connected), Resend selected (integration & sending-domain verification pending), Cloudflare selected for rate-limiting planning, `viewer` inquiry PII restriction owner-approved, `safedev.technology` approved as planned canonical domain, `safedevtech@gmail.com` approved for Contact recipient & initial Super Admin (NOT automatically approved for privacy requests). Remaining gaps: legal entity identity/registration/address, dedicated privacy-request email, retention & deletion schedule (undecided), lawful bases/DPAs, and independent legal sign-off. | Designate legal/privacy owner, confirm legal entity identity/registration/address and dedicated privacy-request email (distinct from assuming Contact recipient approval), approve retention/deletion schedule, and obtain independent legal sign-off on `/privacy` text (`OWNER_INPUT_REQUIRED`, `LEGAL_REVIEW_REQUIRED`). | Gate C prerequisite before collecting live inquiries; `/privacy` reconciled locally as honest review-only draft (`noindex, nofollow` preserved; Gate C remains `OPEN`; Gate E indexing not authorized; Public Launch `NO-GO / NOT LIVE`). | Risks: `P08-R02` · Gates: `Gate C` | `PENDING_OWNER_DECISION` *(Drafting & local `/privacy` authorized; owner confirmations & legal approval pending)* |
| **OD-06** | **Browser, Accessibility & Physical Device Validation** | **Already Passed (Phase 06):** Chromium `159.0.8154.6` (`36` screenshots, `0px` overflow, `6/6` E2E, `QA-06-01`, `QA-06-02`). **Still Pending (Phase 07):** macOS Safari (all `7` routes including `/privacy` for `P7-ADV-02`), Firefox, Safari + interactive macOS VoiceOver (`P7-ADV-01` drawer inertness), physical iOS & Android phone (software keyboard, touch, orientation), Windows NVDA, and Lighthouse desktop/mobile lab CWV. | Decide who will execute or arrange each pending browser, physical-device, screen-reader, and Lighthouse validation check before launch (`OWNER_INPUT_REQUIRED`). | Closes Phase 07 validation gaps and confirms whether `P7-ADV-01` or any Safari/Firefox/mobile issue requires a targeted fix prior to public release. | Risks: `P08-R05`, `P08-R08` · Gates: `Gate D` | `PENDING_OWNER_DECISION` |
| **OD-07** | **Production Monitoring, Incident Response & Rollback** | Error & uptime monitoring strategy/provider; inquiry-failure alerting; responsible incident contact; **application deployment rollback** (reverting hosting build/SHA or switching inquiry mode to `disabled`); **separate database backup & restore** (backup verification, RPO/RTO recovery objectives, and recovery ownership all currently pending); named rollback decision authority. | Select monitoring/alerting approach, name the incident contact and rollback approver, and define database backup verification, recovery objectives (RPO/RTO), and recovery ownership (`OWNER_INPUT_REQUIRED`). | Separates stateless app rollback from database backup/restore (no unsupported guarantee of zero-data-loss rollback is claimed); establishes clear incident escalation and intake kill-switch authority. | Risks: `P08-R08`, `P08-R09` · Gates: `Gate A`, `Gate F` | `PENDING_OWNER_DECISION` |

---

## Section C — Decision Status Definitions

Use these five statuses consistently as the owner reviews and updates this register:

- **`PENDING_OWNER_DECISION`:** Awaiting explicit owner selection and sign-off. *(Initial status for all seven decisions `OD-01`–`OD-07`.)*
- **`OWNER_APPROVED`:** Owner has recorded a final selection, rationale, and date, authorizing subsequent planning or implementation under separate workstream approval.
- **`OWNER_REJECTED`:** Owner has rejected a proposed option; an alternative must be specified before dependent gates can proceed.
- **`DEFERRED`:** Owner has intentionally postponed the decision (note: deferring a launch-blocking decision keeps Public Launch at `NO-GO / NOT LIVE`).
- **`NOT_APPLICABLE`:** Owner has formally confirmed the capability is excluded from launch scope.

---

## Section D — Owner Decision Record Templates

### OD-01 — Hosting, Production Domain & Release Governance
- **Decision ID:** `OD-01` (`OD-01a` Hosting/Domain · `OD-01b` Git/Release Governance · `OD-01c` `/verify-states` Remediation)
- **Decision Title:** Hosting, Production Domain, Release Governance & `/verify-states` Disposition
- **Selected Option:** `TO BE COMPLETED BY OWNER`
- **Alternative Options Considered:** Vercel or Node `>=22` PaaS/container host; private Git remote or immutable artifact pinning *(public Git repo not mandatory)*; remove `/verify-states` or enforce hard server-side `404`/auth gate (`OWNER_INPUT_REQUIRED`)
- **Owner's Rationale:** `TO BE COMPLETED BY OWNER`
- **Decision Date:** `TO BE COMPLETED BY OWNER`
- **Approval Status:** `PENDING_OWNER_DECISION`
- **Follow-Up Action:** `TO BE COMPLETED BY OWNER`
- **Evidence / Reference:** [08_Architecture_And_Deployment_Assessment.md](./08_Architecture_And_Deployment_Assessment.md)

### OD-02 — Supabase Account & Project
- **Decision ID:** `OD-02`
- **Decision Title:** Alternate Supabase Account & Project (`safedev-dev` / Production)
- **Selected Option:** `TO BE COMPLETED BY OWNER` *(Previously supplied Supabase account is prohibited.)*
- **Alternative Options Considered:** Dedicated alternate Supabase account (dev + prod projects); alternative managed PostgreSQL (`OWNER_INPUT_REQUIRED`)
- **Owner's Rationale:** `TO BE COMPLETED BY OWNER`
- **Decision Date:** `TO BE COMPLETED BY OWNER`
- **Approval Status:** `PENDING_OWNER_DECISION`
- **Follow-Up Action:** `TO BE COMPLETED BY OWNER`
- **Evidence / Reference:** [08_Backend_And_Contact_Readiness.md](./08_Backend_And_Contact_Readiness.md)

### OD-03 — Official Contact Recipient
- **Decision ID:** `OD-03`
- **Decision Title:** Official Contact Recipient Inbox & Lead Owner
- **Selected Option:** `TO BE COMPLETED BY OWNER`
- **Alternative Options Considered:** Single shared company inbox; multi-recipient routing (`OWNER_INPUT_REQUIRED`)
- **Owner's Rationale:** `TO BE COMPLETED BY OWNER`
- **Decision Date:** `TO BE COMPLETED BY OWNER`
- **Approval Status:** `PENDING_OWNER_DECISION`
- **Follow-Up Action:** `TO BE COMPLETED BY OWNER`
- **Evidence / Reference:** [08_Backend_And_Contact_Readiness.md](./08_Backend_And_Contact_Readiness.md)

### OD-04 — Transactional Email Provider
- **Decision ID:** `OD-04`
- **Decision Title:** Transactional Email Provider & Sending-Domain Ownership
- **Selected Option:** `TO BE COMPLETED BY OWNER`
- **Alternative Options Considered:** Resend *(recommended only, not approved)*; Postmark; authenticated SMTP (`OWNER_INPUT_REQUIRED`)
- **Owner's Rationale:** `TO BE COMPLETED BY OWNER`
- **Decision Date:** `TO BE COMPLETED BY OWNER`
- **Approval Status:** `PENDING_OWNER_DECISION`
- **Follow-Up Action:** `TO BE COMPLETED BY OWNER`
- **Evidence / Reference:** [08_Backend_And_Contact_Readiness.md](./08_Backend_And_Contact_Readiness.md)

### OD-05 — Privacy, Legal & Data Retention
- **Decision ID:** `OD-05`
- **Decision Title:** Privacy Policy Approval, Legal Owner & Inquiry Retention Schedule
- **Selected Option:** `PARTIAL — DRAFTING & LOCAL IMPLEMENTATION AUTHORIZED; LEGAL APPROVAL PENDING`
- **Alternative Options Considered:** Owner-drafted policy reviewed by legal counsel; external legal template customized for SafeDev (`OWNER_INPUT_REQUIRED`, `LEGAL_REVIEW_REQUIRED`)
- **Owner's Rationale:** Owner authorized local OD-05 drafting and `/privacy` page development while keeping live collection, legal approval, and public launch paused.
- **Decision Date:** `2026-12-10` *(Drafting authorization; final legal/owner approval date pending)*
- **Approval Status:** `PENDING_OWNER_DECISION` *(Phase 09B reconciled draft & local `/privacy` review page completed on 10 December 2026; legal entity details, dedicated privacy-request email, retention schedule, and independent legal approval remain pending — NOT legally approved or production-ready)*
- **Decision History:**
  - `2026-12-08` (Phase 08A): Initialized as `PENDING_OWNER_DECISION`; `/privacy` marked `[REVIEW-ONLY PLACEHOLDER]`.
  - `2026-12-10` (Phase 09B Initial): Owner authorized local OD-05 decision drafting and Privacy page development. Initial `/privacy` draft implemented locally with `noindex, nofollow` preserved.
  - `2026-12-10` (Phase 09B Closure Reconciliation): Reconciled OD-05 against previously approved owner decisions — Production Supabase `gxofiooshytssdgvrwxw` selected (separate Dev/Staging required; not connected), Resend selected (integration & sending-domain verification pending), Cloudflare selected for rate-limiting planning, `viewer` inquiry PII restriction owner-approved, `safedev.technology` approved as planned canonical domain, and `safedevtech@gmail.com` approved for Contact recipient & initial Super Admin (explicitly NOT treated as automatically approved for privacy requests). Corrected `/privacy` retention wording (removed "zero seconds" claim), aligned free-text PII and source/HTTP-evidence wording, and kept `Gate C` `OPEN / NOT APPROVED`.
- **Follow-Up Action:** Owner to confirm legal entity identity/registration/address, confirm a dedicated privacy-request email, approve a formal retention & deletion schedule, and obtain independent legal counsel review before live inquiry collection (`Gate C`) or public launch.
- **Evidence / Reference:** [08_Security_Privacy_SEO_Assessment.md](./08_Security_Privacy_SEO_Assessment.md), `docs/privacy-legal/phase-09b/`

### OD-06 — Browser, Accessibility & Physical Device Validation
- **Decision ID:** `OD-06`
- **Decision Title:** Execution Ownership for Pending Safari, Firefox, VoiceOver, NVDA, Physical Device & Lighthouse Checks
- **Selected Option:** `TO BE COMPLETED BY OWNER`
- **Alternative Options Considered:** Owner executes locally on Mac/phone/Windows; external QA tester / device lab (`OWNER_INPUT_REQUIRED`)
- **Owner's Rationale:** `TO BE COMPLETED BY OWNER`
- **Decision Date:** `TO BE COMPLETED BY OWNER`
- **Approval Status:** `PENDING_OWNER_DECISION`
- **Follow-Up Action:** `TO BE COMPLETED BY OWNER`
- **Evidence / Reference:** [08_QA_Performance_And_Accessibility_Status.md](./08_QA_Performance_And_Accessibility_Status.md), [07_Final_Administrative_Closure.md](../../qa/phase-07/07_Final_Administrative_Closure.md)

### OD-07 — Production Monitoring, Incident Response & Rollback
- **Decision ID:** `OD-07`
- **Decision Title:** Monitoring Strategy, Incident Contact, Deployment Rollback & Separate Database Recovery Ownership
- **Selected Option:** `TO BE COMPLETED BY OWNER`
- **Alternative Options Considered:** Hosting-native logs + external uptime check; dedicated error tracker (e.g., Sentry) + uptime monitor; separate DB backup verification, RPO/RTO, and recovery owner (`OWNER_INPUT_REQUIRED`)
- **Owner's Rationale:** `TO BE COMPLETED BY OWNER`
- **Decision Date:** `TO BE COMPLETED BY OWNER`
- **Approval Status:** `PENDING_OWNER_DECISION`
- **Follow-Up Action:** `TO BE COMPLETED BY OWNER`
- **Evidence / Reference:** [08_Architecture_And_Deployment_Assessment.md](./08_Architecture_And_Deployment_Assessment.md), [08_Production_Launch_Roadmap.md](./08_Production_Launch_Roadmap.md)

---

## Section E — Dependencies & Recommended Decision Order

1. **`OD-01` (Hosting, Domain & Release Governance) — Recommended First:** `OD-01a` (domain/DNS/TLS & hosting) is a hard prerequisite for preview URLs, canonicals, and email DNS authentication. `OD-01b` (private Git/release governance) and `OD-01c` (`/verify-states` removal/gating) can be confirmed alongside `OD-01a`.
2. **`OD-02` (Alternate Supabase Account & Project) — Independent, Recommended Early:** Hard prerequisite for designing and authorizing private `project_inquiries` persistence and database backup/restore ownership.
3. **`OD-03` (Official Contact Recipient) — Independent:** Hard prerequisite for live notification delivery verification.
4. **`OD-04` (Transactional Email Provider) — Phased Dependencies:**
   - **Provider selection** can be decided **independently** at any time.
   - **DNS authentication (SPF/DKIM/DMARC)** requires confirmed domain/DNS ownership (`OD-01a`).
   - **End-to-end delivery verification** requires a verified recipient inbox (`OD-03`).
5. **`OD-05` (Privacy, Legal & Data Retention) — Independent, Hard Gate C Prerequisite:** Must be approved before enabling live inquiry collection (`Gate C`); does **not** authorize `Gate E` indexing activation, which requires separate explicit Go-Live authorization.
6. **`OD-06` (Remaining Browser/Device/AT/Lighthouse QA) — Independent (Can Run Locally on `localhost:7000` or on Restricted Preview):** Recommended in parallel with `OD-01`–`OD-05` so any Safari/VoiceOver (`P7-ADV-01`) or mobile finding surfaces early.
7. **`OD-07` (Monitoring, Deployment Rollback & Database Recovery) — Depends on `OD-01a` (Hosting) & `OD-02` (Database):** Deployment rollback aligns with the hosting target (`OD-01a`), while database backup verification, recovery objectives (RPO/RTO), and recovery ownership align with the authorized database (`OD-02`) and remain pending.

---

## Section F — Complete Risk-to-Workstream Mapping & Decision-to-Gate Mapping

### F.1 Complete Risk-to-Workstream Mapping (`P08-R01` through `P08-R09`)

| Risk ID | Original Phase 08 Risk Description | Workstream / Remediation Type | Relevant Owner Decision(s) | Launch Gate(s) |
| :--- | :--- | :--- | :--- | :--- |
| **P08-R01** | **Non-durable Contact intake (`local-preview`):** Launching without live persistence and email notification would silently drop visitor leads. | Owner Decision + Backend Implementation | `OD-02`, `OD-03`, `OD-04` | `Gate B`, `Gate F` |
| **P08-R02** | **Unapproved placeholder `/privacy` page:** Publishing `[REVIEW-ONLY PLACEHOLDER]` legal copy creates regulatory/trust exposure when collecting visitor inquiries. | Owner / Legal Decision + Content Update | `OD-05` | `Gate C` |
| **P08-R03** | **Missing rate limiting & spam mitigation on `POST /api/inquiry`:** Public endpoint could be abused for DB flooding or notification spam once live. | **Technical-Only Remediation Prerequisite** *(not automatically authorized or completed by `OD-01` or `OD-04`)* | Separate technical authorization required | `Gate B`, `Gate C` |
| **P08-R04** | **Missing HTTP security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy):** Increases XSS/clickjacking surface in production. | **Technical-Only Remediation Prerequisite** *(not automatically authorized or completed by `OD-01` or `OD-04`)* | Separate technical authorization required | `Gate C` |
| **P08-R05** | **Unverified Safari, Firefox, VoiceOver (`P7-ADV-01`), NVDA & physical phone behavior:** Undetected browser/AT/mobile-keyboard regressions could block real users. | Owner / QA Validation Workstream | `OD-06` | `Gate D` |
| **P08-R06** | **Internal `/verify-states` route returns HTTP `200`:** Exposes internal preview harness on public domain if not removed or gated. | **Pre-Public-Launch Technical Remediation** + Owner Disposition | `OD-01c` + technical removal/gating | `Gate A` |
| **P08-R07** | **Missing production SEO & brand exports (`metadataBase`, canonicals, `/robots.txt`, `/sitemap.xml`, favicon, OG cover):** Launch without these harms search indexing and social link previews. | Owner Go-Live Authorization + Technical Implementation | `OD-01a` + separate Gate E Go-Live indexing authorization | `Gate E` |
| **P08-R08** | **Unmeasured Lighthouse lab CWV & absent production monitoring:** Performance regressions or silent `5xx`/notification failures could go unnoticed. | Owner QA & Monitoring Decisions + Technical Setup | `OD-06` (Lighthouse), `OD-07` (Monitoring) | `Gate D`, `Gate F` |
| **P08-R09** | **No Git remote / immutable release SHA & unrehearsed rollback:** Hardens deployment traceability and rollback speed. | Owner Governance & Recovery Decisions + Technical Rehearsal | `OD-01b` (Git/Release), `OD-07` (Rollback & separate DB recovery) | `Gate A`, `Gate F` |

### F.2 Decision-to-Gate Mapping (All Gates Preserved `OPEN / NOT APPROVED`)

| Launch Gate | Gate Status | Mapped Owner Decisions & Separate Technical Prerequisites |
| :--- | :---: | :--- |
| **Gate A — Technical & Deployment Readiness** | `OPEN / NOT APPROVED` | `OD-01` (`OD-01a` Hosting/Domain, `OD-01b` Git/Release, `OD-01c` `/verify-states` remediation), `OD-07` (deployment rollback target) |
| **Gate B — Backend & Contact Readiness** | `OPEN / NOT APPROVED` | `OD-02`, `OD-03`, `OD-04` + separate technical remediation prerequisite `P08-R03` (rate limiting/anti-spam) |
| **Gate C — Security, Privacy & Legal Readiness** | `OPEN / NOT APPROVED` | `OD-05` (owner privacy/legal decision) + separate technical remediation prerequisites `P08-R03` (rate limiting/anti-spam) and `P08-R04` (HTTP security headers) — *neither is automatically authorized or completed by `OD-01` or `OD-04`* |
| **Gate D — QA, Performance & Accessibility Closure** | `OPEN / NOT APPROVED` | `OD-06` (Safari, Firefox, `/privacy` screenshot, VoiceOver `P7-ADV-01`, physical iOS/Android, NVDA, Lighthouse) |
| **Gate E — SEO & Indexing Activation** | `OPEN / NOT APPROVED` | `OD-01a` (confirmed production domain) + **separate explicit Go-Live indexing authorization** (`noindex, nofollow` preserved until authorized; `OD-05` remains a Gate C prerequisite) |
| **Gate F — Production Release, Smoke Checks & Rollback** | `OPEN / NOT APPROVED` | `OD-01`, `OD-03`, `OD-07` (monitoring, deployment rollback, and separate pending DB recovery ownership) + explicit final Go-Live authorization |

---

## Section G — Explicit Non-Authorization Statement

**This register records decisions required from the owner. Completing this document does not authorize implementation, external account access, Supabase operations, database migrations, email configuration, DNS changes, deployment, indexing activation, public release, or Phase 09.**

**Separate, explicit owner authorization is required before starting any implementation workstream or external service connection.**
