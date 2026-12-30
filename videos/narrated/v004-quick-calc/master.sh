#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=renders/SailCRM-V004-quick-calc.mp4
ffmpeg -v error -y -i renders/draft.mp4 -c:v copy -af 'volume=4.9dB,alimiter=limit=0.80:level=false:latency=1' -c:a aac -b:a 224k -movflags +faststart -metadata title='SailCRM V004 · 三百箱，一个二十尺柜装得下吗？' -metadata comment='Progressive Pulse · SailCRM Video Toolkit' "$f"
ffmpeg -v error -y -ss 4.49 -i "$f" -frames:v 1 renders/V004-cover.png
ffprobe -v error -show_entries stream=codec_name,duration,nb_frames,width,height -of compact "$f"
ffmpeg -i "$f" -af ebur128=peak=true -f null - 2>&1 |tail -14
