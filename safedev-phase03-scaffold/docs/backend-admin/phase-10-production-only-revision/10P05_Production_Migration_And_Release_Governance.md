# SafeDev Technologies — Phase 10 Production Migration & Release Governance

- **Report Date:** 10 December 2026
- **Scope:** Mandatory 9-step migration governance workflow for applying schema, trigger, and RLS migrations safely to the single hosted Production Supabase project (`gxofiooshytssdgvrwxw`) without a hosted staging environment.
- **Active Application:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`

---

## 1. Evidence Reviewed

- `docs/backend-admin/phase-09/09_Database_Schema_Proposal.md`, `09_RLS_And_Authorization_Matrix.md`
- `docs/backend-admin/phase-10a/10A_Migration_And_Release_Strategy.md`
- Official Supabase docs (`supabase.com/docs/guides/platform/backups`, `migrating-within-supabase/backup-restore`) confirming Free Plan lacks automated daily backups and PITR.

---

## 2. Mandatory Nine-Step Production Migration Workflow

**Hard Rule:** A migration must **NEVER** be applied to Production (`gxofiooshytssdgvrwxw`) automatically (no CI auto-push, no ad-hoc Dashboard DDL, no unreviewed SQL).

| Step | Gate Name | Required Activities | Exit Evidence Required |
| :-: | :--- | :--- | :--- |
| **1** | **Local Migration Development** | Author immutable timestamped forward SQL under `supabase/migrations/YYYYMMDDHHMMSS_<slug>.sql` (following Phase 10A ordering: `private` helpers -> 8 tables -> indexes/triggers -> RLS -> Storage -> verified seed). | Clean SQL diff in Git; zero hardcoded passwords or test PII. |
| **2** | **Local Schema Validation** | Apply from empty schema (`supabase db reset` on local Docker stack or clean local Postgres 17 `safedev_test`); verify constraints, triggers, foreign keys, and deterministic TypeScript type generation. | Zero SQL errors/warnings; repeatable clean apply log. |
| **3** | **Migration Review** | Independent review of DDL for lock risk, data-loss risk (`DROP`/`TRUNCATE` forbidden in additive releases), `SET search_path = ''`, and `REVOKE ALL` hygiene. | Written review sign-off. |
| **4** | **RLS & Authorization Review** | Run automated local RLS matrix tests covering `anon`, `viewer`, `editor`, `admin`, `super_admin`, suspended user (`is_active = false`), `user_metadata` spoofing denial, published-slug immutability, and `viewer` inquiry PII denial. | `100%` local RLS test pass log. |
| **5** | **Backup / Recovery Readiness Assessment** | Because `gxofiooshytssdgvrwxw` is on the **Free Plan** (zero automated daily backups, zero PITR), execute a verified manual off-site logical backup (`pg_dump`) *immediately before* any Production migration, and confirm restore instructions (or confirm upgrade to Pro Plan). | Timestamped encrypted off-site dump file + verified non-zero size + SHA-256 hash. |
| **6** | **Explicit Owner Approval** | Present exact SQL file(s), SHA-256 hashes, local validation logs, backup confirmation, and rollback/forward-fix plan to owner for explicit written approval. | Explicit owner "APPROVE PRODUCTION MIGRATION" record. |
| **7** | **Controlled Production Execution** | Execute the exact approved migration(s) once against `gxofiooshytssdgvrwxw` in a single controlled maintenance window (keeping `SAFEDEV_INQUIRY_MODE=disabled` or `local-preview`). | Exact execution log + exit code `0`. |
| **8** | **Post-Migration Verification** | Run **read-only** checks against Production: confirm expected tables exist, `relrowsecurity = true` on all 8 tables, expected triggers/policies present, `0` unexpected public Storage buckets, and `Enable Sign Ups = OFF`. | Read-only verification output saved in release report. |
| **9** | **Rollback or Forward-Fix Strategy** | Prefer **forward-fix migrations** for schema corrections; use **expand-and-contract** (additive first, never destructive drop in same release). For catastrophic failure on an empty/pre-launch DB, restore from the Step 5 off-site `pg_dump` snapshot. Application intake can be halted independently via `SAFEDEV_INQUIRY_MODE=disabled`. | Documented forward-fix or restore runbook tested locally. |

---

## 3. Decisions, Assumptions, Unverified Items, Risks & Blockers

- **Decisions:** Enforce the 9-step gate strictly; ban automatic Production pushes and ad-hoc Dashboard DDL.
- **Assumptions:** Initial Production migrations will occur while Public Launch is still `NO-GO / NOT LIVE` (zero live visitor traffic), reducing outage impact—but backup discipline must be established from Day 1.
- **Unverified Items:** Current schema state of `gxofiooshytssdgvrwxw` (assumed empty/default, not yet inspected).
- **Risks & Blockers:** Applying migrations without Step 2/4 local validation or Step 5 off-site backup is a critical blocker (`PR-01`, `PR-02`, `PR-07`, `PR-08`).

---

## 4. Explicit Non-Authorization Boundaries

Zero SQL files, migrations, backups, or Production connections were created or executed in this phase.
