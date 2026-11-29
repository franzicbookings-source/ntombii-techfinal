// Render an animated carousel (a HyperFrames composition with a "slide" variable) into upload files:
//   exports/video/<name>-NN.mp4  6-second 1080 x 1350 loops with music
//   exports/<name>-NN.png        still versions (the same slides, frozen at "still" seconds)
// Usage (from the repository root): node social/carousels/render-motion.cjs social/carousels/02-website-costs [--stills-only] [slide ...]
// The carousel's motion/carousel.json sets: name, slides, still (seconds) and music offsets { cover, middle, end } into the launch film's track.
// Needs the HyperFrames CLI, FFmpeg, Playwright (preinstalled here) and Python 3 with Pillow.
const { execFileSync, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const dir = path.resolve(process.argv[2]);
const motion = path.join(dir, "motion");
const repo = path.join(__dirname, "../..");
const cfg = JSON.parse(fs.readFileSync(path.join(motion, "carousel.json"), "utf8"));
const args = process.argv.slice(3);
const stillsOnly = args.includes("--stills-only");
const wanted = args.filter(a => !a.startsWith("--")).map(Number);
const slides = wanted.length ? wanted : [...Array(cfg.slides).keys()];
const run = (cmd, a, opts = {}) => execFileSync(cmd, a, { stdio: "inherit", ...opts });

// 1. Shared assets are copied in (motion/assets/ is not committed).
const copy = (from, to) => { const dest = path.join(motion, to); fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.copyFileSync(path.join(repo, from), dest); };
for (const f of fs.readdirSync(path.join(repo, "scripts/motion/films/assets/captures"))) copy(`scripts/motion/films/assets/captures/${f}`, `assets/captures/${f}`);
copy("scripts/motion/films/assets/vendor/gsap.min.js", "assets/vendor/gsap.min.js");
copy("public/fonts/aeonik-regular.woff", "assets/fonts/aeonik-regular.woff");
copy("social/facebook-launch/assets/brand/wordmark-white.png", "assets/brand/wordmark-white.png");
copy("social/facebook-launch/assets/brand/award-2026.png", "assets/brand/award-2026.png");

const out = path.join(dir, "exports");
fs.mkdirSync(path.join(out, "video"), { recursive: true });
fs.mkdirSync(path.join(out, "2x"), { recursive: true });
const id = s => String(s + 1).padStart(2, "0");

(async () => {
  // 2. Stills: each slide frozen at cfg.still seconds, photographed at 2x, scaled down with Lanczos.
  const { chromium } = require(path.join(execFileSync("npm", ["root", "-g"]).toString().trim(), "playwright"));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  for (const s of slides) {
    await page.goto(`file://${path.join(motion, "index.html")}?slide=${s}&still=${s === 0 ? 0 : cfg.still}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth));
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(out, "2x", `${cfg.name}-${id(s)}.png`) });
  }
  await browser.close();
  execFileSync("python3", ["-c", `
import glob, os
from PIL import Image
for f in sorted(glob.glob(os.path.join(${JSON.stringify(path.join(out, "2x"))}, "*.png"))):
    Image.open(f).convert("RGB").resize((1080, 1350), Image.LANCZOS).save(os.path.join(${JSON.stringify(out)}, os.path.basename(f)), optimize=True)
`]);
  console.log(`stills -> ${out}`);
  if (stillsOnly) return;

  // 3. The launch film's music at -14.5 LUFS, measured once.
  const renders = path.join(motion, ".renders");
  fs.mkdirSync(renders, { recursive: true });
  const level = path.join(renders, "music-level.wav");
  if (!fs.existsSync(level)) {
    const music = path.join(repo, "social/facebook-launch/assets/audio/music.mp3");
    const stats = spawnSync("ffmpeg", ["-hide_banner", "-i", music, "-af", "loudnorm=I=-14.5:TP=-2:LRA=11:print_format=json", "-f", "null", "-"]).stderr.toString();
    const m = JSON.parse(stats.slice(stats.lastIndexOf("{")));
    run("ffmpeg", ["-y", "-loglevel", "error", "-i", music, "-af",
      `loudnorm=I=-14.5:TP=-2:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true,alimiter=limit=0.84:level=false`,
      "-ar", "48000", level]);
  }
  const musicFrom = s => (s === 0 ? cfg.music.cover : s === cfg.slides - 1 ? cfg.music.end : cfg.music.middle);

  // 4. Video slides.
  for (const s of slides) {
    const master = path.join(renders, `slide-${id(s)}.mp4`);
    console.log(`\nslide ${id(s)}: rendering`);
    run("hyperframes", ["render", "--variables", JSON.stringify({ slide: s }), "--quality", "delivery", "--crf", "10", "--video-frame-format", "png", "-o", master], { cwd: motion });
    run("ffmpeg", ["-y", "-loglevel", "error", "-i", master, "-ss", String(musicFrom(s)), "-t", "6", "-i", level,
      "-map", "0:v", "-map", "1:a", "-vf", "noise=c0s=2:c0f=t:all_seed=20261129",
      "-af", "afade=t=in:d=0.06,afade=t=out:st=5.6:d=0.4",
      "-c:v", "libx264", "-preset", "slower", "-profile:v", "high", "-level", "4.2", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "14", "-maxrate", "16M", "-bufsize", "32M",
      "-g", "60", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
      "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-ac", "2", "-shortest", "-movflags", "+faststart",
      path.join(out, "video", `${cfg.name}-${id(s)}.mp4`)]);
  }
  console.log(`\nDone: ${out}`);
})();
