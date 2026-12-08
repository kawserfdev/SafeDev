# SafeDev Technologies — Phase 06B Host QA Closure Report

- **Date:** December 6, 2026
- **Phase:** 06B — Unsandboxed Host Browser & Physical Device QA Closure
- **Application Path:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`
- **Host Browser Evidence Analyzed:** `/Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/evidence/` (`host-qa-results.json`, `obs01-measurements.json`, `23` rendered PNGs captured on the unsandboxed Mac host in **Chromium `159.0.8154.6`**, Playwright `1.65.2`, Node `v22.23.1`)
- **Post-Fix Regression Evidence:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/docs/qa/phase-06/test-results/post-fix-06b/`
- **Strict Boundaries Preserved:** Zero Supabase access, migrations, schema changes, deployments, or public launch changes. `noindex, nofollow`, `local-preview` Contact mode, review-only `/privacy`, and HTTP `404` on `/work`, `/insights`, `/pricing`, and `/book` remain intact.

---

## 1. Screenshot Inventory & Visual Inspection Results

### Captured & Visually Verified Host Screenshots (`23` PNGs in `phase-09b-host-qa/evidence/screenshots/`)
All `22` full-page/viewport route captures recorded **`horizontalOverflowPx: 0`** in Chromium `159.0.8154.6`:

| Category | Captured Files | Viewports Verified | Visual Audit Result |
| :--- | :--- | :--- | :---: |
| **Homepage (`/`)** | `baseline-home-1440x900.png`, `baseline-home-768x1024.png`, `baseline-home-390x844.png`, `baseline-home-320x844.png`, `baseline-home-1440x900-reduced-motion.png` | `1440×900`, `768×1024`, `390×844`, `320×844` + reduced-motion | **PASS** — Solid `#1E1E1E`/`#FEC418`/`#FFFFFF`, crisp 6-band hierarchy, zero gradients, geometric `S` logo, clean accordion, 4-col commitments, gold CTA band, black footer. |
| **Services (`/services`)** | `baseline-services-1440x900.png`, `baseline-services-768x1024.png`, `baseline-services-390x844.png` | `1440×900`, `768×1024`, `390×844` | **PASS** (`0px` overflow) |
| **Service Detail (`/services/ai-workflow-automation`)** | `baseline-service-ai-detail-1440x900.png`, `baseline-service-ai-detail-768x1024.png`, `baseline-service-ai-detail-390x844.png` | `1440×900`, `768×1024`, `390×844` | **PASS** (`0px` overflow) |
| **How We Work (`/how-we-work`)** | `baseline-how-we-work-1440x900.png`, `baseline-how-we-work-768x1024.png`, `baseline-how-we-work-390x844.png` | `1440×900`, `768×1024`, `390×844` | **PASS** (`0px` overflow) |
| **About (`/about`)** | `baseline-about-1440x900.png`, `baseline-about-768x1024.png`, `baseline-about-390x844.png` | `1440×900`, `768×1024`, `390×844` | **PASS** (`0px` overflow) |
| **Contact (`/contact`)** | `baseline-contact-1440x900.png`, `baseline-contact-768x1024.png`, `baseline-contact-390x844.png`, `baseline-contact-320x844.png`, `baseline-contact-validation-focus-390x844.png` | `1440×900`, `768×1024`, `390×844`, `320×844` + validation focus | **PASS** — 2-row sticky header keeps `Start a Conversation` CTA visible; validation error clear of fixed header (`headerBottom: 117px`, `activeTop: 465.3px`). |
| **Mobile Drawer** | `drawer-open-390x844.png` | `390×844` | **PASS** — Visible gold focus ring on close button, active `Home` highlighted in gold, clean full-width CTA & Dhaka HQ line. |

### Remaining Screenshot Gaps (`docs/qa/phase-06/screenshots/` — Pending Unsandboxed Host Re-Run)
Because headless Chromium cannot launch inside this agent's macOS sandbox (`MachPortRendezvousServer: Permission denied (1100)`), `docs/qa/phase-06/screenshots/` is currently empty. To complete the remaining Phase 06B viewport captures (`1100×800`, `320×720`, expanded accordion capture, and post-fix `QA-06-01` re-measurement) on the unsandboxed Mac after stopping any running dev server on port `7000`:
```bash
cd /Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold
node docs/qa/phase-06/reports/capture-phase06-screenshots.mjs --start-server
node /Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/run-host-qa.mjs --start-server
```

---

## 2. QA-06-01 (`OBS-01`) Anchor Offset — Reproduced, Confirmed & Fixed

### Measured Pre-Fix Browser Evidence (`obs01-measurements.json`, `120` Measurements in Chromium `159.0.8154.6`)
Real browser bounding rectangles confirmed **100% reproduction** of the double scroll-offset defect across all **108/108** hash-anchor jumps (normal and reduced-motion identical; only the `12` skip-link jumps at `scrollY=0` were acceptable):

| Viewport | `--sd-anchor-offset` | Scrolled `headerBottom` | Pre-Fix `targetTop` (All 6 `/services#` Anchors) | Pre-Fix `visibleGap` (`/services#` / Home) | Diagnosis |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `1440×900` | `92px` | `65px` | **`183.5px`–`184.4px`** (`2 × 92px`) | `188.9px`–`189.8px` / `233.9px`–`234.1px` | Confirmed double offset (`scroll-padding-top` + `scroll-margin-top`) |
| `768×1024` | `80px` | `65px` | **`159.5px`–`160.4px`** (`2 × 80px`) | `156.9px`–`157.8px` / `158.8px`–`159.2px` | Confirmed double offset (`2 × 80px`) |
| `441×844` | `80px` | `65px` | **`159.7px`–`160.1px`** (`2 × 80px`) | `157.1px`–`157.5px` / `159.3px`–`159.4px` | Confirmed double offset (`2 × 80px`) |
| `440×844` | `130px` | `117px` | **`259.5px`–`260.5px`** (`2 × 130px`) | `204.9px`–`205.8px` / `206.6px` | Confirmed double offset (`2 × 130px`) |
| `390×844` | `130px` | `117px` | **`259.6px`–`260.4px`** (`2 × 130px`) | `205.0px`–`205.8px` / `206.5px`–`206.9px` | Confirmed double offset (`2 × 130px`) |
| `320×844` | `130px` | `117px` | **`259.5px`–`260.3px`** (`2 × 130px`) | `204.9px`–`205.7px` / `207.0px`–`207.5px` | Confirmed double offset (`2 × 130px`) |

### Minimal Targeted Fix Applied (Phase 06B)
Retained `html { scroll-padding-top: var(--sd-anchor-offset); }` in `src/styles/globals.css` as the single authoritative offset layer and removed duplicate `scroll-margin-top: var(--sd-anchor-offset)` declarations:
- `src/styles/globals.css`: removed `scroll-margin-top: var(--sd-anchor-offset)` from `.sd-main` and `.sd-service-anchor-section`; reduced `.sd-input, .sd-select, .sd-textarea` `scroll-margin-top` from `calc(var(--sd-anchor-offset) + 24px)` to `24px` (so `html` scroll-padding + `24px` yields the intended single-offset + `24px` breathing room).
- `src/styles/home.css`: removed `scroll-margin-top: var(--sd-anchor-offset)` from `.sd-home-band-light` and `.sd-home-band-dark`.
- `src/styles/interior.css`: removed `scroll-margin-top: var(--sd-anchor-offset)` from `.sd-band-light`, `.sd-band-dark`, and `.sd-band-gold`.
- **Post-Fix Browser Verification Status:** **PENDING HOST RE-RUN** — Expected post-fix `targetTop` lands cleanly at `92px` (`1440px`), `80px` (`768px`/`441px`), and `130px` (`<=440px`), eliminating the `2×` gap while keeping all headings clear of the sticky header. Confirm via `run-host-qa.mjs --start-server` on the unsandboxed Mac.

---

## 3. Mobile Drawer Keyboard & Resize QA Results

Verified directly in **Chromium `159.0.8154.6`** (`phase-09b-host-qa/evidence/host-qa-results.json`):

| Check | Reduced-Motion Mode | Normal Mode | Diagnosis |
| :--- | :---: | :---: | :--- |
| Keyboard open (`Enter`), `role="dialog"`, `aria-modal="true"`, accessible name `SafeDev Technologies`, initial focus `.sd-drawer-close`, `body.overflow="hidden"` | **PASS** | **PASS** | Verified |
| `Shift+Tab` wraps to last focusable (`Start a Conversation`) inside drawer | **PASS** | **PASS** | Verified |
| `Tab` wraps back to first focusable (`.sd-drawer-close`) inside drawer | **PASS** | **PASS** | Verified |
| `Escape` closes drawer, returns focus to visible `.sd-menu-trigger`, restores `body.overflow=""` and page scroll | **PASS** (`scrolledY: 200`) | **PASS (App)** / Test timing fixed | In `normal` mode, `focusedTrigger: true`, `triggerVisible: true`, and `bodyOverflow: ""` all passed; `scrolledY: 0` occurred only because `run-host-qa.mjs` called `window.scrollTo(0, 200)` under CSS `scroll-behavior: smooth` and read `scrollY` synchronously. Updated `run-host-qa.mjs` to `behavior: "instant"`. |
| Drawer link navigates to `/services`, closes drawer, marks `aria-current="page"`, releases scroll lock | **PASS** (`scrolledY: 180`) | **PASS (App)** / Test timing fixed | Same synchronous smooth-scroll test artifact (`bodyOverflow: ""`, `drawerPresent: false`, `pathname: "/services"` all passed). |
| Open-drawer resize across `1100px` -> `1101px` closes drawer, does NOT focus hidden trigger, restores scrolling | **PASS** (`scrolledY: 160`) | **PASS** (`scrolledY: 2`) | Verified |

---

## 4. Physical Device & Assistive Technology QA

- **Physical Mobile Device (iOS Safari / Android Chrome):** **PENDING** — Cannot be executed by the macOS sandbox agent; requires owner testing on a physical phone via temporary private-LAN or USB binding (`npm run start -- -H <mac-lan-ip> -p 7000`, stopping immediately after) using synthetic data only.
- **Real Screen Reader (VoiceOver / NVDA):** **PENDING** — Requires owner walkthrough on macOS/iOS VoiceOver or Windows NVDA to verify labels, first-invalid focus, pending/validation/retry live-region announcements, drawer reading order, and `<details>` disclosures.

---

## 5. Optional P3 Cleanup Recommendations (Not Applied Automatically)

1. **`QA-06-02` (`44px` Touch Height on Footer Links & General Inquiry Switch):**
   - *Impact:* Updating `.sd-footer-list a` (`src/styles/globals.css`) and `Switch to general inquiry` (`src/components/contact/ContactFormShell.tsx`) from `36px` to `44px` adds `~56px` total vertical height to the stacked mobile footer with zero layout breakage or design-fidelity risk.
   - *Recommendation:* **Approve if uniform `44px` touch targets are desired** (both already exceed WCAG 2.2 AA `24×24px`). Not applied pending owner sign-off.
2. **`QA-06-04` (`public/images/hero-architecture-still.svg`):**
   - *Impact:* Grep across the scaffold confirmed **`src/components/home/HeroArchitectureVisual.tsx:7` still references `src="/images/hero-architecture-still.svg"`** (although `HeroArchitectureVisual` is not imported by any active page).
   - *Recommendation:* **DO NOT delete `hero-architecture-still.svg` alone** — either retain both until release cleanup or explicitly authorize deleting BOTH `src/components/home/HeroArchitectureVisual.tsx` and `public/images/hero-architecture-still.svg` together. Not deleted.

---

## 6. Post-Fix Regression Results (`docs/qa/phase-06/test-results/post-fix-06b/`)

| Check | Result | Notes |
| :--- | :---: | :--- |
| `npm run typecheck` | **PASS** (`0` errors) | Preserved separately in `post-fix-06b/typecheck.txt` |
| `npm run lint` | **PASS** (`0` errors, `3` inherited `@next/next/no-img-element` warnings) | `post-fix-06b/lint.txt` |
| `npm run build` | **PASS** (`15/15` pages on Next.js `16.4.6` Turbopack) | `post-fix-06b/build.txt` |
| Inquiry Unit Tests (`7/7`) | **PASS** (`7/7` in `67.3ms`) | `post-fix-06b/inquiry-unit.txt` |
| `node scripts/verify-http.mjs` (port `7000`) | **PASS (`35/35`)** | `post-fix-06b/verify-http.txt` |
| `node scripts/qa-audit-phase08.mjs` (port `7000`) | **PASS (`12/12` routes)** | *Note:* Connected to an already-running `next dev` process on port `7000` (explaining unminified dev JS chunk counts in `post-fix-06b/qa-audit-phase08.txt`); stop the dev server on port `7000` before production bundle / host Playwright re-runs. |
| Playwright E2E (`npm run test:e2e`) | **BLOCKED (Sandbox)** / **PENDING Post-Fix Host Re-Run** | Re-run on unsandboxed Mac after stopping port `7000` dev server to verify `QA-06-01` fix in real Chromium. |

---

## 7. Outstanding Blockers & Final Phase 06 Closure Verdict

- **Outstanding Blockers Before Full Phase 06 Closure:**
  1. Stop any running dev server on port `7000` and run `capture-phase06-screenshots.mjs --start-server` + `run-host-qa.mjs --start-server` + `npm run test:e2e` on the unsandboxed Mac to verify the `QA-06-01` CSS fix in real Chromium and populate `docs/qa/phase-06/screenshots/` (`1100×800`, `320×720`, accordion expanded).
  2. Complete physical mobile device + real VoiceOver/NVDA walkthrough using synthetic data only.
- **Final Phase 06 Closure Verdict:** **PARTIAL (Substantially Closed — `QA-06-01` Reproduced & Fixed, Mobile Drawer Verified in Chromium `159.0.8154.6`, `23` Real Host Screenshots Inspected; Post-Fix Browser Re-Run & Physical Device/AT Remain Pending)**
- **Public Launch Readiness:** **NO-GO / NOT LIVE** (unchanged; `noindex, nofollow`, `local-preview` Contact, review-only `/privacy`, `safedev-dev` `PENDING`).

---

*Phase 06B closure report complete. Stopping here for owner review before any optional P3 edits or next phase.*
