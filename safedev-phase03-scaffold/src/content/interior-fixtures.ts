/**
 * Verbatim SafeDev Technologies interior-page copy and metadata from
 * safedev-website-document.pdf (pages 7–11).
 * Zero Supabase access or external credentials.
 */

export interface HowWeWorkStep {
  number: string;
  title: string;
  body: string;
}

export const SERVICES_PDF_COPY = {
  metadata: {
    title:
      "Services | Custom Software, Web, Mobile, AI & SaaS Development - SafeDev Technologies",
    description:
      "Custom software development, web and mobile app development, AI and automation, SaaS product development, and API integration and cloud solutions - scoped clearly and explained in plain language.",
  },
  h1: "What We Build",
  intro:
    "Software, web and digital products built around how your business actually operates - scoped clearly, explained in plain language, and maintained after launch.",
  closing: {
    heading: "Not sure which of these you need? That is normal.",
    copy: "Most clients arrive with a problem, not a specification. Tell us where technology is holding your business back, and we will recommend honest next steps - including when the right answer is a smaller project, or no project yet.",
    ctaLabel: "Start a Conversation",
  },
} as const;

export const HOW_WE_WORK_PDF_COPY = {
  metadata: {
    title:
      "How We Work | Clear Scope, Honest Timelines, Visible Progress - SafeDev Technologies",
    description:
      "Working with a remote technology partner built around clear scope, honest timelines, visible progress, small launches, and support after launch.",
  },
  h1: "How We Work",
  intro:
    "Working with a remote technology partner should never feel like sending requirements into a black box. Distance only works when communication is designed, not hoped for.",
  steps: [
    {
      number: "01",
      title: "Start With Five Questions",
      body: "Before any software is built, we answer five questions together: What business problem does this solve, in one sentence? Who will use it every day, and what do they do today instead? What is the smallest version that would still be valuable? What happens if we do nothing for six more months? And how will we know, in numbers, that it worked? Sometimes the honest answer means the right recommendation is: do not build this yet.",
    },
    {
      number: "02",
      title: "Clear Scope, in Writing",
      body: "What is included, what is not, and what it costs - agreed before work begins, with honest timelines explained in plain language. No surprises dressed up as extras later.",
    },
    {
      number: "03",
      title: "Build, With Progress You Can See",
      body: "Regular demos and updates you do not have to chase. You always know what is done, what is next, and what a decision will cost in time or money.",
    },
    {
      number: "04",
      title: "Launch Small, Learn Fast",
      body: "Launch the core to a real, forgiving audience first. Watch what people actually do, then invest heavily in what they prove they value.",
    },
    {
      number: "05",
      title: "Support After Launch",
      body: "Ongoing maintenance, improvement and technical support, so the system keeps pace as the business grows - and technology choices stay made for your business case, not for novelty.",
    },
  ] as readonly HowWeWorkStep[],
  closing: {
    heading: "Tell us where technology is holding your business back.",
    copy: "If you are planning a product, modernising a system, or simply unsure what to build first, start a conversation. We will respond with honest next steps - whether that ends up being a project with us or not.",
    ctaLabel: "Start a Conversation",
  },
} as const;

export const ABOUT_PDF_COPY = {
  metadata: {
    title:
      "About | SafeDev Technologies - Software Development in Dhaka, Working Worldwide",
    description:
      "SafeDev Technologies is a software development company based in Dhaka, Bangladesh, building custom software, web applications and digital products for clients worldwide.",
  },
  h1: "About SafeDev Technologies",
  tagline: "Focus on growth. Leave technology to us.",
  paragraphs: [
    "SafeDev Technologies is a software development company based in Dhaka, Bangladesh, working with startup founders, CEOs, CTOs and business owners internationally who need reliable technology built - without having to build and manage a full in-house engineering team.",
    "We design and build custom software, web applications and digital products, help businesses automate manual processes, and maintain their systems after launch. Founders and leaders work with us for clear communication, honest scoping and accountable delivery - technology explained in business language, built around business outcomes.",
    "We believe good technology should be invisible in the best way: your customers get a smoother experience, your team gets time back, and you get to focus on the work only you can do - growing the business.",
  ],
  ctaLabel: "Start a Conversation",
} as const;

export const CONTACT_PDF_COPY = {
  metadata: {
    title: "Contact | Start a Conversation - SafeDev Technologies",
    description:
      "Tell SafeDev Technologies where technology is holding your business back. Start a conversation for honest next steps on custom software, web apps, and digital products.",
  },
  h1: "Start a Conversation",
  intro:
    "If you are planning a product, modernising a system, or simply unsure what to build first, tell us where technology is holding your business back. We will respond with honest next steps - whether that ends up being a project with us or not.",
  form: {
    nameLabel: "Name",
    emailLabel: "Email",
    companyLabel: "Company (optional)",
    problemLabel: "What is technology holding back in your business?",
    submitLabel: "Send Message",
    localPreviewNotice:
      "Local preview mode — submissions are validated on the server, but no inquiry is saved or sent to a recipient while live persistence and notification remain pending owner authorization.",
    /**
     * Reserved strictly for Phase 06 confirmed live server delivery.
     * MUST NOT be shown as a live confirmation in Phase 05 local preview.
     */
    reservedConfirmedDeliveryCopy:
      "Thank you - your message is with us. We reply with honest next steps, not a sales script.",
  },
  linkedin: {
    heading: "Prefer LinkedIn?",
    copy: "You can also reach SafeDev Technologies directly through our LinkedIn Page while the live website inquiry backend is being prepared.",
    linkLabel: "Message this Page on LinkedIn",
  },
} as const;
