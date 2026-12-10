# SafeDev Technologies — Direct Production Deployment Risk Register (`PDA07`)

- **Date:** 10 December 2026
- **Scope:** Reconciled status of all 10 Phase 08 launch risks (`P08-R01`–`P08-R10`) plus direct-to-Production Vercel & Free-Plan Supabase deployment risks.
- **Active Application:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`
- **Status:** **`FAIL` (`9` Launch-Blocking Risks Remain OPEN; `1` Informational Risk Remains OPEN)**

---

## 1. Evidence Reviewed

- `docs/production-readiness/phase-08/08_Risk_Register.md`, `08A_Owner_Decision_Register.md`
- `docs/backend-admin/phase-10-production-only-revision/10P08_Production_Only_Risk_Register.md`
- Direct source/Git/lint/typecheck inspection (`10 Dec 2026`) summarized in `PDA01`–`PDA06`.

---

## 2. Reconciled Phase 08 Risk Matrix (`P08-R01` through `P08-R10`)

| Risk ID | Risk Description | Reconciled Status (`10 Dec 2026`) | Severity | Current Verified Evidence | Required Closure Evidence |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **`P08-R01`** | **Non-durable Contact intake (`local-preview`)** | **OPEN (`FAIL`)** | **Critical** | `src/lib/inquiry/processor.ts:59` hardcodes `"local-preview"`; `durable: false`, `delivered: false`; zero Supabase/Resend integration. | Durable `project_inquiries` persistence + verified Resend notification (`OD-03`/`OD-04`). |
| **`P08-R02`** | **`/privacy` legal approval & owner confirmations** | **OPEN (`FAIL`)** | **Critical** | Phase 09B upgraded `/privacy` to a reconciled 14-section draft (`src/app/privacy/page.tsx`), but entity details, dedicated privacy email, retention schedule, East US region sync, and legal counsel sign-off remain pending (`Gate C: OPEN`). | Owner confirmations + independent legal counsel sign-off + Gate C closure. |
| **`P08-R03`** | **Rate limiting & anti-spam missing on `POST /api/inquiry`** | **OPEN (`FAIL`)** | **High** | `src/app/api/inquiry/route.ts` has zero rate limiting, honeypot, or Cloudflare Turnstile. | Verified `429` rate-limit & bot-mitigation tests before live intake. |
| **`P08-R04`** | **HTTP security headers missing** | **OPEN (`FAIL`)** | **High** | `next.config.ts` has zero `headers()` rules (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` absent). | Verified production HTTP response headers audit. |
| **`P08-R05`** | **Incomplete cross-browser, AT & physical-device QA** | **OPEN (`FAIL`)** | **High** | Host Chromium E2E passed (`9/9`), but Safari, Firefox, VoiceOver (`P7-ADV-01`), NVDA, and physical iOS/Android remain unperformed (`OD-06`). | Completed manual QA checklist & evidence under `OD-06`. |
| **`P08-R06`** | **`/verify-states` public HTTP `200` exposure** | **OPEN (`FAIL`)** | **High** | `src/app/verify-states/page.tsx` still exists and serves internal test fixtures publicly. | Route removed or hard-gated (`404`/auth) verified via HTTP test (`OD-01c`). |
| **`P08-R07`** | **Production SEO, canonicals, OG, favicon, `robots.txt` & `sitemap.xml`** | **OPEN (`FAIL`)** | **High** | `src/app/layout.tsx` keeps `noindex, nofollow` (correct while paused) and lacks `metadataBase`/canonicals/OG; `public/` lacks favicon/OG image; `site.ts` still has `safedevtechnologies.com`; `robots.txt`/`sitemap.xml` return `404`. | Brand exports, domain sync (`safedev.technology`), `robots.ts`/`sitemap.ts`, and separate Gate E Go-Live indexing approval. |
| **`P08-R08`** | **Unmeasured Lighthouse CWV & absent production monitoring** | **OPEN (`FAIL`)** | **Medium** | Zero Lighthouse lab runs; zero uptime/error monitoring configured (`OD-07`). | Lighthouse desktop/mobile reports + active uptime/error alerting. |
| **`P08-R09`** | **Git release hygiene & unrehearsed rollback** | **PARTIALLY MITIGATED — STILL OPEN (`FAIL`)** | **High** | Remote `origin` (`SafeDev.git`) now exists locally, **but** working tree is dirty (`HEAD` `8ee7235` lacks Phase 09B `/privacy`), remote sync/visibility is `NOT VERIFIED`, no release tag exists, and rollback is unrehearsed. | Clean committed & tagged release SHA pushed to verified private repo + rollback rehearsal. |
| **`P08-R10`** | **Informational technical advisories** | **OPEN (Advisory)** | **Low** | Unused `public/images/hero-architecture-still.svg`, `3` `@next/next/no-img-element` ESLint warnings, missing `package.json` `"engines"`, non-blocking Next.js workspace-root warning (`package-lock.json in /Users/mhl`). | Clean up unused asset and pin Node `"engines"` before launch. |

---

## 3. Additional Direct-to-Production & Single-Supabase Risks

- **`PDA-R01` (Vercel Root Directory Mismatch — Medium):** Active app lives in subdirectory `safedev-phase03-scaffold/`; misconfigured Vercel Root Directory will fail builds.
- **`PDA-R02` (No Preview Deployment Safety Net — High):** Deploying directly to Production on `main` without Preview deployments means any broken header, redirect, or env var hits live `safedev.technology` immediately.
- **`PDA-R03` (Supabase Free Plan Pausing & No Automated Backups — High):** Detailed in `10P07` / `10P08` (`PR-08`); requires manual off-site `pg_dump` or Pro Plan upgrade before live traffic.

---

## 4. Explicit Non-Authorization Boundary

Zero risks were remediated, zero files outside this audit directory were modified, and zero external services were accessed.
