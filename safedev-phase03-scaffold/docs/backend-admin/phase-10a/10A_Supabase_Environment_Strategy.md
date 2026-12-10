# SafeDev Technologies — Phase 10A Supabase Environment Strategy

- **Date:** 10 December 2026
- **Phase:** 10A — Backend Foundation: Read-Only Preflight & Implementation Plan
- **Owner Decisions Honored:** Production project ref `gxofiooshytssdgvrwxw` selected for future Production use; separate Development/Staging Supabase project required; zero hosted connections or mutations in Phase 10A.
- **Public Launch Status:** `NO-GO / NOT LIVE` · **Phase 10B:** `NOT STARTED`

---

## 1. Three-Tier Environment Separation Model

SafeDev must strictly isolate local development, Development/Staging Supabase testing, and Production Supabase data:

| Tier | Purpose | Supabase Target | Public Indexing | Inquiry Mode | Allowed Operations |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Tier 1: Local Preview (Current)** | Offline/local Next.js UI, unit tests, and Playwright E2E against typed fixtures (`src/content/fixtures.ts`). | None (or optional local Supabase Docker emulator if owner later adopts it) | `noindex, nofollow` | `local-preview` | Code development, static/build checks, fixture-backed E2E. Zero external DB calls. |
| **Tier 2: Development / Staging (Required Before Phase 10B)** | First hosted Supabase target for running SQL migrations, RLS penetration tests, Super Admin bootstrap rehearsal, Storage deletion tests, and Admin Panel integration. | **Separate Development/Staging Supabase project** *(new project ref required from owner; NOT `gxofiooshytssdgvrwxw`)* | `noindex, nofollow` + Preview Auth Gate | `local-preview` or Dev-only test persistence | Iterative migration validation, synthetic test data, full RLS test suite, rollback rehearsal. |
| **Tier 3: Production (Protected / Locked)** | Future live SafeDev Technologies backend. | **`gxofiooshytssdgvrwxw`** (`https://gxofiooshytssdgvrwxw.supabase.co`) | `noindex, nofollow` until separate Gate E Go-Live | `disabled` until Gate B/C/F approval | **LOCKED during Phases 10–14.** Only promoted, Dev-verified migrations may ever run here after explicit owner release authorization. |

---

## 2. Environment Variable Inventory (Names Only — Zero Secret Values)

No `.env` files are created, read, or modified in Phase 10A. In Phase 10B+, create a committed `.env.example` containing **names and comments only**, keeping real values strictly in local gitignored `.env.local` and the future hosting secret manager:

| Variable Name | Visibility Scope | Purpose | Environment Boundary |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Server + Admin Browser | Supabase project API URL (`https://<project-ref>.supabase.co`) | Different per tier (Dev/Staging ref vs. `gxofiooshytssdgvrwxw`). |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Server + Admin Browser | Supabase publishable key (`sb_publishable_...`), safe only with RLS enforced on all tables | Different per tier; never share across environments. |
| `SUPABASE_SECRET_KEY` | **Server-Only** (`Node.js`) | Supabase secret key (`sb_secret_...`, bypasses RLS) | **NEVER** `NEXT_PUBLIC_`; **NEVER** in client bundles or Git; distinct per tier. |
| `INQUIRY_IP_HASH_SALT` | **Server-Only** (`Node.js`) | High-entropy 32-byte random salt for SHA-256 IP hashing (`project_inquiries.ip_hash`) | Distinct per tier; rotate only with documented impact on rate-limit windows. |
| `SAFEDEV_INQUIRY_MODE` | **Server-Only** (`Node.js`) | Authoritative server-side mode switch (`local-preview` \| `disabled` \| future `live`) | Defaults to `local-preview` in local dev; `live` gated behind Phase 12/Gate B/C approval. |
| `SAFEDEV_ENV_TIER` | **Server-Only** (`Node.js`) | Explicit tier guard (`local` \| `development` \| `staging` \| `production`) | Used by destructive/seed test scripts to **refuse execution** if `SAFEDEV_ENV_TIER === "production"` or URL contains `gxofiooshytssdgvrwxw`. |

*(Future Phase 12+ Resend and Cloudflare Turnstile/rate-limit variables are intentionally omitted until separately authorized under `OD-03`, `OD-04`, and `P08-R03`.)*

---

## 3. Configuration Boundaries & Local Development Requirements

- **Zero Production Credentials on Developer Laptops by Default:** Local `.env.local` during Phases 10B–14 must point **exclusively** to the separate Development/Staging Supabase project (or run offline in `local-preview` mode). Production `SUPABASE_SECRET_KEY` for `gxofiooshytssdgvrwxw` must remain locked in the owner's secret manager until Production promotion is explicitly authorized.
- **Fixture-Fallback Resilience:** Running `npm run build` and `npm run test:e2e` locally must continue to pass without Supabase credentials by falling back cleanly to `local-preview` and typed fixtures when Supabase environment variables are absent.
- **Supabase Auth Settings Parity (Both Dev/Staging & Future Production):**
  - `Enable Sign Ups`: **OFF** (public signup permanently disabled).
  - Site URL & Redirect URLs: Strictly allowlisted per tier (`http://localhost:7000/admin/auth/callback` in Dev/Staging only; never allow localhost redirects in Production).
  - TOTP MFA: Enabled and recommended for `super_admin` and `admin`.

---

## 4. Seed Data & Production Protection Measures

- **Development/Staging Seed Strategy:**
  - Seed the **6 verified services** from `src/content/fixtures.ts` and `src/content/home-fixtures.ts` (preserving all 6 PDF anchors and 6 detail slugs) plus safe non-PII `site_settings`.
  - Seed clearly labeled synthetic test users (`test-admin@example.invalid`, `test-editor@example.invalid`, `test-viewer@example.invalid`) **only** in Development/Staging for automated RLS testing—never in Production.
  - Zero fabricated client testimonials, logos, or `work_projects` rows.
- **Production (`gxofiooshytssdgvrwxw`) Hard Protection Controls:**
  1. **Explicit Ref Guardrail:** Any future migration/seed script must check the target project ref and refuse to run test seeds or destructive resets against `gxofiooshytssdgvrwxw`.
  2. **Manual Owner Approval Gate:** No Supabase CLI `link` or `db push` to `gxofiooshytssdgvrwxw` may occur without separate written owner authorization and a pre-promotion backup snapshot (`OD-07`).
  3. **Separate Auth & Storage Buckets:** Dev/Staging test uploads and test inquiries stay strictly isolated from Production `public-media` and `project_inquiries`.
