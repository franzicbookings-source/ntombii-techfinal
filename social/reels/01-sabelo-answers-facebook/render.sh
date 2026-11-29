#!/usr/bin/env bash
# Render "Sabelo answers 01" and make the upload file (1080 x 1920, music at about -14.5 LUFS).
# Run from this folder. Needs the HyperFrames CLI and FFmpeg. Assets are copied in from the repository.
set -euo pipefail
cd "$(dirname "$0")"
R=../../..
mkdir -p assets/vendor assets/fonts assets/brand assets/captures assets/audio .renders exports
cp $R/scripts/motion/films/assets/vendor/gsap.min.js assets/vendor/
cp $R/public/fonts/aeonik-regular.woff assets/fonts/
cp $R/social/facebook-launch/assets/brand/wordmark-white.png assets/brand/
cp $R/public/videos/sabelo-intro-poster.webp assets/brand/sabelo.webp
cp $R/scripts/motion/films/assets/captures/moyandi-scents-mobile.webp assets/captures/
cp $R/social/facebook-launch/assets/audio/music.mp3 assets/audio/
hyperframes render --quality delivery --crf 10 --video-frame-format png -o .renders/master.mp4
ffmpeg -y -loglevel error -i .renders/master.mp4 -vf "noise=c0s=2:c0f=t:all_seed=20261207" \
  -af "loudnorm=I=-14.5:TP=-2:LRA=11,alimiter=limit=0.84:level=false" \
  -c:v libx264 -preset slower -profile:v high -level 4.2 -pix_fmt yuv420p -r 30 -crf 14 -maxrate 16M -bufsize 32M -g 60 \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 320k -ar 48000 -ac 2 -movflags +faststart exports/sabelo-answers-01-facebook-page.mp4
ffmpeg -y -loglevel error -ss 0 -i .renders/master.mp4 -frames:v 1 -q:v 2 exports/cover.jpg
echo "done: exports/"
