# SafeDev Technologies — Phase 09B Host QA & Restricted Preview Handoff

- **Date:** December 3, 2026
- **Phase:** 09B — Mac Browser QA Execution and Restricted Preview Readiness (Local QA & Planning Only)
- **Execution Environment:** Agent macOS Sandbox (`Node v25.8.2`, `npm 11.11.1`, `Next.js 16.4.6`, `@playwright/test 1.65.2`, `lighthouse` CLI `NOT_INSTALLED`, port `3103` free, headless Chromium blocked by `MachPortRendezvousServer: Permission denied (1100)`).
- **Boundaries Preserved:** Zero edits to `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`, zero Git initialization/publication, zero hosted deployments, zero DNS/indexing changes, zero live inquiry activation, and zero Supabase discovery or access (`safedev-dev` remains `PENDING`). All new runners and evidence outputs live strictly outside the hashed scaffold tree.

---

## 1. Candidate Identity, Artifacts & Verification Baseline

| Item | Verified Value / Path |
| :--- | :--- |
| **Candidate Scaffold (Read-Only)** | `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/` (`NO_GIT_REPO`) |
| **Manifest File Checked** | `/Users/mhl/Documents/Personal/SafeDev/09A_candidate_manifest.sha256` |
| **Manifest SHA-256** | `da34b84aa429679d07395334a18994b0a8aebe7b7bdd41229cfe1f732a8ffc4d` (matches Phase 09A expected digest) |
| **Manifest Checksum Result (`shasum -a 256 -c`)** | **PASS (`47/47` files `OK`)** — zero source drift since Phase 09A |
| **Phase 09B Automated Host QA Runner (New, Outside Scaffold)** | `/Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/run-host-qa.mjs` |
| **Runner Syntax & Dry-Run Verification** | **PASS** (`node --check` `SYNTAX_OK`; `--dry-run` `status: "READY"`, resolved Playwright `1.65.2` from scaffold `node_modules`, verified `47/47` manifest checksums) |
| **Planned Host Evidence Directory (Outside Scaffold)** | `/Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/evidence/` |
| **Reused Verified Baseline (Unchanged Source)** | Owner Mac Chromium E2E `6/6` (`4.8s`, `test-results/.last-run.json` `passed`), inquiry unit checks `7/7`, HTTP/SSR/API `35/35`, static page audit `12/12`, production build `PASS`, `3` inherited `@next/next/no-img-element` lint advisories |

### What Closed Since Phase 09A vs. What Remains Open
- **Closed in Phase 09B (Sandbox-Permitted Preparation):**
  1. Verified all `47/47` candidate files match `09A_candidate_manifest.sha256` (`da34b84aa429679d07395334a18994b0a8aebe7b7bdd41229cfe1f732a8ffc4d`).
  2. Built and syntax/dry-run verified an external, zero-extra-dependency Playwright host QA runner (`/Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/run-host-qa.mjs`) covering mobile drawer keyboard/resize acceptance, the full `OBS-01` bounding-rect anchor matrix, and all candidate baseline screenshots.
  3. Prepared the approval-ready Restricted Preview plan with explicit pending owner fields and strict production separation.
- **Still Open (Requires Unsandboxed Mac Host & Physical Device):**
  - Actual execution of `run-host-qa.mjs` (drawer keyboard + `1100/1101 px` resize, `OBS-01` measurements, candidate visual baseline screenshots), Lighthouse desktop/mobile lab runs, and physical mobile software-keyboard + real VoiceOver/NVDA screen-reader checks. **None of these prepared scenarios are reported as executed.**

---

## 2. QA Status Matrix

| Check | Status | Evidence | Owner or next action |
| :--- | :---: | :--- | :--- |
| **Candidate Manifest (`47` files)** | **PASS** | `shasum -a 256 -c 09A_candidate_manifest.sha256` (`47/47 OK`); manifest SHA-256 `da34b84aa429679d07395334a18994b0a8aebe7b7bdd41229cfe1f732a8ffc4d`. | Complete for current snapshot. |
| **Build, Unit (`7/7`), HTTP/SSR/API (`35/35`), Static Audit (`12/12`), Existing E2E (`6/6`)** | **PASS** *(Reused Baseline)* | Phase 09A verified on identical `47/47` manifest; `3` inherited `@next/next/no-img-element` ESLint advisories unchanged. | Re-run only if an authorized CSS/source fix is applied later. |
| **Host QA Runner Preparation & Dry-Run** | **PASS** | `/Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/run-host-qa.mjs` passed `node --check` and `--dry-run` (`READY`, Playwright `1.65.2`, `47/47` manifest `OK`). | Owner / QA runs entry point on unsandboxed Mac host (Section 3). |
| **Mobile Drawer Keyboard Acceptance (`390×844`, `1100/1101 px`, Reduced Motion)** | **BLOCKED** *(Sandbox)* / **PENDING** *(Host)* | Prepared in `run-host-qa.mjs` (`runDrawerAcceptance` for normal + `reducedMotion: "reduce"`): keyboard open, accessible name, initial focus, Tab/Shift+Tab wrap, Escape focus return & scroll restore, drawer navigation active state & scroll-lock cleanup, open-drawer resize across `1100/1101 px`. Not executed in sandbox (`MachPortRendezvousServer: Permission denied (1100)`). | Run `run-host-qa.mjs --start-server` on unsandboxed Mac; inspect `host-qa-results.json` -> `drawer.allPassed`. |
| **`OBS-01` Anchor Spacing Measurements** | **BLOCKED** *(Sandbox)* / **PENDING** *(Host)* | **OBS-01 remains OPEN (unmeasured; zero CSS modified).** Prepared in `run-host-qa.mjs` (`runObs01Matrix`): `headerBottom`, `headingTop`, `visibleGap`, `scrollY`, `atScrollLimit`, and classification (`acceptable` / `obscured` / `excessive gap` / `inconclusive`) across `1440`, `768`, `441`, `440`, `390`, `320 px` (normal + reduced-motion diagnostic) for Home skip link, `#what-we-build`, `#how-we-work`, and all 6 `/services#...` anchors. | Run `run-host-qa.mjs --start-server` on unsandboxed Mac; review `obs01-measurements.json`. Apply minimal CSS fix + retest + fresh manifest ONLY if a reproducible defect is measured and authorized. |
| **Candidate Visual Baselines & Focus/Overlap Captures** | **BLOCKED** *(Sandbox)* / **PENDING** *(Host)* | Prepared in `run-host-qa.mjs` (`runVisualBaselines`): `/`, `/services`, `/services/ai-workflow-automation`, `/how-we-work`, `/about`, `/contact` at `1440×900`, `768×1024`, `390×844`, representative `320×844`, normal vs. reduced-motion Home, mobile drawer open, and Contact validation with visible focus + header-overlap metric. Synthetic data only. | Run `run-host-qa.mjs --start-server` on unsandboxed Mac; review PNGs in `phase-09b-host-qa/evidence/screenshots/` as candidate baselines. |
| **Lighthouse Lab Performance (Desktop & Mobile)** | **BLOCKED** *(Sandbox)* / **PENDING** *(Host)* | `lighthouse` CLI is `NOT_INSTALLED` in sandbox and Chromium cannot launch; prior SSR gzip estimates (`~179–182 KB` JS) are explicitly NOT used as lab CWV. | Run Chrome DevTools Lighthouse (or authorized `npx lighthouse`) on unsandboxed Mac for `/`, `/services/ai-workflow-automation`, and `/contact` (Section 3.2); save reports outside scaffold. Keep field `INP` separate (`N/A` until live user traffic). |
| **Physical Mobile Software Keyboard & Real Screen Reader (VoiceOver / NVDA)** | **PENDING** *(Manual / Device)* | Cannot be automated in headless browser emulation; requires physical phone + real assistive technology. | Owner / QA executes Section 3.3 using a temporary private-LAN or USB test server (synthetic data only) and records OS, browser, AT version, and pass/fail notes. |
| **Field Core Web Vitals (`INP`)** | **N/A** *(Pre-Launch)* | No real-user production traffic exists yet. | Track only after authorized public launch. |

---

## 3. Single Host Execution Entry Point & Runbooks (For Unsandboxed Mac)

### 3.1 Automated Browser QA Entry Point (Drawer + `OBS-01` + Visual Baselines)
Ensure port `3103` is free (`lsof -iTCP:3103 -sTCP:LISTEN`), then run this single command from any directory on the unsandboxed Mac:

```bash
node /Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/run-host-qa.mjs --start-server
```

- **What it does:** Verifies `47/47` files against `09A_candidate_manifest.sha256`, starts `npm run start -- -H localhost -p 3103`, runs Drawer normal + reduced-motion + `1100/1101 px` resize assertions, captures the full `OBS-01` measurement matrix, captures all candidate baseline screenshots (`1440×900`, `768×1024`, `390×844`, `320×844`, reduced-motion, drawer open, Contact validation focus), and cleanly stops ONLY the server it started.
- **Expected output paths (all outside the scaffold):**
  - `/Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/evidence/host-qa-results.json`
  - `/Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/evidence/obs01-measurements.json`
  - `/Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/evidence/screenshots/*.png`

### 3.2 Lighthouse Lab Performance Host Runbook
Start the production server manually after Step 3.1 completes and releases port `3103`:
```bash
cd /Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold && npm run start -- -H localhost -p 3103
```
1. Open Chrome (Incognito, extensions disabled) -> DevTools -> **Lighthouse** tab (or run an authorized local Lighthouse CLI) against:
   - `http://localhost:3103/`
   - `http://localhost:3103/services/ai-workflow-automation`
   - `http://localhost:3103/contact`
2. Run **both Desktop and Mobile** profiles (`3` runs per profile or documented single repeatable run with simulated throttling).
3. Save exported JSON/HTML reports to `/Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/evidence/lighthouse/` and record: Chrome version, Lighthouse version, device profile, throttling preset, run count, `LCP` (value + LCP DOM element), `CLS`, and `TBT`.
4. Stop the manual server (`Ctrl+C`) before running `npm run test:e2e`, `node scripts/verify-http.mjs`, or `node scripts/qa-audit-phase08.mjs`.

### 3.3 Physical Phone & Real Screen Reader Runbook (Synthetic Data Only)
1. **Temporary device access:** Bind Next.js temporarily to the Mac's private-LAN IP on a trusted network (`npm run start -- -H <mac-private-lan-ip> -p 3103`) or use a supported USB port-forwarding setup. **Stop the server immediately after testing.** *(A temporary LAN/USB test URL is strictly local device QA and is never proof of a hosted restricted preview.)*
2. **Physical phone Contact check (iOS Safari / Android Chrome):** Open `/contact`, focus each field with the software keyboard open, verify the `Send Message` submit action is reachable, trigger empty/invalid submission to verify visible first-invalid focus (`#sd-name`) clear of the fixed header, then submit synthetic test data (`Nadia Rahman`, `nadia@example-company.test`) and confirm `LOCAL PREVIEW VALIDATED — NOT SAVED OR SENT`.
3. **Real screen reader check (macOS/iOS VoiceOver or Windows NVDA):** Verify field `<label>` announcements, `aria-invalid` / `aria-describedby` error reading, first-invalid focus announcement, `role="alert"` / `role="status"` pending/validation/retry announcements, mobile drawer accessible name (`SafeDev Technologies`) & reading order, and `<details>` FAQ/service disclosure announcements. Record exact OS, browser, and assistive technology versions.

---

## 4. Approval-Ready Restricted Preview Plan (Future Authorized Step)

| Plan Element | Confirmed Value / Pending Owner Decision |
| :--- | :--- |
| **Named Environment** | SafeDev Restricted Preview *(Hosting provider & preview URL: **PENDING owner selection**)* |
| **Environment & Access Owner** | **PENDING** *(owner to name responsible approver and authorized reviewer list)* |
| **Exact Candidate Snapshot** | `safedev-phase03-scaffold` pinned to `09A_candidate_manifest.sha256` (`da34b84aa429679d07395334a18994b0a8aebe7b7bdd41229cfe1f732a8ffc4d`) — or updated manifest/Git SHA if an authorized `OBS-01` fix is applied |
| **Access Control** | Mandatory authentication or network restriction (e.g. HTTP Basic Auth, SSO, or IP allowlist at hosting edge). **Never rely on `noindex` or `robots.txt` as access control.** |
| **Preview-Only Index Policy** | Preserve `robots: { index: false, follow: false }` on every route; keep `/robots.txt` and `/sitemap.xml` absent (`404`) so search engines cannot index preview URLs even if credentials leak. |
| **Preview Inquiry & Privacy Behavior** | Preserve server-selected `local-preview` mode on `POST /api/inquiry` (zero persistence, zero outbound notifications, synthetic test submissions only) and keep review-only `/privacy` banner visible. |
| **Restricted Preview Smoke Paths** | Verify auth gate rejects unauthenticated requests; after auth, verify `200` on all 12 active routes, `404` on inactive/draft routes, `noindex, nofollow` meta tag, static images `200`, and one synthetic `POST /api/inquiry` returning `preview-validated` (`durable: false`, `delivered: false`). |
| **Rollback & Shutdown** | Remove/disable the preview deployment or revoke preview access tokens immediately if misconfiguration or unintended exposure occurs; zero database state is affected because preview has zero Supabase access. |
| **Separation from Production** | Dedicated preview host/URL, isolated environment variables, zero shared secrets with production, zero production DNS pointing to preview, and zero connection to `safedev-dev` or any production Supabase project. |

---

## 5. Independent Verdicts

| Verdict Scope | Classification | Rationale & Exact Blockers |
| :--- | :---: | :--- |
| **Local Candidate QA** | **PARTIAL** | Non-browser checks (`47/47` manifest, build, `7/7` unit, `35/35` HTTP/SSR/API, `12/12` static audit) and owner Mac `6/6` Chromium E2E passed. Host-only drawer keyboard/resize, `OBS-01` measurements, candidate visual baselines, Lighthouse lab metrics, and physical phone + real screen-reader checks remain **PENDING** (automated runner delivered & dry-run verified). |
| **Restricted-Preview Planning** | **READY** | Approval-ready plan, exact manifest identity, access-control rules, smoke paths, and rollback/shutdown controls are documented in Section 4. |
| **Restricted-Preview Deployment Readiness** | **NOT READY (BLOCKED)** | Blocked by: (1) unexecuted host browser/device/Lighthouse QA items in Section 2, and (2) pending owner selection of hosting provider, preview URL/domain, and access owner. |
| **Permission to Deploy Restricted Preview** | **NOT AUTHORIZED** | Requires explicit separate owner authorization naming the target hosting environment after host QA closes. |
| **Public Launch & Live Intake** | **NO-GO / NOT LIVE** | `noindex, nofollow`, review-only `/privacy`, non-durable `local-preview` intake, missing production domain/official inbox/OG & favicon assets, and `safedev-dev` Supabase `PENDING` on the owner's alternate account. Before any future Supabase account discovery, connection, linking, provisioning, or migration, the purpose and named alternate account/project must be stated and explicitly authorized by the owner via secure connection (zero credentials in chat or QA artifacts). |

---

## 6. Exact Owner Inputs Needed for the Next Authorized Step

1. **Execute Host QA on Unsandboxed Mac & Device:** Run `node /Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/run-host-qa.mjs --start-server`, execute the Lighthouse runbook (Section 3.2), and complete the physical phone + VoiceOver/NVDA check (Section 3.3), then share the generated `host-qa-results.json`, `obs01-measurements.json`, Lighthouse scores, and device/AT notes (plus authorization for a minimal CSS fix only if `OBS-01` measures an actual defect).
2. **Authorize Restricted Preview Target (If Proceeding to Hosted Preview):** Confirm the named hosting provider, restricted-preview URL/domain, access-control method, named access owner, and whether Git initialization is authorized.
3. **Separate Future Gate (Not Required for Restricted Preview):** Explicit written authorization for the named alternate Supabase account/project (`safedev-dev`), official contact email/sender, approved `/privacy` & retention copy, and production domain/indexing cutover remains deferred until public-launch preparation.

---

*Phase 09B handoff and usable host QA runner are complete. Stopping here for owner review and host execution.*
