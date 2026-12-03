import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_PDF_COPY } from "@/content/interior-fixtures";
import {
  getInteriorContent,
  getPublishedServices,
  isPublishedServiceSlug,
} from "@/content/repository";
import { ContactFormShell } from "@/components/contact/ContactFormShell";

export const metadata: Metadata = {
  title: {
    absolute: CONTACT_PDF_COPY.metadata.title,
  },
  description: CONTACT_PDF_COPY.metadata.description,
};

interface ContactPageProps {
  searchParams: Promise<{
    service?: string | string[];
    preview?: string | string[];
  }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { contact } = getInteriorContent();
  const params = await searchParams;

  const rawService = Array.isArray(params.service)
    ? params.service[0]
    : params.service;
  const trimmed = rawService?.trim().toLowerCase();

  const initialServiceSlug = isPublishedServiceSlug(trimmed) ? trimmed : null;
  const invalidRequestedSlug =
    trimmed && !initialServiceSlug ? trimmed : null;

  const rawPreview = Array.isArray(params.preview)
    ? params.preview[0]
    : params.preview;
  const serverPreviewOutcome =
    rawPreview === "validated" ||
    rawPreview === "invalid" ||
    rawPreview === "error"
      ? rawPreview
      : null;

  const services = getPublishedServices();

  return (
    <>
      <section className="sd-section" aria-labelledby="contact-hero-title">
        <div className="sd-container">
          <nav aria-label="Breadcrumb">
            <ol className="sd-breadcrumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Contact</li>
            </ol>
          </nav>
          <p className="sd-eyebrow">CONTACT</p>
          <h1 id="contact-hero-title" className="sd-h1">
            {contact.h1}
          </h1>
          <p className="sd-lead" style={{ marginBottom: 0 }}>
            {contact.intro}
          </p>
        </div>
      </section>

      <section className="sd-section" style={{ borderBottom: "none" }}>
        <div className="sd-container">
          <ContactFormShell
            services={services}
            initialServiceSlug={initialServiceSlug}
            invalidRequestedSlug={invalidRequestedSlug}
            serverPreviewOutcome={serverPreviewOutcome}
          />
        </div>
      </section>
    </>
  );
}
