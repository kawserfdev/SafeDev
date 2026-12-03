import type { Metadata } from "next";
import Link from "next/link";
import { HOW_WE_WORK_PDF_COPY } from "@/content/interior-fixtures";
import { getContactHref, getInteriorContent } from "@/content/repository";

export const metadata: Metadata = {
  title: {
    absolute: HOW_WE_WORK_PDF_COPY.metadata.title,
  },
  description: HOW_WE_WORK_PDF_COPY.metadata.description,
};

export default function HowWeWorkPage() {
  const { howWeWork } = getInteriorContent();

  return (
    <>
      <section className="sd-section" aria-labelledby="how-we-work-hero-title">
        <div className="sd-container">
          <nav aria-label="Breadcrumb">
            <ol className="sd-breadcrumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">How We Work</li>
            </ol>
          </nav>
          <p className="sd-eyebrow">PROCESS · 01 — 05</p>
          <h1 id="how-we-work-hero-title" className="sd-h1">
            {howWeWork.h1}
          </h1>
          <p className="sd-lead" style={{ marginBottom: 0 }}>
            {howWeWork.intro}
          </p>
        </div>
      </section>

      <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {howWeWork.steps.map((step, index) => {
          const isLight = index % 2 === 0;
          return (
            <li
              key={step.number}
              className={isLight ? "sd-band-light" : "sd-band-dark"}
            >
              <div className="sd-container sd-process-step-grid">
                <div>
                  <span className="sd-process-step-num">{step.number}</span>
                  <h2 className="sd-h2" style={{ marginBottom: 0 }}>
                    {step.title}
                  </h2>
                </div>
                <p className="sd-process-step-body">{step.body}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <section
        className="sd-band-gold"
        aria-labelledby="how-we-work-closing-title"
      >
        <div className="sd-container sd-gold-cta-grid">
          <div>
            <h2 id="how-we-work-closing-title" className="sd-h2">
              {howWeWork.closing.heading}
            </h2>
            <p className="sd-lead" style={{ marginBottom: 0 }}>
              {howWeWork.closing.copy}
            </p>
          </div>
          <div>
            <Link
              href={getContactHref()}
              className="sd-btn sd-btn-dark-solid"
            >
              {howWeWork.closing.ctaLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
