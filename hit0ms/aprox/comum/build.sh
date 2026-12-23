#!/bin/bash
# build.sh vNN-pasta nome-final "FAIXA DA CAPA" "TÍTULO STORY" "pergunta story" [frame-capa]  → vídeo + capa + story
set -e; cd "$(dirname "$0")/.."; export NODE_PATH=${NODE_PATH:-/opt/npm-tools/node_modules}; V=$1; N=$2; R=../..; CF=${6:-8}
node render.js $V video 2>&1 | grep -v CAL || true
[ -f $V/som.json ] && python3 comum/audio.py $V
ffmpeg -v error -y -i $V/video_tmp.mp4 -i $V/audio.wav -t 10 -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -af loudnorm=I=-14:TP=-1.5 -movflags +faststart $R/videos/hit0ms/$N.mp4
node render.js $V clean $CF 2>&1 | grep -v CAL || true
node ../queda3d/cover.js $V/clean_$CF.png $R/capas/$N.jpg "$3"
FONTS_DIR=$V/fonts node $R/stories/link/make.js $R/capas/$N.jpg $R/capas/$N-story.jpg hit0ms "$4" "$5"
rm -f $V/video_tmp.mp4 $V/audio.wav $V/clean_*.png; echo "DONE $N $(ffprobe -v error -show_entries format=duration -of csv=p=0 $R/videos/hit0ms/$N.mp4)"
