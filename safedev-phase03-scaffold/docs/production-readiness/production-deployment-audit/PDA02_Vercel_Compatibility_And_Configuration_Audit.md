# SafeDev Technologies — Vercel Compatibility & Configuration Audit (`PDA02`)

- **Date:** 10 December 2026
- **Scope:** Read-only audit of Next.js `16.4.6` / Vercel deployment compatibility, runtime behavior, asset/font/CSS configuration, headers, redirects, and recommended Vercel project settings.
- **Active Application:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`
- **Status:** **`PASS (Framework Compatible)` / `FAIL (Missing Production Headers, Redirects & Engine Pin)` / `NOT VERIFIED (Vercel Dashboard)`**

---

## 1. Evidence Reviewed

- `package.json`, `package-lock.json` (`214,778 B`), `next.config.ts`, `tsconfig.json`, `src/app/layout.tsx`, `src/app/api/inquiry/route.ts`, `src/config/site.ts`, `public/images/*`
- Command outputs (`10 Dec 2026`): `ls -la vercel.json .vercel` (`NO_VERCEL_CONFIG`), `npm run typecheck` (PASS), `npm run lint` (PASS, 3 warnings).

---

## 2. Detailed Compatibility Findings

| Component | Verified Current State | Status | Production Finding / Gap |
| :--- | :--- | :---: | :--- |
| **Next.js & React** | `next: ^16.0.0` (resolved `16.4.6` Turbopack), `react: ^19.0.0`, `react-dom: ^19.0.0` (`package.json`) | `PASS` | Fully supported on Vercel Next.js App Router runtime. |
| **Node.js Engine** | Local `v25.8.2`; **no `"engines"` field** in `package.json` | `FAIL (Gap)` | Pin Node.js to `22.x` LTS (or `24.x` LTS) in Vercel Project Settings and/or `package.json` `"engines"` for deterministic builds. |
| **Package Manager & Lockfile** | `npm` (`package-lock.json` present, `214,778 B`) | `PASS` | Note root-directory caveat: repo root is `/Users/mhl/Documents/Personal/SafeDev/` while active app is in subfolder `safedev-phase03-scaffold/` (verify Vercel **Root Directory** setting!). |
| **Build / Install / Output** | `npm ci`, `npm run build` (`next build`); default `.next` output (no `output: "export"`, which is correct because `POST /api/inquiry` requires Node.js runtime) | `PASS` | `15/15` static routes pre-rendered (`○ Static`); `/api/inquiry` uses `runtime = "nodejs"`, `dynamic = "force-dynamic"`. |
| **App Router & Route Handlers** | `src/app/` routes + `src/app/api/inquiry/route.ts` (`runtime = "nodejs"`) | `PASS` | Compatible with Vercel Serverless Functions (Node.js runtime). |
| **Image Optimization** | `public/images/` contains 3 files (`safedev-technologies-logo.png`, `safedev-hero-artwork.svg`, unused `hero-architecture-still.svg`); `3` `<img>` ESLint warnings (`src/app/page.tsx:52`, `Footer.tsx:14`, `Header.tsx:49`); no `images.remotePatterns` | `PASS (Advisory)` | Works on Vercel today; add pinned `images.remotePatterns` only when Supabase Storage is integrated in Phase 12/13. |
| **Fonts & CSS** | `src/styles/{globals,tokens,home,interior}.css` + `src/app/privacy/privacy.module.css`; zero `next/font` external fetches | `PASS` | Zero external font network dependency; self-contained CSS builds cleanly. |
| **Middleware / Proxy** | None (`middleware.ts` / `proxy.ts` absent) | `PASS` | Zero edge middleware overhead on public pages today. |
| **HTTP Security Headers** | `next.config.ts` sets only `reactStrictMode: true` and `poweredByHeader: false`; **zero `headers()` configured** | **`FAIL` (`P08-R04`)** | Missing `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`. |
| **Redirects (`www` -> apex)** | No `redirects()` in `next.config.ts` and no `vercel.json`; Vercel Dashboard domain config is `NOT VERIFIED` | **`NOT VERIFIED` / `FAIL`** | `https://www.safedev.technology` -> `https://safedev.technology` (`308` permanent redirect) must be configured in Vercel Domains (and/or Cloudflare) when domain onboarding is authorized. |
| **Vercel Dashboard State** | No authenticated Vercel session or CLI link | **`NOT VERIFIED`** | Do not assume a Vercel project exists or is configured. |

---

## 3. Recommended Vercel Project Configuration (Do Not Apply Yet)

- **Framework Preset:** Next.js
- **Root Directory:** `safedev-phase03-scaffold` *(critical — verify relative to Git repo root `https://github.com/kawserfdev/SafeDev.git`)*
- **Node.js Version:** `22.x` LTS (pinned consistently with `package.json` `"engines"`)
- **Install Command:** `npm ci`
- **Build Command:** `npm run build`
- **Output Directory:** `.next` (default)
- **Production Branch:** `main` (only after clean commit & release tagging)
- **Domains (Future Authorized Step):** Primary `safedev.technology`; secondary `www.safedev.technology` configured with `308` permanent redirect to `https://safedev.technology`.
- **Deployment Protection (If Temporary Non-Public Deploy Used):** Enable Vercel Authentication / Password Protection while `noindex, nofollow` and `NO-GO` remain active.

---

## 4. Risks, Remediation, Owner Decisions & Non-Authorization

- **Risks:** Wrong Vercel Root Directory causes build failure; missing `P08-R04` headers expose clickjacking/XSS surface; missing `www` redirect causes duplicate-host SEO splits.
- **Remediation:** Add `headers()` to `next.config.ts` (`P08-R04`), pin Node.js version, remove unused `hero-architecture-still.svg`, and verify Vercel Root Directory before any future project import.
- **Owner Decisions:** Confirm Vercel account/team ownership (`OD-01a`) and whether `safedev-phase03-scaffold` remains a subdirectory in `SafeDev.git`.
- **Non-Authorization Boundary:** Zero Vercel projects created, zero config files edited, zero deployments executed.
