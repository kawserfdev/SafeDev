# SafeDev Technologies — Phase 09 Admin Panel Product Specification

- **Date:** 8 December 2026
- **Phase:** 09 — Read-Only Audit + Documentation Only (Zero Admin Routes Implemented)

---

## 1. Layout & Route Group Architecture `[RECOMMENDATION]`

Because `src/app/layout.tsx:20-26` `[VERIFIED]` currently wraps all pages in the public `<SiteShell>`, Phase 11 should introduce two Next.js App Router route groups:
- **`src/app/(marketing)/layout.tsx`:** Wraps all existing public pages (`/`, `/services`, `/services/[slug]`, `/how-we-work`, `/about`, `/contact`, `/privacy`) in `<SiteShell>` with zero URL or visual changes.
- **`src/app/(admin)/layout.tsx`:** Dedicated, uncluttered Admin Workspace layout (collapsible left sidebar + top bar with current admin name/role badge + logout button), enforcing `robots: { index: false, follow: false }` and `Cache-Control: no-store`.
- **`src/app/(admin)/admin/login/page.tsx`:** Uses a minimal centered auth layout (no admin sidebar).

### Proposed Admin Route Structure (Proposed Only — Not Implemented)

| Proposed Route | Section | Allowed Roles |
| :--- | :--- | :--- |
| `/admin/login` | Admin Sign-In & Password Reset Request | Unauthenticated (redirects to `/admin` if signed in) |
| `/admin` | Dashboard (Real DB Metrics Only) | `super_admin`, `admin`, `editor`, `viewer` |
| `/admin/inquiries` | Contact Inquiries Queue | `super_admin`, `admin` |
| `/admin/inquiries/[id]` | Inquiry Detail, Triage & Internal Notes | `super_admin`, `admin` |
| `/admin/services` | Services Management (`01`–`06` + details) | `super_admin`, `admin`, `editor`, `viewer` (RO) |
| `/admin/services/[id]` | Service Editor (Overview, Deliverables, FAQs, SEO) | `super_admin`, `admin`, `editor` |
| `/admin/insights` | Insights / Articles List (public route stays `404`) | `super_admin`, `admin`, `editor`, `viewer` (RO) |
| `/admin/insights/new`, `[id]` | Article Markdown Editor | `super_admin`, `admin`, `editor` |
| `/admin/work` | Work / Portfolio Draft Prep (public route stays `404`) | `super_admin`, `admin`, `editor`, `viewer` (RO) |
| `/admin/media` | Media Library (Storage-backed images) | `super_admin`, `admin`, `editor`, `viewer` (RO) |
| `/admin/settings` | Site Settings (Bounded Operational Keys) | `super_admin`, `admin` |
| `/admin/users` | Admin Users & Role Assignments | `super_admin` (full), `admin` (read-only) |
| `/admin/audit-logs` | Immutable Audit Trail | `super_admin`, `admin` |

> **Roles & Permissions Screen Decision:** Rather than a standalone mutable Roles & Permissions builder (unnecessary for 4 fixed roles), include a read-only **Role Permissions Reference** tab inside `/admin/users` so Super Admins can audit what each role grants without adding dynamic RBAC complexity.

---

## 2. Section-by-Section Functional Blueprint

### 2.1 Dashboard (`/admin`)
- **Purpose:** Instant operational snapshot using **100% real PostgreSQL counts** — zero fabricated charts, zero synthetic traffic numbers.
- **Metrics Displayed (Role-Scoped):**
  - For `super_admin` / `admin`: Count of `new` inquiries, count of `in_review` inquiries, count of `failed` email notifications (highlighted alert if `> 0`), total published vs. draft services, draft insights, and last 5 recent inquiries (table).
  - For `editor` / `viewer`: Published/draft counts for `services`, `insights`, and `work_projects` (zero inquiry PII).
- **Empty / Loading / Error States:** Skeleton cards during RSC streaming; clean `"No inquiries received yet"` state; actionable retry banner on DB read error.

### 2.2 Inquiries (`/admin/inquiries`, `/admin/inquiries/[id]`)
- **Purpose:** Triage, assign, annotate, respond to, archive, or delete Contact leads.
- **Table Columns:** Created Date, Sender Name & Company, Email, Service Context, Status Badge, Priority, Notification Status (`sent`/`failed`/`pending`), Assigned Admin.
- **Search & Filtering:** Search by name/email/company; filter by `status`, `priority`, `service_slug`, `notification_status`, and date range.
- **Pagination:** Server-side cursor or offset pagination (`25` rows/page).
- **Detail Screen Actions:** Update status (`new` -> `in_review` -> `responded` -> `qualified` -> `resolved` / `spam` / `archived`), assign admin, edit `internal_notes`, retry failed notification (future live email phase), and **Hard Delete (DSAR/Retention)** with typed confirmation modal (`DELETE`) + mandatory audit log entry.
- **Responsive Behavior:** Data table switches to stacked summary cards below `768px` with `>= 44px` touch targets.

### 2.3 Services (`/admin/services`, `/admin/services/[id]`)
- **Purpose:** Manage SafeDev's 6 core services and `/services/[slug]` technical detail pages while preserving the two-layer taxonomy (6 PDF anchors + 6 detail slugs + many-to-many links; see Finding 06).
- **Table Columns:** Order (`01`–`06`), Title, Slug, Status (`draft`/`published`/`archived`), Featured Flag, Last Updated.
- **Actions (Reconciled — Finding 01):**
  - `super_admin` / `admin`: Create, edit, publish/unpublish, reorder `display_order`, soft-archive (`status = 'archived'`), and edit published slug (with explicit confirmation modal + redirect plan). Hard-delete is disabled by default (unused test-draft cleanup restricted to `super_admin` via audited Server Action).
  - `editor`: Create drafts (`status = 'draft'`), edit content, and publish/unpublish (cannot archive, cannot delete, cannot change a published slug).
  - `viewer`: Read-only across all states.
- **Confirmation Requirements:** Publishing warns that changes go live on `/services` (and triggers `revalidatePath("/services")` + `revalidatePath("/services/[slug]")`); changing a published slug requires an explicit confirmation modal warning about broken links and redirects.

### 2.4 Insights (`/admin/insights`)
- **Purpose:** Draft and organize technical articles in Markdown while displaying a persistent banner: *"Public `/insights` route is currently inactive (`404`). Publishing here updates the database only until the owner authorizes public route activation."*
- **Table Columns:** Title, Slug, Author, Status, Tags, Published Date.
- **Search/Filter/Pagination:** Search by title; filter by `status` and `author`; `20`/page.
- **Validation:** Required title, slug, excerpt, Markdown body; live safe Markdown preview (zero raw HTML execution).

### 2.5 Work / Portfolio (`/admin/work`)
- **Purpose:** Private draft preparation for client-cleared case studies. Displays a persistent banner: *"Public `/work` route is inactive (`404`). Do not enter fabricated clients, reviews, or metrics."*
- **Table Columns:** Title, Client (or "Confidential"), Clearance Status (`Cleared` / `Pending Clearance`), Publication Status, Order.
- **Guardrail:** The `Publish` action is disabled until an `admin`/`super_admin` checks `is_cleared_for_public` (enforced in both UI and PostgreSQL `CHECK` constraint). Uncleared/NDA visuals must never be uploaded to `public-media`.

### 2.6 Media Library (`/admin/media`)
- **Purpose:** Centralized raster image upload and `alt_text` governance for public-approved `insights`, `services`, and cleared `work_projects` media. Displays a warning banner: *"`public-media` is publicly readable — never upload draft, confidential, or NDA files here."*
- **Table/Grid Columns:** Thumbnail, Filename/Path, Dimensions & Size, Mandatory Alt Text, Usage Count (referenced by N records), Deletion Status (`active` / `pending_storage_delete` / `storage_delete_failed`), Uploaded By, Date.
- **Actions (Reconciled — Findings 02 & 03):** Upload public-approved raster images (`WebP`/`PNG`/`JPEG`/`AVIF`, `<= 5 MB`, SVG blocked), edit `alt_text`/`caption`, archive/delete via the non-atomic 6-step workflow (soft-archive metadata -> verify zero DB references -> delete Storage object separately -> record outcome -> retry button for `storage_delete_failed` -> Super Admin "Scan Orphans" reconciliation tool).

### 2.7 Site Settings (`/admin/settings`)
- **Purpose:** Edit bounded operational settings (`planned_website_domain`, `headquarters_line`, `linkedin_url`, `official_contact_email_display`, `inquiry_intake_mode`, `inquiry_retention_days`).
- **Confirmation:** Changing `inquiry_intake_mode` (e.g., to `disabled`) requires explicit confirmation modal and writes an `audit_logs` record.

### 2.8 Admin Users (`/admin/users`)
- **Purpose:** Invite admins, assign roles (`super_admin`, `admin`, `editor`, `viewer`), suspend/reactivate accounts, and view read-only Role Permissions Reference.
- **Table Columns:** Name, Email, Role, Status (`Active`/`Suspended`), Last Login, Created At.
- **Confirmation:** Role changes and suspensions require confirmation modals; self-suspension and demoting the last active `super_admin` are blocked.

### 2.9 Audit Logs (`/admin/audit-logs`)
- **Purpose:** Read-only security and compliance inspection of administrative actions.
- **Table Columns:** Timestamp, Actor & Role, Action, Entity (`type:id`), Summary, Expandable Redacted Metadata JSON.
- **Search/Filter/Pagination:** Filter by `actor`, `action`, `entity_type`, and date range; `50`/page; zero edit or delete controls.
