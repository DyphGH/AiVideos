#!/bin/bash
# mes.sh NN "FAIXA DA CAPA" [frame-capa] → vídeo final + capa (sem story). Nome: hit0ms-aprox-NN-slug
set -e; cd "$(dirname "$0")/.."; export NODE_PATH=${NODE_PATH:-/opt/npm-tools/node_modules}; V=$(ls -d v$1-*); N=hit0ms-aprox-$(echo ${V#v} | sed 's/-3d$//'); R=../..
node render.js $V video 2>&1 | grep -v CAL || true
python3 comum/audio.py $V >/dev/null
ffmpeg -v error -y -i $V/video_tmp.mp4 -i $V/audio.wav -t 10 -c:v copy -c:a aac -b:a 192k -af loudnorm=I=-14:TP=-2,alimiter=limit=0.84:level=false -ar 48000 -movflags +faststart $R/videos/hit0ms/$N.mp4
node render.js $V clean ${3:-9} 2>&1 | grep -v CAL || true
node ../queda3d/cover.js $V/clean_${3:-9}.png $R/capas/$N.jpg "$2"
rm -f $V/video_tmp.mp4 $V/audio.wav $V/clean_*.png; echo "DONE $N $(ffprobe -v error -show_entries format=duration -of csv=p=0 $R/videos/hit0ms/$N.mp4) $(du -k $R/videos/hit0ms/$N.mp4 | cut -f1)k"
