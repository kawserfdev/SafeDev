import { isPublishedServiceSlug } from "../../content/repository";
import {
  FORBIDDEN_CLIENT_OVERRIDE_KEYS,
  INQUIRY_LIMITS,
  type InquiryFieldErrors,
  type NormalizedInquiryInput,
} from "./contract";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_CHAR_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
const HEADER_INJECTION_RE = /[\r\n]/;
const IDEMPOTENCY_KEY_RE = /^[A-Za-z0-9_-]{16,128}$/;

export interface ValidationOutcome {
  readonly ok: boolean;
  readonly rejectedOverride?: boolean;
  readonly fieldErrors?: InquiryFieldErrors;
  readonly data?: NormalizedInquiryInput;
  readonly idempotencyKey?: string;
}

function asTrimmedString(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim();
}

export function hasForbiddenOverrideKeys(
  raw: Record<string, unknown>,
): boolean {
  const lowerKeys = new Set(Object.keys(raw).map((k) => k.toLowerCase()));
  return FORBIDDEN_CLIENT_OVERRIDE_KEYS.some((forbidden) =>
    lowerKeys.has(forbidden.toLowerCase()),
  );
}

/**
 * Authoritative server-side input validation.
 * Preserves international Unicode characters, trims whitespace cleanly,
 * distinguishes missing/optional company values, and revalidates serviceSlug
 * against published services only (unknown/draft slugs normalize to null).
 */
export function validateInquiryPayload(
  raw: Record<string, unknown>,
): ValidationOutcome {
  if (hasForbiddenOverrideKeys(raw)) {
    return { ok: false, rejectedOverride: true };
  }

  const fieldErrors: InquiryFieldErrors = {};

  const name = asTrimmedString(raw.name);
  const email = asTrimmedString(raw.email);
  const rawCompany = asTrimmedString(raw.company);
  const problem = asTrimmedString(raw.problem);
  const rawService = asTrimmedString(raw.serviceContext ?? raw.serviceSlug);
  const rawIdempotencyKey = asTrimmedString(raw.idempotencyKey);

  if (name.length < INQUIRY_LIMITS.nameMin) {
    fieldErrors.name = "Enter your name (at least 2 characters).";
  } else if (name.length > INQUIRY_LIMITS.nameMax) {
    fieldErrors.name = `Name must be ${INQUIRY_LIMITS.nameMax} characters or fewer.`;
  } else if (CONTROL_CHAR_RE.test(name) || HEADER_INJECTION_RE.test(name)) {
    fieldErrors.name = "Name contains unsupported control characters.";
  }

  if (email.length === 0) {
    fieldErrors.email = "Enter your email address.";
  } else if (
    email.length > INQUIRY_LIMITS.emailMax ||
    HEADER_INJECTION_RE.test(email) ||
    CONTROL_CHAR_RE.test(email) ||
    !EMAIL_RE.test(email)
  ) {
    fieldErrors.email = "Enter a valid email address.";
  }

  let company: string | null = null;
  if (rawCompany.length > 0) {
    if (rawCompany.length > INQUIRY_LIMITS.companyMax) {
      fieldErrors.company = `Company name must be ${INQUIRY_LIMITS.companyMax} characters or fewer.`;
    } else if (
      CONTROL_CHAR_RE.test(rawCompany) ||
      HEADER_INJECTION_RE.test(rawCompany)
    ) {
      fieldErrors.company = "Company contains unsupported control characters.";
    } else {
      company = rawCompany;
    }
  }

  if (problem.length < INQUIRY_LIMITS.messageMin) {
    fieldErrors.problem =
      "Share a brief note on what technology is holding back (at least 15 characters).";
  } else if (problem.length > INQUIRY_LIMITS.messageMax) {
    fieldErrors.problem = `Message must be ${INQUIRY_LIMITS.messageMax} characters or fewer.`;
  } else if (CONTROL_CHAR_RE.test(problem)) {
    fieldErrors.problem = "Message contains unsupported control characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  const normalizedSlugCandidate = rawService.toLowerCase();
  const serviceSlug = isPublishedServiceSlug(normalizedSlugCandidate)
    ? normalizedSlugCandidate
    : null;

  const idempotencyKey =
    rawIdempotencyKey.length > 0 && IDEMPOTENCY_KEY_RE.test(rawIdempotencyKey)
      ? rawIdempotencyKey
      : undefined;

  return {
    ok: true,
    data: {
      name,
      email,
      company,
      problem,
      serviceSlug,
    },
    idempotencyKey,
  };
}
