# Phase 02: SafeDev Visual System, Responsive Frames & Asset Plan

**Date:** 2026-12-02  
**Role:** Lead Art Director, Product Designer & Design System Architect (SafeDev)  
**Scope:** Phase 02 — Art Direction Comparison, Responsive Core Templates, UI Component/State System, Semantic Tokens, Motion Rules, and Asset Manifest (local synthetic fixtures only; existing code, draft configs, research, and database state kept strictly read-only)

---

## 1. Linked Design Artifacts & Phase Boundaries

All Phase 02 design artifacts live in `docs/design/phase-02/` and are reviewable without running a build server or touching any database:

| Artifact | Path | Contents |
| --- | --- | --- |
| **Interactive Review Board** | [docs/design/phase-02/review-board.html](docs/design/phase-02/review-board.html) | Browser-openable board with live Dark-First / Light-Editorial theme switcher and embedded SVG frame boards |
| **Board 01 — Art Directions** | [docs/design/phase-02/frames/01-art-directions-comparison.svg](docs/design/phase-02/frames/01-art-directions-comparison.svg) | Side-by-side Dark-First vs. Light-Editorial hero, header, conceptual visual, surface/body block (`1440×900` & `390×844`) |
| **Board 02 — Home Full Hierarchy** | [docs/design/phase-02/frames/02-home-full-hierarchy-1440.svg](docs/design/phase-02/frames/02-home-full-hierarchy-1440.svg) | Full-page Home (`1440px`) showing default credibility band, conditional `/work` & `/insights` slots, 6 capabilities, delivery, CTA, footer |
| **Board 03 — Tablet Frames** | [docs/design/phase-02/frames/03-tablet-768x1024-frames.svg](docs/design/phase-02/frames/03-tablet-768x1024-frames.svg) | `768×1024` tablet frames for SiteShell (collapsed nav `≤ 1100px`), Hero, 2-column Service Grid, and `/contact` Inquiry |
| **Board 04 — Core Interior Templates** | [docs/design/phase-02/frames/04-core-templates-desktop-mobile.svg](docs/design/phase-02/frames/04-core-templates-desktop-mobile.svg) | Desktop (`1440`) & Mobile (`390`) frames for Services Hub, Service Detail (`/services/ai-workflow-automation` + long-title/missing-media stress test), About, Contact, Privacy, and 404 |
| **Board 05 — States & 320px Reflow** | [docs/design/phase-02/frames/05-states-inquiry-and-reflow-320.svg](docs/design/phase-02/frames/05-states-inquiry-and-reflow-320.svg) | Mobile nav closed/open + focus, header scroll, FAQ `<details>`, all 6 inquiry states + prefill + short/long messages, empty/degraded states, `320px` reflow |
| **Semantic Token Sheet (JSON / CSS)** | [tokens.json](docs/design/phase-02/tokens.json) · [tokens.css](docs/design/phase-02/tokens.css) | Complete color, typography, fluid scale, grid, spacing, radius, touch-target, and motion tokens for both directions |
| **Local Synthetic Fixtures** | [docs/design/phase-02/fixtures.json](docs/design/phase-02/fixtures.json) | Local synthetic SafeDev content fixtures (6 capabilities, stress-test record, 6 inquiry states) — **zero Supabase access** |

### Source & Account Boundary Notes
- **Phase 01 Authority:** Grounded in `/Users/mhl/Documents/Personal/SafeDev/01_Scope_Routes_and_Content.md` (`PARTIAL` verdict permitting design exploration).
- **Separate Prototype Workspace:** `/Users/mhl/Documents/ChatGPT/SafeDev` remains outside the connected folder boundary (`Access denied by sandbox` verified in Phase 01), so this visual system is **workspace-neutral** and does not assume carry-over of prototype assets.
- **Supabase Account Boundary (Owner Decision):** `safedev-dev` remains `PENDING`. Per owner directive, SafeDev will use a **different Supabase account** from any account currently connected or available in this environment. Zero Supabase MCP, CLI, API, Dashboard, or credential operations were executed in Phase 02.

---

## 2. Art Direction Comparison & Provisional Recommendation

Both directions use the exact same draft headline (*"Engineering software that scales cleanly with your business."*), static semantic `H1`, visible `Start a Project` primary CTA, review-only typographic `SafeDev` wordmark, and conceptual architecture visual (`CONCEPTUAL ARCHITECTURE DIAGRAM — REVIEW-ONLY`). Both are deliberately distinct from the Paradigma reference (`#0b0d0f` carbon + `#c8241c` crimson + Firs/Golos Text). See [Board 01](docs/design/phase-02/frames/01-art-directions-comparison.svg).

| Dimension | Direction A — **Precision Slate** *(Dark-First · Provisional Default)* | Direction B — **Architectural Paper** *(Light-Editorial · Alternative)* |
| --- | --- | --- |
| **Surface & Accent Palette** | Canvas `#0A0F16`, Surface `#111822`, Elevated `#182230`, Ink `#F1F5F9` / `#A9B7C9`, Signal Teal CTA `#2DD4BF` (dark ink `#041612`), Focus `#38BDF8` | Canvas `#F8FAFC`, Surface `#FFFFFF`, Elevated `#EEF2F6`, Ink `#0F172A` / `#334155`, Deep Teal CTA `#0F766E` (white ink `#FFFFFF`), Focus `#0369A1` |
| **Measured Contrast Headroom** | Primary text `17.54:1`, Secondary `9.43:1`, CTA `10.00:1`, Accent link `10.32:1`, Focus `8.97:1` | Primary text `17.06:1`, Secondary `9.90:1`, CTA `5.47:1`, Accent link `5.23:1`, Focus `5.93:1` |
| **Hierarchy & Legibility** | High luminance separation makes headlines, teal CTAs, and capability cards scannable immediately; low glare for technical buyers reviewing in dark IDEs/environments. | Crisp editorial clarity for long-form prose (`/about`, `/privacy`, future `/insights`) and daylight enterprise procurement reviews. |
| **Engineering Credibility** | Signals modern systems/cloud/AI engineering rigor immediately without needing heavy lifestyle photography. | Signals calm B2B consultancy and architectural documentation clarity; feels familiar to enterprise stakeholders. |
| **Original-Media Requirements** | **Lower launch media burden:** Vector architecture diagrams, dark UI mockups, and code/system visuals integrate naturally on `#111822`. | **Higher visual craft requirement:** White/alabaster canvases expose generic placeholders quickly; requires crisp custom diagrams or curated photography. |
| **Mobile (`390×844`) Behavior** | Strong above-the-fold CTA pop (`#2DD4BF` on `#0A0F16`); 4:3 conceptual architecture crop sits cleanly below the primary CTA without muddy shadows. | Clean high-brightness outdoor legibility; 1px `#CBD5E1` borders keep stacked capability cards well-delimited. |

### Provisional Recommendation & Owner Choice Needed
- **Provisional Default:** **Direction A — Precision Slate (Dark-First)** is recommended as the provisional baseline for detailed Phase 02 templates because it achieves higher CTA/link contrast headroom (`10.00:1` vs. `5.47:1`), pairs naturally with conceptual system-architecture visuals while client photography is still pending (`GAP-010`), and establishes immediate differentiation from both generic agency templates and Paradigma's crimson-black palette.
- **Zero Lock-In:** Both directions share the exact same semantic CSS custom properties in [tokens.css](docs/design/phase-02/tokens.css); switching to Direction B requires flipping only `data-theme="light"`.
- **Owner Decision Needed for Design Lock:** Confirm **Direction A (Dark-First)** vs. **Direction B (Light-Editorial)** and supply official SafeDev brand mark files (or approve refining the typographic wordmark).

---

## 3. Core Templates, Responsive Behavior & Key States

### Core Template Architecture (All 7 Release-1 Templates)
Visualized across [Board 02](docs/design/phase-02/frames/02-home-full-hierarchy-1440.svg), [Board 03](docs/design/phase-02/frames/03-tablet-768x1024-frames.svg), and [Board 04](docs/design/phase-02/frames/04-core-templates-desktop-mobile.svg):

1. **Home (`/`):** Full-page hierarchy flows `Header (80px)` → `Hero (static H1 + Start a Project + conceptual architecture visual)` → `Engineering Standards & Delivery Rigor (default credibility band: 4 confirmed values)` → `6 Core Capabilities Grid (DB-backed)` → `4-Step Delivery Approach` → `Closing Project Inquiry CTA` → `Footer`.
   - **Inactive Conditional Families (`/work` & `/insights`):** Excluded from default header/footer navigation and homepage rendering. As marked on [Board 02](docs/design/phase-02/frames/02-home-full-hierarchy-1440.svg), when owner-cleared case proof is activated, `Featured Work` (`EVD-013`, 4 cards + progressive `Show More`) inserts cleanly between Engineering Standards and Capabilities; when `/insights` is activated, `Latest Insights` inserts cleanly above the Closing CTA. When omitted, both slots collapse to `0px` with zero orphaned headings or "Coming soon" boxes.
   - **Deferred Families:** `/pricing` (quote builder), qualification quiz, `/book`, and `/industries/[slug]` remain inactive and unlinked.
2. **Services Hub (`/services`):** Breadcrumb hero → 6-capability grid (`3-col` at `1440px`, `2-col` at `768px`, `1-col` at `390px`/`320px`) → engineering standards strip → closing inquiry CTA.
3. **Unified Service Detail (`/services/[slug]` — Representative: `/services/ai-workflow-automation`):** Breadcrumb hero → audience & operational problems → 2-column deliverables + optional conceptual diagram → delivery milestones → conditional related cases *(omitted when 0 cleared)* → native `<details>` FAQs (`EVD-025`) → service-scoped CTA prefilling `service_slug`.
   - **Stress Test (`fixtures.json` & [Board 04](docs/design/phase-02/frames/04-core-templates-desktop-mobile.svg)):** Tested with a 101-character title (*"Enterprise Multi-Region AI Workflow Orchestration, Compliance Guardrails & Legacy System Modernization"*), 4-paragraph body, and `optional_media: null`. Heading wraps cleanly via `max-width: 22ch` and `overflow-wrap: break-word`; missing optional media collapses the 2-column block into a centered `65ch` single-column editorial stack with zero empty right-hand gap.
4. **About (`/about`):** Vision & Mission hero (`65ch` measure) → 4 Engineering Values → Markets Served (Bangladesh domestic; USA, UK, Canada, Australia, UAE target markets — zero implied offices or local rosters) → optional Founder/Team slot *(omitted until owner supplies cleared bios/portraits)* → Closing CTA.
5. **Contact (`/contact`):** Stable canonical inquiry destination (`2-col` form + direct channels at `1440px`; `1-col` stacked at `768px`/`390px`/`320px`). Illustrative contact email, privacy link, and follow-up copy are explicitly marked `[REVIEW COPY — PENDING OWNER CONFIRMATION]`.
6. **Privacy (`/privacy`):** Single-column `65ch` editorial legal document with `[ILLUSTRATIVE REVIEW COPY]` launch gate banner until owner-approved legal text is supplied.
7. **Not Found (`HTTP 404` Recovery):** Non-indexed recovery screen (`EVD-019`) for unknown or unpublished/draft slugs (never disclosing whether a draft exists) with direct recovery buttons to `/`, `/services`, and `/contact`.

### Responsive Breakpoints, Navigation Collapse & `320px` Reflow
- **Nav Collapse Boundary (`1100px`, grounded in `EVD-028`):**
  - `> 1100px` (`1440px` desktop): Inline nav (`Services`, `About`, `Contact`) + pill CTA (`Start a Project`) in `80px` header.
  - `≤ 1100px` (`768px` tablet & `390px`/`320px` mobile): Inline links hide; header shows brand mark + `44×44px` accessible menu trigger (plus compact `Start a Project` CTA at `768px`, moving into the drawer at `< 640px` to prevent crowding).
- **Header Scroll Refinement (`EVD-027`):** Compresses smoothly from `80px` to `64px` (`300ms`, `0ms` in reduced motion) with translucent backdrop and `1px` bottom border after `48px` vertical scroll.
- **`320px` Floor & Mobile Form Reflow (Fixes `EVD-004` & `EVD-012`):** `16px` gutters yield a `288px` inner track; all inputs and primary buttons span `100%` width with `≥ 44px` touch height; zero horizontal overflow (`scrollWidth === viewportWidth`).

### Key Interactive States & Inquiry Overlay Contract ([Board 05](docs/design/phase-02/frames/05-states-inquiry-and-reflow-320.svg))
- **Mobile Navigation Drawer (`EVD-007`):** Closed (`aria-expanded="false"`) → Open full-height `100dvh` modal (`role="dialog"`, `aria-modal="true"`). Focus moves to the close button on open, traps strictly inside the drawer (`Tab` / `Shift+Tab`), locks background body scroll, and restores focus to the header menu button on `Escape` or close without changing URL.
- **Optional Inquiry Overlay + `/contact` Parity:** Desktop centered sheet (`max-width: 640px`) and mobile full-height `100dvh` sheet with internal vertical scrolling (`overflow-y: auto`), zero horizontal scrollbar (resolving `EVD-012`), explicit `"Open full /contact page ↗"` link, `Escape` close (guarded during `submitting`), focus containment/return, and no fixed bottom bars obscuring focused inputs when the mobile virtual keyboard opens (`padding-bottom: env(safe-area-inset-bottom)` + `scrollIntoView({ block: 'nearest' })`).
- **All 6 Inquiry States (Synthetic Fixtures in [fixtures.json](docs/design/phase-02/fixtures.json)):**
  1. **`idle`:** Supports `service_slug` prefill (e.g., `ai-workflow-automation` from `/services/ai-workflow-automation`) and handles both short (1-sentence) and long (4-sentence) project summaries cleanly inside a vertically resizable textarea.
  2. **`validation`:** Inline field errors (`aria-invalid="true"`, `aria-describedby`) + top `role="alert"` summary; moves focus to first invalid field.
  3. **`submitting`:** Inputs locked, button disabled with `aria-busy="true"` and `"Sending inquiry…"` label (static text in reduced motion), `idempotency_key` attached.
  4. **`accepted`:** Displayed **only after** durable server persistence is confirmed; announces reference ID via `role="status"` with illustrative follow-up copy pending owner confirmation.
  5. **`failed`:** Preserves all user input, exposes zero raw DB errors, and offers `Try Again` + fallback official email (once confirmed).
  6. **`retry`:** Re-submits preserved payload with the **same `idempotency_key`** to prevent duplicate rows.
- **Clean Empty & Degraded States (Outside Form):** Empty conditional index pages show calm editorial guidance linking to `/services` and `/contact`; transient DB outages serve stale cached SSR content first, or render a branded degraded panel with `Retry` and `/contact` fallback without raw errors.

---

## 4. Semantic Token Sheet & Verified WCAG 2.2 AA Contrast

Full machine-readable tokens: [tokens.json](docs/design/phase-02/tokens.json) and [tokens.css](docs/design/phase-02/tokens.css).

### Color Tokens & Mathematically Verified Contrast Ratios (Python WCAG 2.2 Luminance Check)

| Semantic Role | Direction A (Dark-First) | Measured Ratio A | Direction B (Light-Editorial) | Measured Ratio B | AA Target |
| --- | --- | --- | --- | --- | --- |
| `text.primary` on `bg.canvas` | `#F1F5F9` on `#0A0F16` | **17.54:1** (`PASS`) | `#0F172A` on `#F8FAFC` | **17.06:1** (`PASS`) | `≥ 4.5:1` |
| `text.primary` on `bg.surface` | `#F1F5F9` on `#111822` | **16.28:1** (`PASS`) | `#0F172A` on `#FFFFFF` | **17.85:1** (`PASS`) | `≥ 4.5:1` |
| `text.secondary` on `bg.canvas` | `#A9B7C9` on `#0A0F16` | **9.43:1** (`PASS`) | `#334155` on `#F8FAFC` | **9.90:1** (`PASS`) | `≥ 4.5:1` |
| `text.secondary` on `bg.surface` | `#A9B7C9` on `#111822` | **8.75:1** (`PASS`) | `#475569` on `#FFFFFF` | **7.58:1** (`PASS`) | `≥ 4.5:1` |
| `text.muted` on `bg.surface` | `#8B9CB3` on `#111822` | **6.37:1** (`PASS`) | `#52627A` on `#FFFFFF` | **6.20:1** (`PASS`) | `≥ 4.5:1` |
| `action.primary.ink` on `action.primary.bg` | `#041612` on `#2DD4BF` | **10.00:1** (`PASS`) | `#FFFFFF` on `#0F766E` | **5.47:1** (`PASS`) | `≥ 4.5:1` |
| `action.primary.ink` on `action.primary.hover` | `#041612` on `#5EEAD4` | **12.58:1** (`PASS`) | `#FFFFFF` on `#115E59` | **7.58:1** (`PASS`) | `≥ 4.5:1` |
| `action.link` on `bg.canvas` / `bg.surface` | `#2DD4BF` on canvas/surface | **10.32:1 / 9.58:1** (`PASS`) | `#0F766E` on canvas/surface | **5.23:1 / 5.47:1** (`PASS`) | `≥ 4.5:1` |
| `focus.ring` on `bg.canvas` / `bg.surface` | `#38BDF8` on canvas/surface | **8.97:1 / 8.32:1** (`PASS`) | `#0369A1` on canvas/surface | **5.67:1 / 5.93:1** (`PASS`) | `≥ 3.0:1` |
| `border.control` on `bg.surface` | `#5B6E87` on `#111822` | **3.42:1** (`PASS`) | `#64748B` on `#FFFFFF` | **4.76:1** (`PASS`) | `≥ 3.0:1` |
| `status.success.fg` on `status.success.bg` | `#6EE7B7` on `#0B241D` | **10.73:1** (`PASS`) | `#065F46` on `#ECFDF5` | **7.29:1** (`PASS`) | `≥ 4.5:1` |
| `status.error.fg` on `status.error.bg` | `#FCA5A5` on `#2B1216` | **9.21:1** (`PASS`) | `#991B1B` on `#FEF2F2` | **7.60:1** (`PASS`) | `≥ 4.5:1` |
| `status.warning.fg` on `status.warning.bg` | `#FCD34D` on `#261E0B` | **11.44:1** (`PASS`) | `#92400E` on `#FFFBEB` | **6.84:1** (`PASS`) | `≥ 4.5:1` |

### Typography, Rhythm, Grid & Control Tokens
- **Font Families (Independently Licensed):** Display **`Space Grotesk`** (SIL OFL 1.1; Latin/Latin-Ext); Body **`Inter`** (SIL OFL 1.1; Latin/Latin-Ext/tabular numerals); Technical Labels **`JetBrains Mono`** (SIL OFL 1.1). *Future Bangla (`bn`) readiness:* pair with `Noto Sans Bengali` or `Hind Siliguri` (SIL OFL) and verify shaping and `1.65+` line-height on physical devices (`03-design-system/TYPOGRAPHY_SYSTEM.md`).
- **Fluid Type Scale & Measure:** `H1`: `clamp(2.125rem, 1.35rem + 3.2vw, 4.25rem)` (line-height `1.06`, tracking `-0.03em`, max `22ch`); `H2`: `clamp(1.75rem, 1.25rem + 2.1vw, 3rem)`; `H3`: `clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem)`; `Lead`: `clamp(1.0625rem, 1rem + 0.25vw, 1.25rem)`; `Body`: `1rem` (`16px`, line-height `1.6`, max `65ch`); `Mono Label`: `0.75rem`.
- **Grid, Gutters, Spacing & Controls:** Max container `1280px`; Grids: `12-col` desktop (`40px` gutter, `32px` gap), `8-col` tablet `768px` (`24px` gutter, `24px` gap), `4-col` mobile `390px`/`320px` (`16px` gutter, `16px` gap); Rhythm scale `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128 px`; Radii `6 / 12 / 16 / 999 px`; Minimum interactive control target **`44×44px`** (inputs `44–48px` height).

---

## 5. Component, State & Motion Specification

### Core Component Anatomy & States

| Component | Anatomy | Documented States | Responsive & Accessibility Rules |
| --- | --- | --- | --- |
| **Header / Nav** | Brand mark + inline links (`>1100px`) or drawer toggle (`≤1100px`) + primary CTA | Default (`80px`), Scrolled (`64px`), Drawer Open, Focus-visible | Single `<header>` landmark; `aria-expanded` & `aria-controls` on toggle; unique IDs |
| **Primary / Secondary CTA** | Pill container (`≥44px` height) + label + optional directional icon | Default, Hover, Active, Focus-visible (`2px` ring), Disabled/Busy | Full-width on `320–390px` stacked forms; never rely on color alone for busy state |
| **Text Link** | Inline or standalone anchor with underline or directional arrow | Default, Hover, Visited, Focus-visible | `≥ 4.5:1` contrast; visible underline inside body prose |
| **Service Card** | Title, 2-line summary, slug CTA (`Explore →`), `1px` border | Default, Hover (subtle border highlight), Focus-within | Stretched accessible link or clean card button; `3-col` → `2-col` → `1-col` |
| **Content / Media Frame** | Aspect-locked container (`16:10` / `4:3`) + caption/label badge | Loaded, Still Fallback, Missing/Null (`0px` collapse) | Explicit `width`/`height` or `aspect-ratio` to keep `CLS ≤ 0.1` |
| **Disclosure / FAQ** | Native `<details>` + `<summary>` + chevron indicator | Collapsed, Expanded, Hover, Focus-visible | Zero-JS baseline (`EVD-025`); keyboard `Enter`/`Space` native support |
| **Form Input / Textarea** | Visible `<label>` + required indicator + control + helper/error text | Idle, Focus, Invalid (`aria-invalid`), Read-only/Busy | `16px` min font-size on mobile (prevents iOS zoom); `44px+` height |
| **Status Feedback** | Semantic tint surface + icon + headline + recovery action | Success (`role="status"`), Error (`role="alert"`), Warning/Degraded | Meets `≥ 7:1` contrast in both directions; never exposes raw stack traces |
| **Modal / Drawer Dialog** | Backdrop + scrollable panel + close button (`44×44px`) + body | Closed, Open, Submitting-locked | Focus trap, `Escape` close, focus return, `100dvh` internal scroll, body scroll lock |

### Motion System Specification (CSS-First, Original SafeDev Rhythm)

All content and controls are **immediately usable before any animation** (zero blocking preloader; replaces `EVD-029`).

| Pattern | Purpose | Trigger | Proposed Duration & Easing | Interruption Behavior | `prefers-reduced-motion` Equivalent |
| --- | --- | --- | --- | --- | --- |
| **Header Compression** | Preserve vertical viewport while keeping navigation reachable | Scroll `> 48px` | `300ms` `cubic-bezier(0.2, 0, 0, 1)` (height/bg/border) | Immediately reverses smoothly if user scrolls back to top | Instant `0ms` state swap (`80px` ↔ `64px`) |
| **Mobile Nav / Inquiry Drawer** | Orient user to modal overlay context | Toggle click / `Escape` | `280ms` enter / `200ms` exit (`opacity` + `12px` slide) | Closing mid-open cancels cleanly and restores focus immediately | Instant `0ms` visibility toggle (no slide) |
| **Interactive Hover / Focus** | Confirm pointer or keyboard target | Hover / Focus-visible | `160ms` `cubic-bezier(0.2, 0, 0, 1)` (border/bg color) | Interruptible CSS transition | Instant `0ms` color/border change; `2px` focus ring always preserved |
| **Section Entrance** | Gentle editorial cadence below the fold | Viewport intersection | `240ms` subtle opacity + `8px` rise (above-fold always `opacity: 1`) | Plays once; content never trapped at `opacity: 0` if JS fails | Disabled (`opacity: 1`, `transform: none` immediately) |
| **Hero Visual** | Communicate engineering structure without visual fatigue | Static default (optional subtle hover highlight) | Static SVG/AVIF still by default (no `14s` spinning orb or `64s` 3D wall) | N/A | Identical lightweight static still |

---

## 6. Asset Manifest

*Video Policy:* No video is required for Release 1. If meaningful product or testimonial video enters a later release, it **must** ship with an explicit poster image, visible play/pause & mute controls, and synchronized WebVTT captions (`09-assets/ASSET_PRODUCTION_BRIEF.md`).

| Asset ID | Route & Slot | Source & Rights Status | Aspect Ratio & Dimensions | Mobile Focal Point | Responsive Candidates | Poster & Lightweight Fallback | Alt / Decorative Decision | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `SD-AST-01` | Global Header, Footer & Favicon (`brand-mark`) | Owner-supplied SVG logo *(unassigned; review-only typographic wordmark used now)* | Flexible wordmark (`height 28–32px`) + `1:1` icon (`512×512`) | Left-aligned | Inline SVG + `32px`/`180px`/`512px` PNG icons | Inline SVG text wordmark (`< 2 KB`) | `alt="SafeDev"` on home link (or `aria-label` on link + `aria-hidden` SVG) | `NEEDED` *(Review-only placeholder active)* |
| `SD-AST-02` | `/` Hero Visual (`hero-architecture`) | Original SafeDev conceptual system diagram *(Phase 02 vector draft)* | Desktop `16:10` (`1200×750`); Mobile `4:3` (`800×600`) | Center-top (core nodes visible) | Inline/external SVG or WebP/AVIF (`400w`, `800w`, `1200w`) | Static crisp SVG still (`< 25 KB`), zero JS required | Meaningful `alt` describing conceptual architecture layers + visible `"Conceptual"` caption | `REVIEW-ONLY` *(Original; refine at Phase 02 lock)* |
| `SD-AST-03` | `/services/[slug]` Optional Capability Diagrams (`service-diagram-*`) | Original SafeDev capability schematics (up to 6) | `16:10` (`960×600`) | Center | SVG or WebP/AVIF (`480w`, `960w`) | Optional slot — collapses cleanly to `0px` if absent | Meaningful `alt` summarizing workflow/architecture; marked conceptual | `NEEDED` *(Optional; graceful collapse verified)* |
| `SD-AST-04` | Global UI Icon Set (`icons`) | Open-source MIT/ISC stroke icon set (e.g., Lucide, `1.5px` stroke) | `1:1` (`20×20` / `24×24`) | N/A | Inline SVG sprites | Inline SVG | `aria-hidden="true"` when paired with text; explicit `aria-label` on icon-only controls | `APPROVED` *(Provisional MIT/ISC standard)* |
| `SD-AST-05` | All Routes Social Share (`og-default` + per-route OG) | Branded SafeDev OG card generator/template | `1.91:1` (`1200×630`) | Center-left headline safe zone | Static PNG/WebP `1200×630` | Branded typographic OG card | Social metadata `og:image:alt` | `NEEDED` *(After brand mark & polarity lock)* |
| `SD-AST-06` | Conditional `/work/[slug]` Case Media (`case-media-*`) | Owner-cleared client project captures *(inactive in default launch)* | `16:10` (`1600×1000`) & mobile `4:3` (`800×600`) | Subject-specific focal point per asset | AVIF/WebP (`480w`, `800w`, `1200w`, `1600w`) | Blurred/solid surface placeholder with reserved `aspect-ratio` | Descriptive `alt` grounded in verified project facts | `NEEDED` *(Gated on `/work` activation & client clearance)* |
| `SD-AST-07` | Conditional `/about` Leadership Portraits (`team-portrait-*`) | Owner-supplied portraits with consent *(inactive by default)* | `4:5` (`800×1000`) | Upper-third face focal point (`object-position: 50% 20%`) | AVIF/WebP (`400w`, `800w`) | Omit block cleanly if absent | `alt="[Name], [Role] at SafeDev"` | `NEEDED` *(Optional; omitted until supplied)* |

---

## 7. Source Traceability & Observed Checks

### Source Traceability Table (DOM Measurements vs. Visual Observations)

| SafeDev Design Choice | Reference Evidence & Package Path | Reference Status | Distinction & SafeDev Translation |
| --- | --- | --- | --- |
| Media-led hero + proof-before-detail editorial cadence | `EVD-001`, `EVD-002`, `EVD-003` (`02-visual-research/GLOBAL_ART_DIRECTION.md`, `HOMEPAGE_SECTION_BLUEPRINT.md`, `SECTION_SPECIFICATIONS.json`) | `EVD-002`: `VERIFIED` (DOM `1440×900`, `16px` body); `EVD-001/003`: `OBSERVED` (`0` exported screenshots, `GAP-001`) | Translated into SafeDev's original slate/paper palette, static `H1`, and conceptual architecture visual (defaulting to Engineering Standards until client proof is cleared). |
| `1100px` nav collapse, `768px` tablet grid, `320px` overflow fix | `EVD-004`, `EVD-007`, `EVD-028` (`08-responsive/BREAKPOINT_REGISTRY.json`, `MOBILE_LAYOUT_BLUEPRINT.md`) | `VERIFIED` (36 width probes + 10 homepage viewports; real-device touch/zoom unverified `GAP-006`) | Adopted `1100px` nav collapse and full-height drawer (`EVD-007`) while eliminating the `320px` `15px` width delta / container overflow (`EVD-004`). |
| Stable `/contact` + accessible Inquiry Overlay + 6 states | `EVD-011`, `EVD-012` (`04-components/COMPONENT_STATE_MATRIX.csv`, `07-functional-research/FORM_STATE_SPECIFICATIONS.md`) | `VERIFIED` open DOM/frame only (submission/error/retry untested `GAP-005`; mobile scrollbar observed `EVD-012`) | Specified full 6-state machine (`idle`–`retry`), `idempotency_key`, `100dvh` internal scroll, and zero horizontal overflow on mobile. |
| Unified `/services/[slug]` + native `<details>` FAQ + conditional `/work` | `EVD-013`, `EVD-015`, `EVD-016`, `EVD-025` (`02-visual-research/PAGE_BY_PAGE_VISUAL_ANALYSIS.md`) | `VERIFIED` desktop `1280×720` (`82/117` routes unopened `GAP-003`; interior mobile unsampled `GAP-009`) | Unified all 6 capabilities under one responsive detail template with stress-tested long titles/missing media; gated `/work` progressive reveal (`EVD-013`) on cleared proof. |
| Lightweight CSS-first motion & no blocking preloader | `EVD-021`, `EVD-027`, `EVD-029` (`05-motion-system/MOTION_TOKENS.json`, `12-brand-governance/DESIGN_FIDELITY_AND_ANTI_AI_SLOP_RULES.md`) | `EVD-021/027`: `VERIFIED` (only 4 CSS timings measured); `EVD-029`: `OBSERVED` (`GAP-002`) | Replaced `14s` orbit, `64s` 3D wall, and preloader with `160–300ms` CSS transitions, static hero still, and full `prefers-reduced-motion` parity. |

### Checks Run vs. Design Reviews vs. Pending Interactive Checks

| Check Category | Type | Outcome |
| --- | --- | --- |
| **WCAG 2.2 AA Contrast (30 pairs across Directions A & B)** | **Executed (Python calculation)** | `30 / 30 PASS` (`≥ 4.5:1` text, `≥ 3.0:1` UI/focus); exact ratios recorded in Section 4. |
| **Artifact & Schema Integrity (`tokens.json`, `fixtures.json`, 5 SVGs, `review-board.html`)** | **Executed (file generation & size check)** | All 9 Phase 02 files generated cleanly inside `docs/design/phase-02/`; zero existing files modified. |
| **Layout, `320px`/`390px` Reflow, Long Copy & State Legibility** | **Design Review (static vector & CSS math)** | Verified `288px` inner track at `320px` (`16px` gutters), `44px+` touch targets, `65ch` measure, `max-width: 22ch` H1 wrap, and `null`-media collapse. |
| **Keyboard Navigation, Focus Trap, Real-Device Soft Keyboard, DOM & HTTP 404/API Checks** | **Pending (Interactive Build — Phase 03/04)** | Reserved for Playwright & manual screen-reader/device verification once scaffolded; cannot be executed on static SVGs. |

---

## 8. Phase 03 Scaffold Readiness Verdict & Decision Schedule

**Verdict for Phase 03 Scaffold Readiness:** `PARTIAL`

**Reason:** Phase 03 has complete, implementation-ready semantic tokens (`tokens.css` / `tokens.json`), responsive breakpoints (`1440` / `1100` / `768` / `390` / `320`), component state contracts, and core shell/navigation/template specifications to scaffold the application shell using provisional Direction A (`data-theme="dark"`) and local synthetic fixtures. However, locking the production visual baseline, authoritative repository root, Supabase integration, and public launch requires owner sign-off at the gates below.

### Decisions Grouped by When They Are Needed

1. **Design Lock (Before Locking Production Visuals):**
   - Approve **Direction A (Dark-First)** vs. **Direction B (Light-Editorial)** polarity.
   - Supply official **SafeDev brand mark / logo files** (or approve refining the typographic wordmark).
   - Confirm Release 1 activation status of conditional **`/work`** (cleared case studies) and **`/insights`** (editorial owner + launch articles).
2. **Scaffold (Before Initializing Production Codebase in Phase 03):**
   - Confirm authoritative **implementation workspace root & prototype ownership**: greenfield in `/Users/mhl/Documents/Personal/SafeDev` vs. carrying forward any assets/code from `/Users/mhl/Documents/ChatGPT/SafeDev`.
   - Confirm **framework, hosting & tooling** (prior draft context: Next.js App Router + React + TypeScript + Tailwind CSS + Playwright; English-first `en`).
3. **Integration (Before Any Supabase Connection, Provisioning, or Schema Phase — Owner Account Boundary):**
   - **Mandatory Pre-Connection Gate:** Per owner directive, SafeDev will use a **different Supabase account** from any account currently connected or available in this environment. Before any connection, sign-in, account discovery, project linking, provisioning, credential lookup, or `select 1` verification, the agent **must notify the owner**, state the purpose, proposed access scope, and intended development project (`safedev-dev`) / organization, and **wait for the owner to connect or identify the correct account and explicitly authorize proceeding**.
   - Confirm target organization, region (`ap-southeast-1` Singapore recommended; `ap-south-1` Mumbai alternative), and agreement to any nonzero cost. Keep passwords and privileged keys (`sb_secret_...`) strictly out of chat, source, and reports.
4. **Public Launch (Before Opening Live Traffic & Intake):**
   - Supply **official SafeDev contact email**, **notification destination**, **follow-up SLA wording**, and **owner-approved `/privacy` legal copy & retention policy** (`GAP-005`).
   - Supply any cleared client proof, portraits, or original capability media (`GAP-010`) and optional external booking URL if `/book` is activated later.

### Phase 03 Implementation Handoff Summary
Phase 03 may implement the responsive `SiteShell`, sticky scroll-compressing `Header` (`80px → 64px`), `1100px`-collapsing `MobileNavDrawer` (with focus trap, `Escape`, and focus restoration), semantic CSS token layer (`tokens.css` supporting instant `dark`/`light` toggle), `Footer`, and `Home` / `Services` / `Service Detail` / `About` / `Contact` / `Privacy` / `404` route shells bound to local synthetic fixtures (`fixtures.json`) — keeping polarity, wordmark, conditional `/work` & `/insights` flags, and Supabase wiring cleanly configurable and provisional until each gate above is approved.
