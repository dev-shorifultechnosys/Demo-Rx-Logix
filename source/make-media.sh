#!/usr/bin/env bash
# Optional original concept video generator (requires ffmpeg + fontconfig).
# This is a silent, typographic concept, not RxLogix's approved corporate film.
set -e
cd "$(dirname "$0")/.."
font=$(fc-match 'DejaVu Sans' -f '%{file}')
bold=$(fc-match 'DejaVu Sans:style=Bold' -f '%{file}')
make_slide() {
 local title="$1" sub="$2" file="$3"
 ffmpeg -nostdin -loglevel error -y -f lavfi -i color=c=0x10283f:s=1280x720:r=25 -t 5 -vf "drawgrid=w=90:h=90:t=1:c=0x284760@0.42,drawbox=x=100:y=225:w=9:h=180:c=0xed671f:t=fill,drawtext=fontfile='$bold':text='$title':x=140:y=250:fontsize=54:fontcolor=white,drawtext=fontfile='$font':text='$sub':x=140:y=355:fontsize=30:fontcolor=0xffb17c,drawtext=fontfile='$font':text='RXLOGIX | CONCEPT PREVIEW':x=140:y=92:fontsize=22:fontcolor=0xbcd0e0,fade=t=in:st=0:d=0.4,fade=t=out:st=4.6:d=0.4" -c:v libx264 -preset fast -crf 22 -pix_fmt yuv420p -movflags +faststart "$file"
}
tmp=$(mktemp -d);trap 'rm -rf "$tmp"' EXIT
make_slide 'You discover medicines.' 'We power drug safety.' "$tmp/b1.mp4"
make_slide '3 core products. 14 modules.' '8 domains. 1 intelligence layer.' "$tmp/b2.mp4"
make_slide 'One connected safety lifecycle.' 'Explore the RxLogix platform.' "$tmp/b3.mp4"
make_slide 'Identify the alert.' 'Illustrative pattern A | 12 synthetic cases' "$tmp/s1.mp4"
make_slide 'Review supporting cases.' 'Scientific reviewer assesses the evidence.' "$tmp/s2.mp4"
make_slide 'Record the disposition.' 'Human decision | Continue monitoring' "$tmp/s3.mp4"
for n in b s; do
 printf "file '%s/%s1.mp4'\nfile '%s/%s2.mp4'\nfile '%s/%s3.mp4'\n" "$tmp" "$n" "$tmp" "$n" "$tmp" "$n" > "$tmp/$n.txt"
 out=brand; [[ "$n" == s ]] && out=signal
 ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i "$tmp/$n.txt" -c copy -movflags +faststart "assets/media/$out.mp4"
 ffmpeg -nostdin -loglevel error -y -ss 1 -i "assets/media/$out.mp4" -frames:v 1 -q:v 3 "assets/media/$out-poster.jpg"
done
