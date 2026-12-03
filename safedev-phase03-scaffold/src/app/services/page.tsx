import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES_PDF_COPY } from "@/content/interior-fixtures";
import {
  getContactHref,
  getInteriorContent,
  getPdfServices,
  getPublishedServiceBySlug,
  getServiceHref,
} from "@/content/repository";

export const metadata: Metadata = {
  title: {
    absolute: SERVICES_PDF_COPY.metadata.title,
  },
  description: SERVICES_PDF_COPY.metadata.description,
};

export default function ServicesPage() {
  const { services: copy } = getInteriorContent();
  const pdfServices = getPdfServices();

  return (
    <>
      <section className="sd-section" aria-labelledby="services-hero-title">
        <div className="sd-container">
          <nav aria-label="Breadcrumb">
            <ol className="sd-breadcrumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Services</li>
            </ol>
          </nav>
          <p className="sd-eyebrow">SERVICES · 01 — 06</p>
          <h1 id="services-hero-title" className="sd-h1">
            {copy.h1}
          </h1>
          <p className="sd-lead" style={{ marginBottom: 0 }}>
            {copy.intro}
          </p>
        </div>
      </section>

      <section className="sd-section" style={{ borderBottom: "none" }}>
        <div className="sd-container">
          <div className="sd-service-anchor-list">
            {pdfServices.map((service) => (
              <article
                key={service.anchor}
                id={service.anchor}
                className="sd-service-anchor-section"
              >
                <div>
                  <p className="sd-service-anchor-num">{service.number}</p>
                  <h2 className="sd-h2" style={{ marginBottom: 0 }}>
                    {service.name}
                  </h2>
                </div>
                <div>
                  <p className="sd-lead" style={{ marginBottom: 0 }}>
                    {service.summary}
                  </p>
                  <div className="sd-service-anchor-links">
                    {service.relatedDetailSlugs.map((slug) => {
                      const detail = getPublishedServiceBySlug(slug);
                      if (!detail) return null;
                      return (
                        <Link
                          key={slug}
                          href={getServiceHref(slug)}
                          className="sd-card-link"
                          style={{ marginTop: 0 }}
                        >
                          Technical notes: {detail.title} →
                        </Link>
                      );
                    })}
                    <Link
                      href={getContactHref(service.primaryContactSlug)}
                      className="sd-card-link"
                      style={{ marginTop: 0 }}
                    >
                      Start a Conversation →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Proof slot omitted cleanly (0px) until owner supplies cleared client examples */}

      <section
        className="sd-band-gold"
        aria-labelledby="services-closing-title"
      >
        <div className="sd-container sd-gold-cta-grid">
          <div>
            <h2 id="services-closing-title" className="sd-h2">
              {copy.closing.heading}
            </h2>
            <p className="sd-lead" style={{ marginBottom: 0 }}>
              {copy.closing.copy}
            </p>
          </div>
          <div>
            <Link
              href={getContactHref()}
              className="sd-btn sd-btn-dark-solid"
            >
              {copy.closing.ctaLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
