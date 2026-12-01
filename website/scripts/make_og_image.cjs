#!/usr/bin/env node
/* Renders public/og.png (1200x630), the image shown when a page is shared.
 * Original artwork; uses the site's bundled fonts. Needs Playwright with Chromium:
 *   node scripts/make_og_image.cjs */
const path = require("node:path");
const { chromium } = require("playwright");

const fs = require("node:fs");
// Fonts are embedded as data URLs: a page set from a string cannot load file:// URLs.
const font = (pkg, file) =>
  "data:font/woff2;base64," +
  fs.readFileSync(path.resolve(__dirname, "..", "node_modules", "@fontsource-variable", pkg, "files", file)).toString("base64");
const html = `<!doctype html><html><head><style>
@font-face{font-family:Display;font-weight:100 900;src:url(${font("fraunces", "fraunces-latin-wght-normal.woff2")})}
@font-face{font-family:Sans;font-weight:100 900;src:url(${font("inter", "inter-latin-wght-normal.woff2")})}
@font-face{font-family:Mono;font-weight:100 800;src:url(${font("jetbrains-mono", "jetbrains-mono-latin-wght-normal.woff2")})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#04060b;color:#e8eef8;font-family:Sans;position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(148,163,184,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.08) 1px,transparent 1px);background-size:60px 60px;-webkit-mask-image:radial-gradient(ellipse 70% 70% at 70% 40%,#000 30%,transparent 75%)}
.glow{position:absolute;width:700px;height:700px;right:-120px;top:-260px;border-radius:50%;background:radial-gradient(circle,rgba(58,141,255,.35),transparent 65%)}
.wrap{position:absolute;left:80px;top:90px;right:80px}
.label{font-family:Mono;font-size:20px;letter-spacing:.2em;text-transform:uppercase;color:#a3cdff}
h1{font-family:Display;font-weight:500;font-size:76px;line-height:1.04;margin-top:28px;max-width:860px}
.promise{position:absolute;left:80px;bottom:80px;font-family:Mono;font-size:20px;letter-spacing:.12em;color:#b2bfd2;text-transform:uppercase}
svg{position:absolute;right:90px;bottom:70px}
</style></head><body><div class="grid"></div><div class="glow"></div>
<div class="wrap"><div class="label">ClearGlass Institute · proposed Ontario not-for-profit</div>
<h1>Responsible technology for safer communities.</h1></div>
<div class="promise">Clear systems · Safer communities · Responsible technology</div>
<svg width="150" height="150" viewBox="0 0 40 40"><rect x="4.5" y="7.5" width="22" height="26" rx="5" fill="none" stroke="#a3cdff" stroke-width="1.2"/><rect x="13.5" y="4.5" width="22" height="26" rx="5" fill="#3a8dff" fill-opacity=".14" stroke="#cfe5ff" stroke-width="1.2"/><path d="M8 31 L33 8" stroke="#86e9f2" stroke-width="1.2" stroke-linecap="round"/></svg>
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.resolve(__dirname, "..", "public", "og.png") });
  await browser.close();
  console.log("Wrote public/og.png");
})();
