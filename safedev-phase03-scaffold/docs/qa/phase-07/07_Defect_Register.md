# SafeDev Technologies — Phase 07 Defect Register (`07-07`)

- **Date:** 6 December 2026
- **Scope:** Validation-only Phase 07 findings (zero defects silently fixed; Phase 06 acceptance baseline untouched).
- **Defect Totals:** `0` P0 (Critical), `0` P1 (High), `0` P2 (Medium), `0` P3 (Low) newly reproduced defects, `3` Advisory items recorded for human/cross-browser validation.

---

## Defect & Advisory Register

| Finding ID | Workstream | Route | Browser / Device | Reproduction Steps | Expected Behavior | Actual Behavior | Severity | Evidence Path | Recommended Fix | Blocks Local Preview / Public Launch? |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- | :---: |
| **P7-ADV-01** | `07-03` Manual A11y | Global (`<=1100px`) | Safari + VoiceOver *(Risk Note)* | Open mobile drawer on `<=1100px` viewport with VoiceOver active; swipe/navigate with VoiceOver cursor beyond drawer bounds. | Virtual cursor stays confined inside `#mobile-nav-drawer` (`role="dialog"`, `aria-modal="true"`). | `MobileNavDrawer.tsx` sets `aria-modal="true"` and traps `Tab`/`Shift+Tab`, but does not apply `inert` / `aria-hidden="true"` to background `<header>`/`<main>`/`<footer>` landmarks. Not yet tested in live VoiceOver. | **Advisory** | `src/components/layout/MobileNavDrawer.tsx`, `docs/qa/phase-07/07_Accessibility_Manual_Audit_Report.md` | Verify in real macOS/iOS VoiceOver first; if virtual cursor escapes, toggle `inert` on background shell wrapper when drawer opens. | Local: **No** · Public: **Verify in VoiceOver** |
| **P7-ADV-02** | `07-01` Cross-Browser | `/privacy` | Chromium / Safari / Firefox | Capture `/privacy` across `1440`, `1100`, `768`, `390`, `320` in browser. | Visual baseline screenshot exists alongside HTTP `200` and SSR DOM audit. | `/privacy` passed HTTP `200` and SSR DOM/contrast audit (`12/12`), but was not included in the 6-route Phase 06 browser screenshot array. | **Advisory** | `docs/qa/phase-06/screenshots/`, `docs/qa/phase-07/07_Cross_Browser_Compatibility_Report.md` | Include `/privacy` in the next unsandboxed cross-browser screenshot pass (Safari, Firefox, Chromium). | Local: **No** · Public: **No** *(review-only placeholder)* |
| **P7-ADV-03** | `07-01` Environment | Global | macOS Sandbox / Next.js | Run `npm run build` or `npm run test:e2e` on host Mac. | Clean build output without workspace-root advisory. | Next.js logs a workspace-root advisory regarding `/Users/mhl/package-lock.json` and `outputFileTracingRoot`; zero functional impact. | **Advisory** | `docs/qa/phase-06/test-results/final-closure/build.txt` | Keep `next.config.ts` unchanged during QA; configure `outputFileTracingRoot` only if desired during release packaging. | Local: **No** · Public: **No** |
