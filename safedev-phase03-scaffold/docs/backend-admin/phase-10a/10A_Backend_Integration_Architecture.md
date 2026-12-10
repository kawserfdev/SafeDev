# SafeDev Technologies — Phase 10A Backend Integration Architecture

- **Date:** 10 December 2026
- **Phase:** 10A — Backend Foundation: Read-Only Preflight & Implementation Plan
- **Authoritative References:** `docs/backend-admin/phase-09/09_Supabase_Architecture_Blueprint.md`, `09_Contact_Inquiry_Workflow.md`, `09_Storage_And_Media_Strategy.md`, `src/app/api/inquiry/route.ts`, `src/lib/inquiry/processor.ts`, `src/content/repository.ts`
- **Execution Status:** **`PROPOSED ONLY — ZERO PACKAGES INSTALLED, ZERO CLIENTS IMPLEMENTED`**

---

## 1. Planned Package & Module Boundaries (Phase 10B+)

No packages are installed in Phase 10A. Upon Phase 10B authorization, verify exact React `19` / Next.js `16.4.6` compatibility before installing:
- `@supabase/supabase-js` (typed DB/Auth/Storage client)
- `@supabase/ssr` (cookie-based App Router SSR session adapter)
- `server-only` (build-time boundary preventing accidental client bundle imports of secret-key modules)
- `zod` (strict runtime schema validation for Server Actions, Admin APIs, and `site_settings`)

---

## 2. Three-Client Supabase Architecture (`src/lib/supabase/`)

| Planned Module | Factory / Export | Key Used | RLS Enforced? | Strict Usage Boundary |
| :--- | :--- | :--- | :---: | :--- |
| **`src/lib/supabase/server.ts`** | `createSupabaseServerClient()` | `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | **Yes** | Server Components, Server Actions, and Route Handlers (`await cookies()` async in Next.js 16). Default client for all `/admin/*` reads/writes and public published-content reads. |
| **`src/lib/supabase/browser.ts`** | `createSupabaseBrowserClient()` | `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | **Yes** | Imported **strictly** inside `/admin/login` and interactive `/admin/*` auth components. **Never** imported in `(marketing)` routes (preserves lean public JS bundle and zero public cookies). |
| **`src/lib/supabase/admin.ts`** | `createSupabaseServiceClient()` | `SUPABASE_SECRET_KEY` (`import "server-only"`) | **No (Bypasses RLS)** | Restricted strictly to four narrow server-only flows after passing the 5-point server authorization checklist: (1) `POST /api/inquiry` insert into `project_inquiries`, (2) `super_admin` user invite/suspension via `supabase.auth.admin.*`, (3) immutable `audit_logs` writes, (4) authorized retention cleanup & non-atomic Storage deletion/orphan reconciliation. |

---

## 3. Authentication, Session Handling & Next.js 16 Proxy Boundary

- **Route Group Split (Phase 11):** Refactor `src/app/layout.tsx` into `(marketing)/layout.tsx` (preserving all existing public URLs, brand tokens, and `noindex, nofollow`) and `(admin)/layout.tsx` (`Cache-Control: no-store, private`, `noindex, nofollow`).
- **Next.js 16 Interception (`proxy.ts` vs. `middleware.ts`):** Verify Next.js `16.4.6` `proxy.ts` compatibility with `@supabase/ssr` cookie refresh before Phase 11 coding. Scope the matcher **exclusively** to `/admin/:path*` and `/api/admin/:path*` so public marketing routes incur zero auth overhead and emit zero `Set-Cookie` headers.
- **Authoritative Server Auth Guard (`src/lib/auth/require-admin.ts`):**
  - Calls `await supabase.auth.getUser()` (never `getSession()`).
  - Queries `public.admin_profiles` for `id = user.id AND is_active = true`.
  - Verifies `allowedRoles.includes(profile.role)` before allowing any Server Component, Server Action, or `/api/admin/*` Route Handler to proceed.
  - Redirects unauthenticated requests to `/admin/login` and returns `403` for insufficient role or suspended accounts.

---

## 4. Server-Side Data Access, API Routes & Server Actions

- **Public Content Reads (`src/content/repository.ts` — Phase 13):**
  - Upgrade synchronous fixture helpers to async server-only reads querying `public.services` (`status = 'published'`) and `public.site_settings` (`is_public = true`) via `createSupabaseServerClient()`.
  - Retain automatic fallback to `src/content/fixtures.ts` when Supabase env vars are absent (`local-preview` / offline test compatibility).
  - Trigger targeted `revalidatePath('/services')` and `revalidatePath('/services/[slug]')` from Admin Server Actions upon publish/update/archive.
- **Contact Inquiry Persistence (`POST /api/inquiry` — Phase 12):**
  - Keep `src/app/api/inquiry/route.ts` (`runtime = "nodejs"`, `dynamic = "force-dynamic"`) and `src/lib/inquiry/processor.ts` hexagonal ports (`InquiryPersistenceAdapter`, `InquiryNotificationAdapter`) intact.
  - Implement `src/lib/inquiry/supabase-adapter.ts` using `createSupabaseServiceClient()` to insert into `public.project_inquiries`, mapping PostgreSQL `23505` on `idempotency_key` to `duplicate-accepted` (`200`, same `payload_hash`) or `idempotency-conflict` (`409`, different `payload_hash`).
  - Keep `SAFEDEV_INQUIRY_MODE=local-preview` default until Phase 12 + Cloudflare rate limiting (`P08-R03`) + Gate B/C approvals are completed.
  - Keep Resend notification adapter unimplemented/inactive until `OD-03`/`OD-04` domain verification and explicit authorization.
- **Admin Mutations (Server Actions / `/api/admin/*` — Phases 11–12):**
  - Validate every input with `zod` (and `src/lib/inquiry/validation.ts` limits).
  - Enforce explicit column allowlists (never spread raw `FormData` or JSON objects into DB queries).
  - Implement non-atomic 6-step Storage deletion & retry workflow (`09_Storage_And_Media_Strategy.md`) with magic-byte MIME validation blocking SVG.

---

## 5. Error Handling & Immutable Audit Logging

- **Sanitized Error Mapping:** Map Postgres/PostgREST codes (`23505`, `42501`, `23514`, `23503`) to typed domain errors (`src/lib/inquiry/contract.ts` and admin result unions). Never return raw SQL errors, stack traces, or secret-key diagnostics to browser clients.
- **Structured Audit Logging (`src/lib/audit/logger.ts`):** Every mutating admin action (bootstrap, invite, role change, suspend, service/insight/work create/publish/archive/slug-change, inquiry triage/delete, media upload/delete/orphan-cleanup, settings update) inserts an append-only row into `public.audit_logs` with `actor_id`, `actor_role`, `action`, `entity_type`, `entity_id`, `summary`, and strictly PII-redacted `metadata_redacted` (zero raw inquiry emails, message bodies, tokens, or passwords).
