import {THREE,COL,show,ramp,ease,lerp,laptop,flow,chip,label,terminal,person,cloud,screen,flag,floppy,file,folder,tray,commit,roundBox,glow,metalMat,place} from '../../studio/studio.js';
const mix=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k)),arrow=(c,p)=>{const g=new THREE.Group();g.add(place(roundBox(.09,.34,.09,.03,glow(c,1.6)),[0,.14]));const k=new THREE.Mesh(new THREE.ConeGeometry(.17,.26,20),glow(c,1.6));k.position.y=-.14;k.rotation.x=Math.PI;g.add(k);return place(g,p)};
// Move o along stops, one hop for each progress value; up = height of the jump
const hop=(o,stops,ks,up=.8)=>{let p=stops[0],y=0;ks.forEach((k,i)=>{if(k>0){const e=ease(k);p=mix(stops[i],stops[i+1],e);y=Math.sin(e*Math.PI)*up}});o.position.set(p[0],p[1]+y,p[2])};
const bodyOf=(bad)=>(g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.fillStyle=bad?'#3a0f22':'#0d3a33';g.fillRect(0,H*.17,W,H*.83);g.fillStyle=bad?COL.red:COL.green;g.font=`800 ${H*.26}px IN`;g.fillText(bad?'ERROR':'It works',W/2,H*.48);g.font=`600 ${H*.1}px IN`;g.fillStyle='#dfe9ff';g.fillText(bad?'Something went wrong':'Welcome to the shop',W/2,H*.75);g.textAlign='left'};
export default {number:19,scenes:[
{title:'One small change. App broken.',cam:[[1.5,1.3,17.4,0,0,0],[-1,.7,16.4,0,0,0]],build({add}){
  const ok=add(laptop('shop.com',{p:[0,.35,0],s:1.2,body:bodyOf(0)})),bad=add(laptop('shop.com',{p:[0,.35,0],s:1.2,body:bodyOf(1)}));
  const f=[['app.js',COL.cyan],['app_old.js',COL.purple],['app_final.js',COL.orange]].map(([n,c],i)=>add(file(n,c,{p:[(i-1)*1.95,-1.75,.5],w:1.5,h:1.35,mark:i}))),q=f.map((_,i)=>add(chip('?',COL.red,{h:.55,p:[(i-1)*1.95,-.72,1]})));
  return(u,{said})=>{const b=said(0,.1,1.5)>=1;ok.visible=!b;bad.visible=b;const s=b?Math.exp(-(said(0,3,1.5))*9)*Math.sin(u*45)*.12:0;bad.position.x=s;bad.rotation.y=ok.rotation.y=Math.sin(u*.9)*.1;
   f.forEach((o,i)=>{show(o,.45+said(1,.4,i*.15-.3));o.rotation.y=Math.sin(u*1.3+i)*.2});q.forEach((o,i)=>show(o,said(1,.35,.5+i*.25)))}}},
{title:'Git = save points for your code',cam:[[-1.6,1.1,17.5,0,0,0],[1,.7,16.4,0,0,0]],build({add}){
  const P=[[-2.05,-1.75],[0,-.75],[2.05,.25]],C=[COL.green,COL.green,COL.red];
  P.forEach(([x,y],i)=>{add(roundBox(1.75,.34,1,.08,metalMat('#22335f'))).position.set(x,y,0);add(place(roundBox(1.75,.05,.05,.02,glow(C[i],1.6)),[x,y+.15,.5]));add(label(['Commit 1','Commit 2','A bug!'][i],{h:.38,color:C[i],p:[x,y-.5,.6]}))});
  const fl=[0,1].map(i=>add(flag(COL.green,{p:[P[i][0]-.55,P[i][1]+.17,-.1]}))),sp=add(new THREE.Group());for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.17,.5,16),glow(COL.red,1.1));c.position.set(i*.36-.36,.25,0);sp.add(c)}sp.position.set(2.3,.42,0);
  const pl=add(person(COL.cyan,{s:.6})),sv=add(chip('Saved!',COL.green,{h:.46,p:[-.2,.95,.8]})),d=add(floppy(COL.blue,{p:[-1.75,1.6,0],s:.95}));
  const at=i=>[P[i][0]+(i==2?-.4:.3),P[i][1]+.52,.1],st=[at(0),at(1),at(2),at(1)];
  return(u,{said})=>{show(d,said(0,.5));d.rotation.y=Math.sin(u*1.2)*.45;show(fl[0],.3+said(0,.6));const k=[said(1,.7,.7),said(1,.7,2.6),said(1,.8,4.4)];hop(pl,st,k,.75);show(fl[1],said(1,.4,1.35));sv.material.opacity=said(1,.25,1.5)*(1-said(1,.3,2.5))+said(1,.25,5.15);pl.rotation.z=k[1]>=1&&k[2]<=0?Math.sin(u*30)*.12:0;sp.scale.y=1+Math.sin(u*6)*.1}}},
{title:'Two steps: add, then commit',cam:[[1.2,1.5,17.5,0,0,0],[-.5,1.1,16.4,0,0,0]],build({add}){
  const fo=add(folder(COL.orange,{p:[-1.35,1.75,-.1],s:.95}));add(tray(COL.cyan,{p:[-1.35,-.45,0]}));
  const disc=(c,i)=>{const g=new THREE.Group(),b=new THREE.Mesh(new THREE.CylinderGeometry(.95,.95,.24,48),metalMat('#22335f')),r=new THREE.Mesh(new THREE.TorusGeometry(.955,.03,8,56),glow(c,1.8));r.rotation.x=Math.PI/2;g.add(b,r);return place(g,[-1.35,-2.55+i*.3,0])};[0,1].forEach(i=>add(disc(COL.purple,i)));const nw=add(disc(COL.green,2));
  const fs=[['cart.js',COL.green,-.52],['style.css',COL.cyan,.52]].map(([n,c,x],i)=>[add(file(n,c,{w:.9,h:.95,mark:1+i})),x]);
  add(label('Working folder',{h:.4,p:[1.45,1.85,.4]}));const a=add(chip('git add',COL.cyan,{h:.56,mono:true,p:[1.45,.85,.4]})),s=add(label('Staging area',{h:.4,p:[1.45,-.2,.4]})),c=add(chip('git commit',COL.green,{h:.56,mono:true,p:[1.45,-1.12,.4]})),m=add(label('History',{h:.4,p:[1.45,-1.85,.4]})),g=add(chip('"Fix cart total"',COL.purple,{h:.44,p:[1.45,-2.4,.4]}));
  const r1=add(arrow(COL.cyan,[-.02,.85,.5])),r2=add(arrow(COL.green,[-.02,-1.12,.5]));
  return(u,{said})=>{const k=ease(said(1,1,.3)),q=ease(said(2,.9,.5));fs.forEach(([o,x],i)=>{const p=mix([-1.35+x,1.72,0],[-1.35+x,.22,0],k);p[2]=lerp(.75,.1,ease(ramp(k,.75,.17)));o.position.set(p[0]*(1-q)-1.35*q,lerp(p[1],-1.85,q),p[2]);o.rotation.y=Math.sin(u*1.5+i)*.07;o.visible=q<.98;o.scale.setScalar(.92*(1-q*.75))});
   show(nw,said(2,.4,1.2));show(a,said(1,.4));show(r1,said(1,.4));show(c,said(2,.4));show(r2,said(2,.4));show(g,said(2,.4,2.4));[r1,r2].forEach((o,i)=>o.position.y=[.85,-1.12][i]+Math.sin(u*5)*.06);fo.rotation.y=Math.sin(u)*.08}}},
{title:'More than an undo button',cam:[[0,1.3,17.4,0,0,0],[.6,.5,16.4,0,0,0]],build({add}){
  const pe=add(person(COL.cyan,{p:[-2.5,2.05,.2],s:.62})),who=add(chip('Asha · Mon 10:42 · Fix cart total',COL.cyan,{h:.4,p:[.5,2.15,.4]}));
  const df=add(terminal('cart.js',[['- total = price',COL.red],['+ total = price * qty',COL.green]],{p:[0,.55,0],w:5.6,h:1.75,size:.066,color:COL.purple}));
  const cl=add(cloud(null,COL.blue,{p:[-1.95,-1.5,0],s:.62})),x=add(chip('Offline',COL.red,{h:.46,p:[-1.95,-2.4,.6]}));
  const l=add(laptop('my-laptop',{p:[1.35,-2.35,.2],s:.88,body:(g,W,H)=>{g.fillStyle='#0a1434';g.fillRect(0,H*.17,W,H*.83);g.textBaseline='middle';g.lineWidth=10;g.strokeStyle='#3d6bd0';g.beginPath();g.moveTo(110,H*.33);g.lineTo(110,H*.85);g.stroke();['Fix cart total','Add cart','First version'].forEach((s,i)=>{const y=H*(.33+i*.26);g.fillStyle=COL.green;g.beginPath();g.arc(110,y,27,0,7);g.fill();g.font=`800 ${H*.13}px IN`;g.fillStyle='#eaf1ff';g.fillText(s,180,y)})}}));
  const ca=add(flow([[-1.2,-1.5,.1],[-.75,-1.4,.2],[-.3,-1.5,.2]],{color:COL.red,n:1,speed:.5,r:.06})),cut=add(new THREE.Group());for(const s of[1,-1]){const b=roundBox(.5,.09,.09,.03,glow(COL.red,2));b.rotation.z=s*.785;cut.add(b)}cut.position.set(-.75,-1.4,.5);
  return(u,{said})=>{show(pe,.2+said(0,.4));pe.rotation.y=Math.sin(u*1.4)*.4;show(who,said(0,.4,.3));show(df,.3+said(0,.5,.5));df.userData.type(said(1,1.8));show(cl,said(2,.4));show(l,said(2,.5,.2));ca.userData.go(u,said(2,.4,.5));show(cut,said(2,.4,2.2));show(x,said(2,.4,2.4));cl.position.y=-1.5+Math.sin(u*1.6)*.05;l.rotation.y=Math.sin(u)*.08}}},
{title:'Undo a bad commit',cam:[[-1.2,.9,17.3,0,0,0],[.8,.3,16.4,0,0,0]],build({add}){
  const L=[['$ git log --oneline',COL.cyan],['c7d1e40 (HEAD -> main) New login',COL.red],['8a2f9b3 Add cart'],['1e5c602 First version'],['$ git revert --no-edit HEAD',COL.cyan],['[main f3b8a17] Revert "New login"',COL.green]],n=L.map(l=>l[0].length),N=n.reduce((a,b)=>a+b),A=n.slice(0,4).reduce((a,b)=>a+b)/N;
  const t=add(terminal('Terminal',L,{p:[0,.98,0],w:5.8,h:3.3,size:.046}));
  const X=[-2.25,-.75,.75,2.25],y=-1.45,H=[['1e5c602','First'],['8a2f9b3','Cart'],['c7d1e40','Login'],['f3b8a17','Revert']],C=[COL.green,COL.green,COL.red,COL.green];
  const g=X.map((x,i)=>{const a=[add(commit(C[i],{p:[x,y,.2]})),add(label(H[i][1],{h:.38,color:C[i],p:[x,y-.62,.4]})),add(label(H[i][0],{h:.27,mono:true,color:'#a9c0f0',p:[x,y-.98,.4]}))];if(i)a.push(add(place(roundBox(.8,.05,.05,.02,glow(COL.blue,1.5)),[x-.75,y,.2])));return a});
  const h=add(chip('HEAD',COL.orange,{h:.38,mono:true}));
  return(u,{said})=>{const a=said(1,1.4),b=said(2,2,.1);t.userData.type(a*A+b*(1-A));g.forEach((q,i)=>q.forEach(o=>show(o,i<3?said(0,.4,i*.25-.2):said(2,.4,1.9))));const m=ease(said(2,.5,2.1));h.position.set(lerp(.75,2.25,m),y+.62+Math.sin(m*Math.PI)*.12,.5);h.material.opacity=said(0,.3,.6);
   const w=said(0,.1,1)*(1-said(2,.3,1.9));g[2][0].rotation.z=Math.sin(u*14)*.2*w;g[2][0].position.y=y+Math.sin(u*9)*.05*w;g[3][0].rotation.y=Math.sin(u*2)*.5}}},
{title:'Commit small. Commit often.',cam:[[-.8,1.6,18,0,0,0],[.6,.9,16.5,0,0,0]],build({add}){
  const N=6,Q=[...Array(N)].map((_,i)=>[Math.sin(i*2.1+.2)*2,-2.45+i*.76,.7-i*.45]);
  const road=add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Q.map(p=>new THREE.Vector3(...p))),90,.045,10),glow(COL.blue,1.3)));
  const f=Q.map((p,i)=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(.62,.68,.16,40),metalMat('#22335f')),r=new THREE.Mesh(new THREE.TorusGeometry(.63,.03,8,48),glow(COL.green,1.7));b.position.set(...p);r.position.set(p[0],p[1]+.08,p[2]);r.rotation.x=Math.PI/2;add(b,r);return add(flag(COL.green,{p:[p[0]-.4,p[1]+.08,p[2]-.1],s:.72}))});
  const pl=add(person(COL.cyan,{s:.46})),st=[...Q,Q[3]].map(p=>[p[0]+.2,p[1]+.35,p[2]+.1]),nx=add(chip('Next: branches and pull requests',COL.orange,{h:.42,p:[0,2.6,0]}));
  return(u,{said})=>{f.forEach((o,i)=>show(o,i?said(0,.35,.35+(i-1)*.45+.35):1));hop(pl,st,[...Array(5)].map((_,i)=>said(0,.4,.35+i*.45)).concat(said(0,.8,2.9)),.4);show(nx,said(1,.4,.3));road.visible=true}}}]};
