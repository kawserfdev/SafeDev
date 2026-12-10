# SafeDev Technologies — Phase 10 Production-Only Architecture

- **Report Date:** 10 December 2026
- **Scope:** Safe Production-Only Supabase architecture using one hosted Production project (`gxofiooshytssdgvrwxw`) while isolating all local development, automated testing, and schema validation from Production.
- **Active Application:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`
- **Public Launch Status:** `NO-GO / NOT LIVE` · **Gate C:** `OPEN / NOT APPROVED`

---

## 1. Evidence Reviewed

- `src/content/repository.ts`, `src/lib/inquiry/{contract,validation,processor}.ts`, `src/app/api/inquiry/route.ts`, `next.config.ts`, `package.json`
- `docs/backend-admin/phase-09/09_Supabase_Architecture_Blueprint.md`, `09_Final_Documentation_Reconciliation.md`
- `docs/backend-admin/phase-10a/10A_Backend_Integration_Architecture.md`, `10A_Supabase_Environment_Strategy.md`
- Verified local tooling check (`10 Dec 2026`): Docker is not installed, Supabase CLI is not installed, and `pg_dump` (`PostgreSQL 17.11`) is installed via Homebrew.

---

## 2. Target Production-Only Topology

SafeDev adopts a two-zone architecture that keeps day-to-day engineering completely offline from hosted Production:

1. **Local Engineering Zone (Default — Zero Hosted Connections):**
   - Next.js runs against typed local fixtures (`src/content/fixtures.ts`, `src/content/home-fixtures.ts`) and in-memory inquiry test doubles (`src/lib/inquiry/test-doubles.ts`) with `SAFEDEV_ENV_TIER=local` and `SAFEDEV_INQUIRY_MODE=local-preview`.
   - Schema, trigger, RLS, Auth, and Storage integration tests run exclusively against an isolated local database (either a local Docker-based Supabase stack or a local PostgreSQL 17 test database).
2. **Hosted Production Zone (`gxofiooshytssdgvrwxw` — East US / Ohio — Free Plan):**
   - Strictly isolated from all development tests, resets, and test seeds.
   - Receives only reviewed, locally validated, owner-approved forward migrations preceded by an off-site logical backup (`pg_dump`).
   - Verified post-release using controlled read-only checks only.

---

## 3. Fail-Closed Environment Configuration & Safeguards

The six previously proposed environment variables are revised with fail-closed Production protection:

- **`SAFEDEV_ENV_TIER` (Server-Only):** Defaults to `local` when unset. Production deployments must explicitly set `production`. If unset, unrecognized, or inconsistent with the configured Supabase project URL, the application fails closed and refuses hosted writes or migration scripts.
- **`SAFEDEV_INQUIRY_MODE` (Server-Only):** Defaults strictly to `local-preview` (zero DB writes, zero emails). Production must remain `disabled` until Gate B, Gate C, and Gate F approvals are granted; `live` mode is never inferred automatically from database credentials.
- **`NEXT_PUBLIC_SUPABASE_URL` (Server + Admin Browser):** Unset in fixture mode or pointed to a local emulator in local DB mode; set to `https://gxofiooshytssdgvrwxw.supabase.co` only in Production. Local development and test scripts must refuse execution whenever the target URL references `gxofiooshytssdgvrwxw` or any hosted `supabase.co` domain.
- **`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (Server + Admin Browser):** Unset in fixture mode; set to the Production publishable key only in Production. Safe for public exposure strictly because PostgreSQL RLS is enforced on all 8 tables.
- **`SUPABASE_SECRET_KEY` (Server-Only, guarded by `import "server-only"`):** Never prefixed with `NEXT_PUBLIC_`, never bundled into browser code, never stored on developer laptops during routine UI work, and never committed to Git or logs. If missing, the privileged server client fails closed.
- **`INQUIRY_IP_HASH_SALT` (Server-Only):** Distinct high-entropy 32-byte server secret in Production. If missing while `SAFEDEV_INQUIRY_MODE=live`, the API fails closed (`503`) rather than storing raw IPs or unsalted hashes.

### Runtime Consistency Guard (`src/lib/supabase/env.ts` — Planned)
1. Reject startup if `NEXT_PUBLIC_SUPABASE_URL` references `gxofiooshytssdgvrwxw` while `SAFEDEV_ENV_TIER !== "production"`.
2. Block mutating operations if `SAFEDEV_ENV_TIER === "production"` while running outside a production build/runtime unless an explicit owner-approved read-only check is running.
3. Preserve the Phase 09 three-client boundary (`server.ts`, admin-only `browser.ts`, and server-only `admin.ts`) so public marketing routes never load a browser Supabase client or emit auth cookies.

---

## 4. Production Data Protection Invariants

1. Zero destructive development tests against `gxofiooshytssdgvrwxw`.
2. Zero automatic database resets or schema drops against Production.
3. Zero test seed scripts or synthetic test accounts in Production.
4. Zero use of Production user or inquiry records as local test fixtures.
5. Zero automated test cleanup routines targeted at Production.
6. Controlled read-only verification only when inspecting Production state after an owner-approved release.

---

## 5. Decisions, Assumptions, Unverified Items, Risks & Blockers

- **Decisions:** Adopt fail-closed local/Production separation; retain the 3-client Supabase architecture and Phase 09 8-table schema.
- **Assumptions:** Offline local development continues to pass `npm run build`, `7/7` unit tests, and `9/9` Playwright E2E tests via local fixtures without Supabase env vars.
- **Unverified Items:** Whether `gxofiooshytssdgvrwxw` currently has the new publishable/secret key pair provisioned, and whether the owner approves installing Docker + Supabase CLI locally.
- **Risks & Blockers:** Eliminating a hosted staging project removes hosted pre-production parity; Free-plan pausing and absent automated backups require strict mitigation (see `10P07` and `10P08`).

---

## 6. Explicit Non-Authorization Boundaries

No source code, `.env*` files, packages, CLI tools, SQL migrations, or hosted Production configurations were created or modified.
