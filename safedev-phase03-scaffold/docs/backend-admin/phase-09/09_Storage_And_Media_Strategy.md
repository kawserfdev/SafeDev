# SafeDev Technologies — Phase 09 Storage & Media Strategy

- **Date:** 8 December 2026 *(Reconciled for Findings F02 & F03)*
- **Phase:** 09 — Read-Only Audit + Documentation Only (Zero Buckets Created, Zero Files Uploaded)

---

## 1. Is Supabase Storage Needed? `[RECOMMENDATION]`

### Current Static Assets `[VERIFIED]`
Inspected in `public/images/`:
- `safedev-technologies-logo.png` (`2,311 B`) — brand mark used in `src/components/layout/Header.tsx:48-55` and `src/components/layout/Footer.tsx:13-20`.
- `safedev-hero-artwork.svg` (`3,520 B`) — Homepage hero SVG (`src/app/page.tsx:50-58`).
- `hero-architecture-still.svg` (`4,423 B`) — unused legacy asset (`P08-R10`).

### Architectural Verdict
- **Brand/Core UI Assets:** Keep logo, hero artwork, favicon, and static OG cover in `public/images/` (version-controlled, zero Storage latency, immutable CDN caching).
- **Dynamic Editorial Media (`insights` cover images, future `work_projects` visuals, optional `services` imagery):** **Yes — Supabase Storage is justified** once the Admin Panel supports authoring `insights` and `work_projects` in Phase 12. Do **not** store binary images in PostgreSQL `bytea` or allow unauthenticated public uploads (Contact form explicitly rejects file uploads in `src/app/api/inquiry/route.ts:135-141` `[VERIFIED]`).

---

## 2. Bucket Design & Classification `[RECOMMENDATION]`

> **`PROPOSED ONLY — NOT DEPLOYED`** — Zero Supabase Storage buckets exist or have been provisioned in Phase 09.

| Bucket Name | `public` Flag | Status | Purpose | Public / Anon Upload? |
| :--- | :---: | :---: | :--- | :---: |
| `public-media` | `public = true` | Proposed (Phase 12) | Exclusively intentionally public-approved raster assets for `insights`, `services`, and client-cleared `work_projects` | **No (Permanently Disabled)** |
| `private-media` | `public = false` | Future Proposed (Not Deployed) | Draft editorial previews, NDA client visuals, confidential or internal administrative files (only if required in a later phase) | **No (Permanently Disabled)** |

### 2.1 Public Media Controls (`public-media` — Reconciled Finding F02)
- **Strictly Public-Approved Assets Only:** `public-media` is exclusively for intentionally public-approved raster assets. Because objects in a public bucket are readable by anyone who knows or guesses the URL—even before a linked content record is published—exposure is immediate upon upload.
- **Zero Draft, Confidential, or Private Files:** Draft editorial visuals, NDA client screenshots, confidential materials, private assets, and internal administrative files must **never** be stored in `public-media`.
- **Anonymous / Public Uploads Permanently Disabled:** `anon` has zero `INSERT`, `UPDATE`, or `DELETE` privileges on `storage.objects`. Contact inquiry file uploads remain explicitly rejected (`src/app/api/inquiry/route.ts:135-141` `[VERIFIED]`).
- **Server-Side Identity & Authorization Required:** Every authenticated `super_admin`, `admin`, or `editor` upload must pass server-side identity verification (`supabase.auth.getUser()`, never `getSession()`) and role/active-account authorization (`requireAdminRole()` against `public.admin_profiles` with `is_active = true`) before issuing a signed upload URL or writing to Storage.
- **Separation of Publication Approval and Public URL Exposure:** Media publication approval and public URL exposure are separate security decisions. Uploading or attaching an asset to a draft record does not authorize public exposure. Until a dedicated private bucket is provisioned, admins must only upload assets that are already cleared for public release to `public-media`.

### 2.2 Future Private Media Strategy (`private-media` — Reconciled Finding F02)
- **Separate Future Bucket (`PROPOSED ONLY — NOT DEPLOYED`):** If SafeDev later requires storing draft previews, NDA-protected client visuals (e.g., uncleared `work_projects` media), or internal administrative files, provision a separate `private-media` bucket in a future phase. This bucket is **not** deployed in Phase 09 or v1 by default.
- **Explicit Private Configuration (`public = false`):** Configure `private-media` with `public = false` and zero `anon` `SELECT`, `INSERT`, `UPDATE`, or `DELETE` policies.
- **Mandatory Authorization on Every Access:** All read and write access to `private-media` must require verified authentication and server-side authorization (`requireAdminRole()` against active `public.admin_profiles` plus strict `storage.objects` RLS).
- **Short-Lived Signed URLs Only:** Private files must never be exposed via permanent public URLs; serve them exclusively through short-lived server-generated signed URLs (`createSignedUrl`) issued only after server-side authorization succeeds.
- **Controlled Promotion to Public:** When an asset in `private-media` receives explicit `admin` or `super_admin` publication approval (e.g., `work_projects.is_cleared_for_public = true`), promote a copy to `public-media` via an audited server action rather than making `private-media` public (and expand `public.media_assets.bucket_id` `CHECK` constraints in the corresponding future migration).

---

## 3. Upload Constraints, Naming & Security Controls `[RECOMMENDATION]`

- **Allowed MIME Types (Strict Allowlist):** `image/webp`, `image/png`, `image/jpeg`, `image/avif`.
  - **Explicitly Block SVG Uploads (`image/svg+xml`):** User-uploaded SVGs can contain embedded active script payloads (stored XSS) if served from a trusted origin. Keep brand SVGs static in Git only.
- **Maximum Upload Size:** `5 MB` (`5,242,880` bytes) hard ceiling enforced at both Storage bucket config and server upload validation; recommend `<= 1.5 MB` WebP/AVIF for editorial covers.
- **File Naming Convention (No Raw User Filenames):**
  - Pattern: `<entity_type>/<yyyy>/<mm>/<generated-uuid>.<ext>` (e.g., `insights/2026/12/<uuid>.webp`).
  - Prevents path traversal, filename collisions, and leakage of internal desktop filenames.
- **Image Optimization Strategy:**
  - Configure `images.remotePatterns` in `next.config.ts` (in Phase 12/13, strictly pinned to `https://gxofiooshytssdgvrwxw.supabase.co/storage/v1/object/public/public-media/**`) so Next.js Image optimization serves responsive, modern-format thumbnails with explicit `width`/`height` (preventing CLS).
- **Mandatory Accessibility Metadata:** Every upload requires a non-empty `alt_text` (`3–250` chars) persisted in `public.media_assets` before the asset can be linked to any service, insight, or project.

---

## 4. Upload Authorization & Proposed Storage RLS `[RECOMMENDATION]`

> **`PROPOSED ONLY — NOT EXECUTED`**

- **Upload Flow:** Admin/Editor uploads through a Next.js Server Action or server-signed upload URL (`createSignedUploadUrl`) after server-side identity verification (`supabase.auth.getUser()`), active role verification (`super_admin`, `admin`, `editor` via `public.admin_profiles`), MIME magic-byte check, and size check; on completion, the server inserts the corresponding `public.media_assets` row and logs an immutable `public.audit_logs` entry.
- **Proposed `storage.objects` RLS Policies (`public-media`):**
  - `SELECT`: Public read on `bucket_id = 'public-media'` (only intentionally public-approved assets permitted in this bucket).
  - `INSERT`: `authenticated` ONLY where `bucket_id = 'public-media' AND private.has_admin_role(ARRAY['super_admin', 'admin', 'editor'])`.
  - `UPDATE` / `DELETE`: `authenticated` ONLY where `bucket_id = 'public-media' AND private.has_admin_role(ARRAY['super_admin', 'admin'])`.
  - `anon`: Zero `INSERT`, `UPDATE`, or `DELETE` policies.
- **Proposed Future `storage.objects` RLS Policies (`private-media` — Not Deployed):**
  - `anon`: Zero `SELECT`, `INSERT`, `UPDATE`, or `DELETE` policies (`public = false`).
  - `SELECT`: `authenticated` ONLY where `bucket_id = 'private-media' AND private.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'viewer'])` (or narrower role scope per asset sensitivity), served via short-lived server-generated signed URLs after server-side authorization.
  - `INSERT` / `UPDATE` / `DELETE`: `authenticated` ONLY where `bucket_id = 'private-media' AND private.has_admin_role(ARRAY['super_admin', 'admin'])` (plus `editor` for `INSERT` if editorial draft previews are enabled).

---

## 5. Non-Atomic Storage Deletion & Orphaned File Cleanup `[RECOMMENDATION]`

### Non-Atomicity Architectural Rule (Reconciled Finding F03)
PostgreSQL metadata operations (`public.media_assets`) and Supabase Storage object operations (`storage.objects` / underlying object store) operate across **two separate systems and are strictly non-atomic**. They can never be executed as a single database transaction. Every deletion implementation must handle partial failures deterministically without losing auditability or leaving unrecoverable drift.

### Mandatory Six-Step Deletion & Reconciliation Workflow
1. **Soft-Archive Metadata First:** Soft-archive the `public.media_assets` record (`archived_at = now()`) and set `deletion_status = 'pending_storage_delete'`, immediately removing the asset from active admin pickers and public queries.
2. **Verify Database References:** Check all database references (`services.cover_media_id`, `insights.cover_media_id`, `work_projects.cover_media_id`) to ensure the object is no longer required. If any active record still references the asset, abort deletion, restore `deletion_status = 'active'` and `archived_at = NULL`, and display which record uses it.
3. **Perform Storage Object Deletion Separately:** Execute the Supabase Storage object removal (`supabase.storage.from('public-media').remove([object_path])`) as a separate server-side operation outside any PostgreSQL transaction.
4. **Record Explicit Deletion Outcome:** On Storage deletion success, update the `public.media_assets` record to `deletion_status = 'deleted'`. On Storage deletion failure, record `deletion_status = 'storage_delete_failed'`, preserve the metadata row so operators can inspect the failure, and log a structured non-PII server error.
5. **Write Audit Event & Support Authorized Retry:** Write an immutable `public.audit_logs` event recording the actor, role, asset ID, object path, and final outcome (`deleted` or `storage_delete_failed`), and expose an authorized, audited retry action in `/admin/media` (`super_admin` / `admin`) for any record in `storage_delete_failed`.
6. **Run Orphan-Object Reconciliation (`>= 24` Hours):** Run periodic or on-demand Super Admin orphan-object reconciliation ("Scan Orphans" in `/admin/media`) comparing `storage.objects` paths in `public-media` against `public.media_assets.object_path`, flagging objects aged 24 hours or more with no matching active metadata row for audited cleanup.
