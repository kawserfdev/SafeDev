import type { Metadata } from "next";
import Link from "next/link";
import {
  getContactHref,
  getHomepageContent,
  getPdfServiceAnchorHref,
} from "@/content/repository";
import { HOME_PDF_COPY } from "@/content/home-fixtures";
import "@/styles/home.css";

export const metadata: Metadata = {
  title: {
    absolute: HOME_PDF_COPY.metadata.title,
  },
  description: HOME_PDF_COPY.metadata.description,
};

export default function HomePage() {
  const { copy, services, commitments } = getHomepageContent();

  return (
    <>
      {/* 1. HERO (PDF page 5 · SafeDev-Website.html charcoal + right-weighted artwork) */}
      <section className="sd-home-hero" aria-labelledby="home-hero-title">
        <div className="sd-container sd-home-hero-grid">
          <div>
            <h1 id="home-hero-title" className="sd-home-hero-h1">
              {copy.hero.headlineFirst}{" "}
              <em className="sd-home-hero-accent">{copy.hero.headlineAccent}</em>
            </h1>
            <p className="sd-home-hero-lead">{copy.hero.lead}</p>
            <div className="sd-home-hero-actions">
              <Link
                href={getContactHref()}
                className="sd-btn sd-btn-primary sd-home-hero-cta"
              >
                {copy.hero.primaryCta}
              </Link>
              <a
                href={copy.hero.secondaryHref}
                className="sd-home-secondary-link"
              >
                {copy.hero.secondaryLink}
              </a>
            </div>
          </div>

          <figure
            className="sd-home-artwork"
            data-testid="hero-engineering-artwork"
          >
            <img
              src="/images/safedev-hero-artwork.svg"
              alt="Geometric engineering blueprint composition in charcoal, golden yellow, and white"
              width={640}
              height={520}
              decoding="async"
              fetchPriority="high"
              className="sd-home-artwork-img"
            />
          </figure>
        </div>
      </section>

      {/* 2. POSITIONING BAND (PDF page 5 · Light white reading band) */}
      <section
        className="sd-home-band-light"
        aria-labelledby="home-positioning-title"
      >
        <div className="sd-container sd-home-split-layout">
          <h2 id="home-positioning-title" className="sd-home-h2-dark">
            {copy.positioning.heading}
          </h2>
          <div className="sd-home-copy-dark">
            {copy.positioning.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHAT WE BUILD (PDF pages 5, 7–8 · Dark native <details> accordion) */}
      <section
        id="what-we-build"
        className="sd-home-band-dark"
        aria-labelledby="home-services-title"
      >
        <div className="sd-container">
          <div className="sd-home-section-head">
            <h2 id="home-services-title" className="sd-home-h2-light">
              {copy.whatWeBuild.heading}
            </h2>
            <p className="sd-home-section-kicker">01 — 06</p>
          </div>

          <div className="sd-service-accordion">
            {services.map((service, index) => (
              <details
                key={service.anchor}
                name="service"
                className="sd-service-item"
                open={index === 0}
              >
                <summary className="sd-service-summary">
                  <span className="sd-service-num">{service.number}</span>
                  <span className="sd-service-name">{service.name}</span>
                  <span
                    className="sd-service-disclosure"
                    aria-hidden="true"
                  />
                </summary>
                <div className="sd-service-panel">
                  <p className="sd-service-desc">{service.summary}</p>
                  <Link
                    href={getPdfServiceAnchorHref(service.anchor)}
                    className="sd-service-link"
                  >
                    Read {service.name} on Services →
                  </Link>
                </div>
              </details>
            ))}
          </div>

          <p className="sd-service-subnote">{copy.whatWeBuild.subNote}</p>
        </div>
      </section>

      {/* 4. HOW WE WORK, IN FOUR COMMITMENTS (PDF page 6 · Light ruled process band) */}
      <section
        id="how-we-work"
        className="sd-home-band-light"
        aria-labelledby="home-commitments-title"
      >
        <div className="sd-container">
          <div className="sd-home-section-head">
            <h2 id="home-commitments-title" className="sd-home-h2-dark">
              {copy.howWeWork.heading}
            </h2>
            <Link
              href={copy.howWeWork.seeMoreHref}
              className="sd-inline-link-on-light"
            >
              {copy.howWeWork.seeMoreLabel} →
            </Link>
          </div>

          <ol
            className="sd-commitments-grid"
            style={{ listStyle: "none", margin: 0, padding: 0 }}
          >
            {commitments.map((item) => (
              <li key={item.number} className="sd-commitment-col">
                <span className="sd-commitment-badge">{item.number}</span>
                <h3 className="sd-commitment-title">{item.title}</h3>
                <p className="sd-commitment-desc">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. START WITH THE PROBLEM, NOT THE TECHNOLOGY (PDF page 6 · Dark split band) */}
      <section
        className="sd-home-band-dark"
        aria-labelledby="home-problem-title"
      >
        <div className="sd-container sd-home-split-layout">
          <h2 id="home-problem-title" className="sd-home-h2-light">
            {copy.problemFirst.heading}
          </h2>
          <div className="sd-home-copy-light">
            <p>{copy.problemFirst.paragraph}</p>
          </div>
        </div>
      </section>

      {/* 6. CLOSING CTA PANEL (PDF page 6 · Solid #FEC418 gold panel) */}
      <section
        className="sd-home-band-gold"
        aria-labelledby="home-closing-title"
      >
        <div className="sd-container sd-home-gold-grid">
          <div>
            <h2 id="home-closing-title" className="sd-home-gold-h2">
              {copy.closingCta.heading}
            </h2>
            <p className="sd-home-gold-copy">{copy.closingCta.paragraph}</p>
          </div>
          <div>
            <Link
              href={getContactHref()}
              className="sd-btn sd-btn-dark-on-gold"
            >
              {copy.closingCta.buttonLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
