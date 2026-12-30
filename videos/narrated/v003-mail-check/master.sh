#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=renders/SailCRM-V003-mail-check.mp4
ffmpeg -v error -y -i renders/draft.mp4 -c:v copy -af 'volume=4.5dB,alimiter=limit=0.80:level=false:latency=1' -c:a aac -b:a 224k -movflags +faststart -metadata title='SailCRM V003 · 这封报价邮件，敢发吗？' -metadata comment='City Pulse · SailCRM Video Toolkit' "$f"
ffmpeg -v error -y -ss 6.04 -i "$f" -frames:v 1 renders/V003-cover.png
ffprobe -v error -show_entries stream=codec_name,duration,nb_frames,width,height -of compact "$f"
ffmpeg -i "$f" -af ebur128=peak=true -f null - 2>&1 |tail -14
