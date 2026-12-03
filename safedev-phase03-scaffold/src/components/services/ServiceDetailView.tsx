import Link from "next/link";
import type { ServiceRecord } from "@/content/types";
import {
  getContactHref,
  getPdfServiceAnchorHref,
  getPdfServicesForDetailSlug,
} from "@/content/repository";

interface ServiceDetailViewProps {
  service: ServiceRecord;
  isIsolatedPreview?: boolean;
}

export function ServiceDetailView({
  service,
  isIsolatedPreview = false,
}: ServiceDetailViewProps) {
  const hasMedia = service.optionalMedia !== null;
  const alignedPdfServices = getPdfServicesForDetailSlug(service.slug);

  return (
    <article>
      <section className="sd-section">
        <div className="sd-container">
          <nav aria-label="Breadcrumb">
            <ol className="sd-breadcrumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{service.title}</li>
            </ol>
          </nav>

          {isIsolatedPreview && (
            <p className="sd-pill" style={{ marginBottom: 16 }}>
              ISOLATED STRESS-TEST FIXTURE · NOT IN PUBLIC NAVIGATION
            </p>
          )}

          <p className="sd-eyebrow">TECHNICAL SERVICE NOTES</p>
          <h1 className="sd-h1">{service.title}</h1>
          <p className="sd-lead">{service.summary}</p>

          <div className="sd-actions-row">
            <Link
              href={getContactHref(service.slug)}
              className="sd-btn sd-btn-primary"
            >
              Start a Conversation
            </Link>
            <Link href="/services" className="sd-btn sd-btn-secondary">
              Back to Services
            </Link>
          </div>
        </div>
      </section>

      {alignedPdfServices.length > 0 && (
        <section className="sd-section">
          <div className="sd-container">
            <p className="sd-eyebrow">SERVICE OVERVIEW</p>
            {alignedPdfServices.map((pdfService) => (
              <div key={pdfService.anchor} className="sd-pdf-summary-box">
                <p className="sd-service-anchor-num">{pdfService.number}</p>
                <h2 className="sd-h2">{pdfService.name}</h2>
                <p className="sd-lead" style={{ marginBottom: 12 }}>
                  {pdfService.summary}
                </p>
                <Link
                  href={getPdfServiceAnchorHref(pdfService.anchor)}
                  className="sd-card-link"
                  style={{ marginTop: 0 }}
                >
                  View in Services overview →
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="sd-section">
        <div className="sd-container">
          <div className={hasMedia ? "sd-two-col" : undefined}>
            <div className="sd-prose">
              <h2 className="sd-h2">Architecture &amp; Delivery Notes</h2>
              <p>
                <strong>Best fit:</strong> {service.audience}
              </p>
              {service.overviewParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}

              <h3 className="sd-h3" style={{ marginTop: 28 }}>
                Core Deliverables
              </h3>
              <ul>
                {service.deliverables.map((item) => (
                  <li key={item} style={{ marginBottom: 8 }}>
                    {item}
                  </li>
                ))}
              </ul>

              <h3 className="sd-h3" style={{ marginTop: 28 }}>
                Delivery Sequence
              </h3>
              <ol>
                {service.deliverySteps.map((step) => (
                  <li key={step} style={{ marginBottom: 8 }}>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {service.optionalMedia && (
              <figure
                className="sd-diagram-frame"
                data-testid="optional-service-media"
              >
                <p className="sd-eyebrow" style={{ marginBottom: 8 }}>
                  {service.optionalMedia.label}
                </p>
                <div
                  className="sd-diagram-nodes"
                  role="img"
                  aria-label={service.optionalMedia.alt}
                >
                  {service.optionalMedia.nodes.map((node) => (
                    <div key={node} className="sd-diagram-node">
                      {node}
                    </div>
                  ))}
                </div>
                <figcaption className="sd-diagram-caption">
                  {service.optionalMedia.caption}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      {/* Related Case Studies slot is omitted cleanly (0px) until owner supplies cleared cases */}

      {service.faqs.length > 0 && (
        <section className="sd-section">
          <div className="sd-container">
            <p className="sd-eyebrow">COMMON QUESTIONS</p>
            <h2 className="sd-h2">Frequently Asked Questions</h2>
            <div className="sd-faq-list">
              {service.faqs.map((faq) => (
                <details key={faq.question} className="sd-faq-item">
                  <summary>{faq.question}</summary>
                  <p className="sd-faq-answer">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sd-band-gold">
        <div className="sd-container sd-gold-cta-grid">
          <div>
            <h2 className="sd-h2">Discuss {service.title}</h2>
            <p className="sd-lead" style={{ marginBottom: 0 }}>
              Tell us where technology is holding your business back. Your
              service context will be carried over to the Contact page.
            </p>
          </div>
          <div>
            <Link
              href={getContactHref(service.slug)}
              className="sd-btn sd-btn-dark-solid"
            >
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
