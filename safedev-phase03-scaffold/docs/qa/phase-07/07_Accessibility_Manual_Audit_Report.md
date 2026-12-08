# SafeDev Technologies — Phase 07 Manual Accessibility Audit Report (`07-03` & `07-04`)

- **Date:** 6 December 2026
- **Host Environment:** macOS `26.6.2` (`Build 25G83`, `arm64`), headless agent sandbox (no interactive macOS GUI VoiceOver session; no Windows OS / NVDA environment available)
- **Inventory Evidence:** `docs/qa/phase-07/evidence/environment-inventory-2026-12-06.txt`
- **Strict Honesty Rule:** ARIA attributes, SSR DOM checks, and computed contrast ratios do **not** prove real screen-reader speech output or WCAG 2.2 AA certification.

---

## 1. macOS VoiceOver Manual Audit (`07-03`)

- **Status:** **PENDING** *(BLOCKED BY ENVIRONMENT — headless agent cannot operate macOS GUI VoiceOver speech output or listen to rotor/live-region announcements).*
- **Manual Walkthrough Checklist Prepared for Owner (macOS Safari + VoiceOver `Cmd+F5` on `http://localhost:7000`):**
  1. **Page Titles & Landmarks (`VO+U` Rotor):** Verify exact PDF p. 11 `<title>` announcements, single `<h1>`, `<header>`, `<nav>`, `<main id="main-content">`, and `<footer>` landmarks on `/`, `/services`, `/how-we-work`, `/about`, `/contact`, `/privacy`, and `/services/ai-workflow-automation`.
  2. **Skip Link & Navigation:** Tab to `Skip to main content`, press Enter, confirm VoiceOver moves reading cursor into `<main id="main-content">`; verify `aria-current="page"` announcement on active nav links.
  3. **Mobile Drawer (`<=1100px`):** Open menu button, verify dialog announcement (`SafeDev Technologies`, `role="dialog"`, `aria-modal="true"`), confirm close button (`Close navigation menu`) is announced first, verify background content is not traversed while open, press `Escape`, confirm focus returns to menu trigger.
  4. **Services Accordion & Service Detail FAQ:** Navigate `<details name="service">` and `<details class="sd-faq-item">` summaries; confirm collapsed/expanded state announcements and disclosure reading order.
  5. **Contact Form (`/contact` & `/contact?service=ai-workflow-automation`):** Confirm `<label>` announcements for all 4 inputs (`Name`, `Email`, `Company (optional)`, `What is technology holding back in your business?`), required-field announcements, `role="alert"` validation banner announcement, `aria-invalid="true"` + `aria-describedby` error announcement when `#sd-name` receives focus, `aria-busy="true"` pending state, and `role="status"` / `aria-live="polite"` preview-validated announcement using synthetic data only.
  6. **Images:** Confirm `safedev-technologies-logo.png` (`SafeDev Technologies logo`) and `safedev-hero-artwork.svg` (`Geometric engineering blueprint composition in charcoal, golden yellow, and white`) announce meaningfully without redundant verbosity.

---

## 2. Windows NVDA Manual Audit (`07-04`)

- **Status:** **PENDING** *(BLOCKED BY ENVIRONMENT — macOS `arm64` host only; no Windows OS or NVDA installation available).*
- **Required Evidence When Executed on Windows:** Record exact Windows version, NVDA version, browser + version (Chrome/Firefox/Edge), and observed speech/browse-mode behavior across the same 6 journeys above (headings `H`, landmarks `D`, form fields `F`, buttons `B`, live-region validation announcements, and `<details>` disclosures).

---

## 3. Code-Level Accessibility Observations (Pre-Walkthrough Risk Notes Only — Not Screen-Reader Proof)
- **Observation `P7-ADV-01` (Advisory — Mobile Drawer Background Inertness):** `MobileNavDrawer.tsx` sets `role="dialog"` and `aria-modal="true"` and traps `Tab`/`Shift+Tab`, but does not set `inert` or `aria-hidden="true"` on sibling `<header>`/`<main>`/`<footer>` containers while open. Modern VoiceOver/NVDA generally honor `aria-modal="true"`, but older Safari/VoiceOver virtual-cursor navigation can occasionally escape `aria-modal` without `inert` on background landmarks. **Verify explicitly during the VoiceOver walkthrough before deciding whether a fix is warranted.**

---

## 4. Workstream Verdicts
- **macOS VoiceOver Verification (`07-03`):** **PENDING**
- **Windows NVDA Verification (`07-04`):** **PENDING**
- **Complete WCAG 2.2 AA Certification:** **NOT CLAIMED** (automated/browser checks passed in Phase 06; manual AT audits remain pending).
