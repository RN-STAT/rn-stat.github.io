// node homeclips-test.js [base=http://localhost:8124] [outdir]
// Checks the home page Zen Room clips: the computer card and the phone hero window play, the window steps through its
// six scenes, tapping it opens the Zen Room on the same scene, reduced motion keeps the still picture, no console errors.
// Saves pictures (deviceScaleFactor 2) and short screen recordings to outdir.
const {chromium,devices}=require('playwright'),fs=require('fs'),path=require('path'),cp=require('child_process');
const BASE=process.argv[2]||'http://localhost:8124',OUT=path.resolve(process.argv[3]||path.join(__dirname,'../../../preview/home-clips'));
const ZW=['northern-lights','three-am-window','golden-water','sunset-shore','moonrise-meadow','fireside'];
const ZN=['northern lights','3 a.m. window','golden water','sunset shore','moonrise meadow','fireplace'];
let fails=0,checks=0;const ok=(c,m)=>{checks++;if(!c){fails++;console.log('FAIL',m)}else console.log('ok  ',m)};
const phone={...devices['iPhone 13'],deviceScaleFactor:2};
async function ctx(b,o){const c=await b.newContext({serviceWorkers:'block',...o});await c.route(/analytics/,r=>r.fulfill({status:200,body:''}));return c}
function watch(p,errs){p.on('pageerror',e=>errs.push('pageerror '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())})}
/* screen recording at device pixels: back-to-back screenshots of one element's area while the page runs in real time,
   joined with their real timings into a 30 fps MP4 (the page's own recorder only films at CSS pixels) */
async function rec(p,sel,file,pad){const fr=[],dir=file+'.frames';fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir);let on=true;
 const r=await p.evaluate(([q,m])=>{const b=document.querySelector(q).getBoundingClientRect();return {x:Math.max(0,b.left-m),y:Math.max(0,b.top-m),width:Math.min(innerWidth,b.width+2*m),height:b.height+2*m}},[sel,pad||0]);
 const run=(async()=>{while(on){const t=Date.now(),f=`${dir}/${String(fr.length).padStart(5,'0')}.jpg`;await p.screenshot({path:f,clip:r,type:'jpeg',quality:92});fr.push([t,f])}})();
 return async()=>{on=false;await run;let list='';fr.forEach((f,i)=>{list+=`file '${f[1]}'\nduration ${(((fr[i+1]||[f[0]+33])[0]-f[0])/1000).toFixed(3)}\n`});
  fs.writeFileSync(dir+'/list.txt',list);
  cp.execFileSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',dir+'/list.txt','-vf','scale=trunc(iw/2)*2:trunc(ih/2)*2,fps=30','-c:v','libx264','-crf','18','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart','-an',file]);
  fs.rmSync(dir,{recursive:true,force:true});return fr.length}}
(async()=>{fs.mkdirSync(OUT,{recursive:true});const b=await chromium.launch();
/* ---------- computer, 1280 x 800 ---------- */
{const errs=[];const c=await ctx(b,{viewport:{width:1280,height:800},deviceScaleFactor:2});const p=await c.newPage();watch(p,errs);
 const reqs=[];p.on('request',r=>{if(/files\/zen\//.test(r.url()))reqs.push(r.url())});
 await p.goto(BASE+'/',{waitUntil:'load'});await p.waitForTimeout(800);
 ok(!reqs.some(u=>/\.(webm|mp4)$/.test(u)),'computer: no Zen clip downloads before the card is on screen'+(reqs.length?' (lazy poster only: '+reqs.map(u=>u.split('/').pop()).join(', ')+')':''));
 await p.evaluate(()=>{const e=document.querySelector('.zs-card');scrollTo(0,e.getBoundingClientRect().top+scrollY-(innerHeight-e.offsetHeight)/2)});
 await p.waitForFunction(()=>document.documentElement.classList.contains('zs-play'),null,{timeout:15000}).catch(()=>{});
 const t0=await p.evaluate(()=>{const v=document.querySelector('.zs-card video');return {src:v.currentSrc,t:v.currentTime,paused:v.paused,w:v.videoWidth,h:v.videoHeight,loop:v.loop,play:document.documentElement.classList.contains('zs-play')}});
 await p.waitForTimeout(1500);const t1=await p.evaluate(()=>document.querySelector('.zs-card video').currentTime);
 ok(t0.play&&!t0.paused,'computer: card video is playing');ok(/\/files\/zen\/zen-scenes-loop\.(webm|mp4)$/.test(t0.src),'computer: card plays '+t0.src.replace(BASE,''));
 ok(t0.w===1280&&t0.h===720&&t0.loop,'computer: 1280x720, loops');ok(t1>t0.t+.8,'computer: time moves ('+t0.t.toFixed(2)+' -> '+t1.toFixed(2)+')');
 ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.zw')).display==='none'),'computer: phone window stays hidden');
 ok(!reqs.some(u=>/window\//.test(u)),'computer: no phone window clip downloads');
 {const stop=await rec(p,'.zs-card',OUT+'/desktop-card-recording.mp4',8);await p.waitForTimeout(7000);console.log('     desktop recording frames',await stop())}
 await p.locator('.zs-card').screenshot({path:OUT+'/desktop-card.png'});
 await p.evaluate(()=>document.documentElement.classList.add('statrn-dark'));await p.waitForTimeout(300);
 const fl=await p.evaluate(()=>[getComputedStyle(document.querySelector('.zs-card')).filter,getComputedStyle(document.querySelector('.zs-card video')).filter]);
 ok(/invert/.test(fl[0])&&fl[1]==='none','computer, dark mode: card turned back, video unfiltered');
 await p.locator('.zs-card').screenshot({path:OUT+'/desktop-card-dark.png'});await p.evaluate(()=>document.documentElement.classList.remove('statrn-dark'));
 /* the mp4 is the fallback: play it on its own when this browser can */
 const mp4=await p.evaluate(()=>document.createElement('video').canPlayType('video/mp4; codecs="avc1.640028"'));
 if(mp4){const r=await p.evaluate(()=>new Promise(res=>{const v=document.createElement('video');v.muted=true;v.src='/files/zen/zen-scenes-loop.mp4';v.onplaying=()=>setTimeout(()=>res([v.videoWidth,v.currentTime]),700);v.onerror=()=>res(['err']);v.play().catch(()=>{})}));ok(r[0]===1280&&r[1]>.3,'computer: the mp4 plays too')}
 else console.log('note: this Chromium has no H.264, mp4 checked with ffprobe only');
 ok(errs.length===0,'computer: no console errors'+(errs.length?' '+errs.join(' | '):''));
 await c.close()}
/* ---------- computer, reduced motion ---------- */
{const errs=[];const c=await ctx(b,{viewport:{width:1280,height:800},deviceScaleFactor:2,reducedMotion:'reduce'});const p=await c.newPage();watch(p,errs);
 await p.goto(BASE+'/',{waitUntil:'load'});await p.locator('.zs-card').scrollIntoViewIfNeeded();await p.waitForTimeout(2500);
 const r=await p.evaluate(()=>{const v=document.querySelector('.zs-card video'),i=document.querySelector('.zs-card img');return {paused:v.paused,ns:v.networkState,play:document.documentElement.classList.contains('zs-play'),vis:getComputedStyle(v).visibility,img:i.complete&&i.naturalWidth,src:i.currentSrc}});
 ok(r.paused&&!r.play&&r.vis==='hidden','reduced motion (computer): no video, the still stays');ok(r.img>0&&/zen-scenes-poster(-768)?\.jpg$/.test(r.src),'reduced motion (computer): poster shows '+r.src.replace(BASE,''));
 await p.locator('.zs-card').screenshot({path:OUT+'/desktop-card-reduced-motion.png'});ok(errs.length===0,'reduced motion (computer): no console errors'+errs.join(' | '));await c.close()}
/* ---------- the card under the mouse and with the keyboard (computer): only the button changes colour ---------- */
{const errs=[];const c=await ctx(b,{viewport:{width:1280,height:800}});const p=await c.newPage();watch(p,errs);
 await p.goto(BASE+'/',{waitUntil:'load'});await p.waitForTimeout(1500);await p.locator('.zs-card').scrollIntoViewIfNeeded();await p.mouse.move(5,5);await p.waitForTimeout(1500);
 const all=()=>p.evaluate(()=>{const k=document.querySelector('.zs-card');return [k,...k.querySelectorAll('*')].map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {n:e.className&&e.className.baseVal===undefined?e.className:e.tagName,box:[r.left,r.top,r.width,r.height].join(),look:[s.transform,s.boxShadow,s.backgroundColor,s.color,s.opacity,s.filter,s.textDecorationLine].join()}})});
 const a=await all();await p.locator('.zs-card').hover();const mid=[];for(let i=0;i<6;i++){await p.waitForTimeout(60);mid.push(await all())}const h=mid[5];
 ok(mid.every(m=>m.every((x,i)=>x.box===a[i].box)),'card under the mouse: nothing moves');
 const ch=h.filter((x,i)=>x.look!==a[i].look).map(x=>x.n);ok(ch.join()==='zs-go','card under the mouse: only the button changes: '+ch.join());
 const con=await p.evaluate(()=>{const s=getComputedStyle(document.querySelector('.zs-go')),L=c=>{const v=c.match(/[\d.]+/g).slice(0,3).map(x=>(x/=255)<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]},a=L(s.color),b=L(s.backgroundColor);return [s.backgroundColor,((Math.max(a,b)+.05)/(Math.min(a,b)+.05)).toFixed(1)]});ok(con[1]>=7,'card under the mouse: button '+con.join(', contrast ')+':1');
 await p.locator('.zs-card').screenshot({path:OUT+'/desktop-card-hover.png'});await p.mouse.move(5,5);
 await p.evaluate(()=>{const k=document.querySelector('.zs-card'),f=[...document.querySelectorAll('a[href],button')].filter(e=>e.offsetParent&&k.compareDocumentPosition(e)&2);f[f.length-1].focus({preventScroll:true})});for(let i=0;i<4&&!await p.evaluate(()=>document.activeElement.classList.contains('zs-card'));i++)await p.keyboard.press('Tab');await p.waitForTimeout(400);
 const fr=await p.evaluate(()=>{const e=document.activeElement,s=getComputedStyle(e);return [e.className,s.outlineStyle,s.outlineWidth,s.outlineColor,s.boxShadow]});ok(fr[0]==='zs-card'&&fr[1]==='solid'&&fr[2]==='3px'&&fr[3]==='rgb(255, 216, 77)'&&/15, 27, 45/.test(fr[4]),'card with the keyboard: '+fr.join(' '));
 const bx=await p.locator('.zs-card').boundingBox();await p.screenshot({path:OUT+'/desktop-card-focus.png',clip:{x:bx.x-16,y:Math.max(0,bx.y-16),width:bx.width+32,height:bx.height+32}});
 ok(errs.length===0,'card hover and focus: no console errors'+errs.join(' | '));await c.close()}
/* ---------- phone (iPhone 13) ---------- */
{const errs=[];const c=await ctx(b,{...phone});const p=await c.newPage();watch(p,errs);
 await p.goto(BASE+'/',{waitUntil:'load'});
 await p.waitForFunction(()=>document.documentElement.classList.contains('zw-play'),null,{timeout:15000}).catch(()=>{});
 const r=await p.evaluate(()=>{const v=document.querySelector('.zw video');return {src:v.currentSrc,paused:v.paused,w:v.videoWidth,box:document.querySelector('.zw').getBoundingClientRect().width}});
 ok(!r.paused&&/zw-northern-lights\.(webm|mp4)$/.test(r.src),'phone: window plays '+r.src.replace(BASE,''));ok(r.w===320&&r.box===116,'phone: 320 px clip in the 116 px window');
 const stopP=await rec(p,'div:has(>.zw)',OUT+'/phone-window-recording.mp4',12);const seen=[r.src];const t0=Date.now();
 let nrec=0;while(Date.now()-t0<14000){await p.waitForTimeout(250);if(!nrec&&Date.now()-t0>7500)nrec=await stopP();const s=await p.evaluate(()=>{const v=document.querySelector('.zw video');return v.paused?'':v.currentSrc});if(s&&s!==seen[seen.length-1])seen.push(s)}
 ok(seen.length>=3&&seen.every((s,i)=>s.includes('zw-'+ZW[i]+'.')),'phone: window steps through the scenes in order: '+seen.map(s=>s.split('/').pop()).join(', '));
 console.log('     phone recording frames',nrec);
 await p.locator('.zw').screenshot({path:OUT+'/phone-window.png'});
 await p.screenshot({path:OUT+'/phone-hero.png'});
 ok(errs.length===0,'phone: no console errors'+(errs.length?' '+errs.join(' | '):''));
 await c.close()}
/* ---------- phone: each clip opens its own scene ---------- */
for(let k=0;k<ZW.length;k++){const errs=[];const c=await ctx(b,phone);const p=await c.newPage();watch(p,errs);
 await p.goto(BASE+'/',{waitUntil:'load'});await p.evaluate(()=>localStorage.setItem('statrn-zen-view','sea cliff'));
 await p.waitForFunction(()=>document.documentElement.classList.contains('zw-play'),null,{timeout:15000});
 for(let j=0;j<k;j++){const before=await p.evaluate(()=>document.querySelector('.zw video').currentSrc);await p.evaluate(()=>document.querySelector('.zw video').dispatchEvent(new Event('ended')));
  await p.waitForFunction(b=>{const v=document.querySelector('.zw video');return v.currentSrc!==b&&!v.paused&&v.style.opacity==='1'},before,{timeout:10000})}
 const src=await p.evaluate(()=>document.querySelector('.zw video').currentSrc);
 await Promise.all([p.waitForURL(/\/zen\/$/,{timeout:10000}),p.tap('.zw')]);await p.waitForLoadState('load');
 const view=await p.evaluate(()=>localStorage.getItem('statrn-zen-view'));
 ok(src.includes('zw-'+ZW[k]+'.')&&view===ZN[k],`phone: tapping zw-${ZW[k]} opens the Zen Room on "${view}"`);
 /* picture of the room behind its welcome screen, to see it is that scene */
 await p.addStyleTag({content:'#veil,#bar,.hint,.clock,#up,#hear{display:none!important}'});await p.waitForTimeout(2600);await p.screenshot({path:`${OUT}/phone-tap-${k+1}-${ZW[k]}.png`});
 ok(errs.length===0,'phone tap '+(k+1)+': no console errors'+(errs.length?' '+errs.join(' | '):''));await c.close()}
/* ---------- phone, reduced motion ---------- */
{const errs=[];const c=await ctx(b,{...phone,reducedMotion:'reduce'});const p=await c.newPage();watch(p,errs);
 await p.goto(BASE+'/',{waitUntil:'load'});await p.waitForTimeout(2500);
 const r=await p.evaluate(()=>{const v=document.querySelector('.zw video'),i=document.querySelector('.zw img');return {paused:v.paused,play:document.documentElement.classList.contains('zw-play'),vis:getComputedStyle(v).visibility,img:i.complete&&i.naturalWidth,src:i.currentSrc}});
 ok(r.paused&&!r.play&&r.vis==='hidden'&&r.img===320&&/zw-northern-lights\.jpg$/.test(r.src),'reduced motion (phone): still picture only');
 await p.locator('.zw').screenshot({path:OUT+'/phone-window-reduced-motion.png'});
 await Promise.all([p.waitForURL(/\/zen\/$/,{timeout:10000}),p.tap('.zw')]);ok(await p.evaluate(()=>localStorage.getItem('statrn-zen-view'))==='northern lights','reduced motion (phone): tap opens the same scene, plain navigation');
 ok(errs.length===0,'reduced motion (phone): no console errors'+errs.join(' | '));await c.close()}
await b.close();
console.log(`${checks-fails}/${checks} checks passed`);process.exit(fails?1:0)})();
