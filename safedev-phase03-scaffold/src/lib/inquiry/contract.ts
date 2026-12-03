/**
 * Typed inquiry input, validation, and result contracts for SafeDev Technologies.
 * Used by both the server POST boundary (/api/inquiry) and the Contact form UI.
 * Zero Supabase SDK or external provider dependencies.
 */

export const INQUIRY_LIMITS = {
  maxBodyBytes: 16_384,
  nameMin: 2,
  nameMax: 120,
  emailMax: 254,
  companyMax: 120,
  messageMin: 15,
  messageMax: 4_000,
  idempotencyKeyMin: 16,
  idempotencyKeyMax: 128,
} as const;

export const FORBIDDEN_CLIENT_OVERRIDE_KEYS = [
  "mode",
  "previewMode",
  "recipient",
  "recipientEmail",
  "to",
  "simulateFailure",
  "forceFailure",
  "fault",
  "provider",
  "bypassValidation",
] as const;

export type InquiryMode = "local-preview" | "disabled";

export interface InquiryFieldErrors {
  name?: string;
  email?: string;
  company?: string;
  problem?: string;
}

export interface NormalizedInquiryInput {
  readonly name: string;
  readonly email: string;
  readonly company: string | null;
  readonly problem: string;
  readonly serviceSlug: string | null;
}

export type InquiryNotificationStatus =
  | "not-applicable"
  | "pending"
  | "sent"
  | "failed";

export interface InquirySuccessResponse {
  readonly ok: true;
  readonly status: "preview-validated";
  readonly mode: InquiryMode;
  readonly durable: false;
  readonly delivered: false;
  readonly deduplicated: boolean;
  readonly notificationStatus: InquiryNotificationStatus;
  readonly serviceSlug: string | null;
  readonly message: string;
}

export interface InquiryErrorResponse {
  readonly ok: false;
  readonly status:
    | "validation-error"
    | "payload-too-large"
    | "unsupported-media-type"
    | "forbidden-origin"
    | "rejected-override"
    | "idempotency-conflict"
    | "service-unavailable";
  readonly retryable: boolean;
  readonly message: string;
  readonly fieldErrors?: InquiryFieldErrors;
}

export type InquiryApiResponse = InquirySuccessResponse | InquiryErrorResponse;

export type PersistenceResult =
  | { readonly outcome: "created"; readonly inquiryRef: string }
  | { readonly outcome: "duplicate-accepted"; readonly inquiryRef: string }
  | { readonly outcome: "idempotency-conflict" };

export interface InquiryPersistenceAdapter {
  save(args: {
    readonly input: NormalizedInquiryInput;
    readonly idempotencyKey: string;
    readonly payloadHash: string;
  }): Promise<PersistenceResult>;
}

export interface InquiryNotificationAdapter {
  notify(args: {
    readonly inquiryRef: string;
    readonly serviceSlug: string | null;
  }): Promise<{ readonly delivered: boolean }>;
}
