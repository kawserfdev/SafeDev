# SafeDev Technologies — Phase 10 Production-Only Risk Register

- **Report Date:** 10 December 2026
- **Scope:** Formal risk register for operating SafeDev with one hosted Production Supabase project (`gxofiooshytssdgvrwxw`, Free Plan, East US / Ohio) and zero hosted staging environment.
- **Risk Status Rule:** **Zero risks are labeled resolved** — all risks remain `OPEN` until verified evidence exists in future authorized phases.

---

## 1. Evidence Reviewed

- `docs/backend-admin/phase-09/09_Risk_Register.md`
- `docs/production-readiness/phase-08/08A_Owner_Decision_Register.md`
- `10P01` through `10P07` in `docs/backend-admin/phase-10-production-only-revision/`
- Official Supabase docs on Free Plan backups, PITR, inactivity pausing, and API keys (`supabase.com/docs`).

---

## 2. Production-Only Risk Register (`PR-01` through `PR-10`)

| Risk ID | Risk Description | Likelihood | Impact | Severity | Mitigation Strategy | Required Evidence to Mitigate | Owner Decision Required |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- |
| **`PR-01`** | **Accidental Production Data Loss:** Developer command, reset, or bad query destroys Production rows in `gxofiooshytssdgvrwxw` with no automated backup. | Medium | Critical | **Critical** | Fail-closed `SAFEDEV_ENV_TIER` guard; ban all resets/test scripts on `*.supabase.co`; hard-delete denied by default; mandatory pre-migration `pg_dump`. | Unit test proving scripts refuse `gxofiooshytssdgvrwxw`; verified off-site `pg_dump` before each apply. | Approve fail-closed env rules & backup cadence (`OD-07`). |
| **`PR-02`** | **Incorrect Migration Execution:** Unvalidated SQL migration partially applies, locks tables, or breaks constraints in Production. | Medium | High | **High** | Enforce 9-step migration governance (`10P05`); validate every migration cleanly from empty local DB (Docker Supabase or Postgres 17) before owner approval. | Clean local `db reset` / apply log + written SQL review + explicit owner approval. | Approve local DB testbed (Docker + CLI or Postgres 17). |
| **`PR-03`** | **RLS Misconfiguration:** Missing `ENABLE ROW LEVEL SECURITY`, overly broad `TO authenticated`, or missing `WITH CHECK` exposes `project_inquiries` PII or allows unauthorized writes. | Medium | Critical | **Critical** | Automated local RLS matrix suite testing all 5 roles (`anon`, `viewer`, `editor`, `admin`, `super_admin`) + suspended user before Production apply; post-apply read-only `relrowsecurity` audit. | `100%` passing local RLS test log + read-only Production catalog verification. | None beyond Phase 09/10B authorization. |
| **`PR-04`** | **Admin Privilege Escalation:** Self-role escalation, `user_metadata` trust bug, or public signup enabled lets an attacker gain `super_admin`. | Low | Critical | **Critical** | `Enable Sign Ups = OFF`; roles strictly in `admin_profiles`; `USING` + `WITH CHECK` + trigger; 5-point server checklist for `SUPABASE_SECRET_KEY`; invite-only bootstrap for `safedevtech@gmail.com`. | Dashboard confirmation (`Enable Sign Ups = OFF`) + local `user_metadata` spoofing negative test. | Owner verifies Auth settings in Dashboard. |
| **`PR-05`** | **Secret-Key Exposure:** Production `SUPABASE_SECRET_KEY` leaks via `NEXT_PUBLIC_*`, Git, logs, chat, or developer laptop. | Low | Critical | **Critical** | `import "server-only"` build guard; keep Production secret key out of routine local `.env.local` (hosting secret manager only); never log or paste secrets. | Build verification + `.gitignore` check + zero secrets in Git history. | Owner manages Production secret key in password/secret manager. |
| **`PR-06`** | **Test Data Contamination:** Synthetic test accounts, dummy inquiries, or draft test services pollute Production tables. | Medium | Medium | **Medium** | Zero test seeds ever run against `gxofiooshytssdgvrwxw`; synthetic users exist strictly in local Docker/Postgres test DBs; Production receives only verified 6-service seed. | Seed-parity audit + read-only row inspection confirming zero `@example.invalid` rows in Production. | Confirm zero test data policy. |
| **`PR-07`** | **Insufficient Rollback Capability:** Schema/data corruption occurs and no automated rollback or tested restore procedure exists. | Medium | High | **High** | Expand-and-contract additive migrations; forward-fix discipline; `SAFEDEV_INQUIRY_MODE=disabled` kill-switch; rehearsed local `pg_dump` restore runbook. | Completed local restore rehearsal log + documented forward-fix runbook. | Approve RPO/RTO & restore ownership (`OD-07`). |
| **`PR-08`** | **Free-Plan Backup, PITR & Inactivity Pausing Limitations:** Free Plan provides zero automated daily backups, zero PITR, and pauses inactive projects (causing live lead/admin outage). | High | High | **High** | Mandatory manual off-site `pg_dump` before every migration & on schedule; evaluate upgrading `SafeDev Technologies` to Pro Plan prior to Public Launch (Gate F). | Off-site encrypted dump logs OR confirmed Pro Plan upgrade before Gate F. | **Owner decision required:** Upgrade to Pro before launch vs. accept Free-plan limitations (`OD-07`). |
| **`PR-09`** | **Production Outage During Development:** Development work or misconfigured local env accidentally disrupts live Production traffic/admin. | Low (Pre-Launch) / High (Post-Launch) | High | **High** | Default local dev to offline `local-preview` fixtures (`SAFEDEV_ENV_TIER=local`); isolate all dev testing locally; schedule Production releases in explicit maintenance windows. | Verified offline local dev/E2E (`9/9` PASS without Supabase env vars). | Approve maintenance-window release policy. |
| **`PR-10`** | **Lack of Hosted Staging Environment:** Cloud-only issues (AWS East US network latency, hosted GoTrue email/SMTP limits, hosted Storage CORS/headers, real TLS) surface only on Production. | Medium | Medium | **Medium** | Emulate full stack locally via Docker Supabase CLI; keep Public Launch `NO-GO / NOT LIVE` and `noindex, nofollow` during initial Production integration so early hosted verification occurs with zero public traffic; keep `SAFEDEV_INQUIRY_MODE=disabled` until verified. | Pre-launch read-only hosted smoke checklist passed while `noindex, nofollow` is active. | Owner accepts single-hosted-project trade-off (already decided `10 Dec 2026`). |

---

## 3. Assumptions, Unverified Items, Blockers & Non-Authorization Boundaries

- **Assumptions:** Severity ratings reflect both pre-launch and post-launch exposure.
- **Unverified Items:** Live state of `gxofiooshytssdgvrwxw` (not inspected).
- **Blockers:** `PR-01`, `PR-02`, `PR-03`, and `PR-08` must have concrete mitigations approved before the first Production migration.
- **Non-Authorization Boundary:** This register authorizes zero mitigations, installs, or Production connections.
