# SafeDev Technologies — Phase 10A Testing & Security Strategy

- **Date:** 10 December 2026
- **Phase:** 10A — Backend Foundation: Read-Only Preflight & Implementation Plan
- **Authoritative References:** `docs/backend-admin/phase-09/09_RLS_And_Authorization_Matrix.md`, `09_Storage_And_Media_Strategy.md`, `docs/privacy-legal/phase-09b/09B_Test_Evidence_Report.md`
- **Execution Status:** **`PLANNED ONLY — ZERO NEW TESTS EXECUTED IN PHASE 10A`**

---

## 1. Test Execution Environment Split (Local vs. Authorized Dev/Staging Supabase)

| Test Category | Runs Locally Without Supabase? | Requires Authorized Dev/Staging Supabase? | Target Phase |
| :--- | :---: | :---: | :---: |
| TypeScript (`npm run typecheck`), ESLint (`npm run lint`), Next.js Production Build (`npm run build`) | **Yes** | No | Continuous (Phase 10B–15) |
| Inquiry contract, validation, idempotency & fault-injection unit tests (`tests/inquiry-processor.test.ts` — `7/7` baseline) | **Yes** | No | Continuous (Phase 10B–15) |
| Public route HTTP/SSR, `noindex, nofollow`, zero-cookie & responsive Playwright E2E (`tests/scaffold.spec.ts`, `tests/privacy.spec.ts` — `9/9` baseline) | **Yes** (Host macOS Terminal) | No (fixture fallback) | Continuous (Phase 10B–15) |
| Schema constraint tests (`CHECK`, `UNIQUE`, `FK`, slug regex, `is_cleared_for_public`, last-super-admin trigger) | Optional (local Supabase Docker) | **Yes** (Dev/Staging project) | Phase 10B |
| RLS policy isolation & role-escalation penetration tests (`anon`, `viewer`, `editor`, `admin`, `super_admin`, suspended user) | Optional (local Supabase Docker) | **Yes** (Dev/Staging project) | Phase 10B–11 |
| Contact inquiry DB persistence, `23505` idempotency conflict (`409`), duplicate-accepted (`200`), and `viewer` PII denial | No (mocked locally only) | **Yes** (Dev/Staging project) | Phase 10B / Phase 12 |
| Storage `public-media` upload restrictions (anon blocked, SVG blocked, `> 5 MB` blocked, non-atomic 6-step deletion/retry/orphan scan) | No | **Yes** (Dev/Staging project) | Phase 10B / Phase 12 |
| Migration repeatability (`db reset` / clean apply + seed parity with 6 PDF anchors & 6 detail slugs) | Optional (local Supabase Docker) | **Yes** (Dev/Staging project) | Phase 10B / Phase 13 |
| Production environment isolation guard (`SAFEDEV_ENV_TIER` / `gxofiooshytssdgvrwxw` refusal check) | **Yes** (unit test on guard) | No (never run destructive tests on Prod) | Phase 10B |

---

## 2. Detailed Security & Backend Test Matrix

### 2.1 Schema & Trigger Constraints
- Reject invalid `admin_profiles.role` values outside `('super_admin','admin','editor','viewer')`.
- Reject `services` / `insights` / `work_projects` slugs failing `^[a-z0-9]+(?:-[a-z0-9]+)*$`.
- Reject `work_projects` row where `status = 'published'` and `is_cleared_for_public = false`.
- Reject duplicate `project_inquiries.idempotency_key` (`23505`) and invalid `payload_hash` lengths.
- Block demoting or suspending the last active `super_admin` via trigger.
- Block `editor` from changing `slug` when `OLD.status = 'published'` via trigger.

### 2.2 RLS Policy Isolation & Anonymous Access Restrictions
- **`anon` client (Publishable Key, no session):**
  - `SELECT` on `project_inquiries`, `admin_profiles`, `audit_logs` -> **0 rows / permission denied (`42501`)**.
  - `SELECT` on `services` / `insights` -> returns `status = 'published'` only (zero `draft` or `archived` rows).
  - `SELECT` on `work_projects` -> returns `status = 'published' AND is_cleared_for_public = true` only.
  - `SELECT` on `site_settings` -> returns `is_public = true` only.
  - `INSERT`/`UPDATE`/`DELETE` on all 8 tables -> **denied**.
- **Role Escalation & `user_metadata` Spoofing Prevention:**
  - Authenticated `editor`/`viewer` calling `supabase.auth.updateUser({ data: { role: 'super_admin' } })` gains **zero** elevated DB or Server Action access.
  - Authenticated `admin`/`editor`/`viewer` attempting `UPDATE public.admin_profiles SET role = 'super_admin'` -> **denied by RLS**.
  - Suspended user (`is_active = false`) with an unexpired JWT -> **immediately denied** on all admin tables and Server Actions.

### 2.3 Editor, Admin, Super Admin & Viewer Boundaries
- **`viewer`:** Can read non-PII content (`services`, `insights`, `work_projects`, active `media_assets`); **`SELECT` on `project_inquiries` returns 0 rows / denied** (confirming owner-approved inquiry PII restriction); all write operations denied.
- **`editor`:** Can create `draft` and edit/publish `services` & `insights`; **denied** on `status = 'archived'`, **denied** on `DELETE`, **denied** on changing published slugs, **denied** on `project_inquiries`, **denied** on `work_projects.is_cleared_for_public = true`, **denied** on `audit_logs`.
- **`admin`:** Can manage `project_inquiries`, archive content, change published slugs (with redirect plan), manage `media_assets` deletion/retry, and read `audit_logs`; **denied** on modifying `admin_profiles` roles or inviting/suspending users.
- **`super_admin`:** Full authorized access; `UPDATE`/`DELETE` on `audit_logs` still **denied** (append-only immutability).

### 2.4 Storage & Media Security Tests
- `anon` `INSERT`/`UPDATE`/`DELETE` to `public-media` -> **denied**.
- Authenticated upload of `image/svg+xml` or spoofed MIME magic bytes or `> 5 MB` payload -> **rejected** by server validation and bucket policy.
- Non-atomic 6-step deletion test: simulate Storage delete failure -> verify `media_assets.deletion_status = 'storage_delete_failed'`, metadata row preserved, `audit_logs` event written, and authorized retry transitions to `'deleted'`.

### 2.5 Production Isolation & Non-Regression Guards
- Verify seed/reset/RLS-test scripts throw an immediate fatal error if `NEXT_PUBLIC_SUPABASE_URL` references `gxofiooshytssdgvrwxw` or `SAFEDEV_ENV_TIER === 'production'`.
- Verify public marketing pages emit zero `Set-Cookie` headers, preserve `<meta name="robots" content="noindex, nofollow"/>`, and keep `/work`, `/insights`, `/pricing`, `/robots.txt`, `/sitemap.xml` at HTTP `404`.
- **Manual QA Distinction Preserved (`OD-06`):** Automated Playwright/RLS suites do **not** replace pending manual Safari, Firefox, macOS VoiceOver, Windows NVDA, physical iOS/Android device, and Lighthouse checks.
