import { spawn } from "node:child_process";

const BASE = "http://localhost:3103";
const PUBLISHED_SLUGS = [
  "custom-software-development",
  "web-mobile-applications",
  "saas-products",
  "ai-workflow-automation",
  "cloud-architecture",
  "api-integration",
];
const PDF_SERVICE_ANCHORS = [
  "custom-software-development",
  "web-application-development",
  "mobile-app-development",
  "ai-automation-solutions",
  "saas-digital-product-development",
  "api-integration-cloud-solutions",
];
const PDF_SERVICE_NAMES = [
  "Custom Software Development",
  "Web Application Development",
  "Mobile App Development",
  "AI &amp; Automation Solutions",
  "SaaS &amp; Digital Product Development",
  "API Integration &amp; Cloud Solutions",
];
const EXPECTED_LINKEDIN = [
  "https:",
  "",
  "www.linkedin.com",
  "company",
  "safedevtechnologies",
].join("/");
const EXPECTED_DOMAIN = ["safedevtechnologies", "com"].join(".");
const RESERVED_LIVE_CONFIRMATION =
  "Thank you - your message is with us. We reply with honest next steps, not a sales script.";

function assert(cond, msg) {
  if (!cond) {
    throw new Error(`ASSERTION FAILED: ${msg}`);
  }
}

async function waitForServer(timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(`${BASE}/`);
      if (r.status === 200) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error("Timed out waiting for Next.js production server");
}

const server = spawn(
  "npm",
  ["run", "start", "--", "-H", "localhost", "-p", "3103"],
  {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, PATH: `/opt/homebrew/bin:${process.env.PATH || ""}` },
  },
);

try {
  await waitForServer();
  console.log("OK: Production server started at", BASE);

  // 1. Core HTTP 200 routes (Phase 05 baseline preserved)
  const coreRoutes = [
    "/",
    "/services",
    ...PUBLISHED_SLUGS.map((s) => `/services/${s}`),
    "/how-we-work",
    "/about",
    "/contact",
    "/privacy",
    "/verify-states",
  ];
  for (const route of coreRoutes) {
    const r = await fetch(`${BASE}${route}`);
    const html = await r.text();
    assert(r.status === 200, `${route} expected 200, got ${r.status}`);
    assert(html.includes("<h1"), `${route} missing <h1>`);
    assert(html.includes('href="#main-content"'), `${route} missing skip link`);
    assert(html.includes('data-theme="dark"'), `${route} missing data-theme="dark"`);
    assert(
      html.includes('name="robots" content="noindex, nofollow"'),
      `${route} missing noindex meta`,
    );
    console.log(`PASS [HTTP 200] ${route}`);
  }

  // 2. Actual HTTP 404 checks
  const notFoundRoutes = [
    "/unknown-phase06-route",
    "/services/nonexistent-capability",
    "/services/draft-internal-capability",
    "/not-found",
  ];
  for (const route of notFoundRoutes) {
    const r = await fetch(`${BASE}${route}`);
    const html = await r.text();
    assert(r.status === 404, `${route} expected 404, got ${r.status}`);
    assert(html.includes("Page not found"), `${route} missing Not Found recovery heading`);
    console.log(`PASS [HTTP 404] ${route}`);
  }

  // 3. Inactive routes excluded from nav/footer & return 404
  const homeHtml = await (await fetch(`${BASE}/`)).text();
  for (const inactive of ["/work", "/insights", "/pricing", "/book"]) {
    assert(!homeHtml.includes(`href="${inactive}"`), `Inactive route ${inactive} in home links`);
    const r = await fetch(`${BASE}${inactive}`);
    assert(r.status === 404, `Inactive route ${inactive} expected 404, got ${r.status}`);
    console.log(`PASS [INACTIVE 404] ${inactive}`);
  }

  // 4. Phase 05 metadata & copy regression checks
  assert(
    homeHtml.includes(
      "<title>SafeDev Technologies | Custom Software &amp; Web Development for Startups and SMEs</title>",
    ),
    "Homepage missing exact PDF page 11 <title>",
  );
  assert(homeHtml.includes('href="/how-we-work"'), "Home missing /how-we-work link");
  assert(homeHtml.includes(`href="${EXPECTED_LINKEDIN}"`), "Footer missing LinkedIn URL");
  assert(homeHtml.includes(EXPECTED_DOMAIN), "Footer missing planned website address");

  const servicesHtml = await (await fetch(`${BASE}/services`)).text();
  assert(servicesHtml.includes(">What We Build</h1>"), "/services H1 mismatch");
  for (const anchor of PDF_SERVICE_ANCHORS) {
    assert(servicesHtml.includes(`id="${anchor}"`), `/services missing id="${anchor}"`);
  }
  for (const name of PDF_SERVICE_NAMES) {
    assert(homeHtml.includes(name), `Home missing service name ${name}`);
  }

  const howHtml = await (await fetch(`${BASE}/how-we-work`)).text();
  assert(howHtml.includes(">How We Work</h1>"), "/how-we-work H1 mismatch");

  const aboutHtml = await (await fetch(`${BASE}/about`)).text();
  assert(aboutHtml.includes(">About SafeDev Technologies</h1>"), "/about H1 mismatch");

  const privacyHtml = await (await fetch(`${BASE}/privacy`)).text();
  assert(privacyHtml.includes("REVIEW-ONLY PLACEHOLDER"), "/privacy missing review-only banner");
  assert(!privacyHtml.includes("enabled in Phase 06"), "/privacy still contains stale Phase 06 launch estimate");
  console.log("PASS [REGRESSION] Home, Services, How We Work, About, Privacy verified");

  // 5. Phase 06 Contact page HTML checks (real POST method/action, zero fault-injection button, zero live confirmation leak)
  const contactHtml = await (await fetch(`${BASE}/contact`)).text();
  assert(
    contactHtml.includes("<title>Contact | Start a Conversation - SafeDev Technologies</title>"),
    "/contact missing exact PDF page 11 <title>",
  );
  assert(contactHtml.includes(">Start a Conversation</h1>"), "/contact H1 mismatch");
  assert(
    contactHtml.includes('method="post"') || contactHtml.includes('method="POST"'),
    "/contact form must declare POST method",
  );
  assert(
    contactHtml.includes('action="/api/inquiry"'),
    "/contact form must declare action=\"/api/inquiry\"",
  );
  assert(
    !contactHtml.includes("Preview Failed State"),
    "/contact visitor form must not expose failure toggle button",
  );
  assert(
    !contactHtml.includes(RESERVED_LIVE_CONFIRMATION),
    "/contact must not render reserved live confirmation copy in preview",
  );
  console.log("PASS [CONTACT-HTML] Real POST form, no fault toggle, no live receipt leak");

  // 6. POST /api/inquiry — Valid JSON request (international name, optional company omitted, valid service)
  const validRes = await fetch(`${BASE}/api/inquiry`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: BASE,
    },
    body: JSON.stringify({
      name: "তানভীর আহমেদ — Müller",
      email: "tanvir@example-org.test",
      company: "",
      problem: "Manual reporting across three internal tools takes 12 hours every week.",
      serviceContext: "ai-workflow-automation",
      idempotencyKey: "12345678-1234-4123-8123-1234567890ab",
    }),
  });
  const validJson = await validRes.json();
  assert(validRes.status === 200, `Valid POST expected 200, got ${validRes.status}`);
  assert(validJson.ok === true, "Valid POST ok must be true");
  assert(validJson.status === "preview-validated", "Expected preview-validated status");
  assert(validJson.durable === false && validJson.delivered === false, "Preview must be non-durable and non-delivered");
  assert(validJson.serviceSlug === "ai-workflow-automation", "Valid serviceSlug must be preserved");
  assert(!validJson.message.includes(RESERVED_LIVE_CONFIRMATION), "API must not return reserved live receipt");
  assert(!validJson.message.includes("12345678-1234"), "API must not echo raw idempotency key");
  console.log("PASS [API-VALID] Valid JSON POST validated cleanly in local preview mode");

  // 7. POST /api/inquiry — Invalid & draft service slugs degrade to null (general inquiry)
  for (const slug of ["unknown-service", "draft-internal-capability"]) {
    const r = await fetch(`${BASE}/api/inquiry`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: BASE },
      body: JSON.stringify({
        name: "Nadia Rahman",
        email: "nadia@example.test",
        problem: "We want to modernize our internal order management portal.",
        serviceContext: slug,
      }),
    });
    const j = await r.json();
    assert(r.status === 200 && j.ok === true && j.serviceSlug === null, `Slug ${slug} must normalize to null`);
  }
  console.log("PASS [API-SLUG] Invalid & draft service slugs normalized cleanly to general inquiry");

  // 8. POST /api/inquiry — Validation errors (missing/invalid/oversized fields)
  const invalidRes = await fetch(`${BASE}/api/inquiry`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: BASE },
    body: JSON.stringify({
      name: "A",
      email: "not-an-email",
      company: "X".repeat(140),
      problem: "Too short",
    }),
  });
  const invalidJson = await invalidRes.json();
  assert(invalidRes.status === 400, `Invalid payload expected 400, got ${invalidRes.status}`);
  assert(invalidJson.ok === false && invalidJson.status === "validation-error", "Expected validation-error");
  assert(
    invalidJson.fieldErrors?.name &&
      invalidJson.fieldErrors?.email &&
      invalidJson.fieldErrors?.company &&
      invalidJson.fieldErrors?.problem,
    "Expected all 4 field errors",
  );
  console.log("PASS [API-VALIDATION] Missing, invalid, and oversized fields rejected with 400");

  // 9. POST /api/inquiry — Oversized body (> 16 KB) -> 413
  const oversizedRes = await fetch(`${BASE}/api/inquiry`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: BASE },
    body: JSON.stringify({
      name: "Nadia Rahman",
      email: "nadia@example.test",
      problem: "A".repeat(20_000),
    }),
  });
  assert(oversizedRes.status === 413, `Oversized body expected 413, got ${oversizedRes.status}`);
  console.log("PASS [API-SIZE] Oversized body (>16KB) rejected with 413");

  // 10. POST /api/inquiry — Client override rejection -> 400
  const overrideRes = await fetch(`${BASE}/api/inquiry`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: BASE },
    body: JSON.stringify({
      name: "Nadia Rahman",
      email: "nadia@example.test",
      problem: "Testing attempted client override of preview mode and recipient.",
      mode: "live",
      recipient: "override@example.test",
    }),
  });
  const overrideJson = await overrideRes.json();
  assert(
    overrideRes.status === 400 && overrideJson.status === "rejected-override",
    `Override attempt expected 400 rejected-override, got ${overrideRes.status}`,
  );
  console.log("PASS [API-OVERRIDE] Client override of mode/recipient rejected with 400");

  // 11. Unsupported HTTP method (GET -> 405), unsupported Content-Type (415), cross-origin (403)
  const getRes = await fetch(`${BASE}/api/inquiry`);
  assert(getRes.status === 405, `GET /api/inquiry expected 405, got ${getRes.status}`);

  const mediaRes = await fetch(`${BASE}/api/inquiry`, {
    method: "POST",
    headers: { "Content-Type": "text/plain", Origin: BASE },
    body: "plain text payload",
  });
  assert(mediaRes.status === 415, `text/plain expected 415, got ${mediaRes.status}`);

  const crossOriginRes = await fetch(`${BASE}/api/inquiry`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: "https://untrusted-site.example",
      "Sec-Fetch-Site": "cross-site",
    },
    body: JSON.stringify({
      name: "Nadia Rahman",
      email: "nadia@example.test",
      problem: "Cross-origin test payload should be blocked immediately.",
    }),
  });
  assert(crossOriginRes.status === 403, `Cross-origin expected 403, got ${crossOriginRes.status}`);
  console.log("PASS [API-SECURITY] Method 405, Content-Type 415, and Cross-Origin 403 enforced");

  // 12. Native no-JS form POST (application/x-www-form-urlencoded + Accept: text/html) -> 303 with ZERO PII in Location URL
  const formBody = new URLSearchParams({
    name: "SecretNameValue",
    email: "secret-email@example.test",
    company: "SecretCorp",
    problem: "Secret problem text that must never appear in any URL.",
    serviceContext: "saas-products",
  });
  const noJsRes = await fetch(`${BASE}/api/inquiry`, {
    method: "POST",
    redirect: "manual",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "text/html,application/xhtml+xml",
      Origin: BASE,
    },
    body: formBody.toString(),
  });
  const loc = noJsRes.headers.get("location") ?? "";
  assert(noJsRes.status === 303, `No-JS form POST expected 303, got ${noJsRes.status}`);
  assert(loc.includes("/contact?preview=validated"), `Unexpected redirect location: ${loc}`);
  assert(loc.includes("service=saas-products"), `Expected safe service param in location: ${loc}`);
  for (const sensitive of ["SecretNameValue", "secret-email", "SecretCorp", "Secret+problem"]) {
    assert(!loc.includes(sensitive), `Sensitive field leaked into redirect URL: ${loc}`);
  }
  console.log("PASS [NO-JS-POST] Native form POST redirects 303 to /contact with zero PII in URL");

  // 13. Phase 07 responsive/media/motion SSR & asset checks
  assert(
    homeHtml.includes('fetchPriority="high"') || homeHtml.includes('fetchpriority="high"'),
    'Homepage hero artwork should declare fetchPriority="high"',
  );
  assert(
    homeHtml.includes("sd-noscript-nav"),
    "Header missing no-script mobile navigation fallback",
  );
  const logoRes = await fetch(`${BASE}/images/safedev-technologies-logo.png`);
  assert(logoRes.status === 200, `Logo PNG expected 200, got ${logoRes.status}`);
  const artworkRes = await fetch(`${BASE}/images/safedev-hero-artwork.svg`);
  assert(artworkRes.status === 200, `Hero artwork SVG expected 200, got ${artworkRes.status}`);
  console.log(
    "PASS [PHASE-07-MEDIA-NAV] Hero fetchPriority, no-script nav fallback, and static assets (200) verified",
  );

  console.log("\nALL PHASE 07 PRODUCTION HTTP, SSR & INQUIRY API CHECKS PASSED (35/35).");
} finally {
  server.kill("SIGTERM");
}
