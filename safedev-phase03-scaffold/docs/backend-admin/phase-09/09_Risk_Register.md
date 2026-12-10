# SafeDev Technologies — Phase 09 Risk Register

- **Date:** 8 December 2026
- **Phase:** 09 — Read-Only Audit + Documentation Only
- **Relationship to Phase 08:** Preserves all original Phase 08 risks (`P08-R01` through `P08-R09`) and adds backend/admin-specific Phase 09 risks (`P09-R01` through `P09-R08`).

---

## 1. Phase 09 Backend & Admin Risk Register

| Risk ID | Risk Description | Evidence / Source | Severity | Mitigation | Owner Decision / Gate |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **P09-R01** | **Unknown Hosted Supabase State (`gxofiooshytssdgvrwxw`):** Current schema, Auth signup settings, API key tier (`sb_publishable_`/`sb_secret_` vs legacy), and plan tier (PITR availability) are unverified because Phase 09 is strictly read-only. | Phase 09 constraint §3.2 (`[UNKNOWN]`) | **HIGH** | Perform read-only pre-flight inspection as Step 1 of authorized Phase 10 before running any migration. | Phase 10 Authorization (`OD-02`) |
| **P09-R02** | **Admin Layout Refactor Regression:** `src/app/layout.tsx:20-26` unconditionally wraps `{children}` in `<SiteShell>`. Moving public routes into `(marketing)` route group could break CSS imports or existing route paths if done carelessly. | `src/app/layout.tsx:20-26` `[VERIFIED]` | **HIGH** | Keep root `<html>`/`<body>` + `globals.css` in root layout, move only `<SiteShell>` into `(marketing)/layout.tsx`, and run full Phase 06 Playwright + 35-check HTTP regression immediately. | Technical task (Phase 11) |
| **P09-R03** | **Next.js 16 `proxy.ts` vs `middleware.ts` & `@supabase/ssr` Compatibility:** Next.js `16.4.6` uses updated proxy conventions; stale cookie refresh breaks Server Component auth or leaks cacheable headers. | `node_modules/next/package.json` (`16.4.6`) `[VERIFIED]` | **MEDIUM** | Verify exact `@supabase/ssr` + Next.js `16.4.6` proxy/cookie pattern before Phase 10 coding; scope session refresh strictly to `/admin/*`. | Technical verification (Phase 10/11) |
| **P09-R04** | **Privilege Escalation via Misconfigured RLS or `user_metadata`:** Using `TO authenticated` alone, trusting `user_metadata`, omitting `WITH CHECK` on `UPDATE`, or creating views without `security_invoker = true` could expose `project_inquiries` PII or allow role escalation. | `09_RLS_And_Authorization_Matrix.md` `[RECOMMENDATION]` | **CRITICAL** | Enforce `private.has_admin_role()` + `USING`/`WITH CHECK` + `security_invoker = true` + automated multi-role RLS test suite in Phase 10. | Technical security gate (Phase 10) |
| **P09-R05** | **Planned Domain Mismatch (`safedevtechnologies.com` vs `safedev.technology`):** `src/config/site.ts:8` still encodes `safedevtechnologies.com`, which conflicts with the owner's Phase 09 planning decision (`safedev.technology`). | `src/config/site.ts:8`, `src/components/layout/Footer.tsx:26,69` `[VERIFIED]` | **MEDIUM** | Update `SITE_CONFIG.plannedWebsite` / `site_settings` during authorized Phase 13 before any production canonical/SEO activation. | Owner domain purchase & Gate E |
| **P09-R06** | **Service Taxonomy Drift (`PDF_SERVICES` vs `RAW_SERVICE_FIXTURES`):** Homepage/Services use 6 `PDF_SERVICES` anchors with many-to-many links to 6 `/services/[slug]` technical detail pages. Naively flattening could break `/services/[slug]` or `#anchor` links. | `src/content/home-fixtures.ts:62-122`, `src/content/fixtures.ts:48-259` `[VERIFIED]` | **MEDIUM** | Preserve all 6 PDF anchors, all 6 `/services/[slug]` detail slugs, and existing many-to-many mappings via `related_pdf_anchors text[]` in `public.services`; require seed parity verification and Playwright regression tests covering all 6 anchors, all 6 detail routes, and their mappings before replacing fixture-backed public rendering in Phase 13. | Technical task (Phase 10/13) |
| **P09-R07** | **Premature Activation of Inactive Routes (`/work`, `/insights`) or Fabricated Content:** Admin Panel CRUD for `insights` and `work_projects` could accidentally expose draft/placeholder pages if route guards or `is_cleared_for_public` are bypassed. | `src/config/site.ts:32-38` `[VERIFIED]` | **HIGH** | Keep `SITE_CONFIG.features.workActive = false` and `insightsActive = false` in code, enforce DB `CHECK (status <> 'published' OR is_cleared_for_public = true)`, and assert HTTP `404` in Playwright. | Owner explicit activation decision |
| **P09-R08** | **Unverified Cross-Browser, Screen-Reader & Physical Device Baseline:** Safari, Firefox, `/privacy` screenshot (`P7-ADV-02`), VoiceOver (`P7-ADV-01`), NVDA, physical iOS/Android, and Lighthouse remain pending from Phase 07. | `docs/qa/phase-07/07_Final_Administrative_Closure.md` `[VERIFIED]` | **HIGH** | Carry forward all Phase 07 gaps into Phase 14 QA without claiming WCAG certification; execute on real host/devices before Go-Live. | `OD-06` / Gate D |

---

## 2. Preserved Phase 08 Risks (All Still Open — Unchanged)

- `P08-R01` (Non-durable Contact intake) -> Addressed in Phase 12 (`OD-02`, `OD-03`, `OD-04`).
- `P08-R02` (Unapproved placeholder `/privacy`) -> Blocked on owner/legal approval (`OD-05`).
- `P08-R03` (Missing rate limiting & spam mitigation) -> Separate technical prerequisite planned in Phase 12.
- `P08-R04` (Missing HTTP security headers) -> Separate technical prerequisite planned in Phase 12.
- `P08-R05` (Unverified Safari/Firefox/VoiceOver/NVDA/mobile) -> Planned in Phase 14 (`OD-06`).
- `P08-R06` (Internal `/verify-states` returns `200`) -> Pre-public-launch remediation (`OD-01c`).
- `P08-R07` (Missing production SEO/brand exports) -> Gate E Go-Live authorization only (`noindex, nofollow` preserved).
- `P08-R08` (Unmeasured Lighthouse & absent monitoring) -> Phase 14/15 (`OD-06`, `OD-07`).
- `P08-R09` (No Git remote / unrehearsed rollback & separate DB recovery) -> Pending (`OD-01b`, `OD-07`).
