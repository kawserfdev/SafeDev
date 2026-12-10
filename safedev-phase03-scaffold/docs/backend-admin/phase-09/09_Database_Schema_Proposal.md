# SafeDev Technologies — Phase 09 Database Schema Proposal

- **Date:** 8 December 2026
- **Phase:** 09 — Read-Only Audit + Documentation Only
- **Planning Target:** Supabase Project Reference `gxofiooshytssdgvrwxw`
- **Execution Status:** **`PROPOSED ONLY — NOT EXECUTED`** (Zero SQL executed; zero migrations created; hosted database untouched)

---

## 1. Schema Scope Justification `[RECOMMENDATION]`

Rather than blindly creating all 12 candidate tables, this blueprint proposes a lean, normalized **8-table schema** tailored to SafeDev Technologies' actual operational scope:

| Candidate Entity | Included? | Architectural Justification |
| :--- | :---: | :--- |
| `admin_profiles` | **Yes** | Links `auth.users(id)` 1:1 to SafeDev's authoritative `role` (`super_admin \| admin \| editor \| viewer`) and `is_active` suspension flag. |
| `admin_roles`, `admin_permissions`, `admin_role_permissions` | **No (Deferred)** | SafeDev has 4 fixed internal roles. Adding 3 dynamic RBAC join tables introduces unnecessary RLS join latency and recursion risk. A strict `CHECK` constraint + `private.has_admin_role()` helper + typed server permission map is simpler, safer, and easily extensible if team size later grows. |
| `services` | **Yes** | Unifies the 6 core PDF services and `/services/[slug]` technical detail records with `draft \| published \| archived` lifecycle. |
| `service_categories` | **No (Omitted)** | SafeDev offers 6 core services (`01`–`06`); a separate category taxonomy adds zero user or admin value. |
| `insights` | **Yes** | Supports admin authoring of technical articles while keeping public `/insights` inactive (`404`) until owner activation. |
| `work_projects` | **Yes (Prep Only)** | Supports private case-study drafting with `is_cleared_for_public` guardrail; public `/work` stays inactive (`404`); zero fabricated rows. |
| `project_inquiries` | **Yes (Core P0)** | Private durable storage for `POST /api/inquiry` with DB-enforced unique `idempotency_key`, `payload_hash`, triage workflow, and retention tracking. |
| `site_settings` | **Yes** | Bounded key-value operational settings split by `is_public` flag. |
| `media_assets` | **Yes** | Metadata registry for Supabase Storage objects (alt text, dimensions, MIME, uploader, soft-archive, orphan detection). |
| `audit_logs` | **Yes** | Immutable append-only security and operational audit trail for admin actions. |

---

## 2. Entity-Relationship Diagram

```mermaid
erDiagram
  AUTH_USERS["auth.users (Supabase Auth)"] ||--o| ADMIN_PROFILES : "1:1 profile"
  ADMIN_PROFILES ||--o{ SERVICES : "updated_by"
  ADMIN_PROFILES ||--o{ INSIGHTS : "author_id"
  ADMIN_PROFILES ||--o{ WORK_PROJECTS : "updated_by"
  ADMIN_PROFILES ||--o{ PROJECT_INQUIRIES : "assigned_to"
  ADMIN_PROFILES ||--o{ SITE_SETTINGS : "updated_by"
  ADMIN_PROFILES ||--o{ MEDIA_ASSETS : "uploaded_by"
  ADMIN_PROFILES ||--o{ AUDIT_LOGS : "actor_id"

  MEDIA_ASSETS ||--o{ SERVICES : "cover_media_id"
  MEDIA_ASSETS ||--o{ INSIGHTS : "cover_media_id"
  MEDIA_ASSETS ||--o{ WORK_PROJECTS : "cover_media_id"

  ADMIN_PROFILES {
    uuid id PK
    text email UK
    text full_name
    text role
    boolean is_active
    timestamptz suspended_at
    timestamptz last_login_at
  }

  SERVICES {
    uuid id PK
    text slug UK
    text pdf_anchor UK
    text service_number
    text title
    text status
    int display_order
    uuid cover_media_id FK
  }

  INSIGHTS {
    uuid id PK
    text slug UK
    text title
    text status
    uuid author_id FK
    uuid cover_media_id FK
    timestamptz published_at
  }

  WORK_PROJECTS {
    uuid id PK
    text slug UK
    text title
    text status
    boolean is_cleared_for_public
    uuid cover_media_id FK
  }

  PROJECT_INQUIRIES {
    uuid id PK
    text idempotency_key UK
    text payload_hash
    text name
    text email
    text service_slug
    text status
    text notification_status
    uuid assigned_to FK
    timestamptz retention_expires_at
  }

  SITE_SETTINGS {
    text key PK
    jsonb value
    boolean is_public
    uuid updated_by FK
  }

  MEDIA_ASSETS {
    uuid id PK
    text bucket_id
    text object_path UK
    text mime_type
    bigint byte_size
    text alt_text
    uuid uploaded_by FK
  }

  AUDIT_LOGS {
    bigint id PK
    uuid actor_id FK
    text actor_role
    text action
    text entity_type
    text entity_id
    jsonb metadata_redacted
    timestamptz created_at
  }
```

---

## 3. Table-by-Table Specifications

### 3.1 `public.admin_profiles`
- **Columns:** `id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE`, `email text NOT NULL UNIQUE`, `full_name text NOT NULL`, `role text NOT NULL CHECK (role IN ('super_admin','admin','editor','viewer'))`, `is_active boolean NOT NULL DEFAULT true`, `suspended_at timestamptz NULL`, `invited_by uuid NULL REFERENCES public.admin_profiles(id) ON DELETE SET NULL`, `last_login_at timestamptz NULL`, `created_at timestamptz NOT NULL DEFAULT now()`, `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Indexes:** `idx_admin_profiles_role_active (role, is_active)`.
- **Deletion/Retention:** Never hard-delete while referenced by `audit_logs` or `insights`; suspend via `is_active = false, suspended_at = now()`.
- **RLS:** Zero `anon` access. Active admins can `SELECT` own profile; `super_admin` can `SELECT`/`UPDATE` all profiles; self-role-escalation blocked by `WITH CHECK` + trigger.

### 3.2 `public.services`
- **Columns:** `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`, `slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')`, `related_pdf_anchors text[] NOT NULL DEFAULT '{}'` *(preserves the 6 PDF service anchors and many-to-many links to the 6 `/services/[slug]` detail slugs; see Finding 06)*, `service_number text NOT NULL CHECK (char_length(service_number) BETWEEN 1 AND 8)`, `title text NOT NULL CHECK (char_length(title) BETWEEN 2 AND 120)`, `summary text NOT NULL CHECK (char_length(summary) BETWEEN 20 AND 1000)`, `audience text NULL`, `overview_paragraphs jsonb NOT NULL DEFAULT '[]'::jsonb`, `deliverables jsonb NOT NULL DEFAULT '[]'::jsonb`, `delivery_steps jsonb NOT NULL DEFAULT '[]'::jsonb`, `faqs jsonb NOT NULL DEFAULT '[]'::jsonb`, `optional_media jsonb NULL`, `cover_media_id uuid NULL REFERENCES public.media_assets(id) ON DELETE SET NULL`, `display_order integer NOT NULL DEFAULT 100 CHECK (display_order >= 0)`, `is_featured boolean NOT NULL DEFAULT false`, `status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived'))`, `seo_title text NULL CHECK (seo_title IS NULL OR char_length(seo_title) <= 70)`, `seo_description text NULL CHECK (seo_description IS NULL OR char_length(seo_description) <= 160)`, `published_at timestamptz NULL`, `updated_by uuid NULL REFERENCES public.admin_profiles(id) ON DELETE SET NULL`, `created_at timestamptz NOT NULL DEFAULT now()`, `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Indexes:** `idx_services_public_order (display_order) WHERE status = 'published'`.
- **Lifecycle & Deletion (Finding 01):** Soft-archive (`status = 'archived'`) by `super_admin`/`admin` only; hard-delete denied by default (unused test-draft cleanup restricted to `super_admin` via audited Server Action). Published slugs are immutable for `editor`.
- **RLS:** `anon` `SELECT` strictly `status = 'published'`; `editor` may insert `draft` and edit/publish content (cannot archive/delete or alter published slug); `super_admin`/`admin` full lifecycle; `viewer` read-only.

### 3.3 `public.insights`
- **Columns:** `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`, `slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')`, `title text NOT NULL CHECK (char_length(title) BETWEEN 5 AND 160)`, `excerpt text NOT NULL CHECK (char_length(excerpt) BETWEEN 20 AND 320)`, `body_markdown text NOT NULL CHECK (char_length(body_markdown) >= 20)`, `tags text[] NOT NULL DEFAULT '{}' CHECK (cardinality(tags) <= 6)`, `reading_time_minutes smallint NULL CHECK (reading_time_minutes IS NULL OR reading_time_minutes BETWEEN 1 AND 120)`, `cover_media_id uuid NULL REFERENCES public.media_assets(id) ON DELETE SET NULL`, `author_id uuid NOT NULL REFERENCES public.admin_profiles(id) ON DELETE RESTRICT`, `status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived'))`, `seo_title text NULL CHECK (seo_title IS NULL OR char_length(seo_title) <= 70)`, `seo_description text NULL CHECK (seo_description IS NULL OR char_length(seo_description) <= 160)`, `published_at timestamptz NULL`, `created_at timestamptz NOT NULL DEFAULT now()`, `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Indexes:** `idx_insights_published_at (published_at DESC) WHERE status = 'published'`.
- **RLS:** `anon` `SELECT` strictly `status = 'published'` (and public `/insights` route stays `404` in app code until activated).

### 3.4 `public.work_projects` (Data Preparation Only)
- **Columns:** `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`, `slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')`, `title text NOT NULL CHECK (char_length(title) BETWEEN 3 AND 140)`, `summary text NOT NULL CHECK (char_length(summary) BETWEEN 20 AND 600)`, `client_name text NULL`, `industry text NULL`, `problem_statement text NULL`, `solution_summary text NULL`, `outcomes_summary text NULL`, `tech_stack text[] NOT NULL DEFAULT '{}'`, `service_slugs text[] NOT NULL DEFAULT '{}'`, `cover_media_id uuid NULL REFERENCES public.media_assets(id) ON DELETE SET NULL`, `display_order integer NOT NULL DEFAULT 100`, `is_cleared_for_public boolean NOT NULL DEFAULT false`, `status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived'))`, `seo_title text NULL`, `seo_description text NULL`, `published_at timestamptz NULL`, `updated_by uuid NULL REFERENCES public.admin_profiles(id) ON DELETE SET NULL`, `created_at timestamptz NOT NULL DEFAULT now()`, `updated_at timestamptz NOT NULL DEFAULT now()`, plus table constraint `CHECK (status <> 'published' OR is_cleared_for_public = true)`.
- **RLS:** `anon` `SELECT` strictly `status = 'published' AND is_cleared_for_public = true`; public `/work` route stays `404`.

### 3.5 `public.project_inquiries` (Core Private Intake)
- **Columns:** `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`, `idempotency_key text NOT NULL UNIQUE CHECK (char_length(idempotency_key) BETWEEN 16 AND 128)`, `payload_hash char(64) NOT NULL CHECK (payload_hash ~ '^[a-f0-9]{64}$')`, `name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 120)`, `email text NOT NULL CHECK (char_length(email) BETWEEN 5 AND 254)`, `company text NULL CHECK (company IS NULL OR char_length(company) <= 120)`, `problem text NOT NULL CHECK (char_length(problem) BETWEEN 15 AND 4000)`, `service_slug text NULL`, `source_origin text NULL`, `status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','in_review','responded','qualified','resolved','spam','archived'))`, `priority text NOT NULL DEFAULT 'normal' CHECK (priority IN ('low','normal','high'))`, `assigned_to uuid NULL REFERENCES public.admin_profiles(id) ON DELETE SET NULL`, `internal_notes text NULL CHECK (internal_notes IS NULL OR char_length(internal_notes) <= 4000)`, `notification_status text NOT NULL DEFAULT 'pending' CHECK (notification_status IN ('pending','sent','failed','not_applicable'))`, `notification_attempts smallint NOT NULL DEFAULT 0 CHECK (notification_attempts >= 0)`, `notified_at timestamptz NULL`, `ip_hash char(64) NULL`, `retention_expires_at timestamptz NULL`, `archived_at timestamptz NULL`, `created_at timestamptz NOT NULL DEFAULT now()`, `updated_at timestamptz NOT NULL DEFAULT now()`.
- **Indexes:** `idx_inquiries_status_created (status, created_at DESC)`, `idx_inquiries_notification_pending (notification_status, created_at) WHERE notification_status IN ('pending','failed')`, `idx_inquiries_retention (retention_expires_at) WHERE retention_expires_at IS NOT NULL`.
- **Idempotency & Duplicate Handling:** `UNIQUE (idempotency_key)` prevents concurrent duplicate inserts; server compares `payload_hash` on conflict (`23505`) -> same hash returns `duplicate-accepted` (`200`), different hash returns `idempotency-conflict` (`409`).
- **Retention & PII Minimization:** Store only fields submitted on `/contact` plus salted `ip_hash` (never raw IP or full User-Agent). `retention_expires_at` populated once owner approves retention window under `OD-05`; supports hard deletion on data-subject deletion request.
- **RLS:** **ZERO `anon` policies.** Only `super_admin` and `admin` can read/update/archive/delete (`viewer` read-only only if owner approves).

### 3.6 `public.site_settings`
- **Columns:** `key text PRIMARY KEY CHECK (key ~ '^[a-z0-9_]{2,64}$')`, `value jsonb NOT NULL`, `description text NOT NULL`, `is_public boolean NOT NULL DEFAULT false`, `updated_by uuid NULL REFERENCES public.admin_profiles(id) ON DELETE SET NULL`, `updated_at timestamptz NOT NULL DEFAULT now()`.
- **RLS:** `anon` `SELECT` strictly `is_public = true`; `super_admin` & `admin` `SELECT`/`UPDATE`.

### 3.7 `public.media_assets`
- **Columns:** `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`, `bucket_id text NOT NULL CHECK (bucket_id IN ('public-media'))`, `object_path text NOT NULL UNIQUE`, `mime_type text NOT NULL CHECK (mime_type IN ('image/webp','image/png','image/jpeg','image/avif'))`, `byte_size bigint NOT NULL CHECK (byte_size > 0 AND byte_size <= 5242880)`, `width integer NULL CHECK (width IS NULL OR width > 0)`, `height integer NULL CHECK (height IS NULL OR height > 0)`, `alt_text text NOT NULL CHECK (char_length(alt_text) BETWEEN 3 AND 250)`, `caption text NULL`, `uploaded_by uuid NOT NULL REFERENCES public.admin_profiles(id) ON DELETE RESTRICT`, `deletion_status text NOT NULL DEFAULT 'active' CHECK (deletion_status IN ('active','pending_storage_delete','storage_delete_failed','deleted'))`, `archived_at timestamptz NULL`, `created_at timestamptz NOT NULL DEFAULT now()`.
- **Security & Non-Atomic Deletion (Findings 02 & 03):** `public-media` holds only intentionally public-approved assets (never draft/private/NDA files). Metadata soft-archive and Storage object deletion are separate non-atomic operations tracked via `deletion_status` with retry and orphan reconciliation.
- **RLS:** `anon` `SELECT` only `deletion_status = 'active' AND archived_at IS NULL` in `public-media`; `super_admin`/`admin`/`editor` insert/update; `super_admin`/`admin` archive/delete.

### 3.8 `public.audit_logs`
- **Columns:** `id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY`, `actor_id uuid NULL REFERENCES public.admin_profiles(id) ON DELETE SET NULL`, `actor_role text NOT NULL`, `action text NOT NULL`, `entity_type text NOT NULL`, `entity_id text NOT NULL`, `summary text NOT NULL`, `metadata_redacted jsonb NOT NULL DEFAULT '{}'::jsonb`, `request_id text NULL`, `created_at timestamptz NOT NULL DEFAULT now()`.
- **Indexes:** `idx_audit_logs_created (created_at DESC)`, `idx_audit_logs_entity (entity_type, entity_id, created_at DESC)`.
- **Immutability:** `UPDATE` and `DELETE` revoked from `anon` and `authenticated`; inserts performed strictly server-side via `SUPABASE_SECRET_KEY`.
- **RLS:** Zero `anon` access; `SELECT` restricted to `super_admin` and `admin`.

---

## 4. Proposed SQL Migration Specification

> **`PROPOSED ONLY — NOT EXECUTED`**  
> Do **not** execute this SQL during Phase 09. It is a reference blueprint for review prior to Phase 10 authorization.

```sql
-- ============================================================================
-- PROPOSED ONLY — NOT EXECUTED
-- SafeDev Technologies — Phase 10 Initial Schema Blueprint (Target: gxofiooshytssdgvrwxw)
-- ============================================================================

CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC;

-- Updated-at trigger function
CREATE OR REPLACE FUNCTION private.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- 1. admin_profiles
CREATE TABLE public.admin_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL UNIQUE,
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 120),
  role text NOT NULL CHECK (role IN ('super_admin', 'admin', 'editor', 'viewer')),
  is_active boolean NOT NULL DEFAULT true,
  suspended_at timestamptz NULL,
  invited_by uuid NULL REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  last_login_at timestamptz NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_admin_profiles_role_active ON public.admin_profiles (role, is_active);

-- 2. media_assets
CREATE TABLE public.media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  bucket_id text NOT NULL CHECK (bucket_id IN ('public-media')),
  object_path text NOT NULL UNIQUE,
  mime_type text NOT NULL CHECK (mime_type IN ('image/webp', 'image/png', 'image/jpeg', 'image/avif')),
  byte_size bigint NOT NULL CHECK (byte_size > 0 AND byte_size <= 5242880),
  width integer NULL CHECK (width IS NULL OR width > 0),
  height integer NULL CHECK (height IS NULL OR height > 0),
  alt_text text NOT NULL CHECK (char_length(alt_text) BETWEEN 3 AND 250),
  caption text NULL,
  uploaded_by uuid NOT NULL REFERENCES public.admin_profiles(id) ON DELETE RESTRICT,
  deletion_status text NOT NULL DEFAULT 'active' CHECK (deletion_status IN ('active', 'pending_storage_delete', 'storage_delete_failed', 'deleted')),
  archived_at timestamptz NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. services (preserves 6 PDF anchors & many-to-many detail slug mapping)
CREATE TABLE public.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  related_pdf_anchors text[] NOT NULL DEFAULT '{}',
  service_number text NOT NULL CHECK (char_length(service_number) BETWEEN 1 AND 8),
  title text NOT NULL CHECK (char_length(title) BETWEEN 2 AND 120),
  summary text NOT NULL CHECK (char_length(summary) BETWEEN 20 AND 1000),
  audience text NULL,
  overview_paragraphs jsonb NOT NULL DEFAULT '[]'::jsonb,
  deliverables jsonb NOT NULL DEFAULT '[]'::jsonb,
  delivery_steps jsonb NOT NULL DEFAULT '[]'::jsonb,
  faqs jsonb NOT NULL DEFAULT '[]'::jsonb,
  optional_media jsonb NULL,
  cover_media_id uuid NULL REFERENCES public.media_assets(id) ON DELETE SET NULL,
  display_order integer NOT NULL DEFAULT 100 CHECK (display_order >= 0),
  is_featured boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  seo_title text NULL CHECK (seo_title IS NULL OR char_length(seo_title) <= 70),
  seo_description text NULL CHECK (seo_description IS NULL OR char_length(seo_description) <= 160),
  published_at timestamptz NULL,
  updated_by uuid NULL REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_services_public_order ON public.services (display_order) WHERE status = 'published';

-- 4. insights
CREATE TABLE public.insights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text NOT NULL CHECK (char_length(title) BETWEEN 5 AND 160),
  excerpt text NOT NULL CHECK (char_length(excerpt) BETWEEN 20 AND 320),
  body_markdown text NOT NULL CHECK (char_length(body_markdown) >= 20),
  tags text[] NOT NULL DEFAULT '{}' CHECK (cardinality(tags) <= 6),
  reading_time_minutes smallint NULL CHECK (reading_time_minutes IS NULL OR reading_time_minutes BETWEEN 1 AND 120),
  cover_media_id uuid NULL REFERENCES public.media_assets(id) ON DELETE SET NULL,
  author_id uuid NOT NULL REFERENCES public.admin_profiles(id) ON DELETE RESTRICT,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  seo_title text NULL CHECK (seo_title IS NULL OR char_length(seo_title) <= 70),
  seo_description text NULL CHECK (seo_description IS NULL OR char_length(seo_description) <= 160),
  published_at timestamptz NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_insights_published_at ON public.insights (published_at DESC) WHERE status = 'published';

-- 5. work_projects (data prep only; public /work route stays inactive 404)
CREATE TABLE public.work_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text NOT NULL CHECK (char_length(title) BETWEEN 3 AND 140),
  summary text NOT NULL CHECK (char_length(summary) BETWEEN 20 AND 600),
  client_name text NULL,
  industry text NULL,
  problem_statement text NULL,
  solution_summary text NULL,
  outcomes_summary text NULL,
  tech_stack text[] NOT NULL DEFAULT '{}',
  service_slugs text[] NOT NULL DEFAULT '{}',
  cover_media_id uuid NULL REFERENCES public.media_assets(id) ON DELETE SET NULL,
  display_order integer NOT NULL DEFAULT 100 CHECK (display_order >= 0),
  is_cleared_for_public boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  seo_title text NULL CHECK (seo_title IS NULL OR char_length(seo_title) <= 70),
  seo_description text NULL CHECK (seo_description IS NULL OR char_length(seo_description) <= 160),
  published_at timestamptz NULL,
  updated_by uuid NULL REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT work_projects_cleared_before_publish CHECK (status <> 'published' OR is_cleared_for_public = true)
);

-- 6. project_inquiries (strictly private — zero anon access)
CREATE TABLE public.project_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  idempotency_key text NOT NULL UNIQUE CHECK (char_length(idempotency_key) BETWEEN 16 AND 128),
  payload_hash char(64) NOT NULL CHECK (payload_hash ~ '^[a-f0-9]{64}$'),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 120),
  email text NOT NULL CHECK (char_length(email) BETWEEN 5 AND 254),
  company text NULL CHECK (company IS NULL OR char_length(company) <= 120),
  problem text NOT NULL CHECK (char_length(problem) BETWEEN 15 AND 4000),
  service_slug text NULL,
  source_origin text NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_review', 'responded', 'qualified', 'resolved', 'spam', 'archived')),
  priority text NOT NULL DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high')),
  assigned_to uuid NULL REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  internal_notes text NULL CHECK (internal_notes IS NULL OR char_length(internal_notes) <= 4000),
  notification_status text NOT NULL DEFAULT 'pending' CHECK (notification_status IN ('pending', 'sent', 'failed', 'not_applicable')),
  notification_attempts smallint NOT NULL DEFAULT 0 CHECK (notification_attempts >= 0),
  notified_at timestamptz NULL,
  ip_hash char(64) NULL CHECK (ip_hash IS NULL OR ip_hash ~ '^[a-f0-9]{64}$'),
  retention_expires_at timestamptz NULL,
  archived_at timestamptz NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_inquiries_status_created ON public.project_inquiries (status, created_at DESC);
CREATE INDEX idx_inquiries_notification_pending ON public.project_inquiries (notification_status, created_at) WHERE notification_status IN ('pending', 'failed');
CREATE INDEX idx_inquiries_retention ON public.project_inquiries (retention_expires_at) WHERE retention_expires_at IS NOT NULL;

-- 7. site_settings
CREATE TABLE public.site_settings (
  key text PRIMARY KEY CHECK (key ~ '^[a-z0-9_]{2,64}$'),
  value jsonb NOT NULL,
  description text NOT NULL,
  is_public boolean NOT NULL DEFAULT false,
  updated_by uuid NULL REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 8. audit_logs (append-only)
CREATE TABLE public.audit_logs (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_id uuid NULL REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  actor_role text NOT NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id text NOT NULL,
  summary text NOT NULL,
  metadata_redacted jsonb NOT NULL DEFAULT '{}'::jsonb,
  request_id text NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_audit_logs_created ON public.audit_logs (created_at DESC);
CREATE INDEX idx_audit_logs_entity ON public.audit_logs (entity_type, entity_id, created_at DESC);
```
