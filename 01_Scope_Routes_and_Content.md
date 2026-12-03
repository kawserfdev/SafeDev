# Phase 01: SafeDev Launch Scope, Routes, Content & Logical Data Model

**Date:** 2026-12-02  
**Role:** Product Strategist, Information Architect & Data Architect (SafeDev)  
**Scope:** Phase 01 — Review-Ready Launch Scope, Route & Content Architecture, Inquiry Contract, and Logical Supabase PostgreSQL Data Model (read-only planning phase; no scaffolding, migrations, Auth, Storage, or deployment)

---

## 1. Phase 01 Verdict (Readiness for Phase 02 Visual Direction)

**Verdict:** `PARTIAL`

**Reason:** Information architecture, core MVP routes, editorial hierarchy, inquiry states, and the logical Supabase data/access contract are complete and ready to guide **Phase 02 visual direction** (original typography, color system, layout grids, and core template wireframes using SafeDev's confirmed copy and clearly labeled architectural substitutes). However, Phase 02 visual design **cannot be finalized or locked** until a small set of owner decisions confirms brand identity assets, launch proof scope, and implementation baseline ownership.

**Minimum Decisions to Move Verdict to `READY`:**
1. **Confirm MVP vs. Conditional Launch Scope:** Approve launching with Core routes (`/`, `/services`, `/services/[slug]`, `/about`, `/contact`, `/privacy`, plus 404 recovery) and specify whether `/work` (case studies) or `/insights` (articles) will have cleared content for Release 1.
2. **Confirm Implementation Baseline Ownership:** Confirm whether SafeDev starts greenfield in `/Users/mhl/Documents/Personal/SafeDev` or reuses visual/structural elements from the separate `/Users/mhl/Documents/ChatGPT/SafeDev` prototype candidates.
3. **Supply Brand Identity Direction:** Provide existing SafeDev logo files (or authorize a clean typographic wordmark for Phase 02) and confirm preferred surface polarity (dark-first vs. light-editorial).

---

## 2. Source Authority, Baseline & Changes from Phase 00

### Confirmed Owner Inputs (Authority)
- **Brand & Mission:** SafeDev is a software engineering partner for startups and established businesses, simplifying technological complexity and scaling secure, maintainable digital products through clean architecture, disciplined delivery, and direct technical collaboration.
- **Vision:** Accelerate business growth and become a reliable, modern, high-quality engineering partner in Bangladesh and abroad.
- **Six Confirmed Capability Areas:** Custom Software Development, Web & Mobile Applications, SaaS Products, AI & Workflow Automation, Cloud Architecture, and API Integration.
- **Four Confirmed Engineering Values:** Technical excellence (clean code, modular architecture, type safety, automated testing); security throughout design and delivery; transparent communication and documented handover; sustainable technology choices.
- **Markets & Claim Governance:** Bangladesh is the domestic market; USA, UK, Canada, Australia, and UAE are international target markets. Copy must **never** imply physical offices, local customer rosters, certifications, or contractual commitments without verified owner support.
- **Database Decision:** Supabase-hosted PostgreSQL is confirmed as the source of truth for SafeDev website data that changes independently of code releases (`safedev-dev` proposed as the dedicated development project; unrelated databases such as Alumni SaaS strictly excluded).

### Material Changes from Phase 00 & Prior Drafts
Reviewed `00_Research_and_Workspace_Brief.md`, `safedev.brand.config.json`, `docs/foundation/PHASE_1_FOUNDATION_BASELINE.md`, and `docs/foundation/ROUTE_AND_MODULE_SCOPE.json` (all read-only):

| Item | Prior Draft / Phase 00 State | Phase 01 Decision / Change | Rationale |
| --- | --- | --- | --- |
| **Research Cross-Copy Provenance** | Phase 00 could not access `/Users/mhl/Documents/ChatGPT/Learnareer/ParadigmaResearchDownload/`. | **Carried forward as verified:** Subsequent owner-reported read-only comparison confirmed identical ZIP hashes across both locations and zero differences across all 72 archived files vs. the extracted copy. | Eliminates cross-copy drift risk (`71/71` manifest entries verified in Phase 00 + `72/72` parity confirmed). |
| **Prototype Candidates Workspace** | Phase 00 saw no prototypes in `/Users/mhl/Documents/Personal/SafeDev`. | `/Users/mhl/Documents/ChatGPT/SafeDev` contains `safedev-website/dist/index.html`, `SafeDev-Website.html`, and `SafeDev-Website-Source.zip`, but remains outside this session's connected folder (`Access denied by sandbox`). | Phase 01 defines a **workspace-neutral route and data contract** until the owner confirms baseline ownership and reuse. |
| **`/insights` & `/insights/[slug]`** | Marked `IN_SCOPE_MVP` in `ROUTE_AND_MODULE_SCOPE.json`. | Changed to **`CONDITIONAL` (`PROPOSED`)** — gated on an approved editorial owner and publishable launch articles. | Prevents launching an empty blog or placeholder articles. |
| **AI & Workflow Automation Route** | Split as `TEMPLATE-007` (`/services/ai-automation`) in `ROUTE_AND_MODULE_SCOPE.json`. | Unified into the single **`Service Detail`** template family at **`/services/ai-workflow-automation`**. | Keeps all six capabilities on one consistent schema, URL convention, and template contract. |
| **`/not-found` Route** | Listed as a route `/not-found` in `ROUTE_AND_MODULE_SCOPE.json`. | Reframed as a **recovery-template label** served with HTTP `404` on any unknown/unpublished path (no standalone public URL needed). | Matches standard web/SEO semantics (`EVD-019`). |
| **Currency (`USD`) & Feature Flags** | `safedev.brand.config.json` lists `estimateCurrency: "USD"`, `enableQuote: false`, `enableQuiz: false`. | `USD` explicitly treated as an **unapproved proposal**; Quote/Pricing and Quiz remain **`DEFERRED`**. | Commercial pricing model and currency require explicit owner approval (`GAP-004`). |
| **Framework, Hosting & Tooling** | `PHASE_1_FOUNDATION_BASELINE.md` proposed Next.js App Router + React + TypeScript + Tailwind CSS. | Treated as **context / open scaffold-phase decision**, not yet owner-approved. | Leaves stack, hosting region, and CI tooling open for the scaffold phase; `$schema` path `./docs/foundation/brand-config.schema.note.json` remains missing. |

### Proposed Defaults & Source Limitations
- **Proposed Launch Defaults (Pending Owner Sign-Off):** English-first (`en`) single-locale launch; Core MVP route set; workspace-neutral SSR + narrow client-island architecture; server-mediated Supabase read/write boundaries.
- **Source Limitations Carried Forward:**
  1. Only `/Users/mhl/Documents/Personal/SafeDev` was inspectable in this session; `/Users/mhl/Documents/ChatGPT/SafeDev` could not be read.
  2. Reference research archive contains `0` packaged screenshot binaries (`GAP-001`), `82/117` reference canonical URLs were unopened (`GAP-003`), interior pages were sampled mostly at `1280×720` (`GAP-009`), and reference form submission, external booking, full accessibility, and Core Web Vitals were unmeasured (`GAP-005`, `GAP-006`, `GAP-007`).
  3. `safedev-dev` Supabase provisioning remains `PENDING` (MCP timed out after 25s, local `supabase` CLI absent, no authorized Dashboard session, no `select 1` connectivity check, and org/region/billing open).

---

## 3. Audience, Positioning, Launch Scope, Navigation & Route Register

### Concise Positioning Line (Proposed)
> **SafeDev is a software engineering partner helping startups and established businesses simplify technological complexity and build secure, maintainable digital products that scale.**

*(Markets served: Bangladesh domestically, and international B2B clients across the USA, UK, Canada, Australia, and the UAE — without implying physical offices, local client rosters, certifications, or contractual commitments.)*

### Target Audience Mapping (Proposed)

| Audience | First Question | Evidence Needed | Likely Next Action |
| --- | --- | --- | --- |
| **Technical Founders & CTOs** *(Startups & scale-ups)* | "Can this team architect and ship a clean, secure v1 or SaaS platform without creating technical debt?" | Concrete architecture/engineering standards, type-safe & tested delivery approach, relevant capability scope (SaaS, web/mobile, AI, cloud), cleared case proof when available. | Inspect `/services/[slug]` → submit scoped project brief via `/contact` or Inquiry Overlay. |
| **Product & Engineering Leaders** *(Growth-stage & established businesses)* | "Can SafeDev integrate cleanly with our existing systems, APIs, and engineering workflow with transparent handover?" | Clear collaboration model, API/cloud/custom-software depth, documented handover & security posture, realistic engineering articles (`/insights` when active). | Review `/services` + `/about` (delivery approach) → initiate technical discovery inquiry on `/contact`. |
| **Operations Decision Makers** *(Established businesses & B2B teams)* | "Can SafeDev automate manual workflows or modernize legacy operations reliably and predictably?" | Plain-language business outcomes, AI & workflow automation capabilities, structured delivery milestones, straightforward way to start a conversation. | Scan `/` → open `/services/ai-workflow-automation` or `/services/custom-software-development` → submit inquiry on `/contact`. |

### Compact First-Release Navigation Tree (Proposed)

Unready, draft, and deferred routes are **excluded** from public navigation, XML sitemaps, and public queries.

- **Default Core Launch Navigation** *(when neither `/work` nor `/insights` is cleared at launch)*:
  - **Header (Inline > `1100px`; Full-Height Accessible Drawer ≤ `1100px`, per `EVD-007`/`EVD-028`):**
    - Brand Mark → `/`
    - `Services` → `/services` *(with direct access to the 6 capability pages)*
    - `About` → `/about`
    - `Contact` → `/contact`
    - Primary CTA Button → `Start a Project` *(opens accessible Inquiry Overlay or navigates to `/contact`)*
  - **Footer:**
    - *Capabilities:* All 6 `/services/[slug]` links
    - *Company:* `/about`, `/contact`
    - *Legal:* `/privacy`
- **Expanded Navigation** *(automatically enabled per family once owner-cleared content is published)*:
  - Add `Work` → `/work` between `Services` and `About` when ≥ 1 owner-cleared case study is published.
  - Add `Insights` → `/insights` between `Work` (or `Services`) and `About` when an editorial owner is assigned and ≥ 1 approved article is published.

### Six Proposed Stable Service Slugs (Single `Service Detail` Template Family)
All six confirmed capabilities share one unified `Service Detail` template (`/services/[slug]`):
1. `/services/custom-software-development` — Custom Software Development
2. `/services/web-mobile-applications` — Web & Mobile Applications
3. `/services/saas-products` — SaaS Products
4. `/services/ai-workflow-automation` — AI & Workflow Automation *(resolves prior `TEMPLATE-007` split)*
5. `/services/cloud-architecture` — Cloud Architecture
6. `/services/api-integration` — API Integration

### Route Register

*Scope Status:* `CORE` | `CONDITIONAL` | `DEFERRED` | `OUT_OF_SCOPE`  
*Approval Status:* `PROPOSED` (all routes await owner sign-off; brand brief capabilities/positioning are `CONFIRMED`)

| Path / Pattern | Audience Job | Nav Placement | Template | Primary Action | Content Source | Evidence ID | Scope Status | Approval Status | Specific Blocker | Index / Canonical Behavior |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | Understand SafeDev's engineering promise, capabilities, and how to engage | Header logo, Footer | `Home` (`TEMPLATE-001`) | Start a project (`/contact` or Inquiry Overlay) | Hybrid: Source chrome + DB published services (and conditional proof) | `EVD-001`, `EVD-002`, `EVD-003` | `CORE` | `PROPOSED` | Brand mark, visual direction, hero media (`GAP-010`) | `index, follow`; self-canonical `/` |
| `/services` | Compare all 6 engineering capabilities and pick the right track | Header, Mobile Drawer, Footer | `Services Hub` (`TEMPLATE-002`) | Open `/services/[slug]` or Start a project | DB `services` (`published`) + Source framing | `EVD-015` | `CORE` | `PROPOSED` | Owner sign-off on 6 service summaries & slugs | `index, follow`; self-canonical `/services` |
| `/services/[slug]` *(6 slugs above)* | Evaluate technical scope, architecture rigor, deliverables, and FAQs for one capability | Services Hub, Footer, Mobile Drawer | `Service Detail` (`TEMPLATE-005` / unified `TEMPLATE-007`) | Submit service-scoped inquiry (prefills `service_slug`) | DB `services` (`published`) + optional related `case_studies` | `EVD-015`, `EVD-025` | `CORE` | `PROPOSED` | Owner-reviewed service copy & FAQs for all 6 slugs | `index, follow`; self-canonical `/services/[slug]`; HTTP `404` on unknown/draft slug |
| `/about` | Verify SafeDev's vision, mission, engineering values, delivery approach, and markets served | Header, Mobile Drawer, Footer | `About` (`TEMPLATE-014`) | Start a project (`/contact`) | Source (or DB-managed later if needed) | `EVD-016` | `CORE` | `PROPOSED` | Founder/team bio & portraits if included (`CONTENT_REPLACEMENT_MATRIX.csv`) | `index, follow`; self-canonical `/about` |
| `/contact` | Submit a scoped project inquiry or reach SafeDev via official channels | Header, Mobile Drawer, Footer, Global CTAs | `Contact` (`TEMPLATE-015`) | Submit Project Inquiry form (persisted to `project_inquiries`) | Source form UI + server intake endpoint (`project_inquiries`) | `EVD-011`, `EVD-012`, `EVD-016` | `CORE` | `PROPOSED` | Official contact email, privacy notice, notification target (`GAP-005`) | `index, follow`; self-canonical `/contact` |
| `/privacy` | Inspect data handling, inquiry retention, and privacy rights | Footer, Inquiry form consent link | `Legal` (`TEMPLATE-017`) | Read policy; return to `/contact` | Source (version-controlled legal copy) | `EVD-016` | `CORE` | `PROPOSED` | Owner-approved legal/privacy copy (`GAP-005`) | `index, follow` (or `noindex` if owner prefers); self-canonical `/privacy` |
| *(Any unknown or unpublished URL)* | Recover gracefully from broken links or unpublished slugs without leaking drafts | None (system error response) | `Not Found` (`TEMPLATE-018` — recovery-template label, not a standalone nav URL) | Return to `/`, `/services`, or `/contact` | Source | `EVD-019` | `CORE` | `PROPOSED` | None | HTTP `404`; `noindex, nofollow`; no canonical tag |
| `/work` | Inspect verified client outcomes and delivered systems | Header & Footer *(only when active)* | `Work Index` (`TEMPLATE-003`) | Open `/work/[slug]` or Start a project | DB `case_studies` (`published`) | `EVD-013`, `EVD-015` | `CONDITIONAL` | `PROPOSED` | Owner-cleared case studies & media rights (`GAP-010`) | Exclude from nav/sitemap & return `404` until active; `index, follow` when active |
| `/work/[slug]` | Review problem, architecture, solution, and verified outcomes of a cleared project | Work Index, Service Detail *(only when active)* | `Case Detail` (`TEMPLATE-004`) | Start a similar project (`/contact`) | DB `case_studies` (`published`) + related `testimonials` | `EVD-015`, `EVD-024` | `CONDITIONAL` | `PROPOSED` | Client confidentiality clearance & verified metrics (`GAP-010`) | `index, follow` when `published`; HTTP `404` on unknown/draft/inactive |
| `/insights` | Read engineering perspectives, architecture guides, and delivery playbooks | Header & Footer *(only when active)* | `Insights Index` (`TEMPLATE-012`) | Open `/insights/[slug]` | DB `insights` (`published`) | `EVD-016` | `CONDITIONAL` | `PROPOSED` | Approved editorial owner + publishable launch articles | Exclude from nav/sitemap & return `404` until active; `index, follow` when active |
| `/insights/[slug]` | Deep-dive technical reading that builds engineering credibility | Insights Index, Related Reading | `Article Detail` (`TEMPLATE-013`) | Related reading or Start a project | DB `insights` (`published`) | `EVD-016`, `EVD-026` | `CONDITIONAL` | `PROPOSED` | Approved editorial owner + publishable launch articles | `index, follow` when `published`; HTTP `404` on unknown/draft/inactive |
| `/pricing` | Explore transparent engagement models or interactive scope estimates | None until activated | `Pricing` (`TEMPLATE-009`) | Estimate scope → Project Inquiry | DB `estimate_rules` (if enabled) | `EVD-008`, `EVD-009`, `EVD-016` | `DEFERRED` | `PROPOSED` | Owner approval of `enableQuote`, pricing rules, and currency (`USD`/`BDT` unapproved; `GAP-004`) | Excluded from nav, sitemap, and public routes |
| *(Quiz Overlay / Flow)* | Interactive 3-step qualification leading to recommended service + inquiry | None until activated | Modal / Overlay (`FLOW-002`) | Complete quiz → prefilled Inquiry | DB `quiz_flows` (if enabled) | `EVD-010` | `DEFERRED` | `PROPOSED` | Owner approval of `enableQuiz` and qualification strategy (`GAP-004`) | Non-routed modal; disabled at launch |
| `/book` | Hand off qualified prospects to an external consultation calendar | None until activated | `Booking Handoff` (`TEMPLATE-010`) | Open external scheduling URL | Source + owner booking URL | `EVD-018` | `DEFERRED` | `PROPOSED` | Owner-provided external scheduling URL (`GAP-005`) | Excluded from nav, sitemap, and public routes |
| `/industries/[slug]` | Sector-specific landing pages for vertical buyers | None until activated | `Industry Detail` (`TEMPLATE-006`) | Service exploration or Project Inquiry | DB (future) | `EVD-015` | `DEFERRED` | `PROPOSED` | Verified vertical domain proof and commercial priority | Excluded from nav, sitemap, and public routes |
| `/locations/[city]` *(City SEO pages)* | Local geographic SEO pages | Excluded | `City Detail` (`TEMPLATE-008`) | N/A | N/A | `EVD-016` | `OUT_OF_SCOPE` | `PROPOSED` | Conflicts with brand claim rule (must not imply physical offices) | Not built |
| `/templates` *(Template Catalog)* | Pre-built website template store | Excluded | `Template Catalog` (`TEMPLATE-011`) | N/A | N/A | `EVD-017` | `OUT_OF_SCOPE` | `PROPOSED` | Off-brief for custom software engineering partner | Not built |

### Unknown / Unpublished Slug Response & Recovery Behavior
- Requesting any non-existent path, unknown `[slug]`, or a record whose status is `draft` or `archived` **must return HTTP `404`** using the `Not Found` recovery template (`TEMPLATE-018`).
- The response must **never** distinguish between "does not exist" and "exists as draft" (prevents slug enumeration).
- Recovery links on the 404 screen point only to active public routes: `/` (Home), `/services` (Capabilities), and `/contact` (Start a Project), plus `/work` only when the Work family is active.

### Key User Journeys
1. **Capability Discovery → Inquiry (Primary):** Land on `/` → read engineering promise & scan 6 capabilities → open `/services/[slug]` → review deliverables, architecture standards, and native `<details>` FAQs → trigger `Start a Project` (prefilling `service_slug`) → submit inquiry via Overlay or `/contact`.
2. **Direct Technical Evaluation:** Land on `/services` or `/about` → verify SafeDev's clean-architecture values, security posture, and handover discipline → navigate to `/contact` → submit project brief.
3. **Conditional Proof Journey (when `/work` is active):** Scan progressive-reveal `ProjectHighlights` on `/` (`EVD-013`, starting at 4 cards when ≥ 4 exist) → open `/work/[slug]` → inspect verified architecture/outcomes → start a similar project via `/contact`.
4. **Mobile Navigation & Recovery:** Open full-height mobile drawer at `≤ 1100px` (`EVD-007`, `EVD-028`) with focus trap and `Escape` dismissal restoring focus to the toggle; land on an invalid URL → receive HTTP `404` recovery links (`EVD-019`).

---

## 4. Page Content, Media Inventory, Proof Rules & Inquiry Flow

### Homepage Editorial Outline (`/`, `TEMPLATE-001`)
1. **Hero (Engineering Promise):** Media-led, high-contrast opening (`EVD-001`, `EVD-003`) with a static semantic `H1` stating SafeDev's partnership promise, concise subcopy covering domestic & international engineering reach, primary CTA (`Start a Project`), secondary CTA (`Explore Capabilities`), and an original SafeDev product/architecture visual composition.
2. **Proof Band (Conditional — Owner-Cleared Only):**
   - *When `/work` or testimonials are cleared:* Progressive-reveal featured work grid (`EVD-013`, up to 4 initial cards) and/or verified client quotes.
   - *Default Fallback when neither `/work` nor `/insights` can launch:* Replace client proof with an **Engineering Standards & Delivery Rigor** band highlighting SafeDev's four confirmed values (clean modular code & automated testing, security by design, transparent documented handover, sustainable technology choices) paired with clearly labeled conceptual architecture diagrams — **never** fake client logos, metrics, or placeholder case studies.
3. **Core Capabilities (6 Services):** Scannable grid/list of all 6 confirmed capabilities pulling live summaries from `services` (`published`), each linking to `/services/[slug]`.
4. **Delivery Approach & Collaboration:** Structured 3–4 step technical collaboration flow (Discovery & Architecture → Iterative Engineering & QA → Security & Handover → Ongoing Scale) reinforcing direct technical collaboration.
5. **Insights Preview (Conditional):** Shown only when `/insights` has ≥ 1 published article; otherwise omitted cleanly with zero empty chrome.
6. **Closing Project Inquiry CTA & Footer:** Direct invitation to discuss a project (opening Inquiry Overlay or `/contact`), followed by structured footer navigation, official contact route, and `/privacy`.

### Brief Module Order for Core Templates
- **`Services Hub` (`/services`):** Breadcrumb Hero → 6-Capability Directory Grid (DB-backed) → Engagement & Engineering Standards Strip → Closing Inquiry CTA.
- **`Service Detail` (`/services/[slug]`):** Breadcrumb Hero + Capability Summary → Who It's For & Operational Problems Solved → Architecture, Security & Deliverables → Delivery Process → Related Cleared Case Studies *(conditional, omitted if none)* → Native `<details>` FAQ (`EVD-025`) → Service-Scoped Inquiry CTA.
- **`About` (`/about`):** Editorial Hero (Vision & Mission) → Four Engineering Values → How We Collaborate & Hand Over → Markets Served (Bangladesh + international targets, strictly compliant with claim rules) → Optional Verified Leadership/Team Block *(owner-supplied only)* → Closing Inquiry CTA.
- **`Contact` (`/contact`):** Concise Hero → Two-Column Layout: Validated Project Inquiry Form + Direct Official Channels & Response Expectations → Privacy Notice Link → Optional External Booking Card *(deferred until URL supplied)*.
- **`Privacy` (`/privacy`):** Breadcrumb Hero → Versioned Legal/Privacy Policy Body (data collected, inquiry retention, contact for deletion requests) → Footer.
- **`Not Found` (HTTP `404`):** Clear 404 Heading → Brief Recovery Message → Active Route Links (`/`, `/services`, `/contact`).

### Content & Media Asset Inventory

| Asset / Content Slot | Surface | Owner | Source | Rights / Evidence Requirement | Fallback |
| --- | --- | --- | --- | --- | --- |
| **SafeDev Brand Mark (SVG/PNG)** | Header, Footer, OG Meta | SafeDev Owner | Owner-supplied brand files | Confirmed brand ownership (`GAP-010`) | Clean typographic `SafeDev` wordmark for Phase 02 review only |
| **Hero Architecture / Product Visual** | `/` Hero | SafeDev Design / Product | Original SafeDev composition or licensed visual | 100% original or licensed; zero reference reuse (`12-brand-governance/BRAND_ADAPTATION_GUIDELINES.md`) | Original geometric/system-architecture illustration clearly marked as conceptual |
| **6 Capability Descriptions & FAQs** | `/`, `/services`, `/services/[slug]` | SafeDev Engineering | Authored from confirmed brief → DB `services` | Owner technical accuracy review; no unverified SLA/certification claims | Initial draft copy authored from confirmed 6 capabilities for owner review |
| **Engineering Values & Delivery Copy** | `/`, `/about` | SafeDev Leadership | Confirmed Phase 00 brief → Source | Aligned with confirmed vision, mission, values, and market rules | Confirmed brief statements ready now |
| **Case Study Narratives & Media** | `/`, `/work`, `/work/[slug]` | SafeDev Delivery / Owner | Cleared client engagements → DB `case_studies` | Explicit client permission, verified outcomes, cleared screenshots/media (`GAP-010`) | **Omit `/work` family at launch**; show Engineering Standards band on `/` |
| **Client Testimonials** | `/`, `/work`, `/services/[slug]` | SafeDev Owner | Verified clients → DB `testimonials` | Written attribution consent for name, role, company, and quote | Omit testimonial block cleanly |
| **Engineering Articles** | `/insights`, `/insights/[slug]` | SafeDev Engineering | Technical authors → DB `insights` | Assigned editorial owner + technical review | **Omit `/insights` family at launch** |
| **Privacy Policy & Consent Text** | `/privacy`, Inquiry Form | SafeDev Legal / Owner | Legal review → Source | Applicable privacy/data-handling compliance (`GAP-005`) | **Launch blocker** for public inquiry intake (must be supplied before live intake) |
| **Official Contact Email & Channels** | `/contact`, Footer | SafeDev Operations | Owner-confirmed business inbox | Verified owned domain/inbox (`GAP-005`) | Hold public launch or keep in private preview until confirmed |

### Proof & Publication Rules
1. **Zero Invented Proof:** Never fabricate client names, logos, metrics, ratings, testimonials, office addresses, or certifications (`12-brand-governance/CONTENT_REPLACEMENT_MATRIX.csv`).
2. **Conceptual vs. Client Proof Separation:** Any illustrative architecture diagram or conceptual UI frame used to explain a capability must be visually and textually labeled as a **conceptual example**, never presented as a client project.
3. **Strict Publication Gating:** Only records with `status = 'published'` (and `published_at <= now()` if scheduled) appear in public queries, navigation counts, or XML sitemaps. Draft, archived, and deferred families return HTTP `404` and are excluded from public navigation.

### Project Inquiry Flow Specification (`/contact` + Optional Global Inquiry Overlay)
- **Destination & Shortcut:** `/contact` is the canonical, bookmarkable inquiry destination. A global accessible **Inquiry Overlay/Drawer** (triggered by header/page `Start a Project` CTAs, with full keyboard focus trap, `Escape` close, and mobile zero-overflow layout fixing `EVD-012`) may act as a low-friction shortcut carrying optional context (`service_slug`, `source_route`).
- **Default Fields:**
  - `full_name` (text, **required**)
  - `work_email` (email, **required**)
  - `company` (text, *optional*)
  - `service_slug` (select / hidden prefill from `/services/[slug]`, *optional*, defaults to `"general-inquiry"`)
  - `project_summary` (textarea, **required**, min/max length enforced)
  - `target_timeline` (select: e.g., Immediate / 1–3 months / Exploring, *optional*)
  - `consent_accepted` (checkbox, **required** when privacy notice is active, linked to `/privacy`)
  - Anti-abuse fields: hidden honeypot field + server-verified challenge token (e.g., Turnstile) + client-generated `idempotency_key` (UUID per form session).
- **Visitor State Machine:**
  1. **`idle`:** Clean form with prefilled `service_slug` context if opened from a service page.
  2. **`validation`:** Inline accessible field errors (`aria-invalid`, `aria-describedby`) on client blur/submit AND authoritative server-side validation error mapping; focus moves to first invalid field.
  3. **`submitting`:** Submit button disabled with `aria-busy="true"` and progress label; inputs locked to prevent double-submit.
  4. **`accepted`:** Shown **only after** the server endpoint confirms the inquiry row is durably stored in `project_inquiries`. Displays confirmation reference, expected follow-up window (once owner-confirmed), and option to return to browsing.
  5. **`failed`:** Shown on network/server/validation error; preserves all entered form values, never claims submission succeeded, and displays an actionable error message (plus fallback official email if configured).
  6. **`retry`:** Re-enables submission reusing the same `idempotency_key` so retries after ambiguous network timeouts do not create duplicate database rows.
- **Owner Decisions Required for Intake:** Official contact email, privacy notice & consent wording, inquiry retention period (e.g., 12–24 months), notification destination (email/webhook/Slack), and follow-up owner/SLA.
- **Launch Fallback if Contact/Form Prerequisites Are Missing:** Do **not** publish a broken form, mock success screen, or unapproved personal email. If official contact email and privacy notice are unresolved at launch time, keep the site in gated preview/staging until those two prerequisites are supplied.
- **Booking (`/book`):** Remains `DEFERRED` until the owner provides an authorized external scheduling URL (`EVD-018`).

---

## 5. Supabase Logical Data & Access Matrix, Verification & Readiness

### Logical Data & Access Matrix (Workspace-Neutral Contract)

*Note: Table names and fields below are a logical contract for Phase 01 review; no SQL migrations are created in this phase.*

| Entity / Candidate | Purpose | Route(s) | Owner & Edit Cadence | Storage Boundary | Core Fields & Relationships | Publication Lifecycle | Reader / Writer Roles | Fallback | Activation Dependency |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **`services`** *(CORE)* | Manage 6 core capabilities, summaries, deliverables, and FAQs without code redeploy | `/`, `/services`, `/services/[slug]` | SafeDev Engineering; quarterly or on offer change | Supabase PostgreSQL | `id` (uuid PK), `slug` (unique text), `title`, `summary`, `body_md`, `deliverables_json`, `faqs_json`, `display_order`, `is_featured`, `status`, `published_at`, `updated_at` | `draft` → `published` → `archived` | Public read: `published` only (via server or `anon` RLS); Write: server/editorial only | Stale cached render on transient error; `404` on unknown/draft slug | Owner sign-off on 6 service slugs & copy |
| **`case_studies`** *(CONDITIONAL)* | Verified client work & technical outcomes | `/`, `/work`, `/work/[slug]`, `/services/[slug]` | SafeDev Delivery / Owner; per cleared project | Supabase PostgreSQL | `id` (uuid PK), `slug` (unique text), `title`, `client_label`, `summary`, `challenge_md`, `solution_md`, `outcomes_json`, `media_refs_json`, `display_order`, `is_featured`, `status`, `published_at`, `updated_at`; M:N join `case_study_services(case_study_id, service_id)` | `draft` → `published` → `archived` | Public read: `published` only; Write: server/editorial only | Omit `/work` nav & Home proof band when 0 published; `404` on inactive/draft | Owner-cleared case proof & media rights (`GAP-010`) |
| **`testimonials`** *(CONDITIONAL)* | Verified client attribution quotes | `/`, `/work/[slug]`, `/services/[slug]` | SafeDev Owner; per cleared quote | Supabase PostgreSQL | `id` (uuid PK), `quote_text`, `author_name`, `author_role`, `company_name`, `case_study_id` (nullable FK), `service_id` (nullable FK), `display_order`, `is_featured`, `status`, `published_at` | `draft` → `published` → `archived` | Public read: `published` only; Write: server/editorial only | Omit testimonial block cleanly when 0 published | Written client attribution consent (`GAP-010`) |
| **`insights`** *(CONDITIONAL)* | Engineering articles & technical guides | `/`, `/insights`, `/insights/[slug]` | SafeDev Engineering; monthly/ongoing | Supabase PostgreSQL | `id` (uuid PK), `slug` (unique text), `title`, `excerpt`, `body_md`, `author_display_name`, `reading_time_min`, `service_id` (nullable FK), `faqs_json`, `is_featured`, `status`, `published_at`, `updated_at` | `draft` → `published` → `archived` | Public read: `published` only; Write: server/editorial only | Omit `/insights` nav & Home preview when 0 published; `404` on inactive/draft | Approved editorial owner + launch articles |
| **`project_inquiries`** *(CORE — Private Operational)* | Store validated prospect inquiries securely | `/contact`, Inquiry Overlay | Submitted by visitors; triaged by SafeDev Operations | Supabase PostgreSQL (private table, never exposed to public reads) | `id` (uuid PK), `idempotency_key` (unique uuid), `full_name`, `work_email`, `company`, `service_slug` (nullable text), `source_route`, `project_summary`, `target_timeline`, `consent_accepted` (bool), `consent_version`, `triage_status` (`new`/`reviewed`/`archived`), `notification_status` (`pending`/`sent`/`failed`), `created_at`, `retention_until` | Operational record (`new` → `reviewed` → `archived` → purged at retention expiry) | **Zero public reads**; Insert via validated server boundary only (`sb_secret_...`); Read/Update: internal server/admin only | Show retryable form error on DB failure; never show false acceptance | Official contact email, privacy notice, retention policy, notification target (`GAP-005`) |
| **`estimate_rules` & `quiz_flows`** *(DEFERRED)* | Pricing tiers & qualification branching | `/pricing`, Quiz modal | SafeDev Commercial Owner | Deferred (Supabase PostgreSQL only if approved) | Not modeled in Phase 01 (blocked on commercial business rules) | `draft` → `published` → `archived` | Public read active rules only if enabled | Feature flags disabled (`enableQuote: false`, `enableQuiz: false`) | Owner approval of commercial pricing, currency, and quiz logic (`GAP-004`) |
| **Static UI, Chrome & Config** *(CORE — Source)* | Nav labels, layout primitives, design tokens, 404 copy, legal framing, feature flags | All routes | SafeDev Engineering (Git PRs) | Source code (no DB) | Static TypeScript/JSON modules & CSS tokens | Versioned via Git | Public static bundle (zero secrets) | Always available in app bundle | Phase 02/03 visual & scaffold setup |

### Lifecycle, Slug Stability, Ordering, Caching & Error Handling
- **Draft / Publish / Unpublish:** Editorial records use `status IN ('draft', 'published', 'archived')`. Unpublishing flips `status` to `'archived'` or `'draft'`, immediately removing the record from public queries and returning HTTP `404` on direct visits.
- **Stable Slugs:** Published slugs are immutable by default. If a published slug must change later, maintain a lightweight `slug_redirects(old_path, new_path, status_code)` table or route config so search equity is preserved.
- **Ordering & Featured Listings:** Public lists sort by `is_featured DESC, display_order ASC, published_at DESC`.
- **Cache & Revalidation (No Redeploy Needed):** Public SSR pages use short TTL revalidation (e.g., `60–300s` ISR/stale-while-revalidate) paired with an authenticated on-demand revalidation webhook/tag trigger when content is published or edited, ensuring DB updates go live without redeploying code.
- **Empty & Transient Error Behavior:**
  - *Empty published table:* Hide conditional sections (`/work`, `/insights`, testimonials) cleanly without empty placeholders; if `services` returns empty unexpectedly, log an alert and render a clean degraded fallback linking to `/contact`.
  - *Transient DB error:* Serve last valid cached SSR page (`stale-while-revalidate`) if available; otherwise render a calm, branded degraded state without leaking stack traces or database error strings.

### Recommended Public Read Path & Least-Privilege Security Contract
Grounded in [Securing your API](https://supabase.com/docs/guides/api/securing-your-api) and [API keys](https://supabase.com/docs/guides/getting-started/api-keys) (re-verify latest docs before implementation):

1. **Are Browser Reads via Supabase Data API Needed?** **No.** SafeDev's public pages are SSR/editorial marketing routes. Routing public content reads through the application's server layer avoids exposing direct browser-to-database queries and simplifies caching.
   - *Preferred Pattern:* Keep the PostgREST Data API **disabled** if no browser client ever queries Supabase directly, and use least-privilege server-side reads with explicit `status = 'published'` filters.
   - *Alternative Pattern (if Data API is enabled):* Disable "Automatically expose new tables", revoke default `public` schema grants (`alter default privileges for role postgres in schema public revoke all ...`), expose only deliberate read views/tables in a dedicated `api` schema with explicit `GRANT SELECT TO anon`, and enforce `RLS` policies (`using (status = 'published')`).
2. **Inquiry Write Boundary & Operational Protections:**
   - Keep `project_inquiries` completely unreachable from `anon` and `authenticated` roles (`REVOKE ALL`).
   - Route submissions exclusively through a validated server endpoint (or Edge Function) using server-only credentials (`sb_secret_...`).
   - Enforce: (a) strict schema/length/email validation, (b) IP rate limiting + honeypot/bot challenge, (c) duplicate suppression via unique `idempotency_key` (returning idempotent `accepted` on safe retries within the window), (d) explicit `retention_until` timestamp per owner policy, and (e) **decoupled notifications** — persist the inquiry row first, then send email/webhook notification; if notification fails, keep the saved row, mark `notification_status = 'failed'`, and alert/retry asynchronously without losing the lead.
3. **Key Hygiene & Deferred Choices:** Keep database connection strings and `sb_secret_...` keys strictly server-side (never in client bundles, source control, or logs; note legacy `anon`/`service_role` JWTs are scheduled for deprecation in early 2027). Choice of Admin UI, Supabase Auth, and file/media Storage remains **deferred** until editorial workflows are scoped.

### Planned Verification Checklist (For Schema & Integration Phases)
Before any production launch, automated integration tests against `safedev-dev` must prove:
1. **Public Read Pass:** Published rows in `services` (and active conditional tables) return expected public fields only.
2. **Draft & Archived Isolation:** Anonymous/public queries return `0` rows for `draft` and `archived` records, and detail routes return HTTP `404`.
3. **Forbidden Anonymous Editorial Writes:** Direct `INSERT`, `UPDATE`, and `DELETE` attempts as `anon` on all content tables fail with permission/RLS denial (`42501` or policy rejection).
4. **Private Inquiry Isolation:** `anon` and non-admin roles receive permission denial / `0` rows on `SELECT`, `UPDATE`, and `DELETE` against `project_inquiries`.
5. **Intended Inquiry Insertion Path:** Valid payloads persist via the server boundary and return `accepted`; invalid/honeypot/rate-limited payloads reject cleanly; duplicate `idempotency_key` does not create duplicate rows; simulated notification failure preserves the persisted inquiry with `notification_status = 'failed'`.

### Supabase Project Readiness Status
- **Status:** `PENDING` (unchanged from Phase 00; read-only planning phase).
- **Proposed Project:** `safedev-dev` (dedicated SafeDev development project; Alumni SaaS and all unrelated databases strictly excluded).
- **Open Implementation Dependencies:** Target Supabase organization, region selection (`ap-southeast-1` Singapore recommended; `ap-south-1` Mumbai alternative), billing agreement for any nonzero cost, restoring CLI/MCP/Dashboard access (Phase 00 recorded 25s MCP timeout, missing local `supabase` CLI, no Dashboard session), and running a separate read-only PostgreSQL `select 1` connectivity check once provisioned.

---

## 6. Evidence Traceability & Prioritized Owner Decisions

### Evidence Traceability Table

| SafeDev Decision | Evidence ID & Package Path | Reference Status | Reference Limitation Changing SafeDev Design |
| --- | --- | --- | --- |
| Media-led editorial hero & proof-before-detail cadence on `/` | `EVD-001`, `EVD-002`, `EVD-003` (`RESEARCH_EVIDENCE_LEDGER.csv`, `02-visual-research/HOMEPAGE_SECTION_BLUEPRINT.md`) | `EVD-001/003`: `OBSERVED`; `EVD-002`: `VERIFIED` | `0` packaged screenshot binaries (`GAP-001`) and `EVD-002` duplicate video IDs → SafeDev designs an original visual system with unique DOM IDs and static semantic `H1`. |
| Conditional progressive-reveal work grid (`/work`, Home proof) | `EVD-013` (`RESEARCH_EVIDENCE_LEDGER.csv`, `02-visual-research/HOMEPAGE_SECTION_BLUEPRINT.md`) | `VERIFIED` (`1440×900`) | Hover timing & end-of-list untested; requires real proof (`GAP-010`) → SafeDev gates `/work` on cleared proof and uses keyboard/touch-accessible cards. |
| Unified 6-service detail architecture, Insights, About, Contact, Legal; exclude City & Catalog | `EVD-015`, `EVD-016`, `EVD-017`, `EVD-025`, `EVD-026` (`01-discovery/PAGE_TEMPLATE_CLASSIFICATION.md`, `01-discovery/ROUTE_INVENTORY.json`) | `EVD-015/016/017/025`: `VERIFIED`; `EVD-026`: `OBSERVED` | `82/117` reference pages unopened (`GAP-003`) & interior mobile views unsampled (`GAP-009`) → SafeDev consolidates AI into `/services/[slug]`, excludes `TEMPLATE-008`/`011`, and enforces mobile QA on all interior templates. |
| Accessible mobile drawer & responsive breakpoints (`1100` / `760` / `320` px floor) | `EVD-004`, `EVD-007`, `EVD-028` (`06-navigation/NAVIGATION_ARCHITECTURE.md`, `08-responsive/BREAKPOINT_REGISTRY.json`) | `VERIFIED` | Full modal focus trap untested (`GAP-006`); `320px` overflowed `265px` container (`EVD-004`) → SafeDev specifies strict focus trapping and zero-overflow `320px` QA gate. |
| Defer Quote Builder & Qualification Quiz | `EVD-008`, `EVD-009`, `EVD-010` (`07-functional-research/INTERACTION_FLOWS.json`, `07-functional-research/USER_JOURNEYS.md`) | `VERIFIED` (`1440×900`) | Only partial states tested, divergent base prices, rolling-digit AX noise (`GAP-004`, `GAP-006`) → Deferred until SafeDev approves commercial rules & currency. |
| Primary Project Inquiry flow (`/contact` + Overlay) & Deferred `/book` | `EVD-011`, `EVD-012`, `EVD-018` (`07-functional-research/FORM_STATE_SPECIFICATIONS.md`, `07-functional-research/INTERACTION_FLOWS.json`) | `VERIFIED` | Zero live submissions tested (`GAP-005`), mobile dialog had horizontal scrollbar (`EVD-012`), consent checkbox lacked `required` → SafeDev defines full 6-state machine, server validation, and zero-overflow mobile modal. |
| HTTP `404` recovery behavior & SEO/A11y/Perf targets | `EVD-019`, `EVD-022` (`10-technical-analysis/ACCESSIBILITY_AUDIT.md`, `PERFORMANCE_REPORT.md`, `TECHNICAL_SEO_REPORT.md`) | `EVD-019`: `OBSERVED`; `EVD-022`: `VERIFIED` | Reference HTTP 404 status and Core Web Vitals unmeasured (`GAP-007`, `GAP-008`) → SafeDev mandates real HTTP `404`, dynamic DB-driven sitemap, WCAG 2.2 AA, and `LCP ≤ 2.5s / INP ≤ 200ms / CLS ≤ 0.1`. |

### Prioritized Owner Decisions

#### A. Launch-Blocking Decisions (Required for Phase 02 Lock, Scaffolding, or Release 1)

| Decision | Proposed default | Needed by | Consequence if unresolved |
| --- | --- | --- | --- |
| **1. Implementation baseline & workspace root** | Greenfield build in `/Users/mhl/Documents/Personal/SafeDev` (workspace-neutral contract until confirmed) | Before Phase 02 lock / Scaffold | Risk of duplicating or discarding work in `/Users/mhl/Documents/ChatGPT/SafeDev` (`safedev-website/`, `SafeDev-Website.html`, `SafeDev-Website-Source.zip`). |
| **2. Brand identity assets & visual polarity** | Clean typographic wordmark for Phase 02 review; dark-first or light-editorial polarity to be confirmed | Before Phase 02 visual direction lock | Visual design system, tokens, and final hero/page compositions cannot be approved. |
| **3. Release 1 status of `/work` and `/insights`** | Launch Core routes only; exclude `/work` and `/insights` from nav/sitemap until cleared proof & editorial owner exist | Before Phase 02 lock | Unclear whether Phase 02 must design live proof/article templates now or defer them to a later release. |
| **4. Official contact email, privacy policy, retention & notification target** | `/contact` + Inquiry Overlay writing to private `project_inquiries` with server validation and privacy link | Before Intake Integration & Public Launch | Public inquiry form cannot legally or operationally launch (site must stay in private preview). |
| **5. Supabase `safedev-dev` org, region & billing** | Dedicated `safedev-dev` in `ap-southeast-1` (Singapore), zero-cost free tier unless nonzero cost approved | Before Schema & Backend Integration | Database migrations, RLS policies, and connectivity verification (`select 1`) remain blocked. |
| **6. Framework, hosting & launch locale** | Next.js App Router + TypeScript + Tailwind CSS; English-first (`en`) | Before Scaffold Phase | Cannot initialize repository, CI/QA pipeline, or SSR/revalidation wiring. |

#### B. Later / Optional Feature Decisions (Do Not Block Core Launch)

| Decision | Proposed default | Needed by | Consequence if unresolved |
| --- | --- | --- | --- |
| **7. Quote Builder (`/pricing`), currency & Quiz** | `DEFERRED` (`enableQuote: false`, `enableQuiz: false`; prior `USD` treated as unapproved) | Only if commercial estimation enters scope | Remains cleanly excluded from Release 1 with zero impact on Core launch. |
| **8. External Booking Handoff (`/book`)** | `DEFERRED` (no `/book` route until owner provides scheduling URL) | Only if direct calendar booking is wanted | Visitors use `/contact` and Inquiry Overlay instead. |
| **9. Editorial Admin UI, Auth & Media Storage** | Deferred (initial content managed via controlled SQL/seed or scoped workflow) | Before ongoing self-serve content publishing | Engineering manages initial DB content updates until editorial workflow is scoped. |
| **10. Industry Vertical Pages (`/industries/[slug]`)** | `DEFERRED` | Post-launch growth phase | Excluded from Release 1 navigation and sitemap. |

---

## 7. Phase 02 Handoff (Visual Direction & Design System)

### Visual Hierarchy to Design
- **Original SafeDev Identity:** Build an independently recognizable visual system — distinct color palette, typography pairing, grid rhythm, iconography, and CSS-first motion (`200–400 ms` with `prefers-reduced-motion` parity) per `12-brand-governance/BRAND_ADAPTATION_GUIDELINES.md` and `DESIGN_FIDELITY_AND_ANTI_AI_SLOP_RULES.md`.
- **Editorial Cadence:** Media-led opening with static semantic `H1`, disciplined typographic contrast, proof-or-standards credibility band, clear 6-capability discovery, structured delivery process, and low-friction inquiry conversion.
- **Responsive Reflow:** Design and verify desktop (`1440px`), laptop/nav-collapse (`1100px`), tablet (`768px`), mobile (`390px`), and zero-overflow floor (`320px`).

### Templates & Interactive States to Design
- **Core Templates (Mandatory):** `Home` (`/`), `Services Hub` (`/services`), `Service Detail` (`/services/[slug]`), `About` (`/about`), `Contact` (`/contact`), `Privacy` (`/privacy`), and `Not Found` (HTTP `404` recovery).
- **Conditional Template Shells (Design only if owner activates for Release 1, or keep lightweight):** `Work Index` (`/work`), `Case Detail` (`/work/[slug]`), `Insights Index` (`/insights`), `Article Detail` (`/insights/[slug]`).
- **Required Interactive States:** Header scroll refinement, full-height mobile navigation drawer (open/closed/focus ring), Inquiry Overlay & `/contact` form (`idle`, `validation`, `submitting`, `accepted`, `failed`, `retry`), native `<details>` FAQ expanded/collapsed, empty/degraded states, and `prefers-reduced-motion` static equivalents.

### Content & Substitute Assets Available for Design Review
- **Confirmed Copy Ready Now:** SafeDev positioning line, vision, mission, 4 engineering values, 6 capability titles, and domestic/international market statement.
- **Approved Design-Review Substitutes:** Clearly labeled conceptual architecture diagrams and typographic wordmark placeholders may be used during Phase 02 layout review — strictly separated from client proof and never containing fabricated client names, logos, or metrics.

### Phase 02 Acceptance Criteria
1. Visually distinct from the Paradigma reference across palette, typography, layout composition, and motion (zero copied assets or ornamental slop).
2. WCAG 2.2 AA color contrast, visible keyboard focus indicators, unique DOM IDs, and accessible modal/drawer focus-trap specifications.
3. Zero horizontal overflow at `320px` and `390px` across both pages and the Inquiry Overlay (resolving `EVD-004` and `EVD-012`).
4. Explicit `prefers-reduced-motion` behavior defined for every animated or scroll-reactive component.

### Choices Still Open Entering Phase 02
- Surface polarity (dark-first vs. light-editorial) and logo/brand-mark files.
- Release 1 inclusion of `/work` and `/insights`.
- Whether any visual elements from `/Users/mhl/Documents/ChatGPT/SafeDev` prototypes carry over or are retired in favor of a clean greenfield design.
