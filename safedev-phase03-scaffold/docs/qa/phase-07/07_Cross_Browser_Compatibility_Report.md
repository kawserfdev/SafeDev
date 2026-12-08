# SafeDev Technologies — Phase 07 Cross-Browser Compatibility Report (`07-01`)

- **Date:** 6 December 2026
- **Host Environment:** macOS `26.6.2` (`Build 25G83`, `arm64`), Node `v25.8.2`, npm `11.11.1`, Playwright `1.65.2`, Production `BUILD_ID=m6VzvepmK8OwAMySGwsGJ`, `PORT_7000=0` (free)
- **Inventory Evidence:** `docs/qa/phase-07/evidence/environment-inventory-2026-12-06.txt`
- **Strict Rules Observed:** Validation-only; zero source/CSS/config edits, zero browser or dependency installations.

---

## 1. Browser Availability Inventory

| Browser | Availability in Agent Sandbox | Playwright Cache | Phase 07 Execution Status | Explanation |
| :--- | :--- | :--- | :---: | :--- |
| **Chromium** (`159.0.8154.6`) | Cached (`chromium-1255`, `chromium_headless_shell-1255`); sandbox launch blocked (`MachPortRendezvousServer: Permission denied (1100)`) | Installed | **PASS (Phase 06 Host Baseline for 6/7 Routes) / NOT TESTED (`/privacy` in Browser)** | Unsandboxed Mac host executed Chromium `159.0.8154.6` on 6 Dec 2026 (`36` screenshots across `1440×900`, `1100×800`, `768×1024`, `390×844`, `320×720`, `maxOverflowPx: 0`, `6/6` E2E PASS). `/privacy` was verified via HTTP `200` & SSR DOM audit (`12/12`), not yet rendered in a Phase 07 browser capture. |
| **Safari / WebKit** | `/Applications/Safari.app` inaccessible inside agent sandbox | Not installed in `ms-playwright` | **NOT TESTED** | No WebKit binary in Playwright cache and `/Applications/Safari.app` is outside the sandbox boundary; requires owner's unsandboxed macOS Safari walkthrough. |
| **Firefox / Gecko** | `/Applications/Firefox.app` not accessible / not installed in sandbox | Not installed in `ms-playwright` | **NOT TESTED** | No Firefox binary in Playwright cache or accessible `/Applications`; requires owner's unsandboxed macOS Firefox walkthrough if installed. |

---

## 2. Route & Viewport Compatibility Matrix

| Route | Chromium `159.0.8154.6` (Phase 06 Host Baseline: `1440`, `1100`, `768`, `390`, `320`) | Safari (macOS) | Firefox (macOS) | Notes |
| :--- | :---: | :---: | :---: | :--- |
| `/` | **PASS** *(Reused Phase 06 Host Evidence)* | **NOT TESTED** | **NOT TESTED** | `5` viewports captured, `0px` overflow, accordion & drawer captured. |
| `/about` | **PASS** *(Reused Phase 06 Host Evidence)* | **NOT TESTED** | **NOT TESTED** | `5` viewports captured, `0px` overflow. |
| `/services` | **PASS** *(Reused Phase 06 Host Evidence)* | **NOT TESTED** | **NOT TESTED** | `5` viewports captured, `0px` overflow, all 6 anchors verified (`QA-06-01`). |
| `/services/ai-workflow-automation` | **PASS** *(Reused Phase 06 Host Evidence)* | **NOT TESTED** | **NOT TESTED** | `5` viewports captured, `0px` overflow, native `<details>` FAQ verified. |
| `/how-we-work` | **PASS** *(Reused Phase 06 Host Evidence)* | **NOT TESTED** | **NOT TESTED** | `5` viewports captured, `0px` overflow, `5` steps verified. |
| `/contact` | **PASS** *(Reused Phase 06 Host Evidence)* | **NOT TESTED** | **NOT TESTED** | `5` viewports captured, `0px` overflow, validation focus & `44px` switch verified. |
| `/privacy` | **NOT TESTED (Browser)** / **PASS (SSR/HTTP)** | **NOT TESTED** | **NOT TESTED** | Verified `200` + single `<h1>` + `noindex` + review-only banner in `verify-http-prod.txt` & `qa-audit-phase08-prod.txt`; browser render capture pending on host. |

### Cross-Browser Compatibility Risks Flagged for Safari & Firefox Host Testing
1. **Exclusive `<details name="service">` Accordion (`src/app/page.tsx`):** Supported in modern Safari `17.2+` and Firefox `130+`; verify exclusive open/close behavior and `summary::-webkit-details-marker` suppression in Safari and Firefox on the unsandboxed Mac.
2. **Smooth Anchor Scrolling & Sticky Header (`scroll-padding-top: var(--sd-anchor-offset)`):** Verify single-offset landing on all 6 `/services#...` anchors in Safari and Firefox (Chromium verified `91.5–92.4px` desktop, `129.6–130.4px` mobile).
3. **Font Rendering (`Inter` fallback stack):** Zero external Google Fonts requests; verify system-font fallback rendering and line-height metrics in Safari and Firefox.

---

## 3. Workstream Verdict
- **Cross-Browser Compatibility (`07-01`):** **BLOCKED BY ENVIRONMENT / PARTIAL** — Chromium `159.0.8154.6` passed 6/7 target routes in the Phase 06 host baseline; `/privacy` browser render, Safari, and Firefox are **NOT TESTED** due to macOS sandbox browser isolation and absence of WebKit/Firefox in the Playwright cache.
