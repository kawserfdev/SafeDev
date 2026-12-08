# SafeDev Technologies — Phase 08 Architecture & Deployment Assessment (`P08-01`, `P08-02`)

- **Date:** 6 December 2026 · **Mode:** Read-Only Audit (Zero Edits)
- **Parent Report:** [08_Production_Readiness_Assessment.md](./08_Production_Readiness_Assessment.md)

---

## 1. P08-01 — Current Application & Architecture Audit

### Verified Technical Inventory (`VERIFIED`)
- **Framework & Runtime:** Next.js `16.4.6` (App Router, Turbopack), React `19.3.1`, TypeScript `5.9.3`, ESLint `9.39.5`, verified on Node `v25.8.2` (and host Node `v22.23.1`).
- **Dependency Footprint:** Production `dependencies` contain **only** `next`, `react`, and `react-dom` (minimal supply-chain risk). Dev dependencies: `@playwright/test`, `eslint`, `eslint-config-next`, `typescript`, `@types/*`.
- **Route Architecture (`15` built entries, `BUILD_ID=m6VzvepmK8OwAMySGwsGJ`):**
  - Static (`○`): `/`, `/services`, `/how-we-work`, `/about`, `/privacy`, `/_not-found`, and internal `/verify-states`.
  - SSG (`●`): `6` published `/services/[slug]` pages via `generateStaticParams()`.
  - Dynamic (`ƒ`): `/contact` (reads `searchParams` for `?service=` and `?preview=`), `POST /api/inquiry` (`runtime = "nodejs"`, `dynamic = "force-dynamic"`).
  - Inactive/Deferred (`404`): `/work`, `/insights`, `/pricing`, `/book`, `/not-found`, draft slugs, unknown paths.
- **Server / Client Component Boundaries:** All pages and `SiteShell` are Server Components by default; Client Components are tightly scoped to interactive surfaces (`Header.tsx`, `MobileNavDrawer.tsx`, `ContactFormShell.tsx`).
- **Configuration & Env Vars:** `next.config.ts` sets `reactStrictMode: true` and `poweredByHeader: false` only. Zero `.env*` files, zero `vercel.json`, zero Dockerfile, and zero CI/CD workflows exist inside the scaffold.
- **Assets:** `public/images/safedev-technologies-logo.png` (`2,311 B`), `public/images/safedev-hero-artwork.svg` (`3,520 B`), and legacy `public/images/hero-architecture-still.svg` (`4,423 B`, referenced only by unimported `HeroArchitectureVisual.tsx`).

### Architecture Readiness Classification
1. **Production-Ready Now (`VERIFIED`):** App Router structure, 5 buyer pages + 6 SSG service details, typed fixture repository with draft isolation (`status === "published"`), solid `#1E1E1E`/`#FEC418`/`#FFFFFF` design system, `QA-06-01`/`QA-06-02` fixes, and `POST /api/inquiry` request validation & idempotency contract.
2. **Preview-Only (`VERIFIED`):** `robots: { index: false, follow: false }` in `src/app/layout.tsx`, `/privacy` review-only draft, `POST /api/inquiry` locked to `local-preview`, and internal `/verify-states` harness.
3. **Incomplete / Missing for Production (`NOT VERIFIED` / `BLOCKED BY AUTHORIZATION`):** Production hosting config, security headers, favicon/OG exports (PDF p. 12), `/robots.txt`, `/sitemap.xml`, `metadataBase`/canonicals, rate limiting/bot mitigation, live persistence adapter, and email notification worker.
4. **Do Not Change:** Approved PDF copy, 6-band Homepage order, strict brand palette/typography, inactive `404` route boundaries, and Phase 06 verified interaction mechanics.
5. **Deployment Technical Risks:** (a) Internal `/verify-states` is publicly reachable (`200`) unless gated or removed; (b) `P7-ADV-03` workspace-root advisory (`/Users/mhl/package-lock.json` / `outputFileTracingRoot`) in local monorepo-like parent paths; (c) Node runtime parity (`>=22`) required on host; (d) `POST /api/inquiry` uses `runtime = "nodejs"` (requires Node serverless/container runtime, not Edge-only runtime).

---

## 2. P08-02 — Domain, Hosting & Deployment Readiness

- **Status:** **`BLOCKED BY AUTHORIZATION`** (zero hosting accounts, deployment manifests, DNS records, or TLS certificates configured).
- **Hosting Platform Assessment:** Vercel is the lowest-friction target for Next.js `16.4.6` App Router + Node.js API routes (native SSG/SSR, preview deployments, built-in TLS, secret manager, and instant deployment rollback). Any Node `>=22` container/PaaS host running `npm ci && npm run build && npm run start` is also technically compatible. **Owner must explicitly select and authorize the hosting provider.**
- **Domain, DNS & TLS Requirements (Do Not Invent Domain):**
  - Owner must confirm registration and DNS ownership of the intended SafeDev Technologies `.com` domain (`SITE_CONFIG.plannedWebsite`, configured in `src/config/site.ts`), choose canonical host (`apex` vs. `www`), configure single-hop `301`/`308` HTTPS redirect, and verify automated TLS certificate issuance.
- **Proposed 3-Tier Environment Separation:**
  1. **Local (`localhost:7000`):** `noindex, nofollow`, `local-preview` Contact, synthetic data only.
  2. **Restricted Preview (Hosted, Future Authorized):** Protected by edge authentication or IP allowlist (**never** `noindex`/`robots.txt` alone), `noindex, nofollow` preserved, `local-preview` or isolated test intake, zero shared secrets with production.
  3. **Public Production (Hosted, Future Authorized):** Confirmed HTTPS domain, live `project_inquiries` persistence + notification worker, approved `/privacy`, security headers, `/verify-states` removed/blocked, and production-only indexing activation.
- **Rollback & Monitoring Requirements:** Pin every deployment to an immutable Git commit SHA (Git repo initialization/push requires owner approval), retain previous known-good deployment for instant rollback without touching database tables, and add uptime + `5xx`/API failure alerting before public launch.
