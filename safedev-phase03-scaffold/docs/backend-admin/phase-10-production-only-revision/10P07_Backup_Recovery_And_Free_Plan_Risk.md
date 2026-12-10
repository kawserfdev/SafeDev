# SafeDev Technologies — Phase 10 Backup, Recovery & Free-Plan Risk Assessment

- **Report Date:** 10 December 2026
- **Scope:** Objective evaluation of Supabase Free Plan adequacy for Production (`gxofiooshytssdgvrwxw`, East US / Ohio), backup/PITR limitations, manual export options, restore rehearsal requirements, and unresolved `OD-07` RPO/RTO decisions.
- **Active Application:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`

---

## 1. Evidence Reviewed

- Owner-supplied project metadata (`10 Dec 2026`): `gxofiooshytssdgvrwxw`, East US (Ohio), **Free Plan**.
- Verified official Supabase documentation (`November–December 2026`):
  - `https://supabase.com/docs/guides/platform/backups`
  - `https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore`
  - `https://supabase.com/docs/guides/platform/billing-on-supabase`
  - `https://supabase.com/docs/guides/platform/billing-faq`
- Verified local machine tool: `/opt/homebrew/bin/pg_dump` (`PostgreSQL 17.11 (Homebrew)`).
- `docs/production-readiness/phase-08/08A_Owner_Decision_Register.md` (`OD-07`).

---

## 2. Verified Free Plan Capabilities & Limitations (Official Supabase Docs)

| Capability | Free Plan (Current `gxofiooshytssdgvrwxw`) | Pro Plan (Comparison Reference) | Architectural Impact on SafeDev Production |
| :--- | :---: | :---: | :--- |
| **Automated Daily Backups** | **Not Included** | Included (7-day retention) | **High Risk:** Zero automatic recovery net if a migration or operator error corrupts Production data. |
| **Point-in-Time Recovery (PITR)** | **Not Available** | Available as paid add-on (~2-minute WAL RPO) | **High Risk:** Cannot roll back to the minute before an accidental write or deletion. |
| **Project Inactivity Pausing** | **Subject to Pausing** after inactivity | **No Pausing** | **Operational Risk:** A low-traffic brochure/inquiry site on Free Plan can be paused after inactivity, causing `POST /api/inquiry` and `/admin` outages until manually unpaused. |
| **Storage Object Backups** | **Not Included** in DB backups | **Not Included** in DB backups (DB holds metadata only) | Deleted Storage objects cannot be recovered by restoring a PostgreSQL backup; requires separate off-site media archive. |
| **Manual Logical Export (`pg_dump` / `supabase db dump`)** | **Supported** (owner-initiated) | Supported | Primary available backup mechanism on Free Plan, but **does not** copy Storage files, Auth settings, API keys, Edge Functions, or project settings. |

---

## 3. Adequacy Verdict for Intended Production Use

- **Pre-Launch / Internal Development Phase (`NO-GO / NOT LIVE`):** The Free Plan is **temporarily workable** while public launch is paused and zero live visitor inquiries exist, **provided** manual off-site `pg_dump` snapshots are taken before every Production migration and local tests remain strictly isolated.
- **Live Public Production (`GO-LIVE` with Real Client Inquiries & Admin Operations):** The Free Plan is **NOT recommended for live public Production** without explicit owner risk acceptance, due to: (1) zero automated daily backups, (2) zero PITR, (3) inactivity pausing risk causing silent lead loss, and (4) absence of a hosted staging environment. Upgrading `SafeDev Technologies` to Pro Plan prior to Public Launch (Gate F) is strongly recommended.

---

## 4. Manual Export, Restore Rehearsal & Unresolved RPO/RTO Decisions

- **Manual Export Option (`pg_dump` 17.11 available locally):** Before any owner-authorized Production migration or weekly once live, export schema + data via `pg_dump` (or `supabase db dump` if CLI is later installed) to encrypted off-site storage, recording timestamp and SHA-256 hash. Never store dumps inside the Git repository.
- **Restore Rehearsal Requirement:** An untested backup is not a verified recovery plan. Before Public Launch (Gate F), rehearse restoring a `pg_dump` archive into a clean local PostgreSQL 17 instance and document the steps needed to reconfigure Auth settings, API keys, extensions, and Storage objects (which Supabase docs explicitly confirm are excluded from logical DB restores).
- **Unresolved Owner Decisions (`OD-07`):**
  1. Acceptable **RPO** (Recovery Point Objective — maximum tolerable inquiry/content loss window).
  2. Acceptable **RTO** (Recovery Time Objective — maximum tolerable downtime if paused or corrupted).
  3. Whether to **upgrade `SafeDev Technologies` to Pro Plan before Public Launch** vs. formally accepting Free-plan manual-backup and pausing risks.
  4. Named recovery operator and off-site encrypted backup storage location.

---

## 5. Assumptions, Unverified Items, Risks & Blockers

- **Assumptions:** No zero-data-loss guarantee is claimed under any plan.
- **Unverified Items:** Exact current PostgreSQL version and project settings of `gxofiooshytssdgvrwxw` (not inspected).
- **Blockers:** `OD-07` remains `PENDING_OWNER_DECISION`; pre-migration backup procedure must be agreed before the first Production migration.

---

## 6. Explicit Non-Authorization Boundaries

No backups were executed, no paid upgrades were accepted, and `gxofiooshytssdgvrwxw` was not accessed.
