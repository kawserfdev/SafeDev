# SafeDev Technologies — Phase 10A RLS & Authorization Implementation Plan

- **Date:** 10 December 2026
- **Phase:** 10A — Backend Foundation: Read-Only Preflight & Implementation Plan
- **Authoritative References:** `docs/backend-admin/phase-09/09_RLS_And_Authorization_Matrix.md`, `09_Final_Documentation_Reconciliation.md`, `09_Security_And_Privacy_Blueprint.md`, `09_Storage_And_Media_Strategy.md`
- **Execution Status:** **`PROPOSED ONLY — NOT EXECUTED`**

---

## 1. Core Security Invariants (Non-Negotiable)

1. **RLS Enabled Everywhere:** All 8 `public.*` tables must have `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;` plus explicit least-privilege `REVOKE ALL` / minimal `GRANT` statements.
2. **Authoritative Role Source:** Roles live exclusively in `public.admin_profiles` (`role`, `is_active`). **Never** read or trust `auth.users.raw_user_meta_data` (`user_metadata`) as an authorization source. **Never** rely on `TO authenticated` alone.
3. **Zero Self-Role Escalation:** Non-`super_admin` users cannot modify `role` or `is_active` on `admin_profiles` (enforced by RLS `USING` + `WITH CHECK` and a `BEFORE UPDATE` trigger).
4. **Public Signup Permanently Disabled:** `Enable Sign Ups = OFF` in Supabase Auth. Initial Super Admin (`safedevtech@gmail.com`) is provisioned via controlled, invite-only, idempotent, audited bootstrap (zero hardcoded passwords).
5. **Views Policy:** Any future database view must use `WITH (security_invoker = true)` and revoke `anon` grants.
6. **`SUPABASE_SECRET_KEY` Bypasses RLS:** Because `SUPABASE_SECRET_KEY` (`sb_secret_...`) completely bypasses PostgreSQL RLS, it must **never** be treated as a substitute for authorization. Every privileged server-side operation must pass the mandatory 5-point server authorization checklist (Section 4).

---

## 2. Table-by-Table RLS & Authorization Matrix

*(Reconciled with owner-approved decisions: `viewer` inquiry PII restricted; editors cannot archive, hard-delete, or change published slugs; hard-delete denied by default.)*

| Table | `anon` (Public) | `viewer` (Active Auth) | `editor` (Active Auth) | `admin` (Active Auth) | `super_admin` (Active Auth) | Server-Side Authorization & Guardrails |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`public.admin_profiles`** | **Deny all** (`REVOKE ALL`) | `SELECT` own row only | `SELECT` own row only | `SELECT` all rows (read-only list) | `SELECT`, `UPDATE` all rows (cannot demote/suspend last active `super_admin`) | Invite/create & ban/suspend run via `SUPABASE_SECRET_KEY` strictly after `requireAdminRole(['super_admin'])` + self-suspension/last-super-admin checks + `audit_logs`. |
| **`public.services`** | `SELECT` `status = 'published'` only | `SELECT` all statuses (read-only) | `SELECT` all; `INSERT` `status = 'draft'` only; `UPDATE` content & `draft <-> published` (**no** `archived`, **no** published slug change, **no** `DELETE`) | `SELECT`, `INSERT`, `UPDATE` (incl. `archived` & published slug change with confirmation + redirect plan); **no** `DELETE` | Full lifecycle (`SELECT`, `INSERT`, `UPDATE`, `archived`); hard-delete denied by default (unused test-draft cleanup only via audited `super_admin` Server Action) | Trigger enforces published slug immutability for `editor`; Server Actions log `audit_logs` and trigger `revalidatePath`. |
| **`public.insights`** | `SELECT` `status = 'published'` only *(app `/insights` route stays `404`)* | `SELECT` all statuses (read-only) | `SELECT` all; `INSERT` `draft`; `UPDATE` content & `draft <-> published` (**no** `archived`, **no** published slug change, **no** `DELETE`) | `SELECT`, `INSERT`, `UPDATE` (incl. `archived` & slug change with redirect plan); **no** `DELETE` | Full lifecycle; hard-delete denied by default (audited unused test-draft cleanup only) | Same trigger & Server Action guards as `services`. |
| **`public.work_projects`** | `SELECT` `status = 'published' AND is_cleared_for_public = true` *(app `/work` route stays `404`)* | `SELECT` all statuses (read-only) | `SELECT` all; `INSERT`/`UPDATE` `status = 'draft' AND is_cleared_for_public = false` only | `SELECT`, `INSERT`, `UPDATE` (incl. `is_cleared_for_public`, publish, `archived`); **no** `DELETE` | Full lifecycle; hard-delete denied by default | DB `CHECK` constraint enforces `status <> 'published' OR is_cleared_for_public = true`. |
| **`public.project_inquiries`** | **Deny all** (`REVOKE ALL`; zero `anon` policies) | **Deny all** *(Owner-approved: inquiry PII & message body strictly restricted)* | **Deny all** | `SELECT`, `UPDATE` (triage status, notes, assign, archive), audited `DELETE` (retention/DSAR) | `SELECT`, `UPDATE`, audited `DELETE` (retention/DSAR) | Public `POST /api/inquiry` inserts via `SUPABASE_SECRET_KEY` **only** after same-origin, size cap, rate-limit, bot check, and `validateInquiryPayload()`. Never returns raw PII or SQL errors. |
| **`public.site_settings`** | `SELECT` `is_public = true` only | `SELECT` `is_public = true` only | `SELECT` `is_public = true` only | `SELECT` all; `UPDATE` non-security settings | `SELECT`, `UPDATE` all settings | Server Actions enforce allowlisted setting keys and log `audit_logs`. |
| **`public.media_assets`** | `SELECT` `bucket_id = 'public-media' AND deletion_status = 'active' AND archived_at IS NULL` | `SELECT` active metadata (read-only) | `SELECT` all; `INSERT` (`public-media` public-approved assets only); `UPDATE` `alt_text`/`caption` (**no** archive/delete) | `SELECT`, `INSERT`, `UPDATE`, soft-archive & 6-step non-atomic Storage delete/retry | Full lifecycle + orphan reconciliation scan | Uploads require `getUser()` + `requireAdminRole(['super_admin','admin','editor'])`, MIME magic-byte check (block SVG), `<= 5 MB` cap. |
| **`public.audit_logs`** | **Deny all** (`REVOKE ALL`) | **Deny all** | **Deny all** | `SELECT` only (`UPDATE`/`DELETE` revoked) | `SELECT` only (`UPDATE`/`DELETE` revoked) | Inserts performed strictly server-side via `SUPABASE_SECRET_KEY` with PII-redacted `metadata_redacted`. |

---

## 3. Storage (`storage.objects`) Authorization Plan

- **`public-media` (`public = true`):** Exclusively intentionally public-approved raster assets (`image/webp`, `image/png`, `image/jpeg`, `image/avif`). `anon` has **zero** `INSERT`, `UPDATE`, or `DELETE` policies. Authenticated `super_admin`/`admin`/`editor` uploads require server-side identity + `requireAdminRole()` check before signing or writing. `UPDATE`/`DELETE` restricted to `super_admin`/`admin`.
- **Future `private-media` (`public = false` — Not Deployed):** Zero `anon` policies (`SELECT`, `INSERT`, `UPDATE`, `DELETE`). All access requires server-side authentication + `requireAdminRole()` + short-lived signed URLs (`createSignedUrl`).

---

## 4. Mandatory 5-Point Server Authorization Checklist for `SUPABASE_SECRET_KEY`

Whenever `src/lib/supabase/admin.ts` (`import "server-only"`) is invoked, the caller **must** independently verify:

1. **Identity Verification:** Call `await supabase.auth.getUser()` on the RLS-scoped server client (never `getSession()`). *(For public `POST /api/inquiry`, enforce same-origin, body cap, Cloudflare rate limit, and bot verification.)*
2. **Authoritative Role & Active Status:** Query `public.admin_profiles` for `id = user.id AND is_active = true` and verify the exact allowed role(s).
3. **Domain Invariants:** Enforce operation-specific guards in server code (e.g., no self-suspension, no demoting last `super_admin`, no editing published slug by `editor`, no uploading non-public files to `public-media`).
4. **Strict Validation & Column Allowlists:** Validate payloads with typed schemas (`zod` / `validation.ts`) and construct explicit column maps—never spread raw request bodies into secret-key queries.
5. **Immutable Audit Trail:** Write an append-only, PII-redacted record to `public.audit_logs`.

---

## 5. `private` Schema Helper Design

- `private.current_admin_role()` and `private.has_admin_role(allowed_roles text[])` are defined as `LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''` inside the non-exposed `private` schema (`REVOKE ALL ON SCHEMA private FROM PUBLIC`, with minimal `EXECUTE` grant to `authenticated` only).
- Wrapping `auth.uid()` as `(SELECT auth.uid())` inside helpers and policies enables PostgreSQL initPlan caching per query, avoiding per-row auth evaluation overhead.
