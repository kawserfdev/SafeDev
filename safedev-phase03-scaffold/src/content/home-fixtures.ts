import type { PdfServiceEntry, WorkCommitment } from "./types";

/**
 * Verbatim SafeDev Technologies Homepage copy from safedev-website-document.pdf (pages 2–8, 11).
 * Zero Supabase access or external credentials.
 */
export const HOME_PDF_COPY = {
  brandName: "SafeDev Technologies",
  tagline: "Focus on Growth. Leave Technology to Us.",
  headquartersLine: "Dhaka, Bangladesh - serving clients internationally",
  metadata: {
    title:
      "SafeDev Technologies | Custom Software & Web Development for Startups and SMEs",
    description:
      "Focus on Growth. Leave Technology to Us. SafeDev Technologies builds custom software, web applications and digital products for startups and growing businesses - built in Dhaka, trusted internationally. Start a conversation.",
  },
  hero: {
    headlineFirst: "Focus on Growth.",
    headlineAccent: "Leave Technology to Us.",
    lead: "Custom software & web development for startups and growing businesses - built in Dhaka, trusted internationally.",
    primaryCta: "Start a Conversation",
    secondaryLink: "See What We Build",
    secondaryHref: "#what-we-build",
  },
  positioning: {
    heading: "Technology Should Not Slow a Good Business Down",
    paragraphs: [
      "Technology should never be the reason a good business grows slowly. Yet for many founders and business owners, it is. Not because they lack ideas - because they lack the time, team or technical clarity to turn those ideas into working software.",
      "SafeDev Technologies helps startups, SMEs and growing businesses design, build and maintain the technology they run on - custom software, web applications and digital products - so their leaders can do what only they can do: grow the business.",
    ],
  },
  whatWeBuild: {
    heading: "What We Build",
    subNote:
      "Full descriptions are on the Services page. Each item above links to its section there.",
  },
  howWeWork: {
    heading: "How We Work, in Four Commitments",
    seeMoreLabel: "See How We Work",
    seeMoreHref: "/how-we-work",
  },
  problemFirst: {
    heading: "Start With the Problem, Not the Technology",
    paragraph:
      "Most conversations start with the same problem: the business is ready to grow, but technology is slowing it down. A manual process that no longer scales. A product idea that needs a first working version. A website or system that no longer reflects the quality of the business behind it. An internal team stretched too thin to ship. That is the work we do.",
  },
  closingCta: {
    heading: "Tell us where technology is holding your business back.",
    paragraph:
      "If you are planning a product, modernising a system, or simply unsure what to build first, start a conversation. We will respond with honest next steps - whether that ends up being a project with us or not.",
    buttonLabel: "Start a Conversation",
  },
} as const;

/**
 * Exact 6 services in exact order from safedev-website-document.pdf (pages 5, 7–8).
 * Each links to /services#<anchor> and reconciles to preserved Phase 03 /services/[slug] routes.
 */
export const PDF_SERVICES: readonly PdfServiceEntry[] = [
  {
    number: "01",
    anchor: "custom-software-development",
    name: "Custom Software Development",
    summary:
      "Software built around your business, not the other way round. When off-the-shelf tools no longer fit - a process held together by spreadsheets, approvals by message, or data re-typed between systems - we design and build custom software tailored to how your business actually operates, so your team gets time back and your customers get a smoother experience.",
    relatedDetailSlugs: ["custom-software-development"],
    primaryContactSlug: "custom-software-development",
  },
  {
    number: "02",
    anchor: "web-application-development",
    name: "Web Application Development",
    summary:
      "Fast, secure web applications and websites that are built to evolve. From a first working version of a product idea to a system that replaces one your business has outgrown, we build web platforms that reflect the quality of the business behind them - and that can grow with it instead of needing to be rebuilt.",
    relatedDetailSlugs: ["web-mobile-applications"],
    primaryContactSlug: "web-mobile-applications",
  },
  {
    number: "03",
    anchor: "mobile-app-development",
    name: "Mobile App Development",
    summary:
      "Mobile apps for customers and teams who need the business in their pocket. We help you decide what the first version genuinely needs - the smallest version that still delivers real value - then build it, launch it to a real audience, and improve it on evidence rather than guesswork.",
    relatedDetailSlugs: ["web-mobile-applications"],
    primaryContactSlug: "web-mobile-applications",
  },
  {
    number: "04",
    anchor: "ai-automation-solutions",
    name: "AI & Automation Solutions",
    summary:
      "Automation that removes repetitive manual work. Approvals, data entry, reporting and follow-ups quietly consume hours every week in most growing businesses. We identify where manual work steals the most time, then automate those processes and integrate AI where it genuinely helps - and we will tell you plainly where it does not.",
    relatedDetailSlugs: ["ai-workflow-automation"],
    primaryContactSlug: "ai-workflow-automation",
  },
  {
    number: "05",
    anchor: "saas-digital-product-development",
    name: "SaaS & Digital Product Development",
    summary:
      "Product development support for startups, from first version to ongoing iteration. A first version should be small on purpose: the smallest thing that lets a real customer complete the core job, so the next decisions rest on evidence, not opinions in a meeting room. We build that core, help you launch it, then invest with you in what users prove they value.",
    relatedDetailSlugs: ["saas-products"],
    primaryContactSlug: "saas-products",
  },
  {
    number: "06",
    anchor: "api-integration-cloud-solutions",
    name: "API Integration & Cloud Solutions",
    summary:
      "Systems that talk to each other, hosted so they stay fast and reliable. We connect the tools your business already uses through API (Application Programming Interface) integration, remove the manual work that happens between disconnected systems, and set up cloud hosting with ongoing maintenance, improvement and technical support after launch.",
    relatedDetailSlugs: ["api-integration", "cloud-architecture"],
    primaryContactSlug: "api-integration",
  },
] as const;

/**
 * Exact 4 commitments from safedev-website-document.pdf (page 6).
 */
export const PDF_COMMITMENTS: readonly WorkCommitment[] = [
  {
    number: "01",
    title: "Clear scope, in writing",
    description:
      "what is included, what is not, and what it costs, before work begins.",
  },
  {
    number: "02",
    title: "Progress you can see",
    description: "regular demos and updates, not just status messages.",
  },
  {
    number: "03",
    title: "Plain language",
    description:
      "technical decisions explained by their business impact: cost, speed, risk.",
  },
  {
    number: "04",
    title: "Honest pushback",
    description:
      "if a request will hurt your product or budget, we will say so, and explain why.",
  },
] as const;
