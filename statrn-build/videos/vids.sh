#!/bin/bash
# Final render for "How your organs work": video -> original study beat -> poster, into $O/
cd "$(dirname "$0")"; O=final/${OUT:-organs}; mkdir -p $O; i=${SEED:-100}
for id in "$@"; do
  i=$((i+1))
  node render.js $id > out/log-$id.txt 2>&1 || { echo "FAIL render $id"; continue; }
  grep -q "errors 0" out/log-$id.txt || { echo "ERR $id: $(tail -1 out/log-$id.txt)"; }
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/$id.mp4)
  python3 -I ../v3d/music.py out/$id-music.wav $d $i >/dev/null
  ffmpeg -v error -y -i out/$id.mp4 -i out/$id-music.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 128k -shortest -movflags +faststart $O/$id.mp4
  ffmpeg -v error -y -ss 1.5 -i $O/$id.mp4 -frames:v 1 -vf scale=540:960 -q:v 4 $O/$id.jpg
  echo "done $id ${d%.*}s $(du -h $O/$id.mp4 | cut -f1)"
done
