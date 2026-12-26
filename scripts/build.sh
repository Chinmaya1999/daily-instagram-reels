#!/usr/bin/env bash
# usage: scripts/build.sh reels/<date-slug>   makes and checks out/reel.mp4
set -euo pipefail
cd "$(dirname "$0")/.."; D=${1%/}; rm -f out/reel.mp4 out/new.mp4
[ -d node_modules/@fontsource/baloo-2 ] || npm ci --silent
python3 -c 'import numpy' 2>/dev/null || pip install -q numpy
mkdir -p out
python3 scripts/music.py "$D/reel.json" out/music.wav & M=$!
node scripts/render.js "$D"; wait $M
ffmpeg -v error -y -framerate 30 -i out/frames/%04d.jpg -i out/music.wav \
 -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 17 -preset medium -g 60 \
 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 128k -af loudnorm=I=-15:TP=-1.5 -ar 48000 \
 -movflags +faststart -shortest out/new.mp4
python3 - "$D" <<'P'
import json,re,subprocess,sys
f='out/new.mp4';want=json.load(open(sys.argv[1]+'/reel.json'))['scenes']*4+1
i=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',f]))
v=[s for s in i['streams'] if s['codec_type']=='video'][0];a=[s for s in i['streams'] if s['codec_type']=='audio']
d=float(i['format']['duration']);e=[]
if (v['width'],v['height'])!=(1080,1920):e.append('wrong size')
if d>=60 or abs(d-want)>.2:e.append(f'wrong length {d}, wanted {want}')
if not a:e.append('no sound')
log=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-vf','blackdetect=d=0.2','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
m=re.search(r'mean_volume: (-?[\d.]+|-inf)',log)
if not m or float(m[1])<-35:e.append('sound is silent or too quiet')
if 'black_start' in log:e.append('black frames')
c=open(sys.argv[1]+'/caption.txt').read().strip()
if not c or len(c)>2200 or c.count('#')>30:e.append('bad caption')
if e:sys.exit('VIDEO CHECK FAILED: '+'; '.join(e))
print(f'OK {d:.1f}s, mean volume {m[1]} dB')
P
mv out/new.mp4 out/reel.mp4; rm -rf out/frames; echo out/reel.mp4
