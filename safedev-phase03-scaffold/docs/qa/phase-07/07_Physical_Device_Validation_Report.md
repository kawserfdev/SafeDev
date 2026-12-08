# SafeDev Technologies — Phase 07 Physical Mobile Device Validation Report (`07-02` & `07-06`)

- **Date:** 6 December 2026
- **Host Environment:** macOS `26.6.2` (`Build 25G83`, `arm64`), agent sandbox (`adb` binary present at `/opt/homebrew/bin/adb`, no physical iOS or Android device connected or accessible to the headless agent)
- **Inventory Evidence:** `docs/qa/phase-07/evidence/environment-inventory-2026-12-06.txt`
- **Rule Observed:** Desktop responsive viewport emulation (`390×844`, `320×720`) from Phase 06 is **never** counted as physical-device verification.

---

## 1. Physical Device & Orientation Validation Matrix (`07-02` & `07-06`)

| Test Area | Physical iOS (Safari) | Physical Android (Chrome) | Status | Notes |
| :--- | :---: | :---: | :---: | :--- |
| Homepage initial rendering & sticky 2-row header (`<=440px`) | Unavailable | Unavailable | **PENDING** | Requires real phone on temporary LAN/USB preview. |
| Mobile drawer open/close, scroll lock & focus | Unavailable | Unavailable | **PENDING** | Emulated Chromium passed; real iOS/Android touch + `100dvh` scroll-lock pending. |
| Service `<details name="service">` accordion & `/services#...` anchors | Unavailable | Unavailable | **PENDING** | Verify touch tap targets and anchor landing with dynamic browser chrome. |
| Contact form, virtual software keyboard & submit reachability | Unavailable | Unavailable | **PENDING** | Verify virtual keyboard does not obscure focused input (`#sd-name`, `#sd-email`, `#sd-company`, `#sd-problem`) or `Send Message` button using synthetic data only. |
| Validation messages & first-invalid focus scrolling | Unavailable | Unavailable | **PENDING** | Verify `#sd-name` focus + `role="alert"` stay visible above virtual keyboard and below sticky header. |
| Footer `44px` touch targets & browser back/forward | Unavailable | Unavailable | **PENDING** | Verify comfortable thumb reachability without accidental adjacent taps. |
| Portrait -> Landscape -> Portrait orientation change | Unavailable | Unavailable | **PENDING** | Verify header collapse (`<=440px` <-> `>440px` <-> `<=1100px`), zero horizontal overflow, and drawer state across rotations. |

---

## 2. Owner Execution Checklist (When Physical Device Is Available)

1. Start the production build temporarily bound to the Mac's private LAN IP on a trusted network:
   `cd /Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold && npm run start -- -H <mac-lan-ip> -p 7000`
2. Open `http://<mac-lan-ip>:7000` on a physical iPhone (Safari) and/or Android phone (Chrome).
3. Record exact device model, OS version, browser version, screen resolution, and portrait/landscape observations using **synthetic data only** (`Nadia Rahman`, `nadia@example-company.test`).
4. Save screenshots/recordings to `docs/qa/phase-07/evidence/` and **stop the LAN server immediately** after testing.

---

## 3. Workstream Verdicts
- **Physical Device Verification (`07-02`):** **PENDING** (no physical iOS/Android hardware accessible to the agent).
- **Mobile Interaction & Orientation (`07-06`):** **PENDING** (distinguished strictly from Phase 06 Chromium viewport emulation).
