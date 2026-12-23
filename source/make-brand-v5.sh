#!/usr/bin/env bash
# A 20-second silent, original website concept preview. Not an approved RxLogix corporate film.
# Requires ffmpeg, fontconfig and the bundled media. Outputs accessible caption-ready MP4.
set -euo pipefail
cd "$(dirname "$0")/.."
font=$(fc-match 'DejaVu Sans' -f '%{file}')
bold=$(fc-match 'DejaVu Sans:style=Bold' -f '%{file}')
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
heading() {
 printf "drawtext=fontfile='%s':text='%s':x=72:y=272:fontsize=39:fontcolor=white,drawtext=fontfile='%s':text='%s':x=72:y=338:fontsize=34:fontcolor=0xffae72,drawtext=fontfile='%s':text='RXLOGIX  |  ORIGINAL CONCEPT PREVIEW':x=72:y=76:fontsize=19:fontcolor=0xd1e0ea,drawbox=x=72:y=239:w=52:h=5:c=0xef6c25:t=fill,fade=t=in:st=0:d=0.25,fade=t=out:st=4.75:d=0.25" "$bold" "$1" "$bold" "$2" "$font"
}
clip_photo() {
 ffmpeg -nostdin -loglevel error -y -threads 2 -filter_threads 2 -loop 1 -framerate 25 -i "$1" -t 5 -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,drawbox=x=0:y=0:w=720:h=720:color=0x0d2337@0.87:t=fill,$(heading "$2" "$3")" -an -c:v libx264 -threads 2 -preset fast -crf 21 -pix_fmt yuv420p "$4"
}
clip_asset() {
 ffmpeg -nostdin -loglevel error -y -threads 2 -filter_complex_threads 2 -f lavfi -i color=c=0x10283f:s=1280x720:r=25 -loop 1 -framerate 25 -i "$1" -t 5 -filter_complex "[1:v]scale=575:-1:flags=lanczos[art];[0:v][art]overlay=x=675:y=(H-h)/2,drawbox=x=0:y=0:w=642:h=720:color=0x10283f:t=fill,$(heading "$2" "$3")" -an -c:v libx264 -threads 2 -preset fast -crf 21 -pix_fmt yuv420p "$4"
}
clip_photo assets/images/film-context.webp 'You discover medicines.' 'We power drug safety.' "$tmp/1.mp4"
clip_asset assets/images/cube.png 'One connected platform.' '3 core products. 14 modules.' "$tmp/2.mp4"
clip_asset assets/images/official/report-poster.webp '8 domains.' '1 intelligence layer.' "$tmp/3.mp4"
clip_photo assets/images/official/maze.webp 'One connected lifecycle.' 'Explore the RxLogix platform.' "$tmp/4.mp4"
printf "file '%s/1.mp4'\nfile '%s/2.mp4'\nfile '%s/3.mp4'\nfile '%s/4.mp4'\n" "$tmp" "$tmp" "$tmp" "$tmp" > "$tmp/concat.txt"
ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i "$tmp/concat.txt" -c copy -movflags +faststart assets/media/brand.mp4
ffmpeg -nostdin -loglevel error -y -ss 1 -i assets/media/brand.mp4 -frames:v 1 -q:v 3 assets/media/brand-poster.jpg
