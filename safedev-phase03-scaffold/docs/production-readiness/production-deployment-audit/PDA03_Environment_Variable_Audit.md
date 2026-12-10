# SafeDev Technologies — Production Environment Variable Audit (`PDA03`)

- **Date:** 10 December 2026
- **Scope:** Read-only audit of environment variable references in application source code (`src/`) versus planned Phase 09/10 backend variables, build-time vs. runtime requirements, and browser/server secret boundaries.
- **Active Application:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`
- **Status:** **`PASS` (Zero Secret Leaks in Code)** · **`NOT VERIFIED` (Vercel Environment State)**

---

## 1. Evidence Reviewed

- Read-only code scan (`10 Dec 2026`): `grep -rn "process.env" src/` returned **`NO_PROCESS_ENV_IN_SRC`**.
- Inspected `src/lib/inquiry/processor.ts:58-60` (`getServerInquiryMode()` hardcodes `"local-preview"`), `src/config/site.ts`, `next.config.ts`.
- Reviewed `docs/backend-admin/phase-10-production-only-revision/10P03_Production_Only_Architecture.md`.
- **Zero `.env*` files were read, created, or modified; zero secret values were inspected or printed.**

---

## 2. Production Environment Variable Matrix

| Variable | Required Today? | Build / Runtime | Browser / Server | Purpose | Current Code Status | Vercel Config Rule |
| :--- | :---: | :---: | :---: | :--- | :---: | :--- |
| **`SAFEDEV_ENV_TIER`** | **No** (Unused) | Runtime (Future) | **Server-Only** | Fail-closed environment guard (`local` vs. `production`) | **Unused** (`0` refs in `src/`) | **Do NOT configure in Vercel** until fail-closed env module (`src/lib/supabase/env.ts`) is implemented. |
| **`SAFEDEV_INQUIRY_MODE`** | **No** (Unused) | Runtime (Future) | **Server-Only** | Server-side intake switch (`local-preview` / `disabled` / `live`) | **Unused** (hardcoded `"local-preview"` in `processor.ts:59`) | **Do NOT configure** until live persistence adapter & kill-switch are wired; set `disabled` until Gate B/C/F approval. |
| **`NEXT_PUBLIC_SUPABASE_URL`** | **No** (Unused) | Build + Runtime (Future) | **Browser + Server** (Public-safe) | Hosted Production Supabase URL (`https://gxofiooshytssdgvrwxw.supabase.co`) | **Unused** (`0` refs in `src/`) | **Do NOT configure** until Supabase client integration is implemented and RLS is verified on all 8 tables. |
| **`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`** | **No** (Unused) | Build + Runtime (Future) | **Browser + Server** (Public-safe ONLY with RLS) | Supabase publishable key for RLS-scoped reads & admin auth | **Unused** (`0` refs in `src/`) | **Do NOT configure** until RLS is enabled and verified on `gxofiooshytssdgvrwxw`. |
| **`SUPABASE_SECRET_KEY`** | **No** (Unused) | Runtime Only (Future) | **Server-Only SECRET** | Elevated server-only key that **bypasses RLS** (`POST /api/inquiry`, admin auth ops, `audit_logs`) | **Unused** (`0` refs in `src/`) | **MUST NOT be configured yet.** Never prefix `NEXT_PUBLIC_`, never expose to browser, never commit to Git. |
| **`INQUIRY_IP_HASH_SALT`** | **No** (Unused) | Runtime Only (Future) | **Server-Only SECRET** | 32-byte random salt for SHA-256 IP hashing (`project_inquiries.ip_hash`) | **Unused** (`0` refs in `src/`) | **Do NOT configure** until live inquiry persistence & rate limiting (`P08-R03`) are implemented. |

---

## 3. Key Findings, Risks, Remediation & Owner Decisions

- **Finding 1 (Zero Build-Time Env Dependency Today):** The current Next.js build (`15/15` static pages) requires **zero** environment variables to build or run.
- **Finding 2 (Premature Secret Provisioning Risk):** Adding `SUPABASE_SECRET_KEY` or `NEXT_PUBLIC_SUPABASE_*` to Vercel *before* `src/lib/supabase/` and RLS policies exist provides zero value and expands secret-exposure surface prematurely.
- **Finding 3 (Vercel Dashboard State):** Whether any environment variables currently exist in Vercel is **`NOT VERIFIED`**.
- **Required Remediation:** Keep Vercel environment variables empty for Supabase/Resend/Cloudflare until their corresponding Phase 10B+/12 code and RLS policies are implemented and verified.
- **Owner Decisions:** Confirm secret-manager ownership for Production `SUPABASE_SECRET_KEY` and `INQUIRY_IP_HASH_SALT` before Phase 10C/12.
- **Explicit Non-Authorization Boundary:** Zero `.env*` files read/modified; zero Vercel environment variables created or edited.
