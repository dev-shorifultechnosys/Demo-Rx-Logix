#!/usr/bin/env bash
# Optional regeneration: original concept picture + original synthesized soundtrack.
set -euo pipefail
cd "$(dirname "$0")/.."
bash source/make-brand-v5.sh
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
python source/make-brand-audio.py "$tmp/brand.wav"
ffmpeg -v error -y -i assets/media/brand.mp4 -i "$tmp/brand.wav" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 128k -movflags +faststart -shortest "$tmp/brand.mp4"
mv "$tmp/brand.mp4" assets/media/brand.mp4
ffmpeg -v error -y -i assets/media/brand.mp4 -c:v libvpx-vp9 -crf 31 -b:v 0 -c:a libopus -b:a 96k assets/media/brand-fallback.webm
