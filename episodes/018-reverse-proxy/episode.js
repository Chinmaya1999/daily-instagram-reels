import {COL,show,ramp,ease,server,laptop,gateway,flow,chip,card,terminal,person,label} from '../../studio/studio.js';
const S=[['Frontend',COL.blue,'/'],['Backend API',COL.green,'/api'],['Images',COL.purple,'/images']],X=[-2.25,0,2.25];
export default {number:18,scenes:[
{title:'1 website, 3 servers. How?',cam:[[-1.6,1.6,17.4,0,0,0],[1.2,.8,16.3,0,0,0]],build({add}){
  const l=add(laptop('shop.com',{p:[0,-2.35,.4],s:.9})),sv=S.map(([n,c],i)=>add(server(n,c,{p:[X[i]*.95,1.75,-.5],s:.95})));
  const f=S.map(([,c],i)=>add(flow([[0,-.6,.6],[X[i]*.5,-.15,.5],[X[i]*.95,.35,.2]],{color:COL.red,n:2,speed:.5}))),q=S.map((_,i)=>add(chip('?',COL.red,{h:.62,p:[X[i]*.56,-.12+(i==1?.12:0),1.2]})));
  return(u,{said})=>{sv.forEach((o,i)=>show(o,.35+ramp(u,i*.18,.45)));f.forEach((o,i)=>o.userData.go(u,ramp(u,.9+i*.2,.5)));q.forEach((o,i)=>{o.material.opacity=said(1,.3,i*.15)});l.rotation.y=Math.sin(u*.8)*.12}}},
{title:'Reverse proxy = the receptionist',cam:[[1.6,1.2,17.6,0,0,0],[-.8,.5,16.3,0,0,0]],build({add}){
  const p=[-1.5,1.5].map((x,i)=>add(person([COL.cyan,COL.orange][i],{p:[x,-2.05,.4],s:.68,name:null}))),g=add(gateway('REVERSE PROXY',COL.cyan,{p:[0,-.1,0],s:.72})),sv=S.map(([n,c],i)=>add(server(n,c,{p:[X[i]*.95,2.05,-.6],s:.78})));
  [-1.5,1.5].forEach(x=>add(label('User',{h:.3,p:[x,-2.62,.6]})));const a=[-1.5,1.5].map((x,i)=>add(flow([[x,-1.4,.4],[x*1.05,-.6,.4],[0,-.1,0]],{color:[COL.cyan,COL.orange][i],n:2}))),b=S.map(([,c],i)=>add(flow([[0,-.1,0],[X[i]*.55,.45,0],[X[i]*.95,.95,-.1]],{color:c,n:2,speed:.5}))),r=S.map(([,c],i)=>add(flow([[X[i]*.95+.25,.95,-.1],[X[i]*.55+.25,.4,0],[.15,-.1,0]],{color:COL.white,n:1,speed:.5,r:.06})));
  return(u,{said})=>{show(g,said(0,.6));const k=said(1,.5,.9);a.forEach((o,i)=>o.userData.go(u+i*.4,k));b.forEach((o,i)=>o.userData.go(u,said(1,.5,2.2+i*.15)));r.forEach((o,i)=>o.userData.go(u+i*.3,said(1,.4,4)))}}},
{title:'It routes by path',cam:[[-1.8,.7,17.2,0,0,0],[1.4,1.2,16.3,0,0,0]],build({add}){
  const l=add(laptop('shop.com',{p:[0,-2.5,.3],s:.55})),g=add(gateway(null,COL.cyan,{p:[0,-.35,0],s:.72})),gl=add(label('REVERSE PROXY',{h:.32,p:[1.95,-.95,.4]})),sv=S.map(([n,c],i)=>add(server(n,c,{p:[X[i]*.95,1.95,-.6],s:.9})));
  const inn=add(flow([[0,-1.45,.5],[0,-.9,.3],[0,-.35,0]],{color:COL.cyan,n:2})),b=S.map(([,c,t],i)=>add(flow([[0,-.35,0],[X[i]*.7,-.05,.4],[X[i]*.95,.65,.1]],{color:c,n:1,speed:.42,text:t})));
  return(u,{D})=>{inn.userData.go(u,1);b.forEach((o,i)=>{const s=1.4+i*(D-2.6)/3.3,k=ramp(u,s,.35);o.userData.go(u-s,k);const w=u>s&&u<s+1.2?Math.sin((u-s)/1.2*3.14)*.08:0;sv[i].scale.setScalar(.9*(1+w))})}}},
{title:'Why teams use it',cam:[[0,1.4,17.6,0,0,0],[0,.1,16.4,0,0,0]],build({add}){
  const c=[['shield','Security',COL.cyan,'Hides your servers'],['balance','Load balancing',COL.green,'Shares the traffic'],['lock','HTTPS / TLS',COL.purple,'Handles encryption'],['bolt','Caching',COL.orange,'Repeats answers fast']].map(([i,t,k,s],j)=>add(card(i,t,k,{sub:s,p:[j%2?1.55:-1.55,j<2?1.42:-1.3,0],w:2.75,h:2.35})));
  return(u,{D})=>c.forEach((o,j)=>{show(o,ramp(u,.3+j*(D-3.4)/3.4,.45));o.rotation.y=Math.sin(u*.9+j)*.16})}},
{title:'Nginx: a popular reverse proxy',cam:[[1.3,.9,17.3,0,0,0],[-.7,.2,16.4,0,0,0]],build({add}){
  const t=add(terminal('nginx.conf',[['server {','#a66bff'],['  listen 80;'],['  location /api/ {','#22e0ff'],['    proxy_pass'],['      http://127.0.0.1:5000/;','#2ff0a0'],['  }','#22e0ff'],['}','#a66bff']],{p:[0,.95,0],w:5.6,h:3.5,size:.05}));
  const N=[['Browser',COL.cyan,-2.15],['Nginx :80',COL.purple,-.05],['App :5000',COL.green,2.1]];N.forEach(([n,c,x])=>add(chip(n,c,{h:.46,p:[x,-2.3,.4]})));
  const f=add(flow([[-2.15,-1.95,.3],[-1.1,-1.35,.4],[-.05,-1.95,.3]],{color:COL.cyan,n:2,speed:.6})),h=add(flow([[-.05,-1.95,.3],[1,-1.35,.4],[2.1,-1.95,.3]],{color:COL.green,n:2,speed:.6}));
  return(u,{said})=>{t.userData.type(ramp(u,.3,2.6));f.userData.go(u,said(1,.4));h.userData.go(u,said(1,.4,.6))}}},
{title:'One entry point. Many backend services.',cam:[[0,1,18,0,0,0],[0,.5,16.3,0,0,0]],build({add}){
  add(laptop('shop.com',{p:[0,-2.5,.3],s:.55}));add(gateway(null,COL.cyan,{p:[0,-.35,0],s:.72}));add(label('NGINX',{h:.36,p:[1.45,-.6,.4]}));S.forEach(([n,c],i)=>add(server(n,c,{p:[X[i]*.95,1.95,-.6],s:.9})));
  const a=add(flow([[-.15,-1.45,.5],[-.15,-.9,.3],[-.1,-.35,0]],{color:COL.cyan,n:2})),r=add(flow([[.18,-1.45,.5],[.18,-.9,.3],[.12,-.35,0]],{color:COL.white,n:2,back:true,r:.06})),b=S.map(([,c],i)=>add(flow([[0,-.35,0],[X[i]*.7,-.05,.3],[X[i]*.95,.65,.1]],{color:c,n:2,speed:.5})));
  return u=>{a.userData.go(u,1);r.userData.go(u,1);b.forEach((o,i)=>o.userData.go(u+i*.2,ramp(u,.2+i*.15,.4)))}}}]};
