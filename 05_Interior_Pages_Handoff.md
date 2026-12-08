# SafeDev Technologies — Phase 05 Handoff: Interior Pages, Navigation, and Local Verification

- **Date:** December 6, 2026 (Re-verified on existing scaffold)
- **Phase:** 05 — Interior Pages, Navigation, and Local Verification (Implementation & Local Preview)
- **Implementation Path:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/` (provisional local preview scaffold; verified directly in place without creating an isolated copy)
- **Local Preview URL:** `http://localhost:3103` (`noindex, nofollow`, local preview only)
- **Verdict for Phase 06:** **READY (Local Preview Verified)** — All Phase 05 interior pages (`/services`, `/services/[slug]`, `/how-we-work`, `/about`, `/contact`, `/privacy`), branded `404` recovery, verbatim PDF pages 7–11 copy and metadata, TypeScript (`0` errors), ESLint (`0` errors, `3` inherited `@next/next/no-img-element` advisories), Next.js `16.4.6` production build (`15/15` static/SSG/dynamic pages), and `35/35` production HTTP/SSR checks passed. Headless Chromium E2E remains blocked inside the macOS sandbox (`MachPortRendezvousServer: Permission denied (1100)`), while the owner's unsandboxed Mac host previously passed `6/6` Chromium E2E specs (`test-results/.last-run.json`: `status: "passed"`, `failedTests: []`).

---

## 1. Source Authority & Boundaries Observed

- **Copy & Metadata Authority:** Verbatim copy and exact `<title>` / Services meta description from `safedev-website-document.pdf` (pages 4, 7–11), with all handover instructions and proof placeholders omitted from rendered copy.
- **Visual System Authority:** Preserves the Phase 04 visual baseline from `SafeDev-Website.html` and `04_Homepage_Handoff.md` — solid `#1E1E1E` charcoal, `#FEC418` golden yellow, `#FFFFFF` white, `Inter` regular/bold typography, sharp `0px` buttons/containers, thin `1px` rules, alternating light/dark/gold editorial bands, black footer, approved geometric `S` logo (`public/images/safedev-technologies-logo.png`), and always-visible mobile `Start a Conversation` CTA. Homepage copy, 6-band order, native `<details name="service">` accordion, and hero SVG (`public/images/safedev-hero-artwork.svg`) remain intact.
- **Supabase Account Boundary (Mandatory Carry-Forward):**
  - Typed local content only (`src/content/*`). Zero Supabase SDKs, account discovery, connection, sign-in, credential lookup, linking, provisioning, schema changes, or queries occurred.
  - `safedev-dev` remains **PENDING**. The owner will use a **different Supabase account**. Before any later Supabase access, state the purpose, required access, and intended target, then wait for explicit owner authorization and confirmation of the alternate account.

---

## 2. Active Routes, HTTP Status & PDF Page-to-Route Traceability

| Route | HTTP Status | Implementation File(s) | PDF Source & Key Behavior | Exact Rendered `<title>` (PDF Page 11) |
| :--- | :---: | :--- | :--- | :--- |
| `/` | `200` | `src/app/page.tsx`, `src/content/home-fixtures.ts` | Pages 2–3, 5–6: Phase 04 6-band Homepage preserved; Band 4 links `See How We Work →` to `/how-we-work` while keeping `id="how-we-work"` for legacy bookmarks. | `SafeDev Technologies \| Custom Software & Web Development for Startups and SMEs` |
| `/services` | `200` | `src/app/services/page.tsx`, `src/content/interior-fixtures.ts` | Pages 7–8, 11: H1 `What We Build`, verbatim intro, all 6 services in order via `getPdfServices()` with preserved `#anchor` IDs, links to reconciled `/services/[slug]` technical notes and `/contact?service=<slug>`, hidden proof slot (`0px`), closing gold band `Not sure which of these you need? That is normal.` + `Start a Conversation` CTA. Exact PDF p. 11 meta description set. | `Services \| Custom Software, Web, Mobile, AI & SaaS Development - SafeDev Technologies` |
| `/services/[slug]` (6 slugs) | `200` | `src/app/services/[slug]/page.tsx`, `src/components/services/ServiceDetailView.tsx` | Pages 7–8 + preserved Phase 03 technical detail records: displays applicable verbatim PDF service overview above subordinate technical notes (`Architecture & Delivery Notes`), breadcrumbs, `Start a Conversation` CTA with `?service=<slug>`, optional-media collapse (`null` omits figure), and native `<details>` FAQ. | `<Service Title> \| SafeDev Technologies` |
| `/how-we-work` | `200` | `src/app/how-we-work/page.tsx`, `src/content/interior-fixtures.ts` | Page 9, 11: Dedicated route with H1 `How We Work`, verbatim intro, all 5 steps in order (`Start With Five Questions` including all 5 questions; `Clear Scope, in Writing`; `Build, With Progress You Can See`; `Launch Small, Learn Fast`; `Support After Launch`) in alternating light/dark bands, closing gold CTA (`Start a Conversation` → `/contact`). | `How We Work \| Clear Scope, Honest Timelines, Visible Progress - SafeDev Technologies` |
| `/about` | `200` | `src/app/about/page.tsx`, `src/content/interior-fixtures.ts` | Page 10, 11: H1 `About SafeDev Technologies`, tagline `Focus on growth. Leave technology to us.`, all 3 verbatim paragraphs (Dhaka base, international clients), `Start a Conversation` CTA and `See How We Work` link. Zero unapproved bios, founding years, or client logos. | `About \| SafeDev Technologies - Software Development in Dhaka, Working Worldwide` |
| `/contact` | `200` | `src/app/contact/page.tsx`, `src/components/contact/ContactFormShell.tsx` | Page 10, 11: H1 `Start a Conversation`, verbatim intro, 4-field form (`Name`, `Email`, `Company (optional)`, `What is technology holding back in your business?`), button `Send Message`, LinkedIn CTA (`Message this Page on LinkedIn` via `SITE_CONFIG.linkedinUrl`), explicit pre-submit `LOCAL PREVIEW ONLY` notice and non-durable local preview result, valid `/contact?service=<slug>` context pill + clear toggle, invalid/draft fallback to general inquiry. Exact PDF confirmation copy (`Thank you - your message is with us. We reply with honest next steps, not a sales script.`) is retained in `CONTACT_PDF_COPY.form.reservedConfirmedDeliveryCopy` for future live confirmed delivery only. | `Contact \| Start a Conversation - SafeDev Technologies` |
| `/privacy` | `200` | `src/app/privacy/page.tsx` | Review-only draft clearly bannered `[REVIEW-ONLY PLACEHOLDER]` until owner supplies approved legal copy and retention terms. | `Privacy Policy (Review Draft) \| SafeDev Technologies` |
| `/verify-states` | `200` | `src/app/verify-states/page.tsx` | Internal isolated preview harness (not linked in public navigation). | `Verify States \| SafeDev Technologies` |
| `/work`, `/insights`, `/pricing`, `/book`, `/not-found`, unknown & draft slugs | `404` | `src/app/not-found.tsx` | Actual HTTP `404` with branded recovery links to `/`, `/services`, `/how-we-work`, and `/contact`. Excluded from navigation and footer. | Next.js `404` |

---

## 3. Six Service Anchor-to-Detail Mappings & Updated Navigation

| # | PDF Service Name | `/services` Anchor ID | Reconciled `/services/[slug]` Detail Route(s) | Contact Prefill Slug |
| :-: | :--- | :--- | :--- | :--- |
| 01 | Custom Software Development | `#custom-software-development` | `/services/custom-software-development` | `custom-software-development` |
| 02 | Web Application Development | `#web-application-development` | `/services/web-mobile-applications` | `web-mobile-applications` |
| 03 | Mobile App Development | `#mobile-app-development` | `/services/web-mobile-applications` | `web-mobile-applications` |
| 04 | AI & Automation Solutions | `#ai-automation-solutions` | `/services/ai-workflow-automation` | `ai-workflow-automation` |
| 05 | SaaS & Digital Product Development | `#saas-digital-product-development` | `/services/saas-products` | `saas-products` |
| 06 | API Integration & Cloud Solutions | `#api-integration-cloud-solutions` | `/services/api-integration`, `/services/cloud-architecture` | `api-integration` |

- **Updated Shared Navigation (`src/config/site.ts`, `Header.tsx`, `MobileNavDrawer.tsx`, `Footer.tsx`, `page.tsx`):**
  - Desktop nav, mobile drawer, and footer all link `How We Work` directly to `/how-we-work` (replacing temporary `/#how-we-work`).
  - Homepage Band 4 adds `See How We Work →` (`/how-we-work`) while retaining `id="how-we-work"` for bookmarks.
  - Global CTA remains `Start a Conversation` → `/contact` across header (desktop & mobile), interior bands, and `404` recovery.

---

## 4. Verification Results (Re-Verified December 6, 2026)

Executed inside `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`:

| Check | Command | Result | Details |
| :--- | :--- | :---: | :--- |
| **TypeScript** | `npm run typecheck` | **PASS** | `0` errors |
| **ESLint** | `npm run lint` | **PASS** | `0` errors; `3` inherited advisory `@next/next/no-img-element` warnings (`src/app/page.tsx:52`, `src/components/layout/Footer.tsx:14`, `src/components/layout/Header.tsx:49`) |
| **Production Build** | `npm run build` | **PASS** | `15/15` static/SSG/dynamic pages compiled cleanly on Next.js `16.4.6` (Turbopack) |
| **Production HTTP/SSR Suite** | `node scripts/verify-http.mjs` (on `http://localhost:3103`) | **PASS (35/35)** | Verified all `13` active/preview `200` routes (including `/how-we-work`), all `8` inactive/unknown/draft `404` routes (`/work`, `/insights`, `/pricing`, `/book`, `/not-found`, unknown path/slug, `draft-internal-capability`), `noindex, nofollow`, exact PDF p. 11 `<title>` strings, 6 service anchors, 4-field Contact form + LinkedIn URL + local preview notice + no live confirmation leak, valid/invalid service prefill, and `200` on static logo PNG & hero SVG |
| **Playwright E2E** | `npm run test:e2e` | **BLOCKED (Sandbox)** / **PASS (Owner Host)** | Headless Chromium fails in the macOS sandbox (`MachPortRendezvousServer: Permission denied (1100)`, runtime blocker — not an assertion failure). On the owner's unsandboxed Mac host, `test-results/.last-run.json` records `status: "passed"` with `failedTests: []` (`6/6` Chromium specs passing). Remaining host-only manual/drawer/anchor/device checks are tracked separately in `09B_Host_QA_and_Restricted_Preview_Handoff.md`. |

---

## 5. Local Preview Readiness vs. Public Launch Readiness & Owner Dependencies

- **Local Preview Readiness:** **READY** — Full 5-page buyer journey (`/`, `/services`, `/how-we-work`, `/about`, `/contact`), 6 preserved `/services/[slug]` technical detail routes, exact PDF copy/metadata, and local-only preview Contact flow are verified.
- **Public Launch Readiness:** **NOT LIVE / NO-GO** — `robots: { index: false, follow: false }` remains active on all pages, planned launch domain (`safedevtechnologies [dot] com`) canonicals/robots/sitemap are deferred to release, `/privacy` is a review-only placeholder, proof slots remain hidden (`0px`), and `/contact` runs strictly in local preview mode with zero persistence or external delivery.
- **Remaining Owner Inputs:**
  1. Explicit authorization and secure connection for the owner's alternate Supabase account (`safedev-dev` remains `PENDING`).
  2. Official SafeDev Technologies contact email address and live notification destination.
  3. Final legal `/privacy` policy copy and inquiry retention schedule.
  4. Final service detail scope confirmation, optional owner-cleared proof/media, and remaining PDF p. 12 brand exports (favicon & OG cover image).
  5. Host-only browser/device checks outside the macOS sandbox (mobile drawer keyboard/resize, `OBS-01` anchor offset measurement, candidate visual baselines, Lighthouse, and physical phone/screen reader).

---

*Phase 05 re-verification and `05_Interior_Pages_Handoff.md` update are complete. Stopping here for owner review.*
