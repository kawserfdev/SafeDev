# SafeDev Technologies — Phase 09 Final Documentation Reconciliation

- **Date:** 8 December 2026
- **Phase:** 09 — Backend & Admin Architecture Audit and Implementation Blueprint (Documentation-Only Reconciliation)
- **Active Project:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`
- **Target Directory:** `docs/backend-admin/phase-09/`
- **Planning Target:** Supabase Project Reference `gxofiooshytssdgvrwxw` (`https://gxofiooshytssdgvrwxw.supabase.co`) — *zero connection, zero SQL executed*

---

## 1. Purpose

This reconciliation resolves the six documentation findings identified during independent review across all 12 Phase 09 reports so that PostgreSQL schema constraints, RLS policies, server-side authorization rules, Storage semantics, and Admin Panel UI capabilities follow one unified, least-privilege specification.

---

## 2. Resolution of Findings 01–06

### Finding 01 — Service Permission Consistency `[RECOMMENDATION]`

Reconciled identically across `09_Dynamic_Data_Requirements.md`, `09_RLS_And_Authorization_Matrix.md`, `09_Admin_Panel_Product_Specification.md`, and `09_Database_Schema_Proposal.md`:

| Service Action (`public.services`) | `super_admin` | `admin` | `editor` | `viewer` | `anon` | Enforcement Layers |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Read Published (`status = 'published'`)** | Allow | Allow | Allow | Allow | Allow | RLS `SELECT` + Public SSR |
| **Read Draft / Archived** | Allow | Allow | Allow | Allow | **Deny** | RLS `SELECT` + `requireAdminRole()` |
| **Create Draft (`INSERT`)** | Allow | Allow | Allow (`status = 'draft'` only) | **Deny** | **Deny** | RLS `WITH CHECK` + Server Action + UI |
| **Edit Draft / Published Content (`UPDATE`)** | Allow | Allow | Allow (content fields; cannot archive or change published slug) | **Deny** | **Deny** | RLS `USING` + `WITH CHECK` + Server Action + UI |
| **Publish / Unpublish (`status` <-> `'published'`)** | Allow | Allow | Allow *(with slug immutable once published)* | **Deny** | **Deny** | RLS `WITH CHECK` + Server Action + UI |
| **Archive (`status = 'archived'`)** | Allow | Allow | **Deny** | **Deny** | **Deny** | RLS `WITH CHECK` + Server Action + UI |
| **Change Published Slug** | Allow (with confirmation + redirect plan) | Allow (with confirmation + redirect plan) | **Deny** | **Deny** | **Deny** | Server Action + DB trigger/policy + UI |
| **Hard Delete (`DELETE`)** | **Deny by Default** *(soft-archive only; hard delete of unused test drafts restricted to `super_admin` via audited Server Action)* | **Deny** | **Deny** | **Deny** | **Deny** | Zero `DELETE` RLS policy for non-`super_admin`; soft-archive standard |

---

### Finding 02 — Public Media Security `[RECOMMENDATION]`

Reconciled across `09_Storage_And_Media_Strategy.md`, `09_Security_And_Privacy_Blueprint.md`, and `09_Database_Schema_Proposal.md`:

- **Public-Read Bucket Scope (`public-media`):** Must contain **only** raster assets (`image/webp`, `image/png`, `image/jpeg`, `image/avif`) intentionally approved for public exposure.
- **Zero Draft/Private Files in Public Bucket:** Draft editorial visuals, NDA client screenshots, internal documents, or any unapproved/private administrative files must **NEVER** be stored in `public-media`, because public bucket URLs are readable by anyone who knows or guesses the URL even before a content record is published.
- **Public Upload Permanently Disabled:** `anon` has zero `INSERT`/`UPDATE`/`DELETE` policies on `storage.objects`. Contact form file uploads remain rejected (`src/app/api/inquiry/route.ts:135-141` `[VERIFIED]`).
- **Separate Media Publication vs. Public URL Exposure:** Uploading a draft image does not automatically make it public-ready. Until a dedicated private bucket is provisioned, admins must only upload cleared public-safe assets to `public-media`.
- **Future Private Media Separation Strategy:** If SafeDev later requires draft/NDA/private media previews (e.g., uncleared `work_projects` visuals), provision a separate **`private-media`** bucket (`public = false`, zero `anon` read policies, accessed strictly via short-lived server-generated signed URLs after `requireAdminRole()` verification) and promote cleared assets to `public-media` only upon explicit `admin`/`super_admin` publication approval.

---

### Finding 03 — Storage Deletion Consistency `[RECOMMENDATION]`

Corrected wording across `09_Storage_And_Media_Strategy.md` and `09_Admin_Panel_Product_Specification.md`:

- **Explicit Non-Atomicity:** PostgreSQL (`public.media_assets`) and Supabase Storage (`storage.objects` / object store) are **separate systems** and **cannot** be deleted in a single atomic database transaction.
- **Safe 6-Step Deletion & Reconciliation Workflow:**
  1. **Archive / Soft-Delete Metadata First:** Mark `media_assets.archived_at = now()` and `deletion_status = 'pending_storage_delete'` (removing it from active admin pickers immediately).
  2. **Verify Database References:** Confirm zero active references in `services.cover_media_id`, `insights.cover_media_id`, and `work_projects.cover_media_id` before proceeding (abort and restore if referenced).
  3. **Delete Storage Object Separately:** Execute `supabase.storage.from('public-media').remove([object_path])` as a separate server-side operation.
  4. **Record Explicit Outcome:** On Storage success, update `deletion_status = 'deleted'` (or remove the archived metadata row) and write an `audit_logs` entry. On Storage failure, set `deletion_status = 'storage_delete_failed'`, preserve the metadata row, and log a structured non-PII error.
  5. **Retry Failed Deletions:** Expose a Super Admin/Admin retry action in `/admin/media` for any rows in `storage_delete_failed` state.
  6. **Orphan Reconciliation:** Provide a periodic/on-demand Super Admin orphan scan comparing `storage.objects` paths in `public-media` against `public.media_assets.object_path` (flagging objects older than 24 hours with no matching DB row for audited cleanup).

---

### Finding 04 — Secret-Key Server Authorization `[RECOMMENDATION]`

Explicitly documented across `09_Supabase_Architecture_Blueprint.md`, `09_RLS_And_Authorization_Matrix.md`, and `09_Security_And_Privacy_Blueprint.md`:

- **Critical Security Rule:** `SUPABASE_SECRET_KEY` (`sb_secret_...`, superseding legacy `service_role`) **completely bypasses PostgreSQL Row Level Security (RLS)**. RLS is **NOT** a substitute for server-side authorization whenever a secret-key client (`src/lib/supabase/admin.ts`) is used.
- **Mandatory 5-Point Server Authorization Checklist for Every Secret-Key Operation:**
  1. **Verified Authenticated Identity:** For admin-triggered actions, first authenticate the caller using the RLS-scoped server client (`await supabase.auth.getUser()`, never `getSession()`). *(For public `POST /api/inquiry`, enforce same-origin, rate limit, and bot mitigation instead of user auth.)*
  2. **Server-Side Role & Active-Account Check:** Query `public.admin_profiles` for `id = user.id AND is_active = true` and verify the exact role permitted for the operation.
  3. **Strict Operation-Specific Authorization:** Enforce domain invariants in server code before invoking the secret-key client (e.g., cannot self-suspend, cannot demote the last active `super_admin`, cannot assign a role outside the 4-role allowlist).
  4. **Input Validation & Explicit Field Allowlists:** Validate all inputs with strict schemas (`zod` / `validation.ts`) and construct explicit column allowlists for every `INSERT`/`UPDATE` — never spread raw request payloads into a secret-key query.
  5. **Mandatory Audit Logging:** Record actor ID, role, action, target entity ID, and PII-redacted metadata in `public.audit_logs`.

---

### Finding 05 — Super Admin Bootstrap `[RECOMMENDATION]`

Reconciled across `09_RLS_And_Authorization_Matrix.md` and `09_Development_Roadmap.md`:

- **Public Signup Disabled:** Confirm `Enable Sign Ups = OFF` in Supabase Auth (`gxofiooshytssdgvrwxw`) prior to bootstrap.
- **Verified Owner Identity (`[OWNER DECISION REQUIRED]`):** Owner supplies their official verified email address before Phase 10 execution. **No owner email is invented here.**
- **Zero `user_metadata` Privilege & Zero Self-Role Escalation:** Role is stored exclusively in `public.admin_profiles.role` (never in `auth.users.raw_user_meta_data`). RLS + trigger prevent any user from elevating their own role or modifying `admin_profiles` without active `super_admin` status.
- **Single Controlled Bootstrap Process:**
  1. Check whether the owner's email already exists in `auth.users`:
     - **If not present:** Invite/create the user via Supabase Dashboard (**Authentication → Users → Invite user**) so the owner sets their own password via time-limited email link (zero hardcoded passwords).
     - **If already present:** Verify the existing `auth.users.id` belongs strictly to the confirmed owner email, confirm email verification status, and ensure no unintended password overwrite occurs.
  2. Run a single, idempotent, owner-reviewed SQL upsert into `public.admin_profiles` (`ON CONFLICT (id) DO UPDATE` only if no other active `super_admin` exists, guarded by an explicit pre-check) setting `role = 'super_admin'`, `is_active = true`.
  3. Insert an immutable `audit_logs` entry (`action = 'bootstrap_super_admin'`, `actor_role = 'system'`, `entity_type = 'admin_profiles'`, `entity_id = <uuid>`).
  4. Owner signs in at `/admin/login`, verifies `/admin/users` access, and enrolls TOTP MFA (recommended).

---

### Finding 06 — Service Taxonomy Integrity `[RECOMMENDATION]`

Reconciled across `09_Existing_Architecture_Audit.md`, `09_Dynamic_Data_Requirements.md`, `09_Database_Schema_Proposal.md`, `09_Development_Roadmap.md`, and `09_Risk_Register.md`:

- **Verified Current Two-Layer Taxonomy (`[VERIFIED]`):**
  - **6 PDF Service Anchors (`src/content/home-fixtures.ts:62-122`):** `01` `custom-software-development`, `02` `web-application-development`, `03` `mobile-app-development`, `04` `ai-automation-solutions`, `05` `saas-digital-product-development`, `06` `api-integration-cloud-solutions`.
  - **6 Technical Service Detail Slugs (`src/content/fixtures.ts:48-259`):** `custom-software-development`, `web-mobile-applications`, `saas-products`, `ai-workflow-automation`, `cloud-architecture`, `api-integration`.
  - **Many-to-Many Relationships (`[VERIFIED]`):** `web-application-development` and `mobile-app-development` both map to `web-mobile-applications`; `api-integration-cloud-solutions` maps to both `api-integration` and `cloud-architecture`.
- **Preservation Architecture (`[RECOMMENDATION]`):**
  - Preserve `related_pdf_anchors text[]` (or dedicated mapping column) alongside `slug` on `public.services` — and/or keep the 6 PDF overview cards mapped cleanly to the 6 detail slugs so **zero** existing `/services#<anchor>` or `/services/[slug]` URLs break.
  - Lock published `slug` values against routine edits (requiring `super_admin`/`admin` confirmation + redirect plan).
  - **Mandatory Phase 13 Cutover Gate:** Before switching public `/services` and `/services/[slug]` from local fixtures to Supabase reads, pass (1) seed parity verification confirming all 6 PDF anchors, all 6 detail slugs, and all many-to-many links match `PDF_SERVICES` / `RAW_SERVICE_FIXTURES`, and (2) the full Playwright E2E regression (`tests/scaffold.spec.ts` Tests 1, 2, 5, and 6) verifying HTTP `200` on all 6 detail slugs, HTTP `404` on unknown/draft slugs, and `0px` horizontal overflow.
