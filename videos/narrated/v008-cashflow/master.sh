#!/bin/sh
set -eu
cd "$(dirname "$0")"
ffmpeg -loglevel error -y -i "renders/${1:-draft}.mp4" -c:v copy -af 'volume=3.95dB,alimiter=limit=0.8:level=false:latency=1' -ar 48000 -c:a aac -b:a 224k -movflags +faststart -metadata title="SailCRM V008 · 现金流预测" "renders/SailCRM-V008-cashflow.mp4"
ffmpeg -loglevel error -y -ss 6.86 -i "renders/SailCRM-V008-cashflow.mp4" -frames:v 1 renders/V008-cover.png
