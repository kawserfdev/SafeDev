# SafeDev Technologies — Phase 10A Migration & Release Strategy

- **Date:** 10 December 2026
- **Phase:** 10A — Backend Foundation: Read-Only Preflight & Implementation Plan
- **Execution Status:** **`PROPOSED ONLY — ZERO MIGRATION FILES CREATED OR EXECUTED`**
- **Public Launch Status:** `NO-GO / NOT LIVE` · **Gate C:** `OPEN / NOT APPROVED` · **Phase 10B:** `NOT STARTED`

---

## 1. Migration Naming, Directory & Ordering Plan

When Phase 10B is authorized, all database changes will be stored as immutable, version-controlled SQL files under `supabase/migrations/` using standard UTC timestamp prefixes (`YYYYMMDDHHMMSS_<descriptive_slug>.sql`). Never apply ad-hoc Dashboard DDL changes outside versioned migrations.

### Ordered Phase 10B–12 Migration Sequence

| Order | Planned Migration Slug | Contents & Dependencies |
| :---: | :--- | :--- |
| **01** | `..._01_private_schema_and_helpers.sql` | Create non-exposed `private` schema (`REVOKE ALL FROM PUBLIC`), `private.set_updated_at()` trigger function, and base schema extensions (`pgcrypto` if needed for `gen_random_uuid()`). |
| **02** | `..._02_core_tables_and_constraints.sql` | Create the 8 `public.*` tables in FK dependency order: `admin_profiles` -> `media_assets` -> `services`, `insights`, `work_projects`, `project_inquiries`, `site_settings`, `audit_logs`, with all `CHECK`, `UNIQUE`, and `FOREIGN KEY` constraints. |
| **03** | `..._03_indexes_and_lifecycle_triggers.sql` | Create partial/composite performance indexes, `set_updated_at` triggers, `last_super_admin` protection trigger, and published-slug immutability trigger (`editor` blocked from changing published slugs). |
| **04** | `..._04_rls_helpers_and_table_policies.sql` | Create `private.current_admin_role()` and `private.has_admin_role(text[])` (`SECURITY DEFINER SET search_path = ''`), enable RLS on all 8 tables, `REVOKE` wide grants, and create least-privilege `SELECT`/`INSERT`/`UPDATE`/`DELETE` policies (`USING` + `WITH CHECK`). |
| **05** | `..._05_storage_public_media_bucket_and_rls.sql` | *(Phase 10B/12 as authorized)* Configure `public-media` bucket (`public = true`, `5 MB` limit, raster MIME allowlist blocking SVG) and `storage.objects` RLS policies (zero `anon` write policies). Do **not** deploy `private-media` until separately required. |
| **06** | `..._06_seed_verified_services_and_settings.sql` *(or separate `supabase/seed.sql`)* | Idempotent `ON CONFLICT (slug) DO NOTHING` seed of the 6 verified services from `src/content/fixtures.ts` + `src/content/home-fixtures.ts` and initial public `site_settings`. Zero fabricated `work_projects` or test PII. |

---

## 2. Schema Versioning & Repeatability Rules

- **Forward-Only Immutable History:** Once a migration has been promoted to Development/Staging or Production, never edit it in place; author a new forward migration for any adjustment.
- **Idempotency & Clean Re-Application:** Every migration must pass a clean apply from empty schema (`db reset` on local/Dev) with zero warnings, zero dangling grants, and deterministic `supabase gen types typescript` output matching `src/lib/supabase/database.types.ts`.
- **Parity Verification After Seeding:** Confirm all 6 PDF service anchors (`01`–`06`), all 6 `/services/[slug]` detail slugs, and all many-to-many links (`web-mobile-applications`, `api-integration`, `cloud-architecture`) match `src/content/home-fixtures.ts` and `src/content/fixtures.ts` exactly.

---

## 3. Pre-Promotion Validation & RLS Gate (Dev/Staging -> Production)

No migration may be promoted from Development/Staging to Production (`gxofiooshytssdgvrwxw`) until **all** gates pass on Development/Staging:

1. **Schema & Constraint Gate:** All `CHECK`, `UNIQUE` (`idempotency_key`, `slug`, `object_path`, `email`), and `FK` constraints verified via automated SQL/integration tests.
2. **Automated RLS Isolation Gate:** Verified pass for every role (`anon`, `viewer`, `editor`, `admin`, `super_admin`, plus suspended `is_active = false` user) across all 8 tables and `storage.objects`, including zero `anon` access to `project_inquiries`, `admin_profiles`, `audit_logs`, and zero `viewer` access to `project_inquiries` PII.
3. **Bootstrap Rehearsal Gate:** Controlled invite-only Super Admin bootstrap (`safedevtech@gmail.com`) rehearsed on Dev/Staging with `Enable Sign Ups = OFF`, confirming idempotency, zero hardcoded passwords, zero `user_metadata` reliance, and immutable `audit_logs` recording.
4. **Application & E2E Regression Gate:** `npm run typecheck`, `npm run lint`, `npm run build`, `tests/inquiry-processor.test.ts` (`7/7`), and full Playwright E2E (`9/9`+) pass cleanly.
5. **Owner Release Gate:** Explicit owner authorization recorded in `08A_Owner_Decision_Register.md` before linking or pushing to `gxofiooshytssdgvrwxw`.

---

## 4. Backup, Rollback & Recovery Strategy (`OD-07` Aligned)

- **Application Rollback vs. Database Rollback Are Separate:** Reverting a Next.js deployment does **not** revert PostgreSQL schema or data. Because `src/content/repository.ts` and `src/lib/inquiry/processor.ts` support `local-preview` / `disabled` modes, emergency intake shutdown (`SAFEDEV_INQUIRY_MODE=disabled`) can be triggered independently of database state.
- **Pre-Promotion Backup Requirement:** Before any future Production (`gxofiooshytssdgvrwxw`) migration push, capture a verified database backup snapshot (or verify Supabase Point-in-Time Recovery eligibility based on the active plan tier).
- **Expand-and-Contract Pattern for Future Schema Changes:** For any post-launch migration, avoid destructive `DROP COLUMN`/`DROP TABLE` in the same release as application code; deploy additive changes first, verify, then drop obsolete columns in a subsequent release.
- **Pending Owner Decisions (`OD-07`):** Formal backup verification cadence, RPO/RTO objectives, and named database recovery ownership remain `PENDING_OWNER_DECISION` under `OD-07`. No zero-data-loss guarantee is claimed.
