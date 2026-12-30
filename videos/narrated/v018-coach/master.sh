#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=renders/SailCRM-V018-coach.mp4
ffmpeg -v error -y -i renders/draft.mp4 -c:v copy -af 'volume=3.9dB,alimiter=limit=0.80:level=false:latency=1' -c:a aac -b:a 224k -movflags +faststart -metadata title='SailCRM V018 · 九招销售教练，客户要打九折怎么办' -metadata comment='City Pulse · SailCRM Video Toolkit' "$f"
ffmpeg -v error -y -ss 7.15 -i "$f" -frames:v 1 renders/V018-cover.png
ffprobe -v error -show_entries stream=codec_name,duration,nb_frames,width,height -of compact "$f"
ffmpeg -i "$f" -af ebur128=peak=true -f null - 2>&1 |tail -14
