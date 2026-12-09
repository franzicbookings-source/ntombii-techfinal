// Render the Moyandi community posters to upload-ready JPGs.
// Usage (from the repository root): node social/posters/moyandi-community/render.cjs
// Each poster is designed at 1080 x 1350 and photographed at 2x (2160 x 2700), which stays sharp when sent as an HD photo on WhatsApp.
const path = require("node:path");
const fs = require("node:fs");
const { execFileSync } = require("node:child_process");
const { chromium } = require(path.join(execFileSync("npm", ["root", "-g"]).toString().trim(), "playwright"));

(async () => {
  const dir = __dirname, out = path.join(dir, "exports");
  fs.mkdirSync(out, { recursive: true });
  const pages = fs.readdirSync(dir).filter(f => /^\d-.*\.html$/.test(f)).sort();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  for (const f of pages) {
    await page.goto("file://" + path.join(dir, f), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth));
    const name = `ntombii-moyandi-poster-${f.replace(".html", "")}`;
    await page.screenshot({ path: path.join(out, `${name}.jpg`), type: "jpeg", quality: 93 });
    console.log(name);
  }
  await browser.close();
})();
