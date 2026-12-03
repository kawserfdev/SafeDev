import type { Metadata } from "next";
import Link from "next/link";
import { ABOUT_PDF_COPY } from "@/content/interior-fixtures";
import { getContactHref, getInteriorContent } from "@/content/repository";

export const metadata: Metadata = {
  title: {
    absolute: ABOUT_PDF_COPY.metadata.title,
  },
  description: ABOUT_PDF_COPY.metadata.description,
};

export default function AboutPage() {
  const { about } = getInteriorContent();

  return (
    <>
      <section className="sd-section" aria-labelledby="about-hero-title">
        <div className="sd-container">
          <nav aria-label="Breadcrumb">
            <ol className="sd-breadcrumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">About</li>
            </ol>
          </nav>
          <p className="sd-eyebrow">ABOUT</p>
          <h1 id="about-hero-title" className="sd-h1">
            {about.h1}
          </h1>
          <p className="sd-about-tagline">{about.tagline}</p>
        </div>
      </section>

      <section className="sd-band-light" aria-label="Company overview">
        <div className="sd-container">
          <div className="sd-about-stack">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <div className="sd-actions-row" style={{ marginTop: 32 }}>
            <Link
              href={getContactHref()}
              className="sd-btn sd-btn-dark-solid"
            >
              {about.ctaLabel}
            </Link>
            <Link href="/how-we-work" className="sd-inline-link-on-light">
              See How We Work →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
