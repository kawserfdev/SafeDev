import crypto from "node:crypto";
import type {
  InquiryApiResponse,
  InquiryMode,
  InquiryNotificationAdapter,
  InquiryNotificationStatus,
  InquiryPersistenceAdapter,
  NormalizedInquiryInput,
} from "./contract";
import { validateInquiryPayload } from "./validation";

export interface ProcessInquiryResult {
  readonly httpStatus: number;
  readonly body: InquiryApiResponse;
}

export interface ProcessInquiryOptions {
  readonly mode?: InquiryMode;
  readonly persistence?: InquiryPersistenceAdapter;
  readonly notification?: InquiryNotificationAdapter;
}

export function computePayloadHash(input: NormalizedInquiryInput): string {
  const canonical = JSON.stringify([
    input.name,
    input.email.toLowerCase(),
    input.company ?? "",
    input.problem,
    input.serviceSlug ?? "",
  ]);
  return crypto.createHash("sha256").update(canonical).digest("hex");
}

/**
 * Default non-durable local preview persistence adapter.
 * Performs zero database, file, or network I/O.
 */
export function createLocalPreviewPersistenceAdapter(): InquiryPersistenceAdapter {
  return {
    async save() {
      return {
        outcome: "created",
        inquiryRef: `local-${crypto.randomUUID()}`,
      };
    },
  };
}

/**
 * Default non-sending local preview notification adapter.
 * Makes zero outbound network or email calls.
 */
export function createLocalPreviewNotificationAdapter(): InquiryNotificationAdapter {
  return {
    async notify() {
      return { delivered: false };
    },
  };
}

/**
 * Server-selected mode resolver.
 * Phase 06 defaults strictly to "local-preview" when live Supabase and
 * owner-authorized notification prerequisites are absent.
 */
export function getServerInquiryMode(): InquiryMode {
  return "local-preview";
}

/**
 * Core server-side inquiry processor shared by POST /api/inquiry and automated tests.
 * Never returns raw user input, raw idempotency keys, or internal stack traces.
 */
export async function processInquirySubmission(
  rawPayload: Record<string, unknown>,
  options: ProcessInquiryOptions = {},
): Promise<ProcessInquiryResult> {
  const mode = options.mode ?? getServerInquiryMode();

  if (mode === "disabled") {
    return {
      httpStatus: 503,
      body: {
        ok: false,
        status: "service-unavailable",
        retryable: false,
        message:
          "Inquiry intake is currently disabled while live configuration is pending.",
      },
    };
  }

  const validation = validateInquiryPayload(rawPayload);

  if (validation.rejectedOverride) {
    return {
      httpStatus: 400,
      body: {
        ok: false,
        status: "rejected-override",
        retryable: false,
        message: "Unsupported request parameters.",
      },
    };
  }

  if (!validation.ok || !validation.data) {
    return {
      httpStatus: 400,
      body: {
        ok: false,
        status: "validation-error",
        retryable: false,
        message: "Please review the highlighted fields below.",
        fieldErrors: validation.fieldErrors,
      },
    };
  }

  const normalized = validation.data;
  const idempotencyKey = validation.idempotencyKey ?? crypto.randomUUID();
  const payloadHash = computePayloadHash(normalized);

  const persistence =
    options.persistence ?? createLocalPreviewPersistenceAdapter();
  const notification =
    options.notification ?? createLocalPreviewNotificationAdapter();

  let persistenceOutcome;
  try {
    persistenceOutcome = await persistence.save({
      input: normalized,
      idempotencyKey,
      payloadHash,
    });
  } catch {
    return {
      httpStatus: 503,
      body: {
        ok: false,
        status: "service-unavailable",
        retryable: true,
        message:
          "We could not process your message right now. Your details are preserved — please try again.",
      },
    };
  }

  if (persistenceOutcome.outcome === "idempotency-conflict") {
    return {
      httpStatus: 409,
      body: {
        ok: false,
        status: "idempotency-conflict",
        retryable: false,
        message:
          "This submission reference was already used with different details. Please submit again as a fresh request.",
      },
    };
  }

  const deduplicated = persistenceOutcome.outcome === "duplicate-accepted";
  let notificationStatus: InquiryNotificationStatus = "not-applicable";

  // In test doubles / future live mode, notification runs independently after acceptance.
  // Failure to notify MUST NOT fail an already accepted inquiry or cause duplicate persistence.
  if (!deduplicated && options.notification) {
    try {
      const notifyRes = await notification.notify({
        inquiryRef: persistenceOutcome.inquiryRef,
        serviceSlug: normalized.serviceSlug,
      });
      notificationStatus = notifyRes.delivered ? "sent" : "failed";
    } catch {
      notificationStatus = "failed";
    }
  } else if (deduplicated && options.notification) {
    notificationStatus = "pending";
  }

  return {
    httpStatus: 200,
    body: {
      ok: true,
      status: "preview-validated",
      mode: "local-preview",
      durable: false,
      delivered: false,
      deduplicated,
      notificationStatus,
      serviceSlug: normalized.serviceSlug,
      message:
        "Your message was validated locally. Because this site is running in local preview mode, nothing was saved or sent to a recipient.",
    },
  };
}
