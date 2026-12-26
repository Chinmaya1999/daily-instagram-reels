// Shared drawing engine for the Reels. Each reel.js sets window.REEL; see DAILY.md.
const C=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),L=(a,b,k)=>a+(b-a)*k,P=(t,a,d)=>C((t-a)/d);
const io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,out=k=>1-Math.pow(1-k,3),back=k=>k<=0?0:k>=1?1:1+2.4*Math.pow(k-1,3)+1.4*Math.pow(k-1,2);
const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mix=(a,b,k)=>{a=hx(a);b=hx(b);return`rgb(${a.map((v,i)=>Math.round(L(v,b[i],k)))})`};
const INK='#2B1B5A',CREAM='#FFF6E3';
const circ=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const G=(x,y,s,c,r=0)=>s<=0.001?'':`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${c}</g>`;
function sun(o){let {x,y,s=1,sq=0,rot=0,sleep=0,mouth='smile',L:l,R:r,ray=1,t,look=0}=o,R=170,g='';
 for(let i=0;i<12;i++){let a=i*30+t*14,len=(i%2?34:52)*ray*(1+.12*Math.sin(t*6.28+i));g+=`<rect x="-15" y="${-R-34-len}" width="30" height="${len+8}" rx="15" fill="#FFB52E" transform="rotate(${a})"/>`}
 let arm=(sx,h)=>h?`<path d="M${sx*140} 40 Q${(sx*140+h[0])/2+sx*(h[2]??40)} ${(40+h[1])/2+(h[3]??50)} ${h[0]} ${h[1]}" fill="none" stroke="#F59A1C" stroke-width="34" stroke-linecap="round"/>${circ(h[0],h[1],27,'#FFCB45')}`:'';
 let bl=(t%2.7)<.13?1:0,c=Math.max(sleep,bl),eye=e=>c>.5?`<path d="M${e-24} -18 q24 ${sleep>.5?22:14} 48 0" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`:`<ellipse cx="${e+look*7}" cy="-20" rx="17" ry="23" fill="${INK}"/>${circ(e+6+look*7,-28,6,'#fff')}`;
 let m={smile:`<path d="M-42 34 Q0 84 42 34" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`,open:`<path d="M-46 28 Q0 38 46 28 Q40 96 0 96 Q-40 96 -46 28Z" fill="${INK}"/><path d="M-24 82 Q0 58 24 82 Q12 95 0 95 Q-12 95 -24 82Z" fill="#FF6F7D"/>`,o:`<ellipse cx="0" cy="52" rx="19" ry="23" fill="${INK}"/>`,flat:`<path d="M-20 48 Q0 56 20 48" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`}[mouth];
 return`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s*(1+sq)} ${s*(1-sq)})">${g}${o.back?arm(-1,l)+arm(1,r):''}${circ(0,0,R,'#FFCB45')}<path d="M-120 -78 A143 143 0 0 1 -30 -140" fill="none" stroke="#FFE79A" stroke-width="20" stroke-linecap="round"/>${eye(-62)}${eye(62)}${circ(-104,28,25,'#FF9A5C','opacity=".75"')}${circ(104,28,25,'#FF9A5C','opacity=".75"')}${m}${o.back?'':arm(-1,l)+arm(1,r)}</g>`}
const spark=(x,y,k,c='#fff')=>k<=0||k>=1?'':G(x,y,Math.sin(k*3.14)*1.1,`<path d="M0 -34 Q5 -5 34 0 Q5 5 0 34 Q-5 5 -34 0 Q-5 -5 0 -34Z" fill="${c}"/>`,k*60);

const SCENE=4; // seconds per scene, equal to 8 beats at 120 bpm
const st=i=>i*SCENE;
function draw(t){
 const SC=REEL.scenes,N=SC.length-1,END=st(N)+5;
 const i=Math.min(N,Math.floor(t/SCENE)),u=t-st(i),c=SC[i],pc=SC[Math.max(0,i-1)];
 const en=j=>j==N?END+9:st(j)+SCENE;
 const vis=(t,j,d=.12)=>back(P(t,st(j)+d,.45))*(1-io(P(t,en(j)-.28,.25)));
 const k=io(P(t,st(i),.7)),p=pc.pal.map((q,j)=>mix(q,c.pal[j],k));
 let s=`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset=".8" stop-color="${p[1]}"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#g)"/>`;
 const lv=(a,b)=>L(a||0,b||0,k),night=lv(pc.stars,c.stars),day=lv(pc.clouds,c.clouds);
 if(night>0)for(let j=0;j<46;j++)s+=circ((j*397)%1080,(j*251)%1150,2.5+(j%3)*1.6,'#fff',`opacity="${night*(.35+.45*Math.abs(Math.sin(t*1.7+j)))}"`);
 if(day>0)[[150,860,1],[820,760,.8],[520,640,.6]].forEach(([X,Y,z],j)=>{s+=`<g opacity="${day*.75}" transform="translate(${(X+t*14*(j+1)*.8)%1300-110} ${Y}) scale(${z})"><path d="M-110 30 a48 48 0 0 1 30 -84 a70 70 0 0 1 128 -14 a52 52 0 0 1 62 98Z" fill="#fff"/></g>`});
 s+=`<path d="M0 1450 Q270 1290 560 1420 T1080 1370 V1920 H0Z" fill="${p[2]}"/>`;
 const q=io(P(t,st(i),.6)),S=L(pc.size||1.15,c.size||1.15,q),o={x:L(pc.at[0],c.at[0],q),y:L(pc.at[1],c.at[1],q)+Math.sin(t*3.14)*7,s:S,t};
 if(i>0)o.sq=-.1*Math.sin(P(t,st(i),.5)*3.14);
 const front=`<path d="M0 1590 Q300 1450 640 1560 T1080 1530 V1920 H0Z" fill="${p[3]}"/>`;
 // A scene returns: under (behind the character), prop (in front of it), ov (on top)
 const r=c.draw?c.draw({t,u,i,o,S,vis:(d)=>vis(t,i,d)})||{}:{};
 s+=(r.under||'')+(c.behindHill?sun(o)+front:front+sun(o))+(r.prop||'')+(r.ov||'');
 if(i>0&&i<N){const n=N-1,w=(740-10*(n-1))/n,a=back(P(t,st(1)+.1,.4))*(1-io(P(t,st(N)-.3,.25))),col=c.ink||INK;let g='';
  for(let j=0;j<n;j++){const f=C((t-st(j+1))/SCENE),X=-370+j*(w+10);g+=`<rect x="${X}" y="-9" width="${w}" height="18" rx="9" fill="${col}" opacity=".25"/>`+(f>0?`<rect x="${X}" y="-9" width="${Math.max(18,w*f)}" height="18" rx="9" fill="${col}"/>`:'')}s+=G(540,285,a,g)}
 document.getElementById('v').innerHTML=s;
 const col=c.ink||INK,ex=i==N?0:io(P(t,en(i)-.25,.22));
 const words=(str,d0,now)=>str.split(' ').map((w,j)=>{const k=now?1:back(P(u,d0+j*.11,.38));return`<span style="opacity:${C(k*2)};transform:translateY(${(1-k)*70}px) scale(${L(.7,1,k)})">${w}</span>`}).join(' ');
 const x=document.getElementById('x');x.style.cssText=`top:${i==0?330:i==N?270:345}px;opacity:${1-ex};transform:translateY(${-60*ex}px);color:${col}`;
 x.innerHTML=(c.tag?`<div class="s" style="font-size:58px;height:105px"><span style="transform:scale(${back(P(u,.05,.4))});background:${col};color:${col==INK?'#fff':c.pal[0]};border-radius:60px;padding:6px 38px 0">${c.tag}</span></div>`:'')
  +`<div id="hd" class="h" style="font-size:${c.z||168}px">${words(c.h,.12,i==0)}</div><div id="sb" class="s" style="font-size:${i==0?76:70}px">${words(c.s,c.sAt??(i==0?2:.5))}</div>`;
}
// Ready-made last scene: a checklist card, rows = [[text, right-hand note], ...] (max 5)
function checklist(rows){return({u,o})=>{o.mouth='open';o.back=1;o.R=[250,-120+Math.sin(u*9)*32,40,20];o.L=[-225,60,40,20];
 const g=rows.map(([w,n],j)=>{const k=back(P(u,.55+j*.25,.35)),Y=-232+j*116;return`<g opacity="${C(k)}">${G(-235,Y,k,circ(0,0,38,'#35B8A6')+'<path d="M-17 1 L-5 14 L19 -13" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>')}<text x="-165" y="${Y+25}" font-size="76" font-weight="800" fill="${INK}">${w}</text><text x="275" y="${Y+20}" text-anchor="end" font-size="50" font-weight="600" fill="#7A6A9E">${n||''}</text></g>`}).join('');
 return{prop:G(540,1165,back(P(u,.15,.5)),`<rect x="-330" y="-320" width="660" height="640" rx="50" fill="#fff"/>${g}`)}}}
