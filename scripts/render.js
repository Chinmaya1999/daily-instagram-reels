// usage: node scripts/render.js <reel dir>            check text, then render every frame to out/frames
//        node scripts/render.js <reel dir> --preview  check text, then write out/preview.jpg (2 frames per scene)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=path.resolve(__dirname,'..'),dir=path.resolve(process.argv[2]),preview=process.argv.includes('--preview'),FPS=30,W=4;
(async()=>{const b=await chromium.launch(),errs=[];
const mk=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+root+'/lib/page.html');await p.addScriptTag({path:root+'/lib/engine.js'});await p.addScriptTag({path:dir+'/reel.js'});
 await p.evaluate(()=>Promise.all([...document.fonts].map(f=>f.load())));return p};
const p=await mk(),n=await p.evaluate(()=>REEL.scenes.length),dur=n*4+1,cfg=JSON.parse(fs.readFileSync(dir+'/reel.json'));
if(cfg.scenes!==n)errs.push(`reel.json says ${cfg.scenes} scenes, reel.js has ${n}`);
if(dur>=60)errs.push(`too long: ${dur}s`);
for(let i=0;i<n;i++)errs.push(...await p.evaluate(([i,n])=>{draw(i*4+3.2);const e=[],fs=x=>parseFloat(getComputedStyle(x).fontSize),r=x=>x.getBoundingClientRect();
 const h=document.getElementById('hd'),s=document.getElementById('sb'),lines=x=>Math.round(r(x).height/(fs(x)*1.12));
 if(lines(h)>(i==0?2:1))e.push(`scene ${i}: headline wraps to ${lines(h)} lines, lower z`);
 if(lines(s)>1)e.push(`scene ${i}: subtitle wraps, shorten it`);
 for(const w of document.querySelectorAll('#x span')){const q=r(w);if(q.left<50||q.right>1030)e.push(`scene ${i}: "${w.textContent}" leaves the safe area`)}
 for(const w of document.querySelectorAll('#v text')){const q=r(w);if(q.width&&(q.left<30||q.right>1050))e.push(`scene ${i}: drawn text "${w.textContent}" leaves the safe area`)}
 if(/NaN|undefined/.test(document.getElementById('v').innerHTML))e.push(`scene ${i}: NaN or undefined in the drawing`);
 return e},[i,n]));
if(errs.length){console.error('TEXT CHECK FAILED\n'+errs.join('\n'));await b.close();process.exit(1)}
const out=root+'/out';fs.rmSync(out+'/frames',{recursive:true,force:true});fs.mkdirSync(out+'/frames',{recursive:true});
if(preview){for(let i=0;i<n;i++)for(const u of[1.2,2.8]){await p.evaluate(t=>draw(t),i*4+u);await p.screenshot({path:`${out}/frames/p${String(i*10+u*2|0).padStart(3,'0')}.jpg`,type:'jpeg',quality:85})}
 execFileSync('ffmpeg',['-v','error','-y','-pattern_type','glob','-i',out+'/frames/p*.jpg','-vf',`scale=300:-1,tile=7x${Math.ceil(n*2/7)}`,'-frames:v','1',out+'/preview.jpg'])}
else await Promise.all([p,...await Promise.all(Array.from({length:W-1},mk))].map(async(p,w)=>{for(let f=w;f<dur*FPS;f+=W){await p.evaluate(t=>draw(t),f/FPS);await p.screenshot({path:`${out}/frames/${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:95})}}));
await b.close();if(errs.length){console.error(errs.join('\n'));process.exit(1)}console.log(preview?'preview: out/preview.jpg':`frames: ${dur*FPS}`)})().catch(e=>{console.error(e);process.exit(1)})
