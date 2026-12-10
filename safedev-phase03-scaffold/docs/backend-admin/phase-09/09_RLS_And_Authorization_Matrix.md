# SafeDev Technologies — Phase 09 RLS & Admin Authorization Matrix

- **Date:** 8 December 2026
- **Phase:** 09 — Read-Only Audit + Documentation Only
- **Execution Status:** **`PROPOSED ONLY — NOT EXECUTED`**

---

## 1. Authentication vs. Authorization Separation `[RECOMMENDATION]`

- **Authentication (Who are you?):** Handled by Supabase Auth (`auth.users`) via email/password (and optional MFA/TOTP recommended for `super_admin` and `admin`). **Public self-registration MUST be disabled** in Supabase Auth settings (`Enable Sign Ups = OFF`).
- **Authorization (What are you allowed to do?):** Enforced in **two independent defense-in-depth layers**:
  1. **Database Layer (PostgreSQL RLS + `private` Helper Functions):** Authoritative source of truth is `public.admin_profiles` (`role`, `is_active`). Never trust `auth.users.raw_user_meta_data` (`user_metadata`) because users can edit it via `supabase.auth.updateUser()`. Never rely on `TO authenticated` alone.
  2. **Application Server Layer (Next.js Server Components, Server Actions & `/api/admin/*`):** Every admin entry point calls `requireAdminRole(["super_admin", ...])`, which verifies `supabase.auth.getUser()` (never `getSession()`) and validates `admin_profiles.is_active === true` and `role`.

---

## 2. Initial Super Admin Provisioning & Account Lifecycle `[RECOMMENDATION]`

### 2.1 Controlled Invite-Only Super Admin Bootstrap (Zero Hardcoded Passwords, Zero Public Signup)
1. **Disable Public Signups:** Confirm `Enable Sign Ups = OFF` in Supabase Auth (`gxofiooshytssdgvrwxw`) prior to bootstrap.
2. **Verified Owner Identity (`[OWNER DECISION REQUIRED]`):** Owner supplies their official verified email address before Phase 10 execution. *(No owner email is invented here.)*
3. **Safe Handling of New vs. Already-Existing Auth Users:**
   - **If email does not exist in `auth.users`:** Invite/create the account via Supabase Dashboard (**Authentication → Users → Invite user**) so the owner sets their own password via time-limited email link (zero hardcoded passwords).
   - **If email already exists in `auth.users`:** Verify the existing `auth.users.id` belongs strictly to the confirmed owner email, confirm email verification status, and do **not** overwrite existing credentials unexpectedly.
4. **Single Controlled Bootstrap Upsert:** Run one idempotent, owner-reviewed SQL bootstrap linking that verified `auth.users.id` into `public.admin_profiles` with `role = 'super_admin'` and `is_active = true` (guarded so no self-role escalation occurs and `user_metadata` is never used for privilege).
5. **Audit Trail & MFA:** Insert an immutable `audit_logs` record (`action = 'bootstrap_super_admin'`, `actor_role = 'system'`, `entity_type = 'admin_profiles'`, `entity_id = <uuid>`). Owner signs in at `/admin/login` and enrolls TOTP MFA (recommended).

### 2.2 Admin Invitation, Suspension & Session Revocation
- **Inviting New Admins (`super_admin` only):** Server Action verifies caller is an active `super_admin`, creates the user via `supabase.auth.admin.inviteUserByEmail()` (server-only secret key), inserts the `admin_profiles` row with the assigned role, and records an `audit_logs` entry.
- **Password Reset:** Standard Supabase PKCE recovery flow (`/admin/reset-password` -> `/admin/auth/callback` -> update password), restricted to active `admin_profiles`.
- **Account Suspension (`super_admin` only):** Sets `admin_profiles.is_active = false, suspended_at = now()`, bans/invalidates the user in Supabase Auth via `supabase.auth.admin.updateUserById(id, { ban_duration: "876000h" })`, and signs out existing sessions (`admin.signOut(jwt)` / refresh token revocation). Because `private.is_active_admin()` checks `is_active = true` on every query, RLS immediately denies all database access even before JWT expiry!
- **Last-Super-Admin Safeguard:** A database trigger blocks demoting or suspending the last active `super_admin`.

---

## 3. Role-Permission Matrix `[RECOMMENDATION]`

| Capability / Resource | `super_admin` | `admin` | `editor` | `viewer` | `anon` (Public) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Admin Panel Login (`/admin`)** | Allow | Allow | Allow | Allow | Deny (`302` -> `/admin/login`) |
| **Dashboard Real Metrics** | Full | Full | Content counts only | Read-only (no PII) | Deny |
| **`project_inquiries` — Read PII** | Read | Read | **Deny** | **Deny** *(unless owner approves)* | **Deny** |
| **`project_inquiries` — Triage / Notes / Assign / Archive** | Full | Full | **Deny** | **Deny** | **Deny** |
| **`project_inquiries` — Hard Delete (Retention/DSAR)** | Allow (audited) | Allow (audited) | **Deny** | **Deny** | **Deny** |
| **`services` — Read Draft/Archived** | Read | Read | Read | Read | **Deny** (Published only) |
| **`services` — Create / Edit / Publish** | Full | Full | Full | **Deny** | **Deny** |
| **`services` — Archive** | Allow | Allow | **Deny** | **Deny** | **Deny** |
| **`insights` — Read Draft/Archived** | Read | Read | Read | Read | **Deny** (Published only; route `404`) |
| **`insights` — Create / Edit / Publish** | Full | Full | Full | **Deny** | **Deny** |
| **`insights` — Archive** | Allow | Allow | **Deny** | **Deny** | **Deny** |
| **`work_projects` — Draft / Edit** | Full | Full | Draft/Edit only | Read | **Deny** |
| **`work_projects` — Toggle `is_cleared_for_public` & Publish** | Allow | Allow | **Deny** | **Deny** | **Deny** (Route `404`) |
| **`media_assets` — Upload / Edit Alt Text** | Full | Full | Full | Read | **Deny** (Public bucket read only) |
| **`media_assets` — Archive / Delete** | Allow | Allow | **Deny** | **Deny** | **Deny** |
| **`site_settings` — Read / Update** | Full | Full | Public keys read | Public keys read | `is_public = true` only |
| **`admin_profiles` — View All / Invite / Change Role / Suspend** | **Full** | Read list only | Own profile only | Own profile only | **Deny** |
| **`audit_logs` — Read** | Full | Read | **Deny** | **Deny** | **Deny** |
| **`audit_logs` — Update / Delete** | **Deny (Immutable)** | **Deny** | **Deny** | **Deny** | **Deny** |

> **Owner Decision Required (`OD-P09-01`):** Confirm whether `viewer` should be blocked from `project_inquiries` PII (recommended default above) or granted read-only inquiry access.

---

## 4. Proposed RLS Helper Functions & Policy Blueprint

> **`PROPOSED ONLY — NOT EXECUTED`**

```sql
-- ============================================================================
-- PROPOSED ONLY — NOT EXECUTED
-- Helper functions in non-exposed `private` schema (SET search_path = '')
-- ============================================================================

CREATE OR REPLACE FUNCTION private.current_admin_role()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT role
  FROM public.admin_profiles
  WHERE id = (SELECT auth.uid())
    AND is_active = true
  LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION private.has_admin_role(allowed_roles text[])
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_profiles
    WHERE id = (SELECT auth.uid())
      AND is_active = true
      AND role = ANY(allowed_roles)
  );
$$;

-- Enable RLS & revoke default wide grants on all 8 tables
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.insights ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.work_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.admin_profiles, public.project_inquiries, public.audit_logs FROM anon;
REVOKE UPDATE, DELETE ON public.audit_logs FROM authenticated;

-- 1. admin_profiles policies (prevent self-role-escalation with USING + WITH CHECK)
CREATE POLICY "admin_profiles_select_self_or_managers"
  ON public.admin_profiles FOR SELECT TO authenticated
  USING (
    id = (SELECT auth.uid())
    OR private.has_admin_role(ARRAY['super_admin', 'admin'])
  );

CREATE POLICY "admin_profiles_update_super_admin_only"
  ON public.admin_profiles FOR UPDATE TO authenticated
  USING (private.has_admin_role(ARRAY['super_admin']))
  WITH CHECK (
    private.has_admin_role(ARRAY['super_admin'])
    AND role IN ('super_admin', 'admin', 'editor', 'viewer')
  );

-- 2. services policies
CREATE POLICY "services_public_select_published"
  ON public.services FOR SELECT TO anon
  USING (status = 'published');

CREATE POLICY "services_admin_select_all"
  ON public.services FOR SELECT TO authenticated
  USING (private.has_admin_role(ARRAY['super_admin', 'admin', 'editor', 'viewer']));

CREATE POLICY "services_editor_insert"
  ON public.services FOR INSERT TO authenticated
  WITH CHECK (
    private.has_admin_role(ARRAY['super_admin', 'admin'])
    OR (private.has_admin_role(ARRAY['editor']) AND status = 'draft')
  );

CREATE POLICY "services_editor_update"
  ON public.services FOR UPDATE TO authenticated
  USING (private.has_admin_role(ARRAY['super_admin', 'admin', 'editor']))
  WITH CHECK (
    private.has_admin_role(ARRAY['super_admin', 'admin'])
    OR (private.has_admin_role(ARRAY['editor']) AND status IN ('draft', 'published'))
  );
-- Note (Finding 01): Hard-delete on `services` is denied by default (no DELETE policy for editor/admin/viewer; soft-archive via status='archived' is standard; unused test-draft cleanup restricted to super_admin via audited Server Action). Changing a published slug is restricted to super_admin/admin via Server Action + trigger.

-- 3. project_inquiries policies (ZERO anon policies!)
CREATE POLICY "inquiries_admin_select"
  ON public.project_inquiries FOR SELECT TO authenticated
  USING (private.has_admin_role(ARRAY['super_admin', 'admin']));

CREATE POLICY "inquiries_admin_update"
  ON public.project_inquiries FOR UPDATE TO authenticated
  USING (private.has_admin_role(ARRAY['super_admin', 'admin']))
  WITH CHECK (
    private.has_admin_role(ARRAY['super_admin', 'admin'])
    AND status IN ('new', 'in_review', 'responded', 'qualified', 'resolved', 'spam', 'archived')
  );

CREATE POLICY "inquiries_admin_delete"
  ON public.project_inquiries FOR DELETE TO authenticated
  USING (private.has_admin_role(ARRAY['super_admin', 'admin']));

-- 4. work_projects policies (enforce is_cleared_for_public on public read & editor update)
CREATE POLICY "work_public_select_cleared_published"
  ON public.work_projects FOR SELECT TO anon
  USING (status = 'published' AND is_cleared_for_public = true);

CREATE POLICY "work_admin_update"
  ON public.work_projects FOR UPDATE TO authenticated
  USING (private.has_admin_role(ARRAY['super_admin', 'admin', 'editor']))
  WITH CHECK (
    private.has_admin_role(ARRAY['super_admin', 'admin'])
    OR (
      private.has_admin_role(ARRAY['editor'])
      AND status = 'draft'
      AND is_cleared_for_public = false
    )
  );

-- 5. site_settings policies
CREATE POLICY "site_settings_public_select"
  ON public.site_settings FOR SELECT TO anon
  USING (is_public = true);

CREATE POLICY "site_settings_admin_update"
  ON public.site_settings FOR UPDATE TO authenticated
  USING (private.has_admin_role(ARRAY['super_admin', 'admin']))
  WITH CHECK (private.has_admin_role(ARRAY['super_admin', 'admin']));

-- 6. audit_logs policies (append-only via server secret key; read-only for admins)
CREATE POLICY "audit_logs_admin_select"
  ON public.audit_logs FOR SELECT TO authenticated
  USING (private.has_admin_role(ARRAY['super_admin', 'admin']));
```

> **Views Policy:** Any future view (e.g., `admin_dashboard_counts`) MUST be defined with `WITH (security_invoker = true)` and `REVOKE ALL ON public.admin_dashboard_counts FROM anon;` so underlying RLS always applies to the querying role.
