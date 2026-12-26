#!/usr/bin/env bash
# usage: studio/build.sh episodes/<NNN-slug> [--preview]     makes and checks out/reel.mp4 (or out/preview.jpg)
set -euo pipefail
cd "$(dirname "$0")/.."; D=${1%/}; mkdir -p out; rm -rf out/frames out/reel.mp4 out/new.mp4
[ -d node_modules/three ] || npm ci --silent
python3 -c 'import kokoro_onnx,soundfile' 2>/dev/null || pip install -q kokoro-onnx soundfile 2>/dev/null
# -P: without it, studio/queue.py is imported in place of Python's own queue module
python3 -P studio/voice.py "$D" out
node studio/frames.js "$D" out --preview
[ "${2:-}" = --preview ] && exit 0
python3 -P studio/audio.py "$D" out & P=($!)
for i in 0 1 2 3; do node studio/frames.js "$D" out --part $i/4 & P+=($!); done
for p in "${P[@]}"; do wait "$p"; done
ffmpeg -v error -y -framerate 30 -i out/frames/%05d.jpg -i out/mix.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" \
 -c:v libx264 -crf 18 -preset veryfast -maxrate 12M -bufsize 24M -g 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
 -c:a aac -b:a 160k -af loudnorm=I=-14:TP=-1.5 -ar 48000 -movflags +faststart -shortest out/new.mp4
python3 studio/check.py "$D" out/new.mp4
mv out/new.mp4 out/reel.mp4; rm -rf out/frames; echo "out/reel.mp4"
