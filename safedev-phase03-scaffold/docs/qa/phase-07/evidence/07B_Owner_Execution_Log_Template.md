# SafeDev Technologies — Phase 07B Owner Host & Device Execution Worksheet

Use this worksheet on the **real unsandboxed macOS desktop** (and physical phone / Windows machine if available) against `http://localhost:7000` (`npm run start -- -H localhost -p 7000`, production build `BUILD_ID=m6VzvepmK8OwAMySGwsGJ`). Save screenshots/recordings in `docs/qa/phase-07/evidence/`. Use **synthetic data only** (`Nadia Rahman`, `nadia@example-company.test`).

---

## 07B-01 — macOS Safari (`http://localhost:7000`)
- **macOS Version:** `26.6.2 (25G83)` · **Safari Version:** `[fill]` · **Device:** `[fill]` · **Date:** `[fill]`
- **Routes to check (Desktop + Mobile responsive):** `/`, `/about`, `/services`, `/services/ai-workflow-automation`, `/how-we-work`, `/contact`, `/privacy`
- **Checklist:** Visual rendering `[ ]`, Header/Nav `[ ]`, Mobile Drawer `[ ]`, `<details name="service">` Accordion `[ ]`, FAQ `[ ]`, 6 `/services#...` anchors `[ ]`, Contact validation `[ ]`, Footer `[ ]`, Keyboard nav `[ ]`, Back/Forward `[ ]`, Console errors `0` `[ ]`, Network failures `0` `[ ]`, Horizontal overflow `0px` `[ ]`.

## 07B-02 — Firefox (`http://localhost:7000`, if installed)
- **Firefox Version:** `[fill or NOT INSTALLED]` · **Date:** `[fill]`
- **Same 7 routes & checklist as 07B-01.**

## 07B-03 — Safari + macOS VoiceOver (`Cmd + F5`) & `P7-ADV-01` Investigation
- **Observed Page Title & Landmarks (`VO+U`):** `[fill]`
- **Skip link -> `#main-content`:** `[PASS / FAIL + notes]`
- **Special Investigation `P7-ADV-01` (Mobile Drawer open at `<=1100px`):**
  - Are background `<header>`/`<main>`/`<footer>` landmarks exposed in VoiceOver rotor? `[YES / NO]`
  - Can VoiceOver virtual cursor navigate outside `#mobile-nav-drawer`? `[YES / NO]`
  - Does keyboard focus remain trapped inside the drawer? `[YES / NO]`
  - Does closing (`Escape` / `✕`) restore focus to the menu trigger and normal navigation? `[YES / NO]`
  - Observed announcements: `[quote exact VoiceOver speech]`
- **Accordion, FAQ & Contact Validation Announcements (`role="alert"`, `aria-invalid`, `#sd-name` focus, `role="status"`):** `[fill]`

## 07B-04 — Physical Mobile Device (Private LAN or USB Only — Stop Server Immediately After)
- **Start command (private LAN only, no public tunnel):** `npm run start -- -H <mac-lan-ip> -p 7000`
- **Device Model / OS / Browser / Resolution / Network Method / Date:** `[fill]`
- **Portrait & Landscape Checks:** Home `[ ]`, Drawer `[ ]`, Accordion `[ ]`, Service detail & anchors `[ ]`, Contact software keyboard reachability & submit `[ ]`, Validation focus scrolling `[ ]`, Footer `44px` links `[ ]`, Orientation change `[ ]`, Back/Forward `[ ]`.

## 07B-05 — Windows NVDA (If Windows Machine Available)
- **Windows Version / NVDA Version / Browser Version / Date:** `[fill or UNAVAILABLE]`
- **Headings, Landmarks, Nav, Accordion, FAQ, Contact Labels & Validation Announcements:** `[fill]`
