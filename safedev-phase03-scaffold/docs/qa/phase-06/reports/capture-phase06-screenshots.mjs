#!/usr/bin/env node
/**
 * SafeDev Phase 06 Final Browser Sign-Off — Unsandboxed Mac Capture & Metrics Runner
 * Run on the unsandboxed macOS host (outside the Mach-port-restricted sandbox)
 * with port 7000 free:
 *
 *   node docs/qa/phase-06/reports/capture-phase06-screenshots.mjs --start-server
 *
 * Outputs:
 *   - docs/qa/phase-06/screenshots/*.png
 *   - docs/qa/phase-06/reports/phase06-final-browser-metrics.json
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";

const BASE_URL = "http://localhost:7000";
const OUT_DIR = path.resolve(process.cwd(), "docs/qa/phase-06/screenshots");
const METRICS_FILE = path.resolve(
  process.cwd(),
  "docs/qa/phase-06/reports/phase06-final-browser-metrics.json",
);
const START_SERVER = process.argv.includes("--start-server");

const VIEWPORTS = [
  { label: "desktop-1440x900", width: 1440, height: 900 },
  { label: "laptop-1100x800", width: 1100, height: 800 },
  { label: "tablet-768x1024", width: 768, height: 1024 },
  { label: "mobile-390x844", width: 390, height: 844 },
  { label: "small-mobile-320x720", width: 320, height: 720 },
];

const ROUTES = [
  { slug: "home", route: "/" },
  { slug: "services", route: "/services" },
  { slug: "how-we-work", route: "/how-we-work" },
  { slug: "about", route: "/about" },
  { slug: "contact", route: "/contact" },
  { slug: "service-ai-detail", route: "/services/ai-workflow-automation" },
];

const SERVICE_ANCHORS = [
  "custom-software-development",
  "web-application-development",
  "mobile-app-development",
  "ai-automation-solutions",
  "saas-digital-product-development",
  "api-integration-cloud-solutions",
];

async function waitForServer(timeoutMs = 30_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(`${BASE_URL}/`);
      if (r.status === 200) return true;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  return false;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  let server = null;

  try {
    if (START_SERVER) {
      server = spawn(
        "npm",
        ["run", "start", "--", "-H", "localhost", "-p", "7000"],
        { stdio: ["ignore", "pipe", "pipe"] },
      );
      if (!(await waitForServer())) {
        throw new Error(
          "Next.js production server did not become ready on port 7000",
        );
      }
    } else if (!(await waitForServer(3000))) {
      throw new Error(
        "Start server first with `npm run start -- -H localhost -p 7000` or pass --start-server",
      );
    }

    const browser = await chromium.launch({ headless: true });
    const overflowResults = [];
    const anchorMeasurements = [];
    let touchTargetMetrics = null;

    try {
      const browserVersion = browser.version();

      // 1. All 5 viewports x 6 representative routes + overflow check
      for (const vp of VIEWPORTS) {
        const ctx = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
        });
        const page = await ctx.newPage();
        for (const r of ROUTES) {
          await page.goto(`${BASE_URL}${r.route}`, { waitUntil: "networkidle" });
          const overflowPx = await page.evaluate(
            () =>
              document.documentElement.scrollWidth -
              document.documentElement.clientWidth,
          );
          overflowResults.push({
            viewport: vp.label,
            route: r.route,
            overflowPx,
          });
          await page.screenshot({
            path: path.join(OUT_DIR, `${r.slug}-${vp.label}.png`),
            fullPage: true,
          });
        }
        await ctx.close();
      }

      // 2. QA-06-01: All 6 /services#... anchor landing bounding rects (desktop 1440x900 & mobile 390x844)
      for (const vp of [
        { label: "desktop-1440x900", width: 1440, height: 900 },
        { label: "mobile-390x844", width: 390, height: 844 },
      ]) {
        const ctx = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          reducedMotion: "reduce",
        });
        const page = await ctx.newPage();
        for (const anchor of SERVICE_ANCHORS) {
          await page.goto(`${BASE_URL}/services#${anchor}`, {
            waitUntil: "networkidle",
          });
          const m = await page.evaluate((id) => {
            const header = document.querySelector("header.sd-header");
            const section = document.getElementById(id);
            const heading = section?.querySelector("h2");
            const headerBottom = header
              ? Number(header.getBoundingClientRect().bottom.toFixed(1))
              : 0;
            const targetTop = section
              ? Number(section.getBoundingClientRect().top.toFixed(1))
              : null;
            const headingTop = heading
              ? Number(heading.getBoundingClientRect().top.toFixed(1))
              : null;
            return {
              headerBottom,
              targetTop,
              headingTop,
              visibleGap:
                headingTop !== null
                  ? Number((headingTop - headerBottom).toFixed(1))
                  : null,
              scrollY: Number(window.scrollY.toFixed(1)),
            };
          }, anchor);
          anchorMeasurements.push({ viewport: vp.label, anchor, ...m });
          if (anchor === "ai-automation-solutions") {
            await page.screenshot({
              path: path.join(
                OUT_DIR,
                `anchor-ai-automation-${vp.label}.png`,
              ),
              fullPage: false,
            });
          }
        }
        await ctx.close();
      }

      // 3. QA-06-02 touch target heights + interactive captures (mobile 390x844)
      const mobileCtx = await browser.newContext({
        viewport: { width: 390, height: 844 },
      });
      const page = await mobileCtx.newPage();

      await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
      const footerLinkHeights = await page.evaluate(() =>
        Array.from(document.querySelectorAll(".sd-footer-list a")).map((el) => ({
          text: el.textContent?.trim() || "",
          height: Number(el.getBoundingClientRect().height.toFixed(1)),
        })),
      );
      await page.locator("footer.sd-footer").scrollIntoViewIfNeeded();
      await page.screenshot({
        path: path.join(OUT_DIR, "qa0602-footer-touch-targets-390x844.png"),
        fullPage: false,
      });

      await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
      await page.locator('details[name="service"]').nth(3).locator("summary").click();
      await page.screenshot({
        path: path.join(OUT_DIR, "interaction-home-accordion-expanded-390x844.png"),
        fullPage: false,
      });

      await page.locator(".sd-menu-trigger").click();
      await page.locator("#mobile-nav-drawer").waitFor({ state: "visible" });
      await page.screenshot({
        path: path.join(OUT_DIR, "interaction-mobile-drawer-open-390x844.png"),
        fullPage: false,
      });

      await page.goto(`${BASE_URL}/contact?service=ai-workflow-automation`, {
        waitUntil: "networkidle",
      });
      const switchBtnHeight = await page
        .getByRole("button", { name: "Switch to general inquiry" })
        .evaluate((el) => Number(el.getBoundingClientRect().height.toFixed(1)));
      await page.getByRole("button", { name: "Send Message" }).click();
      await page.locator('[role="alert"]').waitFor({ state: "visible" });
      await page.screenshot({
        path: path.join(OUT_DIR, "interaction-contact-validation-390x844.png"),
        fullPage: false,
      });

      touchTargetMetrics = {
        footerMinHeightPx: Math.min(...footerLinkHeights.map((l) => l.height)),
        footerAllAtLeast44px: footerLinkHeights.every((l) => l.height >= 44),
        footerLinkHeights,
        switchGeneralInquiryHeightPx: switchBtnHeight,
        switchAtLeast44px: switchBtnHeight >= 44,
      };

      await mobileCtx.close();

      fs.writeFileSync(
        METRICS_FILE,
        `${JSON.stringify(
          {
            executedAt: new Date().toISOString(),
            browser: `chromium ${browserVersion}`,
            baseUrl: BASE_URL,
            maxOverflowPx: Math.max(...overflowResults.map((r) => r.overflowPx)),
            anchorMeasurements,
            touchTargetMetrics,
          },
          null,
          2,
        )}\n`,
      );
      console.log(`Captured Phase 06 screenshots to ${OUT_DIR} and metrics to ${METRICS_FILE}`);
    } finally {
      await browser.close();
    }
  } finally {
    if (server) server.kill("SIGTERM");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
