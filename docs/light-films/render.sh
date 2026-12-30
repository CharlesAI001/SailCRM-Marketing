#!/bin/bash
set -eu
cd "$(dirname "$0")"
name=$1
file=../../public/media/sailcrm-$name-vo.mp4
case "$name" in
nine-moves) filter="[0:v]format=rgb24,lut3d=paper.cube:enable='lte(n,767)+between(n,1298,1874)'[out]";;
buyer-edm) filter=$(cat buyer.filter);;
boss-profit) filter=$(cat profit.filter);;
esac
ffmpeg -hide_banner -loglevel error -y -i "$file" -filter_complex "$filter" -map '[out]' -map 0:a:0 -c:a copy -c:v libx264 -crf 15 -preset veryfast -pix_fmt yuv420p -movflags +faststart "$name-light.mp4"
