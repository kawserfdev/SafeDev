import crypto from "node:crypto";
import type {
  InquiryNotificationAdapter,
  InquiryPersistenceAdapter,
  NormalizedInquiryInput,
  PersistenceResult,
} from "./contract";

export interface StoredInquiryRow {
  readonly inquiryRef: string;
  readonly idempotencyKey: string;
  readonly payloadHash: string;
  readonly input: NormalizedInquiryInput;
  notificationStatus: "pending" | "sent" | "failed";
}

/**
 * Strictly test-only in-memory fake persistence and notification adapters.
 * Never imported by runtime routes or components.
 * Exercises:
 * - Single logical acceptance on repeated & concurrent identical idempotency keys
 * - Conflict rejection when an idempotency key is reused with different data
 * - Transient/ambiguous storage failures followed by safe idempotent retry
 * - Independent notification failure & retry after durable persistence
 */
export class InMemoryInquiryTestHarness {
  readonly rows = new Map<string, StoredInquiryRow>();
  private readonly inflight = new Map<string, Promise<PersistenceResult>>();
  saveAttempts = 0;
  notifyAttempts = 0;
  private failNextSaveCount = 0;
  private failNextNotifyCount = 0;

  failNextSaves(count: number) {
    this.failNextSaveCount = count;
  }

  failNextNotifications(count: number) {
    this.failNextNotifyCount = count;
  }

  get persistence(): InquiryPersistenceAdapter {
    return {
      save: async ({ input, idempotencyKey, payloadHash }) => {
        this.saveAttempts += 1;

        if (this.failNextSaveCount > 0) {
          this.failNextSaveCount -= 1;
          throw new Error("Simulated transient storage failure");
        }

        const existing = this.rows.get(idempotencyKey);
        if (existing) {
          if (existing.payloadHash !== payloadHash) {
            return { outcome: "idempotency-conflict" };
          }
          return {
            outcome: "duplicate-accepted",
            inquiryRef: existing.inquiryRef,
          };
        }

        const pending = this.inflight.get(idempotencyKey);
        if (pending) {
          const firstResult = await pending;
          const settled = this.rows.get(idempotencyKey);
          if (settled && settled.payloadHash !== payloadHash) {
            return { outcome: "idempotency-conflict" };
          }
          if (firstResult.outcome === "created") {
            return {
              outcome: "duplicate-accepted",
              inquiryRef: firstResult.inquiryRef,
            };
          }
          return firstResult;
        }

        const work = (async (): Promise<PersistenceResult> => {
          // Yield a microtask so concurrent identical calls overlap deterministically
          await Promise.resolve();
          const inquiryRef = `mem-${crypto.randomUUID()}`;
          this.rows.set(idempotencyKey, {
            inquiryRef,
            idempotencyKey,
            payloadHash,
            input,
            notificationStatus: "pending",
          });
          return { outcome: "created", inquiryRef };
        })();

        this.inflight.set(idempotencyKey, work);
        try {
          return await work;
        } finally {
          this.inflight.delete(idempotencyKey);
        }
      },
    };
  }

  get notification(): InquiryNotificationAdapter {
    return {
      notify: async ({ inquiryRef }) => {
        this.notifyAttempts += 1;
        const row = Array.from(this.rows.values()).find(
          (item) => item.inquiryRef === inquiryRef,
        );

        if (this.failNextNotifyCount > 0) {
          this.failNextNotifyCount -= 1;
          if (row) row.notificationStatus = "failed";
          throw new Error("Simulated notification transport failure");
        }

        if (row) row.notificationStatus = "sent";
        return { delivered: true };
      },
    };
  }

  async retryPendingNotifications(): Promise<number> {
    let retried = 0;
    for (const row of this.rows.values()) {
      if (row.notificationStatus === "failed" || row.notificationStatus === "pending") {
        retried += 1;
        await this.notification.notify({
          inquiryRef: row.inquiryRef,
          serviceSlug: row.input.serviceSlug,
        });
      }
    }
    return retried;
  }
}
