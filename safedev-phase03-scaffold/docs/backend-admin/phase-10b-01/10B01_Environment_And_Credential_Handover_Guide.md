# SafeDev Technologies — Phase 10B-01 Environment & Credential Handover Guide

- **Date:** 10 December 2026
- **Phase:** 10B-01 — Development/Staging Supabase Project Setup & Readiness Verification
- **Credential Handover Status:** **`PENDING — NO CREDENTIALS WRITTEN OR EXPOSED`**
- **Secret Handling Rule:** Zero secret values appear in this document, chat, terminal logs, source code, or Git.

---

## 1. Current Supabase API Key Model (`[VERIFIED — December 2026 Official Docs]`)

Per official Supabase documentation (`supabase.com/docs/guides/getting-started/api-keys` and `migrating-to-new-api-keys`):

- **Deprecation Notice:** Supabase is deprecating legacy `anon` and `service_role` JWT keys in early 2027.
- **Current Recommended Keys (Dashboard -> Settings -> API Keys -> Publishable and secret API keys):**
  1. **Publishable Key (`sb_publishable_...`):** Low-privilege client/server key equivalent to legacy `anon`. Safe for `NEXT_PUBLIC_*` **only** because PostgreSQL RLS is enforced on every table.
  2. **Secret Key (`sb_secret_...`):** Elevated server-only key that **bypasses Row Level Security completely**. Must **never** be prefixed with `NEXT_PUBLIC_`, never bundled into browser code, never committed to Git, and never pasted into chat or Markdown reports.
- **Header Rule:** Send publishable/secret keys via the `apikey` header (not as `Authorization: Bearer` JWTs, since the new keys are not JWTs).

---

## 2. Exact Development/Staging Environment Variable Names (Names Only)

When the owner completes project provisioning and explicitly performs local `.env.local` setup in `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/.env.local` (which is gitignored and **not** created automatically in Phase 10B-01), use these exact variable names:

```bash
# Development/Staging Supabase Project ONLY (NEVER use Production ref gxofiooshytssdgvrwxw)
SAFEDEV_ENV_TIER=staging
SAFEDEV_INQUIRY_MODE=local-preview

# Non-secret project URL and Publishable Key (from Settings -> API Keys)
NEXT_PUBLIC_SUPABASE_URL=https://<your-dev-staging-project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<paste-sb_publishable_key-directly-on-local-machine>

# Server-Only Secrets (NEVER NEXT_PUBLIC_, NEVER commit, NEVER paste into chat)
SUPABASE_SECRET_KEY=<paste-sb_secret_key-directly-on-local-machine>
INQUIRY_IP_HASH_SALT=<generate-32-byte-random-hex-locally-with-openssl-rand-hex-32>
```

---

## 3. Secure Local Handover Procedure (Owner-Executed)

1. **Never paste secret keys or database passwords into chat, issues, or Markdown files.**
2. In your local macOS Terminal, verify `.gitignore` excludes `.env.local` before creating it.
3. Copy `Project URL`, `Publishable key` (`sb_publishable_...`), and `Secret key` (`sb_secret_...`) from the new **Development/Staging** project's **Settings -> API Keys** tab directly into local `.env.local` (store the DB password and secret key in your password manager).
4. Generate `INQUIRY_IP_HASH_SALT` locally via `openssl rand -hex 32` without echoing it into shared logs.
5. Double-check that `NEXT_PUBLIC_SUPABASE_URL` does **NOT** contain `gxofiooshytssdgvrwxw`.
6. Keep `SAFEDEV_INQUIRY_MODE=local-preview` until Phase 12+ persistence and Gate B/C approvals are explicitly authorized.
