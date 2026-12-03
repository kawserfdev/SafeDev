import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy (Review Draft) | SafeDev Technologies",
  },
  description:
    "Illustrative review-only privacy and inquiry handling draft for SafeDev Technologies.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="sd-section">
        <div className="sd-container">
          <nav aria-label="Breadcrumb">
            <ol className="sd-breadcrumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Privacy Policy</li>
            </ol>
          </nav>
          <p className="sd-eyebrow">LEGAL &amp; DATA HANDLING · REVIEW-ONLY DRAFT</p>
          <h1 className="sd-h1">Privacy Policy</h1>
          <div className="sd-banner sd-banner-warning" role="status" style={{ maxWidth: "65ch" }}>
            <strong>[REVIEW-ONLY PLACEHOLDER]</strong> Final legal privacy policy text, retention
            periods, and official privacy contact details require SafeDev Technologies owner
            approval before public launch or live inquiry collection.
          </div>
        </div>
      </section>

      <section className="sd-section" style={{ borderBottom: "none" }}>
        <div className="sd-container sd-prose">
          <h2 className="sd-h2">Current Local Preview Status</h2>
          <p>
            This application is currently running in local preview mode. Requests submitted through
            the <Link href="/contact">Contact</Link> form are validated on the local server to verify
            the intake contract, and are neither stored durably in a database nor transmitted to an
            external email or notification recipient.
          </p>
          <h2 className="sd-h2">Planned Live Inquiry Handling (Pending Owner Authorization)</h2>
          <p>
            Live persistence and notification remain inactive until SafeDev Technologies approves
            the dedicated Supabase account connection, official contact address, notification
            destination, final privacy wording, and retention schedule.
          </p>
          <div className="sd-actions-row" style={{ marginTop: 28 }}>
            <Link href="/contact" className="sd-btn sd-btn-primary">
              Start a Conversation
            </Link>
            <Link href="/" className="sd-btn sd-btn-secondary">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
