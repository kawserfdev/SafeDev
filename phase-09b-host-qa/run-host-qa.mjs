#!/usr/bin/env node
/**
 * SafeDev Technologies — Phase 09B Unsandboxed Mac Host QA Runner
 *
 * Lives OUTSIDE the hashed scaffold tree so 09A_candidate_manifest.sha256 stays unchanged.
 * Uses the scaffold's already-installed Playwright package (zero extra dependencies).
 *
 * Usage:
 *   # Dry-run (verifies paths, manifest, Playwright resolution & planned outputs without launching a browser):
 *   node /Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/run-host-qa.mjs --dry-run
 *
 *   # Execute full host QA against an already-running http://localhost:7000 server:
 *   node /Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/run-host-qa.mjs
 *
 *   # Or let this runner start and cleanly stop ONLY its own Next.js server on port 7000:
 *   node /Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/run-host-qa.mjs --start-server
 */

import { spawn, spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const DEFAULT_SCAFFOLD =
  "/Users/mhl/Documents/Personal/SafeDev/safedev-phase03-scaffold";
const DEFAULT_EVIDENCE =
  "/Users/mhl/Documents/Personal/SafeDev/phase-09b-host-qa/evidence";
const DEFAULT_MANIFEST =
  "/Users/mhl/Documents/Personal/SafeDev/09A_candidate_manifest.sha256";
const EXPECTED_MANIFEST_SHA256 =
  "da34b84aa429679d07395334a18994b0a8aebe7b7bdd41229cfe1f732a8ffc4d";
const DEFAULT_BASE_URL = "http://localhost:7000";

const SERVICES_ANCHORS = [
  "custom-software-development",
  "web-application-development",
  "mobile-app-development",
  "ai-automation-solutions",
  "saas-digital-product-development",
  "api-integration-cloud-solutions",
];

const OBS01_VIEWPORTS = [
  { label: "desktop-1440x900", width: 1440, height: 900 },
  { label: "tablet-768x1024", width: 768, height: 1024 },
  { label: "header-441x844", width: 441, height: 844 },
  { label: "header-440x844", width: 440, height: 844 },
  { label: "mobile-390x844", width: 390, height: 844 },
  { label: "floor-320x844", width: 320, height: 844 },
];

const VISUAL_ROUTES = [
  { slug: "home", route: "/" },
  { slug: "services", route: "/services" },
  { slug: "service-ai-detail", route: "/services/ai-workflow-automation" },
  { slug: "how-we-work", route: "/how-we-work" },
  { slug: "about", route: "/about" },
  { slug: "contact", route: "/contact" },
];

const VISUAL_VIEWPORTS = [
  { label: "1440x900", width: 1440, height: 900 },
  { label: "768x1024", width: 768, height: 1024 },
  { label: "390x844", width: 390, height: 844 },
];

function parseArgs(argv) {
  const opts = {
    scaffold: DEFAULT_SCAFFOLD,
    evidence: DEFAULT_EVIDENCE,
    manifest: DEFAULT_MANIFEST,
    baseUrl: DEFAULT_BASE_URL,
    startServer: false,
    dryRun: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--scaffold" && argv[i + 1]) opts.scaffold = path.resolve(argv[++i]);
    else if (arg === "--evidence" && argv[i + 1]) opts.evidence = path.resolve(argv[++i]);
    else if (arg === "--manifest" && argv[i + 1]) opts.manifest = path.resolve(argv[++i]);
    else if (arg === "--base-url" && argv[i + 1]) opts.baseUrl = argv[++i].replace(/\/+$/, "");
    else if (arg === "--start-server") opts.startServer = true;
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--help" || arg === "-h") {
      console.log(
        "Usage: node run-host-qa.mjs [--scaffold DIR] [--evidence DIR] [--manifest FILE] [--base-url URL] [--start-server] [--dry-run]",
      );
      process.exit(0);
    }
  }
  return opts;
}

function assertOutsideScaffold(scaffoldDir, targetDir) {
  const rel = path.relative(scaffoldDir, targetDir);
  if (!rel || (!rel.startsWith("..") && !path.isAbsolute(rel))) {
    throw new Error(
      `Refusing to write evidence inside hashed scaffold tree: ${targetDir}`,
    );
  }
}

function sha256File(filePath) {
  const hash = crypto.createHash("sha256");
  hash.update(fs.readFileSync(filePath));
  return hash.digest("hex");
}

function verifyManifest(scaffoldDir, manifestPath) {
  if (!fs.existsSync(manifestPath)) {
    return { ok: false, reason: `Manifest not found: ${manifestPath}` };
  }
  const actualManifestSha = sha256File(manifestPath);
  const check = spawnSync("shasum", ["-a", "256", "-c", manifestPath], {
    cwd: scaffoldDir,
    encoding: "utf8",
  });
  const okCount = (check.stdout || "")
    .split("\n")
    .filter((line) => line.endsWith(": OK")).length;
  return {
    ok: check.status === 0,
    manifestSha256: actualManifestSha,
    matchesExpectedPhase09A: actualManifestSha === EXPECTED_MANIFEST_SHA256,
    verifiedFiles: okCount,
    stderr: check.stderr?.trim() || "",
  };
}

function loadPlaywrightFromScaffold(scaffoldDir) {
  const req = createRequire(path.join(scaffoldDir, "package.json"));
  const pw = req("@playwright/test");
  const pkg = req("@playwright/test/package.json");
  return { chromium: pw.chromium, playwrightVersion: pkg.version };
}

async function waitForServer(baseUrl, timeoutMs = 30_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${baseUrl}/`);
      if (res.status === 200) return true;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  return false;
}

async function settleScroll(page) {
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        let lastY = window.scrollY;
        let stableFrames = 0;
        let frames = 0;
        function tick() {
          frames += 1;
          if (Math.abs(window.scrollY - lastY) < 0.5) stableFrames += 1;
          else {
            stableFrames = 0;
            lastY = window.scrollY;
          }
          if (stableFrames >= 6 || frames >= 60) resolve();
          else requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }),
  );
}

function classifyObs01({ visibleGap, atScrollLimit }) {
  if (visibleGap === null || Number.isNaN(visibleGap)) return "inconclusive";
  if (visibleGap < 0) return "obscured";
  if (atScrollLimit && visibleGap > 120) return "inconclusive";
  if (visibleGap > 120) return "excessive gap";
  if (visibleGap < 8) return "obscured";
  return "acceptable";
}

async function measureAnchorGap(page, targetSelector, headingSelector) {
  return page.evaluate(
    ({ targetSel, headingSel }) => {
      const header = document.querySelector("header.sd-header");
      const target = document.querySelector(targetSel);
      const heading = headingSel
        ? document.querySelector(headingSel)
        : target?.querySelector("h1, h2, h3") ?? target;
      const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
      const headingTop = heading ? heading.getBoundingClientRect().top : null;
      const targetTop = target ? target.getBoundingClientRect().top : null;
      const maxScrollY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const atScrollLimit = window.scrollY >= maxScrollY - 2;
      const visibleGap =
        headingTop !== null ? Number((headingTop - headerBottom).toFixed(1)) : null;
      return {
        headerBottom: Number(headerBottom.toFixed(1)),
        targetTop: targetTop !== null ? Number(targetTop.toFixed(1)) : null,
        headingTop: headingTop !== null ? Number(headingTop.toFixed(1)) : null,
        visibleGap,
        scrollY: Number(window.scrollY.toFixed(1)),
        maxScrollY: Number(maxScrollY.toFixed(1)),
        atScrollLimit,
      };
    },
    { targetSel: targetSelector, headingSel: headingSelector },
  );
}

async function runDrawerAcceptance(browser, baseUrl, screenshotDir, reducedMotion) {
  const modeLabel = reducedMotion ? "reduced-motion" : "normal";
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    reducedMotion: reducedMotion ? "reduce" : "no-preference",
  });
  const page = await context.newPage();
  const checks = [];
  const record = (name, pass, detail) => checks.push({ name, pass, detail });

  try {
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });

    // Open drawer using keyboard on trigger
    const trigger = page.locator(".sd-menu-trigger");
    await trigger.focus();
    await page.keyboard.press("Enter");
    const drawer = page.locator("#mobile-nav-drawer");
    await drawer.waitFor({ state: "visible", timeout: 5000 });

    const meta = await drawer.evaluate((el) => {
      const labelledBy = el.getAttribute("aria-labelledby");
      const titleEl = labelledBy ? document.getElementById(labelledBy) : null;
      return {
        role: el.getAttribute("role"),
        ariaModal: el.getAttribute("aria-modal"),
        accessibleName: titleEl?.textContent?.trim() || "",
        activeClass: document.activeElement?.className || "",
        bodyOverflow: document.body.style.overflow,
      };
    });
    record(
      `[${modeLabel}] Open via keyboard, accessible name & initial focus`,
      meta.role === "dialog" &&
        meta.ariaModal === "true" &&
        meta.accessibleName === "SafeDev Technologies" &&
        meta.activeClass.includes("sd-drawer-close") &&
        meta.bodyOverflow === "hidden",
      meta,
    );

    if (!reducedMotion) {
      await page.screenshot({
        path: path.join(screenshotDir, "drawer-open-390x844.png"),
        fullPage: false,
      });
    }

    // Shift+Tab from first focusable wraps to last inside drawer
    await page.keyboard.press("Shift+Tab");
    const afterShiftTab = await page.evaluate(() => ({
      insideDrawer: Boolean(document.activeElement?.closest("#mobile-nav-drawer")),
      text: document.activeElement?.textContent?.trim() || "",
    }));
    record(
      `[${modeLabel}] Shift+Tab wraps inside drawer`,
      afterShiftTab.insideDrawer,
      afterShiftTab,
    );

    // Tab from last focusable wraps back to first (.sd-drawer-close)
    await page.keyboard.press("Tab");
    const afterTab = await page.evaluate(() => ({
      insideDrawer: Boolean(document.activeElement?.closest("#mobile-nav-drawer")),
      activeClass: document.activeElement?.className || "",
    }));
    record(
      `[${modeLabel}] Tab wraps back to first focusable inside drawer`,
      afterTab.insideDrawer && afterTab.activeClass.includes("sd-drawer-close"),
      afterTab,
    );

    // Escape closes drawer, returns focus to visible trigger, restores scroll
    await page.keyboard.press("Escape");
    await drawer.waitFor({ state: "hidden", timeout: 5000 });
    const afterEscape = await page.evaluate(() => {
      const trig = document.querySelector(".sd-menu-trigger");
      window.scrollTo({ top: 200, behavior: "instant" });
      return {
        focusedTrigger: document.activeElement === trig,
        triggerVisible: trig ? trig.offsetParent !== null : false,
        bodyOverflow: document.body.style.overflow,
        scrolledY: window.scrollY,
      };
    });
    record(
      `[${modeLabel}] Escape restores focus to visible trigger & releases scroll lock`,
      afterEscape.focusedTrigger &&
        afterEscape.triggerVisible &&
        afterEscape.bodyOverflow !== "hidden" &&
        afterEscape.scrolledY > 0,
      afterEscape,
    );

    // Reopen and navigate from drawer link -> /services
    await page.evaluate(() => window.scrollTo(0, 0));
    await trigger.focus();
    await page.keyboard.press("Enter");
    await drawer.waitFor({ state: "visible", timeout: 5000 });
    await drawer.locator('a[href="/services"]').click();
    await page.waitForURL(/\/services$/, { timeout: 5000 });
    const afterNav = await page.evaluate(() => {
      window.scrollTo({ top: 180, behavior: "instant" });
      return {
        pathname: window.location.pathname,
        drawerPresent: Boolean(document.querySelector("#mobile-nav-drawer")),
        bodyOverflow: document.body.style.overflow,
        scrolledY: window.scrollY,
      };
    });
    record(
      `[${modeLabel}] Drawer link navigates to /services & releases scroll lock`,
      afterNav.pathname === "/services" &&
        !afterNav.drawerPresent &&
        afterNav.bodyOverflow !== "hidden" &&
        afterNav.scrolledY > 0,
      afterNav,
    );

    // Reopen drawer on /services and resize across 1100 -> 1101 px
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator(".sd-menu-trigger").focus();
    await page.keyboard.press("Enter");
    await drawer.waitFor({ state: "visible", timeout: 5000 });
    const activeLinkState = await drawer
      .locator('a[href="/services"]')
      .getAttribute("aria-current");
    record(
      `[${modeLabel}] Active route marked aria-current="page" in drawer`,
      activeLinkState === "page",
      { ariaCurrent: activeLinkState },
    );

    await page.setViewportSize({ width: 1100, height: 844 });
    await page.waitForTimeout(100);
    await page.setViewportSize({ width: 1101, height: 844 });
    await page.waitForTimeout(200);

    const afterResize = await page.evaluate(() => {
      const trig = document.querySelector(".sd-menu-trigger");
      window.scrollTo({ top: 160, behavior: "instant" });
      return {
        drawerPresent: Boolean(document.querySelector("#mobile-nav-drawer")),
        focusedHiddenTrigger:
          document.activeElement === trig && trig?.offsetParent === null,
        bodyOverflow: document.body.style.overflow,
        scrolledY: window.scrollY,
      };
    });
    record(
      `[${modeLabel}] Resize across 1100/1101px does not focus hidden trigger & restores scrolling`,
      !afterResize.drawerPresent &&
        !afterResize.focusedHiddenTrigger &&
        afterResize.bodyOverflow !== "hidden" &&
        afterResize.scrolledY > 0,
      afterResize,
    );
  } finally {
    await context.close();
  }

  return { mode: modeLabel, checks, passed: checks.every((c) => c.pass) };
}

async function runObs01Matrix(browser, baseUrl) {
  const rows = [];

  for (const reducedMotion of [false, true]) {
    const motionMode = reducedMotion ? "reduced-motion-diagnostic" : "normal";
    for (const vp of OBS01_VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: 1,
        reducedMotion: reducedMotion ? "reduce" : "no-preference",
      });
      const page = await context.newPage();

      try {
        // 1. Home Skip Link (#main-content)
        await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
        await page.keyboard.press("Tab");
        await page.keyboard.press("Enter");
        await settleScroll(page);
        const skipM = await measureAnchorGap(page, "#main-content", "#home-hero-title");
        rows.push({
          motionMode,
          viewport: vp.label,
          journey: "Home skip-link -> #main-content",
          classification: classifyObs01(skipM),
          ...skipM,
        });

        // 2. Home #what-we-build (in-page click)
        await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
        await page.locator('a[href="#what-we-build"]').first().click();
        await settleScroll(page);
        const wwbClick = await measureAnchorGap(page, "#what-we-build", "#home-services-title");
        rows.push({
          motionMode,
          viewport: vp.label,
          journey: "Home click -> #what-we-build",
          classification: classifyObs01(wwbClick),
          ...wwbClick,
        });

        // 3. Home #what-we-build (direct hash load)
        await page.goto(`${baseUrl}/#what-we-build`, { waitUntil: "networkidle" });
        await settleScroll(page);
        const wwbDirect = await measureAnchorGap(page, "#what-we-build", "#home-services-title");
        rows.push({
          motionMode,
          viewport: vp.label,
          journey: "Direct load -> /#what-we-build",
          classification: classifyObs01(wwbDirect),
          ...wwbDirect,
        });

        // 4. Home #how-we-work (direct hash load)
        await page.goto(`${baseUrl}/#how-we-work`, { waitUntil: "networkidle" });
        await settleScroll(page);
        const hwwDirect = await measureAnchorGap(page, "#how-we-work", "#home-commitments-title");
        rows.push({
          motionMode,
          viewport: vp.label,
          journey: "Direct load -> /#how-we-work",
          classification: classifyObs01(hwwDirect),
          ...hwwDirect,
        });

        // 5. All 6 /services#... direct hash loads
        for (const anchor of SERVICES_ANCHORS) {
          await page.goto(`${baseUrl}/services#${anchor}`, {
            waitUntil: "networkidle",
          });
          await settleScroll(page);
          const m = await measureAnchorGap(page, `#${anchor}`, `#${anchor} h2`);
          rows.push({
            motionMode,
            viewport: vp.label,
            journey: `Direct load -> /services#${anchor}`,
            classification: classifyObs01(m),
            ...m,
          });
        }
      } finally {
        await context.close();
      }
    }
  }

  return rows;
}

async function runVisualBaselines(browser, baseUrl, screenshotDir, browserVersion) {
  const captures = [];

  for (const vp of VISUAL_VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: vp.width <= 768 ? 2 : 1,
    });
    const page = await context.newPage();
    try {
      for (const item of VISUAL_ROUTES) {
        await page.goto(`${baseUrl}${item.route}`, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        const filename = `baseline-${item.slug}-${vp.label}.png`;
        await page.screenshot({
          path: path.join(screenshotDir, filename),
          fullPage: true,
        });
        captures.push({
          label: "candidate-baseline",
          browser: `chromium ${browserVersion}`,
          route: item.route,
          viewport: vp.label,
          deviceScaleFactor: vp.width <= 768 ? 2 : 1,
          uiState: "default",
          horizontalOverflowPx: overflow,
          file: filename,
        });
      }
    } finally {
      await context.close();
    }
  }

  // Representative 320px floor captures (Home & Contact)
  {
    const context = await browser.newContext({
      viewport: { width: 320, height: 844 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    try {
      for (const item of [
        { slug: "home", route: "/" },
        { slug: "contact", route: "/contact" },
      ]) {
        await page.goto(`${baseUrl}${item.route}`, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        const filename = `baseline-${item.slug}-320x844.png`;
        await page.screenshot({
          path: path.join(screenshotDir, filename),
          fullPage: true,
        });
        captures.push({
          label: "candidate-baseline",
          browser: `chromium ${browserVersion}`,
          route: item.route,
          viewport: "320x844",
          deviceScaleFactor: 2,
          uiState: "320px-floor",
          horizontalOverflowPx: overflow,
          file: filename,
        });
      }
    } finally {
      await context.close();
    }
  }

  // Reduced-motion comparison capture on Home (1440x900)
  {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    try {
      await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
      const filename = "baseline-home-1440x900-reduced-motion.png";
      await page.screenshot({
        path: path.join(screenshotDir, filename),
        fullPage: false,
      });
      captures.push({
        label: "candidate-baseline",
        browser: `chromium ${browserVersion}`,
        route: "/",
        viewport: "1440x900",
        deviceScaleFactor: 1,
        uiState: "prefers-reduced-motion: reduce",
        horizontalOverflowPx: 0,
        file: filename,
      });
    } finally {
      await context.close();
    }
  }

  // Contact validation + visible first-invalid focus + fixed-header overlap check (390x844)
  {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    try {
      await page.goto(`${baseUrl}/contact`, { waitUntil: "networkidle" });
      await page.getByRole("button", { name: "Send Message" }).click();
      await page.locator('[role="alert"]').waitFor({ state: "visible" });
      const focusMetrics = await page.evaluate(() => {
        const header = document.querySelector("header.sd-header");
        const active = document.activeElement;
        const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
        const activeTop = active ? active.getBoundingClientRect().top : null;
        return {
          activeId: active?.id || "",
          headerBottom: Number(headerBottom.toFixed(1)),
          activeTop: activeTop !== null ? Number(activeTop.toFixed(1)) : null,
          clearOfHeader: activeTop !== null ? activeTop >= headerBottom : false,
        };
      });
      const filename = "baseline-contact-validation-focus-390x844.png";
      await page.screenshot({
        path: path.join(screenshotDir, filename),
        fullPage: false,
      });
      captures.push({
        label: "candidate-baseline",
        browser: `chromium ${browserVersion}`,
        route: "/contact",
        viewport: "390x844",
        deviceScaleFactor: 2,
        uiState: "validation-error-first-invalid-focus",
        focusMetrics,
        file: filename,
      });
    } finally {
      await context.close();
    }
  }

  return captures;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  assertOutsideScaffold(opts.scaffold, opts.evidence);

  const manifestStatus = verifyManifest(opts.scaffold, opts.manifest);
  const { chromium, playwrightVersion } = loadPlaywrightFromScaffold(opts.scaffold);

  const plan = {
    scaffold: opts.scaffold,
    evidenceDir: opts.evidence,
    baseUrl: opts.baseUrl,
    playwrightVersion,
    nodeVersion: process.version,
    manifestStatus,
    plannedOutputs: [
      path.join(opts.evidence, "host-qa-results.json"),
      path.join(opts.evidence, "obs01-measurements.json"),
      path.join(opts.evidence, "screenshots/"),
    ],
  };

  if (opts.dryRun) {
    console.log(JSON.stringify({ mode: "dry-run", status: "READY", ...plan }, null, 2));
    if (!manifestStatus.ok) {
      process.exitCode = 1;
    }
    return;
  }

  if (!manifestStatus.ok) {
    throw new Error(
      `Manifest checksum verification failed before host QA run: ${manifestStatus.stderr || manifestStatus.reason}`,
    );
  }

  const screenshotDir = path.join(opts.evidence, "screenshots");
  fs.mkdirSync(screenshotDir, { recursive: true });

  let ownedServer = null;
  try {
    if (opts.startServer) {
      const alreadyRunning = await waitForServer(opts.baseUrl, 1200);
      if (alreadyRunning) {
        throw new Error(
          `Port/URL ${opts.baseUrl} is already responding. Stop existing server or omit --start-server.`,
        );
      }
      ownedServer = spawn(
        "npm",
        ["run", "start", "--", "-H", "localhost", "-p", "7000"],
        {
          cwd: opts.scaffold,
          stdio: ["ignore", "pipe", "pipe"],
          env: { ...process.env, PATH: `/opt/homebrew/bin:/usr/local/bin:${process.env.PATH || ""}` },
        },
      );
      const ready = await waitForServer(opts.baseUrl, 30_000);
      if (!ready) {
        throw new Error(`Owned Next.js server did not become ready at ${opts.baseUrl}`);
      }
    } else {
      const ready = await waitForServer(opts.baseUrl, 3_000);
      if (!ready) {
        throw new Error(
          `No server responding at ${opts.baseUrl}. Start with 'npm run start -- -H localhost -p 7000' or pass --start-server.`,
        );
      }
    }

    const browser = await chromium.launch({ headless: true });
    try {
      const browserVersion = browser.version();
      const drawerNormal = await runDrawerAcceptance(
        browser,
        opts.baseUrl,
        screenshotDir,
        false,
      );
      const drawerReduced = await runDrawerAcceptance(
        browser,
        opts.baseUrl,
        screenshotDir,
        true,
      );
      const obs01Rows = await runObs01Matrix(browser, opts.baseUrl);
      const visualCaptures = await runVisualBaselines(
        browser,
        opts.baseUrl,
        screenshotDir,
        browserVersion,
      );

      const obs01Summary = obs01Rows.reduce((acc, row) => {
        acc[row.classification] = (acc[row.classification] || 0) + 1;
        return acc;
      }, {});

      const summary = {
        executedAt: new Date().toISOString(),
        browser: `chromium ${browserVersion}`,
        playwrightVersion,
        nodeVersion: process.version,
        baseUrl: opts.baseUrl,
        manifestStatus,
        drawer: {
          normal: drawerNormal,
          reducedMotion: drawerReduced,
          allPassed: drawerNormal.passed && drawerReduced.passed,
        },
        obs01: {
          totalMeasurements: obs01Rows.length,
          classificationCounts: obs01Summary,
        },
        visualBaselines: {
          totalScreenshots: visualCaptures.length,
          captures: visualCaptures,
        },
      };

      fs.writeFileSync(
        path.join(opts.evidence, "obs01-measurements.json"),
        `${JSON.stringify(obs01Rows, null, 2)}\n`,
      );
      fs.writeFileSync(
        path.join(opts.evidence, "host-qa-results.json"),
        `${JSON.stringify(summary, null, 2)}\n`,
      );

      console.log(
        JSON.stringify(
          {
            status: "COMPLETED",
            drawerAllPassed: summary.drawer.allPassed,
            obs01ClassificationCounts: obs01Summary,
            screenshotsCaptured: visualCaptures.length,
            resultsFile: path.join(opts.evidence, "host-qa-results.json"),
            obs01File: path.join(opts.evidence, "obs01-measurements.json"),
          },
          null,
          2,
        ),
      );
    } finally {
      await browser.close();
    }
  } finally {
    if (ownedServer) {
      ownedServer.kill("SIGTERM");
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
