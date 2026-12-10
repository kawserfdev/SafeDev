# SafeDev Technologies — Phase 09 Security & Privacy Blueprint

- **Date:** 8 December 2026
- **Phase:** 09 — Read-Only Audit + Documentation Only
- **Legal Notice:** `/privacy` remains a `[REVIEW-ONLY PLACEHOLDER]` (`src/app/privacy/page.tsx:26-30`) until SafeDev Technologies owner and legal counsel approve final copy (`OD-05`). This blueprint makes zero legal or regulatory compliance certification claims.

---

## 1. Threat Model & Defense-in-Depth Summary `[RECOMMENDATION]`

Introducing Supabase persistence and an Admin Panel expands SafeDev's attack surface from a static marketing preview to an authenticated web application holding visitor PII (`project_inquiries`). Every control below must be verified before Phase 15 sign-off.

| Security Domain | Current State `[VERIFIED]` | Target Architecture Control `[RECOMMENDATION]` |
| :--- | :--- | :--- |
| **Admin Authentication** | None | Supabase Auth (email/password), public signups **disabled**, invite-only provisioning, TOTP MFA recommended for `super_admin`/`admin`, PKCE password reset. |
| **Role Authorization** | None | Dual enforcement: PostgreSQL `public.admin_profiles` (`role`, `is_active`) via `private.has_admin_role()` RLS + Next.js server-side `requireAdminRole()`. Never use `user_metadata` or `TO authenticated` alone. |
| **Row Level Security (RLS)** | None | Enabled on all 8 `public` tables; `REVOKE ALL` default wide grants; `USING` + `WITH CHECK` on every `UPDATE`; `WITH (security_invoker = true)` on any views. |
| **Server-Only Secrets** | Zero `.env*` files; zero secrets | `SUPABASE_SECRET_KEY` (bypasses RLS) and `INQUIRY_IP_HASH_SALT` strictly server-only (`import "server-only"`), never `NEXT_PUBLIC_`, never committed to Git. Every secret-key operation MUST independently enforce verified identity (`getUser()`), server-side `admin_profiles` role & `is_active` check, operation-specific invariants, strict field allowlists, and `audit_logs` recording (Finding 04). |
| **API Input Validation** | Strong validation on `POST /api/inquiry` (`src/lib/inquiry/validation.ts`) | Preserve `validation.ts` limits and override rejection; add strict schema validation (e.g., `zod`) on all `/admin/*` Server Actions and `/api/admin/*` handlers. |
| **CSRF Protection** | Same-origin check on `POST /api/inquiry` (`route.ts:11-43`) | Keep `route.ts` origin/referer/Sec-Fetch-Site check; rely on Next.js built-in Server Action Origin verification + `SameSite=Lax` auth cookies. |
| **XSS & Content Sanitization** | Static JSX only | Render `insights.body_markdown` using a strict safe Markdown renderer that strips raw HTML and blocks `javascript:`/`data:` URLs; never use `dangerouslySetInnerHTML`. |
| **SQL Injection Prevention** | No DB | All queries via parameterized `@supabase/supabase-js` builders or parameterized RPCs; zero string-interpolated SQL; `SET search_path = ''` on all `SECURITY DEFINER` functions. |
| **Rate Limiting & Bot Mitigation** | Missing (`P08-R03`) | Edge/distributed sliding-window rate limit on `POST /api/inquiry` and `/admin/login`; honeypot + Cloudflare Turnstile on `/contact`. |
| **File Upload & Public Media Security** | Blocked on `/contact` (`route.ts:135-141`) | Keep blocked on `/contact`; `public-media` holds only intentionally public-approved raster images (`webp`, `png`, `jpeg`, `avif`, `<= 5 MB`, SVG blocked, magic-byte check, UUID filenames) — never draft/private/NDA files (Finding 02). Non-atomic 6-step deletion with retry & orphan reconciliation (Finding 03). |
| **Audit Logging** | None | Immutable append-only `audit_logs` for admin mutations; `UPDATE`/`DELETE` revoked; redact PII/secrets from `metadata_redacted`. |
| **HTTP Security Headers** | Missing (`P08-R04`, `next.config.ts`) | Configure `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and tested `Content-Security-Policy` in `next.config.ts`. |
| **Error Leakage Prevention** | Clean domain messages (`processor.ts`) | Map Postgres/Auth errors to opaque user messages; log structured error codes server-side with zero raw PII, passwords, tokens, or stack traces returned to clients. |
| **Dependency & Supply Chain** | Lean (`next`, `react`, `react-dom` only) | Pin exact ranges in `package.json`, commit `package-lock.json`, run `npm audit` on every phase gate, minimize new runtime packages (`@supabase/supabase-js`, `@supabase/ssr`, `server-only`, `zod`). |

---

## 2. Privacy, Data Minimization & Retention `[RECOMMENDATION]`

- **Personal Data Minimization:** `project_inquiries` stores strictly the 4 form fields (`name`, `email`, optional `company`, `problem`), `service_slug`, and salted `ip_hash` (never raw IP addresses or full browser fingerprints).
- **Retention & Deletion (`OD-05` Pending):** No retention period is invented here. Once the owner and legal counsel approve a retention duration under `OD-05`, store it in `site_settings.inquiry_retention_days`, populate `project_inquiries.retention_expires_at`, and provide Super Admin/Admin hard-deletion for data-subject requests.
- **Zero Unapproved Tracking:** Keep cookies strictly limited to essential Supabase Auth session cookies on `/admin/*` only. Zero analytics or marketing cookies on public routes unless explicitly approved by the owner.
- **Backup & Recovery Security (`OD-07` Pending):** Separate Vercel deployment rollback from Supabase database backup/restore. Database backup verification, RPO/RTO targets, and recovery ownership remain pending owner decision under `OD-07`.
- **Pre-Launch `/verify-states` Control (`P08-R06`):** Keep `/verify-states` removal or hard server-side `404` gating outside local development as a mandatory pre-public-launch security requirement.
