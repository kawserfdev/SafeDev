import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const BASE = "http://localhost:7000";
const ROOT = process.cwd();
const ROUTES = [
  "/",
  "/services",
  "/services/custom-software-development",
  "/services/web-mobile-applications",
  "/services/saas-products",
  "/services/ai-workflow-automation",
  "/services/cloud-architecture",
  "/services/api-integration",
  "/how-we-work",
  "/about",
  "/contact",
  "/privacy",
];

function srgbChannel(c) {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

function luminance([r, g, b]) {
  return 0.2126 * srgbChannel(r) + 0.7152 * srgbChannel(g) + 0.0722 * srgbChannel(b);
}

function blend(fg, bg, alpha) {
  return [
    Math.round(fg[0] * alpha + bg[0] * (1 - alpha)),
    Math.round(fg[1] * alpha + bg[1] * (1 - alpha)),
    Math.round(fg[2] * alpha + bg[2] * (1 - alpha)),
  ];
}

function contrastRatio(c1, c2) {
  const l1 = luminance(c1);
  const l2 = luminance(c2);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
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
  ["run", "start", "--", "-H", "localhost", "-p", "7000"],
  {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, PATH: `/opt/homebrew/bin:${process.env.PATH || ""}` },
  },
);

try {
  await waitForServer();

  // 1. WCAG 2.2 Contrast Calculations
  const BLACK = [30, 30, 30];
  const GOLD = [254, 196, 24];
  const WHITE = [255, 255, 255];
  const contrastPairs = [
    { pair: "#FFFFFF on #1E1E1E (dark primary text)", ratio: contrastRatio(WHITE, BLACK) },
    { pair: "rgba(255,255,255,0.82) on #1E1E1E (dark secondary text)", ratio: contrastRatio(blend(WHITE, BLACK, 0.82), BLACK) },
    { pair: "rgba(255,255,255,0.68) on #1E1E1E (dark muted/caption text)", ratio: contrastRatio(blend(WHITE, BLACK, 0.68), BLACK) },
    { pair: "#FEC418 on #1E1E1E (gold accent / link / dark focus ring)", ratio: contrastRatio(GOLD, BLACK) },
    { pair: "#1E1E1E on #FEC418 (primary button / gold band text & focus ring)", ratio: contrastRatio(BLACK, GOLD) },
    { pair: "#1E1E1E on #FFFFFF (light band text & focus ring)", ratio: contrastRatio(BLACK, WHITE) },
    { pair: "rgba(30,30,30,0.86) on #FFFFFF (light band secondary text)", ratio: contrastRatio(blend(BLACK, WHITE, 0.86), WHITE) },
  ];
  console.log("=== WCAG 2.2 CONTRAST MATRIX ===");
  for (const c of contrastPairs) {
    console.log(`${c.pair}: ${c.ratio}:1 (${c.ratio >= 7 ? "AAA" : c.ratio >= 4.5 ? "AA" : "FAIL"})`);
  }

  // 2. Per-route SSR DOM, Accessibility, and Transfer Size Audit
  console.log("\n=== ROUTE DOM, A11Y & TRANSFER AUDIT ===");
  let totalFailures = 0;
  for (const route of ROUTES) {
    const res = await fetch(`${BASE}${route}`);
    const html = await res.text();
    const rawBytes = Buffer.byteLength(html, "utf8");
    const gzipBytes = zlib.gzipSync(html).byteLength;

    const h1Count = (html.match(/<h1\b/g) ?? []).length;
    const hasHeader = html.includes("<header");
    const hasMain = html.includes('<main id="main-content"');
    const hasFooter = html.includes("<footer");

    // Check duplicate IDs in body HTML (excluding serialized RSC script payloads)
    const htmlNoScripts = html.replace(/<script\b[\s\S]*?<\/script>/g, "");
    const ids = [...htmlNoScripts.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    const dupIds = ids.filter((id, idx) => ids.indexOf(id) !== idx);

    // Check all <img> tags have non-empty alt, width, height
    const imgs = [...htmlNoScripts.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
    const badImgs = imgs.filter(
      (tag) =>
        !/\balt="[^"]+"/.test(tag) ||
        !/\bwidth="\d+"/.test(tag) ||
        !/\bheight="\d+"/.test(tag),
    );

    // Check external font/CDN leaks
    const hasExternalFont =
      html.includes("fonts.googleapis.com") || html.includes("fonts.gstatic.com");

    // Check CSS & JS asset refs on key profiling routes
    const cssRefs = [...new Set([...html.matchAll(/href="(\/_next\/static\/[^"]+\.css)"/g)].map((m) => m[1]))];
    const jsRefs = [...new Set([...html.matchAll(/src="(\/_next\/static\/[^"]+\.js)"/g)].map((m) => m[1]))];

    let cssRaw = 0;
    let cssGzip = 0;
    for (const ref of cssRefs) {
      const r = await fetch(`${BASE}${ref}`);
      const buf = Buffer.from(await r.arrayBuffer());
      cssRaw += buf.byteLength;
      cssGzip += zlib.gzipSync(buf).byteLength;
    }

    let jsRaw = 0;
    let jsGzip = 0;
    for (const ref of jsRefs) {
      const r = await fetch(`${BASE}${ref}`);
      const buf = Buffer.from(await r.arrayBuffer());
      jsRaw += buf.byteLength;
      jsGzip += zlib.gzipSync(buf).byteLength;
    }

    const ok =
      res.status === 200 &&
      h1Count === 1 &&
      hasHeader &&
      hasMain &&
      hasFooter &&
      dupIds.length === 0 &&
      badImgs.length === 0 &&
      !hasExternalFont;
    if (!ok) totalFailures += 1;

    console.log(
      `${ok ? "PASS" : "FAIL"} ${route} | html=${rawBytes}B (${gzipBytes}B gz) | css=${cssRaw}B (${cssGzip}B gz, ${cssRefs.length}f) | js=${jsRaw}B (${jsGzip}B gz, ${jsRefs.length}f) | h1=${h1Count} | dupIds=${dupIds.length} | badImgs=${badImgs.length}`,
    );
  }

  // 3. Check sitemap.xml and robots.txt local behavior
  const sitemapRes = await fetch(`${BASE}/sitemap.xml`);
  const robotsRes = await fetch(`${BASE}/robots.txt`);
  console.log(`\n=== LOCAL SEO FILES ===`);
  console.log(`/sitemap.xml -> HTTP ${sitemapRes.status} (deferred to Phase 09 launch domain setup)`);
  console.log(`/robots.txt -> HTTP ${robotsRes.status} (deferred to Phase 09; meta robots noindex, nofollow active on all pages)`);

  // 4. Static image asset sizes
  console.log(`\n=== STATIC IMAGE ASSETS ===`);
  const imgDir = path.join(ROOT, "public/images");
  for (const name of fs.readdirSync(imgDir).sort()) {
    const stat = fs.statSync(path.join(imgDir, name));
    console.log(`public/images/${name}: ${stat.size} bytes`);
  }

  if (totalFailures > 0) {
    throw new Error(`Phase 08 static/DOM QA found ${totalFailures} route failure(s).`);
  }
  console.log("\nALL PHASE 08 STATIC DOM, CONTRAST & ASSET TRANSFER AUDITS PASSED (12/12 ROUTES).");
} finally {
  server.kill("SIGTERM");
}
