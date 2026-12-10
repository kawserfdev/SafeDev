# SafeDev Technologies — Phase 09 Supabase Architecture Blueprint

- **Date:** 8 December 2026
- **Phase:** 09 — Read-Only Audit + Documentation Only
- **Owner-Approved Planning Target:** Supabase Project Reference `gxofiooshytssdgvrwxw` (`https://gxofiooshytssdgvrwxw.supabase.co`)
- **Hosted Project State:** `[UNKNOWN]` — Zero connection, CLI link, MCP query, or Dashboard inspection was performed in Phase 09.

---

## 1. Architectural Overview `[RECOMMENDATION]`

SafeDev's Next.js `16.4.6` App Router application will integrate with Supabase using a **server-first, least-privilege architecture**:
1. **Public Marketing Routes (`(marketing)`):** Read published content (`services`, public `site_settings`) on the server using a read-only publishable-key server client (with graceful fallback to typed local fixtures while in local-preview mode). Zero browser-side Supabase client is required on public marketing pages, keeping the public JS bundle lean (`~180 KB` gz baseline preserved).
2. **Public Inquiry Endpoint (`POST /api/inquiry`):** Runs strictly on Node.js runtime (`runtime = "nodejs"`), validates and rate-limits the payload, and writes to private `project_inquiries` via a **server-only secret-key client** (`SUPABASE_SECRET_KEY`), keeping `anon` completely blocked from `project_inquiries`.
3. **Admin Panel (`(admin)` under `/admin/*`):** Uses `@supabase/ssr` cookie-based sessions with `createServerClient` in Server Components, Server Actions, and Route Handlers, plus a tightly scoped `createBrowserClient` only for interactive auth actions (login/logout/MFA if enabled) and direct-to-Storage signed uploads if approved.

```mermaid
flowchart LR
  Visitor["Public Visitor Browser"] -->|"HTTPS GET"| MarketingRSC["Next.js App Router\n(marketing) Server Components"]
  Visitor -->|"HTTPS POST /api/inquiry"| InquiryAPI["POST /api/inquiry\n(Node.js Runtime)"]
  AdminBrowser["Admin User Browser"] -->|"HTTPS /admin/*"| ProxyGate["Next.js Proxy / Middleware\n(@supabase/ssr session refresh)"]
  ProxyGate --> AdminRSC["(admin) Server Components\n& Server Actions"]

  MarketingRSC -->|"Publishable Key (RLS: published only)"| SupaDB[("Supabase PostgreSQL\ngxofiooshytssdgvrwxw")]
  InquiryAPI -->|"Secret Key (Server-Only)\nZero anon access"| SupaDB
  AdminRSC -->|"User Session JWT (RLS + Role Check)"| SupaDB
  AdminRSC -->|"Admin Auth / Invite Only (Secret Key)"| SupaAuth["Supabase Auth"]
  AdminRSC -->|"Signed Upload / RLS"| SupaStorage["Supabase Storage"]
```

---

## 2. Official Supabase SDK & Key Strategy `[RECOMMENDATION]`

Based on current official Supabase documentation (verified December 2026: `supabase.com/docs/guides/getting-started/api-keys`, `migrating-to-new-api-keys`, and `auth/server-side/creating-a-client`):

### 2.1 Packages to Install in Phase 10 (Not Installed in Phase 09)
- `@supabase/supabase-js` — Core typed client (`Database` types generated from schema via Supabase CLI in Phase 10).
- `@supabase/ssr` — Official cookie-based SSR session adapter (`createServerClient`, `createBrowserClient`), superseding the deprecated `@supabase/auth-helpers-nextjs`.
- `server-only` — Build-time guard imported at the top of `src/lib/supabase/admin.ts` so Next.js fails compilation if server-only secret-key code is ever accidentally imported into a `"use client"` module.
- **Version Verification Gate `[ASSUMPTION -> VERIFY BEFORE PHASE 10 CODING]`:** Verify exact compatible versions of `@supabase/supabase-js` and `@supabase/ssr` against Next.js `16.4.6` and React `19.3.1` before running `npm install` in Phase 10.

### 2.2 API Key Naming & Environment Variable Boundaries
Supabase is deprecating legacy `anon` and `service_role` JWT keys in early 2027 in favor of `publishable` (`sb_publishable_...`) and `secret` (`sb_secret_...`) keys:

| Environment Variable | Key Type | Scope | Exposure Rule |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL (`https://gxofiooshytssdgvrwxw.supabase.co`) | Server + Admin Browser | Public-safe |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key (`sb_publishable_...`) | Server + Admin Browser | Public-safe **only** because RLS is enforced on every table |
| `SUPABASE_SECRET_KEY` | Secret key (`sb_secret_...`, bypasses RLS) | **Server-Only** (`Node.js` runtime) | **NEVER** `NEXT_PUBLIC_`, **NEVER** in client bundles, **NEVER** committed to Git |
| `INQUIRY_IP_HASH_SALT` | Random 32-byte server secret | **Server-Only** | Used to hash client IPs for abuse correlation without storing raw IPs |

> **Version Verification Gate:** Confirm in the Supabase Dashboard (only after Phase 10 authorization) whether project `gxofiooshytssdgvrwxw` already has `sb_publishable_` / `sb_secret_` keys provisioned under *Settings → API Keys*.

---

## 3. Server-Side Session Handling & Next.js 16 Proxy Boundary `[RECOMMENDATION]`

### 3.1 Three Distinct Client Factories (Planned `src/lib/supabase/`)
1. **`src/lib/supabase/server.ts` (`createSupabaseServerClient`):**
   - Uses `createServerClient` from `@supabase/ssr` wired to Next.js `await cookies()` (async in Next.js 16).
   - Uses `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
   - Enforces **all RLS policies** using the signed-in admin's JWT. Default client for all `/admin/*` reads and writes.
2. **`src/lib/supabase/browser.ts` (`createSupabaseBrowserClient`):**
   - Uses `createBrowserClient` from `@supabase/ssr` with publishable key only.
   - Imported **only** in `/admin/login` and `/admin` auth client components — never imported in `(marketing)` routes.
3. **`src/lib/supabase/admin.ts` (`createSupabaseServiceClient`):**
   - Imports `"server-only"`.
   - Uses `SUPABASE_SECRET_KEY` (`sb_secret_...`, **bypasses PostgreSQL RLS completely**) with `auth: { persistSession: false, autoRefreshToken: false }`.
   - **Mandatory Secret-Key Authorization Rule (Finding 04):** Because `SUPABASE_SECRET_KEY` bypasses RLS, RLS is **never** a substitute for server authorization. Every privileged server-side operation MUST independently enforce: (1) verified authenticated identity (`await supabase.auth.getUser()`, never `getSession()`, or same-origin + rate-limit + bot check for public `POST /api/inquiry`), (2) server-side `admin_profiles` role & `is_active = true` check, (3) strict operation-specific authorization invariants (e.g., no self-suspension, no demoting last `super_admin`), (4) strict input validation & explicit column allowlists, and (5) immutable `audit_logs` recording.
   - Strictly restricted to **four narrow server-only operations**:
     1. `POST /api/inquiry` private insert into `project_inquiries`.
     2. Super Admin user invitation / account suspension via `supabase.auth.admin.*` (only *after* passing the 5-point server authorization check above).
     3. Writing immutable `audit_logs` records from server actions where direct client inserts are disallowed.
     4. Scheduled/admin retention cleanup and Storage deletion/orphan reconciliation jobs.

### 3.2 Session Refresh (`proxy.ts` vs `middleware.ts`) & Trust Verification
- **Next.js 16 Version Verification Gate:** Next.js 16 introduced `proxy.ts` to replace `middleware.ts` for request interception. Verify exact `proxy.ts` compatibility with `@supabase/ssr` cookie refresh in Next.js `16.4.6` before Phase 10 coding.
- **Session Refresh Rule:** Scope the session-refresh matcher **strictly to `/admin/:path*` and `/api/admin/:path*`** so public marketing pages (`/`, `/services`, `/about`, `/how-we-work`, `/contact`) pay **zero** auth-refresh latency and remain cacheable/static.
- **Mandatory Server Auth Verification:**
  - **NEVER** trust `supabase.auth.getSession()` on the server (cookies can be forged/stale).
  - Always call `await supabase.auth.getUser()` (or `getClaims()` with JWKS cryptographic verification — verify availability in installed `@supabase/supabase-js` version) on every `/admin/*` Server Component, Server Action, and `/api/admin/*` Route Handler, followed by querying `admin_profiles` for `is_active = true` and the required `role`.
  - **NEVER** read authorization roles from user-editable `user_metadata`.
  - **NEVER** treat `TO authenticated` alone as sufficient authorization in RLS.

### 3.3 Cookie Security Posture
- Cookies set by `@supabase/ssr` must use `HttpOnly` (where supported by SSR flow), `SameSite=Lax`, `Path=/`, and `Secure` in HTTPS environments (`NODE_ENV === "production"`).
- All `/admin/*` and `/api/admin/*` responses must include `Cache-Control: no-store, private` so neither CDNs nor browser caches retain admin PII or session state.

---

## 4. PostgreSQL, RLS, Views & Audit Architecture `[RECOMMENDATION]`

- **RLS Mandatory Everywhere:** Every table in the `public` schema MUST have `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;` and explicit least-privilege grants (`REVOKE ALL ON ... FROM anon, authenticated;` followed by minimal column/table grants).
- **Helper Functions in `private` Schema:** Place `SECURITY DEFINER` authorization helpers (e.g., `private.current_admin_role()`, `private.is_active_admin()`) in a non-exposed `private` schema (not exposed via PostgREST Data API), with `SET search_path = ''` to prevent search-path hijacking.
- **UPDATE Policies (`USING` + `WITH CHECK`):** Every `UPDATE` RLS policy MUST explicitly specify both `USING` (which existing rows can be targeted) and `WITH CHECK` (which new row states are permitted), preventing privilege escalation (e.g., an admin modifying their own role to `super_admin` or publishing an uncleared `work_projects` row).
- **Database Views (`security_invoker = true`):** PostgreSQL views execute with the view owner's privileges by default, which can silently bypass RLS. Any future reporting or dashboard summary view MUST be created with `WITH (security_invoker = true)` and `REVOKE ALL` from `anon`.
- **Audit Logging:** Every mutating admin action (role change, user invite/suspend, inquiry status change, inquiry deletion, service/insight publish/archive, settings change) writes a structured, PII-redacted entry to `audit_logs`.

---

## 5. Error Handling, Backup & Recovery Considerations `[RECOMMENDATION]`

- **Error Handling:** Map PostgreSQL/PostgREST error codes (e.g., `23505` unique violation on `idempotency_key`, `42501` insufficient privilege) to clean typed domain results in server adapters. Never return raw Postgres error strings, SQL statements, or stack traces to browser clients.
- **Environment Separation `[OWNER DECISION REQUIRED]`:**
  - Confirm whether `gxofiooshytssdgvrwxw` is the dedicated **development/staging** project (`safedev-dev`) or intended as production, and whether a separate production Supabase project will be provisioned before public launch (aligned with `OD-02` in `08A_Owner_Decision_Register.md`).
- **Backup & Recovery (`OD-07` Aligned — Pending):**
  - Application rollback (Vercel build revert) is completely independent of PostgreSQL database state.
  - Database backup schedule, Point-in-Time Recovery (PITR) eligibility (depends on Supabase plan tier), backup restore rehearsal, RPO/RTO targets, and recovery ownership remain **`PENDING_OWNER_DECISION`** under `OD-07`. No zero-data-loss guarantee is claimed.
