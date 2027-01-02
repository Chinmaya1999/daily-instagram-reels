// 3D studio shared by every episode. Keep everything inside x -3.1..3.1 and y -2.8..2.8 at z=0:
// the title is above that box and the subtitles are below it. The preview check reports anything outside.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
export {THREE};
export const COL={blue:'#3d8bff',cyan:'#22e0ff',green:'#2ff0a0',purple:'#a66bff',orange:'#ffa23d',red:'#ff4d6a',white:'#dfe9ff',navy:'#0b1430'};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
export const ramp=(t,a,d)=>clamp((t-a)/d);
export const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,easeOut=k=>1-Math.pow(1-k,3);
export const pop=k=>k<=0?0:k>=1?1:1+2.4*Math.pow(k-1,3)+1.4*Math.pow(k-1,2);
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export const vec=V;
const glowMat=(c,i=2)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),toneMapped:true});
const metal=(c='#1b2a4d',r=.35)=>new THREE.MeshStandardMaterial({color:c,metalness:.75,roughness:r});
const box=(w,h,d,r,m)=>new THREE.Mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2,h/2,d/2)),m);
const at=(o,p)=>(p&&o.position.set(p[0],p[1],p[2]||0),o);
// ---------- text ----------
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.userData={g,w,h};return t}
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
// Text that always faces the camera. h = height in units.
export function label(text,{h=.42,color=COL.white,bg=null,border=null,mono=false,p}={}){
 const F=`800 96px ${mono?'JB':'IN'}`,m=document.createElement('canvas').getContext('2d');m.font=F;
 const w=Math.ceil(m.measureText(text).width)+(bg?90:24),H=bg?160:130;
 const t=canvasTex(w,H,g=>{if(bg){rr(g,5,5,w-10,H-10,44);g.fillStyle=bg;g.fill();if(border){g.lineWidth=7;g.strokeStyle=border;g.stroke()}}g.font=F;g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';if(!bg){g.shadowColor='#030818';g.shadowBlur=14}g.fillText(text,w/2,H/2+6)});
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false,toneMapped:false}));s.scale.set(h*w/H,h,1);s.renderOrder=20;s.userData.text=text;return at(s,p)}
export const chip=(text,color=COL.cyan,o={})=>label(text,{h:.5,bg:'#071029ee',border:color,...o});
// ---------- objects ----------
export function server(name,color=COL.blue,{p,units=3,s=1}={}){const g=new THREE.Group(),H=.42*units+.3;
 g.add(box(1.5,H,1.1,.09,metal('#16223f')));const leds=[];
 for(let i=0;i<units;i++){const y=H/2-.36-i*.42;const u=box(1.32,.34,.06,.04,metal('#0c1530',.25));u.position.set(0,y,.55);g.add(u);
  const bar=box(.5,.05,.03,.012,glowMat(color,1.8));bar.position.set(-.33,y,.6);g.add(bar);
  for(let j=0;j<3;j++){const l=new THREE.Mesh(new THREE.SphereGeometry(.035,10,8),glowMat(j==2?COL.green:color,2));l.position.set(.25+j*.14,y,.6);g.add(l);leds.push([l,i*3+j])}}
 for(const x of[-.77,.77]){const e=box(.03,H*.94,.03,.01,glowMat(color,1.6));e.position.set(x,0,.52);g.add(e)}
 if(name){g.add(label(name,{h:.36,p:[0,-H/2-.3,.7]}))}
 g.userData.tick=t=>leds.forEach(([l,k])=>l.visible=Math.sin(t*(5+k%4)+k*2.1)>-.45);g.scale.setScalar(s);return at(g,p)}
export function screen(w,h,draw,{p,color=COL.blue,px=300}={}){const g=new THREE.Group();g.add(box(w+.14,h+.14,.12,.07,metal('#111c38')));
 const edge=box(w+.2,h+.2,.06,.09,glowMat(color,1.1));edge.position.z=-.05;g.add(edge);
 const t=canvasTex(Math.round(w*px),Math.round(h*px),draw),m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,toneMapped:false}));m.position.z=.066;g.add(m);
 g.userData.redraw=f=>{f(t.userData.g,t.userData.w,t.userData.h);t.needsUpdate=true};return at(g,p)}
// A browser window: url in the address bar, simple page below
export const browser=(url,{w=3,h=2.1,color=COL.blue,p,body}={})=>screen(w,h,(g,W,H)=>{g.fillStyle='#0d1938';g.fillRect(0,0,W,H);g.fillStyle='#1a2a55';g.fillRect(0,0,W,H*.17);
 ['#ff5f57','#febc2e','#28c840'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(36+i*38,H*.085,12,0,7);g.fill()});
 rr(g,160,H*.035,W-200,H*.1,H*.05);g.fillStyle='#0a1430';g.fill();g.font=`600 ${H*.062}px JB`;g.fillStyle='#bcd4ff';g.textBaseline='middle';g.fillText(url,190,H*.088);
 if(body)return body(g,W,H);
 const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#2f6bff');gr.addColorStop(1,'#a05bff');rr(g,40,H*.24,W-80,H*.32,18);g.fillStyle=gr;g.fill();
 g.fillStyle='#ffffffcc';rr(g,80,H*.32,W*.42,H*.05,8);g.fill();g.fillStyle='#ffffff77';rr(g,80,H*.41,W*.3,H*.04,8);g.fill();
 for(let i=0;i<3;i++){rr(g,40+i*(W-60)/3,H*.63,(W-140)/3,H*.28,14);g.fillStyle='#1c2d5c';g.fill();rr(g,60+i*(W-60)/3,H*.82,(W-240)/3,H*.035,6);g.fillStyle='#5f7fc4';g.fill()}},{p,color});
export function laptop(url='shop.com',{p,s=1,body}={}){const g=new THREE.Group();const b=browser(url,{w:2.7,h:1.7,color:COL.cyan,body});b.position.y=.98;b.rotation.x=-.12;g.add(b);
 const k=box(3,.1,1.8,.05,metal('#2a3a63'));k.position.set(0,0,.95);g.add(k);const kb=box(2.5,.02,.85,.01,metal('#0a1228',.6));kb.position.set(0,.055,.8);g.add(kb);g.scale.setScalar(s);return at(g,p)}
// Terminal or code window. lines = [[text,color?],...]; call .userData.type(k) with k from 0 to 1 to type it out.
export function terminal(title,lines,{w=5.6,h=3,p,size=.062,color=COL.green}={}){const n=lines.reduce((a,l)=>a+l[0].length,0);let last=-1;
 const paint=k=>(g,W,H)=>{let left=Math.round(k*n);g.fillStyle='#060c1f';g.fillRect(0,0,W,H);g.fillStyle='#16244a';g.fillRect(0,0,W,H*.14);['#ff5f57','#febc2e','#28c840'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(40+i*42,H*.07,13,0,7);g.fill()});
  g.textBaseline='middle';g.font=`600 ${H*.06}px IN`;g.fillStyle='#9fb8ee';g.fillText(title,190,H*.074);const f=W*size;g.font=`700 ${f}px JB`;
  lines.forEach(([s,c],i)=>{const q=s.slice(0,Math.max(0,left));left-=s.length;g.fillStyle=c||'#dfe9ff';g.fillText(q,50,H*.14+f*1.15+i*f*1.55);if(g.measureText(s).width>W-80)(window.__warn??=[]).push('terminal line too wide: '+s)})};
 const m=screen(w,h,paint(0),{p,color});m.userData.type=k=>{const q=Math.round(clamp(k)*n);if(q!==last){last=q;m.userData.redraw(paint(clamp(k)))}};return m}
export function gateway(name,color=COL.cyan,{p,s=1}={}){const g=new THREE.Group(),rings=[];
 for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1.12-i*.14,i?.018:.055,12,72),glowMat(i==1?COL.purple:color,i?1.6:2));g.add(r);rings.push(r)}
 const dash=[];for(let i=0;i<16;i++){const a=i/16*6.283,b=box(.2,.1,.16,.03,metal('#2b3f73'));b.position.set(Math.cos(a)*1.3,Math.sin(a)*1.3,0);b.rotation.z=a;g.add(b);dash.push(b)}
 const d=new THREE.Mesh(new THREE.CircleGeometry(.98,48),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.13,side:2,depthWrite:false}));g.add(d);
 if(name)g.add(label(name,{h:.44,p:[0,-1.75,.4]}));
 g.userData.tick=t=>{rings[1].rotation.set(Math.sin(t)*.35,t*.9,0);rings[2].rotation.set(t*.7,0,0);d.material.opacity=.13+.05*Math.sin(t*4)};g.scale.setScalar(s);return at(g,p)}
export function database(name,color=COL.purple,{p,s=1}={}){const g=new THREE.Group();for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.46,40),metal('#22335f'));c.position.y=.56-i*.56;g.add(c);const r=new THREE.Mesh(new THREE.TorusGeometry(.755,.022,8,48),glowMat(color,2));r.rotation.x=1.5708;r.position.y=.56-i*.56;g.add(r)}
 if(name)g.add(label(name,{h:.36,p:[0,-1.2,.8]}));g.scale.setScalar(s);return at(g,p)}
export function cube(name,color=COL.blue,{p,size=1}={}){const g=new THREE.Group();g.add(box(size,size,size,.1*size,new THREE.MeshStandardMaterial({color,metalness:.3,roughness:.28,emissive:color,emissiveIntensity:.25})));
 const e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(size*1.02,size*1.02,size*1.02)),new THREE.LineBasicMaterial({color:new THREE.Color(color).multiplyScalar(2)}));g.add(e);if(name)g.add(label(name,{h:.32,p:[0,0,size*.6]}));return at(g,p)}
export function cloud(name,color=COL.blue,{p,s=1}={}){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:'#9fc0ff',metalness:.1,roughness:.45,emissive:color,emissiveIntensity:.3});[[0,0,.8],[-.85,-.15,.58],[.85,-.12,.62],[-.4,.42,.56],[.42,.45,.62]].forEach(([x,y,r])=>g.add(at(new THREE.Mesh(new THREE.SphereGeometry(r,32,24),m),[x,y])));if(name)g.add(label(name,{h:.4,p:[0,0,1]}));g.scale.setScalar(s);return at(g,p)}
export function person(color=COL.cyan,{p,s=1,name}={}){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color,metalness:.2,roughness:.4,emissive:color,emissiveIntensity:.25});g.add(at(new THREE.Mesh(new THREE.SphereGeometry(.3,28,20),m),[0,.62]));const b=new THREE.Mesh(new THREE.CapsuleGeometry(.36,.42,8,24),m);g.add(b);if(name)g.add(label(name,{h:.34,p:[0,-.95,.4]}));g.scale.setScalar(s);return at(g,p)}
// Glass card with an icon: shield, lock, balance, bolt, database, gear, clock, check, cross, key, user, chart, cloud, globe, coin, warning
export function card(icon,title,color=COL.cyan,{p,w=2.7,h=2.2,sub}={}){return screen(w,h,(g,W,H)=>{const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#142450');q.addColorStop(1,'#0a1434');g.fillStyle=q;g.fillRect(0,0,W,H);
 g.save();g.translate(W/2,H*(sub?.32:.38));g.scale(H*.0024,H*.0024);drawIcon(g,icon,color);g.restore();g.textAlign='center';g.textBaseline='middle';let f=H*.13;g.font=`800 ${f}px IN`;while(g.measureText(title).width>W-50){f*=.95;g.font=`800 ${f}px IN`}g.fillStyle='#eaf1ff';g.fillText(title,W/2,H*(sub?.67:.8));
 if(sub){let z=H*.085;g.font=`600 ${z}px IN`;while(g.measureText(sub).width>W-40){z*=.95;g.font=`600 ${z}px IN`}g.fillStyle='#a9c0f0';g.fillText(sub,W/2,H*.85)}},{p,color})}
function drawIcon(g,n,c){g.strokeStyle=g.fillStyle=c;g.lineWidth=12;g.lineCap=g.lineJoin='round';const P=(d,f)=>{const p=new Path2D(d);f?g.fill(p):g.stroke(p)},O=(x,y,r,f)=>{g.beginPath();g.arc(x,y,r,0,7);f?g.fill():g.stroke()};
 ({shield:()=>{P('M0 -85 L70 -58 V5 Q66 62 0 90 Q-66 62 -70 5 V-58Z');P('M-30 2 L-8 26 L34 -24')},lock:()=>{P('M-58 -10 H58 V78 H-58Z');P('M-36 -10 V-40 A36 36 0 0 1 36 -40 V-10');O(0,28,11,1)},balance:()=>{O(0,-58,20);[-68,0,68].forEach(x=>{P(`M0 -36 L${x} 30`);O(x,54,20)})},bolt:()=>P('M18 -88 L-46 14 H-4 L-18 88 L48 -20 H4Z',1),
 database:()=>{P('M-62 -52 A62 24 0 0 1 62 -52 A62 24 0 0 1 -62 -52 V52 A62 24 0 0 0 62 52 V-52');P('M-62 0 A62 24 0 0 0 62 0')},gear:()=>{O(0,0,26);O(0,0,58);for(let i=0;i<8;i++){const a=i*.7854;P(`M${Math.cos(a)*60} ${Math.sin(a)*60} L${Math.cos(a)*82} ${Math.sin(a)*82}`)}},clock:()=>{O(0,0,76);P('M0 -44 V0 L32 20')},check:()=>{O(0,0,78);P('M-36 2 L-10 30 L40 -28')},cross:()=>{O(0,0,78);P('M-30 -30 L30 30 M30 -30 L-30 30')},
 key:()=>{O(-40,0,34);P('M-6 0 H80 M52 0 V28 M76 0 V28')},user:()=>{O(0,-38,34);P('M-64 78 Q-60 18 0 18 Q60 18 64 78')},chart:()=>{P('M-74 -74 V74 H76');P('M-48 36 L-14 -8 L18 16 L66 -50')},cloud:()=>P('M-48 44 A36 36 0 0 1 -50 -28 A52 52 0 0 1 46 -36 A41 41 0 0 1 52 44Z'),globe:()=>{O(0,0,78);P('M-78 0 H78 M0 -78 Q56 0 0 78 Q-56 0 0 -78')},coin:()=>{O(0,0,78);P('M26 -34 Q-28 -52 -28 -18 Q-28 2 0 2 Q30 2 28 24 Q22 50 -28 34 M0 -58 V58')},warning:()=>{P('M0 -78 L84 70 H-84Z');P('M0 -22 V22');O(0,46,6,1)}}[n]||(()=>{throw Error('unknown icon '+n)}))()}
// Glowing cable with packets. flow(points,{color,n,speed,back,text}); call .userData.go(t,on) each frame.
export function flow(pts,{color=COL.cyan,n=3,speed=.45,back=false,text=null,r=.09}={}){const g=new THREE.Group(),c=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));
 const tube=new THREE.Mesh(new THREE.TubeGeometry(c,48,.022,8),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.5}));g.add(tube);
 const ps=[];for(let i=0;i<n;i++){const q=new THREE.Group();q.add(new THREE.Mesh(new THREE.SphereGeometry(r,16,12),glowMat(color,3)));for(let j=1;j<5;j++){const k=new THREE.Mesh(new THREE.SphereGeometry(r*(1-j*.17),10,8),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.6-j*.12}));q.add(k)}
  if(text){const c=chip(text,color,{h:.4,mono:true,p:[0,.36,0]});c.userData.fixed=false;q.add(c)};g.add(q);ps.push(q)}
 g.userData.go=(t,on=1)=>{tube.material.opacity=.5*on;tube.geometry.setDrawRange(0,Math.floor(on*tube.geometry.index.count/3)*3);ps.forEach((q,i)=>{let k=((t*speed+i/n)%1+1)%1;q.visible=on>=1;const f=back?1-k:k,P0=c.getPoint(f);q.children.forEach((m,j)=>{if(m.isSprite){m.position.set(P0.x,P0.y+.36,P0.z+.1);m.material.opacity=Math.min(1,k*7)*(1-ramp(k,.6,.15))}else{const h=clamp(back?f+j*.018:f-j*.018);m.position.copy(c.getPoint(h))}})})};return g}
// ---------- save points, files and history ----------
// A flag on a pole; its foot is at the origin.
export function flag(color=COL.green,{p,s=1}={}){const g=new THREE.Group();g.add(at(box(.07,1.3,.07,.03,metal('#8fa6d8',.3)),[0,.65]),at(box(.36,.08,.36,.03,metal('#2b3f73')),[0,.04]));
 const c=new THREE.Group();c.position.set(.03,1.05,0);for(let i=0;i<6;i++)c.add(at(box(.13,.44,.04,.01,glowMat(color,1.1)),[.07+i*.12,0]));g.add(c);
 g.userData.tick=t=>c.children.forEach((m,i)=>{m.position.z=Math.sin(t*5-i*.9)*.018*i;m.position.y=Math.sin(t*4-i*.8)*.008*i});g.scale.setScalar(s);return at(g,p)}
export function floppy(color=COL.blue,{p,s=1}={}){const g=new THREE.Group();g.add(box(1.6,1.6,.16,.07,new THREE.MeshStandardMaterial({color,metalness:0,roughness:.85,emissive:color,emissiveIntensity:.25})));
 g.add(at(box(.9,.52,.05,.03,new THREE.MeshStandardMaterial({color:'#7f93c4',roughness:.9})),[.05,.5,.09]),at(box(.2,.36,.03,.02,metal('#16223f')),[.3,.5,.12]),at(box(1.2,.72,.04,.03,new THREE.MeshStandardMaterial({color:'#aebde0',roughness:1})),[0,-.36,.09]));
 for(let i=0;i<3;i++)g.add(at(box(i==2?.55:.92,.06,.02,.01,metal('#5f7fc4')),[i==2?-.185:0,-.16-i*.18,.12]));g.scale.setScalar(s);return at(g,p)}
// A file: name on top, code lines below. mark = index of a changed line
export const file=(name,color=COL.cyan,{p,w=1.25,h=1.5,mark=-1}={})=>screen(w,h,(g,W,H)=>{g.fillStyle='#0d1938';g.fillRect(0,0,W,H);let f=H*.15;g.font=`800 ${f}px IN`;while(g.measureText(name).width>W-36){f*=.95;g.font=`800 ${f}px IN`}g.fillStyle='#eaf1ff';g.textAlign='center';g.textBaseline='middle';g.fillText(name,W/2,H*.17);
 for(let i=0;i<4;i++){rr(g,W*.12+(i%3)*W*.07,H*(.36+i*.15),W*[.6,.5,.42,.66][i],H*.065,8);g.fillStyle=i==mark?color:'#4a68ac';g.fill()}},{p,color});
export function folder(color=COL.orange,{p,s=1}={}){const g=new THREE.Group(),m=k=>new THREE.MeshStandardMaterial({color,metalness:.2,roughness:.45,emissive:color,emissiveIntensity:k});
 g.add(at(box(2,1.3,.08,.05,m(.12)),[0,0,-.2]),at(box(.8,.24,.08,.05,m(.12)),[-.55,.72,-.2]));const f=box(2,1.02,.08,.05,m(.28));f.position.set(0,-.14,.24);f.rotation.x=.16;g.add(f);g.scale.setScalar(s);return at(g,p)}
export function tray(color=COL.cyan,{p,w=2.4,d=1.1,s=1}={}){const g=new THREE.Group();g.add(box(w,.1,d,.04,metal('#22335f')),at(box(w,.34,.07,.03,metal('#22335f')),[0,.14,d/2]),at(box(w,.6,.07,.03,metal('#22335f')),[0,.26,-d/2]),at(box(w,.04,.03,.01,glowMat(color,1.8)),[0,.32,d/2+.03]));
 for(const x of[-w/2,w/2])g.add(at(box(.07,.44,d,.03,metal('#22335f')),[x,.18]));g.scale.setScalar(s);return at(g,p)}
// One commit in a history: a glowing ring with a core
export function commit(color=COL.green,{p,s=1}={}){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.TorusGeometry(.32,.055,12,40),glowMat(color,1.7)),new THREE.Mesh(new THREE.SphereGeometry(.18,24,18),new THREE.MeshStandardMaterial({color,metalness:.3,roughness:.3,emissive:color,emissiveIntensity:.5})));g.scale.setScalar(s);return at(g,p)}
// ---------- roads and vehicles ----------
// A car that lies in the x-y plane: it drives towards +y and its roof points to +z. car.userData.side() turns it to drive along +x, seen from the side.
export function car(color=COL.cyan,{p,s=1}={}){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color,metalness:.2,roughness:.45,emissive:color,emissiveIntensity:.3});
 g.add(at(box(.56,1.15,.24,.09,m),[0,0,.26]),at(box(.46,.56,.24,.08,metal('#0c1530',.2)),[0,-.06,.47]),at(box(.42,.44,.05,.02,m),[0,-.06,.6]));
 for(const x of[-.18,.18])g.add(at(box(.12,.04,.08,.02,glowMat('#fff2c0',2)),[x,.575,.28]),at(box(.12,.04,.08,.02,glowMat(COL.red,1.8)),[x,-.575,.28]));
 for(const x of[-.27,.27])for(const y of[-.35,.35]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.1,20),metal('#05080f',.7));w.rotation.z=1.5708;w.position.set(x,y,.15);g.add(w)}
 g.userData.side=()=>{g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0,0,1),V(1,0,0),V(0,1,0)));return g};g.scale.setScalar(s);return at(g,p)}
// A flat road in the x-y plane along points [x,y]. userData.at(k) gives {p,angle} for a car; userData.grow(k) builds it from 0 to 1.
export function road(pts,{w=1,color=COL.blue}={}){const g=new THREE.Group(),c=new THREE.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],0)),false,'centripetal'),N=80,M=c.getSpacedPoints(N),T=M.map((_,i)=>c.getTangentAt(i/N));
 const strip=(a,b,z,mat)=>{const v=[],ix=[];M.forEach((q,i)=>{const n=[-T[i].y,T[i].x];v.push(q.x+n[0]*a,q.y+n[1]*a,z,q.x+n[0]*b,q.y+n[1]*b,z);if(i<N)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)});const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(v,3));o.setIndex(ix);o.computeVertexNormals();mat.side=2;const m=new THREE.Mesh(o,mat);g.add(m);return m};
 const S=[strip(-w/2,w/2,0,new THREE.MeshBasicMaterial({color:'#16234a'})),strip(w/2-.05,w/2,.015,glowMat(color,1.5)),strip(-w/2,-w/2+.05,.015,glowMat(color,1.5))],D=[];
 for(let i=3;i<N;i+=6){const d=box(.05,.2,.02,.008,glowMat(COL.white,.8));d.position.set(M[i].x,M[i].y,.02);d.rotation.z=Math.atan2(-T[i].x,T[i].y);g.add(d);D.push([d,i/N])}
 g.userData.at=k=>{const q=c.getPointAt(clamp(k)),t=c.getTangentAt(clamp(k));return{p:[q.x,q.y,.02],angle:Math.atan2(-t.x,t.y)}};
 g.userData.grow=k=>{S.forEach(m=>m.geometry.setDrawRange(0,Math.floor(clamp(k)*N)*6));D.forEach(([d,q])=>d.visible=q<k)};return g}
export function cone(color=COL.orange,{p,s=1}={}){const g=new THREE.Group();g.add(at(box(.36,.36,.05,.02,glowMat(color,.8)),[0,0,.03]));[[.13,.09,.2,.15,color],[.09,.065,.12,.31,'#ffffff'],[.065,.02,.16,.45,color]].forEach(([a,b,h,z,c])=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(b,a,h,20),glowMat(c,.9));m.rotation.x=1.5708;m.position.z=z;g.add(m)});g.scale.setScalar(s);return at(g,p)}
// A barrier across a road seen from the side. userData.open(k) lifts the arm.
export function barrier({p,s=1,w=1.9}={}){const g=new THREE.Group(),a=new THREE.Group();g.add(at(box(.32,1.1,.32,.05,metal('#2b3f73')),[0,.55]));a.position.set(0,.92,.22);for(let i=0;i<8;i++)a.add(at(box(w/8,.14,.08,.015,glowMat(i%2?'#ffffff':COL.red,i%2?.9:1.2)),[-(i+.5)*w/8,0,0]));g.add(a);
 const l=[COL.red,COL.green].map(c=>g.add(at(new THREE.Mesh(new THREE.SphereGeometry(.13,20,14),glowMat(c,2)),[0,1.24,0])).children.at(-1));g.userData.open=k=>{a.rotation.z=-k*1.35;l[0].visible=k<.05;l[1].visible=k>=.05};g.userData.open(0);g.scale.setScalar(s);return at(g,p)}
// ---------- food ----------
const matte=(c,e=.04)=>new THREE.MeshStandardMaterial({color:c,metalness:0,roughness:.75,emissive:c,emissiveIntensity:e});
// A pizza of 8 slices facing +z, radius 1. userData.base/sauce/cheese/top(k) add each layer from 0 to 1, userData.pull(i,k) slides slice i out.
export function pizza({p,s=1}={}){const g=new THREE.Group(),A=Math.PI/4,S=[],F={base:[],sauce:[],cheese:[],top:[]},M=[matte('#9c5518'),matte('#8a1a0c'),matte('#cf8a1c'),matte('#8f120c'),matte('#1c6b2c')];
 const wedge=(r,z,d,m)=>{const q=new THREE.Shape();q.moveTo(0,0);q.absarc(0,0,r,.012,A-.012,false);q.lineTo(0,0);return at(new THREE.Mesh(new THREE.ExtrudeGeometry(q,{depth:d,bevelEnabled:false,curveSegments:10}),m),[0,0,z])};
 for(let i=0;i<8;i++){const o=new THREE.Group(),c=new THREE.Mesh(new THREE.TorusGeometry(.93,.085,10,10,A-.02),M[0]);c.position.z=.09;const b=new THREE.Group();b.add(wedge(.95,0,.09,M[0]),c);const sa=wedge(.86,.09,.03,M[1]),ch=wedge(.8-(i%3)*.02,.12,.03,M[2]);o.add(b,sa,ch);F.base.push(b);F.sauce.push(sa);F.cheese.push(ch);
  [[.62,.25+(i%2)*.3,0],[.36,.5,0],[.68,.62-(i%2)*.4,1]].forEach(([r,a,l])=>{if(!l&&r<.5&&i%2)return;const t=new THREE.Mesh(l?new THREE.SphereGeometry(.07,12,8):new THREE.CylinderGeometry(.115,.115,.035,20),M[3+l]);l?t.scale.set(1,.55,.35):t.rotation.x=1.5708;const h=new THREE.Group();h.add(t);h.position.set(Math.cos(a)*r,Math.sin(a)*r,.165);o.add(h);F.top.push(h)});
  o.rotation.z=i*A;g.add(o);S.push(o)}
 for(const n of['base','sauce','cheese'])g.userData[n]=k=>F[n].forEach(m=>{const e=easeOut(clamp(k));m.visible=e>.01;m.scale.set(e||.001,e||.001,1)});
 g.userData.top=k=>F.top.forEach((m,i)=>{const e=clamp(k*3-(i*7%20)/10);m.visible=e>0;m.position.z=.165+(1-easeOut(e))*.9});
 g.userData.pull=(i,k)=>{const a=(i+.5)*A;S[i].position.set(Math.cos(a)*.45*k,Math.sin(a)*.45*k,.1*k)};g.scale.setScalar(s);return at(g,p)}
export function oven({p,s=1}={}){const g=new THREE.Group(),f=[];g.add(box(2.3,2.2,1.3,.12,metal('#33467a',.4)),at(box(1.8,1.15,.06,.08,metal('#0a0f1f',.3)),[0,-.3,.65]),at(box(1.6,.95,.03,.06,glowMat('#ff7a1f',.75)),[0,-.3,.68]),at(box(1.5,.08,.1,.04,metal('#c9d6f5',.2)),[0,.42,.72]),at(box(2.1,.04,.03,.01,glowMat(COL.orange,1.6)),[0,1.02,.66]));
 for(const y of[-.12,-.42])g.add(at(box(1.55,.03,.02,.008,metal('#0a0f1f')),[0,y,.71]));for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.1,.3,14),glowMat('#ffd166',1.3));c.position.set(-.56+i*.28,-.6,.7);g.add(c);f.push(c)}
 for(let i=0;i<4;i++){const k=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.1,20),metal('#c9d6f5',.25));k.rotation.x=1.5708;k.position.set(-.66+i*.44,.75,.68);g.add(k)}
 g.userData.tick=t=>f.forEach((c,i)=>{const h=.8+.3*Math.sin(t*9+i*1.9);c.scale.y=h;c.position.y=-.75+.15*h});g.scale.setScalar(s);return at(g,p)}
// A delivery box with a pizza inside, tilted towards the camera. userData.open(k) lifts the lid.
export function pizzaBox({p,s=1}={}){const g=new THREE.Group(),b=new THREE.Group(),l=new THREE.Group(),m=matte('#8a5426'),m2=matte('#a3672f');b.rotation.x=.6;g.add(b);b.add(box(2.2,.08,2.2,.03,m));for(const d of[-1,1])b.add(at(box(2.2,.3,.06,.02,m),[0,.15,d*1.07]),at(box(.06,.3,2.2,.02,m),[d*1.07,.15,0]));
 const z=pizza({s:.98});z.rotation.x=-1.5708;z.position.y=.05;b.add(z);l.position.set(0,.32,-1.08);l.add(at(box(2.24,.07,2.2,.03,m2),[0,0,1.1]));const r=new THREE.Mesh(new THREE.TorusGeometry(.6,.05,10,40),matte('#8a1a0c'));r.rotation.x=1.5708;r.position.set(0,.04,1.1);l.add(r);b.add(l);
 g.userData.open=k=>{l.rotation.x=-k*1.9};g.userData.open(0);g.scale.setScalar(s);return at(g,p)}
// ---------- buildings (the foot is at the origin) ----------
export function hotel({p,s=1,sign='HOTEL'}={}){const g=new THREE.Group(),W=[];g.add(at(box(1.6,2.5,1.1,.05,matte('#2b469c',.12)),[0,1.25]),at(box(1.76,.12,1.26,.03,matte('#7f93c4')),[0,2.52]),at(box(1.9,.1,1.4,.03,matte('#5b6fa5')),[0,.05]));
 for(let y=0;y<4;y++)for(let x=0;x<4;x++){const w=at(box(.22,.28,.04,.015,glowMat('#ffc864',.85)),[-.54+x*.36,.86+y*.42,.56]);g.add(w,at(box(.28,.34,.03,.015,metal('#0c1530')),[-.54+x*.36,.86+y*.42,.55]));W.push(w)}
 g.add(at(box(.46,.5,.05,.02,glowMat('#ffe1a0',.8)),[0,.35,.56]),at(box(.9,.07,.4,.02,matte('#8a1a0c')),[0,.66,.7]));
 g.add(screen(1.25,.34,(q,w,h)=>{q.fillStyle='#1a0d2e';q.fillRect(0,0,w,h);q.font=`800 ${h*.72}px IN`;q.textAlign='center';q.textBaseline='middle';q.fillStyle='#ffd166';q.fillText(sign,w/2,h*.54)},{p:[0,2.82,.2],color:COL.orange}));
 g.userData.tick=t=>W.forEach((w,i)=>w.visible=Math.sin(t*.9+i*2.3)>-.6);g.scale.setScalar(s);return at(g,p)}
export function house({p,s=1}={}){const g=new THREE.Group(),r=new THREE.Shape([[-1,0],[1,0],[0,.78]].map(q=>new THREE.Vector2(...q))),f=new THREE.Mesh(new THREE.ExtrudeGeometry(r,{depth:1.4,bevelEnabled:false}),matte('#8a2a1c',.1));f.position.set(0,1.05,-.7);
 g.add(at(box(1.65,1.1,1.15,.03,matte('#a9835a',.1)),[0,.55]),f,at(box(.24,.6,.24,.02,matte('#7a4a34')),[.5,1.6,-.2]),at(box(.36,.66,.05,.02,matte('#4a2a18')),[0,.35,.59]),at(new THREE.Mesh(new THREE.SphereGeometry(.03,10,8),glowMat('#ffd166',1.5)),[.11,.34,.63]));
 for(const x of[-.53,.53])g.add(at(box(.36,.36,.04,.015,glowMat('#ffc864',.85)),[x,.6,.585]),at(box(.03,.36,.03,.005,matte('#4a2a18')),[x,.6,.61]),at(box(.36,.03,.03,.005,matte('#4a2a18')),[x,.6,.61]));
 g.scale.setScalar(s);return at(g,p)}
// A data center with racks behind glass; the foot is at the origin. userData.power(on) switches it on or off.
export function datacenter(color=COL.cyan,{p,s=1}={}){const g=new THREE.Group(),on=new THREE.Group(),off=new THREE.Group(),L=[],F=[];g.add(at(box(1.9,1.1,1,.05,matte('#34508f',.08)),[0,.6]),at(box(2.04,.1,1.14,.03,matte('#6f86bd')),[0,1.18]),at(box(2.1,.1,1.2,.03,matte('#4a5f96')),[0,.05]),at(box(1.66,.76,.04,.03,metal('#060b18',.25)),[0,.6,.5]));
 for(let i=0;i<5;i++){const x=-.64+i*.32;g.add(at(box(.26,.66,.04,.02,metal('#1b2a4d')),[x,.6,.53]));for(let j=0;j<5;j++){const l=at(box(.16,.045,.02,.008,glowMat(j%3==1?COL.green:color,1.5)),[x,.36+j*.12,.56]);on.add(l);L.push(l)}}
 on.add(at(box(1.9,.05,.03,.01,glowMat(color,1.8)),[0,1.07,.52]));off.add(at(box(1.9,.05,.03,.01,glowMat(COL.red,1.6)),[0,1.07,.52]));
 for(const x of[-.5,.5]){g.add(at(box(.6,.2,.6,.04,matte('#4a5f96')),[x,1.32,0]));const f=new THREE.Group();for(let i=0;i<2;i++){const b=box(.46,.03,.09,.01,matte('#c9d6f5'));b.rotation.y=i*1.5708;f.add(b)}f.position.set(x,1.45,0);g.add(f);F.push(f)}
 g.add(on,off);g.userData.power=k=>{on.visible=!!k;off.visible=!k;F.forEach(f=>f.userData.on=!!k)};g.userData.power(1);g.userData.tick=t=>{L.forEach((l,i)=>l.visible=Math.sin(t*(4+i%5)+i*1.7)>-.6);F.forEach(f=>f.rotation.y=f.userData.on?t*6:.4)};g.scale.setScalar(s);return at(g,p)}
// A lightning bolt, centred on the origin
export function lightning(color='#ffd166',{p,s=1}={}){const q=new THREE.Shape([[.1,.9],[-.42,-.1],[-.06,-.1],[-.2,-.9],[.44,.16],[.06,.16],[.34,.9]].map(a=>new THREE.Vector2(...a))),m=new THREE.Mesh(new THREE.ExtrudeGeometry(q,{depth:.14,bevelEnabled:false}),glowMat(color,1.3)),g=new THREE.Group();m.position.z=-.07;g.add(m);g.scale.setScalar(s);return at(g,p)}
export function basket(color=COL.cyan,{p,s=1,eggs=4}={}){const g=new THREE.Group(),m=matte('#8a5426',.08),b=new THREE.Mesh(new THREE.CylinderGeometry(.78,.56,.7,28,1,true),m);m.side=2;b.position.y=.35;g.add(b,at(new THREE.Mesh(new THREE.CylinderGeometry(.56,.56,.05,28),m),[0,.03]));for(const[r,y]of[[.79,.7],[.72,.46],[.65,.22]]){const t=new THREE.Mesh(new THREE.TorusGeometry(r,.045,8,40),y==.7?glowMat(color,1.1):matte('#a3672f'));t.rotation.x=1.5708;t.position.y=y;g.add(t)}
 const h=new THREE.Mesh(new THREE.TorusGeometry(.76,.05,8,32,Math.PI),matte('#a3672f'));h.position.y=.7;g.add(h);for(let i=0;i<eggs;i++){const a=i/eggs*6.283+.5,e=new THREE.Mesh(new THREE.SphereGeometry(.25,24,18),matte('#d8c3a5',.1));e.scale.y=1.28;e.position.set(Math.cos(a)*.34,.74+(i%2)*.05,Math.sin(a)*.34);e.rotation.z=-Math.cos(a)*.3;g.add(e)}g.scale.setScalar(s);return at(g,p)}
// ---------- security ----------
// A shield made of two halves: left and right. userData.split(k) moves the halves apart.
export function shield(left=COL.cyan,right=left,{p,s=1}={}){const g=new THREE.Group(),H=[left,right].map((c,i)=>{const d=i?1:-1,q=k=>{const h=new THREE.Shape();h.moveTo(0,1*k);h.quadraticCurveTo(.45*k*d,.74*k,.88*k*d,.7*k);h.lineTo(.88*k*d,.05*k);h.quadraticCurveTo(.82*k*d,-.72*k,0,-1.12*k);h.lineTo(0,1*k);return h},o=new THREE.Group(),a=new THREE.Mesh(new THREE.ExtrudeGeometry(q(1),{depth:.16,bevelEnabled:false}),glowMat(c,.9)),b=new THREE.Mesh(new THREE.ExtrudeGeometry(q(.86),{depth:.2,bevelEnabled:false}),matte(c,.12));a.material.side=b.material.side=2;a.position.z=-.08;b.position.z=-.06;b.material.color.multiplyScalar(.45);o.add(a,b);g.add(o);return o});
 g.userData.split=k=>{H[0].position.x=-k;H[1].position.x=k};g.scale.setScalar(s);return at(g,p)}
// userData.close(k): 0 is open, 1 is locked
export function padlock(color=COL.green,{p,s=1}={}){const g=new THREE.Group(),h=new THREE.Group(),m=metal('#c9d6f5',.25);g.add(box(1,.82,.36,.1,new THREE.MeshStandardMaterial({color,metalness:.3,roughness:.45,emissive:color,emissiveIntensity:.12})),at(new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.05,20).rotateX(1.5708),metal('#0a0f1f')),[0,.06,.18]),at(box(.08,.24,.05,.02,metal('#0a0f1f')),[0,-.1,.18]));
 h.add(at(new THREE.Mesh(new THREE.TorusGeometry(.29,.075,12,28,Math.PI),m),[0,.3]));for(const x of[-.29,.29])h.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.34,14),m),[x,.14]));g.add(h);g.userData.close=k=>{h.position.set(.29*(1-k)*.0,.36+.24*(1-k),0);h.rotation.y=(1-k)*.7};g.userData.close(1);g.scale.setScalar(s);return at(g,p)}
export function key(color=COL.orange,{p,s=1}={}){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color,metalness:.4,roughness:.4,emissive:color,emissiveIntensity:.12});g.add(at(new THREE.Mesh(new THREE.TorusGeometry(.27,.085,12,32),m),[-.45,0]),at(box(.95,.13,.13,.04,m),[.27,0]),at(box(.11,.28,.11,.03,m),[.66,-.17]),at(box(.11,.2,.11,.03,m),[.42,-.13]));g.scale.setScalar(s);return at(g,p)}
export function gear(color=COL.purple,{p,s=1}={}){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color,metalness:.4,roughness:.4,emissive:color,emissiveIntensity:.12});g.add(new THREE.Mesh(new THREE.TorusGeometry(.36,.15,10,36),m));for(let i=0;i<8;i++){const a=i*.7854,b=box(.2,.2,.22,.03,m);b.position.set(Math.cos(a)*.56,Math.sin(a)*.56,0);b.rotation.z=a;g.add(b)}g.scale.setScalar(s);return at(g,p)}
// An open bucket for object storage
export function bucket(color=COL.green,{p,s=1}={}){const g=new THREE.Group(),m=matte(color,.1);m.color.multiplyScalar(.55);m.side=2;g.add(new THREE.Mesh(new THREE.CylinderGeometry(.9,.64,1.4,40,1,true),m),at(new THREE.Mesh(new THREE.CylinderGeometry(.64,.64,.05,40),m),[0,-.69]));for(const[r,y]of[[.91,.7],[.82,.3]]){const t=new THREE.Mesh(new THREE.TorusGeometry(r,.04,8,48),glowMat(color,1.2));t.rotation.x=1.5708;t.position.y=y;g.add(t)}g.scale.setScalar(s);return at(g,p)}
export const glow=glowMat,roundBox=box,metalMat=metal,place=at;
// ---------- show / hide ----------
export const show=(o,k)=>{const s=pop(k);o.visible=s>.002;if(o.isSprite){const b=o.userData.b0??=o.scale.clone();o.scale.set(b.x*Math.max(.001,s),b.y*Math.max(.001,s),1);return}o.scale.setScalar(Math.max(.001,s*(o.userData.s0??=o.scale.x||1)))};
// ---------- stage ----------
export function start(EP,T,scale=1){const W=1080,H=1920,hud=document.getElementById('hud');
 const R=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setPixelRatio(scale);R.setSize(W,H);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;document.getElementById('gl').append(R.domElement);
 const env=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
 const cam=new THREE.PerspectiveCamera(42,W/H,.1,120);cam.setViewOffset(W,H,0,40,W,H);
 const sky=canvasTex(8,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#050a1c');q.addColorStop(.5,'#0d1a44');q.addColorStop(.72,'#15245c');q.addColorStop(1,'#060b1e');g.fillStyle=q;g.fillRect(0,0,w,h)});
 const world=()=>{const s=new THREE.Scene();s.background=sky;s.environment=env;s.environmentIntensity=.55;s.fog=new THREE.Fog('#0b1540',16,42);
  const a=new THREE.DirectionalLight('#bcd2ff',2.2);a.position.set(4,8,9);s.add(a);for(const[c,x,y,z]of[['#2f7bff',-7,3,4],['#a64dff',7,1,3]]){const l=new THREE.PointLight(c,90,26);l.position.set(x,y,z);s.add(l)}
  const ft=canvasTex(256,256,g=>{g.fillStyle='#050a20';g.fillRect(0,0,256,256);g.strokeStyle='#2f7bff';g.shadowColor='#3d8bff';g.shadowBlur=16;g.lineWidth=5;g.strokeRect(0,0,256,256)});ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(50,50);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(90,90),new THREE.MeshBasicMaterial({map:ft}));floor.rotation.x=-1.5708;floor.position.y=-4;s.add(floor);
  for(let i=0;i<34;i++){const h=1.5+(i*7%11)*.75,x=((i*5.3)%40)-20,b=box(1.5,h,1.5,.05,metal('#0f1b3d',.4));b.position.set(x,h/2-4,-11-(i*3.7%14));s.add(b);const e=box(.07,h*.7,.07,.02,glowMat([COL.blue,COL.cyan,COL.purple][i%3],.9));e.position.set(x+.5,h/2-4,b.position.z+.78);s.add(e)}
  const P=new Float32Array(260*3);for(let i=0;i<260;i++){P[i*3]=((i*73)%200)/10-10;P[i*3+1]=((i*41)%140)/10-5;P[i*3+2]=((i*97)%180)/10-12}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));const pt=new THREE.Points(g,new THREE.PointsMaterial({color:'#6fb0ff',size:.045,transparent:true,opacity:.75}));s.add(pt);s.userData.pt=pt;return s};
 const scenes=EP.scenes.map((d,i)=>{const s=world(),mine=[],upd=d.build({add:(...o)=>(s.add(...o),mine.push(...o),o[0]),scene:s,dur:T.scenes[i].end-T.scenes[i].start});return{s,upd,d,mine}});
 const rt=new THREE.WebGLRenderTarget(W*scale,H*scale,{type:THREE.HalfFloatType,samples:4});const comp=new EffectComposer(R,rt),rp=new RenderPass(scenes[0].s,cam);comp.addPass(rp);comp.addPass(new UnrealBloomPass(new THREE.Vector2(W*scale/2,H*scale/2),.5,.55,1));comp.addPass(new OutputPass());
 const words=T.words;window.DUR=T.duration;window.SCENES=T.scenes;
 window.draw=t=>{let i=T.scenes.findIndex(s=>t<s.end);if(i<0)i=T.scenes.length-1;const q=T.scenes[i],u=t-q.start,D=q.end-q.start,{s,upd,d}=scenes[i];
  s.traverse(o=>o.userData.tick&&o.userData.tick(t));s.userData.pt.position.set(Math.sin(t*.1)*.5,(t*.12)%1.2,0);
  // said(n): progress 0..1 of appearing when sentence n of this scene starts
  upd&&upd(u,{D,t,said:(n,d=.5,off=0)=>ramp(t,(q.lines[n]?.start??q.end)+off,d)});
  const a=d.cam?.[0]||[0,.6,16.6,0,0,0],b=d.cam?.[1]||a,k=ease(ramp(u,0,D)),out=ease(ramp(u,D-.28,.28)),inn=1-easeOut(ramp(u,0,.55)),last=i==T.scenes.length-1;
  const c=a.map((v,j)=>lerp(v,b[j],k));cam.position.set(c[0]+Math.sin(t*.7)*.08,c[1]+Math.sin(t*.9)*.05,c[2]+(i?inn*3.5:0)-(last?0:out*3));cam.lookAt(c[3],c[4],c[5]);
  rp.scene=s;comp.render();
  const w=words.find(x=>t>=x.start&&t<x.end),kH=i?easeOut(ramp(u,.1,.35)):1,x=last?0:out;
  hud.innerHTML=`<div id="fade" style="opacity:${Math.max(last?0:out*.85,i?(1-ramp(u,0,.22))*.85:0)}"></div><div id="top" style="opacity:${kH*(1-x)};transform:translateY(${(1-kH)*-30}px)"><div id="ep">EPISODE ${EP.number}</div><div id="hd">${d.title}</div></div>`+
   (w?`<div id="sub">${w.group.map((z,j)=>`<span class="${j==w.i?'on':''}">${z}</span>`).join(' ')}</div>`:'')+`<div id="bar"><i style="width:${t/T.duration*100}%"></i></div>`};
 // Report objects that cover the title or subtitles, leave the picture, or labels that sit on top of each other.
 window.layout=t=>{draw(t);const i=Math.max(0,T.scenes.findIndex(s=>t<s.end)),{mine,s}=scenes[i],e=[],L=[],seen=o=>{for(;o;o=o.parent)if(!o.visible)return 0;return 1};s.updateMatrixWorld(true);
  const px=v=>{v.project(cam);return[(v.x+1)*540,(1-v.y)*960]};
  mine.forEach(m=>m.traverse(o=>{if(!seen(o)||!(o.isMesh||o.isSprite)||o.material.opacity<.1)return;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
   if(o.isSprite){const c=new THREE.Vector3().setFromMatrixPosition(o.matrixWorld),w=new THREE.Vector3().setFromMatrixScale(o.matrixWorld),r=new THREE.Vector3(1,0,0).applyQuaternion(cam.quaternion),q=new THREE.Vector3(0,1,0).applyQuaternion(cam.quaternion);if(w.x<.05)return;for(const a of[-.5,.5])for(const b of[-.5,.5]){const[x,y]=px(c.clone().addScaledVector(r,a*w.x).addScaledVector(q,b*w.y));x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}}
   else{o.geometry.boundingBox||o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;for(const x of[b.min.x,b.max.x])for(const y of[b.min.y,b.max.y])for(const z of[b.min.z,b.max.z]){const[a,c]=px(new THREE.Vector3(x,y,z).applyMatrix4(o.matrixWorld));x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,c);y1=Math.max(y1,c)}}
   const n=o.userData.text||'object',f=[x0,x1,y0,y1].map(Math.round);if(x0<12||x1>1068||y0<435||y1>1385)e.push(`scene ${i+1}: "${n}" outside the safe box: x ${f[0]}..${f[1]} (12..1068), y ${f[2]}..${f[3]} (435..1385)`);if(o.isSprite&&o.userData.fixed!==false)L.push([n,x0+6,x1-6,y0+14,y1-14])}));
  for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++)if(L[a][1]<L[b][2]&&L[b][1]<L[a][2]&&L[a][3]<L[b][4]&&L[b][3]<L[a][4])e.push(`scene ${i+1}: labels overlap: "${L[a][0]}" and "${L[b][0]}"`);return e};
 draw(0)}
