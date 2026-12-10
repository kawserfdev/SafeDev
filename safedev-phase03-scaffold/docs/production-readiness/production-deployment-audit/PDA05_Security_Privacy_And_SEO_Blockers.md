# SafeDev Technologies — Security, Privacy & SEO Launch Blockers (`PDA05`)

- **Date:** 10 December 2026
- **Scope:** Read-only audit of all security, privacy/legal (`OD-05`), and SEO/domain (`safedev.technology`) launch blockers across the active Next.js repository.
- **Active Application:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`
- **Status:** **`FAIL` (Multiple Critical Security, Privacy & SEO Blockers Open)**

---

## 1. Evidence Reviewed

- `src/app/verify-states/page.tsx`, `src/app/privacy/page.tsx`, `src/app/layout.tsx`, `src/app/not-found.tsx`, `src/config/site.ts`, `next.config.ts`, `public/images/*`
- `docs/privacy-legal/phase-09b/` (`09B_Legal_Review_Gaps.md`, `09B_OD05_Owner_Decision_Proposal.md`, `09B_Phase_Completion_Report.md`)
- `docs/production-readiness/phase-08/08A_Owner_Decision_Register.md`

---

## 2. Security Launch Blockers

| Issue | Exact File / Route Evidence | Status | Required Remediation |
| :--- | :--- | :---: | :--- |
| **`/verify-states` Public HTTP `200` Exposure (`P08-R06`)** | `src/app/verify-states/page.tsx` exists and renders internal stress-test fixtures (`STRESS_TEST_SERVICE_FIXTURE`, empty/degraded states, light-theme harness) publicly at HTTP `200`. | **`FAIL`** | Remove route or enforce hard server-side `404` / auth gate before public deployment (`OD-01c`). |
| **Missing HTTP Security Headers (`P08-R04`)** | `next.config.ts` sets only `reactStrictMode: true` and `poweredByHeader: false`; zero `headers()` configured. | **`FAIL`** | Configure `CSP`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy` in `next.config.ts`. |
| **Missing Rate Limiting & Anti-Spam (`P08-R03`)** | `src/app/api/inquiry/route.ts` has no rate limiter, no honeypot, and no Cloudflare Turnstile verification. | **`FAIL`** | Implement Cloudflare rate limiting / Turnstile before live inquiry intake. |
| **Admin Auth / Public Signup / Storage Exposure** | No `/admin/*` auth exists yet; hosted Supabase `gxofiooshytssdgvrwxw` Auth (`Enable Sign Ups = OFF`) and Storage (`0` buckets) are `NOT VERIFIED`. | **`NOT VERIFIED` / `BLOCKED`** | Verify `Enable Sign Ups = OFF` and `0` public Storage buckets in `gxofiooshytssdgvrwxw` Dashboard before connecting backend. |
| **Source Maps, Debug Info & Error Pages** | `next.config.ts` does not enable `productionBrowserSourceMaps` (default `false`); `src/app/not-found.tsx` and `src/app/api/inquiry/route.ts` return clean sanitized errors with zero stack traces. | `PASS` | Preserve clean error handling and default `productionBrowserSourceMaps: false`. |

---

## 3. Privacy & Legal Launch Blockers (`OD-05` / `Gate C: OPEN`)

| Issue | Exact Evidence | Status | Required Remediation |
| :--- | :--- | :---: | :--- |
| **`/privacy` Not Legally Approved (`P08-R02`)** | `src/app/privacy/page.tsx` is a `[REVIEW-ONLY DRAFT — NOT LEGALLY APPROVED]` with `OWNER CONFIRMATION REQUIRED` placeholders (legal entity, registration, physical address, dedicated privacy-request email) and pending effective date. | **`FAIL`** | Owner supplies missing entity/contact details; independent legal counsel reviews and signs off (`LG-01`, `LG-04`, `LG-08`, `LG-10`). |
| **Undecided Contact Data Retention Schedule (`LG-03`)** | `/privacy` Section 09 explicitly states: *"A formal retention and deletion schedule has not yet been approved."* | **`FAIL`** | Owner and counsel define and approve retention & deletion periods before live inquiry collection. |
| **Region & Single-Project Privacy Sync (`LG-06`)** | Owner subsequently selected single Production Supabase in East US (Ohio) on `10 Dec 2026`. | **`FAIL (Pending Sync)`** | Sync `/privacy` Section 06 and Section 12 during the legal-review update prior to Gate C. |

---

## 4. SEO & Domain Readiness (`P08-R07`)

| Check | Exact Evidence | Status | Finding |
| :--- | :--- | :---: | :--- |
| **`noindex, nofollow` Policy** | `src/app/layout.tsx:15-16` and `src/app/privacy/page.tsx:13-14` (`index: false, follow: false`) | `PASS (Locked)` | Intentionally preserved; **must NOT be removed** until Gate E Go-Live authorization. |
| **Canonical URL & `metadataBase`** | Absent in `src/app/layout.tsx`; `src/config/site.ts:8` still references `safedevtechnologies.com` (drift from `safedev.technology`) | **`FAIL`** | Add `metadataBase: new URL("https://safedev.technology")`, canonicals, and update `SITE_CONFIG.plannedWebsite` in Phase 13/Gate E. |
| **`robots.txt` & `sitemap.xml`** | Absent (`404` verified in `tests/privacy.spec.ts`) | **`FAIL (Pre-Launch)`** | Add `src/app/robots.ts` and `src/app/sitemap.ts` only when Gate E indexing is authorized. |
| **Open Graph & Favicon** | `public/` contains only 3 images; zero `favicon.ico`, `icon.png`, `apple-icon.png`, or OG image; zero `openGraph`/`twitter` metadata in `src/app/layout.tsx` | **`FAIL`** | Export favicon/icons and OG cover asset before public launch. |
| **Domain Registration, DNS & `www` -> Apex Redirect** | `safedev.technology` registrar, Cloudflare DNS, TLS, and `https://www.safedev.technology` -> `https://safedev.technology` redirect | **`NOT VERIFIED`** | External registrar/DNS/Vercel not accessed or configured. |

---

## 5. Risks, Owner Decisions & Explicit Non-Authorization

- **Owner Decisions:** `OD-01a/c`, `OD-05` legal review & entity/contact/retention confirmations, and separate Gate E indexing authorization.
- **Explicit Non-Authorization Boundary:** Zero security headers, routes, `/privacy` copy, `noindex, nofollow` tags, or DNS/SEO settings were modified.
