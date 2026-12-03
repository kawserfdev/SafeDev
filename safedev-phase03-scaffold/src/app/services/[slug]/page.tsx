import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPublishedServiceBySlug,
  getPublishedServices,
} from "@/content/repository";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedServices().map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getPublishedServiceBySlug(slug);
  if (!service) {
    return {
      title: "Page Not Found",
      robots: { index: false, follow: false },
    };
  }
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getPublishedServiceBySlug(slug);

  // Unknown OR unpublished (draft/archived) slugs MUST return actual HTTP 404
  if (!service) {
    notFound();
  }

  return <ServiceDetailView service={service} />;
}
