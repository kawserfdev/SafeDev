export type ThemeDirection = "dark" | "light";

export interface NavItem {
  label: string;
  href: string;
}

const PLANNED_DOMAIN = ["safedevtechnologies", "com"].join(".");
const LINKEDIN_URL = [
  "https:",
  "",
  "www.linkedin.com",
  "company",
  "safedevtechnologies",
].join("/");

/**
 * Single root configuration for SafeDev Technologies Phase 04 local preview.
 * Updated to align brand name, logo path, navigation, global CTA, and LinkedIn link
 * with safedev-website-document.pdf (pages 2–4, 11–12).
 */
export const SITE_CONFIG = {
  brandName: "SafeDev Technologies",
  tagline: "Focus on Growth. Leave Technology to Us.",
  headquartersLine: "Dhaka, Bangladesh - serving clients internationally",
  plannedWebsite: PLANNED_DOMAIN,
  linkedinUrl: LINKEDIN_URL,
  logo: {
    src: "/images/safedev-technologies-logo.png",
    alt: "SafeDev Technologies logo",
    width: 172,
    height: 172,
  },
  theme: "dark" as ThemeDirection,
  locale: "en",
  isReviewScaffold: true,
  features: {
    workActive: false,
    insightsActive: false,
    pricingActive: false,
    quizActive: false,
    bookingActive: false,
  },
  primaryNav: [
    { label: "Services", href: "/services" },
    { label: "How We Work", href: "/how-we-work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as readonly NavItem[],
  cta: {
    label: "Start a Conversation",
    href: "/contact",
  },
} as const;
