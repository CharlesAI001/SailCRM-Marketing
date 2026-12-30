#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=renders/SailCRM-V020-print.mp4
ffmpeg -v error -y -i renders/draft.mp4 -c:v copy -af 'volume=4.6dB,alimiter=limit=0.80:level=false:latency=1' -c:a aac -b:a 224k -movflags +faststart -metadata title='SailCRM V020 · 沿用公司的英文报价单模板' -metadata comment='Luxury Groove · SailCRM Video Toolkit' "$f"
ffmpeg -v error -y -ss 6.74 -i "$f" -frames:v 1 renders/V020-cover.png
ffprobe -v error -show_entries stream=codec_name,duration,nb_frames,width,height -of compact "$f"
ffmpeg -i "$f" -af ebur128=peak=true -f null - 2>&1 |tail -14
