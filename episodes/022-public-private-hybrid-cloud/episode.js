import {THREE,COL,show,ramp,ease,lerp,chip,label,person,cloud,screen,server,database,flow,terminal,cube,hotel,house,roundBox,glow,metalMat,place} from '../../studio/studio.js';
const PUB=COL.blue,PRI=COL.orange,HYB=COL.green;
const disc=(r,c)=>{const g=new THREE.Group(),a=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.94,.16,64),metalMat('#22335f')),b=new THREE.Mesh(new THREE.TorusGeometry(r,.03,8,72),glow(c,1.6));b.rotation.x=Math.PI/2;b.position.y=.07;g.add(a,b);return g};
// A glass cell that keeps one company's machines apart
const cell=(c,w,h)=>{const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.BoxGeometry(w,h,.9),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.12,depthWrite:false})));for(const y of[-h/2,h/2])g.add(place(roundBox(w,.04,.04,.01,glow(c,1.5)),[0,y,.45]));for(const x of[-w/2,w/2])g.add(place(roundBox(.04,h,.04,.01,glow(c,1.5)),[x,0,.45]));return g};
const panel=(name,c,good,bad)=>screen(4.25,1.4,(g,W,H)=>{g.fillStyle='#0d1938';g.fillRect(0,0,W,H);g.textBaseline='middle';g.font=`800 ${H*.24}px IN`;g.fillStyle=c;g.fillText(name,60,H*.2);
  [[good,COL.green,1],[bad[0],bad[1]?COL.green:COL.orange,bad[1]]].forEach(([t,k,ok],i)=>{const y=H*(.51+i*.28);g.strokeStyle=g.fillStyle=k;g.lineWidth=11;g.lineCap=g.lineJoin='round';g.beginPath();if(ok){g.moveTo(64,y);g.lineTo(82,y+20);g.lineTo(114,y-22)}else{g.moveTo(89,y-24);g.lineTo(89,y+6);g.moveTo(89,y+26);g.lineTo(89,y+27)}g.stroke();g.font=`600 ${H*.19}px IN`;g.fillStyle='#eaf1ff';g.fillText(t,160,y+3)})},{color:c});
export default {number:22,scenes:[
{title:'Hotel, or your own house?',cam:[[-1.7,1.5,17.5,0,0,0],[1.3,.9,16.4,0,0,0]],build({add}){
  add(place(roundBox(6,.12,1.5,.04,metalMat('#1b2a4d')),[0,-2.2,.3]));add(place(roundBox(6,.03,.04,.01,glow(COL.blue,1.4)),[0,-2.13,1.04]));
  const h=add(hotel({p:[-1.55,-2.12,-.3],s:1.3})),o=add(house({p:[1.75,-2.12,-.2],s:1.15})),me=add(person(COL.cyan,{s:.55})),q=add(chip('?',COL.red,{h:.6})),sv=add(server(null,COL.cyan,{p:[1.75,1.55,.2],units:3,s:.75}));
  return(u,{said})=>{show(h,.3+ramp(u,.3,.5));show(o,.3+ramp(u,1.3,.5));const x=Math.sin(u*1.5)*1.25;me.position.set(x,-1.75+Math.abs(Math.sin(u*7))*.1,1);me.rotation.z=-Math.cos(u*1.5)*.12;q.position.set(x,-.75,1.1);show(q,ramp(u,.8,.3));show(sv,said(1,.5));sv.rotation.y=Math.sin(u*1.6)*.35}}},
{title:'Public, private, hybrid',cam:[[1.2,2.2,17.4,0,0,0],[-.6,1.8,16.4,0,0,0]],build({add}){
  const d=add(disc(2.3,COL.cyan));d.position.y=-1.75;const h=add(hotel({})),o=add(house({}));
  const N=[['Public cloud',PUB,'The hotel'],['Private cloud',PRI,'Your own house'],['Hybrid cloud',HYB,'Both, connected']].map(([a,c,b])=>[add(chip(a,c,{h:.62,p:[0,2.4,.6]})),add(label(b,{h:.42,p:[0,-2.42,.6]}))]);
  const f=add(flow([[-.85,.9,.9],[.05,1.35,1],[1.15,.35,.9]],{color:HYB,n:3,speed:.5}));
  return(u,{said})=>{const a=ease(said(1,.8,-.1)),b=ease(said(2,.8,-.1)),g=Math.PI*a+Math.PI/2*b;d.rotation.y=g;
   [[h,0,1.12],[o,Math.PI,1.35]].forEach(([m,z,s])=>{const n=g+z,c=(1+Math.cos(n))/2;m.position.set(Math.sin(n)*1.2,-1.67,Math.cos(n)*1.1);m.scale.setScalar(s*(.5+.5*c+.22*b));m.rotation.y=Math.sin(u*.9)*.15});
   const on=[ramp(u,.2,.35)*(1-said(1,.25,-.1)),said(1,.35,.15)*(1-said(2,.25,-.1)),said(2,.35,.15)];N.forEach(([x,y],i)=>{show(x,on[i]);show(y,on[i])});f.userData.go(u,said(2,.5,.7))}}},
{title:'Who shares the hardware?',cam:[[-1.2,1.3,17.5,0,0,0],[.9,.8,16.4,0,0,0]],build({add}){
  const C=[COL.blue,COL.purple,COL.cyan],X=[-1.95,0,1.95],V=[];
  const base=(y,w,c)=>{add(place(roundBox(w,.34,1.2,.06,metalMat('#22335f')),[0,y,0]));add(place(roundBox(w,.04,.04,.01,glow(c,1.6)),[0,y+.1,.61]));for(let i=0;i<5;i++)add(place(roundBox(.1,.06,.03,.01,glow(COL.green,1.6)),[-w/2+.3+i*.2,y-.04,.61]))};
  base(.55,5.9,PUB);base(-2.05,3.1,PRI);const pt=add(chip('Public cloud',PUB,{h:.5,p:[0,2.5,.5]})),pr=add(chip('Private cloud',PRI,{h:.5,p:[0,-2.52,.8]}));
  const cs=X.map((x,i)=>{const g=add(place(cell(C[i],1.75,1.2),[x,1.36,0]));g.add(label('Company '+'ABC'[i],{h:.31,p:[0,.38,.6]}));for(const d of[-.38,.38]){const v=cube(null,C[i],{p:[d,-.22,.1],size:.42});g.add(v);V.push(v)}return g});
  const mine=add(place(cell(PRI,2.8,1.1),[0,-1.28,0]));mine.add(label('Only your company',{h:.31,p:[0,.34,.6]}));for(const d of[-.85,0,.85]){const v=cube(null,PRI,{p:[d,-.24,.1],size:.42});mine.add(v);V.push(v)}
  const f=add(flow([[-1.95,.36,.5],[-2.35,-.35,.6],[-2.2,-1.1,.5],[-1.42,-1.35,.4]],{color:HYB,n:3,speed:.5})),l=add(chip('Hybrid link',HYB,{h:.44,p:[-.75,-.18,.9]}));
  return(u,{said})=>{cs.forEach((o,i)=>show(o,said(0,.4,.3+i*.5)));show(mine,said(1,.45));show(pr,said(1,.35,.1));pt.position.y=2.5;f.userData.go(u,said(2,.6));show(l,said(2,.4,.3));V.forEach((v,i)=>v.rotation.set(Math.sin(u+i)*.2,u*.8+i,0))}}},
{title:'Pros and cons',cam:[[1.2,1.1,17.5,0,0,0],[-.6,.6,16.4,0,0,0]],build({add}){
  const P=[['Public',PUB,'Starts fast',['Pay for what you use',1]],['Private',PRI,'More control',['You plan the capacity',0]],['Hybrid',HYB,'Best of both',['Harder to run',0]]],Y=[1.72,0,-1.72];
  const r=P.map(([n,c,g,b],i)=>add(place(panel(n,c,g,b),[.88,Y[i],0]))),m=[add(hotel({p:[-2.25,Y[0]-.72,.1],s:.5})),add(house({p:[-2.25,Y[1]-.6,.1],s:.66})),add(hotel({p:[-2.6,Y[2]-.6,0],s:.38})),add(house({p:[-1.85,Y[2]-.6,.3],s:.36}))];
  return(u,{said})=>{r.forEach((o,i)=>{const k=said(i,.45);show(o,k);const live=k*(i<2?1-said(i+1,.3):1);o.position.z=live*.3;o.rotation.y=Math.sin(u*1.1+i)*.05});m.forEach((o,j)=>{const i=Math.min(j,2);show(o,said(i,.4,.1+(j==3?.3:0)));o.rotation.y=Math.sin(u*1.4+j)*.3})}}},
{title:'Example: an online shop',cam:[[-1,1,17.4,0,0,0],[.7,.5,16.4,0,0,0]],build({add}){
  const L=[['$ aws ec2 create-vpn-connection \\',COL.cyan],['    --type ipsec.1 \\'],['    --customer-gateway-id cgw-0a1b2c3d \\',COL.orange],['    --vpn-gateway-id vgw-0e4f5a6b',COL.blue]],t=add(terminal('Terminal',L,{p:[0,-1.55,0],w:5.8,h:2.15,size:.0385}));
  const d=add(database(null,PRI,{p:[-2.05,1.1,0],s:.8})),dl=add(label('Customer records',{h:.31,p:[-1.95,.12,.5]})),dn=add(chip('Own servers',PRI,{h:.42,p:[-2,2.3,.4]}));
  const c=add(chip('AWS',PUB,{h:.42,p:[1.65,2.45,.4]})),sv=[0,-1,1].map((k,i)=>add(server(null,PUB,{p:[1.65+k*.92,1.2,i?-.1:.1],units:3,s:.52}))),sl=add(label('Website',{h:.31,p:[1.65,.12,.5]}));
  const f=add(flow([[-1.4,1.1,.4],[-.55,1.32,.5],[.35,1.1,.4]],{color:HYB,n:3,speed:.55})),v=add(chip('VPN',HYB,{h:.42,p:[-.5,1.85,.6]}));
  return(u,{said})=>{[d,dl,dn].forEach((o,i)=>show(o,said(0,.4,.5+i*.15)));[c,sv[0],sl].forEach((o,i)=>show(o,said(0,.4,2.6+i*.15)));t.userData.type(said(1,2.2));f.userData.go(u,said(1,.6,1.6));show(v,said(1,.4,1.8));sv.slice(1).forEach((o,i)=>show(o,said(2,.4,.5+i*.6)));d.rotation.y=u*.5;sv.forEach((o,i)=>{o.position.y=1.2+Math.sin(u*2+i)*.04})}}},
{title:'Rent, own, or connect both',cam:[[1.1,1.5,17.8,0,0,0],[-.6,1,16.5,0,0,0]],build({add}){
  const isl=(x,y,c)=>{const g=add(new THREE.Group());g.position.set(x,y,0);const r=new THREE.Mesh(new THREE.ConeGeometry(1.12,1,9),metalMat('#2a3a63',.6));r.rotation.x=Math.PI;r.position.y=-.58;g.add(disc(1.18,c),r);return g},a=isl(-1.8,-1.1,PUB),b=isl(1.8,-.5,PRI);a.add(hotel({p:[0,.08,-.1],s:.95}));b.add(house({p:[0,.08,-.1],s:.95}));
  const cv=new THREE.CatmullRomCurve3([[-.75,-.98,.5],[0,-.35,.6],[.75,-.4,.5]].map(p=>new THREE.Vector3(...p))),pl=[...Array(9)].map((_,i)=>{const k=i/8,q=cv.getPoint(k),t=cv.getTangent(k),o=add(roundBox(.17,.07,.7,.02,glow(HYB,.9)));o.position.copy(q);o.rotation.z=Math.atan2(t.y,t.x);return o}),me=add(person(COL.cyan,{s:.36}));
  const l=[add(chip('Rent',PUB,{h:.5,p:[-1.8,-2.45,.7]})),add(chip('Own',PRI,{h:.5,p:[1.8,-2.45,.7]})),add(chip('Connect',HYB,{h:.5,p:[0,-1.65,1]}))],nx=add(chip('Next: Regions and Availability Zones',COL.cyan,{h:.42,p:[0,2.6,0]}));
  return(u,{said})=>{const w=Math.sin(u*1.3)*.05;a.position.y=-1.1+w;b.position.y=-.5-w;l.forEach((o,i)=>show(o,said(0,.35,.7+i*.75)));pl.forEach((o,i)=>show(o,said(0,.25,2+i*.08)));const k=ease(said(0,2,2.9)),q=cv.getPoint(k);me.visible=said(0,.1,2.8)>0;me.position.set(q.x,q.y+.28+Math.abs(Math.sin(u*8))*.05,q.z);show(nx,said(1,.4,.3))}}}]};
