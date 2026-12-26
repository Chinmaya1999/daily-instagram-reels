"""usage: check.py <episode dir> <video>. Last check before a Reel may be posted."""
import json,re,subprocess,sys
D,f=sys.argv[1:3];e=[];T=json.load(open('out/timing.json'));J=json.load(open(D+'/narration.json'))
i=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',f]))
v=next(s for s in i['streams'] if s['codec_type']=='video');d=float(i['format']['duration'])
if (v['width'],v['height'])!=(1080,1920):e.append('wrong size')
if not 25<=d<60 or abs(d-T['duration'])>.3:e.append(f'wrong length {d:.1f}')
if not any(s['codec_type']=='audio' for s in i['streams']):e.append('no sound')
log=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-vf','scale=270:-1,blackdetect=d=0.4:pix_th=0.03,freezedetect=n=0.0003:d=2','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
m=re.search(r'mean_volume: (-?[\d.]+)',log)
if not m or float(m[1])<-32:e.append('silent or too quiet')
if 'black_start' in log:e.append('black picture')
if 'freeze_start' in log:e.append('picture freezes for over 2 seconds')
n=int(re.match(r'\d+',D.rstrip('/').split('/')[-1])[0]);c=open(D+'/caption.txt').read().strip()
if J['episode']!=n:e.append('episode number differs between folder and narration.json')
if f'EPISODE {n}:' not in c.upper():e.append('caption lacks the episode number')
if len(c)>2200 or not 5<=c.count('#')<=30:e.append('caption length or hashtag count')
if e:sys.exit('VIDEO CHECK FAILED: '+'; '.join(e))
print(f'OK episode {n}: {d:.1f}s, volume {m[1]} dB')
