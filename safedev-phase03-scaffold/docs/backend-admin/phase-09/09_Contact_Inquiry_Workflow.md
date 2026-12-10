# SafeDev Technologies — Phase 09 Contact Inquiry Workflow

- **Date:** 8 December 2026
- **Phase:** 09 — Read-Only Audit + Documentation Only
- **Current Mode Preserved:** `local-preview` (`src/lib/inquiry/processor.ts:58-60`) — zero DB writes, zero emails sent during Phase 09.

---

## 1. Verified Current Implementation `[VERIFIED]`

Inspected in `src/app/contact/page.tsx`, `src/components/contact/ContactFormShell.tsx`, `src/app/api/inquiry/route.ts`, `src/lib/inquiry/contract.ts`, `src/lib/inquiry/validation.ts`, and `src/lib/inquiry/processor.ts`:

- **Form Fields:** `name` (2–120), `email` (valid email, `<= 254`), `company` (optional, `<= 120`), `problem` (15–4000), `serviceContext` (validated against published service slugs; unknown/draft normalizes to `null`), `idempotencyKey` (client-generated opaque UUID, reused only on unchanged retry after ambiguous failure).
- **Boundary Guards (`route.ts`):** Same-origin (`403`), media-type whitelist (`415`), `16 KB` body cap (`413`), file-upload rejection (`400`), client override key rejection (`400`), `Cache-Control: no-store`, and zero-PII `303` redirect for no-JS submissions.
- **Hexagonal Adapter Ports (`contract.ts:85-98`):** `InquiryPersistenceAdapter` and `InquiryNotificationAdapter` are already decoupled from `processInquirySubmission()` and verified by `7/7` unit tests in `tests/inquiry-processor.test.ts`.

---

## 2. Target Production Inquiry Workflow `[RECOMMENDATION]`

```mermaid
sequenceDiagram
  actor Visitor
  participant Form as ContactFormShell (Client)
  participant API as POST /api/inquiry (Node.js)
  participant Guard as Origin + Rate Limit + Bot Check
  participant DB as Supabase PostgreSQL (project_inquiries)
  participant Mail as Notification Adapter (Future Authorized Provider)
  participant Admin as Admin Panel (/admin/inquiries)

  Visitor->>Form: Submits inquiry
  Form->>API: POST JSON + opaque idempotencyKey + bot token
  API->>Guard: Check same-origin, size <= 16KB, rate limit, honeypot/Turnstile
  alt Blocked / Rate-Limited
    Guard-->>Form: 429 Too Many Requests (retryable) or 403/400
  else Allowed
    API->>API: validateInquiryPayload() + computePayloadHash()
    API->>DB: INSERT via SUPABASE_SECRET_KEY (UNIQUE idempotency_key)
    alt 23505 Conflict & Same payload_hash
      DB-->>API: duplicate-accepted (idempotent)
    else 23505 Conflict & Different payload_hash
      DB-->>API: 409 idempotency-conflict
    else Created
      DB-->>API: 201/200 Created (notification_status='pending')
      API->>Mail: Decoupled async/safe notify (never fails accepted inquiry)
      Mail-->>DB: Update notification_status='sent' or 'failed' + attempts
    end
    API-->>Form: 200 OK (approved live confirmation copy)
    Admin->>DB: Triage -> in_review -> responded -> qualified -> resolved / spam / archived
  end
```

---

## 3. Inquiry Status Lifecycle & Admin Triage `[RECOMMENDATION]`

| Status | Meaning | Allowed Next States |
| :--- | :--- | :--- |
| `new` | Newly persisted inquiry awaiting first admin review | `in_review`, `spam`, `archived` |
| `in_review` | Admin is reviewing project scope / fit | `responded`, `qualified`, `spam`, `archived` |
| `responded` | SafeDev replied with honest next steps | `qualified`, `resolved`, `archived` |
| `qualified` | Active project scoping / discovery conversation | `resolved`, `archived` |
| `resolved` | Conversation concluded (project started or declined) | `archived` |
| `spam` | Identified as automated/unsolicited spam | `archived` (or hard-delete) |
| `archived` | Closed historical record awaiting retention expiry | `in_review` (reopen) or hard-delete |

---

## 4. Duplicate Prevention, Rate Limiting & Bot Mitigation `[RECOMMENDATION]`

- **Duplicate Prevention:** Preserve existing client `idempotencyKey` + server SHA-256 `payload_hash` (`processor.ts:21-30`), backed by PostgreSQL `UNIQUE (idempotency_key)` in `project_inquiries`. Same key + same hash -> `200` (`deduplicated: true`, zero duplicate email). Same key + different hash -> `409 idempotency-conflict`.
- **Rate Limiting (`P08-R03` — Separate Technical Prerequisite):**
  - Enforce sliding-window rate limits per salted `ip_hash` (e.g., `5` requests / 10 minutes, `15` / day) and per normalized email (`3` / hour).
  - Return HTTP `429 Too Many Requests` with `Retry-After` header and clean retryable JSON error (`status: "rate-limited"`).
  - Implementation options for Phase 12: Vercel/Cloudflare edge rate limiting or Upstash Redis / Postgres token-bucket (verify choice with owner; do not rely on in-memory Node maps in serverless deployments).
- **Bot Mitigation (`P08-R03`):**
  - Layer 1: Hidden CSS/ARIA-hidden honeypot field (never named `email`/`name` to avoid password-manager autofill traps) + minimum human submission-time check (`> 2s`).
  - Layer 2: Cloudflare Turnstile (recommended — aligns with owner's Cloudflare DNS decision, zero visual CAPTCHA friction for legitimate users).

---

## 5. Error Responses, Notification Architecture & Retention `[RECOMMENDATION]`

- **Error Contract (No Raw Leaks):** Preserve `InquiryErrorResponse` (`contract.ts:62-75`) and add `"rate-limited"` (`429`) and `"bot-verification-failed"` (`400`). Never expose SQL errors, provider keys, or raw `idempotencyKey` in responses or logs.
- **Notification Architecture (`OD-03`, `OD-04` Pending):**
  - **Do not send emails or configure an email provider in Phase 09.**
  - When authorized in Phase 12+, implement `InquiryNotificationAdapter` using the owner-selected provider (e.g., Resend HTTPS API) to notify the owner-verified recipient inbox (`OD-03`) from an SPF/DKIM/DMARC-authenticated `safedev.technology` address (`OD-04`).
  - Email delivery MUST remain decoupled from DB persistence: if the email provider is down, the inquiry stays safely persisted with `notification_status = 'failed'`, surfaces an alert badge on `/admin`, and supports manual one-click retry from `/admin/inquiries/[id]`.
- **Data Retention & Deletion (`OD-05` Pending):**
  - Once owner/legal counsel defines the retention window (e.g., 12 or 24 months), stamp `retention_expires_at` on insert.
  - Support manual hard-deletion by `super_admin`/`admin` (for privacy deletion requests) with an immutable `audit_logs` record (`entity_id` only, zero PII copied into the log).
