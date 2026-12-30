import {THREE,COL,show,ramp,ease,lerp,chip,label,person,cloud,screen,pizza,oven,pizzaBox,roundBox,glow,metalMat,place} from '../../studio/studio.js';
const YOU=COL.cyan,THEY=COL.green,NAMES=['IaaS','PaaS','SaaS'],NC=[COL.blue,COL.purple,COL.orange];
// One manager's layer in a stack: the text is painted on the front of a slab
const slab=(t,c,w=1.85,h=.62)=>{const g=new THREE.Group(),s=screen(w,h,(q,W,H)=>{q.fillStyle=c==YOU?'#1258b8':'#0f7a48';q.fillRect(0,0,W,H);q.textAlign='center';q.textBaseline='middle';q.font=`800 ${H*.42}px IN`;q.fillStyle='#ffffff';q.fillText(t,W/2,H*.53)},{color:c});g.add(s,place(roundBox(w,h*.9,.7,.05,metalMat('#22335f')),[0,0,-.42]));return g};
// A window with a large title; type(k) writes the lines
const win=(title,c,lines,p,h)=>{const n=lines.reduce((a,l)=>a+l[0].length,0);let last=-1;const paint=k=>(g,W,H)=>{let left=Math.round(k*n);g.fillStyle='#060c1f';g.fillRect(0,0,W,H);g.fillStyle='#16244a';g.fillRect(0,0,W,120);g.textBaseline='middle';g.textAlign='left';g.font='800 66px IN';g.fillStyle=c;g.fillText(title,46,64);g.font='700 72px JB';
  lines.forEach(([s,q],i)=>{const z=s.slice(0,Math.max(0,left));left-=s.length;g.fillStyle=q||'#dfe9ff';g.fillText(z,46,186+i*104);if(g.measureText(s).width>W-70)(window.__warn??=[]).push('line too wide: '+s)})};
  const m=screen(5.7,h,paint(0),{p,color:c});m.userData.type=k=>{const q=Math.round(k*n);if(q!==last){last=q;m.userData.redraw(paint(k))}};return m};
const mail=st=>(g,W,H)=>{g.fillStyle='#060c1f';g.fillRect(0,0,W,H);g.fillStyle='#16244a';g.fillRect(0,0,W,120);g.textBaseline='middle';g.textAlign='left';g.font='800 66px IN';g.fillStyle=COL.orange;g.fillText('SaaS · Gmail',46,64);
  if(!st){g.fillStyle='#1a2a55';g.beginPath();g.roundRect(46,180,960,140,30);g.fill();g.font='600 68px IN';g.fillStyle='#bcd4ff';g.fillText('you@example.com',90,254);g.fillStyle=COL.orange;g.beginPath();g.roundRect(1060,180,590,140,30);g.fill();g.fillStyle='#1a1005';g.textAlign='center';g.font='800 72px IN';g.fillText('Sign in',1355,254)}
  else['Welcome to your inbox','Team lunch on Friday'].forEach((s,i)=>{const y=190+i*112;g.fillStyle=COL.green;g.beginPath();g.arc(80,y,20,0,7);g.fill();g.font='600 70px IN';g.fillStyle='#eaf1ff';g.fillText(s,140,y+4)})};
export default {number:21,scenes:[
{title:'Cook it, or order it?',cam:[[-1.5,1.6,17.5,0,0,0],[1,.9,16.4,0,0,0]],build({add}){
  const c=add(cloud(null,COL.blue,{p:[0,1.25,-1.4],s:1.5})),z=add(pizza({p:[0,1.2,.6],s:1.25})),o=add(oven({p:[-1.95,-1.2,0],s:.72})),b=add(pizzaBox({p:[1.95,-1.5,0],s:.72})),me=add(person(YOU,{p:[0,-1.9,.3],s:.8}));
  const l=[add(chip('Cook',COL.orange,{h:.5,p:[-1.95,-2.4,.6]})),add(chip('Order',COL.green,{h:.5,p:[1.95,-2.4,.6]}))],q=add(chip('?',COL.red,{h:.6,p:[0,-.72,.9]}));
  return(u,{said})=>{const k=ease(said(1,.7));z.rotation.set(-.35,Math.sin(u*.9)*.25,u*.35);z.scale.setScalar(1.25-.35*k);show(c,k);show(o,.2+ramp(u,.9,.4));show(l[0],ramp(u,1.3,.35));show(b,.2+ramp(u,1.8,.4));show(l[1],ramp(u,2.2,.35));b.userData.open(.5+.5*Math.sin(u*1.6-1));me.rotation.z=Math.sin(u*2.4)*.16;show(q,said(0,.4,2.4))}}},
{title:'Three ways to get one pizza',cam:[[1.3,1.1,17.5,0,0,0],[-.7,.7,16.4,0,0,0]],build({add}){
  const X=[-2.05,0,2.05],Hh=[2.05,1.15,.3],z=X.map(x=>add(pizza({s:.8}))),n=NAMES.map((t,i)=>add(chip(t,NC[i],{h:.52,p:[X[i],.42,.7]}))),bars=X.map((x,i)=>{const b=roundBox(1.15,1,.8,.06,new THREE.MeshStandardMaterial({color:NC[i],metalness:.3,roughness:.5,emissive:NC[i],emissiveIntensity:.05}));add(b);add(place(roundBox(1.55,.12,1,.04,metalMat('#22335f')),[x,-2.22,0]));return b}),l=add(label('Your work',{h:.44,p:[0,-2.55,.8]}));
  return(u,{said})=>{const k=ease(said(0,1,.7)),v=ease(said(1,.7,-.1));z.forEach((o,i)=>{o.position.set(X[i]*k,lerp(.3,1.6,v),i==1?.1:0);o.scale.setScalar(lerp(lerp(1.5,.93,k),.8,v));o.rotation.set(-.3,Math.sin(u+i)*.2,u*.4)});n.forEach((o,i)=>{show(o,said(0,.35,1+i*.45));o.position.y=lerp(-1.1,.42,v)});
   bars.forEach((b,i)=>{b.visible=said(1,.1,.4)>0;const e=Math.max(.02,ease(said(1,.8,.5+i*.35)))*Hh[i];b.scale.y=e;b.position.set(X[i],-2.16+e/2,0)});show(l,said(1,.4,.3))}}},
{title:'Who makes the pizza?',cam:[[-1,1.4,17.4,0,0,0],[.8,.9,16.4,0,0,0]],build({add}){
  const G=[0,1,2].map(()=>add(new THREE.Group())),T=[['The kitchen','The whole pizza'],['Kitchen and base','The toppings'],['Everything','Just eat']];
  G.forEach((g,i)=>{g.add(chip(NAMES[i],NC[i],{h:.66,p:[0,2.42,.8]}),label('You get',{h:.32,color:THEY,p:[-1.55,-1.72,.8]}),chip(T[i][0],THEY,{h:.5,p:[-1.55,-2.25,.8]}),label('You do',{h:.32,color:YOU,p:[1.55,-1.72,.8]}),chip(T[i][1],YOU,{h:.5,p:[1.55,-2.25,.8]}))});
  const ov=oven({p:[-1.25,.75,-.6],s:1});const a=pizza({p:[1.55,.35,.5],s:1.15});G[0].add(ov,a);
  const b=pizza({p:[0,.35,0],s:1.75});G[1].add(b);
  const bx=pizzaBox({p:[0,-.88,0],s:1.02}),me=person(YOU,{p:[-2.35,.15,.2],s:.95});G[2].add(bx,me);
  return(u,{said})=>{const s1=said(1,.35,-.1),s2=said(2,.35,-.1);show(G[0],1-s1);show(G[1],s1*(1-s2));show(G[2],s2);
   a.rotation.set(-.4,Math.sin(u)*.15,u*.12);a.userData.base(said(0,.5,.5));a.userData.sauce(said(0,.5,1.2));a.userData.cheese(said(0,.5,1.8));a.userData.top(said(0,.9,2.3));
   b.rotation.set(-.4,0,Math.sin(u*.6)*.2);b.userData.top(said(1,1.6,1.4));
   const m=ease(said(2,1,.2));bx.position.x=lerp(1.7,.75,m);bx.position.y=-.88+Math.sin(m*Math.PI)*.2;bx.userData.open(ease(said(2,.8,1.4)));me.rotation.z=Math.sin(u*4)*.1;me.position.y=.15+Math.abs(Math.sin(u*5))*.12*said(2,.3,2)}}},
{title:'Who manages what?',cam:[[1.2,1.2,17.6,0,0,0],[-.6,.8,16.5,0,0,0]],build({add}){
  const L=['Hardware','OS','Runtime','App','Data'],own=[1,3,4],X=[-2.05,0,2.05],S=X.map((x,i)=>L.map((t,j)=>add(place(slab(t,j<own[i]?THEY:YOU),[x,0,0])))),n=NAMES.map((t,i)=>add(chip(t,NC[i],{h:.52,p:[X[i],2.35,.5]})));
  add(chip('You manage',YOU,{bg:'#1258b8',h:.5,p:[-1.5,-2.35,.6]}));add(chip('Provider manages',THEY,{bg:'#0f7a48',h:.5,p:[1.25,-2.35,.6]}));
  return(u,{said})=>S.forEach((c,i)=>{show(n[i],said(i,.35,i?.0:.6));c.forEach((o,j)=>{const k=i?said(i,.35,.1+j*.17):said(0,.35,.7+j*.45);show(o,k);const mine=j>=own[i],w=mine?Math.sin(u*3+j*.7)*.07:0;o.position.set(X[i],-1.5+j*.74,(1-ease(k))*1.2+w+(mine?.12:0))})})}},
{title:'One real example of each',cam:[[-1,.9,17.4,0,0,0],[.7,.4,16.4,0,0,0]],build({add}){
  const a=add(win('IaaS · Amazon EC2',COL.blue,[['$ aws ec2 run-instances ...',COL.cyan],['[ec2-user]$ sudo dnf upgrade -y'],['[ec2-user]$ sudo dnf install -y nginx']],[0,1.62,0],1.52)),b=add(win('PaaS · Elastic Beanstalk',COL.purple,[['$ eb deploy',COL.cyan],['# AWS sets up the servers','#8fa6d8']],[0,-.32,0],1.18)),c=add(screen(5.7,1.18,mail(0),{p:[0,-1.98,0],color:COL.orange}));let last=0;
  const cs=new THREE.Shape([[0,0],[0,-.5],[.12,-.39],[.21,-.58],[.3,-.54],[.21,-.35],[.37,-.35]].map(q=>new THREE.Vector2(...q))),cur=add(new THREE.Mesh(new THREE.ExtrudeGeometry(cs,{depth:.04,bevelEnabled:false}),glow('#ffffff',.9)));
  return(u,{said})=>{a.userData.type(said(0,2.5,.2));b.userData.type(said(1,1.8,.5));const st=said(2,.05,1)>=1?1:0;if(st!==last){last=st;c.userData.redraw(mail(st))}
   const on=[said(0,.3)*(1-said(1,.3)),said(1,.3)*(1-said(2,.3)),said(2,.3)];[a,b,c].forEach((o,i)=>{o.scale.setScalar(.93+.05*on[i]);o.position.z=on[i]*.25;o.rotation.y=Math.sin(u*.9+i)*.035});
   const m=ease(said(2,.6,.2));cur.visible=said(2,.1)>0&&!st;cur.position.set(lerp(-.6,2.2,m),lerp(-1.4,-2.05,m),.5)}}},
{title:'How much do you want to cook?',cam:[[-.9,1.5,17.8,0,0,0],[.6,.9,16.5,0,0,0]],build({add}){
  const z=add(pizza({p:[0,1.05,0],s:1.25})),lf=o=>(o.position.x=-.88+o.scale.x/2,o),R=[['IaaS','Rent the kitchen'],['PaaS','Add the toppings'],['SaaS','Just eat']].map(([a,b],i)=>{const y=-.85-i*.75;return[add(chip(a,NC[i],{h:.58,p:[-1.75,y,.6]})),add(lf(label(b,{h:.46,p:[0,y,.6]})))]}),nx=add(chip('Next: public, private, hybrid cloud',COL.orange,{h:.42,p:[0,2.62,.3]}));
  return(u,{said})=>{z.rotation.set(-.45,0,Math.sin(u*.7)*.25);[0,3,6].forEach((s,i)=>z.userData.pull(s,ease(said(0,.5,.75+i*.75))));R.forEach(([a,b],i)=>{show(a,said(0,.35,.65+i*.75));show(b,said(0,.35,.75+i*.75))});show(nx,said(1,.4,.3))}}}]};
