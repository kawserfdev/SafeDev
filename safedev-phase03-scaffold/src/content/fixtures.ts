import type { DeliveryStep, EngineeringValue, ServiceRecord } from "./types";

/**
 * Typed local fixtures traceable to docs/design/phase-02/fixtures.json and Phase 01 scope.
 * Zero Supabase access or external credentials.
 */
export const BRAND_COPY = {
  eyebrow: "SOFTWARE ENGINEERING PARTNER · BANGLADESH & INTERNATIONAL TARGETS",
  headline: "Engineering software that scales cleanly with your business.",
  subheadline:
    "SafeDev partners with startups and established businesses in Bangladesh and international target markets (USA, UK, Canada, Australia, UAE) to build secure, maintainable digital products through clean architecture, technical collaboration, and disciplined delivery.",
  vision:
    "Accelerate business growth and become a reliable, modern, high-quality software engineering partner in Bangladesh and abroad.",
  mission:
    "Build and scale secure, maintainable digital products that solve real operational challenges through clean architecture, disciplined delivery, and direct technical collaboration.",
  marketsNote:
    "Domestic market: Bangladesh. Target international markets: USA, UK, Canada, Australia, and the UAE. Statements describe markets served without implying physical offices, local client rosters, certifications, or contractual commitments.",
} as const;

export const ENGINEERING_VALUES: readonly EngineeringValue[] = [
  {
    id: "val-excellence",
    title: "Technical Excellence",
    description: "Clean code, modular architecture, strict type safety, and automated testing built into every release.",
  },
  {
    id: "val-security",
    title: "Security Throughout",
    description: "Least-privilege access boundaries, input validation, and security rigor from architecture through delivery.",
  },
  {
    id: "val-handover",
    title: "Transparent Handover",
    description: "Direct technical collaboration, readable runbooks, and documented ownership with zero black-box lock-in.",
  },
  {
    id: "val-sustainable",
    title: "Sustainable Choices",
    description: "Maintainable, well-supported technology stacks selected for long-term operational reliability.",
  },
] as const;

export const DELIVERY_STEPS: readonly DeliveryStep[] = [
  { number: "01", title: "Discovery & Architecture", summary: "Clarify operational goals, boundaries, risks, and system design before writing production code." },
  { number: "02", title: "Iterative Engineering", summary: "Ship modular, type-safe increments backed by automated tests and direct engineering reviews." },
  { number: "03", title: "Security & Handover", summary: "Verify access controls, performance budgets, deployment runbooks, and team documentation." },
  { number: "04", title: "Sustained Scale", summary: "Monitor reliability, evolve capabilities cleanly, and support your internal team as usage grows." },
] as const;

/**
 * Raw fixture collection including the 6 published Phase 01 services
 * PLUS one unpublished draft fixture used strictly to verify draft isolation (HTTP 404).
 */
export const RAW_SERVICE_FIXTURES: readonly ServiceRecord[] = [
  {
    id: "svc-01",
    slug: "custom-software-development",
    title: "Custom Software Development",
    summary: "Modular operational systems engineered around real business workflows, type safety, and documented handover.",
    audience: "Founders, engineering leaders, and operations teams replacing brittle spreadsheets or legacy tools with maintainable systems.",
    overviewParagraphs: [
      "We design and build custom internal platforms, domain workflows, and business-critical applications tailored to how your team actually operates.",
      "Every codebase is structured around clear module boundaries, strict typing, and automated tests so future engineers can extend it confidently.",
    ],
    deliverables: [
      "Domain modeling, architecture blueprint, and integration plan",
      "Modular full-stack implementation with strict TypeScript & automated test coverage",
      "Deployment runbooks, security review notes, and clean source handover",
    ],
    deliverySteps: [
      "Workflow & architecture discovery",
      "Core domain & data-boundary build",
      "Verification, security checks & handover",
    ],
    optionalMedia: {
      label: "CONCEPTUAL ARCHITECTURE DIAGRAM · REVIEW-ONLY",
      caption: "Conceptual modular domain layering (illustrative example, not a client deliverable).",
      alt: "Conceptual three-layer custom software diagram showing Web UI, Domain Services, and PostgreSQL Core",
      nodes: ["Operational UI Layer", "Typed Domain Services", "PostgreSQL & Audit Core"],
    },
    faqs: [
      {
        question: "Do we retain full ownership of the source code and architecture documentation?",
        answer: "Yes. Transparent handover and documented ownership are core SafeDev engineering principles.",
      },
      {
        question: "Can you modernize an existing system incrementally instead of a risky rewrite?",
        answer: "Yes. We isolate high-friction workflows behind clean API boundaries and migrate in verifiable stages.",
      },
    ],
    displayOrder: 1,
    isFeatured: true,
    status: "published",
    publishedAt: "2026-12-01T00:00:00Z",
  },
  {
    id: "svc-02",
    slug: "web-mobile-applications",
    title: "Web & Mobile Applications",
    summary: "Responsive web platforms and cross-platform mobile apps built for reliability, accessibility, and sustained velocity.",
    audience: "Product teams launching customer-facing applications that must feel fast and dependable across desktop and mobile viewports.",
    overviewParagraphs: [
      "We engineer responsive web applications and mobile experiences grounded in semantic markup, WCAG 2.2 AA accessibility, and predictable state management.",
      "Performance budgets, narrow-screen reflow, and clean API contracts are verified from the first sprint rather than patched before launch.",
    ],
    deliverables: [
      "Responsive component architecture with accessible keyboard & touch controls",
      "Server-rendered web and/or cross-platform mobile builds with typed API clients",
      "End-to-end Playwright and responsive viewport verification suite",
    ],
    deliverySteps: [
      "UX flow & responsive contract definition",
      "Iterative UI & API integration",
      "Cross-viewport QA, accessibility & release",
    ],
    optionalMedia: {
      label: "CONCEPTUAL CLIENT ARCHITECTURE · REVIEW-ONLY",
      caption: "Conceptual web & mobile client boundary (illustrative example).",
      alt: "Conceptual diagram showing Responsive Web, Mobile Client, and Shared Typed API Gateway",
      nodes: ["Responsive Web App", "Mobile Client", "Shared Typed API"],
    },
    faqs: [
      {
        question: "How do you ensure accessibility and mobile usability?",
        answer: "We test keyboard navigation, focus management, contrast ratios, and narrow 320px/390px viewports as part of standard engineering QA.",
      },
    ],
    displayOrder: 2,
    isFeatured: true,
    status: "published",
    publishedAt: "2026-12-01T00:00:00Z",
  },
  {
    id: "svc-03",
    slug: "saas-products",
    title: "SaaS Products",
    summary: "Multi-tenant SaaS architectures designed from v1 through growth with clear security boundaries and automated testing.",
    audience: "Technical founders and CTOs building B2B SaaS products that require tenant isolation, predictable billing hooks, and maintainable growth.",
    overviewParagraphs: [
      "From initial v1 launch to multi-tenant scaling, we help SaaS teams make disciplined architectural decisions around data isolation, role-based access, and background jobs.",
      "Our focus is avoiding premature complexity while ensuring security boundaries and migrations stay rock-solid as customer count grows.",
    ],
    deliverables: [
      "Multi-tenant data model and role/permission boundary design",
      "Core SaaS web application, onboarding flows, and operational telemetry",
      "CI/CD test pipeline and clear engineering handover documentation",
    ],
    deliverySteps: [
      "Tenant model & MVP scope architecture",
      "Core product & access-control engineering",
      "Load, security & handover verification",
    ],
    optionalMedia: {
      label: "CONCEPTUAL SAAS TOPOLOGY · REVIEW-ONLY",
      caption: "Conceptual multi-tenant SaaS architecture (illustrative example).",
      alt: "Conceptual diagram showing Tenant App Shell, Auth & RBAC Gate, and Isolated Tenant Data",
      nodes: ["Tenant App Shell", "Auth & RBAC Boundary", "Isolated Tenant Data"],
    },
    faqs: [
      {
        question: "Can SafeDev collaborate directly with our founding CTO or in-house engineers?",
        answer: "Yes. Direct technical collaboration through shared repositories, PR reviews, and architectural decision records is our default model.",
      },
    ],
    displayOrder: 3,
    isFeatured: true,
    status: "published",
    publishedAt: "2026-12-01T00:00:00Z",
  },
  {
    id: "svc-04",
    slug: "ai-workflow-automation",
    title: "AI & Workflow Automation",
    summary: "Practical AI pipelines and deterministic workflow integrations that reduce manual operational bottlenecks safely.",
    audience: "Operations leaders, CTOs, and product teams eliminating repetitive manual processing without sacrificing auditability.",
    overviewParagraphs: [
      "We build production AI workflows that pair structured schema validation, deterministic fallback paths, and human-in-the-loop review where accuracy matters.",
      "Instead of brittle prompt scripts, we integrate automation cleanly into your existing APIs, queues, and operational databases with full observability.",
    ],
    deliverables: [
      "Workflow bottleneck & data-boundary assessment",
      "Human-in-the-loop AI pipeline with deterministic fallbacks",
      "Structured API connectors, observability, and handover runbooks",
    ],
    deliverySteps: [
      "Workflow mapping & safety-boundary design",
      "Pipeline, validation & connector engineering",
      "Evaluation, logging & team handover",
    ],
    optionalMedia: {
      label: "CONCEPTUAL AI PIPELINE · REVIEW-ONLY",
      caption: "Conceptual deterministic AI workflow (illustrative example, not a client case).",
      alt: "Conceptual pipeline showing Input Validation, Structured AI Extraction, and Human Audit & API Sync",
      nodes: ["Input & Schema Check", "Structured AI Pipeline", "Audit Trail & API Sync"],
    },
    faqs: [
      {
        question: "How do you keep AI workflows reliable in production?",
        answer: "We pair structured schema validation, deterministic fallback paths, and explicit logging so every automated step remains inspectable.",
      },
      {
        question: "Can automation integrate with our existing ERP or CRM?",
        answer: "Yes. Integrations are built as isolated, versioned adapters with clear retry and idempotency boundaries.",
      },
    ],
    displayOrder: 4,
    isFeatured: true,
    status: "published",
    publishedAt: "2026-12-01T00:00:00Z",
  },
  {
    id: "svc-05",
    slug: "cloud-architecture",
    title: "Cloud Architecture",
    summary: "Resilient cloud infrastructure, CI/CD discipline, and observability tuned for predictable scaling and cost control.",
    audience: "Engineering teams preparing for production reliability, cleaner deployments, or structured cloud cost and security governance.",
    overviewParagraphs: [
      "We architect hosting-neutral, reproducible cloud environments with automated deployment pipelines, least-privilege IAM/secrets hygiene, and actionable observability.",
      "Every infrastructure decision is documented so your team can operate, audit, and scale without tribal knowledge.",
    ],
    deliverables: [
      "Cloud topology, network/secrets boundary, and resilience blueprint",
      "Reproducible CI/CD and environment configuration",
      "Logging, alerting, and incident-response runbooks",
    ],
    deliverySteps: [
      "Infrastructure & risk assessment",
      "Environment & CI/CD automation",
      "Observability verification & handover",
    ],
    optionalMedia: null,
    faqs: [
      {
        question: "Do you lock us into a single cloud vendor?",
        answer: "No. We prioritize portable, hosting-neutral architecture patterns aligned with your operational needs and budget.",
      },
    ],
    displayOrder: 5,
    isFeatured: true,
    status: "published",
    publishedAt: "2026-12-01T00:00:00Z",
  },
  {
    id: "svc-06",
    slug: "api-integration",
    title: "API Integration",
    summary: "Clean, versioned APIs and third-party system integrations with strict contract validation and failure recovery.",
    audience: "Product and operations teams connecting payment gateways, CRMs, ERPs, webhooks, and partner systems reliably.",
    overviewParagraphs: [
      "We design and implement resilient REST/webhook integrations with idempotency keys, structured retries, schema validation, and dead-letter visibility.",
      "Clear API contracts prevent silent data drift across business systems and make troubleshooting straightforward.",
    ],
    deliverables: [
      "Versioned API contract & error-handling specification",
      "Idempotent integration adapters with retry and webhook verification",
      "Contract tests and operational monitoring guides",
    ],
    deliverySteps: [
      "Contract & failure-mode specification",
      "Adapter & idempotency implementation",
      "Contract testing & operational handover",
    ],
    optionalMedia: {
      label: "CONCEPTUAL API BOUNDARY · REVIEW-ONLY",
      caption: "Conceptual idempotent API adapter flow (illustrative example).",
      alt: "Conceptual diagram showing External Webhook/API, Contract Validator, and Idempotent Queue & Store",
      nodes: ["Partner API / Webhook", "Schema & Auth Guard", "Idempotent Sync Core"],
    },
    faqs: [
      {
        question: "How do you prevent duplicate records when partner APIs retry webhooks?",
        answer: "We enforce idempotency keys, signature verification, and transactional upserts at the integration boundary.",
      },
    ],
    displayOrder: 6,
    isFeatured: true,
    status: "published",
    publishedAt: "2026-12-01T00:00:00Z",
  },
  // Unpublished draft fixture — MUST NEVER appear in public navigation or route rendering (returns HTTP 404)
  {
    id: "svc-draft-99",
    slug: "draft-internal-capability",
    title: "Draft Internal Capability (Unpublished Fixture)",
    summary: "Internal draft fixture for verifying non-published route isolation.",
    audience: "Internal test only.",
    overviewParagraphs: ["This unpublished draft must never be rendered publicly."],
    deliverables: ["Internal draft item"],
    deliverySteps: ["Draft step"],
    optionalMedia: null,
    faqs: [],
    displayOrder: 99,
    isFeatured: false,
    status: "draft",
    publishedAt: null,
  },
];

/**
 * Isolated Phase 02 stress-test fixture (long title + 4 paragraphs + missing optional media).
 * Used ONLY on the isolated verification harness, never in normal navigation or public service routes.
 */
export const STRESS_TEST_SERVICE_FIXTURE: ServiceRecord = {
  id: "svc-stress-test",
  slug: "enterprise-multi-region-ai-workflow-orchestration-and-legacy-modernization",
  title:
    "Enterprise Multi-Region AI Workflow Orchestration, Compliance Guardrails & Legacy System Modernization",
  summary:
    "Isolated Phase 02 stress-test record verifying long heading wrap, extended 4-paragraph editorial measure, and clean single-column collapse when optional media is null.",
  audience:
    "Engineering directors and operations leaders modernizing multi-region systems under strict reliability and auditability requirements.",
  overviewParagraphs: [
    "Paragraph 1: Large-scale operational modernization rarely succeeds as a single big-bang rewrite. Instead, critical workflows must be decomposed into observable, contract-tested boundaries that can be migrated without interrupting live business operations.",
    "Paragraph 2: When AI-assisted extraction or classification enters those workflows, every model invocation should sit behind strict schema validation, explicit confidence thresholds, and deterministic fallback paths so edge cases route cleanly to human reviewers.",
    "Paragraph 3: Across distributed teams in Bangladesh and international target markets, clear architectural documentation, automated regression suites, and predictable deployment pipelines keep velocity sustainable long after the initial release.",
    "Paragraph 4: Because this fixture sets optionalMedia to null, the Service Detail template must omit the right-hand diagram frame cleanly and reflow into a balanced 65ch reading column with zero empty gaps or horizontal overflow at 320px.",
  ],
  deliverables: [
    "Strangler-fig migration plan with zero-downtime cutover checkpoints",
    "Schema-validated AI orchestration with deterministic audit trails",
    "Automated end-to-end contract suite and team handover runbooks",
  ],
  deliverySteps: [
    "Boundary & risk discovery",
    "Incremental adapter & pipeline engineering",
    "Cutover verification & documented handover",
  ],
  optionalMedia: null,
  faqs: [
    {
      question: "How does this template behave when optional media is omitted?",
      answer: "The optional diagram slot collapses completely to 0px and the deliverables block expands cleanly within the editorial measure.",
    },
  ],
  displayOrder: 100,
  isFeatured: false,
  status: "draft",
  publishedAt: null,
};
