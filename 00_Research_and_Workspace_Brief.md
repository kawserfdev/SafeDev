# Phase 00: SafeDev Research and Workspace Brief

**Date:** 2026-12-02  
**Role:** Lead Product Designer & Software Architect (SafeDev)  
**Scope:** Phase 00 — Supabase Development Project Provisioning Check, Research Package Validation, Evidence Mapping, and Workspace/Data Audit (existing workspace files kept read-only)

---

## 1. Phase 00 Verdict

**Verdict:** `PARTIAL`

**Reason:** Core SafeDev scope, information architecture, and route-family planning **can begin immediately** because the reference research package (`PARADIGMA_WEBSITE_DEEP_RESEARCH_PACKAGE.zip`) passed 100% manifest integrity verification (71/71 files) and SafeDev's brand positioning, vision, mission, six capability areas, values, and market constraints are confirmed. However, planning cannot be fully locked until four named items are resolved:

1. **Implementation baseline & missing prototypes:** The prototype candidates named for audit (`safedev-website/`, `SafeDev-Website.html`, `SafeDev-Website-Source.zip`) are not present in `/Users/mhl/Documents/Personal/SafeDev`, leaving it unconfirmed whether SafeDev starts greenfield or builds on an external prototype.
2. **Owner-cleared proof & commercial scope:** Launch inclusion of `/work` (case studies/testimonials), `/pricing` (interactive quote builder), qualification quiz, and `/book` (external calendar handoff) depends on owner confirmation and cleared content.
3. **Contact, legal, and brand assets:** Official contact email/intake endpoint, legal copy, logo files, visual direction, and licensed/original imagery are unassigned.
4. **Cross-copy research check & Supabase provisioning:** The extracted directory at `/Users/mhl/Documents/ChatGPT/Learnareer/ParadigmaResearchDownload/` is outside the connected folder boundary, and the `safedev-dev` Supabase project is `PENDING` due to unavailable CLI/MCP/dashboard access and unresolved organization/region/billing inputs. (Per Phase 00 rules, scope planning may proceed while Supabase provisioning is pending.)

---

## 2. Supabase Development Project Status

**Setup Status:** `PENDING`

| Field | Status / Value |
| --- | --- |
| **Proposed Project Name** | `safedev-dev` |
| **Environment** | Development (dedicated to SafeDev website; Alumni SaaS and all unrelated databases strictly excluded) |
| **Organization** | `UNRESOLVED` — Owner has not yet specified the owning Supabase organization |
| **Project Reference** | `PENDING` (not created or reused) |
| **Recommended Region** | **`ap-southeast-1` (Southeast Asia — Singapore)** *(primary)*; **`ap-south-1` (South Asia — Mumbai)** *(secondary alternative)* |
| **Dashboard Health Status** | `NOT_CHECKED` (no project provisioned or accessible) |
| **Read-Only PostgreSQL Check (`select 1`)** | `NOT_EXECUTED` (blocked on provisioning; must be recorded separately from dashboard status once provisioned) |
| **Schema / Migrations / Auth / Storage** | Deferred to later phases (out of Phase 00 scope) |

### Region Recommendation & Documentation Verification
- **CLI & Region Docs Checked:** Verified [Available regions](https://supabase.com/docs/guides/platform/regions) and [Supabase CLI Reference (`supabase projects create`)](https://supabase.com/docs/reference/cli/introduction) (direct URL `https://supabase.com/docs/reference/cli/supabase-projects-create` was not directly accessible via automated browse; CLI subcommand syntax `supabase projects create [name] [flags]` and confirmation behavior were confirmed via the CLI reference index).
- **Rationale for `ap-southeast-1` (Singapore):** Per [Supabase Regions documentation](https://supabase.com/docs/guides/platform/regions), a project's primary region **cannot be changed after creation**, and general regions (`APAC`, `Americas`, `Europe`) are not yet supported for read replicas or Management API operations. Selecting specific region **`ap-southeast-1` (Southeast Asia — Singapore)** provides low-latency submarine-cable routing from Bangladesh (SafeDev's domestic base) while maintaining strong connectivity to Australia, UAE, and global edge hosting (e.g., Vercel/Cloudflare) serving USA, UK, and Canada. If launch traffic and hosting are heavily concentrated in South Asia, **`ap-south-1` (South Asia — Mumbai)** is the closest specific alternative.

### Precise Provisioning Blockers
1. **Supabase MCP unavailable:** Connected MCP server discovery timed out (`CLIENT_TIMEOUT` after 25s at session startup and on explicit `client:list_mcp`).
2. **Supabase CLI not installed locally:** Running `which supabase` / `supabase --version` returned `supabase: command not found`.
3. **No authorized Dashboard session:** No interactive browser session signed into Supabase is available in this runtime.
4. **Owner provisioning inputs required before creation:** (a) Target Supabase organization name/slug, (b) confirmation of region (`ap-southeast-1` vs. `ap-south-1`), and (c) explicit billing agreement if provisioning incurs any nonzero cost. No database passwords or privileged keys will be stored in prompts, source, reports, or logs.

---

## 3. Research Package Validation & Coverage Summary

### Package Path & Integrity Checks
- **Inspected Source:** `/Users/mhl/Documents/Personal/SafeDev/PARADIGMA_WEBSITE_DEEP_RESEARCH_PACKAGE.zip`
  - **ZIP Size:** `92,127` bytes
  - **ZIP SHA-256:** `10b5d34ea944d17b2830c4bf292e07f50f32a840199c3dbdb96b5cc0aedcce54`
  - **Extraction Method:** Extracted read-only into temporary task workspace (`$GEMINI_WORKSPACE_DIR/paradigma_extracted/PARADIGMA_WEBSITE_DEEP_RESEARCH/`) to keep the SafeDev folder untouched.
- **Extracted Copy Comparison:** `/Users/mhl/Documents/ChatGPT/Learnareer/ParadigmaResearchDownload/` could not be accessed (`Access denied by sandbox` — outside the connected folder `/Users/mhl/Documents/Personal/SafeDev`). Cross-copy comparison is therefore **not verified**; all evidence in this brief comes from the verified ZIP archive.
- **Manifest Verification (`RESEARCH_MANIFEST.json`):**
  - **Manifest entries checked:** `71 / 71` passed exact byte-size and SHA-256 hash verification (`0` missing, `0` mismatches).
  - **Total files on disk:** `72` (`71` listed entries + `RESEARCH_MANIFEST.json` itself, which explicitly declares `"self": "RESEARCH_MANIFEST.json has no self-referential checksum."`).
  - **Packaged screenshot/image binaries:** `0` (confirmed via recursive file-extension scan across `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.bmp`, `.tiff`).
- **Embedded Implementation Prompts:** Files under `11-implementation/` (including `MASTER_FRONTEND_IMPLEMENTATION_PROMPT.md`) were treated strictly as research material, not binding SafeDev directives.

### Coverage & Registry Count Reconciliation
All reported counts in `RESEARCH_MANIFEST.json`, `RESEARCH_EXECUTIVE_SUMMARY.md`, and `RESEARCH_PROGRESS_TRACKER.md` reconcile cleanly against the underlying JSON/CSV registries once **sitemap discovery**, **browser inspection**, and **packaged evidence** are separated:

| Dimension | Reported Count | Reconciled Registry Count | Evidence Layer & Distinction |
| --- | --- | --- | --- |
| **Canonical URLs** | `117` | `117` `type=page` rows in `01-discovery/ROUTE_INVENTORY.json` & `ROUTE_DISCOVERY_LEDGER.csv` (out of `129` total rows) | **Sitemap discovery** (`EVD-005`). Remaining `12` rows: `1` alias (`/index.html`), `1` diagnostic 404 probe, `2` discovery resources (`sitemap.xml`, `robots.txt`), `1` PDF download, `7` in-page hash targets. |
| **Canonical Pages Opened** | `35` | `35` canonical `page` rows + `1` alias + `1` diagnostic 404 = `37` `VERIFIED_RENDER` rows (`82` canonical pages remain `DISCOVERED`) | **Browser inspection** (`EVD-002`, `EVD-015`, `EVD-016`, `EVD-019`, `EVD-023`). Plus `2` `VERIFIED_RESOURCE` rows (`EVD-005`, `EVD-006`). |
| **Template Families** | `18` | `18` (`TEMPLATE-001`–`TEMPLATE-017` canonical + `TEMPLATE-018` Not found) in `01-discovery/PAGE_TEMPLATE_CLASSIFICATION.md` | **Browser inspection** (representative structural sampling across all 18 families). |
| **Homepage Sections & Components** | `13` sections / `28` roles | `13` in `02-visual-research/SECTION_SPECIFICATIONS.json`; `28` in `04-components/COMPONENT_SPECIFICATIONS.json` | **Browser inspection** (`EVD-001`–`EVD-004`, `02-visual-research/HOMEPAGE_SECTION_BLUEPRINT.md`). |
| **Motion Patterns** | `13` | `13` in `05-motion-system/ANIMATION_REGISTRY.json` | **Browser inspection** (`4` with measured CSS transition/duration signals; `9` timing/easing values unknown). |
| **Interaction Flows** | `11` | `11` in `07-functional-research/INTERACTION_FLOWS.json` | **Browser inspection** (mix of `VERIFIED`, `PARTIAL`, `VERIFIED_HANDOFF`, `DISCOVERED_LINKS`, `OBSERVED`). |
| **Homepage Viewports & Breakpoints** | `10` viewports | `10` requested homepage sizes (`EVD-004`); `7` component shifts across `4` boundaries (`1100`, `1000`, `980`, `760` px) from `36` width probes (`EVD-028`) in `08-responsive/BREAKPOINT_REGISTRY.json` | **Browser inspection** (single Chromium-like renderer, DPR 1; interior pages mostly desktop `1280×720`). |
| **Evidence Ledger Items** | `30` | `30` rows in `RESEARCH_EVIDENCE_LEDGER.csv` (`23 VERIFIED`, `7 OBSERVED`) | **Browser inspection & DOM/CSS audit** (`2026-12-01`). |
| **Screenshot Records vs. Binaries** | `15` records / `0` binaries | `15` rows with image references in `RESEARCH_EVIDENCE_LEDGER.csv` and `14-visual-evidence/README.md`; `0` image files in archive | **Packaged evidence gap** (`GAP-001`, `EVD-030` captured 1,831,900-byte JPEG in session, but export to archive failed). |

---

## 4. SafeDev Workspace Baseline

### Inspected Paths & Git State
- **Connected Workspace Root:** `/Users/mhl/Documents/Personal/SafeDev`
- **Git State:** Not a Git repository (`git -C /Users/mhl/Documents/Personal/SafeDev rev-parse --is-inside-work-tree` returned `fatal: not a git repository`).
- **Existing Files Inspected (Read-Only):**
  1. `/Users/mhl/Documents/Personal/SafeDev/PARADIGMA_WEBSITE_DEEP_RESEARCH_PACKAGE.zip` (`92,127` bytes) — Verified research archive.
  2. `/Users/mhl/Documents/Personal/SafeDev/safedev.brand.config.json` (`2,199` bytes) — Draft brand & feature-flag configuration (`status: "PROPOSED_BASELINE_PENDING_OWNER_CONFIRMATION"`). References `"$schema": "./docs/foundation/brand-config.schema.note.json"`, which is **missing**.
  3. `/Users/mhl/Documents/Personal/SafeDev/docs/foundation/PHASE_1_FOUNDATION_BASELINE.md` (`6,544` bytes) — Prior Phase 1 draft proposing Next.js (App Router) + React + TypeScript (`strict`) + Tailwind CSS + Playwright, with status `PARTIAL`.
  4. `/Users/mhl/Documents/Personal/SafeDev/docs/foundation/ROUTE_AND_MODULE_SCOPE.json` (`7,248` bytes) — Prior Phase 1 draft mapping Paradigma `TEMPLATE-001`–`TEMPLATE-018` to proposed SafeDev routes (all entries marked `"decision_status": "PROPOSED"`).

### Prototype Candidates & Baseline Assessment
- **`safedev-website/`:** **Not present** in `/Users/mhl/Documents/Personal/SafeDev`.
- **`SafeDev-Website.html`:** **Not present** in `/Users/mhl/Documents/Personal/SafeDev`.
- **`SafeDev-Website-Source.zip`:** **Not present** in `/Users/mhl/Documents/Personal/SafeDev`.
- **Entry Points, Stack & Build/Test Commands:** No `package.json`, `src/`, build scripts, or test suites exist in the workspace.
- **Reuse / Review / Unresolved Breakdown:**
  - **Reusable as-is:** Confirmed brand brief fields in `safedev.brand.config.json` (positioning, vision, mission, 6 capabilities, 4 values, domestic/international markets and claim constraint).
  - **Needs review:** `PHASE_1_FOUNDATION_BASELINE.md` (align proposed Next.js stack and hosting with Supabase PostgreSQL integration and region; resolve missing `brand-config.schema.note.json`) and `ROUTE_AND_MODULE_SCOPE.json` (confirm MVP vs. deferred route flags).
  - **Unresolved:** Whether `safedev-website/`, `SafeDev-Website.html`, or `SafeDev-Website-Source.zip` exist in another directory and should be connected for baseline review, or whether SafeDev is confirmed as a greenfield build.

### Brand Asset Status
- **Logo / Brand Mark:** `UNASSIGNED_OWNER_ASSET` (`rights: "PENDING_OWNER_APPROVAL"` in `safedev.brand.config.json`). No SVG/PNG logo files exist in the workspace.
- **Visual System & Media:** No confirmed color palette, typography pairing/licenses, iconography set, or original/licensed photography/diagrams exist in the workspace (`GAP-010`).

### Checks Actually Run
| Check | Command / Tool | Observed Result |
| --- | --- | --- |
| Workspace listing | `client:list_dir`, `find` | 4 non-system files found (ZIP, brand config JSON, 2 foundation docs); no prototype files or source code |
| Git status | `git rev-parse`, `git status` | Not a Git repository |
| Local toolchain | `command -v` for `node`, `npm`, `pnpm`, `yarn`, `bun`, `python3`, `psql`, `git`, `gh`, `supabase` | `python3` (`3.9.6`) and `git` (`2.50.1`) available; `node`, `npm`, `pnpm`, `yarn`, `bun`, `psql`, `gh`, `supabase` `NOT FOUND` on sandbox `PATH` *(note: `PHASE_1_FOUNDATION_BASELINE.md` previously recorded Node `v25.8.2` / npm `11.11.1` on the host)* |
| Research ZIP integrity | Python `hashlib.sha256` & byte-size check | `71/71` manifest entries verified (`0` missing, `0` mismatches); `0` image binaries |
| Registry reconciliation | Python JSON/CSV counter script | Reconciled `129` route rows (`117` canonical, `35` opened), `30` evidence items, `15` capture records, `18` templates, `13` sections, `28` components, `13` motion patterns, `11` flows, `7` breakpoint rules |
| Supabase MCP & docs | `client:list_mcp`, `google:browse`, `google:search` | MCP timed out (`CLIENT_TIMEOUT` 25s); verified Supabase regions, Data API security, API keys, and CLI reference |

---

## 5. Reference Evidence Mapping to SafeDev

All SafeDev interpretations require **original SafeDev compositions, typography, color system, assets, copy, and motion** — never copying reference branding, imagery, or unverified commercial claims.

| Evidence ID and path | Verified or observed pattern | Coverage limit | Proposed SafeDev interpretation | Scope implication |
| --- | --- | --- | --- | --- |
| `EVD-001`, `EVD-002`, `EVD-003` (`RESEARCH_EVIDENCE_LEDGER.csv`, `02-visual-research/HOMEPAGE_SECTION_BLUEPRINT.md`) | `OBSERVED` (`EVD-001` `1440×900`, `EVD-003` `390×844`) & `VERIFIED` (`EVD-002` `1440×900`, doc height `16,979` px, body `16` px, H2 `69.12` px). Full-height media-led hero with rotating promise line, circular CTA, fixed nav, and proof → services → conversion editorial cadence. | Screenshot binaries absent (`GAP-001`); single-browser emulation at DPR 1; `EVD-002` height changes on case expansion. | Adopt a media-led, high-contrast editorial hero introducing SafeDev's engineering partnership promise with an original architecture/product showcase visual, static semantic `H1`, clear primary CTA, and proof-before-detail hierarchy. | Confirms `/` (`TEMPLATE-001`) MVP structure and original visual-asset requirement before Phase 2 visual design. |
| `EVD-013` (`RESEARCH_EVIDENCE_LEDGER.csv`, `02-visual-research/HOMEPAGE_SECTION_BLUEPRINT.md`) | `VERIFIED` (`1440×900`, scroll `4782` px). Featured work grid shows `4` cards initially, expanding progressively to `8` then `12` out of `27` total items; circular "View" pointer cue over media frame. | End-of-list state and hover timing untested; pointer cue needs keyboard/touch parity. | Use progressive disclosure ("Show more") for SafeDev featured work once case studies exist, with accessible card links and keyboard/touch-safe affordances. Never fabricate placeholder client proof. | Makes `/work` (`TEMPLATE-003`) and homepage `ProjectHighlights` conditional on owner-cleared case studies (`GAP-010`). |
| `EVD-015`, `EVD-016`, `EVD-023`, `EVD-024`, `EVD-025`, `EVD-026` (`01-discovery/PAGE_TEMPLATE_CLASSIFICATION.md`, `01-discovery/ROUTE_INVENTORY.json`) | `VERIFIED` (`EVD-015/016/023/025` at `1280×720`) & `OBSERVED` (`EVD-024/026`). `35` canonical pages opened across `17` canonical families (shared interior `H1` `66.56` px); service, AI, case, and blog detail templates share breadcrumb hero, structured narrative, native `<details>` FAQ toggles (`EVD-025`), and shared CTA strip. | `82` of `117` canonical URLs unopened (`GAP-003`); interior pages mostly checked at `1280×720` desktop (`GAP-009`); FAQ keyboard/default states untested. | Map SafeDev's 6 core capabilities to `/services` (`TEMPLATE-002`) + `/services/[slug]` (`TEMPLATE-005`/`007`), engineering articles to `/insights` + `/insights/[slug]` (`TEMPLATE-012`/`013`), company story to `/about` (`TEMPLATE-014`), and contact to `/contact` (`TEMPLATE-015`). Exclude City pages (`TEMPLATE-008`) to avoid implying physical offices and Template Catalog (`TEMPLATE-011`) as off-brief. | Defines MVP route families vs. excluded/deferred families; supports DB-backed services, cases, and insights. |
| `EVD-007` (`RESEARCH_EVIDENCE_LEDGER.csv`, `05-motion-system/ANIMATION_REGISTRY.json`) | `VERIFIED` (`390×844`, closed → open → Escape). Mobile menu opens as full-height overlay; `aria-expanded` and `aria-hidden` update immediately; `Escape` closes and returns focus to burger toggle; URL unchanged. | Full modal focus trap, Tab/Shift+Tab cycle, panel easing/duration, and `prefers-reduced-motion` untested (`GAP-002`, `GAP-006`). | Implement an accessible modal navigation drawer with strict focus trap, `Escape` dismissal, focus restoration, body-scroll lock, and reduced-motion-safe transition. | Required core `SiteShell` behavior across all SafeDev routes. |
| `EVD-004`, `EVD-028` (`08-responsive/BREAKPOINT_REGISTRY.json`, `RESEARCH_EVIDENCE_LEDGER.csv`) | `VERIFIED` (`10` homepage viewports + `36` adjacent width probes). Geometry shifts at `1100` px (inline nav collapses), `1000` px (reviews switch to horizontal rail), `980` px (sticky estimate becomes relative; hero CTA shrinks `168`→`112` px), and `760` px (grids go 1-column; header CTA hides). At `320` px, `15` px width delta and calculator grid overflowed `265` px container. | Single renderer at DPR 1; real-phone touch/zoom and interior-page narrow viewports untested (`GAP-006`, `GAP-009`). | Define clean mobile-first SafeDev breakpoints aligned to content needs (desktop `1440px`, laptop/nav collapse `~1100px`, tablet `768px`, mobile `390px`, zero-overflow `320px` floor) and test all interior templates on narrow viewports. | Establishes responsive QA contract and prevents `320px` horizontal overflow regressions. |
| `EVD-008`, `EVD-009`, `EVD-010` (`07-functional-research/INTERACTION_FLOWS.json`, `RESEARCH_EVIDENCE_LEDGER.csv`) | `VERIFIED` (`1440×900`, scroll `10006–10009` px). Calculator switches project types (clearing prior selections) and updates estimate/days with rolling odometer digits (`Premium 80000/3d`, `Store 80000/6d → 90000/7d`). One 3-step quiz branch recommended landing page (`from 40000`) and opened concept modal without URL change. | Only one option tested per type and one quiz branch; quiz vs. calculator base prices diverged; rolling digits create AX noise (`GAP-004`, `GAP-006`). | Record as **reference evidence only**. Keep Quote Builder (`enableQuote`) and Qualification Quiz (`enableQuiz`) **deferred** unless the owner approves commercial pricing rules, currency (`USD` vs. `BDT`), and qualification logic. If built later, render one accessible live-region total (decorative animation disabled under reduced motion). | Keeps `/pricing` (`TEMPLATE-009`) and quiz out of MVP unless owner approves commercial rules (`GAP-004`). |
| `EVD-011`, `EVD-012`, `EVD-018` (`07-functional-research/INTERACTION_FLOWS.json`, `RESEARCH_EVIDENCE_LEDGER.csv`) | `VERIFIED` (`EVD-011` `1440×900`, `EVD-012` `390×844`, `EVD-018` `1280×720`). Concept dialog collects brief, Telegram, phone, email, and consent; mobile modal (`332` px form width, `53` px inputs) showed horizontal scrollbar (`EVD-012`). Booking page (`EVD-018`) uses an outbound calendar link + Telegram fallback, no embedded iframe. | No form submission executed; pending/success/error states, backend validation, and external calendar behavior untested (`GAP-005`). | Make **Project Inquiry** (accessible modal/drawer + `/contact` page) the primary SafeDev conversion path, backed by server-side validation and private Supabase `project_inquiries` storage (plus notification adapter). Support optional outbound `/book` handoff only if owner supplies a booking URL. Fix mobile modal overflow. | Confirms `/contact` + inquiry modal as MVP primary conversion; `/book` (`TEMPLATE-010`) deferred pending booking URL. |
| `EVD-021`, `EVD-027`, `EVD-029` (`05-motion-system/ANIMATION_REGISTRY.json`, `RESEARCH_EVIDENCE_LEDGER.csv`) | `VERIFIED` (`EVD-021/027` `1440×900`) & `OBSERVED` (`EVD-029`). Hero wall exposes `64 s` custom variable on 5 lanes (`matrix3d`), orb ring spins `14 s linear infinite`, header compresses `88`→`74` px (`400 ms`), back-to-top transitions `400 ms` and resets scroll to `0`; reload preloader observed at counter `13` (`EVD-029`). | `9` of `13` motion patterns lack exact durations/easings/triggers (`GAP-002`); `64 s` playback cycle unconfirmed. | Do **not** clone reference preloader or 3D wall. Render SafeDev content immediately with lightweight, original CSS-first transitions (`200–400 ms`), subtle scroll-state header refinement, and full `prefers-reduced-motion` support. | Eliminates motion-replication dependency (`GAP-002` becomes non-blocking for SafeDev's original motion system). |
| `EVD-022`, `EVD-019`, `10-technical-analysis/*` (`ACCESSIBILITY_AUDIT.md`, `PERFORMANCE_REPORT.md`, `TECHNICAL_SEO_REPORT.md`) | `VERIFIED` (`EVD-022` `1440×900`) & `OBSERVED` (`EVD-019` `1280×720`). Homepage has canonical, OG/Twitter tags, 3 JSON-LD types, 2 font preloads, `323` images (`225` lazy), `7` videos (`preload=none`), and duplicate video DOM IDs (`EVD-002`). Not-found page renders recovery links (`EVD-019`), HTTP status unverified. | Zero Lighthouse/Core Web Vitals measurements (`GAP-007`); contrast, screen-reader, captions, and HTTP status codes untested (`GAP-006`, `GAP-008`). | Enforce unique DOM IDs, WCAG 2.2 AA contrast/keyboard/reflow checks, clean per-route metadata + JSON-LD (`Organization`, `WebSite`, `Service`, `Article`, `BreadcrumbList`), dynamic sitemap from published DB records, proper HTTP `404` status on `/not-found`, and Web Vitals targets (`LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`). | Sets non-functional architecture and QA gates for implementation phases. |

---

## 6. Proposed SafeDev Data Inventory & Supabase Access Requirements

All rows below are **PROPOSED** for scope-phase confirmation. Admin UI, editor authentication, file storage (Supabase Storage vs. repository/CDN), and final launch content choices remain **OPEN** until confirmed by the owner.

| Data candidate | Site surface | Edit owner | Access scope | Decision or dependency |
| --- | --- | --- | --- | --- |
| **Services & Capability Catalog** *(PROPOSED — DB-backed)* | `/`, `/services`, `/services/[slug]` | SafeDev Engineering / Product | Public read for `status = 'published'` only; drafts & writes restricted to authorized editorial/server path | Confirm 6 core capability slugs and whether sub-service/FAQ blocks are DB-managed vs. MDX/JSON |
| **Approved Work & Case Studies** *(PROPOSED — DB-backed)* | `/`, `/work`, `/work/[slug]` | SafeDev Delivery / Owner | Public read for `status = 'published'` only; drafts & writes restricted | **Owner approval & client-confidentiality clearance required** before publishing any case study; zero invented proof (`GAP-010`) |
| **Client Testimonials** *(PROPOSED — DB-backed)* | `/`, `/work`, `/services/[slug]` | SafeDev Owner / Delivery | Public read for `status = 'published'` only; drafts & writes restricted | **Owner approval & attribution consent required** for client names/roles/quotes |
| **Engineering Insights / Articles** *(PROPOSED — DB-backed)* | `/insights`, `/insights/[slug]` | SafeDev Engineering | Public read for `status = 'published'` only; drafts & writes restricted | Confirm launch article seed count and whether editorial body uses Markdown/rich text in Postgres |
| **Project Inquiries / Lead Intake** *(PROPOSED — DB-backed)* | `/contact`, global inquiry modal/drawer | Submitted by prospects; managed by SafeDev Operations | **Strictly private reads** (never public); controlled write-only submission via validated server endpoint/Edge Function with rate limiting & spam protection | **Privacy & legal dependency:** Requires published `/privacy` policy, consent text, retention rule, and owner-confirmed notification email/webhook (`GAP-005`) |
| **Estimate / Quote Rules & Pricing Tiers** *(PROPOSED — Conditional DB-backed)* | `/pricing`, homepage calculator | SafeDev Commercial Owner | Public read for active published rules only (if enabled); writes restricted | **Conditional / Deferred:** Blocked on owner decision for `enableQuote`, currency (`USD` vs. `BDT`), and authored pricing logic (`GAP-004`) |
| **Qualification Quiz Flows** *(PROPOSED — Conditional DB-backed)* | Optional quiz modal | SafeDev Commercial / Product | Public read for active published rules only (if enabled); writes restricted | **Conditional / Deferred:** Blocked on owner decision for `enableQuiz` and qualification strategy (`GAP-004`) |
| **Static UI Labels, Layout Defaults, Navigation, Legal Boilerplate & Brand Flags** *(PROPOSED — Stay in Source)* | Sitewide shell, `/not-found`, `/privacy` framing, `safedev.brand.config.json` | SafeDev Engineering (via Git PRs) | Public static bundle (non-sensitive UI copy and config only; never secrets) | Confirm whether `/privacy` and legal text remain versioned in source or move to DB later |

### Supabase Access & Security Design Requirements (For Later Implementation)
Grounded in [Securing your API](https://supabase.com/docs/guides/api/securing-your-api) and [API keys](https://supabase.com/docs/guides/getting-started/api-keys):

- **Explicit Public Read Path:** Published content (`services`, `case_studies`, `testimonials`, `insights`) is readable publicly **only** through deliberate least-privilege `GRANT SELECT` statements paired with Row Level Security (`RLS`) policies restricting `anon` reads to `status = 'published'` (or via server-side queries with the Data API disabled if client-side Supabase queries are not needed).
- **Default-Deny Exposure:** Disable "Automatically expose new tables" and revoke default `public` schema grants (`alter default privileges for role postgres in schema public revoke all ...`) so drafts, `project_inquiries`, and internal tables are never exposed accidentally. Consider a dedicated `api` schema if using PostgREST directly.
- **Private Operational & Editorial Access:** `project_inquiries` reads/updates, unpublished drafts, and all editorial writes require explicit server-side authorization or authenticated role-based RLS policies — never anonymous read/update/delete access.
- **API Key Hygiene:** Adopt modern Supabase keys (`sb_publishable_...` for client-safe public components bound by RLS; `sb_secret_...` strictly server-side in backend routes/Edge Functions, never in browsers, source control, or logs; legacy `anon`/`service_role` JWTs are scheduled for deprecation in early 2027). Keep database connection strings and privileged keys strictly server-side.
- **Status:** **Design Requirement Only** — **Implementation Status:** `NOT_IMPLEMENTED` · **Testing Status:** `NOT_TESTED` (deferred to schema and backend integration phases).

---

## 7. Prioritized Gap Register

| Gap ID | Decision affected | Required before which phase | Resolution or fallback |
| --- | --- | --- | --- |
| **WS-GAP-01** *(High)* | Dedicated `safedev-dev` database availability, region lock, and PostgreSQL connectivity | Before Schema / Migration & Backend Integration phase *(does not block Phase 1 scope planning)* | Owner confirms Supabase org, region (`ap-southeast-1` recommended), and billing; provision via authenticated CLI/MCP/Dashboard and run independent `select 1` check. |
| **WS-GAP-02** *(High)* | Implementation baseline (greenfield vs. adapting existing prototype) | Before Architecture & Scaffold phase (Phase 1/2) | Owner confirms whether `safedev-website/`, `SafeDev-Website.html`, or `SafeDev-Website-Source.zip` exist elsewhere (and connects them) or confirms greenfield baseline. |
| **GAP-010** *(High)* | Visual identity, brand assets, and launch proof (`/work`, testimonials) | Before Visual Design System (Phase 2) & Launch | Owner supplies SafeDev logo, palette/typography direction, original/licensed media, and cleared case studies — **Fallback:** Launch without `/work` case studies (zero invented proof) until cleared. |
| **GAP-005** *(High)* | Primary conversion contract (`/contact`, inquiry modal, `/book`, `/privacy`) | Before Conversion Integration & Launch | Owner confirms official contact email, inquiry notification target, legal/privacy copy, and optional booking URL; validate pending/success/error states against `safedev-dev`. |
| **GAP-004** *(High)* | Commercial modules (`enableQuote`, `enableQuiz`, `/pricing`, currency) | Before Commercial Feature Build *(non-blocking if deferred)* | Owner decides whether Quote Builder and Quiz enter MVP or remain deferred; if included, author SafeDev pricing rules and currency (`USD`/`BDT`) independently of Paradigma. |
| **GAP-006** *(High)* | Accessibility conformance (WCAG 2.2 AA), `320px` reflow, modal focus traps, reduced motion | Before QA Acceptance & Launch | Enforce unique DOM IDs, full keyboard/focus-trap tests, contrast audits, and real-device `320px`/`390px` verification on SafeDev's own build. |
| **GAP-007** *(High)* | Performance budgets and Core Web Vitals targets | Before QA Acceptance & Launch | Establish repeatable Lighthouse + Web Vitals lab traces (`LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`) on SafeDev's built routes (mobile + desktop). |
| **GAP-001** *(Medium)* | Visual comparison against reference screenshots | Before Visual Design Review *(non-blocking for SafeDev)* | SafeDev uses an original visual design; if reference visuals are ever needed, connect `ParadigmaResearchDownload/` or re-capture public UI frames. |
| **GAP-002** *(Medium)* | Exact reference motion timings/easings (`9/13` patterns unmeasured) | Non-blocking for SafeDev | Define SafeDev's own CSS-first motion tokens (`200–400 ms`) and `prefers-reduced-motion` rules rather than replicating Paradigma timelines. |
| **GAP-003 / GAP-009** *(Medium)* | Unopened reference routes (`82/117`) and narrow interior-page layouts | Non-blocking for scope; resolve SafeDev interior mobile layouts before QA | Only inspect additional reference routes if a specific niche/feature enters scope; test all SafeDev interior routes at `320px`/`390px`/`768px`/`1440px`. |
| **WS-GAP-03** *(Low)* | Local Node/CLI toolchain verification & missing `brand-config.schema.note.json` | Before Scaffold & CI setup | Verify host Node/npm/Supabase CLI environment when scaffolding; create or remove the broken `$schema` reference in `safedev.brand.config.json`. |

---

## 8. Handoff for the Next Prompt Author (Scope & Route Planning Phase)

### Confirmed SafeDev Inputs
- **Brand & Mission:** SafeDev is a software engineering partner for startups and established businesses, simplifying technological complexity and scaling secure, maintainable digital products through clean architecture, disciplined delivery, and direct technical collaboration.
- **Six Confirmed Capability Areas:** Custom Software Development, Web & Mobile Applications, SaaS Products, AI & Workflow Automation, Cloud Architecture, and API Integration.
- **Four Confirmed Values:** Technical excellence (clean code, modular architecture, type safety, automated testing), security throughout design and delivery, transparent communication & documented handover, and sustainable technology choices.
- **Markets & Claim Rule:** Domestic market is Bangladesh; international target markets are USA, UK, Canada, Australia, and UAE. Copy must **never** imply physical offices, local customers, certifications, or contractual commitments in those markets.
- **Database Decision:** Supabase-hosted PostgreSQL (`safedev-dev` for development) is the confirmed source of truth for dynamic website data changing independently of code releases.
- **Existing Draft Artifacts:** `safedev.brand.config.json`, `docs/foundation/PHASE_1_FOUNDATION_BASELINE.md`, and `docs/foundation/ROUTE_AND_MODULE_SCOPE.json` exist in `/Users/mhl/Documents/Personal/SafeDev` as `PROPOSED` drafts.

### Scope-Phase Blueprint Inputs Supported by the Audit
- **Likely Audiences:** Technical founders, CTOs, product/engineering leaders, and operations stakeholders at startups and established businesses in Bangladesh and international B2B markets (USA, UK, Canada, Australia, UAE).
- **Route-Family Candidates:**
  - *Core MVP:* `/` (Home), `/services` (Capabilities hub), `/services/[slug]` (6 capability detail pages, including AI & Workflow Automation), `/insights` & `/insights/[slug]` (Engineering articles), `/about` (Company & engineering approach), `/contact` (Primary inquiry & direct channels), `/privacy` (Legal/privacy), `/not-found` (404 recovery).
  - *Conditional on Owner Proof:* `/work` and `/work/[slug]` (Case studies — launch only with owner-cleared proof).
  - *Deferred / Optional:* `/pricing` (Quote builder), qualification quiz modal, `/book` (External booking handoff), `/industries/[slug]` (Industry verticals).
  - *Recommended Out of Scope:* City/location SEO pages (`TEMPLATE-008`, conflicts with no-physical-office claim rule) and Template Catalog gateway (`TEMPLATE-011`, off-brief).
- **Content Proof Strategy:** Pair media-led product/architecture storytelling with visible, owner-verified proof (case studies and testimonials) when available; never invent clients, metrics, logos, or quotes.
- **Primary Inquiry Path:** Accessible global **Project Inquiry** modal/drawer plus dedicated `/contact` page backed by validated server-side submission into private `project_inquiries` storage, with optional outbound `/book` link if a calendar URL is provided.
- **Database-Backed Content Candidates:** Published public-read tables (`services`, `case_studies`, `testimonials`, `insights`), private operational table (`project_inquiries`), and conditional commercial tables (`estimate_rules`, `quiz_flows`).
- **Optional Features Supported by Audit:** Interactive quote/estimate builder (`EVD-008/009`), qualification quiz (`EVD-010`), video testimonials/playlist (`EVD-014`), and industry vertical pages (`TEMPLATE-006`).

### Decisions the Scope Phase Can Make Now vs. Owner Inputs Still Needed
- **Can Proceed Immediately:** Finalize MVP route tree, URL slug conventions, page-section wireframes/module contracts, static-vs-database content boundaries, Supabase logical data model & RLS security design requirements, accessibility/SEO/Web Vitals acceptance criteria, and inquiry form field specification.
- **Owner Inputs Still Needed:**
  1. Supabase organization name, region approval (`ap-southeast-1` vs. `ap-south-1`), and billing confirmation to unblock `safedev-dev` provisioning.
  2. Confirmation of implementation baseline (greenfield vs. connecting external `safedev-website/` / `SafeDev-Website.html` / `SafeDev-Website-Source.zip`).
  3. Launch scope sign-off on `/work` (with cleared proof), `/pricing` + Quote Builder (`enableQuote`, currency), Quiz (`enableQuiz`), and `/book` (booking URL).
  4. Official contact email, privacy/legal copy, brand logo files, visual direction, and licensed/original media assets.
  5. Confirmation of editorial workflow (admin UI vs. SQL/CMS, editor sign-in, and image/file storage choice).
