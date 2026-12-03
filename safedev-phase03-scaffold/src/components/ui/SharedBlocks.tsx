import Link from "next/link";
import type { ServiceRecord } from "@/content/types";
import { getServiceHref } from "@/content/repository";

export function ServiceCard({ service }: { service: ServiceRecord }) {
  return (
    <article className="sd-card">
      <h3 className="sd-card-title">{service.title}</h3>
      <p className="sd-card-body">{service.summary}</p>
      <Link href={getServiceHref(service.slug)} className="sd-card-link">
        Explore capability →
      </Link>
    </article>
  );
}

export function ConceptualHeroVisual() {
  return (
    <figure className="sd-diagram-frame">
      <p className="sd-eyebrow" style={{ marginBottom: 8 }}>
        CONCEPTUAL ARCHITECTURE STILL · REVIEW-ONLY
      </p>
      <div
        className="sd-diagram-nodes"
        role="img"
        aria-label="Conceptual three-layer engineering diagram: Product Interfaces, Automation and APIs, and Cloud and Secure Data Core"
      >
        <div className="sd-diagram-node">
          Product Interfaces — Web, Mobile &amp; SaaS (Accessible SSR)
        </div>
        <div className="sd-diagram-node">
          Automation &amp; APIs — Typed Contracts &amp; AI Pipelines
        </div>
        <div className="sd-diagram-node">
          Cloud &amp; Data Core — Security by Design &amp; Documented Handover
        </div>
      </div>
      <figcaption className="sd-diagram-caption">
        Lightweight static architectural still (Phase 03 foundation placeholder; final homepage
        visual composition belongs to Phase 04).
      </figcaption>
    </figure>
  );
}

export function ContentEmptyState({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <section className="sd-banner" aria-live="polite">
      <h2 className="sd-h3">{title}</h2>
      <p className="sd-card-body" style={{ marginBottom: 16 }}>
        {message}
      </p>
      <div className="sd-actions-row">
        <Link href="/services" className="sd-btn sd-btn-primary">
          Explore Capabilities
        </Link>
        <Link href="/contact" className="sd-btn sd-btn-secondary">
          Start a Project
        </Link>
      </div>
    </section>
  );
}

export function ContentDegradedState({
  title = "Service details are temporarily unavailable.",
}: {
  title?: string;
}) {
  return (
    <section className="sd-banner sd-banner-warning" role="status">
      <h2 className="sd-h3" style={{ color: "inherit" }}>
        {title}
      </h2>
      <p style={{ margin: "0 0 16px" }}>
        Refresh to try again, or reach our engineering team directly via the Contact page.
      </p>
      <div className="sd-actions-row">
        <Link href="/contact" className="sd-btn sd-btn-primary">
          Go to Contact
        </Link>
        <Link href="/" className="sd-btn sd-btn-secondary">
          Return Home
        </Link>
      </div>
    </section>
  );
}
