# SafeDev Technologies — Phase 10 Local Development & Testing Strategy

- **Report Date:** 10 December 2026
- **Scope:** Evaluation of isolated local development and automated testing options so all schema, RLS, Auth, Storage, and application tests run safely without touching Production (`gxofiooshytssdgvrwxw`).
- **Active Application:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`

---

## 1. Evidence Reviewed

- Verified local macOS environment check (`10 Dec 2026`):
  - `docker`: **`DOCKER_NOT_INSTALLED`**
  - `supabase` CLI: **`SUPABASE_CLI_NOT_INSTALLED`**
  - `pg_dump`: **Installed** (`/opt/homebrew/bin/pg_dump`, `PostgreSQL 17.11 (Homebrew)`)
- Existing local test assets:
  - `tests/inquiry-processor.test.ts` (`7/7` PASS using `src/lib/inquiry/test-doubles.ts`)
  - `tests/scaffold.spec.ts` + `tests/privacy.spec.ts` (`9/9` Playwright E2E PASS in host macOS Terminal)
  - `src/content/fixtures.ts`, `src/content/home-fixtures.ts`, `src/content/interior-fixtures.ts`

---

## 2. Evaluation of Local Development & Testing Options

| Option | Capabilities Covered | Prerequisites (Not Installed Today) | Pros | Limitations | Recommendation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Option A: Local Supabase Stack (Docker + Supabase CLI)** | Full PostgreSQL + GoTrue Auth + PostgREST + Storage + RLS + `supabase db reset` + `supabase gen types` locally (`127.0.0.1:54321`). | Install Docker Desktop (or OrbStack/Colima) + Homebrew `supabase` CLI. | Highest fidelity to hosted Supabase; enables true end-to-end Auth, Storage, and RLS testing with **zero** Production risk. | Requires Docker runtime (`~2–4 GB` RAM) and explicit owner approval to install local tooling. | **Recommended Primary Path** for Phase 10B+ DB/RLS/Auth/Storage development. |
| **Option B: Existing Local Fixtures & Mock Adapters (Current)** | Full Next.js UI, routing, `noindex, nofollow`, `POST /api/inquiry` validation/idempotency/fault-injection (`7/7` unit + `9/9` Playwright E2E). | **None** (already working today). | Zero external dependencies, instant execution, zero Production risk. | Cannot validate real PostgreSQL DDL, RLS policies, triggers, GoTrue JWTs, or Storage bucket policies. | **Keep as Mandatory Fast Baseline** for all UI & contract work. |
| **Option C: Local Native PostgreSQL 17 Test Database** | PostgreSQL DDL, constraints, triggers, `SET LOCAL ROLE`, and SQL-level RLS policy tests (`psql` / `pgTAP` or Node test runner). | Local PostgreSQL 17 server running + test DB (`safedev_test`) + minimal `auth.uid()` shim. | No Docker required; `pg_dump` 17.11 is already installed via Homebrew. | Does not emulate GoTrue Auth, PostgREST HTTP layer, or Supabase Storage API. | **Viable Fallback** for SQL/RLS unit tests if Docker cannot be installed. |
| **Option D: Controlled Read-Only Production Verification** | Confirming Production health, applied migration version, table/RLS presence, and zero public Storage buckets after an owner-approved release. | Explicit owner authorization + read-only checks only. | Verifies live Production state without mutating data. | **Never** suitable for development, negative write tests, or test-data creation. | **Post-Release Verification Only** (never for dev testing). |

---

## 3. Isolated Test Execution Matrix

| Test Suite | Target Environment | Touches Production (`gxofiooshytssdgvrwxw`)? |
| :--- | :--- | :---: |
| `npm run typecheck`, `npm run lint`, `npm run build` | Local machine (no DB) | **NO** |
| `tests/inquiry-processor.test.ts` (`7/7`) | Local in-memory test doubles | **NO** |
| `tests/scaffold.spec.ts` + `tests/privacy.spec.ts` (`9/9`) | Local Next.js (`localhost:7000`, fixtures) | **NO** |
| SQL migration repeatability, constraints, triggers, RLS isolation (`anon`, `viewer`, `editor`, `admin`, `super_admin`, suspended user) | **Option A** (Local Supabase Docker) or **Option C** (Local Postgres 17 `safedev_test`) | **NO** |
| Admin Auth login, invite-only flow, `user_metadata` spoofing denial, non-atomic Storage deletion/retry | **Option A** (Local Supabase Docker) | **NO** |
| Production host refusal guardrail test | Local unit test (asserts scripts throw if URL contains `gxofiooshytssdgvrwxw` or `*.supabase.co`) | **NO** |
| Post-migration smoke verification | Production (`gxofiooshytssdgvrwxw`) — **read-only only**, owner-authorized | Read-only only |

---

## 4. Decisions, Assumptions, Unverified Items, Risks & Blockers

- **Decision:** Keep Option B active immediately; recommend **Option A (Local Supabase Docker Stack)** as the primary local backend testbed before any Production migration is authored or applied, with Option C as fallback for SQL/RLS checks.
- **Assumption:** Installing Docker + Supabase CLI requires explicit owner approval in a future local-tooling step (not installed here).
- **Unverified Items:** Whether the owner's Mac has sufficient disk/RAM preference for Docker Desktop/OrbStack, or whether local PostgreSQL 17 service is currently running.
- **Risks & Blockers:** Without Option A or Option C, SQL migrations and RLS policies cannot be empirically verified before touching Production—creating an unacceptable Production migration risk (`PR-02`, `PR-03` in `10P08`).

---

## 5. Explicit Non-Authorization Boundaries

No Docker, Supabase CLI, PostgreSQL server, npm packages, or test files were installed or modified in this phase.
