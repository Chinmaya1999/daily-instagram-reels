"""usage: voice.py <episode dir> <out dir>. Speaks narration.json, writes voice.wav and timing.json."""
import json,os,re,sys,urllib.request,subprocess
import numpy as np,soundfile as sf
D,O=sys.argv[1:3];C=os.environ.get('VOICE_CACHE',os.path.expanduser('~/.cache/kokoro'));os.makedirs(C,exist_ok=True)
U='https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
for f,n in(('kokoro-v1.0.onnx',325532387),('voices-v1.0.bin',28214398)):
    p=f'{C}/{f}'
    if not os.path.exists(p) or os.path.getsize(p)!=n:subprocess.run(['curl','-fsSL','--retry','3','-o',p,U+f],check=True)
from kokoro_onnx import Kokoro
k=Kokoro(f'{C}/kokoro-v1.0.onnx',f'{C}/voices-v1.0.bin');J=json.load(open(D+'/narration.json'))
R=24000;out=[];pos=0;scenes=[];words=[]
def silence(s):
    global pos;n=int(s*R);out.append(np.zeros(n,np.float32));pos+=n
for i,sc in enumerate(J['scenes']):
    st=pos/R;silence(.15 if i==0 else .4);lines=[]
    for ln in sc:
        ln=ln if isinstance(ln,dict) else{'text':ln};text=ln['text'];say=ln.get('say',text)
        a,_=k.create(say,voice=J.get('voice','am_michael'),speed=J.get('speed',1.08),lang='en-us')
        on=np.flatnonzero(abs(a)>.012);a=a[max(0,on[0]-600):on[-1]+1800].astype(np.float32);s0=pos/R;d=(len(a)-1500)/R
        ws=text.split();wt=[len(re.sub(r'\W','',w))+1.6+(2.6 if w[-1] in ',:;' else 0) for w in ws];cum=np.cumsum([0]+wt)/sum(wt)
        groups=[];cur=[]
        for w in ws:
            if cur and (len(' '.join(cur+[w]))>27 or cur[-1][-1] in ',:;.?!'):groups.append(cur);cur=[]
            cur.append(w)
        groups.append(cur)
        # do not leave one word alone on screen
        for q in range(1,len(groups)):
            if len(groups[q])==1 and len(groups[q-1])>2 and groups[q-1][-1][-1] not in ',:;.?!':
                groups[q].insert(0,groups[q-1].pop())
                if len(groups[q-1])>3:groups[q].insert(0,groups[q-1].pop())
        n=0
        for g in groups:
            for j,_w in enumerate(g):words.append({'start':s0+d*float(cum[n]),'end':s0+d*float(cum[n+1]),'group':g,'i':j});n+=1
        words[-1]['end']+=.12;lines.append({'start':s0,'end':s0+d,'text':text});out.append(a);pos+=len(a);silence(.12)
    silence(.25 if i<len(J['scenes'])-1 else 1.1);scenes.append({'start':st,'end':pos/R,'lines':lines})
sf.write(O+'/voice.wav',np.concatenate(out),R);dur=pos/R
json.dump({'duration':dur,'scenes':scenes,'words':words},open(O+'/timing.json','w'))
print(f'voice: {dur:.1f}s, scenes '+' '.join(f"{s['end']-s['start']:.1f}" for s in scenes))
if not 25<=dur<59:sys.exit('LENGTH CHECK FAILED: must be 25 to 59 seconds (aim for 45 to 57); edit narration.json')
