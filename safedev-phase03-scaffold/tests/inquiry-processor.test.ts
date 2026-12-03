import assert from "node:assert/strict";
import crypto from "node:crypto";
import test from "node:test";
import { CONTACT_PDF_COPY } from "../src/content/interior-fixtures";
import { processInquirySubmission } from "../src/lib/inquiry/processor";
import { InMemoryInquiryTestHarness } from "../src/lib/inquiry/test-doubles";

const VALID_PAYLOAD = {
  name: "মাহমুদ হাসান — Café",
  email: "founder@example-company.org",
  company: "Dhaka Systems Ltd.",
  problem:
    "Manual spreadsheet approvals are slowing down customer onboarding every week.",
  serviceContext: "ai-workflow-automation",
};

test("1. Local preview mode validates cleanly with zero outbound calls and never returns reserved live confirmation copy", async () => {
  const originalFetch = globalThis.fetch;
  let outboundCalls = 0;
  globalThis.fetch = (async () => {
    outboundCalls += 1;
    throw new Error("Outbound network call should never happen in preview mode");
  }) as typeof fetch;

  try {
    const key = crypto.randomUUID();
    const res = await processInquirySubmission({
      ...VALID_PAYLOAD,
      idempotencyKey: key,
    });

    assert.equal(res.httpStatus, 200);
    assert.equal(res.body.ok, true);
    if (res.body.ok) {
      assert.equal(res.body.status, "preview-validated");
      assert.equal(res.body.mode, "local-preview");
      assert.equal(res.body.durable, false);
      assert.equal(res.body.delivered, false);
      assert.equal(res.body.serviceSlug, "ai-workflow-automation");
      assert.ok(
        !res.body.message.includes(
          CONTACT_PDF_COPY.form.reservedConfirmedDeliveryCopy,
        ),
      );
      assert.ok(!res.body.message.includes(key));
    }
    assert.equal(outboundCalls, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("2. Optional company, invalid/draft service context, and client override rejection", async () => {
  const noCompany = await processInquirySubmission({
    name: "Nadia Rahman",
    email: "nadia@example.org",
    problem: "Need a reliable web application for our growing operations team.",
    serviceContext: "draft-internal-capability",
  });
  assert.equal(noCompany.httpStatus, 200);
  assert.equal(noCompany.body.ok, true);
  if (noCompany.body.ok) {
    assert.equal(noCompany.body.serviceSlug, null);
  }

  const overrideAttempt = await processInquirySubmission({
    ...VALID_PAYLOAD,
    mode: "live",
    recipient: "attacker@example.net",
  });
  assert.equal(overrideAttempt.httpStatus, 400);
  assert.equal(overrideAttempt.body.ok, false);
  if (!overrideAttempt.body.ok) {
    assert.equal(overrideAttempt.body.status, "rejected-override");
  }
});

test("3. Repeated and concurrent identical retries produce a single logical acceptance", async () => {
  const harness = new InMemoryInquiryTestHarness();
  const key = crypto.randomUUID();

  const [first, second] = await Promise.all([
    processInquirySubmission(
      { ...VALID_PAYLOAD, idempotencyKey: key },
      { persistence: harness.persistence, notification: harness.notification },
    ),
    processInquirySubmission(
      { ...VALID_PAYLOAD, idempotencyKey: key },
      { persistence: harness.persistence, notification: harness.notification },
    ),
  ]);

  assert.equal(first.httpStatus, 200);
  assert.equal(second.httpStatus, 200);
  assert.equal(harness.rows.size, 1);

  const third = await processInquirySubmission(
    { ...VALID_PAYLOAD, idempotencyKey: key },
    { persistence: harness.persistence, notification: harness.notification },
  );
  assert.equal(third.httpStatus, 200);
  assert.equal(third.body.ok, true);
  if (third.body.ok) {
    assert.equal(third.body.deduplicated, true);
  }
  assert.equal(harness.rows.size, 1);
  assert.equal(harness.notifyAttempts, 1);
});

test("4. Reusing an idempotency key with a different payload is rejected with 409 Conflict", async () => {
  const harness = new InMemoryInquiryTestHarness();
  const key = crypto.randomUUID();

  const first = await processInquirySubmission(
    { ...VALID_PAYLOAD, idempotencyKey: key },
    { persistence: harness.persistence, notification: harness.notification },
  );
  assert.equal(first.httpStatus, 200);
  assert.equal(harness.rows.size, 1);

  const conflict = await processInquirySubmission(
    {
      ...VALID_PAYLOAD,
      problem: "Completely different project message reusing the old key.",
      idempotencyKey: key,
    },
    { persistence: harness.persistence, notification: harness.notification },
  );
  assert.equal(conflict.httpStatus, 409);
  assert.equal(conflict.body.ok, false);
  if (!conflict.body.ok) {
    assert.equal(conflict.body.status, "idempotency-conflict");
    assert.ok(!conflict.body.message.includes(key));
  }
  assert.equal(harness.rows.size, 1);
});

test("5. Transient storage failure returns retryable 503 and subsequent same-key retry succeeds cleanly", async () => {
  const harness = new InMemoryInquiryTestHarness();
  harness.failNextSaves(1);
  const key = crypto.randomUUID();

  const failed = await processInquirySubmission(
    { ...VALID_PAYLOAD, idempotencyKey: key },
    { persistence: harness.persistence, notification: harness.notification },
  );
  assert.equal(failed.httpStatus, 503);
  assert.equal(failed.body.ok, false);
  if (!failed.body.ok) {
    assert.equal(failed.body.retryable, true);
    assert.ok(!failed.body.message.includes("Simulated"));
  }
  assert.equal(harness.rows.size, 0);

  const retried = await processInquirySubmission(
    { ...VALID_PAYLOAD, idempotencyKey: key },
    { persistence: harness.persistence, notification: harness.notification },
  );
  assert.equal(retried.httpStatus, 200);
  assert.equal(harness.rows.size, 1);
});

test("6. Notification failure after durable acceptance keeps the inquiry and retries notification without duplicates", async () => {
  const harness = new InMemoryInquiryTestHarness();
  harness.failNextNotifications(1);
  const key = crypto.randomUUID();

  const res = await processInquirySubmission(
    { ...VALID_PAYLOAD, idempotencyKey: key },
    { persistence: harness.persistence, notification: harness.notification },
  );
  assert.equal(res.httpStatus, 200);
  assert.equal(res.body.ok, true);
  if (res.body.ok) {
    assert.equal(res.body.notificationStatus, "failed");
  }
  assert.equal(harness.rows.size, 1);
  assert.equal(harness.rows.get(key)?.notificationStatus, "failed");

  const retriedCount = await harness.retryPendingNotifications();
  assert.equal(retriedCount, 1);
  assert.equal(harness.rows.size, 1);
  assert.equal(harness.rows.get(key)?.notificationStatus, "sent");
});

test("7. Disabled server mode rejects intake cleanly", async () => {
  const res = await processInquirySubmission(VALID_PAYLOAD, {
    mode: "disabled",
  });
  assert.equal(res.httpStatus, 503);
  assert.equal(res.body.ok, false);
  if (!res.body.ok) {
    assert.equal(res.body.retryable, false);
  }
});
