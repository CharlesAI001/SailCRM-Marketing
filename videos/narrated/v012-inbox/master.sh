#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=renders/SailCRM-V012-inbox.mp4
ffmpeg -v error -y -i renders/draft.mp4 -c:v copy -af 'volume=4.6dB,alimiter=limit=0.80:level=false:latency=1' -c:a aac -b:a 224k -movflags +faststart -metadata title='SailCRM V012 · 四个平台的消息集中回复' -metadata comment='Viral Beat · SailCRM Video Toolkit' "$f"
ffmpeg -v error -y -ss 5.77 -i "$f" -frames:v 1 renders/V012-cover.png
ffprobe -v error -show_entries stream=codec_name,duration,nb_frames,width,height -of compact "$f"
ffmpeg -i "$f" -af ebur128=peak=true -f null - 2>&1 |tail -14
