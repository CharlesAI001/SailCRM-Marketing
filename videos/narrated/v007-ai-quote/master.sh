#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=renders/SailCRM-V007-ai-quote.mp4
ffmpeg -v error -y -i renders/draft.mp4 -c:v copy -af 'volume=4.4dB,alimiter=limit=0.80:level=false:latency=1' -c:a aac -b:a 224k -movflags +faststart -metadata title='SailCRM V007 · 从聊天、语音和附件生成报价单' -metadata comment='Energy Surge · SailCRM Video Toolkit' "$f"
ffmpeg -v error -y -ss 6.14 -i "$f" -frames:v 1 renders/V007-cover.png
ffprobe -v error -show_entries stream=codec_name,duration,nb_frames,width,height -of compact "$f"
ffmpeg -i "$f" -af ebur128=peak=true -f null - 2>&1 |tail -14
