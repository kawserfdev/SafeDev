# SafeDev Technologies — Phase 10A Database Schema Reconciliation

- **Date:** 10 December 2026
- **Phase:** 10A — Backend Foundation: Read-Only Preflight & Implementation Plan
- **Authoritative References:** `docs/backend-admin/phase-09/09_Database_Schema_Proposal.md`, `09_Final_Documentation_Reconciliation.md`, `09_Storage_And_Media_Strategy.md`, `docs/privacy-legal/phase-09b/09B_Privacy_Data_Flow_Audit.md`
- **Database State:** **`PROPOSED ONLY — NOT EXECUTED`** (Zero SQL files exist in repository; hosted Supabase `gxofiooshytssdgvrwxw` not inspected or mutated)

---

## 1. Reconciliation Summary

The Phase 09 8-table PostgreSQL schema proposal (`public.admin_profiles`, `public.media_assets`, `public.services`, `public.insights`, `public.work_projects`, `public.project_inquiries`, `public.site_settings`, `public.audit_logs`, plus non-exposed `private` schema helpers) aligns cleanly with the repository's existing TypeScript models (`src/content/types.ts`, `src/lib/inquiry/contract.ts`) and Phase 09B privacy requirements. None of these tables exist yet in local migrations, and no hosted database state is assumed.

---

## 2. Table-by-Table Reconciliation Matrix

| Table | Primary Key | Foreign Keys | Unique Constraints | Key Indexes | Audit / Lifecycle / Soft-Archive | Repository / Phase 09B Alignment |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`public.admin_profiles`** | `id uuid` (`REFERENCES auth.users(id) ON DELETE CASCADE`) | `invited_by -> admin_profiles(id) ON DELETE SET NULL` | `email UNIQUE` | `idx_admin_profiles_role_active (role, is_active)` | `is_active`, `suspended_at`, `last_login_at`, `created_at`, `updated_at`. Never hard-delete while referenced; suspend via `is_active = false`. | Matches owner-selected initial Super Admin `safedevtech@gmail.com` and 4 fixed roles (`super_admin`, `admin`, `editor`, `viewer`). |
| **`public.media_assets`** | `id uuid` | `uploaded_by -> admin_profiles(id) ON DELETE RESTRICT` | `object_path UNIQUE` | *(Add partial index on `deletion_status` for failed-delete/orphan scans)* | `deletion_status` (`active`, `pending_storage_delete`, `storage_delete_failed`, `deleted`), `archived_at`, `created_at`. | Reconciled with F02/F03: `bucket_id IN ('public-media')` in v1; future `private-media` (`public = false`) expands `CHECK` in a later migration; non-atomic 6-step deletion tracked via `deletion_status`. |
| **`public.services`** | `id uuid` | `cover_media_id -> media_assets(id) ON DELETE SET NULL`; `updated_by -> admin_profiles(id) ON DELETE SET NULL` | `slug UNIQUE` | `idx_services_public_order (display_order) WHERE status = 'published'` | `status` (`draft`, `published`, `archived`), `published_at`, `updated_by`, `created_at`, `updated_at`. Soft-archive only; hard-delete denied by default. | Reconciled with `src/content/types.ts` (`ServiceRecord`) & Finding 06: `related_pdf_anchors text[]` preserves all 6 PDF anchors and many-to-many mapping to the 6 `/services/[slug]` detail slugs. |
| **`public.insights`** | `id uuid` | `cover_media_id -> media_assets(id) ON DELETE SET NULL`; `author_id -> admin_profiles(id) ON DELETE RESTRICT` | `slug UNIQUE` | `idx_insights_published_at (published_at DESC) WHERE status = 'published'` | `status` (`draft`, `published`, `archived`), `published_at`, `created_at`, `updated_at`. | Authoring-only until owner activates public `/insights` (stays `404`). |
| **`public.work_projects`** | `id uuid` | `cover_media_id -> media_assets(id) ON DELETE SET NULL`; `updated_by -> admin_profiles(id) ON DELETE SET NULL` | `slug UNIQUE` | *(Add partial index `(display_order) WHERE status = 'published' AND is_cleared_for_public = true`)* | `is_cleared_for_public` (`CHECK (status <> 'published' OR is_cleared_for_public = true)`), `status`, `published_at`, `updated_by`, `created_at`, `updated_at`. | Data prep only; zero fabricated rows; public `/work` stays `404`. |
| **`public.project_inquiries`** | `id uuid` | `assigned_to -> admin_profiles(id) ON DELETE SET NULL` | `idempotency_key UNIQUE` | `idx_inquiries_status_created (status, created_at DESC)`; `idx_inquiries_notification_pending`; `idx_inquiries_retention` | `status` (`new`, `in_review`, `responded`, `qualified`, `resolved`, `spam`, `archived`), `notification_status`, `notification_attempts`, `notified_at`, `ip_hash`, `retention_expires_at` (`NULL` until OD-05 retention schedule is approved), `archived_at`, `created_at`, `updated_at`. | Matches `src/lib/inquiry/contract.ts` field limits (`name` 2–120, `email` <= 254, `company` <= 120, `problem` 15–4000, `idempotency_key` 16–128, `payload_hash` SHA-256 hex). |
| **`public.site_settings`** | `key text` | `updated_by -> admin_profiles(id) ON DELETE SET NULL` | `key PK` | Primary key index | `is_public`, `updated_by`, `updated_at`. | Splits public-readable operational settings from internal-only settings. |
| **`public.audit_logs`** | `id bigint GENERATED ALWAYS AS IDENTITY` | `actor_id -> admin_profiles(id) ON DELETE SET NULL` | `id PK` | `idx_audit_logs_created (created_at DESC)`; `idx_audit_logs_entity (entity_type, entity_id, created_at DESC)` | Append-only immutable log (`metadata_redacted jsonb`, `request_id`, `created_at`). `UPDATE` and `DELETE` revoked. | Matches Phase 09B PII-redaction rule: zero raw inquiry PII or secrets stored in `metadata_redacted`. |

---

## 3. Specific Schema Refinements Identified During Phase 10A Preflight `[RECOMMENDATION]`

Before writing Phase 10B SQL migrations, incorporate these four concrete refinements into the Phase 09 blueprint:

1. **Published Slug Immutability Trigger (`services`, `insights`, `work_projects`):** Add a PostgreSQL `BEFORE UPDATE` trigger verifying that if `OLD.status = 'published'` and `NEW.slug IS DISTINCT FROM OLD.slug`, the caller must hold `private.has_admin_role(ARRAY['super_admin', 'admin'])` (blocking `editor` slug changes at the database layer in addition to Server Actions). Any approved published slug change must be paired with an explicit redirect plan (`301`/`308`) in application routing or a future `slug_redirects` table before cutover.
2. **Last-Super-Admin Protection Trigger (`admin_profiles`):** Add a `BEFORE UPDATE OR DELETE` trigger on `public.admin_profiles` that raises an exception if the operation would leave `0` rows where `role = 'super_admin' AND is_active = true`.
3. **Additional Operational Indexes:** Add `idx_media_assets_deletion_status (deletion_status, archived_at) WHERE deletion_status <> 'active'` (supports failed-delete retry and 24-hour orphan scans) and `idx_work_projects_public_order (display_order) WHERE status = 'published' AND is_cleared_for_public = true`.
4. **Retention Column Default (`project_inquiries.retention_expires_at`):** Keep `retention_expires_at` nullable (`DEFAULT NULL`) with **no** invented default interval. Populate only after the owner and legal counsel formally approve a retention and deletion schedule under `OD-05`.

---

## 4. Schema Readiness Assessment

- **Ready for Phase 10B Migration Authoring (on Separate Dev/Staging Project):** Yes — all 8 tables, constraints, triggers, and taxonomy mappings are fully reconciled with zero contradictions against Phase 09 or Phase 09B.
- **Not Authorized Yet:** Creating SQL files, running migrations, or touching hosted Supabase `gxofiooshytssdgvrwxw`.
