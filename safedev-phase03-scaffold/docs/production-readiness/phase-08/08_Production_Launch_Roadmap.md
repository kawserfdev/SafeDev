# SafeDev Technologies — Phase 08 Production Launch Roadmap & Go/No-Go Framework (`P08-08`)

- **Date:** 6 December 2026 · **Mode:** Planning Only (No Gate Is Automatically Approved; No Invented Dates)
- **Parent Report:** [08_Production_Readiness_Assessment.md](./08_Production_Readiness_Assessment.md)

---

## Phased Launch Gates (All Gates Currently OPEN / NOT APPROVED)

### Gate A — Technical & Deployment Readiness
- **Required Tasks:** Select hosting provider (Vercel recommended or Node `>=22` host), confirm domain ownership/DNS/TLS & canonical host redirect, establish 3-tier environment separation (Local / auth-gated Restricted Preview / Public Production), remove or gate `/verify-states`, and pin immutable Git commit deployments.
- **Dependencies:** Owner hosting, domain, and Git decisions.
- **Evidence Required:** Hosting project spec, DNS/TLS verification, Restricted Preview auth-gate test (`401`/`403` when unauthenticated), and verified `/verify-states` `404` on preview/prod.
- **Responsible Party:** Owner + DevOps / Engineering Lead.
- **Blocking Risks:** `P08-R06`, `P08-R09`.
- **Authorization Needed:** **Yes** (hosting account, domain DNS, Git repository).

### Gate B — Backend & Contact Readiness
- **Required Tasks:** Authorize alternate Supabase account (`safedev-dev` + production project), provision private `project_inquiries` table with DB-enforced unique `idempotency_key` and strict RLS (zero public `anon` access), implement server-only persistence adapter, configure authorized email provider (e.g., Resend) with SPF/DKIM/DMARC and owner-confirmed recipient inbox, add rate limiting + bot protection, and run a separately authorized live synthetic inquiry test.
- **Dependencies:** Gate A secret manager; explicit owner authorization for named alternate Supabase account and official inbox.
- **Evidence Required:** RLS policy audit (zero `anon` read/write), live synthetic inquiry DB row + real inbox receipt, retry/idempotency verification, and `mode: "disabled"` kill-switch test (`503`).
- **Responsible Party:** Owner + Backend Lead + External Providers (Supabase, Email).
- **Blocking Risks:** `P08-R01`, `P08-R03`.
- **Authorization Needed:** **Yes** (explicit pre-connection authorization for named alternate Supabase account, email provider, and recipient address).

### Gate C — Security, Privacy & Legal Readiness
- **Required Tasks:** Replace `/privacy` `[REVIEW-ONLY PLACEHOLDER]` with legal-approved policy and retention schedule, configure and verify HTTP security headers (HSTS, CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), and verify zero-PII server error logging.
- **Dependencies:** Owner/legal policy text; Gate A preview environment for header testing.
- **Evidence Required:** Approved `/privacy` text sign-off, HTTP response header inspection on preview, and log-scrubbing review.
- **Responsible Party:** Owner / Legal Counsel + Security / Engineering Lead.
- **Blocking Risks:** `P08-R02`, `P08-R04`.
- **Authorization Needed:** **Yes** (legal policy & retention approval).

### Gate D — QA, Performance & Accessibility Closure
- **Required Tasks:** Complete outstanding Phase 07 validation on real owner hardware: macOS Safari (all `7` routes including `/privacy` for `P7-ADV-02`), Firefox (if installed), Safari + interactive macOS VoiceOver (verifying `P7-ADV-01` drawer inertness), physical iOS/Android phone (software keyboard, orientation, touch), Windows NVDA, and desktop/mobile Lighthouse lab CWV (`LCP`, `CLS`, `TBT`).
- **Dependencies:** Gate A Restricted Preview or local production server (`http://localhost:7000`).
- **Evidence Required:** Recorded browser/device/AT logs & screenshots in `docs/qa/phase-07/evidence/owner-execution/` plus saved Lighthouse reports; any P0/P1/P2 finding fixed and retested.
- **Responsible Party:** Owner / QA Reviewer.
- **Blocking Risks:** `P08-R05`, `P08-R08`.
- **Authorization Needed:** **Yes** (only if a newly reproduced finding requires a code fix).

### Gate E — SEO & Indexing Activation (Production-Only)
- **Required Tasks:** Export and wire PDF p. 12 favicon set and Open Graph cover image, configure `metadataBase` + canonical URLs + OG/Twitter metadata, publish `/robots.txt` and `/sitemap.xml` (only the `12` eligible public URLs), and remove `noindex, nofollow` in Public Production **only**.
- **Dependencies:** Gates A, B, C, and D passed; confirmed production HTTPS origin.
- **Evidence Required:** Rendered `<meta name="robots">` check (no `noindex` on prod; `noindex` retained on preview), valid canonicals, `200` on `/robots.txt`, `/sitemap.xml`, favicon, and OG cover.
- **Responsible Party:** Owner + SEO / Engineering Lead.
- **Blocking Risks:** `P08-R07`.
- **Authorization Needed:** **Yes** (explicit indexing activation approval).

### Gate F — Production Release, Smoke Checks & Rollback Readiness
- **Required Tasks:** Obtain final written owner Go-Live sign-off, deploy to Public Production, configure uptime & error/inquiry-failure monitoring, execute immediate post-cutover smoke checks (HTTPS redirect, `12` public `200`s, inactive `404`s, security headers, robots/sitemap, one authorized synthetic live inquiry), and record first known-good deployment SHA for rollback.
- **Dependencies:** Gates A–E exited with verified evidence.
- **Evidence Required:** Signed Go-Live authorization, post-cutover smoke check log, active monitoring confirmation, and recorded rollback target SHA.
- **Responsible Party:** Owner + Release / DevOps Lead.
- **Blocking Risks:** All prior gates.
- **Authorization Needed:** **Yes** (explicit final Go-Live authorization).
