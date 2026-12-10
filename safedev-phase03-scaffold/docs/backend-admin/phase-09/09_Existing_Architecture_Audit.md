# SafeDev Technologies — Phase 09 Existing Architecture Audit

- **Date:** 8 December 2026
- **Phase:** 09 — Backend & Admin Architecture Audit and Implementation Blueprint (Read-Only Audit + Documentation Only)
- **Active Application:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`
- **Planning Target:** Supabase Project Reference `gxofiooshytssdgvrwxw` (`https://gxofiooshytssdgvrwxw.supabase.co`) — *planning target only; zero connection or mutation performed*
- **Preserved Baseline:** Phase 06 (`BUILD_ID=m6VzvepmK8OwAMySGwsGJ`), Phase 07 (`PHASE_07_ADMINISTRATIVELY_CLOSED_WITH_VALIDATION_GAPS`), Phase 08 (`PRODUCTION_READINESS_ASSESSMENT_COMPLETE`), `09A_candidate_manifest.sha256` (`da34b84aa429679d07395334a18994b0a8aebe7b7bdd41229cfe1f732a8ffc4d`)

---

## 1. Epistemic Labels Used Across Phase 09 Reports

Every finding and design decision in this report suite distinguishes:
- **`[VERIFIED]`:** Directly observed in repository source files, configuration, `node_modules` manifests, or signed-off Phase 06–08 evidence.
- **`[RECOMMENDATION]`:** Architectural or engineering design proposal for future authorized phases (Phases 10–15).
- **`[ASSUMPTION]`:** Working premise that must be verified before coding begins.
- **`[UNKNOWN]`:** Information unavailable in local read-only audit (e.g., live hosted Supabase project `gxofiooshytssdgvrwxw` schema, Auth settings, API key tier, or plan tier).
- **`[OWNER DECISION REQUIRED]`:** Governance, legal, business, or account decision reserved for the SafeDev Technologies project owner.

---

## 2. Framework, Runtime & Dependency Audit `[VERIFIED]`

### 2.1 Core Stack & Installed Versions
Verified from `package.json:1-25` and `node_modules/{next,react,typescript,@playwright/test}/package.json`:

| Package | Declared Range (`package.json`) | Exact Installed Version | Role |
| :--- | :--- | :--- | :--- |
| `next` | `^16.0.0` | `16.4.6` | App Router framework (`engines.node >= 20.9.0`) |
| `react` | `^19.0.0` | `19.3.1` | UI runtime |
| `react-dom` | `^19.0.0` | `19.3.1` | DOM renderer |
| `typescript` | `^5.7.0` | `5.9.3` | Strict static typing (`strict: true`, `noUncheckedIndexedAccess: true` in `tsconfig.json:10-11`) |
| `@playwright/test` | `^1.50.0` | `1.65.2` | End-to-end browser verification |
| `eslint` / `eslint-config-next` | `^9.0.0` / `^16.0.0` | `9.x` / `16.x` | Flat config (`eslint.config.mjs:1-10`) with Core Web Vitals + TypeScript rules |
| `@types/node` | `^22.0.0` | `22.x` | Node.js type definitions |

- **Runtime Dependency Surface `[VERIFIED]` (`package.json:14-18`):** Contains **only** `next`, `react`, and `react-dom`. Zero Supabase SDKs (`@supabase/supabase-js`, `@supabase/ssr`), zero email SDKs, zero schema validation libraries (`zod`), and zero CSS frameworks (custom semantic CSS tokens in `src/styles/{tokens,globals,home,interior}.css`).
- **Build & Dev Scripts `[VERIFIED]` (`package.json:6-13`):** `dev` (`next dev -p 7000`), `build` (`next build`), `start` (`next start -p 7000`), `typecheck` (`tsc --noEmit`), `lint` (`eslint .`), `test:e2e` (`playwright test`).
- **Next.js Configuration `[VERIFIED]` (`next.config.ts:1-8`):** Sets only `reactStrictMode: true` and `poweredByHeader: false`. Zero `headers()`, zero `images.remotePatterns`, zero `redirects()`, zero `outputFileTracingRoot`.
- **Environment Files `[VERIFIED]`:** `ls -la .env*` confirmed `NO_ENV_FILES` inside the scaffold; zero secrets or `NEXT_PUBLIC_` credentials exist.

---

## 3. App Router Structure, Routes & Component Boundaries `[VERIFIED]`

### 3.1 Existing Route Inventory
No route groups `(marketing)` or `(admin)` exist yet (`src/app/` is flat).

| Route Path | Source File | Rendering Mode | Current Status |
| :--- | :--- | :--- | :--- |
| `/` | `src/app/page.tsx` | Static (`○`) Server Component | Active; 6-band Homepage |
| `/services` | `src/app/services/page.tsx` | Static (`○`) Server Component | Active; 6 anchored PDF services (`01`–`06`) |
| `/services/[slug]` | `src/app/services/[slug]/page.tsx` | SSG (`●`) via `generateStaticParams()` (`lines 12-14`) | Active for 6 published slugs; returns `notFound()` (`404`) for unknown/draft slugs (`lines 39-41`) |
| `/how-we-work` | `src/app/how-we-work/page.tsx` | Static (`○`) Server Component | Active; 5-step delivery workflow |
| `/about` | `src/app/about/page.tsx` | Static (`○`) Server Component | Active; company overview |
| `/contact` | `src/app/contact/page.tsx` | Dynamic (`ƒ`) Server Component (`searchParams`, `lines 24-45`) | Active; pre-fills `?service=` and handles `?preview=` |
| `/privacy` | `src/app/privacy/page.tsx` | Static (`○`) Server Component | Active as `[REVIEW-ONLY PLACEHOLDER]` (`lines 26-30`) |
| `/verify-states` | `src/app/verify-states/page.tsx` | Static (`○`) Server Component | **Internal harness returning HTTP `200`** — must be removed/gated before public launch (`P08-R06`) |
| `POST /api/inquiry` | `src/app/api/inquiry/route.ts` | Dynamic (`ƒ`, `runtime = "nodejs"`, `dynamic = "force-dynamic"`, `lines 8-9`) | Active in `local-preview` mode only |
| `/work`, `/insights`, `/pricing`, `/book` | *(No route files; `SITE_CONFIG.features.*Active = false` at `src/config/site.ts:32-38`)* | `src/app/not-found.tsx` | Inactive; genuine HTTP `404` |

### 3.2 Server vs. Client Component Boundaries `[VERIFIED]`
- **Server Components (Default):** `RootLayout` (`src/app/layout.tsx`), `SiteShell` (`src/components/layout/SiteShell.tsx`), `Footer` (`src/components/layout/Footer.tsx`), `ServiceDetailView` (`src/components/services/ServiceDetailView.tsx`), `SharedBlocks` (`src/components/ui/SharedBlocks.tsx`), and all `src/app/**/page.tsx` pages.
- **Client Components (`"use client"`):** Strictly isolated to 3 interactive files:
  1. `src/components/layout/Header.tsx:1` — scroll compression (`window.scrollY > 48`), active pathname highlight, mobile drawer toggle.
  2. `src/components/layout/MobileNavDrawer.tsx:1` — modal dialog, focus trap, Escape/backdrop close, route-change auto-close.
  3. `src/components/contact/ContactFormShell.tsx:1` — form state, client-generated opaque `idempotencyKey`, `fetch("/api/inquiry")`, retry with preserved fields, accessibility focus on first invalid input.

### 3.3 Critical Layout Refactor Finding for Admin Panel `[VERIFIED]` / `[RECOMMENDATION]`
`src/app/layout.tsx:20-26` `[VERIFIED]` unconditionally wraps `{children}` in `<SiteShell>` (which renders public `<Header />` and `<Footer />`). In Phase 11, refactor into Next.js App Router route groups — `(marketing)/layout.tsx` (wrapping `<SiteShell>`) and `(admin)/layout.tsx` (isolated admin workspace) — so public navigation never leaks into `/admin/*` while preserving 100% of existing public URLs and DOM structure `[RECOMMENDATION]`.

---

## 4. Data Access, Fixtures & TypeScript Model Audit `[VERIFIED]`

### 4.1 Content Repository & Fixture Architecture
- **`src/content/repository.ts:1-99`:** Implements a clean **storage-provider-independent repository interface** (`getPublishedServices()`, `getPublishedServiceBySlug()`, `isPublishedServiceSlug()`, `getPdfServices()`, `getHomepageContent()`, `getInteriorContent()`, `getSiteContent()`). All functions are currently synchronous, reading from local typed fixtures and enforcing `item.status === "published"`.
- **TypeScript Models (`src/content/types.ts:1-60`):** Defines `PublicationStatus`, `ServiceRecord`, `PdfServiceEntry`, `WorkCommitment`, `EngineeringValue`, `DeliveryStep`, and `InquiryUiState`.
- **Fixture Files:**
  - `src/content/fixtures.ts` — `BRAND_COPY`, `ENGINEERING_VALUES`, `DELIVERY_STEPS`, `RAW_SERVICE_FIXTURES` (6 published services + 1 `draft-internal-capability` fixture for `404` isolation verification), and `STRESS_TEST_SERVICE_FIXTURE`.
  - `src/content/home-fixtures.ts` — `HOME_PDF_COPY`, `PDF_SERVICES` (`lines 62-122`, 6 authoritative PDF services `01`–`06`), `PDF_COMMITMENTS` (4 commitments).
  - `src/content/interior-fixtures.ts` — `SERVICES_PDF_COPY`, `HOW_WE_WORK_PDF_COPY`, `ABOUT_PDF_COPY`, `CONTACT_PDF_COPY` (including `reservedConfirmedDeliveryCopy` at `lines 118-119`, verified unexposed in `local-preview`).
- **Two-Layer Service Taxonomy `[VERIFIED]`:** `PDF_SERVICES` (`home-fixtures.ts:62-122`) maps 6 `/services#<anchor>` entries many-to-many onto 6 `/services/[slug]` technical detail pages (`fixtures.ts:48-259`), e.g., `web-application-development` and `mobile-app-development` both link to `web-mobile-applications`; `api-integration-cloud-solutions` links to `api-integration` and `cloud-architecture`.

### 4.2 Planned Domain Discrepancy Identified `[VERIFIED]`
- **`src/config/site.ts:8`:** Defines `PLANNED_DOMAIN = ["safedevtechnologies", "com"].join(".")` (`safedevtechnologies.com`), rendered in `src/components/layout/Footer.tsx:26,69`.
- **Owner's Phase 09 Planning Decision:** Selected domain is **`safedev.technology`** (not purchased yet; canonical `https://safedev.technology`, `www` -> apex redirect).
- **Disposition:** Documented for update in authorized Phase 13; `src/config/site.ts` remains untouched during Phase 09.

---

## 5. Contact Inquiry Implementation & Security Controls `[VERIFIED]`

Inspected across `src/app/api/inquiry/route.ts`, `src/lib/inquiry/{contract,validation,processor}.ts`, and `src/components/contact/ContactFormShell.tsx`:

- **Reusable Production-Grade Contracts (Preserve, Do Not Rewrite):**
  - `INQUIRY_LIMITS` (`contract.ts:7-16`): `maxBodyBytes: 16_384`, `name: 2–120`, `email <= 254`, `company <= 120`, `message: 15–4000`, `idempotencyKey: 16–128`.
  - `FORBIDDEN_CLIENT_OVERRIDE_KEYS` (`contract.ts:18-29`): Blocks client attempts to inject `mode`, `recipient`, `simulateFailure`, `bypassValidation`, etc. (`400 rejected-override`).
  - `InquiryPersistenceAdapter` & `InquiryNotificationAdapter` (`contract.ts:85-98`): Hexagonal port interfaces allowing a drop-in `SupabaseInquiryPersistenceAdapter` in Phase 12 without rewriting `route.ts` or `validation.ts`.
  - `route.ts` Security Guards: Same-origin enforcement (`sec-fetch-site`/`origin`/`referer` -> `403`, `lines 11-43`), media-type whitelist (`415`, `lines 95-110`), `16 KB` body cap (`413`, `lines 112-160`), file-upload rejection (`400`, `lines 135-141`), `Cache-Control: no-store`, and zero-PII `303` redirect for no-JS submissions (`lines 69-82`).
  - `processor.ts` Idempotency: SHA-256 `computePayloadHash()` (`lines 21-30`), `409 idempotency-conflict` on key reuse with changed payload (`lines 136-144`), and decoupled notification execution (`lines 147-166`).
- **Verified Security & Backend Gaps:**
  - `getServerInquiryMode()` (`processor.ts:58-60`) is hardcoded to `"local-preview"`.
  - Zero rate limiting and zero bot/spam mitigation (`P08-R03`).
  - Zero HTTP security headers in `next.config.ts` (`P08-R04`).
  - Zero authentication or session infrastructure anywhere in `src/`.
  - `src/app/layout.tsx:14-17` preserves `robots: { index: false, follow: false }`.

---

## 6. Testing Infrastructure & Preserved QA Baseline `[VERIFIED]`

| Suite | Location | Runner | Verified Coverage |
| :--- | :--- | :--- | :--- |
| Playwright E2E | `tests/scaffold.spec.ts` (`playwright.config.ts`) | `npm run test:e2e` (Chromium, `localhost:7000`) | 6 tests: core journeys, HTTP `404` on inactive/draft routes, Contact validation/retry/PII hygiene, skip-link/reduced-motion, breakpoints (`1440`–`320px`) & zero overflow, PDF headings/anchors. |
| Inquiry Unit Tests | `tests/inquiry-processor.test.ts` | Node `node:test` (`test-doubles.ts`) | 7 tests: local-preview isolation, optional company & override rejection, concurrent idempotency deduplication, `409` conflict, `503` retry, notification decoupling, disabled mode. |
| Production HTTP Audit | `scripts/verify-http.mjs` | Node script | 35 HTTP/SSR/API assertions. |
| DOM/Contrast Audit | `scripts/qa-audit-phase08.mjs` | Node script | 12 static DOM/contrast/transfer assertions. |

- **Outstanding Phase 07 Validation Gaps Preserved (`docs/qa/phase-07/07_Final_Administrative_Closure.md`):** macOS Safari, Firefox, `/privacy` browser screenshot (`P7-ADV-02`), Safari + VoiceOver (`P7-ADV-01` drawer inertness), physical iOS/Android, Windows NVDA, and Lighthouse lab CWV remain `PENDING`. No WCAG 2.2 AA certification is claimed.
- **Reusable Assets to Preserve `[RECOMMENDATION]`:** Preserve all CSS design tokens, brand palette (`#1E1E1E`/`#FEC418`/`#FFFFFF`), verified responsive layouts, `src/lib/inquiry/{contract,validation,processor}.ts`, `src/content/repository.ts` (evolve to async with static fallback), and unused `HeroArchitectureVisual.tsx` + `hero-architecture-still.svg` (`P08-R10`) untouched until a dedicated authorized cleanup step.
