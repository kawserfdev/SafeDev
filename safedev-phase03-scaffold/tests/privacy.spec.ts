import { expect, test } from "@playwright/test";

const VIEWPORTS = [320, 390, 768, 1100, 1440] as const;

test("Privacy route HTTP/SSR, metadata noindex/nofollow, zero cookies/storage, and inactive routes", async ({
  request,
}) => {
  const res = await request.get("/privacy");
  expect(res.status()).toBe(200);
  expect(res.headers()["x-powered-by"]).toBeUndefined();

  const html = await res.text();
  expect(html).toContain(
    "<title>Privacy Policy (Review Draft) | SafeDev Technologies</title>",
  );
  expect(html).toMatch(/<meta[^>]+name="robots"[^>]+content="noindex,\s*nofollow"/i);
  expect(html).toContain("REVIEW-ONLY DRAFT");

  for (const inactivePath of [
    "/work",
    "/insights",
    "/pricing",
    "/robots.txt",
    "/sitemap.xml",
  ]) {
    const r = await request.get(inactivePath);
    expect(r.status(), `${inactivePath} must remain HTTP 404`).toBe(404);
  }

  // Verify zero Set-Cookie header on /privacy
  expect(res.headers()["set-cookie"]).toBeUndefined();

  // Verify semantic HTML structure in SSR output: single h1, 14 TOC anchors -> 14 matching section IDs
  const h1Matches = html.match(/<h1\b[^>]*>/gi) ?? [];
  expect(h1Matches.length).toBe(1);

  const tocAnchorMatches = Array.from(
    html.matchAll(/href="#([a-z0-9-]+)"/gi),
    (m) => m[1],
  ).filter((id): id is string => !!id && id !== "main-content");
  expect(tocAnchorMatches.length).toBe(14);
  for (const id of tocAnchorMatches) {
    expect(html, `Section id="${id}" must exist in SSR HTML`).toContain(
      `id="${id}"`,
    );
  }

  // Verify all internal links found on /privacy return HTTP 200
  const internalLinks = Array.from(
    new Set(
      Array.from(html.matchAll(/href="(\/[^"#]*)/gi), (m) => m[1] || "/"),
    ),
  );
  for (const href of internalLinks) {
    const r = await request.get(href);
    expect(r.status(), `Internal link ${href} must return HTTP 200`).toBe(200);
  }
});

test("Privacy route responsive checks at 320, 390, 768, 1100, and 1440px with zero overflow and no gradients", async ({
  page,
}) => {
  for (const width of VIEWPORTS) {
    await page.setViewportSize({ width, height: 844 });
    const res = await page.goto("/privacy", { waitUntil: "networkidle" });
    expect(res?.status()).toBe(200);

    const metrics = await page.evaluate(() => ({
      overflow:
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
      h1Count: document.querySelectorAll("h1").length,
      hasGradients: Array.from(
        document.querySelectorAll("section, article, nav, div"),
      ).some((el) => getComputedStyle(el).backgroundImage.includes("gradient")),
      bodyBg: getComputedStyle(document.body).backgroundColor,
    }));

    expect(metrics.overflow, `Zero horizontal overflow at ${width}px`).toBeLessThanOrEqual(0);
    expect(metrics.h1Count, `Single h1 at ${width}px`).toBe(1);
    expect(metrics.hasGradients, `Zero gradients at ${width}px`).toBe(false);
    expect(metrics.bodyBg).toBe("rgb(30, 30, 30)");
  }
});

test("Privacy route keyboard navigation, semantic accessibility, TOC targets, and internal links", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/privacy", { waitUntil: "networkidle" });

  // Semantic heading hierarchy & landmarks
  const audit = await page.evaluate(() => {
    const levels = Array.from(
      document.querySelectorAll("main h1, main h2, main h3, main h4"),
    ).map((el) => Number(el.tagName.slice(1)));
    let skippedLevel = false;
    for (let i = 1; i < levels.length; i += 1) {
      const curr = levels[i];
      const prev = levels[i - 1];
      if (curr !== undefined && prev !== undefined && curr > prev + 1) {
        skippedLevel = true;
      }
    }

    const tocLinks = Array.from(
      document.querySelectorAll(
        'nav[aria-label="Privacy Policy sections"] a[href^="#"]',
      ),
    ).map((a) => {
      const href = a.getAttribute("href") ?? "";
      return {
        href,
        targetExists: !!document.querySelector(href),
        height: a.getBoundingClientRect().height,
      };
    });

    const internalHrefs = Array.from(
      new Set(
        Array.from(document.querySelectorAll('a[href^="/"]')).map(
          (a) => (a.getAttribute("href") || "").split("#")[0] || "/",
        ),
      ),
    );

    return {
      headingCount: levels.length,
      skippedLevel,
      tocCount: tocLinks.length,
      allTocTargetsExist: tocLinks.every((t) => t.targetExists),
      allTocTouchTargetsOk: tocLinks.every((t) => t.height >= 44),
      internalHrefs,
      robotsMeta:
        document.querySelector('meta[name="robots"]')?.getAttribute("content") ??
        "",
      cookiesLength: document.cookie.length,
      localStorageLength: window.localStorage.length,
      sessionStorageLength: window.sessionStorage.length,
      breadcrumbCurrent:
        document
          .querySelector('nav[aria-label="Breadcrumb"] [aria-current="page"]')
          ?.textContent?.trim() ?? "",
    };
  });

  expect(audit.skippedLevel).toBe(false);
  expect(audit.tocCount).toBe(14);
  expect(audit.allTocTargetsExist).toBe(true);
  expect(audit.allTocTouchTargetsOk).toBe(true);
  expect(audit.robotsMeta).toMatch(/noindex,\s*nofollow/i);
  expect(audit.cookiesLength).toBe(0);
  expect(audit.localStorageLength).toBe(0);
  expect(audit.sessionStorageLength).toBe(0);
  expect(audit.breadcrumbCurrent).toBe("Privacy Policy");

  // Verify every internal link resolves HTTP 200
  for (const href of audit.internalHrefs) {
    const r = await page.request.get(href);
    expect(r.status(), `Internal link ${href} must return HTTP 200`).toBe(200);
  }

  // Keyboard navigation: Tab -> Skip link -> Enter -> #main-content -> Tab -> Breadcrumb Home link
  await page.keyboard.press("Tab");
  await expect(page.locator(".sd-skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  await page.keyboard.press("Tab");
  const focusedHref = await page.evaluate(
    () => document.activeElement?.getAttribute("href") ?? "",
  );
  expect(focusedHref).toBe("/");
});
