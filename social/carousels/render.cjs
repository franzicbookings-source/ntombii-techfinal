// Render a carousel panorama into upload-ready 1080 x 1350 slides.
// Usage: node social/carousels/render.cjs social/carousels/01-what-we-built
// Each slide is photographed at 2x (2160 x 2700) and scaled down with Lanczos (Python Pillow) for clean edges.
const { chromium } = require("playwright");
const path = require("node:path");
const fs = require("node:fs");
const { execFileSync } = require("node:child_process");

(async () => {
  const dir = path.resolve(process.argv[2]);
  const out = path.join(dir, "exports");
  const big = path.join(out, "2x");
  fs.mkdirSync(big, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await page.goto("file://" + path.join(dir, "index.html"), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth));
  const count = await page.evaluate(() => window.slideCount);
  const name = path.basename(dir);
  for (let i = 0; i < count; i++) {
    await page.evaluate(x => { document.getElementById("pan").style.transform = `translateX(${-x * 1080}px)`; }, i);
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(big, `${name}-${String(i + 1).padStart(2, "0")}.png`) });
  }
  await browser.close();
  execFileSync("python3", ["-c", `
import glob, os
from PIL import Image
for f in sorted(glob.glob(os.path.join(${JSON.stringify(big)}, "*.png"))):
    Image.open(f).convert("RGB").resize((1080, 1350), Image.LANCZOS).save(os.path.join(${JSON.stringify(out)}, os.path.basename(f)), optimize=True)
`]);
  console.log(`${count} slides -> ${out}`);
})();
