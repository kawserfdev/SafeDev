# SafeDev Technologies — Phase 09 Dynamic Website Data Requirements

- **Date:** 8 December 2026
- **Phase:** 09 — Read-Only Audit + Documentation Only
- **Parent Reference:** [09_Existing_Architecture_Audit.md](./09_Existing_Architecture_Audit.md)

---

## 1. Static vs. Dynamic Content Boundary Principle `[RECOMMENDATION]`

SafeDev Technologies is a focused B2B software engineering consultancy, not a high-churn media publisher. Over-engineering a full page-builder CMS would degrade SSR speed, complicate security, and risk breaking the verified Phase 06 visual baseline.

**Guiding Rule:** Move content to PostgreSQL (Supabase) **only** where operational persistence, editorial publishing workflows, or non-developer updates deliver concrete business value. Keep brand design tokens, core layout structures, legal-review gating, and inactive route feature flags code-governed.

| Content Domain | Current Source `[VERIFIED]` | Target State `[RECOMMENDATION]` | Required for Initial Dev Release? |
| :--- | :--- | :--- | :---: |
| **1. Contact Inquiries** | Non-durable `local-preview` (`src/lib/inquiry/processor.ts:58-60`) | **Database-driven** (`project_inquiries`) | **Yes (Core P0)** |
| **2. Services (Overview + Technical Details)** | `src/content/home-fixtures.ts:62-122` (`PDF_SERVICES`) + `src/content/fixtures.ts:48-259` (`RAW_SERVICE_FIXTURES`) | **Database-driven** (`services`) with static fallback | **Yes (Core P1)** |
| **3. Insights / Articles** | Inactive (`SITE_CONFIG.features.insightsActive: false` at `src/config/site.ts:34`) | **Database-driven** (`insights`), **public `/insights` route stays `404`** until owner activates | **Admin-ready in v1; Public route deferred** |
| **4. Work / Portfolio Entries** | Inactive (`SITE_CONFIG.features.workActive: false` at `src/config/site.ts:33`) | **Database-driven** (`work_projects`) for private draft prep; **public `/work` stays `404`** | **Data prep only; Public route deferred** |
| **5. Testimonials** | None (0px omitted slot; `src/app/services/page.tsx:96`) | **Deferred (No table in v1)** — add only when genuine, owner-cleared client quotes exist | **No (Deferred)** |
| **6. Site-Wide Configurable Content** | `src/config/site.ts`, `src/content/home-fixtures.ts`, `src/content/interior-fixtures.ts` | **Hybrid:** Key operational settings in `site_settings`; core brand copy & layout remain code-governed | **Yes (Core P1 — limited keys)** |
| **7. Navigation & Footer Config** | `src/config/site.ts:39-48`, `src/components/layout/Footer.tsx` | **Keep Static (Code-Governed)** — 4 nav items and 6 service links rarely change; dynamic nav risks broken routes & regression of `QA-06-02` | **No (Keep Static)** |
| **8. `/privacy` Legal Page** | `src/app/privacy/page.tsx:26-30` (`[REVIEW-ONLY PLACEHOLDER]`) | **Keep Static / Version-Controlled** until owner/legal counsel approves final text (`OD-05`) | **Blocked by Owner Legal Approval** |

---

## 2. Detailed Content-Type Specifications

### 2.1 Services & Service Details (`services`)
- **Purpose:** Manage SafeDev's 6 core service offerings (`/services#<anchor>`) and detailed technical service pages (`/services/[slug]`) without requiring code deployments for copy refinements, FAQs, or deliverables updates.
- **Required Fields:** `id` (UUID), `slug` (unique kebab-case), `title` (2–120 chars), `summary` (20–1000 chars), `display_order` (integer `>= 0`), `status` (`draft | published | archived`), `service_number` (e.g., `"01"`–`"06"`).
- **Optional Fields:** `related_pdf_anchors text[]` *(preserves the 6 PDF service anchors and existing many-to-many mappings to the 6 `/services/[slug]` detail slugs; see F06)*, `audience`, `overview_paragraphs` (JSONB string array), `deliverables` (JSONB string array), `delivery_steps` (JSONB string array), `faqs` (JSONB `{question, answer}[]`), `optional_media` (JSONB conceptual diagram spec or `cover_media_id` FK), `is_featured` (boolean), `seo_title`, `seo_description`, `published_at`.
- **Relationships:** Optional FK `cover_media_id -> media_assets(id)`, `updated_by -> admin_profiles(id)`. Referenced softly by `project_inquiries.service_slug`.
- **Service Taxonomy Preservation & Cutover Gate (F06):**
  - Preserve all 6 PDF service anchors (`custom-software-development`, `web-application-development`, `mobile-app-development`, `ai-automation-solutions`, `saas-digital-product-development`, `api-integration-cloud-solutions`), all 6 `/services/[slug]` detail slugs (`custom-software-development`, `web-mobile-applications`, `saas-products`, `ai-workflow-automation`, `cloud-architecture`, `api-integration`), and all existing many-to-many mappings (`web-application-development` & `mobile-app-development` -> `web-mobile-applications`; `api-integration-cloud-solutions` -> `api-integration` & `cloud-architecture`).
  - Keep published slugs and existing `/services` and `/services/[slug]` URLs stable.
  - Require seed parity verification and full Playwright regression tests (`tests/scaffold.spec.ts`) covering all 6 anchors, all 6 detail routes, and their mappings before replacing fixture-backed public rendering in Phase 13.
- **Lifecycle & Deletion (F01):** `draft` -> `published` -> `archived` (soft-archive standard). Hard-delete is **denied by default**; exceptional unused test-draft cleanup is restricted to an audited `super_admin` Server Action.
- **Slug Strategy (F01):** Lowercase ASCII `[a-z0-9-]+`. Published slugs are immutable for `editor`; changing a published slug is restricted to `admin` and `super_admin` with explicit confirmation and a documented redirect plan.
- **SEO Metadata:** `seo_title` (max 70 chars), `seo_description` (max 160 chars); falls back to `title` and `summary`. Global `noindex, nofollow` remains enforced until Gate E authorization.
- **Image/Media Requirements:** Existing service pages use structured conceptual node diagrams (`optional_media`) and collapse cleanly to `0px` when `null` (`src/components/services/ServiceDetailView.tsx:90`). Optional cover media via `media_assets` only when intentionally approved for public exposure (F02).
- **Public Visibility Rules:** Strictly `status = 'published'` only. Draft/archived slugs MUST return HTTP `404` (preserving `tests/scaffold.spec.ts:75-92`).
- **Admin Permissions (Reconciled — F01):**
  - `editor`: May insert `draft` records (`status = 'draft'`), edit content, and publish/unpublish; **cannot** archive, **cannot** hard-delete, and **cannot** change a published slug.
  - `admin` / `super_admin`: Full create/edit/publish, soft-archive (`status = 'archived'`), and published slug changes (with confirmation + redirect plan). Hard-delete is denied by default; exceptional unused test-draft cleanup is restricted to an audited `super_admin` Server Action.
  - `viewer`: Read-only across draft, published, and archived states.
- **Validation Rules:** Strict length bounds, non-empty `title`/`summary`, valid slug regex, sanitized plain text/Markdown (no raw HTML injection).
- **Initial Dev Release:** **Required** (seeded from verified `RAW_SERVICE_FIXTURES` and `PDF_SERVICES` in Phase 10).

### 2.2 Insights / Articles (`insights`)
- **Purpose:** Enable SafeDev to draft, review, and manage technical articles and engineering guides in the Admin Panel in preparation for a future public `/insights` launch.
- **Required Fields:** `id` (UUID), `slug` (unique), `title` (5–160 chars), `excerpt` (20–320 chars), `body_markdown` (non-empty), `status` (`draft | published | archived`), `author_id` (FK `admin_profiles.id`).
- **Optional Fields:** `cover_media_id` (FK `media_assets.id`), `tags` (text array, max 6 tags), `reading_time_minutes` (smallint), `seo_title`, `seo_description`, `published_at`.
- **Relationships:** `author_id -> admin_profiles(id)`, `cover_media_id -> media_assets(id)`.
- **Lifecycle:** `draft` -> `published` -> `archived`.
- **Slug Strategy:** Auto-generated from title on draft creation, editable while `draft`, locked on `published`.
- **SEO Metadata:** `seo_title`, `seo_description`, optional `cover_media_id` for future OG image.
- **Image/Media Requirements:** Optional 16:9 cover image (`WebP`/`PNG`/`JPEG`/`AVIF`, `<= 5 MB` hard cap / `<= 1.5 MB` recommended, mandatory `alt_text`).
- **Public Visibility Rules:** **Public `/insights` route remains inactive (`404`)** (`SITE_CONFIG.features.insightsActive = false`) even if rows have `status = 'published'`, until the owner explicitly authorizes route activation. RLS still restricts `anon` reads strictly to `status = 'published'`.
- **Admin Permissions:** `editor` can create/edit/publish; `admin`/`super_admin` full control + archive; `viewer` read-only.
- **Validation Rules:** Markdown rendered strictly without raw HTML execution.
- **Initial Dev Release:** **Admin CRUD included in Phase 12; public route remains inactive (`404`).**

### 2.3 Work / Portfolio Entries (`work_projects`)
- **Purpose:** Structured database preparation for genuine, client-cleared case studies and portfolio projects.
- **Required Fields:** `id`, `slug`, `title`, `summary`, `status` (`draft | published | archived`), `is_cleared_for_public` (`boolean DEFAULT false` — explicit client/legal clearance guardrail).
- **Optional Fields:** `client_name` (nullable for NDA/anonymized work), `industry`, `problem_statement`, `solution_summary`, `outcomes_summary` (strictly factual, zero fabricated metrics), `tech_stack` (text array), `service_slugs` (text array), `cover_media_id` (FK `media_assets.id`), `display_order`, `seo_title`, `seo_description`, `published_at`.
- **Relationships:** `cover_media_id -> media_assets(id)`, `updated_by -> admin_profiles(id)`.
- **Lifecycle:** `draft` -> `published` (requires `is_cleared_for_public = true` via DB `CHECK` constraint) -> `archived`.
- **Public Visibility Rules:** **Public `/work` route remains inactive (`404`)** (`SITE_CONFIG.features.workActive = false`). RLS enforces `status = 'published' AND is_cleared_for_public = true`.
- **Admin Permissions:** `super_admin` & `admin` can toggle `is_cleared_for_public` and publish; `editor` can draft/edit; `viewer` read-only.
- **Initial Dev Release:** **Data model + Admin draft preparation only; zero fabricated entries seeded; public `/work` stays `404`.**

### 2.4 Testimonials `[RECOMMENDATION — DEFERRED]`
- **Assessment:** No genuine owner-provided client testimonials exist `[VERIFIED]`. Adding an empty table or UI slot violates the strict prohibition against fabricated proof.
- **Decision:** **Omit `testimonials` table from the initial Phase 10 schema.** Add via an additive migration only if cleared client testimonials are supplied later.

### 2.5 Contact Inquiries (`project_inquiries`)
- **Purpose:** Durable, private storage and admin triage of leads submitted through `/contact` (`POST /api/inquiry`).
- **Required Fields:** `id`, `idempotency_key` (unique), `payload_hash` (SHA-256 hex), `name` (2–120), `email` (valid email, `<= 254`), `problem` (15–4000), `status` (`new | in_review | responded | qualified | resolved | spam | archived`), `notification_status` (`pending | sent | failed | not_applicable`).
- **Optional Fields:** `company` (`<= 120`), `service_slug`, `source_origin`, `priority` (`low | normal | high`), `assigned_to` (FK `admin_profiles.id`), `internal_notes`, `notification_attempts`, `notified_at`, `ip_hash` (salted hash), `retention_expires_at`, `archived_at`.
- **Public Visibility Rules:** **STRICTLY PRIVATE — ZERO `anon` `SELECT`/`INSERT`/`UPDATE`/`DELETE` RLS policies.** All public writes occur exclusively through server-side `POST /api/inquiry`.
- **Admin Permissions:** `super_admin` & `admin` full triage/assign/status/archive/delete; `editor` **no access** to PII inquiries; `viewer` blocked by default unless owner approves (`[OWNER DECISION REQUIRED: OD-P09-01]`).
- **Initial Dev Release:** **Required (Core P0).**

### 2.6 Site-Wide Configurable Content (`site_settings`)
- **Purpose:** Manage bounded operational metadata without code redeploys while keeping layout, typography, and brand tokens version-controlled.
- **Bounded Allowlist Keys:** `planned_website_domain` (`safedevtechnologies.com` at `src/config/site.ts:8` -> planned `safedev.technology`), `headquarters_line`, `linkedin_url`, `official_contact_email_display` *(empty until `OD-03`)*, `inquiry_intake_mode` (`local-preview | disabled | live`, server-only), `inquiry_retention_days` *(pending `OD-05`)*.
- **Public Visibility Rules:** Split via `is_public boolean NOT NULL DEFAULT false`. Only `is_public = true` keys are readable by `anon`.
- **Admin Permissions:** `super_admin` and `admin` only (`editor`/`viewer` read-only on public keys).
- **Initial Dev Release:** **Required (Core P1).**

### 2.7 Navigation & Footer Configuration `[RECOMMENDATION — KEEP STATIC]`
- **Evaluation:** `SITE_CONFIG.primaryNav` (`src/config/site.ts:39-44`) has 4 fixed links, and `Footer.tsx` renders those plus `/privacy`, LinkedIn, and the 6 services. Making navigation DB-driven adds latency on every route and risks regressing verified `44px` mobile touch targets (`QA-06-02`). Keep static in code; dynamically pull only the 6 published service names/anchors for the footer list when `services` becomes DB-backed.
