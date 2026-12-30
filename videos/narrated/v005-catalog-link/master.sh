#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=renders/SailCRM-V005-catalog-link.mp4
ffmpeg -v error -y -i renders/draft.mp4 -c:v copy -af 'volume=4.4dB,alimiter=limit=0.80:level=false:latency=1' -c:a aac -b:a 224k -movflags +faststart -metadata title='SailCRM V005 · 画册换新，链接照旧' -metadata comment='Elegance in Motion · SailCRM Video Toolkit' "$f"
ffmpeg -v error -y -ss 4.55 -i "$f" -frames:v 1 renders/V005-cover.png
ffprobe -v error -show_entries stream=codec_name,duration,nb_frames,width,height -of compact "$f"
ffmpeg -i "$f" -af ebur128=peak=true -f null - 2>&1 |tail -14
