"""usage: audio.py <episode dir> <out dir>. Electronic music and sounds, mixed under voice.wav into mix.wav."""
import json,sys
import numpy as np,soundfile as sf
D,O=sys.argv[1:3];J=json.load(open(D+'/narration.json'));T=json.load(open(O+'/timing.json'));R=48000;dur=T['duration'];N=int(dur*R)
ep=J['episode'];rng=np.random.default_rng(ep);key=[0,3,-2,5,2,-4][ep%6];BPM=112;b=60/BPM;mus=np.zeros((N+R*4,2));fx=np.zeros_like(mus)
f=lambda m:440*2**((m+key-69)/12);tt=lambda d:np.arange(int(d*R))/R
def add(buf,t,x,g,p=0):
    i=int(t*R)
    if i<0 or i>=len(buf):return
    x=x[:len(buf)-i]*g;buf[i:i+len(x),0]+=x*(1-p)**.5;buf[i:i+len(x),1]+=x*(1+p)**.5
def saw(fr,t,n=9):return sum(np.sin(2*np.pi*fr*h*t)/h**1.5 for h in range(1,n))
def pad(m,d):
    t=tt(d);return (saw(f(m),t,5)+saw(f(m)*1.004,t,5))*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.6)
def arp(m):
    t=tt(.4);return saw(f(m),t,6)*np.exp(-t*11)*np.minimum(1,t/.003)
def bass(m):
    t=tt(b*.9);return saw(f(m),t,5)*np.exp(-t*3.5)*np.minimum(1,t/.006)
def kick():
    t=tt(.28);return np.sin(2*np.pi*(46*t+3.2*(1-np.exp(-t*30))))*np.exp(-t*13)
def hat(d,k):return np.diff(rng.standard_normal(int(d*R)),prepend=0)*np.exp(-tt(d)*k)
CH=[[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],[[57,60,64],[52,55,59],[53,57,60],[55,59,62]],[[50,53,57],[57,60,64],[53,57,60],[55,59,62]]][ep%3]
pat=[[0,1,2,3,2,1,2,3],[0,2,1,3,0,2,3,1],[3,2,1,0,1,2,3,2]][(ep//3)%3];bar=4*b;t0=0;n=0
while t0<dur:
    c=CH[n%4]
    for m in c:add(mus,t0,pad(m+12,bar+.4),.022)
    for j in range(8):add(mus,t0+j*b/2,arp((c+[c[0]+12])[pat[j]]+12),.05 if n else .035,.45*(-1)**j)
    if n:
        for j in(0,1.5,2,3.5):add(mus,t0+j*b,bass(c[0]-12),.075)
        for j in range(4):
            add(mus,t0+j*b,kick(),.3);add(mus,t0+(j+.5)*b,hat(.06,70),.018)
    t0+=bar;n+=1
def whoosh():
    d=.6;t=tt(d);x=np.convolve(rng.standard_normal(len(t)),np.ones(18)/18,'same');return x*np.sin(np.pi*t/d)**2
def blip(m,k=22):
    t=tt(.22);return np.sin(2*np.pi*f(m)*t)*np.exp(-t*k)
for i,s in enumerate(T['scenes']):
    if i:add(fx,s['start']-.3,whoosh(),.3)
    for j,l in enumerate(s['lines']):
        add(fx,l['start']+.05,blip(88),.035,.3);add(fx,l['start']+.13,blip(95),.03,-.3)
t=tt(1.2);add(fx,0,np.sin(2*np.pi*(40*t+20*np.exp(-t*4)))*np.exp(-t*3.5),.35)
v,r=sf.read(O+'/voice.wav');v=np.interp(np.arange(N)/R,np.arange(len(v))/r,v);v*=.8/abs(v).max()
e=np.convolve(abs(v),np.ones(4800)/4800,'same');e=np.clip(e/.05,0,1);k=9600;e=np.convolve(e,np.ones(k)/k,'same')
mus=mus[:N]*(1-.5*e)[:,None]*1.15;x=mus+fx[:N]*.8+v[:,None];n=int(.8*R);x[-n:]*=np.linspace(1,0,n)[:,None]
x=np.tanh(x);sf.write(O+'/mix.wav',x*.9/abs(x).max(),R)
db=lambda a:20*np.log10(np.sqrt((a**2).mean())+1e-9);sp=e>.9;print(f'voice over music: {db(v[sp])-db(mus[sp].mean(1)):.1f} dB')
