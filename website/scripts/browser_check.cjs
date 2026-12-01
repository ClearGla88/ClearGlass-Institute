#!/usr/bin/env node
/*
 * Browser checks for the static build in out/:
 *   - axe-core (WCAG 2.0, 2.1 and 2.2 A and AA rules, plus best practices) on every
 *     page, at desktop and phone widths, after scrolling so every section has revealed;
 *   - no horizontal scrolling at 320 px;
 *   - no request leaves the site (no third-party fonts, scripts or trackers);
 *   - no JavaScript errors;
 *   - the first Tab reaches the skip link, and it moves focus to the main content;
 *   - with reduced motion requested, every revealed block ends up visible.
 *
 * Needs Playwright with Chromium (not a project dependency):
 *   node scripts/browser_check.cjs [--screenshots DIR]
 */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium, devices } = require("playwright");

const OUT = path.resolve(__dirname, "..", "out");
const AXE = require.resolve("axe-core/axe.min.js");
const PAGES = ["/", "/governance/", "/privacy/", "/accessibility/", "/404.html"];
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".txt": "text/plain", ".xml": "application/xml" };

// Apply the "/*" block of out/_headers to every response, as the host would.
function hostHeaders() {
  const file = path.join(OUT, "_headers");
  if (!fs.existsSync(file)) return {};
  const headers = {};
  let inAll = false;
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    if (!/^\s/.test(line)) {
      inAll = line.trim() === "/*";
      continue;
    }
    if (inAll) {
      const at = line.indexOf(":");
      const name = line.slice(0, at).trim();
      // HTTPS-only directives do not apply to the local http test server.
      if (name === "Strict-Transport-Security") continue;
      headers[name] = line.slice(at + 1).trim().replace(/; upgrade-insecure-requests$/, "");
    }
  }
  return headers;
}

function serve() {
  const extra = hostHeaders();
  const server = http.createServer((req, res) => {
    for (const [name, value] of Object.entries(extra)) res.setHeader(name, value);
    let file = path.join(OUT, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (!file.startsWith(OUT)) return res.writeHead(403).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) {
      res.writeHead(404, { "content-type": "text/html" });
      return res.end(fs.readFileSync(path.join(OUT, "404.html")));
    }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

async function revealAll(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += Math.round(window.innerHeight / 2)) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
}

async function main() {
  const shotsIndex = process.argv.indexOf("--screenshots");
  const shots = shotsIndex > -1 ? path.resolve(process.argv[shotsIndex + 1]) : null;
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  const problems = [];
  const summary = [];

  const contexts = {
    desktop: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 },
    phone: { ...devices["iPhone 13"] },
  };

  for (const [label, options] of Object.entries(contexts)) {
    const context = await browser.newContext(options);
    for (const route of PAGES) {
      const page = await context.newPage();
      const external = [];
      const errors = [];
      page.on("request", (request) => {
        const url = new URL(request.url());
        if (!["127.0.0.1", "localhost"].includes(url.hostname) && url.protocol !== "data:") external.push(request.url());
      });
      page.on("pageerror", (error) => errors.push(String(error)));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(`console: ${message.text()}`);
      });
      await page.goto(base + route, { waitUntil: "networkidle" });
      await revealAll(page);
      await page.addScriptTag({ path: AXE });
      const result = await page.evaluate(() =>
        window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] } }),
      );
      for (const v of result.violations) problems.push(`${label} ${route}: axe ${v.id} (${v.impact}): ${v.help} [${v.nodes.length} node(s)]`);
      for (const url of external) problems.push(`${label} ${route}: request left the site: ${url}`);
      for (const error of errors) problems.push(`${label} ${route}: JavaScript error: ${error}`);
      summary.push(`${label.padEnd(7)} ${route.padEnd(16)} axe violations: ${result.violations.length}, passes: ${result.passes.length}, needs review: ${result.incomplete.length}`);
      if (shots && route === "/") {
        await page.screenshot({ path: path.join(shots, `home-${label}-top.png`) });
      }
      await page.close();
    }
    await context.close();
  }

  // Narrowest common phone width.
  const narrow = await browser.newContext({ viewport: { width: 320, height: 640 } });
  for (const route of PAGES) {
    const page = await narrow.newPage();
    await page.goto(base + route, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 0) problems.push(`320px ${route}: scrolls sideways by ${overflow}px`);
    await page.close();
  }
  await narrow.close();

  // Keyboard: the first Tab lands on the skip link, and it moves focus to <main>.
  const keyboard = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const kpage = await keyboard.newPage();
  await kpage.goto(base + "/", { waitUntil: "networkidle" });
  await kpage.keyboard.press("Tab");
  const first = await kpage.evaluate(() => document.activeElement && document.activeElement.textContent.trim());
  if (first !== "Skip to main content") problems.push(`keyboard: first Tab reached "${first}", not the skip link`);
  await kpage.keyboard.press("Enter");
  await kpage.waitForTimeout(300);
  const focused = await kpage.evaluate(() => document.activeElement && document.activeElement.id);
  if (focused !== "main") problems.push(`keyboard: skip link moved focus to "${focused}", not main`);
  summary.push(`keyboard: first Tab -> "${first}"; Enter -> #${focused}`);
  await keyboard.close();

  // Reduced motion: revealed blocks must end up fully visible.
  const calm = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const cpage = await calm.newPage();
  await cpage.goto(base + "/", { waitUntil: "networkidle" });
  await revealAll(cpage);
  const hidden = await cpage.evaluate(() => [...document.querySelectorAll("[data-reveal]")].filter((el) => Number(getComputedStyle(el).opacity) < 0.99).length);
  if (hidden) problems.push(`reduced motion: ${hidden} revealed block(s) still not fully visible`);
  summary.push(`reduced motion: blocks not fully visible after scrolling: ${hidden}`);
  if (shots) {
    const full = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    const fpage = await full.newPage();
    await fpage.goto(base + "/", { waitUntil: "networkidle" });
    await revealAll(fpage);
    await fpage.screenshot({ path: path.join(shots, "home-desktop-full.png"), fullPage: true });
    const hero = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    const hpage = await hero.newPage();
    await hpage.goto(base + "/", { waitUntil: "networkidle" });
    await hpage.waitForTimeout(1200);
    await hpage.screenshot({ path: path.join(shots, "home-hero-2x.png") });
    await full.close();
    await hero.close();
  }
  await calm.close();

  await browser.close();
  server.close();
  console.log(summary.join("\n"));
  if (problems.length) {
    console.log(`\nBrowser check failed: ${problems.length} problem(s).`);
    for (const problem of problems) console.log(`  ${problem}`);
    process.exit(1);
  }
  console.log("\nBrowser check passed.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
