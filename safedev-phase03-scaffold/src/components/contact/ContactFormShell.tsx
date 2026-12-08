"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { CONTACT_PDF_COPY } from "@/content/interior-fixtures";
import type { InquiryUiState, ServiceRecord } from "@/content/types";
import type {
  InquiryApiResponse,
  InquiryFieldErrors,
} from "@/lib/inquiry/contract";

interface ContactFormShellProps {
  services: readonly ServiceRecord[];
  initialServiceSlug: string | null;
  invalidRequestedSlug: string | null;
  serverPreviewOutcome?: "validated" | "invalid" | "error" | null;
}

function createOpaqueAttemptKey(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function buildPayloadSignature(fields: {
  name: string;
  email: string;
  company: string;
  problem: string;
  serviceSlug: string | null;
}): string {
  return JSON.stringify([
    fields.name.trim(),
    fields.email.trim().toLowerCase(),
    fields.company.trim(),
    fields.problem.trim(),
    fields.serviceSlug ?? "",
  ]);
}

export function ContactFormShell({
  services,
  initialServiceSlug,
  invalidRequestedSlug,
  serverPreviewOutcome = null,
}: ContactFormShellProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [problem, setProblem] = useState("");
  const [serviceSlug, setServiceSlug] = useState<string | null>(
    initialServiceSlug,
  );

  const [uiState, setUiState] = useState<InquiryUiState>(() => {
    if (serverPreviewOutcome === "validated") return "accepted";
    if (serverPreviewOutcome === "invalid") return "validation";
    if (serverPreviewOutcome === "error") return "failed";
    return "idle";
  });
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [statusMessage, setStatusMessage] = useState<string>(() => {
    if (serverPreviewOutcome === "validated") {
      return "Your message was validated locally. Because this site is running in local preview mode, nothing was saved or sent to a recipient.";
    }
    if (serverPreviewOutcome === "invalid") {
      return "Please complete all required fields and submit again.";
    }
    if (serverPreviewOutcome === "error") {
      return "We could not process your message right now. Please try again.";
    }
    return "";
  });

  // Opaque per-attempt identifier preserved ONLY when retrying the exact same payload
  // after an ambiguous/transient failure. Never displayed in visitor copy.
  const attemptKeyRef = useRef<string | null>(null);
  const lastSignatureRef = useRef<string | null>(null);
  const inFlightRef = useRef(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const companyRef = useRef<HTMLInputElement | null>(null);
  const problemRef = useRef<HTMLTextAreaElement | null>(null);

  const selectedService = serviceSlug
    ? (services.find((s) => s.slug === serviceSlug) ?? null)
    : null;

  // Wait for the validation render to re-enable the field before focusing it.
  useEffect(() => {
    if (uiState !== "validation") return;

    if (errors.name) nameRef.current?.focus();
    else if (errors.email) emailRef.current?.focus();
    else if (errors.company) companyRef.current?.focus();
    else if (errors.problem) problemRef.current?.focus();
  }, [errors, uiState]);

  function resolveAttemptKey(signature: string): string {
    if (
      attemptKeyRef.current &&
      lastSignatureRef.current === signature &&
      (uiState === "failed" || uiState === "retry")
    ) {
      return attemptKeyRef.current;
    }
    const fresh = createOpaqueAttemptKey();
    attemptKeyRef.current = fresh;
    lastSignatureRef.current = signature;
    return fresh;
  }

  async function submitToServer(isRetry: boolean) {
    if (inFlightRef.current) return;
    inFlightRef.current = true;

    const currentSignature = buildPayloadSignature({
      name,
      email,
      company,
      problem,
      serviceSlug,
    });
    const idempotencyKey = resolveAttemptKey(currentSignature);

    setErrors({});
    setUiState(isRetry ? "retry" : "submitting");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          company,
          problem,
          serviceContext: selectedService?.slug ?? "general-inquiry",
          idempotencyKey,
        }),
      });

      const data = (await response.json()) as InquiryApiResponse;

      if (response.ok && data.ok) {
        // Issue a fresh key on any subsequent new submission
        attemptKeyRef.current = null;
        lastSignatureRef.current = null;
        setStatusMessage(data.message);
        setUiState("accepted");
        return;
      }

      if (!data.ok && data.status === "validation-error" && data.fieldErrors) {
        attemptKeyRef.current = null;
        lastSignatureRef.current = null;
        setErrors(data.fieldErrors);
        setStatusMessage(data.message);
        setUiState("validation");
        return;
      }

      if (!data.ok && data.status === "idempotency-conflict") {
        // Force a fresh opaque identifier for the next attempt
        attemptKeyRef.current = null;
        lastSignatureRef.current = null;
      }

      setStatusMessage(
        !data.ok
          ? data.message
          : "We could not process your message right now. Your details are preserved — please try again.",
      );
      setUiState("failed");
    } catch {
      // Network/ambiguous failure: keep attemptKeyRef + lastSignatureRef so an
      // unchanged retry reuses the same opaque identifier safely.
      setStatusMessage(
        "We could not reach the local server. Your details are preserved — please try again.",
      );
      setUiState("failed");
    } finally {
      inFlightRef.current = false;
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitToServer(false);
  }

  function handleRetry() {
    void submitToServer(true);
  }

  function handleResetPreview() {
    attemptKeyRef.current = null;
    lastSignatureRef.current = null;
    setErrors({});
    setStatusMessage("");
    setUiState("idle");
  }

  const isLocked = uiState === "submitting" || uiState === "retry";

  return (
    <div className="sd-two-col">
      <div className="sd-card" style={{ padding: 28 }}>
        <div
          className="sd-banner sd-banner-warning"
          role="note"
          data-testid="contact-local-preview-notice"
          style={{ marginBottom: 16 }}
        >
          <strong>LOCAL PREVIEW ONLY:</strong>{" "}
          {CONTACT_PDF_COPY.form.localPreviewNotice}
        </div>

        {selectedService && (
          <div
            style={{
              marginBottom: 14,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span className="sd-pill" data-testid="service-prefill-pill">
              Service context: {selectedService.title}
            </span>
            <button
              type="button"
              className="sd-card-link"
              style={{
                background: "none",
                border: "none",
                padding: 0,
                marginTop: 0,
                cursor: "pointer",
                minHeight: 44,
                fontSize: "0.8125rem",
              }}
              onClick={() => setServiceSlug(null)}
            >
              Switch to general inquiry
            </button>
          </div>
        )}

        {invalidRequestedSlug && (
          <div
            className="sd-banner sd-banner-warning"
            role="status"
            style={{ marginBottom: 14 }}
          >
            Requested service context was not recognized. Defaulted cleanly to
            General Inquiry.
          </div>
        )}

        {uiState === "validation" && (
          <div
            className="sd-banner sd-banner-error"
            role="alert"
            style={{ marginBottom: 14 }}
          >
            <strong>
              {statusMessage || "Please review the highlighted fields below."}
            </strong>
          </div>
        )}

        {uiState === "accepted" && (
          <div
            className="sd-banner sd-banner-success"
            role="status"
            aria-live="polite"
            data-testid="inquiry-accepted-banner"
            style={{ marginBottom: 16 }}
          >
            <p style={{ margin: "0 0 8px", fontWeight: 700 }}>
              LOCAL PREVIEW VALIDATED — NOT SAVED OR SENT
            </p>
            <p style={{ margin: "0 0 12px" }}>
              {statusMessage ||
                "Your message was validated locally. Because this site is running in local preview mode, nothing was saved or sent to a recipient."}
            </p>
            <button
              type="button"
              className="sd-btn sd-btn-secondary"
              onClick={handleResetPreview}
            >
              Start Another Preview
            </button>
          </div>
        )}

        {uiState === "failed" && (
          <div
            className="sd-banner sd-banner-error"
            role="alert"
            data-testid="inquiry-failed-banner"
            style={{ marginBottom: 16 }}
          >
            <p style={{ margin: "0 0 8px", fontWeight: 700 }}>
              Could not complete submission
            </p>
            <p style={{ margin: "0 0 12px" }}>{statusMessage}</p>
            <button
              type="button"
              className="sd-btn sd-btn-primary"
              onClick={handleRetry}
            >
              Try Again
            </button>
          </div>
        )}

        {uiState === "retry" && (
          <div
            className="sd-banner sd-banner-warning"
            role="status"
            aria-live="polite"
            style={{ marginBottom: 16 }}
          >
            Retrying your submission with preserved details…
          </div>
        )}

        <form
          className="sd-form"
          method="post"
          action="/api/inquiry"
          onSubmit={handleSubmit}
          noValidate
        >
          <input
            type="hidden"
            name="serviceContext"
            value={selectedService?.slug ?? "general-inquiry"}
          />

          <div className="sd-field">
            <label htmlFor="sd-name" className="sd-label">
              {CONTACT_PDF_COPY.form.nameLabel}
            </label>
            <input
              ref={nameRef}
              id="sd-name"
              name="name"
              type="text"
              className="sd-input"
              autoComplete="name"
              maxLength={120}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isLocked}
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "sd-name-error" : undefined}
            />
            {errors.name && (
              <p id="sd-name-error" className="sd-field-error">
                {errors.name}
              </p>
            )}
          </div>

          <div className="sd-field">
            <label htmlFor="sd-email" className="sd-label">
              {CONTACT_PDF_COPY.form.emailLabel}
            </label>
            <input
              ref={emailRef}
              id="sd-email"
              name="email"
              type="email"
              className="sd-input"
              autoComplete="email"
              maxLength={254}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLocked}
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "sd-email-error" : undefined}
            />
            {errors.email && (
              <p id="sd-email-error" className="sd-field-error">
                {errors.email}
              </p>
            )}
          </div>

          <div className="sd-field">
            <label htmlFor="sd-company" className="sd-label">
              {CONTACT_PDF_COPY.form.companyLabel}
            </label>
            <input
              ref={companyRef}
              id="sd-company"
              name="company"
              type="text"
              className="sd-input"
              autoComplete="organization"
              maxLength={120}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              disabled={isLocked}
              aria-invalid={errors.company ? "true" : undefined}
              aria-describedby={errors.company ? "sd-company-error" : undefined}
            />
            {errors.company && (
              <p id="sd-company-error" className="sd-field-error">
                {errors.company}
              </p>
            )}
          </div>

          <div className="sd-field">
            <label htmlFor="sd-problem" className="sd-label">
              {CONTACT_PDF_COPY.form.problemLabel}
            </label>
            <textarea
              ref={problemRef}
              id="sd-problem"
              name="problem"
              className="sd-textarea"
              maxLength={4000}
              required
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              disabled={isLocked}
              aria-invalid={errors.problem ? "true" : undefined}
              aria-describedby={errors.problem ? "sd-problem-error" : undefined}
            />
            {errors.problem && (
              <p id="sd-problem-error" className="sd-field-error">
                {errors.problem}
              </p>
            )}
          </div>

          <p className="sd-diagram-caption" style={{ margin: 0 }}>
            Review our illustrative <Link href="/privacy">Privacy Policy</Link>{" "}
            draft. Official email destination, persistence, and retention
            details remain pending owner authorization.
          </p>

          <div className="sd-actions-row">
            <button
              type="submit"
              className="sd-btn sd-btn-primary"
              disabled={isLocked}
              aria-busy={isLocked ? "true" : undefined}
            >
              {uiState === "submitting"
                ? "Validating…"
                : uiState === "retry"
                  ? "Retrying…"
                  : CONTACT_PDF_COPY.form.submitLabel}
            </button>
          </div>
        </form>
      </div>

      <aside className="sd-card" style={{ padding: 28 }}>
        <p className="sd-eyebrow" style={{ marginBottom: 8 }}>
          DIRECT CHANNEL
        </p>
        <h2 className="sd-h3">{CONTACT_PDF_COPY.linkedin.heading}</h2>
        <p className="sd-card-body">{CONTACT_PDF_COPY.linkedin.copy}</p>
        <div style={{ marginTop: 12 }}>
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sd-btn sd-btn-primary"
          >
            {CONTACT_PDF_COPY.linkedin.linkLabel}
          </a>
        </div>
        <p className="sd-card-body" style={{ marginTop: 16 }}>
          <strong>Location:</strong> {SITE_CONFIG.headquartersLine}
        </p>
        <p className="sd-diagram-caption" style={{ margin: 0 }}>
          Official SafeDev Technologies business email and live notification
          destination remain pending owner approval before live launch.
        </p>
      </aside>
    </div>
  );
}
