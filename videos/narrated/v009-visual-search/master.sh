#!/bin/sh
set -eu
cd "$(dirname "$0")"
ffmpeg -loglevel error -y -i "renders/${1:-draft}.mp4" -c:v copy -af 'volume=4.6dB,alimiter=limit=0.8:level=false:latency=1' -ar 48000 -c:a aac -b:a 224k -movflags +faststart -metadata title="SailCRM V009 · 以图搜产品" "renders/SailCRM-V009-visual-search.mp4"
ffmpeg -loglevel error -y -ss 5.54 -i "renders/SailCRM-V009-visual-search.mp4" -frames:v 1 renders/V009-cover.png
