# SafeDev — Phase 1: Foundation Baseline

**Phase:** Phase 1 — Foundation (`11-implementation/IMPLEMENTATION_ROADMAP.md`)  
**Status:** `PARTIAL` (Independent foundation architecture, brand schema, and route scope completed; visual/commercial launch blocked on unresolved owner inputs)  
**Destination Workspace:** `/Users/mhl/Documents/Personal/SafeDev`  
**Research Source:** `PARADIGMA_WEBSITE_DEEP_RESEARCH` (extracted from `PARADIGMA_WEBSITE_DEEP_RESEARCH_PACKAGE.zip` to `/tmp/paradigma_research`)

---

## 1. Destination Workspace & Environment Audit

| Check | Observed Outcome | Status |
| --- | --- | --- |
| Workspace directory | `/Users/mhl/Documents/Personal/SafeDev` contains only `PARADIGMA_WEBSITE_DEEP_RESEARCH_PACKAGE.zip` (92,127 bytes). Greenfield directory; no `package.json`, `src/`, or existing app files. | `VERIFIED` |
| Version control | `git status` returned `fatal: not a git repository`. Git is not yet initialized in this workspace. | `VERIFIED` |
| Runtime toolchain | Node.js `v25.8.2` and npm `11.11.1` verified on machine. | `VERIFIED` |
| Research archive | Extracted cleanly to `/tmp/paradigma_research/PARADIGMA_WEBSITE_DEEP_RESEARCH/`. Note: reference screenshot binaries are absent from the archive (`GAP-001`). | `PARTIAL` |

---

## 2. Framework & Stack Decision (Proposed)

Per `10-technical-analysis/RECOMMENDED_TECH_STACK.md` and `11-implementation/FRONTEND_RECONSTRUCTION_ARCHITECTURE.md`:

- **Framework:** Next.js (App Router) + React + TypeScript (`strict` mode) — **Proposed**
- **Rendering Model:** Server Components (SSR/SSG) for editorial, service, case-study, legal, and SEO metadata routes; narrow client islands (`"use client"`) strictly for interactive widgets (navigation drawer, modals/overlays, conversion form, and optional quote/quiz tools).
- **Styling & Motion:** Tailwind CSS + CSS custom properties (brand-owned tokens in Phase 2). CSS transitions first; motion orchestration library only if needed for approved effects and tested for `prefers-reduced-motion`.
- **Lead & Data Contracts:** Replaceable server-side adapter for lead capture; no private prospect data or secrets in client telemetry, fixtures, screenshots, or logs.
- **QA Toolchain:** TypeScript (`tsc --noEmit`), ESLint, unit tests, and Playwright across desktop (`1440px`), tablet (`768px`), and mobile (`390px` + `320px` edge) viewports (`MASTER_FRONTEND_IMPLEMENTATION_PROMPT.md`).

---

## 3. SafeDev Brand Direction & Content Governance

### Owner-Confirmed Brand Brief
- **Brand Name:** SafeDev
- **Positioning:** Software engineering partner helping startups and established businesses simplify technological complexity and scale.
- **Vision:** Accelerate business growth and become a reliable, modern, high-quality partner in Bangladesh and abroad.
- **Mission:** Build and scale secure, maintainable digital products that solve real operational challenges through clean architecture, disciplined delivery, and direct technical collaboration.
- **Core Capabilities:**
  1. Custom Software Development
  2. Web & Mobile Applications
  3. SaaS Products
  4. AI & Workflow Automation
  5. Cloud Architecture
  6. API Integration
- **Core Values:**
  1. Technical excellence through clean code, modular architecture, type safety, and automated testing
  2. Security throughout design and delivery
  3. Transparent communication and documented handover
  4. Sustainable technology choices
- **Markets Served:** Bangladesh (domestic); USA, UK, Canada, Australia, UAE (international targets). Copy must **never** imply physical offices, local customers, certifications, or contractual commitments in these regions.

### Translation Principles (from Research to Original SafeDev Experience)
- Carry forward the reference's **media-led promise**, **proof-before-commercial-detail** hierarchy (when proof is owner-cleared), **editorial typography**, **restrained high-contrast surfaces**, **responsive rhythm**, **clear service exploration**, and **low-friction conversion** (`HOMEPAGE_SECTION_BLUEPRINT.md`, `BRAND_ADAPTATION_GUIDELINES.md`).
- Build **original** SafeDev compositions, palette, type pairing, iconography, motion cadence, and licensed/original assets. Never reuse reference assets, copy, or invented proof (`GAP-010`, `CONTENT_REPLACEMENT_MATRIX.csv`).

---

## 4. Reusable Structure (`PROPOSED_FOLDER_STRUCTURE.md` Adapted)

```text
SafeDev/
├── safedev.brand.config.json          # Brand & feature flags (created in Phase 1)
├── docs/
│   └── foundation/
│       ├── PHASE_1_FOUNDATION_BASELINE.md
│       └── ROUTE_AND_MODULE_SCOPE.json
└── src/                               # To be initialized in Phase 2+
    ├── app/                           # App Router pages, layouts, metadata, not-found/error
    ├── components/
    │   ├── layout/                    # SiteShell, Header, MobileMenu, Footer, SectionWrapper
    │   ├── ui/                        # Dialog, Button, Disclosure, SegmentedControl
    │   └── media/                     # Responsive media frames, posters, fallbacks
    ├── features/
    │   ├── conversion/                # Contact/concept request modal & validated adapter
    │   ├── quote/                     # Deferred until pricing config approved
    │   └── quiz/                      # Deferred until qualification strategy approved
    ├── content/                       # Typed registries: services, cases, insights, legal
    ├── styles/                        # Brand-owned CSS tokens, typography, reduced-motion
    └── tests/                         # Playwright journeys, a11y checks, unit tests
```

---

## 5. Unresolved Owner Decisions (Gating Phase 2 & Launch)

1. **Visual Direction & Brand Assets (`GAP-010`):** Confirm SafeDev logo files, color palette direction (dark-first vs. light editorial), typography pairing, and licensed/original imagery.
2. **Contact & Conversion Endpoints (`GAP-005`):** Confirm official SafeDev contact email, optional booking URL, and approved lead submission provider/endpoint.
3. **Commercial Scope (`GAP-004`):** Confirm whether interactive Quote Builder (`enableQuote`) and Qualification Quiz (`enableQuiz`) are in MVP scope, along with currency (`USD` vs. `BDT`) and authored pricing rules.
4. **Proof & Legal Content (`CONTENT_REPLACEMENT_MATRIX.csv`):** Supply owner-cleared case studies/testimonials (or confirm placeholder-free launch without case proof) and legal/privacy copy.
