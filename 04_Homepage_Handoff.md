# SafeDev Technologies — Phase 04 Homepage Handoff (Revised)

**Date:** 3 December 2026  
**Phase:** Phase 04 — Homepage Implementation & Local Preview (Supersedes earlier Precision Slate Phase 04 build)  
**Verdict for Phase 05:** **PARTIAL** — TypeScript, ESLint, production build, and `24/24` production HTTP/SSR verification checks pass; headless Chromium browser tests (`npm run test:e2e`) remain blocked inside the macOS sandbox by Chromium Mach-port rendezvous (`Permission denied (1100)`), so desktop/tablet/mobile visual inspection and Playwright execution should be run locally outside the sandbox before final sign-off.

---

## 1. Local Preview Location & Run Commands

- **Scaffold Root:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`
- **Start Local Preview (Development):**
  ```bash
  cd /Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold
  npm run dev -- -H localhost -p 3103
  ```
- **Start Production Preview:**
  ```bash
  cd /Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold
  npm run build && npm run start -- -H localhost -p 3103
  ```
- **Run Production HTTP/SSR Verification (`24/24`):**
  ```bash
  node scripts/verify-http.mjs
  ```
- **Run Browser Suite Locally (outside sandbox):**
  ```bash
  npm run test:e2e
  ```
- **Search Engine Crawling:** Local preview retains `robots: { index: false, follow: false }` in `src/app/layout.tsx`. Production domain SEO/canonical metadata is intentionally not activated.

---

## 2. Changed & Created Paths

All edits are strictly scoped inside `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/` plus this handoff document. Original Phase 00–03 reports, `assets/safedev-logo.png`, `docs/`, `safedev.brand.config.json`, `PARADIGMA_WEBSITE_DEEP_RESEARCH_PACKAGE.zip`, and `/Users/mhl/Documents/ChatGPT/SafeDev` remain untouched and read-only.

- `public/images/safedev-technologies-logo.png` — Copied verbatim from `assets/safedev-logo.png` (`172×172` px, `2,311` bytes).
- `public/images/safedev-hero-artwork.svg` — Original static right-weighted geometric engineering artwork (`640×520`, strict solid `#1E1E1E` / `#FEC418` / `#FFFFFF`, zero gradients).
- `src/content/types.ts` — Added `PdfServiceEntry` and `WorkCommitment` interfaces.
- `src/content/home-fixtures.ts` — Verbatim Homepage copy, 6-service PDF taxonomy, 4 work commitments, and Home SEO metadata from `safedev-website-document.pdf`.
- `src/content/repository.ts` — Exposed `getHomepageContent()`, `getPdfServices()`, and `getPdfServiceAnchorHref()` while preserving `getPublishedServices()`, `getPublishedServiceBySlug()`, and draft isolation.
- `src/config/site.ts` — Updated brand identity to `SafeDev Technologies`, approved logo path, header navigation (`Services`, `How We Work` → `/#how-we-work`, `About`, `Contact`), global CTA `Start a Conversation` → `/contact`, headquarters line, planned domain, and LinkedIn company URL.
- `src/components/layout/Header.tsx`, `MobileNavDrawer.tsx`, `Footer.tsx` — Implemented PDF page 4 shell with final geometric S logo (`>= 32 px` on `#1E1E1E`), sticky mobile-visible `Start a Conversation` CTA, and black `#1E1E1E` brand footer.
- `src/styles/tokens.css`, `src/styles/globals.css`, `src/styles/home.css` — Replaced Precision Slate tokens with strict `#1E1E1E` / `#FEC418` / `#FFFFFF` solid palette, `Inter` sans-serif typography, sharp `0px` edges, alternating dark/light/gold bands, and `SafeDev-Website.html` composition.
- `src/app/layout.tsx` & `src/app/page.tsx` — Applied exact PDF page 11 Home `<title>` and meta description (keeping `noindex, nofollow`) and implemented all 6 Homepage bands in exact order.
- `src/app/services/page.tsx` — Added all 6 PDF service anchor sections (`id="custom-software-development"`, etc.) with PDF pages 7–8 copy and links to the preserved Phase 03 `/services/[slug]` pages and `/contact?service=<slug>`.
- `scripts/verify-http.mjs` & `tests/scaffold.spec.ts` — Updated automated HTTP/SSR and Playwright verification suites to cover the revised Homepage, metadata, 6 service anchors, mobile CTA visibility, and unpublished route isolation.

---

## 3. Implemented Homepage Section Order & PDF Authority

| Order | Band & Surface | Implemented Heading / Content | PDF Source |
| :--- | :--- | :--- | :--- |
| 1 | Hero (`#1E1E1E` dark) | H1 `Focus on Growth. Leave Technology to Us.` (second sentence accented in `#FEC418`), verbatim lead copy, primary CTA `Start a Conversation` → `/contact`, secondary link `See What We Build` → `#what-we-build`, right-weighted geometric engineering artwork (`safedev-hero-artwork.svg`) | Pages 2–3, 5 |
| 2 | Positioning (`#FFFFFF` light) | H2 `Technology Should Not Slow a Good Business Down` + two verbatim positioning paragraphs in split two-column layout | Page 5 |
| 3 | What We Build (`#1E1E1E` dark, `#what-we-build`) | H2 `What We Build` + native `<details name="service">` accordion for all 6 services in exact order (first item open by default), each linking to `/services#<anchor>`, followed by verbatim sub-note `Full descriptions are on the Services page. Each item above links to its section there.` | Pages 5, 7–8 |
| 4 | How We Work (`#FFFFFF` light, `#how-we-work`) | H2 `How We Work, in Four Commitments` + 4-column ruled grid (`Clear scope, in writing`, `Progress you can see`, `Plain language`, `Honest pushback`). Standalone `/how-we-work` link omitted until Phase 05. | Page 6 |
| 5 | Problem-First Editorial (`#1E1E1E` dark) | H2 `Start With the Problem, Not the Technology` + verbatim editorial paragraph in split two-column layout | Page 6 |
| 6 | Closing CTA (`#FEC418` solid gold) | H2 `Tell us where technology is holding your business back.` + verbatim paragraph + sharp-edged `#1E1E1E` button (`#FFFFFF` ink) `Start a Conversation` → `/contact`. No embedded form or brief download. | Page 6 |

- **Proof Block (`[TO ADD - client example needed]`):** Kept unpublished (`0px` space) with zero placeholder copy or fabricated examples rendered.
- **Unpublished Routes:** `/work`, `/insights`, `/pricing`, `/book`, and `/how-we-work` are excluded from navigation/footer and return HTTP `404`.

---

## 4. Six-Service Link & Route Reconciliation

All 6 Homepage accordion items link to real anchor targets on `/services` while preserving all 6 existing Phase 03 `/services/[slug]` routes and `/contact?service=<slug>` prefill behavior:

| # | PDF Service Name (Exact) | Homepage Link Target | Reconciled `/services/[slug]` Detail Route(s) | Contact Prefill Slug |
| :--- | :--- | :--- | :--- | :--- |
| 01 | Custom Software Development | `/services#custom-software-development` | `/services/custom-software-development` | `custom-software-development` |
| 02 | Web Application Development | `/services#web-application-development` | `/services/web-mobile-applications` | `web-mobile-applications` |
| 03 | Mobile App Development | `/services#mobile-app-development` | `/services/web-mobile-applications` | `web-mobile-applications` |
| 04 | AI & Automation Solutions | `/services#ai-automation-solutions` | `/services/ai-workflow-automation` | `ai-workflow-automation` |
| 05 | SaaS & Digital Product Development | `/services#saas-digital-product-development` | `/services/saas-products` | `saas-products` |
| 06 | API Integration & Cloud Solutions | `/services#api-integration-cloud-solutions` | `/services/api-integration`, `/services/cloud-architecture` | `api-integration` |

---

## 5. Visual Traits Reproduced from `SafeDev-Website.html` & Intentional Adaptations

**Reproduced from `SafeDev-Website.html`:**
- Sticky dark header (`76px` desktop / `63px` mobile) with wide `1392px` container, generous gutters (`clamp(20px, 5vw, 80px)`), and thin `1px` rules.
- Large, tightly tracked left-aligned hero H1 (`letter-spacing: -0.055em`, `line-height: 0.96`) with gold accent on the closing phrase, sharp-edged (`0px` radius) `52px`-tall primary button, underlined secondary link, and right-weighted technical artwork that stacks below copy on mobile.
- Alternating charcoal (`#1E1E1E`) and white (`#FFFFFF`) section rhythm, split two-column editorial bands, native `<details name="service">` dark accordion with `+`/`−` disclosure toggle, 4-column light ruled process band (`4 → 2 → 1` columns), and solid golden-yellow closing panel with a dark button.

**Intentional Brand & Accessibility Adaptations:**
- **Strict Two-Color + White Palette:** Removed all radial/linear CSS gradients, warm paper `#f1eee7`, and amber `#ffb04d` from `SafeDev-Website.html` in favor of solid `#1E1E1E`, `#FEC418`, and `#FFFFFF` per PDF pages 3 & 12.
- **Accessible Gold Usage on Light Surfaces:** On Band 4 (`#FFFFFF`), step numbers `01`–`04` use `#1E1E1E` text inside solid `#FEC418` badges instead of gold text on white, strictly following PDF page 3's contrast rule (gold text on `#1E1E1E` only; `#1E1E1E` text on `#FEC418` or `#FFFFFF`).
- **Always-Visible Mobile Header CTA:** `Start a Conversation` remains visible in the sticky header at `390px` and `320px` (wrapping cleanly into a compact two-row header below `440px` with zero horizontal overflow).
- **Typography:** Consolidated to `Inter` with regular (`400`) body and bold (`700`) headings (max two weights per page per PDF page 12).
- **Hero Artwork Source:** The inline base64 JPEG from `SafeDev-Website.html` was not present as a standalone workspace asset; replaced with an original, lightweight static geometric blueprint SVG (`public/images/safedev-hero-artwork.svg`, `3.5 KB`) in strict `#1E1E1E` / `#FEC418` / `#FFFFFF`.

---

## 6. Verification Results

| Check | Command | Result |
| :--- | :--- | :--- |
| TypeScript | `npm run typecheck` | **PASS** (`0` errors) |
| ESLint | `npm run lint` | **PASS** (`0` errors; `3` advisory `@next/next/no-img-element` warnings on static explicit-dimension `<img>` tags) |
| Production Build | `npm run build` | **PASS** (`14/14` static/SSG/dynamic pages compiled cleanly via Next.js `16.4.6` Turbopack) |
| Production HTTP/SSR | `node scripts/verify-http.mjs` | **PASS** (`24/24` checks: all core routes `200`, unknown/draft/inactive `/how-we-work` routes `404`, single H1, exact PDF page 11 `<title>`, 6-band order, 6 `/services#` anchor targets, logo PNG & hero artwork SVG `200`, footer LinkedIn URL, HQ line, `noindex`, zero placeholder proof) |
| Playwright E2E | `npm run test:e2e` | **BLOCKED (Sandbox)** — Chromium fails at launch with `FATAL:base/apple/mach_port_rendezvous_mac.cc:159 bootstrap_check_in org.chromium.Chromium.MachPortRendezvousServer: Permission denied (1100)`. Inherited macOS sandbox restriction, not a test assertion failure. |

---

## 7. Phase 05 Handoff Inputs & Carry-Forward Constraints

1. **Dedicated `/how-we-work` Route (PDF Page 9):** Implement `/how-we-work` with H1 `How We Work`, 5 steps (`Start With Five Questions`, `Clear Scope, in Writing`, `Build, With Progress You Can See`, `Launch Small, Learn Fast`, `Support After Launch`), title `How We Work | Clear Scope, Honest Timelines, Visible Progress - SafeDev Technologies`, and update header/footer/Home links from `/#how-we-work` to `/how-we-work`.
2. **Interior Pages (PDF Pages 7–11):** Align `/services`, `/about`, and `/contact` (`Name`, `Email`, `Company (optional)`, `What is technology holding back in your business?`, `Send Message`, LinkedIn fallback, confirmation copy) with final PDF copy.
3. **Unresolved Launch Inputs (PDF Pages 12–13):** Domain registration confirmation, live contact email address, permission-cleared real client example(s), verified founding year, final service scope confirmation, hosting/analytics selection, and high-res brand/social export pack (`1024px` logo, LinkedIn cover/profile banners — only `assets/safedev-logo.png` is currently on disk).
4. **Supabase Account Boundary (Owner Decision — Mandatory Carry-Forward):**
   - `safedev-dev` remains `PENDING`. Zero Supabase SDK, credentials, discovery, MCP/CLI/API/Dashboard access, or provisioning occurred in Phase 04.
   - The owner will use a **different Supabase account** from any currently connected or available environment account. Before any future phase connects, signs in, discovers organizations/projects, links, provisions, or verifies Supabase, stop and obtain explicit owner authorization and account sign-in confirmation.
