// Render the animated "What we built" carousel: nine 6-second 1080 x 1350 loops with music.
// Usage (from the repository root): node social/carousels/01-what-we-built/motion/render.cjs [slide ...] [--draft]
// Needs the HyperFrames CLI (npm install -g hyperframes) and FFmpeg.
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const here = __dirname;
const repo = path.join(here, "../../../..");
const args = process.argv.slice(2);
const draft = args.includes("--draft");
const wanted = args.filter(a => !a.startsWith("--")).map(Number);
const slides = wanted.length ? wanted : [0, 1, 2, 3, 4, 5, 6, 7, 8];
const run = (cmd, a, opts = {}) => execFileSync(cmd, a, { stdio: "inherit", ...opts });

// 1. Shared assets are copied in, not committed twice.
const copy = (from, to) => { fs.mkdirSync(path.dirname(path.join(here, to)), { recursive: true }); fs.copyFileSync(path.join(repo, from), path.join(here, to)); };
const caps = path.join(repo, "scripts/motion/films/assets/captures");
for (const f of fs.readdirSync(caps)) copy(`scripts/motion/films/assets/captures/${f}`, `assets/captures/${f}`);
copy("scripts/motion/films/assets/vendor/gsap.min.js", "assets/vendor/gsap.min.js");
copy("public/fonts/aeonik-regular.woff", "assets/fonts/aeonik-regular.woff");
copy("social/facebook-launch/assets/brand/wordmark-white.png", "assets/brand/wordmark-white.png");
copy("social/facebook-launch/assets/brand/award-2026.png", "assets/brand/award-2026.png");

// 2. The launch film's music, set to -14.5 LUFS once so every slide plays at the same level.
const renders = path.join(here, ".renders");
const out = path.join(here, "..", "exports", "video");
fs.mkdirSync(renders, { recursive: true });
fs.mkdirSync(out, { recursive: true });
const music = path.join(repo, "social/facebook-launch/assets/audio/music.mp3");
const level = path.join(renders, "music-level.wav");
if (!fs.existsSync(level)) {
  const stats = execFileSync("ffmpeg", ["-hide_banner", "-i", music, "-af", "loudnorm=I=-14.5:TP=-2:LRA=11:print_format=json", "-f", "null", "-"], { stdio: ["ignore", "ignore", "pipe"] }).toString();
  const m = JSON.parse(stats.slice(stats.lastIndexOf("{")));
  run("ffmpeg", ["-y", "-loglevel", "error", "-i", music, "-af",
    `loudnorm=I=-14.5:TP=-2:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true,alimiter=limit=0.84:level=false`,
    "-ar", "48000", level]);
}
// Music for each slide (seconds into the track, 120 BPM): the build-up on the cover, the drop on the projects, the outro on the WhatsApp slide.
const musicFrom = s => (s === 0 ? 10 : s === 8 ? 23.6 : 16);

for (const s of slides) {
  const id = String(s + 1).padStart(2, "0");
  const master = path.join(renders, `slide-${id}${draft ? "-draft" : ""}.mp4`);
  console.log(`\nslide ${id}: rendering`);
  const q = draft ? ["--quality", "draft"] : ["--quality", "delivery", "--crf", "10", "--video-frame-format", "png"];
  run("hyperframes", ["render", "--variables", JSON.stringify({ slide: s }), ...q, "-o", master], { cwd: here });
  if (draft) continue;

  // 3. Upload file: 1080 x 1350 H.264 High with faint grain (so the navy does not band after Instagram re-encodes it), music faded at both ends so the loop doesn't click.
  run("ffmpeg", ["-y", "-loglevel", "error", "-i", master, "-ss", String(musicFrom(s)), "-t", "6", "-i", level,
    "-map", "0:v", "-map", "1:a", "-vf", "noise=c0s=2:c0f=t:all_seed=20261129",
    "-af", "afade=t=in:d=0.06,afade=t=out:st=5.6:d=0.4",
    "-c:v", "libx264", "-preset", "slower", "-profile:v", "high", "-level", "4.2", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "14", "-maxrate", "16M", "-bufsize", "32M",
    "-g", "60", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
    "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-ac", "2", "-shortest", "-movflags", "+faststart",
    path.join(out, `what-we-built-${id}.mp4`)]);
}
console.log(`\nDone: ${out}`);
