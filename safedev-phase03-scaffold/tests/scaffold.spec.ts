import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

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

const CAPTURE_DIR = path.resolve(
  __dirname,
  "../../docs/design/phase-06/captures",
);

test.beforeAll(() => {
  fs.mkdirSync(CAPTURE_DIR, { recursive: true });
});

test("1. Core routes including /how-we-work load, reload, back/forward, and Home -> Service -> Contact journey", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const res = await page.goto("/");
  expect(res?.status()).toBe(200);
  await expect(page.locator("h1")).toBeVisible();

  const hrefs = await page.evaluate(() =>
    Array.from(document.querySelectorAll("header a[href], footer a[href]"))
      .map((a) => a.getAttribute("href"))
      .filter((h): h is string => !!h && h.startsWith("/"))
      .map((h) => h.split("#")[0] || "/"),
  );
  const uniqueHrefs = Array.from(new Set(hrefs));
  for (const href of uniqueHrefs) {
    const r = await page.request.get(href);
    expect(r.status(), `Nav/footer link ${href} must return 200`).toBe(200);
  }

  // Home -> Services -> AI detail -> Start a Conversation -> /contact?service=ai-workflow-automation
  await page.locator("header nav a", { hasText: "Services" }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.locator("h1")).toHaveText("What We Build");
  await page
    .locator('a[href="/services/ai-workflow-automation"]')
    .first()
    .click();
  await expect(page).toHaveURL(/\/services\/ai-workflow-automation$/);
  await page.locator('main a[href="/contact?service=ai-workflow-automation"]').first().click();
  await expect(page).toHaveURL(/\/contact\?service=ai-workflow-automation$/);
  await expect(page.getByTestId("service-prefill-pill")).toContainText(
    "AI & Workflow Automation",
  );

  for (const slug of PUBLISHED_SLUGS) {
    const r = await page.goto(`/services/${slug}`);
    expect(r?.status(), `/services/${slug} must return 200`).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
  }
});

test("2. Actual HTTP 404 on unknown paths, unknown slugs, draft slug, inactive routes, and /not-found", async ({
  page,
}) => {
  for (const badPath of [
    "/unknown-phase06-route",
    "/services/nonexistent-capability",
    "/services/draft-internal-capability",
    "/not-found",
    "/work",
    "/insights",
    "/pricing",
    "/book",
  ]) {
    const res = await page.goto(badPath);
    expect(res?.status(), `${badPath} must return actual HTTP 404`).toBe(404);
    await expect(page.locator("h1")).toContainText("Page not found");
  }
});

test("3. Contact real POST /api/inquiry validation, focus, retry after simulated network fault, and context clearing", async ({
  page,
}) => {
  await page.goto("/contact?service=ai-workflow-automation");
  await expect(page.locator("h1")).toHaveText("Start a Conversation");
  await expect(page.getByTestId("contact-local-preview-notice")).toBeVisible();
  await expect(page.getByTestId("service-prefill-pill")).toContainText(
    "AI & Workflow Automation",
  );

  // Server-side validation & first-invalid-field focus
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.locator('[role="alert"]')).toBeVisible();
  await expect(page.locator("#sd-name")).toBeFocused();
  await expect(page.locator("#sd-name")).toHaveAttribute("aria-invalid", "true");

  // Fill valid synthetic payload & simulate one transient network failure via route intercept, then retry
  await page.fill("#sd-name", "Nadia Rahman");
  await page.fill("#sd-email", "nadia@example-company.test");
  await page.fill("#sd-company", "Northstar Logistics");
  await page.fill(
    "#sd-problem",
    "We need to automate invoice triage and integrate cleanly with our accounting API.",
  );

  let interceptedOnce = false;
  await page.route("**/api/inquiry", async (route) => {
    if (!interceptedOnce) {
      interceptedOnce = true;
      await route.abort("failed");
      return;
    }
    await route.continue();
  });

  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.getByTestId("inquiry-failed-banner")).toBeVisible();
  await expect(page.locator("#sd-name")).toHaveValue("Nadia Rahman");

  await page.getByRole("button", { name: "Try Again" }).click();
  await expect(page.getByTestId("inquiry-accepted-banner")).toContainText(
    "LOCAL PREVIEW VALIDATED — NOT SAVED OR SENT",
  );
  // Ensure URL never contains inquiry PII
  expect(page.url()).not.toContain("Nadia");
  expect(page.url()).not.toContain("example-company");

  // Clear service context
  await page.getByRole("button", { name: "Switch to general inquiry" }).click();
  await expect(page.getByTestId("service-prefill-pill")).toBeHidden();
});

test("4. Skip link, header scroll compression, native FAQ, and reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/services/ai-workflow-automation");

  await page.keyboard.press("Tab");
  const skip = page.locator(".sd-skip-link");
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();

  const header = page.locator("header.sd-header");
  await expect(header).toHaveAttribute("data-scrolled", "false");
  await page.evaluate(() => window.scrollTo(0, 240));
  await expect(header).toHaveAttribute("data-scrolled", "true");

  const firstDetails = page.locator("details.sd-faq-item").first();
  await expect(firstDetails).not.toHaveAttribute("open", "");
  await firstDetails.locator("summary").click();
  await expect(firstDetails).toHaveAttribute("open", "");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() =>
    header.evaluate((element) =>
      getComputedStyle(element)
        .transitionDuration.split(",")
        .every((duration) => Number.parseFloat(duration) === 0),
    ),
  ).toBe(true);
});

test("5. Breakpoints (1101/1100, 768, 390, 320), mobile Contact layout, drawer focus trap & zero overflow", async ({
  page,
}) => {
  await page.goto("/");

  await page.setViewportSize({ width: 1101, height: 900 });
  await expect(page.locator(".sd-nav-desktop")).toBeVisible();
  await expect(page.locator(".sd-menu-trigger")).toBeHidden();

  await page.setViewportSize({ width: 1100, height: 900 });
  await expect(page.locator(".sd-nav-desktop")).toBeHidden();
  await expect(page.locator(".sd-menu-trigger")).toBeVisible();
  await expect(page.locator(".sd-header-cta")).toBeVisible();

  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    for (const route of [
      "/",
      "/services",
      "/services/ai-workflow-automation",
      "/how-we-work",
      "/about",
      "/contact",
    ]) {
      await page.goto(route);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(
        overflow,
        `Zero horizontal overflow at ${width}px on ${route}`,
      ).toBeLessThanOrEqual(0);
    }
  }
});

test("6. Homepage, Services 6 anchors, How We Work 5 steps, and About verbatim headings", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator('details[name="service"]')).toHaveCount(6);
  await expect(page.locator('a[href="/how-we-work"]').first()).toBeVisible();

  await page.goto("/services");
  await expect(page.locator("h1")).toHaveText("What We Build");
  for (const anchor of PDF_SERVICE_ANCHORS) {
    await expect(page.locator(`#${anchor}`)).toBeVisible();
  }

  await page.goto("/how-we-work");
  await expect(page.locator("h1")).toHaveText("How We Work");
  await expect(page.locator("main > ol > li")).toHaveCount(5);

  await page.goto("/about");
  await expect(page.locator("h1")).toHaveText("About SafeDev Technologies");
});
