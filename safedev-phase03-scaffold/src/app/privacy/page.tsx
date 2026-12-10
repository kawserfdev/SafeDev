import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy (Review Draft) | SafeDev Technologies",
  },
  description:
    "Review-only Privacy Policy draft for SafeDev Technologies detailing current local-preview behavior, planned data handling, and pending owner and legal confirmations.",
  robots: {
    index: false,
    follow: false,
  },
};

const POLICY_SECTIONS = [
  { id: "introduction-scope", num: "01", label: "Introduction and Scope" },
  { id: "information-collected", num: "02", label: "Information We Collect" },
  { id: "contact-forms", num: "03", label: "Contact Form Submissions" },
  { id: "how-we-use", num: "04", label: "How We Use Information" },
  { id: "storage-protection", num: "05", label: "Storage and Protection" },
  { id: "service-providers", num: "06", label: "Service Providers & Third Parties" },
  { id: "email-communications", num: "07", label: "Email Communications" },
  { id: "cookies-technologies", num: "08", label: "Cookies & Similar Technologies" },
  { id: "retention-deletion", num: "09", label: "Data Retention and Deletion" },
  { id: "access-restrictions", num: "10", label: "Access Restrictions & Admin Handling" },
  { id: "privacy-requests", num: "11", label: "Individual Privacy Requests" },
  { id: "international-processing", num: "12", label: "International Processing" },
  { id: "policy-changes", num: "13", label: "Changes to This Policy" },
  { id: "privacy-contact", num: "14", label: "Contact for Privacy Questions" },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <section className="sd-section" aria-labelledby="privacy-page-title">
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

          <p className="sd-eyebrow">
            LEGAL &amp; DATA HANDLING · OD-05 REVIEW DRAFT
          </p>
          <h1 id="privacy-page-title" className="sd-h1">
            Privacy Policy
          </h1>

          <ul className={styles.statusMeta} aria-label="Document review status">
            <li className={`${styles.statusChip} ${styles.statusChipAccent}`}>
              Status: Review-Only Draft
            </li>
            <li className={styles.statusChip}>Legal Review: Pending</li>
            <li className={styles.statusChip}>
              Effective Date: Pending Owner &amp; Legal Approval
            </li>
            <li className={styles.statusChip}>
              Current Mode: Local Preview (Not Live)
            </li>
          </ul>

          <div
            className="sd-banner sd-banner-warning"
            role="status"
            data-testid="privacy-review-banner"
            style={{ maxWidth: "72ch" }}
          >
            <strong>[REVIEW-ONLY DRAFT — NOT LEGALLY APPROVED]</strong> This
            page is an evidence-based draft prepared for SafeDev Technologies
            owner review and independent legal review prior to public launch. It
            separates verified current local-preview behavior from planned
            future systems. Items marked{" "}
            <span className={styles.placeholderTag}>
              OWNER CONFIRMATION REQUIRED
            </span>{" "}
            or{" "}
            <span className={styles.placeholderTag}>LEGAL REVIEW REQUIRED</span>{" "}
            must be finalized before live inquiry collection or public
            publication.
          </div>
        </div>
      </section>

      <section className="sd-section" style={{ borderBottom: "none" }}>
        <div className="sd-container">
          <div className={styles.layoutGrid}>
            <nav
              className={styles.tocNav}
              aria-label="Privacy Policy sections"
            >
              <p className={styles.tocTitle}>On This Page</p>
              <ol className={styles.tocList}>
                {POLICY_SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className={styles.tocLink}>
                      {section.num}. {section.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <article className={styles.article}>
              {/* 01. Introduction and scope */}
              <section
                id="introduction-scope"
                className={styles.policySection}
                aria-labelledby="heading-introduction-scope"
              >
                <p className={styles.sectionNumber}>Section 01</p>
                <h2
                  id="heading-introduction-scope"
                  className={styles.sectionHeading}
                >
                  Introduction and Scope
                </h2>
                <p className={styles.bodyText}>
                  This Privacy Policy draft describes how{" "}
                  <strong>{SITE_CONFIG.brandName}</strong> (operating from{" "}
                  {SITE_CONFIG.headquartersLine}) handles information in
                  connection with this website.
                </p>
                <div className={styles.statusCallout}>
                  <strong>Current State (Verified):</strong> This website is
                  currently operating solely in{" "}
                  <strong>local preview mode</strong> and is not publicly
                  launched or indexed (<code>noindex, nofollow</code> is
                  active). No live database, email delivery provider, analytics
                  service, or public user account system is active.
                </div>
                <p className={styles.bodyText}>
                  Once approved and launched, this policy is intended to apply
                  to visitors browsing the public marketing website and
                  submitting project inquiries through the{" "}
                  <Link href="/contact">Contact</Link> page. Separate written
                  client agreements or NDAs will govern confidential client
                  engagement materials outside this public website.
                </p>
                <p className={styles.bodyText}>
                  The owner has approved <code>safedev.technology</code> as the
                  planned canonical domain for future launch (the current local
                  preview configuration still displays{" "}
                  <code>{SITE_CONFIG.plannedWebsite}</code> pending Phase 13
                  reconciliation).{" "}
                  <span className={styles.placeholderTag}>
                    OWNER CONFIRMATION REQUIRED
                  </span>{" "}
                  Formal legal entity name, business registration details and
                  jurisdiction, and physical mailing address remain unconfirmed
                  before publication.
                </p>
              </section>

              {/* 02. Information we collect */}
              <section
                id="information-collected"
                className={styles.policySection}
                aria-labelledby="heading-information-collected"
              >
                <p className={styles.sectionNumber}>Section 02</p>
                <h2
                  id="heading-information-collected"
                  className={styles.sectionHeading}
                >
                  Information We Collect
                </h2>
                <h3 className={styles.subHeading}>
                  Current Local Preview Behavior
                </h3>
                <p className={styles.bodyText}>
                  Based on actual source inspection and live local HTTP
                  evidence, the application does not currently set cookies, does
                  not run analytics or advertising scripts, and does not write
                  personal information to a persistent application database or
                  external service.
                </p>
                <h3 className={styles.subHeading}>
                  Information Provided Voluntarily on the Contact Form
                </h3>
                <p className={styles.bodyText}>
                  The <Link href="/contact">Contact</Link> form defines the
                  following bounded input fields:
                </p>
                <ul className={styles.bulletList}>
                  <li>
                    <strong>Name</strong> (required, 2–120 characters)
                  </li>
                  <li>
                    <strong>Email address</strong> (required, up to 254
                    characters)
                  </li>
                  <li>
                    <strong>Company / Organization</strong> (optional, up to 120
                    characters)
                  </li>
                  <li>
                    <strong>Project / Inquiry Message</strong> (<code>problem</code>,
                    required, 15–4,000 characters — free-text field that can
                    contain user-submitted personal information)
                  </li>
                  <li>
                    <strong>Selected Service Context</strong> (optional
                    published service identifier, such as{" "}
                    <code>ai-workflow-automation</code>, or general inquiry)
                  </li>
                </ul>
                <p className={styles.bodyText}>
                  File uploads and attachments are{" "}
                  <strong>explicitly rejected</strong> by the contact inquiry
                  endpoint. Because the message field is free text, please do
                  not submit unnecessary sensitive personal information,
                  passwords, government identification numbers, or confidential
                  NDA documents through the public contact form.
                </p>
                <h3 className={styles.subHeading}>
                  Planned Technical &amp; Anti-Abuse Data (Proposed — Not Yet
                  Operational)
                </h3>
                <p className={styles.bodyText}>
                  In a future authorized production deployment, the inquiry API
                  is designed to process an opaque client-generated{" "}
                  <code>idempotencyKey</code> and a server-computed SHA-256{" "}
                  <code>payload_hash</code> to prevent duplicate submissions,
                  along with a planned salted IP hash (<code>ip_hash</code>, not
                  raw IP addresses stored in the inquiry table) for rate
                  limiting and abuse prevention. Hosting-level request logs (for
                  example, on Vercel or another selected host) and their log
                  retention are not yet verified production behavior.
                </p>
              </section>

              {/* 03. Information submitted through contact forms */}
              <section
                id="contact-forms"
                className={styles.policySection}
                aria-labelledby="heading-contact-forms"
              >
                <p className={styles.sectionNumber}>Section 03</p>
                <h2
                  id="heading-contact-forms"
                  className={styles.sectionHeading}
                >
                  Information Submitted Through Contact Forms
                </h2>
                <div className={styles.tableWrap}>
                  <table className={styles.dataTable}>
                    <thead>
                      <tr>
                        <th scope="col">Stage</th>
                        <th scope="col">Current Local Preview (Verified)</th>
                        <th scope="col">Planned Future Live Mode (Inactive)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Validation</strong>
                        </td>
                        <td>
                          Validated locally on <code>POST /api/inquiry</code>{" "}
                          (same-origin check, 16 KB size limit, file upload
                          rejection, field validation).
                        </td>
                        <td>
                          Same server-side validation plus planned rate limiting
                          and bot mitigation (pending owner approval).
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Storage</strong>
                        </td>
                        <td>
                          <strong>None.</strong> Non-durable local preview
                          adapter discards the payload immediately after
                          validation; zero database or disk writes occur.
                        </td>
                        <td>
                          Proposed private storage in a dedicated PostgreSQL
                          table (<code>project_inquiries</code>) hosted on
                          Supabase with Row Level Security enabled and zero
                          public read access.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Email Notification</strong>
                        </td>
                        <td>
                          <strong>None.</strong> Non-sending preview adapter
                          makes zero outbound email or network calls.
                        </td>
                        <td>
                          Proposed notification to an owner-verified SafeDev
                          inbox via an authorized transactional email provider
                          (such as Resend, subject to owner confirmation and
                          domain verification).
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 04. How we use information */}
              <section
                id="how-we-use"
                className={styles.policySection}
                aria-labelledby="heading-how-we-use"
              >
                <p className={styles.sectionNumber}>Section 04</p>
                <h2 id="heading-how-we-use" className={styles.sectionHeading}>
                  How We Use Information
                </h2>
                <p className={styles.bodyText}>
                  In local preview mode, submitted contact details are used only
                  to verify form validation behavior and are not retained.
                </p>
                <p className={styles.bodyText}>
                  Once live inquiry intake is authorized, SafeDev Technologies
                  plans to use submitted contact information strictly for:
                </p>
                <ul className={styles.bulletList}>
                  <li>
                    Reviewing and responding to your project inquiry or
                    technical question.
                  </li>
                  <li>
                    Tracking inquiry triage status internally (such as new, in
                    review, responded, qualified, resolved, or archived).
                  </li>
                  <li>
                    Preventing duplicate submissions, spam, and automated abuse
                    of the contact endpoint.
                  </li>
                  <li>
                    Fulfilling privacy access or deletion requests and meeting
                    applicable legal obligations once confirmed by counsel.
                  </li>
                </ul>
                <p className={styles.bodyText}>
                  SafeDev Technologies does <strong>not</strong> sell personal
                  information and does not currently run behavioral advertising
                  or cross-site tracking.{" "}
                  <span className={styles.placeholderTag}>
                    LEGAL REVIEW REQUIRED
                  </span>{" "}
                  Jurisdiction-specific lawful bases for processing (for
                  example, legitimate interests, pre-contractual steps, or
                  consent where required by applicable law) must be confirmed by
                  legal counsel before public launch.
                </p>
              </section>

              {/* 05. How information is stored and protected */}
              <section
                id="storage-protection"
                className={styles.policySection}
                aria-labelledby="heading-storage-protection"
              >
                <p className={styles.sectionNumber}>Section 05</p>
                <h2
                  id="heading-storage-protection"
                  className={styles.sectionHeading}
                >
                  How Information Is Stored and Protected
                </h2>
                <h3 className={styles.subHeading}>
                  Verified Current Application Controls
                </h3>
                <ul className={styles.bulletList}>
                  <li>
                    Same-origin verification, strict content-type enforcement,
                    16 KB request body ceiling, and file-upload rejection on{" "}
                    <code>POST /api/inquiry</code>.
                  </li>
                  <li>
                    <code>Cache-Control: no-store</code> on inquiry API
                    responses and zero inquiry personal data placed in redirect
                    URLs.
                  </li>
                  <li>
                    <code>X-Powered-By</code> header disabled in Next.js
                    configuration; zero client-side secrets or environment
                    credentials stored in the repository.
                  </li>
                </ul>
                <h3 className={styles.subHeading}>
                  Planned Security Controls (Not Yet Implemented or Verified in
                  Production)
                </h3>
                <ul className={styles.bulletList}>
                  <li>
                    HTTP security headers (CSP, HSTS,{" "}
                    <code>X-Content-Type-Options</code>,{" "}
                    <code>X-Frame-Options</code>, <code>Referrer-Policy</code>,{" "}
                    <code>Permissions-Policy</code>) prior to public launch.
                  </li>
                  <li>
                    Rate limiting and bot mitigation on{" "}
                    <code>POST /api/inquiry</code> and future admin login
                    endpoints.
                  </li>
                  <li>
                    Database Row Level Security (RLS), server-only secret keys,
                    and append-only administrative audit logs when the backend
                    is built in a future authorized phase.
                  </li>
                </ul>
                <p className={styles.bodyText}>
                  No security certifications (such as SOC 2 or ISO 27001) are
                  claimed. Incident-response procedures, monitoring, and
                  database backup/recovery objectives remain pending owner
                  confirmation under <code>OD-07</code>.
                </p>
              </section>

              {/* 06. Service providers and third-party processing */}
              <section
                id="service-providers"
                className={styles.policySection}
                aria-labelledby="heading-service-providers"
              >
                <p className={styles.sectionNumber}>Section 06</p>
                <h2
                  id="heading-service-providers"
                  className={styles.sectionHeading}
                >
                  Service Providers and Third-Party Processing
                </h2>
                <div className={styles.statusCallout}>
                  <strong>Current State (Verified):</strong> Zero third-party
                  data processors are actively integrated with this local
                  preview application. Clicking the external LinkedIn link in
                  the site footer or Contact page navigates to LinkedIn, which
                  is governed by LinkedIn&apos;s own privacy policy.
                </div>
                <p className={styles.bodyText}>
                  The following third-party providers are{" "}
                  <strong>planned or selected for future phases only</strong>{" "}
                  and are not operational today:
                </p>
                <ul className={styles.bulletList}>
                  <li>
                    <strong>
                      Supabase (Selected for Future Production — Not Connected):
                    </strong>{" "}
                    The owner has selected Supabase project{" "}
                    <code>gxofiooshytssdgvrwxw</code> for planned Production
                    (with a separate Development/Staging project required) for
                    future PostgreSQL storage, internal admin authentication,
                    and editorial media storage. Supabase is not yet connected
                    to this application.
                  </li>
                  <li>
                    <strong>
                      Resend (Selected for Future Email — Not Integrated):
                    </strong>{" "}
                    The owner has selected Resend as the planned transactional
                    email provider for future internal inquiry notifications.
                    Resend is not yet integrated into this application, no
                    sending domain is verified, and no email data is currently
                    processed by Resend.
                  </li>
                  <li>
                    <strong>
                      Hosting, DNS &amp; Rate Limiting (Planned — Not Yet
                      Operational):
                    </strong>{" "}
                    Cloudflare has been selected for rate-limiting planning.
                    Production hosting (such as Vercel) and hosting-level log
                    retention are not yet configured or verified in production.
                  </li>
                </ul>
              </section>

              {/* 07. Email communications */}
              <section
                id="email-communications"
                className={styles.policySection}
                aria-labelledby="heading-email-communications"
              >
                <p className={styles.sectionNumber}>Section 07</p>
                <h2
                  id="heading-email-communications"
                  className={styles.sectionHeading}
                >
                  Email Communications
                </h2>
                <p className={styles.bodyText}>
                  <strong>Current State (Verified):</strong> No email
                  notification is currently sent by this website. No
                  transactional email API, SMTP server, newsletter signup, or
                  marketing mailing list is active.
                </p>
                <p className={styles.bodyText}>
                  <strong>Planned Future Behavior (Proposed — Inactive):</strong>{" "}
                  Once live contact intake is authorized and Resend integration
                  plus sending-domain verification are completed, submitting a
                  contact inquiry is planned to trigger an internal notification
                  email to the owner-approved contact inbox so the team can
                  respond directly to your inquiry. SafeDev Technologies does
                  not plan to add contact form submitters to promotional
                  newsletters without separate, explicit consent.
                </p>
              </section>

              {/* 08. Cookies and similar technologies */}
              <section
                id="cookies-technologies"
                className={styles.policySection}
                aria-labelledby="heading-cookies-technologies"
              >
                <p className={styles.sectionNumber}>Section 08</p>
                <h2
                  id="heading-cookies-technologies"
                  className={styles.sectionHeading}
                >
                  Cookies and Similar Technologies
                </h2>
                <p className={styles.bodyText}>
                  <strong>
                    Current State (Verified via Source Inspection &amp; Live
                    Local HTTP Evidence):
                  </strong>{" "}
                  Source inspection of the application codebase and live local
                  HTTP checks confirm zero <code>Set-Cookie</code> headers, zero
                  application usage of <code>document.cookie</code>,{" "}
                  <code>localStorage</code>, or <code>sessionStorage</code>, and
                  zero active analytics or advertising scripts.
                </p>
                <p className={styles.bodyText}>
                  <strong>Planned Future Behavior (Proposed — Inactive):</strong>
                </p>
                <ul className={styles.bulletList}>
                  <li>
                    <strong>Public Marketing Pages:</strong> Planned to remain
                    free of analytics or marketing cookies unless the owner
                    later authorizes a privacy-respecting analytics tool and
                    updates this policy (and any required consent mechanism)
                    following legal review.
                  </li>
                  <li>
                    <strong>Future Internal Admin Panel:</strong> When the
                    private <code>/admin/*</code> workspace is implemented in a
                    future phase, strictly necessary authentication session
                    cookies (<code>SameSite=Lax</code>, <code>HttpOnly</code>)
                    are proposed exclusively for authorized SafeDev staff
                    sign-in.
                  </li>
                </ul>
              </section>

              {/* 09. Data retention and deletion */}
              <section
                id="retention-deletion"
                className={styles.policySection}
                aria-labelledby="heading-retention-deletion"
              >
                <p className={styles.sectionNumber}>Section 09</p>
                <h2
                  id="heading-retention-deletion"
                  className={styles.sectionHeading}
                >
                  Data Retention and Deletion
                </h2>
                <p className={styles.bodyText}>
                  <strong>Current State (Verified):</strong> SafeDev does not
                  currently retain contact inquiries in a persistent application
                  database. Temporary processing and infrastructure-level
                  logging may still occur. A formal retention and deletion
                  schedule has not yet been approved.
                </p>
                <div className={styles.statusCallout}>
                  <strong>
                    Retention Schedule Pending{" "}
                    <span className={styles.placeholderTag}>
                      OWNER CONFIRMATION REQUIRED
                    </span>{" "}
                    <span className={styles.placeholderTag}>
                      LEGAL REVIEW REQUIRED
                    </span>
                    :
                  </strong>{" "}
                  SafeDev Technologies has not yet established a final retention
                  duration for future live contact inquiries, archived inquiry
                  records, or administrative audit logs. No retention period is
                  invented or claimed in this draft. Before live inquiry
                  collection begins, the owner and legal counsel must approve a
                  specific retention and deletion schedule, which will be
                  published here and enforced through planned retention tracking
                  and deletion controls.
                </div>
              </section>

              {/* 10. Access restrictions and administrative handling */}
              <section
                id="access-restrictions"
                className={styles.policySection}
                aria-labelledby="heading-access-restrictions"
              >
                <p className={styles.sectionNumber}>Section 10</p>
                <h2
                  id="heading-access-restrictions"
                  className={styles.sectionHeading}
                >
                  Access Restrictions and Administrative Handling
                </h2>
                <p className={styles.bodyText}>
                  <strong>Current State (Verified):</strong> No public user
                  account system, admin panel, admin authentication, or stored
                  inquiry queue currently exists in the application.
                </p>
                <p className={styles.bodyText}>
                  <strong>Planned Future Controls (Proposed — Inactive):</strong>{" "}
                  The proposed Phase 09 backend and admin architecture specifies
                  strict least-privilege access for future contact inquiries:
                </p>
                <ul className={styles.bulletList}>
                  <li>
                    Zero anonymous or public read access to stored inquiries.
                  </li>
                  <li>
                    Invite-only staff authentication (public signups disabled)
                    with role-based access enforced in both PostgreSQL Row Level
                    Security and server-side checks.
                  </li>
                  <li>
                    Inquiry PII access restricted to authorized{" "}
                    <code>super_admin</code> and <code>admin</code> roles;
                    restricting <code>viewer</code> roles from inquiry PII is
                    owner-approved for future implementation.
                  </li>
                  <li>
                    Immutable, PII-redacted audit logs for administrative
                    changes and deletion actions.
                  </li>
                </ul>
              </section>

              {/* 11. Individual privacy requests */}
              <section
                id="privacy-requests"
                className={styles.policySection}
                aria-labelledby="heading-privacy-requests"
              >
                <p className={styles.sectionNumber}>Section 11</p>
                <h2
                  id="heading-privacy-requests"
                  className={styles.sectionHeading}
                >
                  Individual Privacy Requests
                </h2>
                <p className={styles.bodyText}>
                  Because no personal information is currently stored by this
                  local preview website, there are no stored website inquiry
                  records to access, correct, or delete today.
                </p>
                <p className={styles.bodyText}>
                  Once live inquiry collection is authorized, individuals who
                  submit inquiries will be able to request access to, correction
                  of, or deletion of their submitted contact inquiry data by
                  contacting the designated SafeDev Technologies privacy contact
                  listed in Section 14.
                </p>
                <p className={styles.bodyText}>
                  <span className={styles.placeholderTag}>
                    OWNER CONFIRMATION REQUIRED
                  </span>{" "}
                  <span className={styles.placeholderTag}>
                    LEGAL REVIEW REQUIRED
                  </span>{" "}
                  Identity-verification steps, target response timeframes, and
                  jurisdiction-specific statutory rights notices (such as GDPR,
                  UK GDPR, CCPA/CPRA, or Bangladesh legal requirements, if
                  applicable) must be confirmed by legal counsel before public
                  launch. This draft does not claim statutory compliance with
                  any jurisdiction.
                </p>
              </section>

              {/* 12. International processing */}
              <section
                id="international-processing"
                className={styles.policySection}
                aria-labelledby="heading-international-processing"
              >
                <p className={styles.sectionNumber}>Section 12</p>
                <h2
                  id="heading-international-processing"
                  className={styles.sectionHeading}
                >
                  International Processing
                </h2>
                <p className={styles.bodyText}>
                  {SITE_CONFIG.brandName} operates from{" "}
                  {SITE_CONFIG.headquartersLine}. In local preview mode, no data
                  is transmitted internationally by this application.
                </p>
                <p className={styles.bodyText}>
                  Once live hosting, database infrastructure (proposed:
                  Supabase), and transactional email delivery (proposed: Resend)
                  are configured, submitted inquiry data may be processed in
                  regions outside a visitor&apos;s country of residence,
                  including the infrastructure regions selected by the owner and
                  Bangladesh where SafeDev Technologies operates.{" "}
                  <span className={styles.placeholderTag}>
                    OWNER CONFIRMATION REQUIRED
                  </span>{" "}
                  <span className={styles.placeholderTag}>
                    LEGAL REVIEW REQUIRED
                  </span>{" "}
                  Final hosting/database regions and any required cross-border
                  transfer safeguards or Data Processing Agreements (DPAs) must
                  be confirmed prior to public launch.
                </p>
              </section>

              {/* 13. Changes to this policy */}
              <section
                id="policy-changes"
                className={styles.policySection}
                aria-labelledby="heading-policy-changes"
              >
                <p className={styles.sectionNumber}>Section 13</p>
                <h2
                  id="heading-policy-changes"
                  className={styles.sectionHeading}
                >
                  Changes to This Policy
                </h2>
                <p className={styles.bodyText}>
                  This document is a pre-launch review draft and does not yet
                  have an active effective date. When SafeDev Technologies
                  publishes an approved Privacy Policy or makes material updates
                  after launch (such as enabling new service providers,
                  analytics, or revised retention schedules), the updated policy
                  will be posted on this page with an updated effective date and
                  version history.
                </p>
                <div className={styles.definitionGrid}>
                  <div className={styles.definitionRow}>
                    <p className={styles.definitionTerm}>Document Version</p>
                    <p className={styles.definitionDesc}>
                      Phase 09B Review Draft (OD-05) — Not Legally Approved
                    </p>
                  </div>
                  <div className={styles.definitionRow}>
                    <p className={styles.definitionTerm}>Effective Date</p>
                    <p className={styles.definitionDesc}>
                      <span className={styles.placeholderTag}>
                        OWNER CONFIRMATION REQUIRED
                      </span>{" "}
                      To be set only after owner sign-off and independent legal
                      review.
                    </p>
                  </div>
                </div>
              </section>

              {/* 14. Contact information for privacy-related questions */}
              <section
                id="privacy-contact"
                className={styles.policySection}
                aria-labelledby="heading-privacy-contact"
              >
                <p className={styles.sectionNumber}>Section 14</p>
                <h2
                  id="heading-privacy-contact"
                  className={styles.sectionHeading}
                >
                  Contact Information for Privacy-Related Questions
                </h2>
                <p className={styles.bodyText}>
                  Official privacy contact details remain pending owner
                  confirmation prior to public launch:
                </p>
                <div className={styles.definitionGrid}>
                  <div className={styles.definitionRow}>
                    <p className={styles.definitionTerm}>Brand / Operator</p>
                    <p className={styles.definitionDesc}>
                      {SITE_CONFIG.brandName} ({SITE_CONFIG.headquartersLine})
                    </p>
                  </div>
                  <div className={styles.definitionRow}>
                    <p className={styles.definitionTerm}>
                      Registered Legal Entity &amp; Physical Address
                    </p>
                    <p className={styles.definitionDesc}>
                      <span className={styles.placeholderTag}>
                        OWNER CONFIRMATION REQUIRED
                      </span>{" "}
                      Formal legal entity name and official correspondence
                      address not yet confirmed.
                    </p>
                  </div>
                  <div className={styles.definitionRow}>
                    <p className={styles.definitionTerm}>
                      Official Privacy-Request Contact Email
                    </p>
                    <p className={styles.definitionDesc}>
                      <span className={styles.placeholderTag}>
                        OWNER CONFIRMATION REQUIRED
                      </span>{" "}
                      A dedicated privacy-request email address has not yet been
                      confirmed by the owner (the planned general contact
                      recipient inbox is not automatically approved for privacy
                      requests).
                    </p>
                  </div>
                  <div className={styles.definitionRow}>
                    <p className={styles.definitionTerm}>
                      Current Public Channel
                    </p>
                    <p className={styles.definitionDesc}>
                      <a
                        href={SITE_CONFIG.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        SafeDev Technologies on LinkedIn
                      </a>{" "}
                      or the{" "}
                      <Link href="/contact">Contact page (local preview)</Link>.
                    </p>
                  </div>
                </div>

                <div className="sd-actions-row" style={{ marginTop: 28 }}>
                  <Link href="/contact" className="sd-btn sd-btn-primary">
                    Start a Conversation
                  </Link>
                  <Link href="/" className="sd-btn sd-btn-secondary">
                    Back to Home
                  </Link>
                </div>
              </section>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
