export type PublicationStatus = "draft" | "published" | "archived";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ConceptualMedia {
  label: string;
  caption: string;
  alt: string;
  nodes: readonly [string, string, string];
}

export interface ServiceRecord {
  id: string;
  slug: string;
  title: string;
  summary: string;
  audience: string;
  overviewParagraphs: readonly string[];
  deliverables: readonly string[];
  deliverySteps: readonly string[];
  optionalMedia: ConceptualMedia | null;
  faqs: readonly ServiceFaq[];
  displayOrder: number;
  isFeatured: boolean;
  status: PublicationStatus;
  publishedAt: string | null;
}

/**
 * Authoritative 6-service taxonomy from safedev-website-document.pdf (pages 5, 7–8),
 * reconciled cleanly to /services#<anchor> and existing Phase 03 /services/[slug] detail routes.
 */
export interface PdfServiceEntry {
  readonly number: string;
  readonly anchor: string;
  readonly name: string;
  readonly summary: string;
  readonly relatedDetailSlugs: readonly string[];
  readonly primaryContactSlug: string;
}

export interface WorkCommitment {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface EngineeringValue {
  id: string;
  title: string;
  description: string;
}

export interface DeliveryStep {
  number: string;
  title: string;
  summary: string;
}

export type InquiryUiState =
  | "idle"
  | "validation"
  | "submitting"
  | "accepted"
  | "failed"
  | "retry";
