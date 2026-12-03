import {
  BRAND_COPY,
  DELIVERY_STEPS,
  ENGINEERING_VALUES,
  RAW_SERVICE_FIXTURES,
} from "./fixtures";
import {
  HOME_PDF_COPY,
  PDF_COMMITMENTS,
  PDF_SERVICES,
} from "./home-fixtures";
import {
  ABOUT_PDF_COPY,
  CONTACT_PDF_COPY,
  HOW_WE_WORK_PDF_COPY,
  SERVICES_PDF_COPY,
} from "./interior-fixtures";
import type { PdfServiceEntry, ServiceRecord } from "./types";

/**
 * Storage-provider-independent content repository.
 * Phase 05 reads strictly from local typed fixtures (zero Supabase access).
 * Only `status === "published"` records are exposed to public routes and navigation.
 */
export function getPublishedServices(): ServiceRecord[] {
  return RAW_SERVICE_FIXTURES.filter((item) => item.status === "published").sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );
}

export function getPublishedServiceBySlug(slug: string): ServiceRecord | null {
  const normalized = slug.trim().toLowerCase();
  return (
    RAW_SERVICE_FIXTURES.find(
      (item) => item.status === "published" && item.slug === normalized,
    ) ?? null
  );
}

export function isPublishedServiceSlug(slug: string | undefined): slug is string {
  if (!slug) return false;
  return getPublishedServiceBySlug(slug) !== null;
}

export function getServiceHref(slug: string): string {
  return `/services/${slug}`;
}

export function getPdfServices(): readonly PdfServiceEntry[] {
  return PDF_SERVICES;
}

export function getPdfServicesForDetailSlug(
  slug: string,
): readonly PdfServiceEntry[] {
  const normalized = slug.trim().toLowerCase();
  return PDF_SERVICES.filter((entry) =>
    entry.relatedDetailSlugs.includes(normalized),
  );
}

export function getPdfServiceAnchorHref(anchor: string): string {
  return `/services#${anchor}`;
}

export function getContactHref(serviceSlug?: string): string {
  if (serviceSlug && isPublishedServiceSlug(serviceSlug)) {
    return `/contact?service=${encodeURIComponent(serviceSlug)}`;
  }
  return "/contact";
}

export function getHomepageContent() {
  return {
    copy: HOME_PDF_COPY,
    services: PDF_SERVICES,
    commitments: PDF_COMMITMENTS,
  };
}

export function getInteriorContent() {
  return {
    services: SERVICES_PDF_COPY,
    howWeWork: HOW_WE_WORK_PDF_COPY,
    about: ABOUT_PDF_COPY,
    contact: CONTACT_PDF_COPY,
  };
}

export function getSiteContent() {
  return {
    brand: BRAND_COPY,
    values: ENGINEERING_VALUES,
    deliverySteps: DELIVERY_STEPS,
    services: getPublishedServices(),
  };
}
