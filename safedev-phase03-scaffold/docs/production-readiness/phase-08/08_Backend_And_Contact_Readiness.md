# SafeDev Technologies — Phase 08 Backend & Contact Readiness (`P08-03`, `P08-04`)

- **Date:** 6 December 2026 · **Mode:** Read-Only Audit (Zero Supabase/Email Access or Edits)
- **Parent Report:** [08_Production_Readiness_Assessment.md](./08_Production_Readiness_Assessment.md)

---

## 1. P08-03 — Backend & Supabase Readiness

- **Status:** **`BLOCKED BY AUTHORIZATION`** (`safedev-dev` remains `PENDING`; the previously supplied Supabase account must **NOT** be used; owner will designate a dedicated alternate Supabase account).
- **Which Features Actually Require a Backend for Launch?**
  - **Required for Launch (Core Conversion):** Private, durable storage of Contact inquiries (`project_inquiries`) and decoupled notification delivery tracking so zero leads are lost if an email provider experiences a transient outage.
  - **Not Required for Launch (Keep Static/Typed):** Marketing copy, Homepage, `/services`, `/services/[slug]`, `/how-we-work`, `/about`, and `/privacy` are served cleanly from typed local fixtures with zero DB latency or outage risk. Dynamic CMS tables are an **optional future capability**, not a launch dependency.
- **Conceptual Data Model (No SQL Executed / No Migrations Created):**
  - `project_inquiries`: `id` (UUID PK), `idempotency_key` (unique constraint, DB-enforced), `payload_hash` (for `409 Conflict` detection on key reuse), `name`, `email`, `company` (nullable), `problem`, `service_context`, `source_origin`, `notification_status` (`pending` | `sent` | `failed`), `notification_attempts`, `created_at`, `notified_at`.
- **Auth, RLS & Public vs. Private Data Boundaries:**
  - **Visitor Auth:** Not required for public marketing pages or inquiry submission.
  - **Strict Row Level Security (RLS):** Enable RLS on `project_inquiries` with **zero `anon` or public `SELECT`/`INSERT`/`UPDATE`/`DELETE` policies**. All writes execute strictly server-side inside `POST /api/inquiry` using a server-only privileged credential stored exclusively in the host's secret manager (never prefixed with `NEXT_PUBLIC_`, never exposed to browser bundles or chat).
- **Environment Separation, Backups & Migration Governance:**
  - Separate non-production (`safedev-dev`) and production Supabase projects; enable automated daily backups + point-in-time recovery (PITR) on production; track all future schema changes in versioned, reviewable forward/rollback SQL migrations only after explicit owner authorization for the named alternate account.

---

## 2. P08-04 — Contact Inquiry & Email Delivery Readiness

### Verified Current Contact Flow (`VERIFIED` in `ContactFormShell.tsx`, `route.ts`, `processor.ts`)
- **Fields:** `Name` (required, max `120`), `Email` (required, max `254`), `Company (optional)` (max `120`), `What is technology holding back in your business?` (required, `15–4000` chars), plus optional validated `serviceContext` (`?service=<slug>` normalized to `"general-inquiry"` for invalid/draft slugs).
- **Server-Side Validation & Trust Boundaries (`VERIFIED`):** `POST /api/inquiry` enforces same-origin (`sec-fetch-site`/`origin`/`referer` -> `403`), Content-Type (`415`), `16 KB` max body (`413`), file-upload rejection (`400`), client mode/recipient override rejection (`400`), `Cache-Control: no-store`, opaque per-attempt `idempotencyKey` (`409` on changed payload), and zero-PII `303` redirect for no-JS submissions.
- **Current Storage & Delivery:** Strictly **`local-preview`** (zero DB writes, zero outbound emails; reserved live confirmation copy in `CONTACT_PDF_COPY.form.reservedConfirmedDeliveryCopy` is verified unexposed).
- **Current Gaps (`NOT VERIFIED` / `BLOCKED BY AUTHORIZATION`):** No server/edge rate limiting, no bot/spam protection (honeypot or Turnstile), no durable DB adapter, no email provider, and no owner-confirmed recipient inbox.

### Proposed Production Inquiry Workflow
1. Visitor submits form -> `POST /api/inquiry` enforces origin, Content-Type, size, and **rate-limit / anti-spam check**.
2. Server validates & normalizes fields (preserving existing `validation.ts` rules).
3. Server writes privately to `project_inquiries` with DB-enforced unique `idempotency_key` (safe retry on transient `503`).
4. Decoupled notification step sends email to the owner-approved recipient via an authorized transactional provider (**Resend** fits cleanly with Next.js Node.js routes via HTTPS API, SPF/DKIM/DMARC domain authentication, and zero SMTP port overhead; alternative SMTP/Postmark also viable).
5. Delivery state (`sent`/`failed`) updates asynchronously/safely without losing the stored inquiry row; failures log structured non-PII error codes and alert the operator.
6. Client receives the approved live confirmation message only after durable persistence succeeds.

### Owner Authorizations Required Before Implementation
1. Explicit written authorization naming the alternate Supabase account and project (`safedev-dev` / production).
2. Choice of email provider (e.g., Resend) + authenticated sender domain DNS records.
3. Official SafeDev Technologies recipient email address(es) (not invented here).
4. Approved inquiry data retention period and deletion workflow.
