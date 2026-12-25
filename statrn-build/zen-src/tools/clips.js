// [PNG=1] node clips.js <scene name> <outdir> <W> <H> <dpr> <warm s> <secs> [fps=30]
// Film at fps 60 and keep every other frame for a 30 fps clip: some scenes redraw every 4-5 frames, so at 30 they step.
// Films one Zen Room scene from the real local page (tools/srv.js) on a virtual clock, one JPEG per frame, for the
// home page clips. Only this script hides the welcome screen, bar and hints (injected CSS); the room is not changed.
const {chromium}=require('playwright'),fs=require('fs');const [,,name,out,W,H,D,WARM,SECS,FPS0]=process.argv;const FPS=+(FPS0||30),PNG=process.env.PNG==='1';
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();
const c=await b.newContext({viewport:{width:+W,height:+H},deviceScaleFactor:+D,serviceWorkers:'block'});
await c.route(/analytics/,r=>r.fulfill({status:200,body:''}));const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(([name])=>{let now=0,id=1e6;const Q=[],raf=[];delete window.OffscreenCanvas;window.AudioContext=undefined;window.webkitAudioContext=undefined;
 try{localStorage.setItem('statrn-zen-view',name);localStorage.setItem('statrn-zen-sound','none')}catch(e){}
 performance.now=()=>now;window.setTimeout=(f,d)=>{Q.push({at:now+(d||0),f,id:++id});return id};window.setInterval=(f,d)=>{Q.push({at:now+d,f,id:++id,ev:d});return id};
 window.clearTimeout=window.clearInterval=i=>{const k=Q.findIndex(x=>x.id===i);if(k>=0)Q.splice(k,1)};window.requestAnimationFrame=f=>{raf.push(f);return raf.length};window.cancelAnimationFrame=()=>{};
 window.__tick=ms=>{now=ms;for(let g=0;g<500;g++){let m=-1;Q.forEach((q,i)=>{if(q.at<=now&&(m<0||q.at<Q[m].at))m=i});if(m<0)break;const q=Q[m];if(q.ev)q.at+=q.ev;else Q.splice(m,1);if(typeof q.f==='function')q.f()}raf.splice(0).forEach(f=>f(now))};
 const st=document.createElement('style');st.textContent='body *:not(.sky){visibility:hidden!important}#sky0{visibility:visible!important;opacity:1!important;transition:none!important}#sky1{visibility:hidden!important}';
 document.addEventListener('DOMContentLoaded',()=>document.head.appendChild(st));},[name]);
await p.goto('http://localhost:'+(process.env.PORT||8123)+'/zen/');await p.waitForTimeout(300);
const n0=Math.round(+WARM*FPS),n1=n0+Math.round(+SECS*FPS);
for(let f=0;f<n1;f++){await p.evaluate(ms=>__tick(ms),f*1000/FPS);if(f>=n0)await p.screenshot(PNG?{path:`${out}/${String(f-n0).padStart(5,'0')}.png`,type:'png'}:{path:`${out}/${String(f-n0).padStart(5,'0')}.jpg`,type:'jpeg',quality:95})}
const cur=await p.evaluate(()=>document.getElementById('sky0').width);console.log(name,'canvas w',cur);await b.close()})();
