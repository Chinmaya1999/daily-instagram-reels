import {THREE,COL,show,ramp,ease,lerp,clamp,flow,chip,label,terminal,person,server,cube,screen,car,road,cone,barrier,roundBox,glow,metalMat,place} from '../../studio/studio.js';
const put=(c,r,k)=>{const q=r.userData.at(k);c.position.set(...q.p);c.rotation.z=q.angle};
const pr=st=>(g,W,H)=>{g.fillStyle='#0d1938';g.fillRect(0,0,W,H);g.fillStyle='#1a2a55';g.fillRect(0,0,W,H*.25);g.textBaseline='middle';g.textAlign='left';g.font=`800 ${H*.115}px IN`;g.fillStyle='#eaf1ff';g.fillText('Pull request: Add login page',50,H*.13);
 ['Teammate review','Automatic tests','Approval'].forEach((n,i)=>{const y=H*(.385+i*.23),d=st>i,c=d?COL.green:COL.orange;g.strokeStyle=g.fillStyle=c;g.lineWidth=9;g.lineCap=g.lineJoin='round';g.beginPath();g.arc(95,y,35,0,7);g.stroke();g.beginPath();if(d){g.moveTo(78,y+2);g.lineTo(91,y+16);g.lineTo(114,y-14)}else{g.moveTo(95,y-17);g.lineTo(95,y);g.lineTo(108,y+9)}g.stroke();
  g.font=`800 ${H*.115}px IN`;g.fillStyle='#eaf1ff';g.fillText(n,165,y);g.font=`800 ${H*.09}px IN`;g.fillStyle=c;g.textAlign='right';g.fillText(d?'Done':'Waiting',W-50,y);g.textAlign='left'})};
export default {number:20,scenes:[
{title:'Many people. One codebase.',cam:[[-1.6,1.4,17.5,0,0,0],[1.2,.9,16.4,0,0,0]],build({add}){
  // a tower of code blocks that everybody pulls at
  const t=add(new THREE.Group()),C=[COL.blue,COL.purple,COL.cyan],B=[];t.position.y=-2.6;
  for(let y=0;y<9;y++)for(let i=0;i<3;i++){const c=C[(y+i)%3],b=roundBox(y%2?.56:1.74,.4,y%2?1.74:.56,.05,new THREE.MeshStandardMaterial({color:c,metalness:.1,roughness:.5,emissive:c,emissiveIntensity:.18}));const o=(i-1)*.59;b.position.set(y%2?o:0,.2+y*.43,y%2?0:o);b.userData.y=y;t.add(b);B.push(b)}
  t.add(chip('Live app',COL.green,{h:.52,p:[0,4.3,.9]}));
  const P=[[-2.35,-1.95,COL.cyan],[2.35,-1.95,COL.orange],[-2.35,.35,COL.purple],[2.35,.35,COL.green]].map(([x,y,c])=>{add(place(roundBox(1.2,.12,.9,.04,metalMat('#22335f')),[x,y-.62,0]));return add(person(c,{p:[x,y,0],s:.85}))});
  const pull=[[3,-1],[5,1],[14,-1],[16,1]].map(([n,d])=>[B[n],d,B[n].position.x]),q=[-1,1].map(d=>add(chip('?',COL.red,{h:.7,p:[d*1.55,1.6,1]})));
  return(u,{said})=>{const w=.35+said(0,2);t.rotation.z=Math.sin(u*2.6)*.028*w;t.rotation.y=Math.sin(u*.7)*.12;B.forEach(b=>b.rotation.y=Math.sin(u*2.1+b.userData.y)*.05*w);
   pull.forEach(([b,d,x],i)=>{b.position.x=x+d*.55*Math.pow(Math.sin(clamp(u-.4-i*.35,0,99)*1.5),2)});P.forEach((o,i)=>{o.rotation.z=Math.sin(u*3+i*1.7)*.1});q.forEach((o,i)=>show(o,said(1,.35,.2+i*.3)))}}},
{title:'A branch is a side road',cam:[[1.2,1.1,17.6,0,0,0],[-.6,.8,16.5,0,0,0]],build({add}){
  const g=add(new THREE.Group());g.rotation.x=-.8;const m=road([[-1.15,-3],[-1.15,-1],[-1.15,1],[-1.15,3]],{w:1.35}),b=road([[-1.15,-2.75],[-.6,-1.9],[.7,-1.35],[1.35,-.5],[1.4,.9]],{w:1,color:COL.green});b.position.z=.012;m.position.z=.03;g.add(b,m);
  const mc=[COL.blue,COL.purple,COL.cyan].map(c=>{const o=car(c,{s:.75});g.add(o);return o}),w=car(COL.orange,{s:.75});g.add(w);
  // the new house at the end of the side road
  const H=[[1.05,0],[1.75,0],[1.05,1],[1.75,1]].map(([x,z])=>{const o=roundBox(.66,.75,.5,.05,new THREE.MeshStandardMaterial({color:COL.orange,metalness:.1,roughness:.5,emissive:COL.orange,emissiveIntensity:.22}));g.add(o);return[o,x,z]}),cn=[[.72,1.15],[2.1,1.15],[.72,2.2],[2.1,2.2]].map(p=>{const c=cone(COL.orange,{p:[...p,0]});g.add(c);return c});
  add(chip('main',COL.blue,{h:.5,mono:true,p:[-2.4,1.2,.6]}));const lb=add(chip('your branch',COL.green,{h:.46,mono:true,p:[1.55,-1.95,2.4]}));
  return(u,{said})=>{mc.forEach((c,i)=>{const k=(u*.2+i/3)%1,q=m.userData.at(.09+k*.82);c.position.set(q.p[0],q.p[1],.05);c.scale.setScalar(.75*Math.min(1,k*9,(1-k)*9)+.001)});
   b.userData.grow(said(0,1,.7));show(lb,said(0,.4,1.5));const k=ease(said(1,1.8,.1));w.visible=said(0,.1,1.8)>0;put(w,b,.24+k*.5);w.position.z=.03;cn.forEach((c,i)=>show(c,said(1,.35,1+i*.12)));
   H.forEach(([o,x,z],i)=>{const e=ease(said(1,.6,2.2+i*.6));o.visible=e>0;o.position.set(x,1.68,.27+z*.53+(1-e)*1.4)})}}},
{title:'Branch out, then merge back',cam:[[-1.3,.8,17.4,0,0,0],[.9,.6,16.4,0,0,0]],build({add}){
  const line=(pts,c)=>{const o=add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)),false,'centripetal'),120,.07,12),glow(c,1.5)));o.userData.k=k=>{o.visible=k>0;o.geometry.setDrawRange(0,Math.floor(k*120)*72)};return o};
  const x=-1.45,bx=.35,mn=line([[x,-2.6,0],[x,0,0],[x,2.55,0]],COL.blue),out=line([[x,-1.75,0],[-.95,-1.4,0],[bx-.15,-1.15,0],[bx,-.6,0],[bx,.1,0],[bx,.75,0]],COL.green),back=line([[bx,.75,0],[bx-.15,1.25,0],[-.95,1.45,0],[x,1.8,0]],COL.green);
  const main=[-2.35,-1.75,.1].map(y=>add(cube(null,COL.blue,{p:[x,y,.1],size:.42}))),c=[-.55,.1,.75].map(y=>add(cube(null,COL.green,{p:[bx,y,.1],size:.42}))),mg=add(cube(null,COL.purple,{p:[x,1.8,.1],size:.62}));
  add(chip('main',COL.blue,{h:.46,mono:true,p:[-2.5,-2.3,.4]}));const bl=add(chip('login',COL.green,{h:.46,mono:true,p:[1.55,-1.35,.4]})),cl=['Login form','Password check','Tests'].map((t,i)=>add(label(t,{h:.36,p:[[1.7,2,1.35][i],[-.55,.1,.75][i],.4]}))),ml=add(chip('Merge',COL.purple,{h:.5,p:[-.2,2.15,.5]})),mv=add(new THREE.Mesh(new THREE.SphereGeometry(.15,20,14),glow(COL.white,2)));
  const path=new THREE.CatmullRomCurve3([[bx,.75,.3],[bx-.15,1.25,.3],[-.95,1.45,.3],[x,1.8,.3]].map(p=>new THREE.Vector3(...p)),false,'centripetal');
  return(u,{said})=>{mn.userData.k(1);out.userData.k(said(0,1.5,.3));back.userData.k(said(1,.9,.8));show(bl,said(0,.4,.7));c.forEach((o,i)=>{show(o,said(0,.35,1.7+i*.4));show(cl[i],said(0,.35,1.8+i*.4))});show(mg,said(1,.45,1.6));show(ml,said(1,.4,1.7));
   const k=said(1,.9,.8);mv.visible=k>0&&k<1;mv.position.copy(path.getPoint(k));[...main,...c,mg].forEach((o,i)=>o.rotation.set(Math.sin(u*.9+i)*.25,u*.9+i*.6,0))}}},
{title:'Pull request: the checkpoint',cam:[[1.3,1,17.4,0,0,0],[-.7,.7,16.4,0,0,0]],build({add}){
  const s=add(screen(5.5,2.55,pr(0),{p:[0,1.3,0],color:COL.purple}));let last=0;
  add(place(roundBox(6,.14,1.3,.04,metalMat('#22335f')),[0,-2.25,0]));add(place(roundBox(6,.03,.04,.01,glow(COL.blue,1.5)),[0,-2.17,.64]));for(let i=0;i<9;i++)add(place(roundBox(.34,.02,.06,.008,glow(COL.white,.8)),[-2.7+i*.675,-2.17,0]));
  const b=add(barrier({p:[1.05,-2.18,-.35],s:.85,w:1.75})),c=add(car(COL.green,{s:1.15}).userData.side()),l=add(chip('login',COL.green,{h:.4,mono:true})),m=add(chip('main',COL.blue,{h:.46,mono:true,p:[2.4,-.85,.4]}));
  return(u,{said})=>{const n=[.9,2.5,3.6].filter(o=>said(1,.05,o)>0).length;if(n!==last){last=n;s.userData.redraw(pr(n))}show(s,.3+said(0,.5,.8));s.rotation.y=Math.sin(u*.8)*.06;
   const a=ease(ramp(u,.1,1.2)),o=ease(said(2,.6,.2)),z=ease(said(2,1.3,.8)),x=-2.35+a*.75+z*3.75;b.userData.open(o);c.position.set(x,-2.17+Math.abs(Math.sin(u*9))*.015,.1);l.position.set(x,-1.02,.5);l.material.opacity=1-said(2,.3,.7);m.position.y=-.85+Math.sin(u*2)*.04}}},
{title:'From branch to pull request',cam:[[-1.1,.9,17.4,0,0,0],[.8,.5,16.4,0,0,0]],build({add}){
  const L=[['$ git switch -c login',COL.cyan],["Switched to a new branch 'login'"],['$ git add .',COL.cyan],['$ git commit -m "Add login page"',COL.cyan],['$ git push -u origin login',COL.green]],n=L.map(l=>l[0].length),N=n.reduce((a,b)=>a+b),A=(n[0]+n[1])/N;
  const t=add(terminal('Terminal',L,{p:[0,1.12,0],w:5.8,h:2.9,size:.048})),p=add(person(COL.cyan,{p:[-2.25,-1.35,.1],s:.8})),s=add(server(null,COL.purple,{p:[2.05,-1.35,-.1],units:3,s:.78}));add(label('You',{h:.36,p:[-2.25,-2.2,.4]}));add(label('Remote repo',{h:.36,p:[1.95,-2.3,.4]}));
  const f=add(flow([[-1.7,-1.4,.2],[-.2,-.95,.3],[1.3,-1.4,.3]],{color:COL.green,n:3,speed:.5})),a=add(chip('Pull request',COL.purple,{h:.46,p:[-.2,-1.75,.6]})),b=add(chip('Merge request',COL.orange,{h:.43,p:[-.35,-2.42,.6]}));
  return(u,{said})=>{t.userData.type(said(0,2)*A+said(1,1.9)*(1-A));f.userData.go(u,said(1,.4,1.3));show(a,said(1,.4,2.4));show(b,said(2,.4,.5));p.rotation.z=Math.sin(u*2.5)*.06;s.rotation.y=Math.sin(u)*.2}}},
{title:'Branch. Review. Merge.',cam:[[1,1.4,17.8,0,0,0],[-.5,.7,16.5,0,0,0]],build({add}){
  const R=1.85,cy=-.35,r=add(new THREE.Group()),ring=road([...Array(25)].map((_,i)=>[Math.sin(i*Math.PI/12)*R,Math.cos(i*Math.PI/12)*R]),{w:.8});r.add(ring);r.position.set(0,cy,0);
  const c=car(COL.cyan,{s:.75});r.add(c);const k3=[['Branch',COL.green,0],['Review',COL.orange,2.0944],['Merge',COL.purple,4.1888]].map(([t,c,a],i)=>add(chip(`${i+1}  ${t}`,c,{h:.62,p:[Math.sin(a)*R,cy+Math.cos(a)*R,.9]}))),k3y=k3.map(o=>o.position.y),m=add(cube('main',COL.blue,{p:[0,cy,0],size:.95})),nx=add(chip('Next: the cloud, explained with pizza',COL.orange,{h:.42,p:[0,2.62,0]}));
  return(u,{said})=>{put(c,ring,(u*.21+.02)%1);k3.forEach((o,i)=>{show(o,.55+.45*said(0,.4,.75+i*.45));o.position.y=k3y[i]+Math.sin(u*1.8+i*2)*.04});m.rotation.y=Math.sin(u*.9)*.5;m.rotation.x=.2;show(nx,said(1,.4,.3))}}}]};
