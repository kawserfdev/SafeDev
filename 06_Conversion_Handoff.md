# SafeDev Technologies — Phase 06 Handoff: Project Inquiry, Server Validation, and Local Verification

- **Date:** December 3, 2026
- **Phase:** 06 — Project Inquiry, Server Validation, and Local Verification
- **Workspace:** `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`
- **Local Preview URL:** `http://localhost:3103/contact` (server boundary: `POST http://localhost:3103/api/inquiry`)
- **Verdict for Phase 07 (Responsive, Media & Motion Polish):** **PARTIAL** — The real server-validated `POST /api/inquiry` boundary, progressive-enhancement `<form method="post" action="/api/inquiry">`, opaque per-attempt idempotency/retry lifecycle, TypeScript, ESLint, Next.js production build (`16` routes), `7/7` processor/idempotency/fault-isolation unit tests, and `34/34` production HTTP/SSR/API checks all passed, permitting Phase 07 visual/motion polish to proceed independently. Headless Chromium E2E checks (`npm run test:e2e`) remain pending outside the macOS sandbox (`MachPortRendezvousServer: Permission denied (1100)`).
- **Live Intake Status (Separate from Phase 07 Readiness):** **PENDING / NOT LIVE (Local Preview Only)** — Server defaults strictly to `local-preview` mode. **Zero Supabase access, zero durable persistence, and zero notification delivery occurred in Phase 06.**

---

## 1. Inquiry Form & Server Submission Contract

### Primary Route & Progressive Enhancement
- **Bookmarkable Route:** `/contact` (preserves PDF page 10 H1 `Start a Conversation`, intro copy, exact PDF page 11 `<title>`, 4 visible fields and labels — `Name`, `Email`, `Company (optional)`, `What is technology holding back in your business?` — `Send Message` button, and `Message this Page on LinkedIn` fallback).
- **Server Submission Boundary:** Single Next.js App Router POST Route Handler at `POST /api/inquiry` (`src/app/api/inquiry/route.ts`).
- **Pre-Hydration / No-JavaScript Safety:** `<form method="post" action="/api/inquiry">` submits via real HTTP `POST` (`application/x-www-form-urlencoded` or `multipart/form-data`). For non-JS browser requests (`Accept: text/html`), `POST /api/inquiry` validates on the server and returns `303 See Other` to `/contact?preview=validated` (preserving `&service=<slug>` only when the slug is a published service) or `/contact?preview=invalid`. **Zero PII (`name`, `email`, `company`, `problem`) is ever written to URLs, console output, analytics, or error messages.**
- **Service Context Handling:** `/contact?service=<slug>` validates against published services (`isPublishedServiceSlug`); valid slugs display the accessible `Service context` pill with a `Switch to general inquiry` clear control. Invalid or unpublished (`draft`/`archived`) slugs normalize silently to `null` (general inquiry) on both page render and `POST /api/inquiry`.
- **Excluded Scope Preserved:** Quote builder, estimation, quiz, `/book`, and any new inquiry overlay remain out of scope; `/work`, `/insights`, `/pricing`, `/book`, and `/not-found` remain HTTP `404`.

### Independent Server-Side Validation & Request Protections
Implemented in `src/lib/inquiry/contract.ts`, `src/lib/inquiry/validation.ts`, and `src/app/api/inquiry/route.ts` following Next.js App Router Forms and OWASP Input Validation guidance:
- **Body & Field Limits:**
  - Raw request body: max `16,384` bytes (`16 KB`) → `413 Payload Too Large` (checked via both `Content-Length` and actual byte buffer length).
  - `name` (required): trimmed without stripping international Unicode characters, `2`–`120` chars, no control characters or CR/LF.
  - `email` (required): trimmed, max `254` chars, email format check, no control characters or CR/LF.
  - `company` (optional): distinguishes omitted/blank (`null`) from provided string, trimmed, max `120` chars, no control characters or CR/LF.
  - `problem` (required): trimmed, `15`–`4,000` chars, no unsupported control characters.
  - `serviceContext` / `serviceSlug` (optional): revalidated against published services only; invalid/draft slugs become `null`.
- **HTTP & Same-Origin Protections:**
  - Unsupported HTTP methods (`GET`, `PUT`, `PATCH`, `DELETE`) → `405 Method Not Allowed`.
  - Unsupported `Content-Type` (anything other than `application/json`, `application/x-www-form-urlencoded`, or `multipart/form-data`) → `415 Unsupported Media Type`.
  - Same-origin enforcement via `Sec-Fetch-Site`, `Origin`, and `Referer` host verification → `403 Forbidden` on cross-origin submissions.
  - Client override rejection: any payload containing override keys (`mode`, `previewMode`, `recipient`, `recipientEmail`, `to`, `simulateFailure`, `forceFailure`, `fault`, `provider`, `bypassValidation`) is rejected with `400 Bad Request` (`status: "rejected-override"`).
  - `Cache-Control: no-store` set on all `/api/inquiry` responses; zero raw user input, raw idempotency keys, or stack traces returned in errors.

### Preview Isolation, Opaque Idempotency Key & UI State Machine
- **Server-Selected Mode:** `getServerInquiryMode()` selects `"local-preview"` strictly on the server (zero client override, zero files/localStorage/DB writes, zero outbound HTTP/email calls).
- **Reserved Live Confirmation Copy:** `CONTACT_PDF_COPY.form.reservedConfirmedDeliveryCopy` (`Thank you - your message is with us. We reply with honest next steps, not a sales script.`) remains strictly reserved for a future live path after durable persistence acceptance and is **never** returned or displayed in local preview.
- **Per-Attempt Opaque Identifier & Retry Semantics:** Replaced the Phase 05 `preview-${Date.now()}` timestamp with an opaque `crypto.randomUUID()` identifier held in `ContactFormShell` memory (never rendered in visitor copy). On an ambiguous/network/5xx failure, retrying the **same** payload reuses the **same** identifier; editing any field or starting a new preview generates a **fresh** identifier.
- **Clean Visitor UI:** Removed the Phase 05 `Preview Failed State` button from the visitor form; fault injection lives exclusively in automated test doubles (`src/lib/inquiry/test-doubles.ts`). Retained accessible `idle`, `validation` (inline errors + `aria-invalid` + `aria-describedby` + first-invalid-field focus), `submitting` (`aria-busy="true"` + double-click lock), `accepted` (explicit local-preview-only validation banner), `failed` (preserved input + `Try Again`), and `retry` states.

---

## 2. Files Added & Updated in Phase 06

| File | Role |
| :--- | :--- |
| `src/lib/inquiry/contract.ts` *(new)* | Typed input/response schemas, byte/field limits, forbidden override keys, and persistence/notification adapter interfaces. |
| `src/lib/inquiry/validation.ts` *(new)* | Independent server-side validation, Unicode-safe trimming, optional company normalization, published-slug revalidation, and override rejection. |
| `src/lib/inquiry/processor.ts` *(new)* | Server-selected mode processor, SHA-256 payload hashing, non-durable local preview adapters, idempotency conflict handling, and decoupled notification handling. |
| `src/lib/inquiry/test-doubles.ts` *(new)* | Strictly test-only in-memory persistence and notification harness (never imported by runtime routes/components). |
| `src/app/api/inquiry/route.ts` *(new)* | `POST /api/inquiry` Route Handler enforcing same-origin checks, `Content-Type`, `16 KB` limit, JSON and no-JS form `303` redirect responses. |
| `src/components/contact/ContactFormShell.tsx` *(updated)* | Replaced timer preview with real `POST /api/inquiry` submission, `<form method="post" action="/api/inquiry">`, opaque per-attempt idempotency key, removed fault-toggle button. |
| `src/app/contact/page.tsx` *(updated)* | Reads safe non-sensitive `?preview=validated|invalid|error` query state for progressive-enhancement no-JS POST feedback. |
| `src/content/interior-fixtures.ts` *(updated)* | Updated `localPreviewNotice` to reflect accurate server-validated local preview status without stale Phase 06 live estimates. |
| `src/app/privacy/page.tsx` *(updated)* | Kept `[REVIEW-ONLY PLACEHOLDER]` banner and replaced stale `"enabled in Phase 06"` wording with accurate current status. |
| `tests/inquiry-processor.test.ts` *(new)* | `7` automated server processor tests covering zero outbound calls, override rejection, repeated/concurrent identical retries, `409` conflicting-key rejection, transient storage failure + retry, decoupled notification failure + retry, and disabled mode. |
| `scripts/verify-http.mjs` *(updated)* | Expanded to `34` production HTTP/SSR/API checks preserving all Phase 05 regressions and exercising `POST /api/inquiry` validation, `413`, `415`, `405`, `403`, override `400`, slug normalization, and no-JS `303` zero-PII redirect. |
| `tests/scaffold.spec.ts` *(updated)* | Updated Contact E2E test to exercise real `POST /api/inquiry`, first-invalid focus, simulated network abort + `Try Again` retry, zero-PII URL check, and Home → Service → Contact journey. |

---

## 3. Verification Commands & Observed Outcomes

All commands were executed inside `/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold/`:

| Check | Command | Outcome | Details |
| :--- | :--- | :--- | :--- |
| TypeScript | `npm run typecheck` | **PASS** | `0` errors |
| ESLint | `npm run lint` | **PASS** | `0` errors; `3` inherited advisory `@next/next/no-img-element` warnings (`page.tsx`, `Header.tsx`, `Footer.tsx`) |
| Production Build | `npm run build` | **PASS** | `16` routes built cleanly (`ƒ /api/inquiry` + all `15` Phase 05 routes) |
| Inquiry Processor & Test-Double Suite | `npx tsc --module commonjs --moduleResolution node --target es2022 --esModuleInterop --skipLibCheck --outDir /tmp/safedev-inquiry-tests tests/inquiry-processor.test.ts && node --test /tmp/safedev-inquiry-tests/tests/inquiry-processor.test.js` | **PASS (7/7)** | Verified: (1) local preview makes `0` outbound `fetch` calls and never leaks `reservedConfirmedDeliveryCopy` or raw key; (2) optional company, draft slug → `null`, client override rejected (`400`); (3) concurrent + repeated identical retries create `1` row (`notifyAttempts === 1`); (4) reused key with changed payload rejected (`409`); (5) transient storage error (`503`, `retryable: true`) recovers cleanly on same-key retry (`1` row); (6) notification failure after persistence keeps `1` row (`notificationStatus: "failed"`) and independent retry transitions it to `"sent"` with zero duplicates; (7) disabled mode returns `503`. |
| Production HTTP, SSR & `/api/inquiry` Suite | `node scripts/verify-http.mjs` (against `npm run start -- -H localhost -p 3103`) | **PASS (34/34)** | Preserved all Phase 05 routes (`200`), inactive/unknown/draft `404`s, `noindex, nofollow`, exact PDF titles & copy; verified `/contact` `method="post" action="/api/inquiry"`, zero `Preview Failed State` button, valid Unicode JSON `POST`, draft/invalid slug normalization, `400` field errors, `413` >16KB body, `400` override rejection, `405` `GET`, `415` `text/plain`, `403` cross-origin, and no-JS `303` redirect with zero PII in `Location`. |
| Playwright Browser E2E Suite | `npm run test:e2e` (after releasing port `3103`) | **BLOCKED (Sandbox Runtime)** | Only Chromium (`chromium-1255`, `chromium_headless_shell-1255`) is installed in the Playwright cache; launch failed with `FATAL:base/apple/mach_port_rendezvous_mac.cc:159 bootstrap_check_in org.chromium.Chromium.MachPortRendezvousServer: Permission denied (1100)`. |

### Pending Browser-Only Checks (To Run Outside macOS Sandbox)
Because headless Chromium cannot start in this sandbox, the following browser-rendered checks remain **pending** (not claimed passed):
- Keyboard-only tab order, focus visibility, and live-region screen-reader announcements on `/contact`
- Rendered mobile Contact form layout and zero horizontal overflow at `320px` and `390px` CSS px
- Interactive browser Home → Service → Contact journey, drawer focus trap, scroll compression, and `prefers-reduced-motion` parity

---

## 4. Future Private Supabase Persistence & Notification Contract (No Live Code Added)

### Owner Supabase Access Boundary (Carried Forward)
- **Current Status:** `safedev-dev` remains **PENDING**. Zero Supabase SDKs, credentials, MCP/CLI/API/Dashboard calls, SQL migrations, or outbound notifications were executed in Phase 06.
- **Mandatory Pre-Connection Rule:** The owner will use a **different Supabase account** from any account previously connected in this environment. Before any future Supabase discovery, connection, provisioning, or migration work, notify the owner of the purpose, intended organization/project (`safedev-dev`), and required access, and wait for explicit approval and secure connection of the alternate account. Never ask the owner to paste passwords or privileged keys into chat.

### Planned Hosted Integration Contract
1. **Private `project_inquiries` Table:** Stores `id` (uuid PK), `idempotency_key` (unique constraint enforced by PostgreSQL), `payload_hash` (sha256 text), `full_name`, `work_email`, `company` (nullable), `problem_summary`, `service_slug` (nullable text validated against `services` where `status = 'published'`), `triage_status` (`new` / `reviewed` / `archived`), `notification_status` (`pending` / `sent` / `failed`), `created_at`, and `retention_until`.
2. **Least-Privilege Server-Only Writes:** `REVOKE ALL` on `project_inquiries` from `anon` and `authenticated` roles; no browser client ever reads or writes `project_inquiries`. Writes occur exclusively through the server route using least-privilege server-only credentials.
3. **Database-Enforced Idempotency:** Insert uses `idempotency_key` uniqueness. On conflict, compare `payload_hash`: identical hash returns idempotent acceptance (`200`, no duplicate row); differing hash returns `409 Conflict`.
4. **Decoupled Retryable Notification:** Persist the inquiry row first. Trigger email/webhook notification independently. If notification fails, keep the accepted row with `notification_status = 'failed'` and retry notification via an independent worker/cron without duplicating the stored inquiry. Only after durable persistence succeeds may the live path display `CONTACT_PDF_COPY.form.reservedConfirmedDeliveryCopy`.
5. **Abuse & Retention Controls:** Add server-side rate limiting, honeypot/challenge verification (e.g., Turnstile), and automated purge/anonymization at `retention_until` once owner policy is approved.

### Remaining Owner Inputs Before Hosted Live Activation
1. Explicit authorization and secure connection of the alternate Supabase account & `safedev-dev` project (org, region, billing confirmation).
2. Official SafeDev Technologies contact email address and live inquiry notification destination (and email provider/sender domain).
3. Final owner-approved Privacy Policy text, consent wording (if required), and inquiry retention duration to replace the `/privacy` review draft.
4. Abuse-control configuration preference (rate limits and anti-bot challenge provider).
5. Independent outside-sandbox run of `npm run test:e2e` to close pending browser checks.

### Ordered Sequence of Later Hosted Integration Checks
1. **Project Identity Check:** Confirm connected project matches the owner-authorized alternate account and `safedev-dev` (never any unrelated database).
2. **Schema & Public Isolation Check:** Apply `project_inquiries` schema; prove `anon` and non-admin roles receive permission denial / `0` rows on `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.
3. **Live Write & Idempotency Check:** Prove valid server-side submission writes 1 row, identical retry creates 0 duplicates, conflicting retry returns `409`, and draft/unknown `service_slug` normalizes to `null`.
4. **Decoupled Notification & Retry Check:** Prove simulated notification failure preserves the persisted row (`notification_status = 'failed'`) and independent retry delivers once (`sent`) without duplicate rows.
5. **Retention & Abuse-Control Check:** Prove `retention_until` populates per approved schedule and rate-limit / anti-bot rejection works without leaking internal details.

---

*Phase 06 is complete. Stopping here for owner review before Phase 07 responsive, media, and motion polish.*
