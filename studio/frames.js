// usage: frames.js <episode dir> <out dir> [--preview | --part i/n]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=path.resolve(__dirname,'..'),dir=path.resolve(process.argv[2]),out=path.resolve(process.argv[3]),preview=process.argv.includes('--preview'),pi=process.argv.indexOf('--part'),[I,N]=pi>0?process.argv[pi+1].split('/').map(Number):[0,1],FPS=30;
(async()=>{const T=JSON.parse(fs.readFileSync(out+'/timing.json')),js=`${out}/bundle${I}.js`;
fs.writeFileSync(`${out}/entry${I}.js`,`import * as S from ${JSON.stringify(root+'/studio/studio.js')};import EP from ${JSON.stringify(dir+'/episode.js')};window.go=(T,k)=>S.start(EP,T,k);window.EP=EP;`);
require(root+'/node_modules/esbuild').buildSync({entryPoints:[`${out}/entry${I}.js`],bundle:true,outfile:js,format:'iife',nodePaths:[root+'/node_modules']});
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:1080,height:1920}}),errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+root+'/studio/page.html');await p.evaluate(()=>Promise.all([...document.fonts].map(f=>f.load())));await p.addScriptTag({path:js});
const stop=async()=>{if(errs.length){console.error('CHECK FAILED\n'+[...new Set(errs)].join('\n'));await b.close();process.exit(1)}};
await stop();const n=await p.evaluate(()=>EP.scenes.length);if(n!=T.scenes.length)errs.push(`episode.js has ${n} scenes, narration.json has ${T.scenes.length}`);await stop();
await p.evaluate(([T,k])=>go(T,k),[T,preview?.5:.75]);await stop();
const shot=async(t,f)=>{await p.evaluate(t=>draw(t),t);await p.screenshot({path:f,type:'jpeg',quality:93})};
if(preview){fs.rmSync(out+'/pre',{recursive:true,force:true});fs.mkdirSync(out+'/pre',{recursive:true});let k=0;
 for(const s of T.scenes)for(const q of[.3,.62,.92]){await shot(s.start+(s.end-s.start)*q,`${out}/pre/${String(k++).padStart(3,'0')}.jpg`);
  errs.push(...await p.evaluate(t=>{const e=[...(window.__warn||[]),...layout(t)],h=document.getElementById('hd'),r=h.getBoundingClientRect();if(r.height>74*1.12*2+4)e.push('title is over 2 lines: '+h.textContent);if(h.scrollWidth>h.clientWidth+2)e.push('title too wide: '+h.textContent);const s=document.getElementById('sub');if(s&&s.getBoundingClientRect().height>62*1.2*2+4)e.push('subtitle over 2 lines: '+s.textContent);return e},s.start+(s.end-s.start)*q))}
 execFileSync('ffmpeg',['-v','error','-y','-pattern_type','glob','-i',out+'/pre/*.jpg','-vf',`scale=330:-1,tile=6x${Math.ceil(k/6)}`,'-frames:v','1',out+'/preview.jpg']);console.log('preview: '+out+'/preview.jpg');await stop()}
else{fs.mkdirSync(out+'/frames',{recursive:true});const F=Math.floor(T.duration*FPS);for(let f=I;f<F;f+=N){await shot(f/FPS,`${out}/frames/${String(f).padStart(5,'0')}.jpg`)}await stop()}
await b.close()})().catch(e=>{console.error(e);process.exit(1)});
