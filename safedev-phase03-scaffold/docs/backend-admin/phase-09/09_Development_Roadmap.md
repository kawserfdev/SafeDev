# SafeDev Technologies — Phase 09 Development Roadmap

- **Date:** 8 December 2026
- **Phase:** 09 — Read-Only Audit + Documentation Only
- **Authorization Boundary:** **This roadmap does NOT authorize Phase 10 or any later phase.** Each phase requires explicit owner authorization before starting. Deployment and public launch remain paused.

---

## 1. Proposed Implementation Sequence `[RECOMMENDATION]`

The proposed 7-phase sequence (Phases 09–15) is well-ordered and evidence-aligned. One key ordering refinement: **implement HTTP security headers (`P08-R04`) and rate limiting/bot mitigation (`P08-R03`) during Phase 12 alongside live inquiry wiring** so security controls are verified end-to-end before Phase 14 QA, rather than deferred to launch week.

```mermaid
flowchart LR
  P09["Phase 09\nRead-Only Audit\n(Current)"] --> P10["Phase 10\nSupabase Foundation\n& Schema/RLS"]
  P10 --> P11["Phase 11\nAdmin Auth &\nPanel Foundation"]
  P11 --> P12["Phase 12\nAdmin Content,\nInquiries & Guards"]
  P12 --> P13["Phase 13\nDynamic Public\nSite Integration"]
  P13 --> P14["Phase 14\nSecurity, Regression,\nA11y & E2E QA"]
  P14 --> P15["Phase 15\nDev Completion\nAssessment"]
```

---

## 2. Phase-by-Phase Execution Plan

### Phase 09 — Backend & Admin Architecture Audit *(Current — Complete Pending Owner Review)*
- **Scope:** Read-only code/docs audit and 12 blueprint reports under `docs/backend-admin/phase-09/`.
- **Stop Condition:** Do not write application code, install packages, or connect to Supabase `gxofiooshytssdgvrwxw`.

### Phase 10 — Supabase Foundation & Database Implementation *(Not Started — Requires Owner Authorization)*
- **Scope:** Install `@supabase/supabase-js`, `@supabase/ssr`, `server-only`, `zod`; create versioned SQL migrations for the 8 tables, `private` RLS helpers, RLS policies, and `public-media` Storage bucket; seed the 6 verified services from `RAW_SERVICE_FIXTURES` / `PDF_SERVICES` (zero fabricated work/testimonials); generate TypeScript `Database` types; create `src/lib/supabase/{server,browser,admin}.ts`.
- **Dependencies:** Owner authorization for Phase 10 and access/credentials for `gxofiooshytssdgvrwxw` (confirming dev vs. prod role under `OD-02`).
- **Files Likely to Change:** `package.json`, `package-lock.json`, `supabase/migrations/*.sql`, `src/lib/supabase/*`, `.env.example` (no secrets).
- **Security Requirements:** RLS enabled on all 8 tables; `anon` blocked from `project_inquiries`, `admin_profiles`, `audit_logs`; public signups disabled in Auth; zero secrets in Git.
- **Tests & Acceptance:** Automated RLS verification tests (anon vs. viewer vs. editor vs. admin vs. super_admin), `npm run typecheck`, `npm run lint`, existing `6/6` Playwright & `7/7` inquiry unit tests remain green.
- **Owner Decisions Required:** Confirm `gxofiooshytssdgvrwxw` environment tier (`OD-02`), `viewer` inquiry PII policy (`OD-P09-01`), and initial Super Admin email for bootstrap.
- **Stop Conditions:** Any discrepancy in hosted project state, missing credentials, or failing RLS test.

### Phase 11 — Authentication & Admin Panel Foundation *(Not Started)*
- **Scope:** Refactor `src/app/layout.tsx` into `(marketing)/layout.tsx` and `(admin)/layout.tsx` route groups; implement Next.js 16 session refresh (`proxy.ts`/`middleware.ts` scoped to `/admin/*`); build `/admin/login`, password reset, `requireAdminRole()` guard, Admin shell/navigation, Dashboard (`/admin`) with real DB counts, `/admin/users` (invite, role change, suspend), and `/admin/audit-logs`.
- **Dependencies:** Phase 10 complete and verified.
- **Files Likely to Change:** `src/app/(marketing)/*`, `src/app/(admin)/*`, `src/lib/auth/*`, `src/proxy.ts` (or `middleware.ts`), `src/components/admin/*`.
- **Security Requirements:** `getUser()` server verification, `is_active` enforcement, last-super-admin safeguard, `Cache-Control: no-store`, `noindex, nofollow` on `/admin/*`.
- **Tests & Acceptance:** Auth/RBAC integration tests (unauthenticated redirect, suspended user denial, role escalation denial), zero visual/DOM regression on all public routes.
- **Stop Conditions:** Any public route URL change or regression in Phase 06 Playwright suite.

### Phase 12 — Admin Content, Media & Inquiry Management *(Not Started)*
- **Scope:** Build `/admin/inquiries` (list, filter, detail, status workflow, notes, assign, audited delete), `/admin/services` CRUD, `/admin/insights` CRUD (public route stays `404`), `/admin/work` draft prep with `is_cleared_for_public` gate (public route stays `404`), `/admin/media` (Storage upload + alt text + orphan scan), `/admin/settings`; implement `SupabaseInquiryPersistenceAdapter`, rate limiting & bot mitigation (`P08-R03`), and HTTP security headers (`P08-R04`).
- **Dependencies:** Phase 11 complete; owner decision on rate-limit/bot tooling (`P08-R03`) and email provider (`OD-03`/`OD-04`, optional — persistence can be completed and verified independently of live email sending).
- **Files Likely to Change:** `src/app/(admin)/admin/**`, `src/lib/inquiry/supabase-adapter.ts`, `src/app/api/inquiry/route.ts`, `next.config.ts`.
- **Security Requirements:** Magic-byte raster-only uploads (block SVG), `USING` + `WITH CHECK` RLS, rate-limit `429`, `409` idempotency conflict preserved, zero raw PII in logs.
- **Tests & Acceptance:** Unit + integration tests for idempotency, `409`, `429`, upload rejection, audit logging, and RBAC across all 4 roles.
- **Stop Conditions:** Do not activate public `/insights` or `/work`, do not send live emails without `OD-03`/`OD-04` approval, do not alter `/privacy` legal copy without `OD-05`.

### Phase 13 — Dynamic Public Website Integration *(Not Started)*
- **Scope:** Upgrade `src/content/repository.ts` to async server reads from Supabase (`services`, public `site_settings`) with graceful fallback to local fixtures when running offline/local-preview; preserve all 6 PDF service anchors, all 6 `/services/[slug]` technical detail slugs, and all many-to-many relationships (Finding 06); wire on-demand cache revalidation (`revalidatePath`) from Admin service updates; update `SITE_CONFIG.plannedWebsite` to `safedev.technology` (if authorized) while keeping `noindex, nofollow` active.
- **Dependencies:** Phase 12 complete; seed parity verification passing for all 6 PDF anchors and 6 detail slugs before replacing fixture-backed public rendering.
- **Files Likely to Change:** `src/content/repository.ts`, `src/app/(marketing)/services/**`, `src/app/(marketing)/page.tsx`, `src/components/layout/Footer.tsx`.
- **Tests & Acceptance:** Seed verification + full Playwright regression (`tests/scaffold.spec.ts`) confirm all 6 PDF anchors, 6 detail slugs, and many-to-many links match fixtures; published service edits in `/admin/services` reflect cleanly on `/services` and `/services/[slug]`; draft/archived services return HTTP `404`; inactive routes (`/work`, `/insights`, `/pricing`, `/book`) stay `404`; `0px` horizontal overflow preserved.
- **Stop Conditions:** Any regression in approved PDF copy, visual design tokens, service taxonomy URLs, or `404` isolation.

### Phase 14 — Security, Regression, Accessibility & E2E QA *(Not Started)*
- **Scope:** Full regression suite (`typecheck`, `lint`, `build`, expanded Playwright E2E covering public + admin + RBAC + inquiry persistence, security header audit, rate-limit test, RLS penetration tests, and owner-side Phase 07 outstanding validations: Safari, Firefox, `/privacy` capture `P7-ADV-02`, VoiceOver `P7-ADV-01`, NVDA, physical iOS/Android, Lighthouse CWV).
- **Dependencies:** Phase 13 complete; host browser/device availability for owner-side checks (`OD-06`).
- **Stop Conditions:** Any P0/P1 security defect, RLS bypass, or unresolved accessibility blocker.

### Phase 15 — Development Completion Assessment *(Not Started)*
- **Scope:** Final pre-deployment readiness audit verifying all development acceptance criteria, `/verify-states` production gating (`OD-01c`), `/privacy` legal sign-off (`OD-05`), backup/recovery ownership (`OD-07`), and Gate A–F evidence before requesting separate Deployment & Go-Live authorization.
- **Stop Conditions:** Public launch remains `NO-GO / NOT LIVE` until separate explicit Go-Live authorization.
