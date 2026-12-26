import json,sys,wave
import numpy as np
# usage: music.py reel.json out.wav
cfg=json.load(open(sys.argv[1]));SC=cfg['scenes'];KEY=cfg.get('key',0);VAR=cfg.get('melody',0)
R=48000;D=SC*4+1;LAST=(SC-1)*2;o=np.zeros((R*D+R*3,2));rng=np.random.default_rng(cfg.get('seed',1))
f=lambda m:440*2**((m+KEY-69)/12)
def add(t,x,g=1,p=0):
    i=int(t*R);x=x[:len(o)-i]*g;o[i:i+len(x),0]+=x*(1-p)**.5;o[i:i+len(x),1]+=x*(1+p)**.5
def T(d):return np.arange(int(d*R))/R
def mar(m,d=.9):
    t=T(d);w=f(m)*2*np.pi*t;return (np.sin(w)*np.exp(-t*5)+.35*np.sin(4*w)*np.exp(-t*16)+.12*np.sin(9.2*w)*np.exp(-t*35))*np.minimum(1,t/.003)
def pad(m,d):
    t=T(d);w=f(m)*2*np.pi*t;return (np.sin(w)+.4*np.sin(2.003*w)+.15*np.sin(3*w))*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.5)
def bass(m):
    t=T(.45);w=f(m)*2*np.pi*t;return (np.sin(w)+.3*np.sin(2*w))*np.exp(-t*5)*np.minimum(1,t/.005)
def kick():
    t=T(.25);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*32))/1))*np.exp(-t*15)
def noise(d,k):
    n=rng.standard_normal(int(d*R));return np.diff(n,prepend=0)*np.exp(-T(d)*k)
def bell(m):
    t=T(1.4);w=f(m)*2*np.pi*t;return (np.sin(w)+.5*np.sin(2.76*w)*np.exp(-t*4))*np.exp(-t*4)
def whoosh():
    d=.5;t=T(d);n=np.convolve(rng.standard_normal(len(t)),np.ones(14)/14,'same');return n*np.sin(np.pi*t/d)**2
# D major, 120 bpm, one chord per 2 s
CH=[[62,66,69],[59,62,66],[55,59,62],[57,61,64]];ME=[[[0,2,1,2,3,2,1,2],[3,2,1,2,0,1,2,1]],[[0,1,2,3,2,1,2,0],[2,3,2,1,0,2,1,2]],[[3,1,2,1,3,2,0,1],[0,1,3,2,1,3,2,1]]][VAR%3]
for b in range(LAST+3):
    t=b*2.;c=CH[b%4] if b<LAST+2 else CH[0]
    if t>=D:break
    for m in c:add(t,pad(m,2.3),.035)
    if t<2:
        for j,m in enumerate([74,78,81,78]):add(j*.5,mar(m),.11)
        continue
    if b==LAST+2:
        for j,m in enumerate([74,78,81,86]):add(t+j*.06,mar(m,1.6),.2)
        add(t,bass(38),.35);continue
    n=c+[c[0]+12]
    for j,k in enumerate(ME[b%2]):add(t+j*.25,mar(n[k]+12),.2 if j%2==0 else .13,.35*(-1)**j)
    for j in(0,.75,1,1.75):add(t+j,bass(c[0]-24+(12 if c[0]<57 else 0)),.3)
    if t>=4:
        for j in range(4):add(t+j*.5,kick(),.42 if j%2==0 else .25)
        for j in(.5,1.5):add(t+j,noise(.12,38),.06)
        for j in range(8):add(t+j*.25+.125*0,noise(.04,110),.03,.3)
for i in range(1,SC):
    add(i*4-.3,whoosh(),.22);add(i*4+.05,bell([74,76,78,81,83,86][(i-1)%6]+12),.07)
# extra sounds from reel.json: [seconds, "alarm" | "sparkle" | "ticks"]
for t,kind in cfg.get('sfx',[]):
    if kind=='alarm':
        for j in range(12):add(t+j*.055,bell(93 if j%2 else 90)[:int(.12*R)]*np.linspace(1,0,int(.12*R)),.07)
    elif kind=='sparkle':
        for j,m in enumerate([86,90,93]):add(t+j*.07,bell(m),.06)
    elif kind=='ticks':
        for j in range(5):add(t+j*.25,bell([86,88,90,93,98][j]),.05)
    else:sys.exit(f'unknown sfx {kind}')
o=o[:R*D];
for d,g in((.19,.16),(.31,.1)):
    k=int(d*R);w=np.zeros_like(o);w[k:]=o[:-k,::-1];o=o+w*g
o=np.tanh(o*1.3);o[-int(.5*R):]*=np.linspace(1,0,int(.5*R))[:,None];o*=.85/abs(o).max()
w=wave.open(sys.argv[2],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((o*32767).astype('<i2').tobytes())
