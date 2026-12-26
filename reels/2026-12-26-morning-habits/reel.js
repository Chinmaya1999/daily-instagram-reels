// सुबह के 5 मिनट: the first Reel, kept as the style reference.
window.REEL={scenes:[
 {h:'सुबह के सिर्फ़ 5 मिनट',z:158,s:'और दिन की बढ़िया शुरुआत',pal:['#17134A', '#4B3387', '#2F2268', '#221851'],at:[540,1390],ink:CREAM,stars:1,behindHill:true,
  draw:({t,u,o,S,vis})=>{let under='',prop='',ov='';
  let w=P(u,1.95,.35);if(w<=0){o.sleep=1;o.mouth='flat';o.ray=.35;o.sq=.03*Math.sin(t*3.14);
   for(let j=0;j<3;j++){let z=((u*.55+j/3)%1);ov+=`<text x="${730+z*130+Math.sin(z*6)*18}" y="${1230-z*240}" font-size="${50+z*56}" font-weight="800" fill="${CREAM}" opacity="${Math.sin(z*3.14)*.9*(1-P(u,1.7,.2))}">z</text>`}}
  else{o.y-=230*back(w)+0;o.mouth='open';o.ray=1+.4*Math.sin(P(u,1.95,.6)*3.14);let a=out(w);o.L=[-L(150,275,a),L(60,-110,a)+Math.sin(u*12)*14,40,30];o.R=[L(150,275,a),L(60,-110,a)-Math.sin(u*12)*14,40,30]}
  let ring=u>1.3&&u<2.5?Math.sin(u*70)*9:0;prop+=G(215,1500,1.1,`<rect x="-62" y="62" width="22" height="34" rx="9" fill="#FFF6E3" transform="rotate(25 -50 75)"/><rect x="40" y="62" width="22" height="34" rx="9" fill="#FFF6E3" transform="rotate(-25 50 75)"/>${circ(-50,-72,30,'#FF6F7D')}${circ(50,-72,30,'#FF6F7D')}${circ(0,0,88,'#FF6F7D')}${circ(0,0,66,CREAM)}<path d="M0 0 V-44 M0 0 L26 22" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`,ring);
  if(ring)for(let j=0;j<3;j++)ov+=`<path d="M${215-45+j*45} ${1350-(j==1?25:0)} l${(j-1)*22} -44" stroke="#FFD35C" stroke-width="13" stroke-linecap="round" opacity="${.5+.5*Math.sin(u*40+j)}"/>`
  return{under,prop,ov}}},
 {tag:'मिनट 1',h:'पानी पियो',s:'उठते ही एक गिलास',pal:['#2E2170', '#A34D96', '#4A2C7E', '#35205F'],at:[540,1130],ink:CREAM,stars:.6,
  draw:({t,u,o,S,vis})=>{let under='',prop='',ov='';
  let lift=io(P(u,.7,.5))*(1-io(P(u,2.9,.35))),lev=1-io(P(u,1.2,1.5)),hxp=L(270,95,lift),hy=L(70,62,lift);o.R=[hxp+48,hy+20,60,70];o.L=[-215,130,40,20];o.mouth=lift>.9?'o':u>2.9?'open':'smile';o.sleep=lift>.9?1:0;if(lift>.9)o.sq=.025*Math.sin(u*18);
  let v=vis(),H=170*lev,rot=-lift*52;
  prop+=G(o.x+hxp*S+10,o.y+hy*S-10,v*1.15,`<clipPath id="c"><path d="M-58 -95 L58 -95 L45 95 L-45 95Z"/></clipPath><path d="M-58 -95 L58 -95 L45 95 L-45 95Z" fill="#fff" opacity=".35"/><g clip-path="url(#c)"><g transform="rotate(${-rot})"><rect x="-200" y="${95-H}" width="400" height="400" fill="#55C8F5"/><path d="M-200 ${95-H} q50 ${10*Math.sin(u*9)} 100 0 t100 0 t100 0 t100 0" stroke="#C9F1FF" stroke-width="9" fill="none"/></g></g><path d="M-58 -95 L-45 95 L45 95 L58 -95" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>`,rot);
  for(let j=0;j<4;j++)ov+=spark(o.x+[-300,310,-240,270][j],o.y+[-160,-190,-280,-40][j],P(u,2.95+j*.08,.6),'#A8E9FF')
  prop+=circ(o.x+o.R[0]*S,o.y+o.R[1]*S,31,'#FFCB45');
  return{under,prop,ov}}},
 {tag:'मिनट 2',h:'बिस्तर ठीक करो',z:134,s:'दिन का पहला काम पूरा',pal:['#58378F', '#F0788C', '#7A3F88', '#56306F'],at:[540,1050],ink:CREAM,
  draw:({t,u,o,S,vis})=>{let under='',prop='',ov='';
  let v=vis(),m=1-io(P(u,.9,1.3)),pull=io(P(u,.9,1.3)),e=n=>m*70*Math.sin(n*2.3+1);
  o.L=[L(-60,-235,pull),165,30,10];o.R=[L(60,235,pull),165,30,10];o.mouth=u>2.3?'open':'smile';o.look=u<2.2?Math.sin(u*4):0;
  let top=`M-330 ${-20+e(1)} C-220 ${-60+e(2)*1.5} -120 ${-10+e(3)*1.6} 0 ${-30+e(4)*1.4} S230 ${-60+e(5)*1.6} 330 ${-20+e(6)}`;
  prop+=G(540,1400,v,`<rect x="-400" y="-150" width="46" height="330" rx="22" fill="#7B4326"/><rect x="354" y="-150" width="46" height="330" rx="22" fill="#7B4326"/><rect x="-370" y="-10" width="740" height="120" rx="30" fill="#FFF6E3"/>${G(L(-190,-165,pull),-62,1,`<rect x="-115" y="-48" width="230" height="96" rx="42" fill="#fff" stroke="#E6D6F2" stroke-width="7"/>`,m*-22)}${G(L(215,165,pull),-62,1,`<rect x="-115" y="-48" width="230" height="96" rx="42" fill="#fff" stroke="#E6D6F2" stroke-width="7"/>`,m*30)}<path d="${top} L350 125 Q0 ${145+m*30} -350 125Z" fill="#35B8A6"/><path d="${top}" fill="none" stroke="#A7EBDD" stroke-width="26" stroke-linecap="round"/><rect x="-385" y="110" width="770" height="50" rx="20" fill="#96552F"/>`);
  for(let j=0;j<5;j++)ov+=spark([180,380,560,740,900][j],[1300,1240,1330,1250,1320][j],P(u,2.3+j*.09,.7))
  return{under,prop,ov}}},
 {tag:'मिनट 3',h:'गहरी साँस लो',z:146,s:'धीरे-धीरे, 1 मिनट',pal:['#FF9F7D', '#FFD594', '#D9727C', '#A94F79'],at:[540,1110],clouds:.6,
  draw:({t,u,o,S,vis})=>{let under='',prop='',ov='';
  let a=u<.5?0:u<2.1?io(P(u,.5,1.6)):1-io(P(u,2.1,1.6));o.s=S*L(.86,1.18,a);o.sleep=1;o.mouth=u>2.1?'o':'smile';o.ray=L(.5,1.25,a);o.L=[-120,140,60,30];o.R=[120,140,60,30];
  let v=vis();for(let j=3;j>0;j--)under+=circ(o.x,o.y,(L(215,275,a)+j*L(18,62,a))*v,'#fff',`opacity="${.2}"`);
  let lab=u<2.1?'साँस अंदर':'साँस बाहर',la=u<2.1?P(u,.45,.25)*(1-P(u,1.95,.15)):P(u,2.1,.25)*(1-P(u,3.65,.2));ov+=`<text x="540" y="1625" text-anchor="middle" font-size="84" font-weight="800" fill="${CREAM}" opacity="${la}">${lab}</text>`
  return{under,prop,ov}}},
 {tag:'मिनट 4',h:'स्ट्रेच करो',s:'शरीर को जगाओ',pal:['#FFC27C', '#FFEBB4', '#74B08A', '#4C8E7C'],at:[540,1190],clouds:1,
  draw:({t,u,o,S,vis})=>{let under='',prop='',ov='';
  let up=io(P(u,.4,.5)),w=Math.sin(C(u-.9,0,3)*3.14),ln=u>.9?w:0;o.rot=ln*17;o.x+=ln*50;o.sq=-.1*up*(1-Math.abs(ln)*.3);o.back=1;o.L=[L(-250,-110,up),L(90,-285,up),L(40,-60,up),-20];o.R=[L(250,110,up),L(90,-285,up),L(40,60,up),-20];o.mouth='open';o.look=ln;
  for(let q2 of[-1,1]){let a=C(ln*q2);ov+=`<g opacity="${a}" stroke="#fff" stroke-width="15" stroke-linecap="round" fill="none"><path d="M${540+q2*375} 980 q${q2*46} 90 0 180"/><path d="M${540+q2*425} 1010 q${q2*32} 60 0 120"/></g>`}
  return{under,prop,ov}}},
 {tag:'मिनट 5',h:'1 लक्ष्य लिखो',z:148,s:'आज का सबसे ज़रूरी काम',pal:['#8AD6F0', '#E4F7E9', '#7CC58D', '#4FA37C'],at:[540,1010],clouds:1,
  draw:({t,u,o,S,vis})=>{let under='',prop='',ov='';
  let v=vis(),w=P(u,.7,1.2),ck=back(P(u,2.35,.35)),px=L(-150,175,w),py=8+Math.sin(w*40)*13,d='M-150 8';for(let j=1;j<=w*60;j++){let z=j/60;d+=` L${L(-150,175,z)} ${8+Math.sin(z*40)*13}`}
  o.mouth=u>2.35?'open':'smile';o.look=u<2?L(-1,1,w):0;o.L=[-215,150,40,20];
  prop+=G(540,1385,v,`<rect x="-300" y="-150" width="600" height="330" rx="34" fill="#fff"/><path d="M-300 -116 a34 34 0 0 1 34 -34 H266 a34 34 0 0 1 34 34 V-62 H-300Z" fill="#FF6F7D"/><text x="0" y="-84" text-anchor="middle" font-size="62" font-weight="800" fill="#fff">आज का लक्ष्य</text><rect x="-250" y="-24" width="66" height="66" rx="17" fill="${ck>0?'#35B8A6':'#fff'}" stroke="#35B8A6" stroke-width="9"/>${ck>0?G(-217,9,ck,'<path d="M-18 0 L-5 14 L20 -15" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>'):''}<path d="${d}" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M-250 100 H250" stroke="#E9E2F3" stroke-width="9" stroke-linecap="round"/>`);
  let out2=io(P(u,2.05,.3));prop+=G(540+px*v+out2*150,1385+py+out2*-60,v,`<path d="M0 0 L14 -46 L112 -178 L150 -150 L52 -18Z" fill="#FFB52E"/><path d="M0 0 L14 -46 L52 -18Z" fill="#FFE3B8"/><path d="M0 0 L6 -20 L22 -8Z" fill="${INK}"/><path d="M112 -178 L128 -200 q22 -8 40 22 L150 -150Z" fill="#FF6F7D"/>`);
  for(let j=0;j<4;j++)ov+=spark([215,300,150,860][j],[1330,1290,1420,1300][j],P(u,2.4+j*.08,.6),'#FFD35C')
  return{under,prop,ov}}},
 {h:'कल सुबह से शुरू?',z:112,s:'Save कर लो, भूलोगे नहीं',pal:['#6BC9F0', '#DDF5F0', '#7CCB88', '#4DA878'],at:[540,700],clouds:1,size:.72,
  draw:checklist([['पानी','1 मिनट'],['बिस्तर','1 मिनट'],['गहरी साँस','1 मिनट'],['स्ट्रेच','1 मिनट'],['1 लक्ष्य','1 मिनट']])},
]};
