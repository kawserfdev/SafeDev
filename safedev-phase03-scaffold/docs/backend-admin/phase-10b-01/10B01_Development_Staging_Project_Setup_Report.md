# SafeDev Technologies — Phase 10B-01 Development/Staging Project Setup Report

- **Date:** 10 December 2026
- **Phase:** 10B-01 — Development/Staging Supabase Project Setup & Readiness Verification
- **Active Application:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`
- **Provisioning Status:** **`BLOCKED — PROJECT NOT YET CREATED`**
- **Production Project (`gxofiooshytssdgvrwxw`):** **UNTOUCHED / NOT ACCESSED**
- **Phase 10B-02 Status:** **`NOT STARTED`** · **Public Launch:** **`NO-GO / NOT LIVE`**

---

## 1. Verified Facts (Preflight Inspection)

1. **Local Environment Tooling (`[VERIFIED]`):**
   - `which supabase` returned `SUPABASE_CLI_NOT_INSTALLED`.
   - No Supabase MCP connector or authenticated Supabase Dashboard session is available in this execution environment.
   - No `.env*` files or Supabase credentials were read, created, or exposed.
2. **Official Supabase Platform Rules Consulted (`[VERIFIED — December 2026]`):**
   - **Organization-Based Billing (`supabase.com/docs/guides/platform/billing-on-supabase`, `billing-faq`):** Each Supabase organization has a single subscription plan (`Free`, `Pro`, `Team`, or `Enterprise`). Free and paid projects cannot be mixed inside one organization. Under the **Free Plan**, an account is entitled to **2 active free projects** across all organizations where the user is Owner or Admin (paused projects do not count toward the limit). Paid plans incur a fixed monthly subscription fee plus variable usage fees.
   - **Available Regions (`supabase.com/docs/guides/platform/regions`):** Supabase supports both general regions and exact AWS regions, including:
     - **South Asia (Mumbai):** `ap-south-1`
     - **Southeast Asia (Singapore):** `ap-southeast-1`
     - **Northeast Asia (Tokyo):** `ap-northeast-1`
     - **Central EU (Frankfurt):** `eu-central-1`
     - **West EU (Ireland):** `eu-west-1`
     - **East US (North Virginia):** `us-east-1`
     - *(Note from Supabase docs: region selection determines primary data location and is a data-location control, not proof of regulatory compliance.)*
   - **API Key Model (`supabase.com/docs/guides/getting-started/api-keys`, `migrating-to-new-api-keys`):** Supabase is deprecating legacy `anon` and `service_role` JWT keys in early 2027 in favor of `publishable` (`sb_publishable_...`) and `secret` (`sb_secret_...`) keys.

---

## 2. Non-Secret Project Metadata Status

| Metadata Field | Status | Value / Owner Action Required |
| :--- | :---: | :--- |
| **Project Name** | `Recommended` | `safedev-staging` *(suggested; owner confirms during creation)* |
| **Environment Tier** | `Owner-Approved (Concept)` | `development` / `staging` (strictly separate from Production `gxofiooshytssdgvrwxw`) |
| **Project Reference ID** | `Unresolved (Not Created)` | `PENDING OWNER PROVISIONING` |
| **Project URL** | `Unresolved (Not Created)` | `PENDING OWNER PROVISIONING` (`https://<new-dev-ref>.supabase.co`) |
| **Supabase Account** | `Unresolved` | `OWNER CONFIRMATION REQUIRED` (must explicitly confirm intended account; do not reuse unconfirmed prior accounts) |
| **Organization Name** | `Unresolved` | `OWNER CONFIRMATION REQUIRED` (not inspectable without account access; cannot be guessed) |
| **Region** | `Unresolved` | `OWNER CONFIRMATION REQUIRED` (`ap-southeast-1` Singapore was NOT finally approved; owner selects from available AWS regions such as `ap-southeast-1`, `ap-south-1`, `eu-central-1`, or `us-east-1`) |
| **Billing Plan** | `Unresolved` | `OWNER CONFIRMATION REQUIRED` (confirm Free Plan slot availability vs. paid org; zero financial commitment accepted without explicit owner confirmation) |
| **Project Creation Status** | `Blocked` | **NOT CREATED** |
| **Project Health / Readiness** | `Not Verified` | **PENDING CREATION** |

---

## 3. Owner-Executed Trusted Dashboard Creation Procedure `[RECOMMENDATION]`

Because the database password must be entered directly by the owner into the trusted Supabase Dashboard (and never sent in chat or stored in reports), and because this agent has no authenticated Supabase account access:

1. Sign in directly to the intended Supabase account at `https://supabase.com/dashboard` (verify it is the owner's intended account and **not** an unapproved legacy account).
2. Confirm the target **Organization** and verify its **Billing Plan** (confirm whether a Free Plan slot is available under the 2-active-free-project limit, or confirm whether an existing paid organization is intentionally chosen).
3. Click **New Project**:
   - **Name:** `safedev-staging`
   - **Database Password:** Generate a high-entropy password directly in your password manager and paste it only into the Supabase Dashboard form (never into chat, Git, or Markdown).
   - **Region:** Select your explicitly approved exact AWS region (e.g., `ap-southeast-1` Singapore or `ap-south-1` Mumbai — verify alignment with Dhaka operating base and international clients).
4. Wait until project health reports **Healthy / Active**, then record **only non-secret metadata** (Project Name, Project Ref ID, Project URL, Organization Name, Region, Plan) to share back for Phase 10B-01 readiness verification.
5. **Do not** run SQL, create migrations, create users, or create Storage buckets during this step.
