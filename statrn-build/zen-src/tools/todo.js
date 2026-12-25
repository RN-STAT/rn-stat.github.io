// node todo.js [pics|real] ("real" runs only sections 10 and 11, the recordings and the sound changes)   Tests the owner's Zen Room to-do list (silent mode, own Spotify music, music buttons, track cards,
// view transition error, Back to STAT-RN, sound on arrival, scene fallback) and the welcome screen changes. Start srv.js first. With "pics", also saves
// phone and computer pictures to preview/zen-todo/ and the breathing guide pictures to preview/zen-breathe/.
// Sections 10 and 11 ("real") test the recordings and the smooth sound changes.
// Section 9 tests the breathing guide and the breathing break every 25 minutes with a fake clock (page.clock).
// Headless Chromium lets audio start without a tap, so the phone rule is simulated: an AudioContext made or resumed
// outside a tap stays suspended. navigator.audioSession is mocked where a test needs it.
const {chromium,devices}=require('playwright'),path=require('path'),fs=require('fs');
const URL0='http://localhost:'+(process.env.PORT||8123),PICS=process.argv[2]==='pics',OUT=path.join(__dirname,'../../../preview/zen-todo'),OUT2=path.join(__dirname,'../../../preview/zen-breathe');
let fails=0;const ok=(c,m,x)=>{if(!c)fails++;console.log((c?'  pass ':'  FAIL ')+m+(x!==undefined?'  '+JSON.stringify(x):''))};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const LINK='https://open.spotify.com/playlist/37i9dQZF1DX8Uebhn9wzrS';
function gate(opt){
  if(window!==top||location.protocol!=='http:')return;
  window.__log=[];const L=s=>window.__log.push(s),act=()=>!!(navigator.userActivation&&navigator.userActivation.isActive);
  const Real=window.AudioContext;
  window.AudioContext=window.webkitAudioContext=class extends Real{constructor(...a){super(...a);this.__b=!act();L('ac:new:'+act())}
    get state(){return this.__b?'suspended':super.state}
    resume(){L('ac:resume:'+act());if(this.__b&&!act())return new Promise(()=>{});this.__b=false;return super.resume()}};
  if(opt.session){const s={_t:'auto'};Object.defineProperty(s,'type',{get(){return this._t},set(v){this._t=v;L('session:'+v+':'+act())}});Object.defineProperty(navigator,'audioSession',{value:s,configurable:true})}
  else{try{delete Navigator.prototype.audioSession}catch(e){}}
  const pl=HTMLMediaElement.prototype.play,pa=HTMLMediaElement.prototype.pause;
  HTMLMediaElement.prototype.play=function(){L('play:'+String(this.src).slice(0,5)+':'+act()+':loop='+this.loop);return pl.call(this)};
  HTMLMediaElement.prototype.pause=function(){L('pause');return pa.call(this)};
  if(opt.store)for(const k in opt.store)localStorage.setItem(k,opt.store[k]);
  if(opt.plain)delete window.OffscreenCanvas;
}
let H=null;
async function mk(b,dev,opt={}){
  if(!H){H=await(await fetch(URL0+'/zen/')).text();H=H.replace('  function vol() {','  window.__e=function(k){return eval(k)};\n  function vol() {')}
  const ctx=await b.newContext({...dev,serviceWorkers:'block'});ctx.errs=[];
  await ctx.route(/analytics/,r=>r.fulfill({contentType:'text/javascript',body:''}));
  if(!opt.realSpotify)await ctx.route(/open\.spotify\.com/,r=>r.fulfill({contentType:'text/html',body:'<!doctype html><title>stub</title><body style="margin:0;background:#1d2a3a"></body>'}));
  if(!opt.real)await ctx.route('**/zen/',r=>r.fulfill({contentType:'text/html',body:H}));
  await ctx.addInitScript(gate,{session:!!opt.session,store:opt.store,plain:!!opt.plain});
  ctx.on('page',p=>{p.on('console',m=>{if(m.type()==='error')ctx.errs.push(m.text())});p.on('pageerror',e=>ctx.errs.push(e.message))});
  return ctx;
}
const E=(p,k)=>p.evaluate(k=>__e(k),k);
const log=p=>p.evaluate(()=>window.__log.slice());
async function open(ctx){const p=await ctx.newPage();await p.goto(URL0+'/zen/');await p.waitForTimeout(1600);return p}
/* the sound button on the welcome screen: its words, its size, and what is really coming out (gate: the on/off fade) */
async function snd(p){return p.evaluate(()=>{const h=document.getElementById('tfs'),r=h.getBoundingClientRect();return {t:h.textContent,tag:h.tagName,w:r.width,h:r.height,y:r.top,card:document.querySelector('.card').getBoundingClientRect().height,gate:__e('gate?gate.gain.value:null'),wave:getComputedStyle(h.querySelector('.wv')).display!=='none'}})}
async function beginAndSheet(p,touch){await (touch?p.tap('#begin'):p.click('#begin'));await p.waitForTimeout(4200);await (touch?p.tap('#plbtn'):p.click('#plbtn'));await p.waitForTimeout(900)}
async function fit(p){return p.evaluate(()=>{const iw=innerWidth,bar=document.getElementById('bar'),pl=document.getElementById('plist'),tr=document.getElementById('trks');
  const cards=[...tr.querySelectorAll('button')].map(b=>b.getBoundingClientRect()),br=bar.getBoundingClientRect();
  return {iw,doc:document.documentElement.scrollWidth,barOver:bar.scrollWidth-bar.clientWidth,plOver:pl.scrollWidth-pl.clientWidth,trOver:tr.scrollWidth-tr.clientWidth,
    allIn:cards.every(r=>r.left>=br.left-0.5&&r.right<=Math.min(iw,br.right)+0.5&&r.width>100),barFitsHeight:bar.scrollHeight<=bar.clientHeight+1,minCardH:Math.min(...cards.map(r=>r.height))}})}

(async()=>{
const b=await chromium.launch(),phone=devices['iPhone 13'];
if(process.argv[2]!=='real'){

console.log('\n1. Phone (iPhone 13, touch), navigator.audioSession present (mocked)');
{const ctx=await mk(b,phone,{session:true});const p=await open(ctx);
 let h=await snd(p);const h0=h;ok(h.t==='Tap for sound'&&h.tag==='BUTTON'&&h.h>=44,'item 7: a real button under the title says "Tap for sound" before any tap',h);
 ok(!await p.evaluate(()=>/hear it/.test(document.getElementById('veil').textContent)),'the old "Tap anywhere to hear it" line is gone');
 ok(!(await log(p)).some(s=>s.startsWith('session:')),'item 1: audio session not touched before a tap');
 ok(await E(p,'!ac||ac.state!=="running"'),'no sound before a tap (phone rule simulated)');
 await p.touchscreen.tap(195,70);await p.waitForTimeout(200);const t0=Date.now();
 let lg=await log(p),si=lg.findIndex(s=>s.startsWith('session:')),ai=lg.findIndex(s=>s.startsWith('ac:')&&s.endsWith(':true'));
 ok(lg[si]==='session:playback:true','item 1: first tap sets audioSession.type = "playback" inside the tap',lg[si]);
 ok(si>=0&&ai>si,'item 1: ... before the AudioContext is made or resumed in that same tap',lg);
 ok(!lg.some(s=>s.startsWith('play:')),'item 1: no silent <audio> needed when audioSession exists');
 ok(await E(p,'ac.state==="running"&&!!layer&&!started'),'item 7: first tap anywhere starts the sound on the welcome screen');
 const g=[];for(const at of [400,1500,3400]){await wait(at-(Date.now()-t0));g.push(await E(p,'[master.gain.value,vol()*SOFT,vol()]'))}
 const tgt=g[0][1];
 ok(g[0][0]<tgt*.3&&g[1][0]>tgt*.3&&g[1][0]<tgt*.75&&Math.abs(g[2][0]-tgt)<tgt*.03,'item 7: soft 3 s linear fade-in (gain at 0.4 s, 1.5 s, 3.4 s)',g.map(x=>+x[0].toFixed(4)));
 ok(tgt<g[0][2]*.6,'item 7: welcome level is half the chosen volume',{soft:+tgt.toFixed(4),full:+g[0][2].toFixed(4)});
 await p.waitForTimeout(1200);h=await snd(p);const same=x=>x.w===h0.w&&x.h===h0.h&&x.y===h0.y&&x.card===h0.card;ok(h.t==='Sound on'&&same(h),'the button says "Sound on" once sound plays, same size, nothing moved',h);
 await p.tap('#tfs');await p.waitForTimeout(150);const m1=await snd(p);await p.waitForTimeout(500);h=await snd(p);
 ok(h.t==='Sound off'&&!h.wave&&same(h)&&m1.gate>.1&&m1.gate<1&&h.gate===0&&await E(p,'ac.state==="running"&&!!layer'),'tapping it gives "Sound off": a 0.4 s fade to silence',[m1.gate,h]);
 lg=await log(p);ok(lg.filter(s=>s.startsWith('session:')).pop().startsWith('session:auto'),'Sound off gives the phone its own audio rules back',lg.slice(-1));
 await p.touchscreen.tap(195,70);await p.waitForTimeout(500);ok((await snd(p)).t==='Sound off','a tap elsewhere does not turn it back on');
 const lay=await E(p,'window.__p0=parts[0],parts.length');await p.tap('#tfs');await p.waitForTimeout(650);h=await snd(p);lg=await log(p);
 ok(h.t==='Sound on'&&h.gate===1&&same(h)&&await E(p,'parts[0]===window.__p0&&parts.length')===lay&&lg.filter(s=>s.startsWith('session:')).pop()==='session:playback:true','tapping again brings the same sound back ("Sound on", "playback")',h);
 for(const [chip,want] of [['Water drops','drops'],['Soft rain','rain'],['Nature only','scene'],['Nature + music','scene+']]){
   await p.locator('#pick1 [data-snd]',{hasText:chip}).tap();await p.waitForTimeout(450);
   const k=await E(p,'layer&&layer.key'),st=await E(p,'started');
   ok(!st&&(want==='scene'?k&&!k.endsWith('+'):want==='scene+'?k&&k.endsWith('+'):k===want),'item 7: chip "'+chip+'" previews its sound before Begin',k)}
 await p.tap('#begin');await p.waitForTimeout(4200);
 ok(Math.abs(await E(p,'master.gain.value-vol()'))<.01,'Begin brings the sound up to the chosen volume',await E(p,'[master.gain.value,vol()]'));
 /* Silence now lives in the drawer's sound list (the welcome screen offers the four main sounds) */
 await p.tap('#sndbtn');await p.waitForTimeout(500);
 await p.locator('#pick2 [data-snd="none"]').tap();await p.waitForTimeout(450);lg=await log(p);
 ok(await E(p,'!layer')&&lg[lg.length-1]==='session:auto:true','item 1: Silence turns Zen sound off and sets audioSession back to "auto"',lg.slice(-1));
 await p.locator('#pick2 [data-snd="scene"]').tap();await p.waitForTimeout(450);lg=await log(p);
 ok(lg.filter(s=>s.startsWith('session:')).pop()==='session:playback:true','item 1: picking a sound again sets "playback" again');
 await p.tap('#plbtn');await p.waitForTimeout(900);
 const btn=await p.evaluate(()=>['prevp','playp','nextp'].map(id=>{const e=document.getElementById(id);return [e.getAttribute('aria-label'),e.textContent.replace(/[\ufe0e]/g,'')]}));
 ok(JSON.stringify(btn)===JSON.stringify([['Previous track','\u23ee Track'],['Play music','\u25b6 Play'],['Next track','Track \u23ed']]),'item 3: music buttons read "\u23ee Track", "\u25b6 Play", "Track \u23ed" with aria labels',btn);
 ok(await p.evaluate(()=>[...document.querySelectorAll('.plctl .ic')].every(s=>s.getAttribute('aria-hidden')==='true')),'item 3: the symbols are hidden from screen readers');
 await p.tap('#playp');await p.waitForTimeout(500);
 ok(await p.evaluate(()=>document.getElementById('playp').getAttribute('aria-label')==='Pause music'&&/Pause$/.test(document.getElementById('playp').textContent))&&await E(p,'layer.key')==='track0','item 3: Play becomes "\u23f8 Pause" (aria "Pause music") and track 1 plays');
 await p.tap('#playp');await p.waitForTimeout(400);lg=await log(p);
 ok(lg[lg.length-1]==='session:auto:true'&&await E(p,'!layer'),'item 1: pausing the mix sets audioSession back to "auto"');
 const sz=await p.evaluate(()=>[...document.querySelectorAll('#bar button,#bar a,#bar input')].filter(e=>e.offsetParent&&e.id!=='spurl'&&!e.closest('.plsp')).map(e=>{const r=e.getBoundingClientRect();return [e.id||e.textContent.trim().slice(0,12),Math.round(r.height)]}).filter(x=>x[1]<44));
 ok(sz.length===0,'targets in the open music sheet are 44px or taller',sz);
 const f=await fit(p);ok(f.doc<=f.iw&&f.barOver<=0&&f.plOver<=0&&f.trOver<=0&&f.allIn,'item 4: track cards fit at 390 wide (no horizontal overflow)',f);
 console.log('  item 2: own Spotify music');
 await p.tap('#playp');await p.waitForTimeout(300);
 await p.fill('#spurl',LINK+'?si=abc123DEF&utm_source=copy-link&nd=1');await p.tap('#spuse');await p.waitForTimeout(700);
 let st=await p.evaluate(()=>({val:document.getElementById('spurl').value,fr:(document.querySelector('#spframe iframe')||{}).src,title:(document.querySelector('#spframe iframe')||{}).title,app:document.getElementById('spapp').href,appT:document.getElementById('spapp').target,box:!document.getElementById('spbox').hidden,msg:document.getElementById('spmsg').textContent,ls:[localStorage.getItem('statrn-zen-spotify'),localStorage.getItem('statrn-zen-own')]}));
 ok(st.val===LINK&&st.ls[0]===LINK&&st.ls[1]==='1','item 2: link with ?si= and tracking params is cleaned and saved on the device',st);
 ok(st.fr===LINK.replace('.com/','.com/embed/')+'?theme=0'&&st.title==='Spotify player','item 2: shown in the Spotify player (embed iframe loaded after the tap)',st.fr);
 ok(st.app===LINK&&st.appT==='_blank','item 2: "Play in Spotify app" opens the plain https link',st.app);
 ok(await E(p,'sound')==='scenenat'&&await E(p,'track')===-1,'item 2: picking own music stops the STAT-RN mix and switches Zen sound to "Nature only"',await E(p,'[sound,track]'));
 lg=await log(p);ok(lg.filter(s=>s.startsWith('session:')).pop()==='session:ambient:true','item 2: in Spotify mode audioSession is "ambient", never "playback"',lg.slice(-2));
 for(const bad of ['https://example.com/playlist/37i9dQZF1DX8Uebhn9wzrS','https://open.spotify.com/artist/0OdUWJ0sBjDrqHygGUXeCF','hello','']){
   await p.fill('#spurl',bad);await p.tap('#spuse');await p.waitForTimeout(200);
   const r=await p.evaluate(()=>({inv:document.getElementById('spurl').getAttribute('aria-invalid'),bad:document.getElementById('spmsg').classList.contains('bad'),msg:document.getElementById('spmsg').textContent,ls:localStorage.getItem('statrn-zen-spotify')}));
   ok(r.inv==='true'&&r.bad&&r.ls===LINK,'item 2: invalid link "'+bad+'" is refused with a message, saved link kept',r.msg)}
 await p.fill('#spurl','https://spotify.link/AbCdEf12345');await p.tap('#spuse');await p.waitForTimeout(200);
 ok(/^Short spotify\.link links/.test(await p.textContent('#spmsg'))&&await p.evaluate(()=>localStorage.getItem('statrn-zen-spotify'))===LINK,'item 2: a short spotify.link link gets its own message (open it, then Copy link)');
 const table=await p.evaluate(()=>[['open.spotify.com/album/6P1fz6f2eJdTTXMo1OgwKe?si=x','https://open.spotify.com/album/6P1fz6f2eJdTTXMo1OgwKe'],
   ['https://open.spotify.com/intl-de/track/4uLU6hMCjMI75M1A2tKUQC?si=1&context=spotify%3Aalbum','https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC'],
   ['spotify:playlist:37i9dQZF1DX8Uebhn9wzrS','https://open.spotify.com/playlist/37i9dQZF1DX8Uebhn9wzrS'],['  https://open.spotify.com/playlist/37i9dQZF1DX8Uebhn9wzrS/  ','https://open.spotify.com/playlist/37i9dQZF1DX8Uebhn9wzrS'],
   ['https://open.spotify.com/embed/album/6P1fz6f2eJdTTXMo1OgwKe','https://open.spotify.com/album/6P1fz6f2eJdTTXMo1OgwKe'],
   ['https://open.spotify.com/playlist/short','' ],['javascript:alert(1)',''],['https://open.spotify.com.evil.com/playlist/37i9dQZF1DX8Uebhn9wzrS',''],['https://open.spotify.com/show/37i9dQZF1DX8Uebhn9wzrS','']].map(([i,w])=>[i,__e('spotify('+JSON.stringify(i)+')'),w]));
 ok(table.every(r=>r[1]===r[2]),'item 2: link parser (album, intl track, spotify: URI, trailing slash, embed, bad ids, other hosts)',table.filter(r=>r[1]!==r[2]));
 const c0=await E(p,'cur');await p.fill('#spurl','open.spotify.com/album/6P1fz6f2eJdTTXMo1OgwKe?si=Zz9');for(const k of ['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','PageDown'])await p.press('#spurl',k);await p.press('#spurl','Enter');await p.waitForTimeout(300);
 ok(await p.evaluate(()=>localStorage.getItem('statrn-zen-spotify'))==='https://open.spotify.com/album/6P1fz6f2eJdTTXMo1OgwKe'&&await E(p,'cur')===c0,'item 2: Enter in the box uses the link (and arrow/typing keys do not change the scene)');
 await p.fill('#spurl',LINK);await p.tap('#spuse');await p.waitForTimeout(300);
 await p.reload();await p.waitForTimeout(1600);
 st=await p.evaluate(()=>({val:document.getElementById('spurl').value,box:!document.getElementById('spbox').hidden,fr:!!document.querySelector('#spframe iframe'),load:!!document.getElementById('spload')}));
 ok(st.val===LINK&&st.box&&!st.fr&&st.load,'item 2: after reload the link is remembered, and the player waits for a tap (no iframe yet)',st);
 await p.touchscreen.tap(195,70);await p.waitForTimeout(300);lg=await log(p);
 ok(lg.filter(s=>s.startsWith('session:'))[0]==='session:ambient:true'&&!lg.includes('session:playback:true'),'item 1/2: with own music on, the welcome tap uses "ambient", not "playback"',lg.filter(s=>s.startsWith('session')));
 await beginAndSheet(p,true);await p.tap('#spload');await p.waitForTimeout(400);
 ok(await p.evaluate(()=>!!document.querySelector('#spframe iframe')),'item 2: "Show Spotify player" loads the player on tap');
 await p.tap('#spmix');await p.waitForTimeout(700);
 st=await p.evaluate(()=>({fr:!!document.querySelector('#spframe iframe'),box:!document.getElementById('spbox').hidden,own:localStorage.getItem('statrn-zen-own'),link:localStorage.getItem('statrn-zen-spotify')}));lg=await log(p);
 ok(!st.fr&&!st.box&&st.own==='0'&&st.link===LINK&&await E(p,'layer&&layer.key')==='track0'&&lg.filter(s=>s.startsWith('session:')).pop()==='session:playback:true','item 2: "Use STAT-RN mix" removes the Spotify player, plays the STAT-RN mix, "playback" again',st);
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('\n2. Phone without navigator.audioSession (older iPhone): silent <audio> fallback');
{const ctx=await mk(b,phone,{});const p=await open(ctx);
 ok(await p.evaluate(()=>!('audioSession' in navigator))&&await E(p,'IOS'),'test set-up: no audioSession, iPhone user agent');
 await p.touchscreen.tap(195,70);await p.waitForTimeout(300);let lg=await log(p);
 const pi=lg.findIndex(s=>s.startsWith('play:')),ai=lg.findIndex(s=>s.startsWith('ac:')&&s.endsWith(':true'));
 ok(pi>=0&&lg[pi]==='play:blob::true:loop=true'&&ai>pi,'item 1: first tap starts a silent looping <audio> in the tap, before the AudioContext',lg);
 ok(await E(p,'hush&&!hush.paused&&hush.loop&&ac.state==="running"'),'item 1/7: silent audio playing and Web Audio running');
 await p.tap('#begin');await p.waitForTimeout(4200);await p.tap('#sndbtn');await p.waitForTimeout(500);
 await p.locator('#pick2 [data-snd="none"]').tap();await p.waitForTimeout(300);lg=await log(p);
 ok(lg[lg.length-1]==='pause'&&await E(p,'hush.paused'),'item 1: Silence pauses the silent audio');
 await p.locator('#pick2 [data-snd="rain"]').tap();await p.waitForTimeout(300);
 ok(await E(p,'!hush.paused'),'item 1: a sound chip starts it again');
 await p.tap('#plbtn');await p.waitForTimeout(900);await p.fill('#spurl',LINK);await p.tap('#spuse');await p.waitForTimeout(400);
 const n=(await log(p)).length;ok(await E(p,'hush.paused'),'item 2: Spotify mode pauses the silent audio trick');
 await p.locator('#trks button').nth(0).tap();await p.waitForTimeout(300);lg=await log(p);
 ok(await E(p,'!mine&&!hush.paused'),'item 2: tapping a STAT-RN track leaves Spotify mode and brings the trick back');
 await ctx.close();
 const c2=await mk(b,phone,{store:{'statrn-zen-spotify':LINK,'statrn-zen-own':'1','statrn-zen-sound':'scenenat'}});const q=await open(c2);
 await q.touchscreen.tap(195,70);await q.waitForTimeout(300);lg=await log(q);
 ok(!lg.some(s=>s.startsWith('play:'))&&await E(q,'ac.state==="running"&&!!layer'),'item 1/2: own music saved: welcome tap plays nature sound without the silent-audio trick',lg);
 ok(c2.errs.length===0&&ctx.errs.length===0,'no console errors',[...ctx.errs,...c2.errs]);await c2.close()}

console.log('\n3. Chips first, phone 375x667: a chip tap is the first tap');
{const ctx=await mk(b,{...phone,viewport:{width:375,height:667}},{session:true});const p=await open(ctx);
 await p.locator('#pick1 [data-snd="rain"]').tap();await p.waitForTimeout(250);
 ok(await E(p,'layer&&layer.key')==='rain'&&await E(p,'ac.state')==='running','item 7: tapping "Soft rain" first plays rain right away',await E(p,'layer&&layer.key'));
 ok((await snd(p)).t==='Sound on','item 7: the button says "Sound on"');
 await beginAndSheet(p,true);const f=await fit(p);
 ok(f.doc<=f.iw&&f.barOver<=0&&f.plOver<=0&&f.trOver<=0&&f.allIn,'item 4: track cards fit at 375 wide',f);
 const sc=await p.evaluate(async()=>{const bar=document.getElementById('bar');bar.scrollTop=9999;await new Promise(r=>setTimeout(r,200));const o=document.getElementById('spuse').getBoundingClientRect(),v=document.getElementById('vol').getBoundingClientRect();return {over:bar.scrollHeight-bar.clientHeight,scrolled:bar.scrollTop,useIn:o.bottom<=innerHeight&&o.top>=0,volIn:v.bottom<=innerHeight,tall:bar.classList.contains('tall')||getComputedStyle(bar).overflowY==='auto'}});
 ok(sc.over<=0||(sc.scrolled>0&&sc.useIn&&sc.volIn),'music sheet at 375x667: fits, or the drawer scrolls and every control can be reached',sc);
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('\n4. Computer 1280x800 (mouse)');
{const ctx=await mk(b,{viewport:{width:1280,height:800}},{});const p=await open(ctx);
 ok((await snd(p)).t==='Click for sound','item 7: the button says "Click for sound" on computers');
 await p.mouse.click(640,40);await p.waitForTimeout(300);
 ok(await E(p,'ac.state==="running"&&!!layer')&&!(await log(p)).some(s=>s.startsWith('play:')),'item 7: first click starts the sound; no silent-audio trick off iPhone');
 await beginAndSheet(p,false);const f=await fit(p);
 ok(f.doc<=f.iw&&f.barOver<=0&&f.trOver<=0&&f.allIn,'item 4: track cards fit on a computer too (3 across)',f);
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('\n5. Item 6: Back to STAT-RN');
{const ctx=await mk(b,{viewport:{width:1280,height:800}},{});const home=await ctx.newPage();await home.goto(URL0+'/');await home.waitForTimeout(800);
 const [z]=await Promise.all([ctx.waitForEvent('page'),home.evaluate(()=>{window.open('/zen/','statrn-zen')})]);await z.waitForLoadState();await z.waitForTimeout(1500);
 ok(await z.evaluate(()=>window.name)==='statrn-zen','test set-up: Zen tab opened by the home page, window.name = statrn-zen');
 const closed=z.waitForEvent('close',{timeout:3000}).then(()=>true,()=>false);await z.click('#back').catch(()=>{}) /* the tab may close before the click settles */;
 ok(await closed,'item 6: "Back to STAT-RN" closes the Zen tab, so the student lands on their STAT-RN tab');
 const [z2]=await Promise.all([ctx.waitForEvent('page'),home.evaluate(()=>{window.open('/zen/','statrn-zen')})]);await z2.waitForLoadState();await z2.waitForTimeout(1500);
 await z2.click('#begin');await z2.waitForTimeout(4200);const c2=z2.waitForEvent('close',{timeout:3000}).then(()=>true,()=>false);await z2.click('#exit').catch(()=>{});
 ok(await c2,'item 6: the "Leave" button in the drawer does the same');
 const p=await open(ctx);ok(await p.evaluate(()=>window.name)==='','test set-up: plain tab, no window.name');
 await Promise.all([p.waitForURL(URL0+'/'),p.click('#back')]);ok(p.url()===URL0+'/','item 6: without the name, the link goes to / as before');
 const q=await open(ctx);await q.evaluate(()=>{window.name='statrn-zen'});const t=Date.now();
 await Promise.all([q.waitForURL(URL0+'/',{timeout:3000}),q.click('#back')]);const dt=Date.now()-t;
 ok(q.url()===URL0+'/'&&dt>=180&&dt<1500,'item 6: name set but the browser refuses to close the tab: goes to / after about 200 ms',dt+' ms');
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('\n6. Item 5: open /zen/ from the home page links (Chromium new headless, view transitions on)');
{const b2=await chromium.launch({channel:'chromium'});
 for(const [nm,dev,sel,times] of [['phone, Zen window','iPhone 13','a.zw',1],['phone, Zen card','iPhone 13','a.zs-card',1],['phone, postcard','iPhone 13','a.zb-pc',1],['computer, Zen card (twice)',null,'a.zs-card',2],['computer, postcard',null,'a.zb-pc',1]]){
  const ctx=await b2.newContext({...(dev?devices[dev]:{viewport:{width:1280,height:800}}),serviceWorkers:'block'});await ctx.route(/analytics/,r=>r.fulfill({contentType:'text/javascript',body:''}));
  const errs=[],seen=[];
  const watch=async pg=>{const c=await ctx.newCDPSession(pg);await c.send('Runtime.enable');await c.send('Log.enable');
    c.on('Runtime.exceptionThrown',e=>errs.push('exception: '+(e.exceptionDetails.exception&&e.exceptionDetails.exception.description||e.exceptionDetails.text)));
    c.on('Runtime.consoleAPICalled',e=>{if(e.type==='error')errs.push('console: '+e.args.map(a=>a.value||a.description).join(' '))});c.on('Log.entryAdded',e=>{if(e.entry.level==='error')errs.push('log: '+e.entry.text)});
    pg.on('framenavigated',f=>{if(f===pg.mainFrame())seen.push(f.url())})};
  ctx.on('page',pg=>{watch(pg)});
  const p=await ctx.newPage();await p.waitForTimeout(100);await p.goto(URL0+'/');await p.waitForTimeout(1500);
  let cnt=0;for(let k=0;k<times;k++){await p.bringToFront();const el=p.locator(sel).filter({visible:true}).first();cnt=await p.locator(sel).filter({visible:true}).count();if(!cnt)break;await el.scrollIntoViewIfNeeded();await el.click();await p.waitForTimeout(3500)}
  const zen=ctx.pages().some(x=>x.url()===URL0+'/zen/');
  if(!cnt)console.log('  skip '+nm+': no visible '+sel+' at this size');else ok(zen&&errs.length===0,'item 5: '+nm+': Zen Room opens with no console errors',errs);
  await ctx.close()}
 await b2.close()}

console.log('\n7. Scenes drawn without a background worker (fallback path), all of them');
{const ctx=await mk(b,{viewport:{width:900,height:600}},{plain:true});const p=await open(ctx);
 ok(await E(p,'!canWork'),'test set-up: no OffscreenCanvas, scenes draw on the page');
 await p.click('#begin');await p.waitForTimeout(3500);const names=[],N=await E(p,'SCENES.length');
 for(let i=0;i<N;i++){await p.keyboard.press('ArrowDown');const okk=await p.waitForFunction(()=>__e('layers[front].has===keyOf(cur)&&!fading'),null,{timeout:30000}).then(()=>1,()=>0);if(!okk){console.log('  scene did not settle',await E(p,'[cur,front,layers[0].has,layers[1].has,layers[0].asked,layers[1].asked,fading]'),ctx.errs);break}names.push(await E(p,'SCENES[cur].label'))}
 ok(new Set(names).size===N&&ctx.errs.length===0,'every scene draws with no error',[names,ctx.errs]);
 await ctx.close()}

console.log('\n8. Welcome screen (owner\'s 5 changes): one line, four sounds, quiet tip, live scene behind, Back at the top left');
for(const [nm,dev] of [['390x844',{...phone,viewport:{width:390,height:844}}],['390x664',{...phone,viewport:{width:390,height:664}}],['375x667',{...phone,viewport:{width:375,height:667}}],['1280x800',{viewport:{width:1280,height:800}}]]){
 const touch=nm!=='1280x800',ctx=await mk(b,dev,{});const p=await open(ctx);
 const w=await p.evaluate(()=>{const v=document.getElementById('veil'),q=s=>document.querySelector(s),R=e=>e.getBoundingClientRect(),lines=e=>Math.round(R(e).height/parseFloat(getComputedStyle(e).lineHeight));
  const chips=[...document.querySelectorAll('#pick1 .chip')].map(c=>({t:c.textContent,r:R(c).toJSON(),fit:c.scrollWidth<=c.clientWidth,on:c.getAttribute('aria-pressed')}));
  const tip=q('.phone'),tc=getComputedStyle(tip).color.match(/\d+/g).map(Number),bk=q('#back'),br=R(bk);
  return {scroll:v.scrollHeight-v.clientHeight,docX:document.documentElement.scrollWidth-innerWidth,iw:innerWidth,ih:innerHeight,lead:q('#howgo').textContent,leadLines:lines(q('#howgo')),chips,
   tipShown:getComputedStyle(tip).display!=='none',tipLines:lines(tip),tipText:tip.textContent,tc,tipSize:parseFloat(getComputedStyle(tip).fontSize),back:{l:br.left,t:br.top,h:br.height,w:br.width,href:bk.getAttribute('href'),inCard:!!bk.closest('.card')},
   text:q('#veil').textContent,veilBlur:getComputedStyle(v).backdropFilter,cardBottom:R(q('.card')).bottom}});
 const want=touch?'Pick one sound, tap Begin, swipe to change the scene.':'Pick one sound, click Begin, scroll to change the scene.';
 ok(w.lead===want&&w.leadLines===1,nm+': change 1: one short line "'+want+'"',[w.lead,w.leadLines]);
 ok(!/Keep this open|controls hide|bring them back/.test(w.text),nm+': change 1/5: the old paragraph and the controls sentence are gone');
 const tops=[...new Set(w.chips.map(c=>Math.round(c.r.top)))],lefts=[...new Set(w.chips.map(c=>Math.round(c.r.left)))];
 ok(w.chips.length===4&&w.chips.map(c=>c.t).join('|')==='Nature + music|Nature only|Water drops|Soft rain'&&w.chips.every(c=>c.fit&&c.r.height>=44&&c.r.left>=0&&c.r.right<=w.iw)&&w.chips.filter(c=>c.on==='true').length===1,nm+': change 2: all four sounds shown, 44px+, nothing cut off, one pressed',w.chips.map(c=>[c.t,Math.round(c.r.width),Math.round(c.r.height),c.fit]));
 ok(touch?tops.length===2&&lefts.length===2:tops.length===1,nm+': change 2: '+(touch?'a 2 x 2 grid on phones':'one row on computers'),{tops,lefts});
 if(touch)ok(w.tipShown&&w.tipLines===1&&w.tipSize<=13&&Math.max(...w.tc)-Math.min(...w.tc)<40&&w.tc[2]>=w.tc[0],nm+': change 3: Do Not Disturb tip small, soft gray, one line',{lines:w.tipLines,size:w.tipSize,color:w.tc,text:w.tipText});
 else ok(!w.tipShown,nm+': change 3: no phone tip on a computer');
 ok(w.back.l<=30&&w.back.t<=30&&w.back.h>=44&&w.back.href==='../'&&!w.back.inCard,nm+': change 5: "Back to STAT-RN" is a small link at the top left, 44px tall',w.back);
 ok(/No ads, no sign-up\./.test(w.text),nm+': change 5: "No ads, no sign-up." kept as a tiny line');
 ok(w.scroll<=0&&w.docX<=0&&w.cardBottom<=w.ih,nm+': fits with no scrolling',{scroll:w.scroll,docX:w.docX});
 ok(w.veilBlur==='none',nm+': change 4: the veil no longer blurs the whole scene',w.veilBlur);
 const sh=()=>p.screenshot({clip:{x:0,y:touch?80:120,width:w.iw,height:touch?90:200}});const s1=await sh();await p.waitForTimeout(2500);const s2=await sh();
 ok(await E(p,'layers[front].has===keyOf(cur)')&&!s1.equals(s2),nm+': change 4: the live scene is drawn and moving behind the welcome screen');
 if(!touch){await p.keyboard.press('Tab');const fr=await p.evaluate(()=>{const a=document.activeElement,c=getComputedStyle(a);return [a.id,c.outlineColor,c.outlineStyle]});
  ok(fr[0]==='back'&&fr[1]==='rgb(255, 216, 77)'&&fr[2]==='solid','focus ring: Tab reaches Back to STAT-RN first, with the #FFD84D ring',fr);
  await p.keyboard.press('Tab');const fb=await p.evaluate(()=>{const a=document.activeElement,c=getComputedStyle(a);return [a.id,c.outlineColor]});ok(fb[0]==='tfs'&&fb[1]==='rgb(255, 216, 77)','focus ring on the sound button, next in order',fb);
  await p.keyboard.press('Tab');const fc=await p.evaluate(()=>{const a=document.activeElement,c=getComputedStyle(a);return [a.textContent,c.outlineColor]});ok(fc[0]==='Nature + music'&&fc[1]==='rgb(255, 216, 77)','focus ring on the sound choices',fc)}
 /* eyebrow, tint, spacing, and the chosen sound: check mark, .3 fill, 2 px light border, semibold, and no button changes size when the choice moves */
 const look=()=>p.evaluate(()=>{const g=s=>getComputedStyle(document.querySelector(s)),R=s=>document.querySelector(s).getBoundingClientRect();return {brand:document.querySelector('.card .brand').textContent,bg:g('.card').backgroundImage,above:R('#begin').top-Math.max(...[...document.querySelectorAll('#pick1,.phone')].map(e=>e.getBoundingClientRect().bottom)),
  chips:[...document.querySelectorAll('#pick1 .chip')].map(c=>{const s=getComputedStyle(c),r=c.getBoundingClientRect();return {t:c.textContent,box:[r.left,r.top,r.width,r.height].map(x=>+x.toFixed(2)).join(),fw:s.fontWeight,bg:s.backgroundColor,bc:s.borderTopColor,sh:s.boxShadow,ck:getComputedStyle(c.querySelector('svg')).display!=='none'}})}});
 const l1=await look();ok(/^zen room$/i.test(l1.brand)&&/0\.7\).*0\.8\)/.test(l1.bg),nm+': eyebrow is "ZEN ROOM" only; navy tint .70 to .80 from top to bottom',[l1.brand,l1.bg]);
 const sel=(l,t)=>l.chips.filter(c=>c.t===t).every(c=>c.ck&&c.fw==='600'&&/0\.3\)/.test(c.bg)&&c.bc==='rgb(234, 240, 247)'&&/inset/.test(c.sh))&&l.chips.filter(c=>c.t!==t).every(c=>!c.ck&&c.fw==='400'&&c.sh==='none');
 ok(sel(l1,'Nature + music')&&l1.above>=14,nm+': the chosen sound has a check mark, brighter fill, 2 px border and semibold letters; room above Begin',{above:l1.above});
 await p.locator('#pick1 [data-snd="drops"]').click();await p.waitForTimeout(700);const l2=await look();ok(sel(l2,'Water drops')&&l1.chips.every((c,i)=>c.box===l2.chips[i].box),nm+': the choice moves without moving or resizing any button',l2.chips.map(c=>c.box));
 await p.locator('#pick1 [data-snd="scene"]').click();await p.waitForTimeout(500);
 ok(ctx.errs.length===0,nm+': no console errors',ctx.errs);await ctx.close()}
{const ctx=await mk(b,phone,{store:{'statrn-zen-sound':'ocean'}});const p=await open(ctx);
 const c=await p.evaluate(()=>[...document.querySelectorAll('#pick1 .chip')].map(b=>[b.textContent,b.getAttribute('aria-pressed'),Math.round(b.getBoundingClientRect().width)]));
 ok(c.length===5&&c[4][0]==='Ocean'&&c[4][1]==='true'&&c[4][2]>c[0][2]*1.8,'change 2: a saved sound outside the four (Ocean) is shown pressed, across the grid',c);
 ok(await p.evaluate(()=>{const v=document.getElementById('veil');return v.scrollHeight<=v.clientHeight}),'... and the welcome screen still fits');
 await ctx.close()}
for(const [vp,sv] of [[{width:667,height:375},'scene'],[{width:844,height:390},'scene'],[{width:667,height:375},'bowls'],[{width:844,height:340},'bowls'],[{width:780,height:280},'scene'],[{width:780,height:280},'bowls'],[{width:568,height:320},'scene'],[{width:568,height:320},'bowls'],[{width:658,height:320},'scene'],[{width:658,height:320},'bowls'],[{width:667,height:325},'scene'],[{width:667,height:325},'bowls']]){const ctx=await mk(b,{...phone,viewport:vp},{store:{'statrn-zen-sound':sv}});const p=await open(ctx);
 const r=await p.evaluate(()=>{const v=document.getElementById('veil'),c=[...document.querySelectorAll('#pick1 .chip')].map(b=>b.getBoundingClientRect());const cr=document.querySelector('.card').getBoundingClientRect();return {scroll:v.scrollHeight-v.clientHeight,inX:cr.left>=0&&cr.right<=innerWidth&&c.every(x=>x.left>=cr.left&&x.right<=cr.right),rows:new Set(c.map(x=>Math.round(x.top))).size,h:Math.min(...c.map(x=>x.height))}});
 ok(r.scroll<=0&&r.inX&&r.h>=44&&r.rows===1,'phone on its side '+vp.width+'x'+vp.height+' ('+sv+'): welcome screen fits with no scrolling, sounds 44px+',r);await ctx.close()}
for(const [w,h] of [[320,460],[375,460],[360,380],[430,480]])for(const sv of ['scene','bowls']){const ctx=await mk(b,{...phone,viewport:{width:w,height:h}},{store:{'statrn-zen-sound':sv}});const p=await open(ctx);
 const r=await p.evaluate(()=>{const v=document.getElementById('veil'),cr=document.querySelector('.card').getBoundingClientRect(),c=[...document.querySelectorAll('#pick1 .chip')],q=c.map(x=>x.getBoundingClientRect());return {side:v.scrollWidth-v.clientWidth,inX:cr.left>=0&&cr.right<=innerWidth&&q.every(x=>x.left>=cr.left&&x.right<=cr.right),cut:c.filter(x=>x.scrollWidth>x.clientWidth).length,rows:new Set(q.map(x=>Math.round(x.top))).size}});
 ok(r.side<=0&&r.inX&&!r.cut&&r.rows>=2,'small upright screen '+w+'x'+h+' ('+sv+'): sounds in tidy rows, nothing past the card',r);await ctx.close()}
{const ctx=await mk(b,{viewport:{width:375,height:667}},{});const p=await open(ctx);
 const l=await p.evaluate(()=>{const e=document.getElementById('howgo');return Math.round(e.getBoundingClientRect().height/parseFloat(getComputedStyle(e).lineHeight))});
 ok(l===1,'computer in a narrow window (375): the "click ... scroll" line stays on one line',l);await ctx.close()}
{const ctx=await mk(b,{...phone,reducedMotion:'reduce'},{});const p=await open(ctx);
 ok(await E(p,'speed===.25&&layers[front].has===keyOf(cur)')&&await p.evaluate(()=>getComputedStyle(document.getElementById('begin')).animationName==='none'),'reduced motion: scene behind the welcome screen runs at quarter speed, Begin does not pulse');
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('\n9. Breathing guide and the breathing break every 25 minutes (fake clock: page.clock)');
{const MIN=60000,ring=[87,140];
 const bs=p=>p.evaluate(()=>{const b=document.getElementById('brth'),g=s=>getComputedStyle(document.getElementById(s));return {shown:!b.hidden,on:b.classList.contains('on'),note:b.classList.contains('note'),run:b.classList.contains('run'),
  word:document.getElementById('bword').textContent,count:document.getElementById('bcount').textContent,r:+document.querySelector('#brth .ln').getAttribute('r'),act:document.activeElement&&document.activeElement.id,
  noteVis:g('bnote').visibility,noteText:document.getElementById('bnote').textContent,panVis:g('bpan').visibility,barOpen:document.getElementById('bar').classList.contains('show')}});
 const vis=(p,h)=>p.evaluate(h=>{Object.defineProperty(document,'hidden',{value:h,configurable:true});Object.defineProperty(document,'visibilityState',{value:h?'hidden':'visible',configurable:true});document.dispatchEvent(new Event('visibilitychange'))},h);
 const watch=p=>p.evaluate(()=>{window.__pops=0;window.__said=[];const b=document.getElementById('brth'),l=document.getElementById('live');
  new MutationObserver(()=>{if(!b.hidden&&!b.__w){b.__w=1;__pops++}if(b.hidden)b.__w=0}).observe(b,{attributes:true,attributeFilter:['hidden']});
  /* announcements: the page's live region and the guide's own region inside the dialog */
  [l,document.getElementById('blive')].forEach(r=>new MutationObserver(()=>{if(r.textContent)__said.push(r.textContent)}).observe(r,{childList:true,characterData:true,subtree:true}))});
 const gain=p=>E(p,'[master.gain.value,vol()]');
 /* long fake-clock runs go in steps of a minute (one very long runFor stalls) */
 const run=async(p,ms)=>{while(ms>0){const d=Math.min(ms,MIN);await p.clock.runFor(d);ms-=d}};
 /* 9a. phone: the 25-minute break, never on the welcome screen, paused while the tab is hidden, a few seconds' wait on return */
 {const ctx=await mk(b,phone,{});await ctx.clock.install({time:new Date(2026,11,25,14,0)});const p=await open(ctx);await watch(p);
  ok(await p.evaluate(()=>{const b=document.getElementById('brth');return b.hidden&&b.getAttribute('role')==='dialog'&&b.getAttribute('aria-label')==='Breathing guide'}),'B: the guide is hidden at first and has a screen-reader label ("Breathing guide", a dialog)');
  await run(p,26*MIN);
  ok((await bs(p)).shown===false&&await E(p,'studied===0&&!due'),'B: never during the welcome screen (26 minutes on the welcome screen: no pop-up, nothing counted)');
  await p.tap('#begin');await p.waitForTimeout(4500);
  await run(p,20*MIN);let st=await E(p,'studied');
  ok((await bs(p)).shown===false&&Math.abs(st-20*MIN)<8000,'B: counts only after Begin (20 minutes counted, no pop-up yet)',Math.round(st/1000)+' s');
  await run(p,25*MIN-2000-await E(p,'studied'));st=await E(p,'studied');
  await vis(p,true);await run(p,10*MIN);const st2=await E(p,'studied');
  ok((await bs(p)).shown===false&&st2===st,'B: tab hidden for 10 minutes: counting paused, no pop-up',[Math.round(st/1000),Math.round(st2/1000)]);
  await vis(p,false);await p.clock.runFor(3500);const due=await E(p,'due');
  ok(due==='count'&&(await bs(p)).shown===false,'B: back on the tab at 25:00: no pop-up the moment the student returns',{due,studied:Math.round(await E(p,'studied')/1000)});
  const g0=await gain(p);await p.clock.runFor(2500);let s=await bs(p);
  ok(s.shown&&s.on&&s.note&&s.noteVis==='visible'&&s.panVis==='hidden'&&s.noteText==='Time for a 1-minute breath','B: a few seconds later: the gentle notice "Time for a 1-minute breath"',s);
  ok(await p.evaluate(()=>__said.includes('Time for a 1-minute breath.')),'B: the notice is announced politely');
  await p.waitForTimeout(3500);const g1=await gain(p);
  ok(Math.abs(g0[0]-g0[1])<g0[1]*.03&&Math.abs(g1[0]-g1[1]*.7)<g1[1]*.04&&g1[0]>0,'B: the sound keeps playing, about 30% lower during the break',{before:+g0[0].toFixed(4),during:+g1[0].toFixed(4),full:+g1[1].toFixed(4)});
  await p.clock.runFor(1000);s=await bs(p);
  ok(!s.note&&s.run&&s.panVis==='visible','B: after 3 s the notice gives way to the 1-minute guide',s);
  ok(s.act==='bdone','B: when the guide starts, Done has the focus (inside the dialog)',s.act);
  /* the guide: phases, count, ring */
  await p.clock.pauseAt(await p.evaluate(()=>Date.now())+50);
  const t0=await E(p,'B&&B.t0');
  const ph=[];for(const at of [4.5,6.5,8.5,10.5,12.5,14.5,16.5]){const n=await p.evaluate(()=>performance.now());await p.clock.runFor(Math.max(1,Math.round(t0+at*1000-n)));const q=await bs(p);ph.push([at,q.word,q.count,Math.round(q.r)])}
  ok(JSON.stringify(ph.map(x=>x.slice(0,3)))===JSON.stringify([[4.5,'Hold','1'],[6.5,'Hold','3'],[8.5,'Breathe out','1'],[10.5,'Breathe out','3'],[12.5,'Hold','1'],[14.5,'Hold','3'],[16.5,'Breathe in','1']])&&ph[0][3]===140&&ph[1][3]===140&&ph[2][3]<140&&ph[3][3]<ph[2][3]&&ph[4][3]===87&&ph[5][3]===87,'A: 4 in, 4 hold (ring large), 4 out (shrinks), 4 hold (small), then the next round',ph);
  const said=await p.evaluate(()=>__said.slice());const phs=said.filter(x=>/Breathe in|Hold|Breathe out/.test(x));
  ok(phs.length===5&&/Box breathing, 4 rounds\. Breathe in/.test(phs[0])&&phs[1]==='Hold'&&phs[2]==='Breathe out'&&phs[3]==='Hold'&&phs[4]==='Breathe in','A: each phase is announced once when it changes (not every second)',phs);
  const at=async x=>{const n=await p.evaluate(()=>performance.now());await p.clock.runFor(Math.max(1,Math.round(t0+x*1000-n)));return bs(p)};const a=await at(17.3),a2=await at(18.6);
  ok(a.word==='Breathe in'&&a2.word==='Breathe in'&&a.count==='2'&&a2.count==='3'&&a.r>ring[0]&&a2.r>a.r&&a2.r<ring[1],'A: mid "Breathe in" (round 2): the count goes 2, 3 and the ring grows (r '+a.r+' then '+a2.r+')',[a.word,a.count,a2.word,a2.count]);
  await p.clock.resume();
  const n1=await p.evaluate(()=>performance.now());await p.clock.runFor(Math.round(t0+63000-n1));s=await bs(p);ok(s.shown&&s.run,'A: still breathing at 63 s',s.word);
  await p.clock.runFor(3000);s=await bs(p);
  ok(!s.shown&&!s.on&&await E(p,'!B&&studied<5000'),'A/B: after 4 rounds (64 s) it fades out, the scene is back and the 25-minute count starts again',{studied:await E(p,'studied')});
  await p.waitForTimeout(5000);const g2=await gain(p);
  ok(Math.abs(g2[0]-g2[1])<g2[1]*.06,'B: the sound comes back smoothly to the chosen volume',{after:+g2[0].toFixed(4),full:+g2[1].toFixed(4)});
  await run(p,20*MIN);ok((await bs(p)).shown===false&&await p.evaluate(()=>__pops)===1,'B: no second pop-up in the next 20 minutes');
  await run(p,5*MIN+5000);ok(await p.evaluate(()=>__pops)===2,'B: the next breathing break comes 25 minutes after the last one');
  await p.clock.runFor(5000);await p.locator('#bdone').tap();await p.clock.runFor(2000);
  ok((await bs(p)).shown===false,'A: Done ends it early (phone tap)');
  ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

 /* 9b. computer: the Breathe button, early end (Escape, Done, a tap anywhere), keys and focus */
 {const ctx=await mk(b,{viewport:{width:1280,height:800}},{});const p=await open(ctx);await watch(p);
  await p.click('#begin');await p.waitForTimeout(4200);
  const ch=await p.evaluate(()=>['breathe'].map(id=>{const e=document.getElementById(id),r=e.getBoundingClientRect();return [e.textContent,e.closest('.ctl')?1:0,Math.round(r.height),r.bottom<=innerHeight&&r.right<=innerWidth&&r.left>=0]}));
  ok(ch[0][0]==='Breathe'&&ch.every(c=>c[1]&&c[2]>=44&&c[3])&&!await p.evaluate(()=>[...document.querySelectorAll('button,input,a,label')].some(e=>/breathing break/i.test(e.textContent+(e.getAttribute('aria-label')||'')))),'A/B: the drawer has the "Breathe" button, 44px+, and no switch for the breathing break anywhere',ch);
  const cur0=await E(p,'cur'),gA=await gain(p);
  await p.click('#breathe');await p.waitForTimeout(1200);let s=await bs(p);
  ok(s.shown&&s.on&&s.run&&!s.note&&!s.barOpen&&s.act==='bdone','A: Breathe starts the guide at once (no notice), the drawer goes down, focus is on Done',s);
  const fr=await p.evaluate(()=>{const c=getComputedStyle(document.activeElement);return [c.outlineColor,c.outlineStyle,Math.round(document.activeElement.getBoundingClientRect().height)]});
  await p.keyboard.press('Tab');const t1=await p.evaluate(()=>document.activeElement.id);
  ok(t1==='bdone'&&fr[2]>=44,'A: Tab stays on the 44px Done button',[t1,fr]);
  await p.keyboard.press('ArrowDown');await p.waitForTimeout(400);s=await bs(p);
  ok(s.shown&&!s.barOpen&&await E(p,'cur')===cur0,'A: other keys neither change the scene nor open the drawer while it shows');
  await p.waitForTimeout(1500);const gD=await gain(p);ok(gD[0]<gA[0]*.85,'A: the sound dips a little during the guide too',[+gA[0].toFixed(4),+gD[0].toFixed(4)]);
  await p.keyboard.press('Escape');await p.waitForTimeout(300);s=await bs(p);
  ok(!s.on&&!s.barOpen&&await E(p,'!B')&&s.act==='up','A: Escape closes it (focus back on the "Show controls" arrow, drawer stays down)',s);
  await p.waitForTimeout(1500);ok((await bs(p)).shown===false,'A: ... and it fades away');
  await p.waitForTimeout(3500);const gE=await gain(p);ok(Math.abs(gE[0]-gE[1])<gE[1]*.06,'A: the sound is back to the chosen volume after Escape',[+gE[0].toFixed(4),+gE[1].toFixed(4)]);
  await p.click('#up');await p.waitForTimeout(900);await p.click('#breathe');await p.waitForTimeout(1500);await p.click('#bdone');await p.waitForTimeout(300);
  ok(await E(p,'!B')&&!(await bs(p)).on,'A: the Done button ends it early');
  await p.waitForTimeout(1500);await p.click('#up');await p.waitForTimeout(900);await p.click('#breathe');await p.waitForTimeout(1500);await p.mouse.click(120,120);await p.waitForTimeout(300);
  ok(await E(p,'!B')&&!(await bs(p)).on&&await E(p,'cur')===cur0,'A: a tap anywhere on it ends it early (and does not change the scene)');
  ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

 /* 9c. study timer on: the breath comes at the timer's break, never a second pop-up */
 {const ctx=await mk(b,{viewport:{width:1280,height:800}},{});await ctx.clock.install({time:new Date(2026,11,25,20,0)});const p=await open(ctx);await watch(p);
  await p.click('#begin');await p.waitForTimeout(4200);await p.click('#timer');await p.mouse.move(640,200);
  ok(await p.textContent('#timer')==='Timer: 25 min','timer set to 25 minutes');
  await run(p,24*MIN+50000);
  ok(await p.evaluate(()=>__pops)===0&&await E(p,'studied===0'),'B: with the timer on, no separate 25-minute count runs');
  await p.clock.runFor(15000);let s=await bs(p);
  ok(s.shown&&s.on&&await E(p,'onBreak')&&await p.evaluate(()=>__pops)===1,'B: the breathing break comes at the timer\'s break',{shown:s.shown,onBreak:await E(p,'onBreak')});
  await p.clock.runFor(70000);ok((await bs(p)).shown===false,'B: ... and ends after about a minute');
  await run(p,4*MIN);ok(await p.evaluate(()=>__pops)===1,'B: only one pop-up during the timer\'s 5-minute break');
  await run(p,25*MIN);ok(await p.evaluate(()=>__pops)===2,'B: the next one comes at the next timer break (no double pop-ups)',await p.evaluate(()=>__pops));
  ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

 /* 9d. a text box keeps its focus; the break waits until the drawer has closed */
 {const ctx=await mk(b,{viewport:{width:1280,height:800}},{});await ctx.clock.install({time:new Date(2026,11,25,9,0)});const p=await open(ctx);await watch(p);
  await p.click('#begin');await p.waitForTimeout(4200);await p.click('#plbtn');await p.waitForTimeout(600);await p.click('#spurl');
  await run(p,25*MIN+20000);
  ok(await p.evaluate(()=>__pops)===0&&await E(p,'due==="count"')&&await p.evaluate(()=>document.activeElement.id==='spurl'&&document.getElementById('bar').classList.contains('show')),'B: due while typing in the Spotify box with the drawer open: it waits, focus stays in the box');
  await p.keyboard.press('Escape');await p.keyboard.press('Escape');await p.mouse.move(640,200);await p.clock.runFor(1000);
  ok(await p.evaluate(()=>!document.getElementById('bar').classList.contains('show'))&&await p.evaluate(()=>__pops)===0,'B: the drawer closes (Escape), the break still waits a moment');
  await p.clock.runFor(3000);ok(await p.evaluate(()=>__pops)===1,'B: ... then the breathing break comes');
  ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

 /* 9e. always on: an "off" saved by the old switch no longer counts, and a list left open does not hold the breath back for good */
 {const ctx=await mk(b,phone,{store:{'statrn-zen-breathe':'off'}});await ctx.clock.install({time:new Date(2026,11,25,22,0)});const p=await open(ctx);await watch(p);
  ok(!await p.evaluate(()=>document.getElementById('brk'))&&await p.evaluate(()=>localStorage.getItem('statrn-zen-breathe'))===null,'B: no on/off control, and an old saved "off" is cleared');
  await p.tap('#begin');await p.waitForTimeout(4500);await run(p,25*MIN-15000-await E(p,'studied'));ok(await p.evaluate(()=>__pops)===0,'B: nothing before 25 minutes');
  await run(p,25000);ok(await p.evaluate(()=>__pops)===1,'B: the break comes at 25 minutes with the old "off" saved');
  await p.clock.runFor(5000);await p.locator('#bdone').tap();await p.clock.runFor(2500);
  await p.tap('#up');await p.waitForTimeout(900);await p.tap('#plbtn');await p.waitForTimeout(500);await run(p,25*MIN+20000);
  ok(await p.evaluate(()=>__pops)===1&&await E(p,'due==="count"'),'B: the music list is open at 25 minutes: it waits');
  await run(p,2*MIN);ok(await p.evaluate(()=>__pops)===2,'B: ... but not for good: after 2 untouched minutes the breath comes');
  ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

 /* 9f. reduced motion: the ring stays still, only the words and count change, with a slow fade */
 {const ctx=await mk(b,{...phone,reducedMotion:'reduce'},{});const p=await open(ctx);
  await p.tap('#begin');await p.waitForTimeout(4200);await p.tap('#breathe');await p.waitForTimeout(1200);const a=await bs(p);await p.waitForTimeout(1500);const a2=await bs(p);
  const tr=await p.evaluate(()=>getComputedStyle(document.getElementById('bword')).transition);
  ok(a.word==='Breathe in'&&a.r===a2.r&&a.r===140&&a2.count!==a.count,'reduced motion: no growing ring (r stays '+a.r+'), the count still changes',[a.count,a2.count]);
  ok(/opacity 0\.8s/.test(tr),'reduced motion: the words change with a slow opacity fade',tr);
  await p.waitForTimeout(1700);const op=await p.evaluate(()=>[document.getElementById('bword').textContent,+getComputedStyle(document.getElementById('bword')).opacity]);await p.waitForTimeout(1200);const w2=await bs(p);
  ok(op[1]<1&&w2.word==='Hold','reduced motion: "Breathe in" fades out, then "Hold" fades in',[op,w2.word]);
  await p.locator('#bdone').tap();await p.waitForTimeout(300);ok(await E(p,'!B'),'reduced motion: Done ends it');
  ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}
}
}

console.log('\n10. Real recordings');
{const dt={viewport:{width:1280,height:800}},NOON=new Date(2026,11,25,13,0).getTime(),SND=path.join(__dirname,'../../../statrn-site/zen/snd');
 const real=async(opt={},hour)=>{const ctx=await mk(b,dt,opt);ctx.snd=[];await ctx.addInitScript(([t])=>{const D=Date,off=t-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+off)}static now(){return D.now()+off}}},[hour===undefined?NOON:new Date(2026,11,25,hour,0).getTime()]);
  await ctx.route('**/zen/snd/*',async r=>{const n=r.request().url().split('/').pop().replace('.m4a','');ctx.snd.push(n);if(opt.block)return r.fulfill({status:opt.block,body:'x'});if(opt.slow)await wait(opt.slow);return r.continue().catch(()=>{})});return ctx};
 const tape='parts.map(function(p){return p.tape?{n:p.tape.name,g:p.tape.g.gain.value,code:p.out.gain.value,seq:p.seq.length}:null})';
 const store=(s,v,x)=>({'statrn-zen-sound':s,'statrn-zen-view':v||'sunset shore','statrn-zen-visit':String(x||1)});
 const names=JSON.parse(fs.readFileSync(SND+'/loops.json','utf8'));
 ok(!names['rain-birds']&&['river','chimes','pad','birds-a','birds-b','birds-c','birds-d','fire','ocean','bowl','lake','rain','crickets','wind'].every(n=>names[n]&&fs.existsSync(`${SND}/${n}.m4a`)),'all 14 recordings and their loop points are there');
 /* a steady sound never sinks to near silence: the softest 0.4 s stays within 25 dB of the loud parts (the first ocean file fell 37 dB, in gaps of up to 4 s) */
 {const ctx=await real({});const p=await open(ctx);const low={};
  for(const n of ['ocean','river','wind','rain','fire','crickets','bowl','pad'])low[n]=await p.evaluate(async([n,L])=>{const c=new OfflineAudioContext(1,44100,44100),b=await c.decodeAudioData(await(await fetch('/zen/snd/'+n+'.m4a')).arrayBuffer());
   const o=new OfflineAudioContext(1,Math.floor((L.end-L.start)*44100),44100),s=o.createBufferSource(),f=o.createBiquadFilter();f.type='highpass';f.frequency.value=150;s.buffer=b;s.connect(f);f.connect(o.destination);s.start(0,L.start);
   const d=(await o.startRendering()).getChannelData(0),w=17640,e=[];for(let i=0;i+w<=d.length;i+=w/4){let q=0;for(let k=i;k<i+w;k++)q+=d[k]*d[k];e.push(10*Math.log10(q/w+1e-12))}
   e.sort((x,y)=>x-y);return Math.round((e[Math.floor(e.length*.95)]-e[0])*10)/10},[n,names[n]]);
  ok(low.ocean<16&&Object.values(low).every(v=>v<25),'no near-silent gaps in the steady recordings (softest moment under the loud parts, dB)',low);await ctx.close()}
 /* lazy: nothing before a tap, only the front sound before Begin, the rest after */
 {const ctx=await real({store:store('scenenat','moonrise meadow')});const p=await open(ctx);await p.waitForTimeout(600);
  ok(ctx.snd.length===0,'no recording is fetched when the page opens',ctx.snd);
  await p.mouse.click(640,30);await p.waitForTimeout(1500);ok(ctx.snd.join()==='crickets','before Begin only the chosen sound is fetched',ctx.snd);
  await p.click('#begin');await p.waitForTimeout(1500);ok(ctx.snd.join()==='crickets,wind','after Begin the second scene sound follows, and nothing else',ctx.snd);
  await p.waitForTimeout(6000);const t=await E(p,tape);ok(t.length===2&&t[0].n==='crickets'&&t[1].n==='wind'&&t.every(x=>x.g>.02&&x.code<.02&&x.seq===0),'the recordings took over from the code sounds',t);
  /* the breathing break lowers the recording with everything else */
  const v0=await E(p,'master.gain.value');await E(p,'dip(true)');await p.waitForTimeout(4500);const v1=await E(p,'master.gain.value');await E(p,'dip(false)');await p.waitForTimeout(6500);const v2=await E(p,'master.gain.value');
  ok(Math.abs(v1/v0-.7)<.02&&Math.abs(v2/v0-1)<.03,'the breathing break dips the recording to 70% and back',[v0,v1,v2].map(x=>+x.toFixed(4)));
  await E(p,'window.__an=ac.createAnalyser(),master.connect(__an),__an.fftSize=32768,1');
  const peak=()=>p.evaluate(()=>{const a=new Float32Array(32768);__an.getFloatTimeDomainData(a);return a.reduce((m,x)=>Math.max(m,Math.abs(x)),0)});
  await p.waitForTimeout(900);const on=await peak();await p.evaluate(()=>{const v=document.getElementById('vol');v.value=0;v.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(3200);const off=await peak();
  ok(on>.002&&off<1e-4,'volume 0 is silent, recordings included',[on,off]);ok(!ctx.errs.length,'no console errors',ctx.errs);await ctx.close()}
 /* the right file for each sound, loop points, and no more than 3 in memory */
 {const ctx=await real({store:store('none',0,3)});const p=await open(ctx);await p.click('#begin');await p.waitForTimeout(700);ok(!ctx.snd.length,'Silence fetches nothing');
  let most=0;for(const [k,want] of [['ocean','ocean'],['stream','river'],['wind','wind'],['chimes','chimes'],['rain','rain'],['fire','fire'],['bowls','bowl'],['pad','pad'],['birds','birds-a']]){
   const n=ctx.snd.length;await E(p,`setSound('${k}')`);let t=null;for(let i=0;i<60&&!t;i++){await wait(200);most=Math.max(most,await E(p,'tapes.length'));t=await E(p,`(function(){if(!layer||layer.key!=='${k}')return null;var x=parts.filter(function(p){return p.tape&&!p.over})[0];return x&&{n:x.tape.name,loop:x.tape.s.loop,a:x.tape.s.loopStart,b:x.tape.s.loopEnd,d:x.tape.s.buffer.duration}})()`)}
   ok(t&&t.n===want&&ctx.snd.slice(n).join()===want&&t.loop&&Math.abs(t.a-names[want].start)<.001&&t.b<=t.d+.001&&t.b-t.a>names[want].dur*.9-.05,`"${k}" plays ${want}, looped at its loop points`,t||ctx.snd.slice(n))}
  ok(most<=3,'never more than 3 recordings in memory',most);
  const n=ctx.snd.length;for(const k of ['drops','piano','focus']){await E(p,`setSound('${k}')`);await wait(600)}ok(ctx.snd.length===n,'water drops, slow piano and focus noise fetch nothing');
  await E(p,'playTrack(0)');await wait(800);ok(ctx.snd.length===n&&await E(p,'layer.key')==='track0','the music tracks stay in code');
  /* birds turn over slowly */
  await E(p,'BIRD_TURN=3');await E(p,"setSound('birds')");await wait(9000);const two=await E(p,'parts.filter(function(p){return p.tape&&!p.over})[0].tape.name');ok(two!=='birds-a','birds move on to the next recording',two);
  await wait(9500);ok(await E(p,'tapes.length')<=3,'... still 3 at most');ok(!ctx.errs.length,'no console errors',ctx.errs);await ctx.close()}
 for(const [v,h,want] of [[2,13,'rain'],[2,7,'rain'],[3,7,'rain']]){const ctx=await real({store:store('rain',0,v)},h);const p=await open(ctx);await p.click('#begin');await p.waitForTimeout(900);ok(ctx.snd.join()===want,`rain at ${h}:00, visit ${v+1}: ${want}`,ctx.snd);await ctx.close()}
 {const seen=[];for(const v of [1,2,3,4]){const ctx=await real({store:store('birds',0,v)});const p=await open(ctx);await p.click('#begin');await p.waitForTimeout(700);seen.push(ctx.snd[0]);await ctx.close()}ok(new Set(seen).size===4,'dawn birds change from visit to visit',seen)}
 /* blocked file: the code sound stays */
 {const ctx=await real({store:store('ocean'),block:404});const p=await open(ctx);await p.click('#begin');await p.waitForTimeout(3500);const s=await E(p,'({tape:!!parts[0].tape,code:parts[0].out.gain.value,seq:parts[0].seq.length,f:parts[0].fader.gain.value,t:tapes.length})');
  ok(ctx.snd.length===1&&!s.tape&&s.code===1&&s.seq>0&&s.f>.3&&s.t===0,'blocked file: the code sound keeps playing',s);ok(ctx.errs.every(e=>/404/.test(e)),'no script errors',ctx.errs);await ctx.close()}
 {const ctx=await real({store:store('ocean'),block:200});const p=await open(ctx);await p.click('#begin');await p.waitForTimeout(3000);ok(await E(p,'!parts[0].tape&&parts[0].seq.length>0&&parts[0].out.gain.value===1&&!tapes.length'),'file that cannot be decoded: the code sound keeps playing');ok(!ctx.errs.length,'no errors',ctx.errs);await ctx.close()}
 /* fast switching with slow files: a late one never starts a sound the student left */
 {const ctx=await real({store:store('none'),slow:1500});const p=await open(ctx);await p.click('#begin');await p.waitForTimeout(500);
  for(const k of ['ocean','rain','fire','stream','bowls','wind']){await E(p,`setSound('${k}')`);await wait(400)}
  const got=new Set();for(let i=0;i<40;i++){(await E(p,'parts.concat(tapes.reduce(function(a,t){return a.concat(t.users)},[])).filter(function(p){return p.tape}).map(function(p){return p.tape.name})')).forEach(x=>got.add(x));await wait(150)}
  ok([...got].join()==='wind','six quick picks: only the last one plays its recording',[...got]);
  await E(p,"setSound('ocean')");await wait(400);await E(p,"setSound('none')");await wait(2500);ok(await E(p,'!parts.length&&!layer'),'Silence while a file loads: nothing starts later');
  ok(!ctx.errs.filter(e=>!/ERR_ABORTED/.test(e)).length,'no errors',ctx.errs);await ctx.close()}
 /* thirteen quick scene changes, then it settles on the last scene with at most two recordings */
 {const ctx=await real({store:store('scene')});const p=await open(ctx);await p.click('#begin');await p.waitForTimeout(3500);let most=0;for(let i=0;i<13;i++){await p.keyboard.press('ArrowRight');await wait(700);most=Math.max(most,await E(p,'tapes.length'))}
  for(let i=0;i<25;i++){await wait(500);most=Math.max(most,await E(p,'tapes.length'))}const s=await E(p,'({parts:parts.length,play:parts.filter(function(p){return p.tape}).length,line:line.length,users:tapes.reduce(function(a,t){return a+t.users.length},0)})');
  ok(most<=3&&s.play>=1&&s.play<=3&&s.users===s.play&&!s.line,'13 quick scene changes: at most 3 recordings in memory, no leftovers',{most,...s});ok(!ctx.errs.length,'no errors',ctx.errs);await ctx.close()}
}

console.log('\n11. Smooth sound: equal-power cross-fades, shared sounds, Begin, quick picks, reduced data');
{const dt={viewport:{width:1280,height:800}},store=(s,v)=>({'statrn-zen-sound':s,'statrn-zen-view':v||'sunset shore','statrn-zen-visit':'1'});
 /* every sound's fader and what the picture is doing, 40 times a second */
 const watch=p=>p.evaluate(()=>{window.__w=[];const t0=performance.now();window.__wi=setInterval(()=>{const P=__e('parts');__w.push({t:performance.now()-t0,p:P.map(x=>[x.id,x.fader.gain.value/x.lv,x.fader.gain.value]),m:__e('mix'),f:__e('fading'),v:__e('layers[1].cv.style.opacity')})},25)});
 const seen=p=>p.evaluate(()=>{clearInterval(__wi);return __w});
 {const ctx=await mk(b,dt,{store:store('scenenat')});const p=await open(ctx);await p.click('#tfs');await p.waitForTimeout(6000);
  /* Begin: the same sounds carry on, and the level never goes down */
  await E(p,'window.__q=parts.slice(),1');await p.evaluate(()=>{window.__g=[];window.__gi=setInterval(()=>__g.push([__e('master.gain.value'),__e('parts[0].fader.gain.value'),__e('gate.gain.value')]),20)});
  await p.click('#begin');await p.waitForTimeout(3500);const g=await p.evaluate(()=>{clearInterval(__gi);return __g});
  ok(g.every((x,i)=>!i||x[0]>=g[i-1][0]-1e-5)&&g.every(x=>Math.abs(x[1]-g[0][1])<1e-3&&x[2]===1)&&await E(p,'parts.length===window.__q.length&&parts.every(function(p,i){return p===window.__q[i]})'),'Begin keeps the same sound going: no restart, no dip, only up to full volume',[g[0],g[g.length-1]]);
  /* a new pick: 2 s, equal power, the two together never softer than 1 dB below nor louder than 1 dB above */
  await E(p,"setSound('rain')");await p.waitForTimeout(3500);await watch(p);await E(p,"setSound('focus')");await p.waitForTimeout(3200);let w=await seen(p);
  const both=w.filter(x=>x.p.length===2),pw=both.map(x=>10*Math.log10(x.p[0][1]**2+x.p[1][1]**2)),span=both[both.length-1].t-both[0].t;
  ok(both.length>40&&pw.every(v=>Math.abs(v)<1)&&span>1900&&span<2500,'picking another sound: a 2 s cross-fade in equal power, no dip and no bump',{ms:Math.round(span),dB:[Math.min(...pw).toFixed(2),Math.max(...pw).toFixed(2)]});
  /* scene change: a sound that is in both scenes keeps playing (its share of the mix may change); one that is only in the first goes, in step with the dissolve */
  const pair=await E(p,'(function(){for(var a=0;a<SCENES.length;a++)for(var c=0;c<SCENES.length;c++){if(a===c)continue;var A=SCENES[a].snd,C=SCENES[c].snd,both=A.filter(function(x){return C.indexOf(x)>=0})[0],gone=A.filter(function(x){return C.indexOf(x)<0})[0];if(both&&gone)return {a:a,c:c,both:both,gone:gone,name:SCENES[c].name}}})()');
  await E(p,"setSound('scenenat')");await p.waitForFunction(()=>__e('layers[1-front].has===keyOf((cur+1)%SCENES.length)&&!fading'),null,{timeout:20000}).catch(()=>{});await E(p,`go(${pair.a})`);await p.waitForTimeout(8000);
  await E(p,`window.__o=parts.filter(function(p){return p.id==='${pair.both}'}),1`);await watch(p);await E(p,`go(${pair.c})`);await p.waitForTimeout(6500);w=await seen(p);
  ok(await E(p,'__o.length===1&&__o.every(function(p){return parts.indexOf(p)>=0&&!p.over&&(!p.tape||p.tape.s.buffer)})&&layer.key')===pair.name&&w.every(x=>x.p.filter(q=>q[0]===pair.both).length===1&&x.p.find(q=>q[0]===pair.both)[2]>.9*Math.min(...[w[0],w[w.length-1]].map(y=>y.p.find(q=>q[0]===pair.both)[2]))),'a sound both scenes share keeps playing: same source, no dip',pair);
  const f0=w.find(x=>x.f).t,f1=[...w].reverse().find(x=>x.f).t,b0=w.find(x=>x.p.some(q=>q[0]===pair.gone&&q[1]<.98)).t,b1=w.find(x=>!x.p.some(q=>q[0]===pair.gone)).t;
  ok(b0-f0>150&&b0-f0<800&&f1-b1>-400&&f1-b1<700,'the sound changes inside the picture\'s dissolve',{dissolve:[f0,f1].map(Math.round),sound:[b0,b1].map(Math.round)});
  /* quick picks: only the last one stays */
  for(const k of ['rain','fire','stream','ocean','drops','wind','rain','focus']){await E(p,"startAudio('"+k+"'),setSound('"+k+"')");await wait(230)}await p.waitForTimeout(3000);
  ok(await E(p,'parts.map(function(p){return p.id}).join()')==='focus','eight quick picks: only the last sound is left');
  await E(p,"setSound('scenenat')");await p.waitForTimeout(2600);for(let i=0;i<9;i++){await E(p,'go(cur+1)');await wait(160)}await p.waitForFunction(()=>__e('layers[front].has===keyOf(cur)&&!fading'),null,{timeout:30000});await p.waitForTimeout(2600);
  ok(await E(p,"layer.key===SCENES[cur].name&&parts.length===SCENES[cur].snd.length"),'nine quick swipes: only the last scene\'s sounds are left',await E(p,'[layer.key,parts.map(function(p){return p.id})]'));
  ok((await p.textContent('#sndbtn'))==='Sound: Nature only'&&/Nature \+ music/.test(await p.textContent('#pick2'))&&!(await p.content()).includes('Scene + music'),'"Nature + music" everywhere in the room');
  ok(!ctx.errs.length,'no console errors',ctx.errs);await ctx.close()}
 /* Sound off, then Begin: it stays off, the drawer says so, and picking a sound turns it on */
 {const ctx=await mk(b,phone,{session:true,store:store('rain')});const p=await open(ctx);await p.tap('#tfs');await p.waitForTimeout(700);await p.tap('#tfs');await p.waitForTimeout(600);await p.tap('#begin');await p.waitForTimeout(4200);
  ok(await E(p,'gate.gain.value===0')&&await p.textContent('#sndbtn')==='Sound: off'&&(await log(p)).filter(s=>s.startsWith('session:')).pop().startsWith('session:auto'),'Sound off, then Begin: stays quiet, the drawer says "Sound: off"');
  await p.tap('#sndbtn');await p.waitForTimeout(500);await p.locator('#pick2 [data-snd="rain"]').tap();await p.waitForTimeout(700);
  ok(await E(p,'gate.gain.value===1')&&await p.textContent('#sndbtn')==='Sound: Soft rain','picking a sound in the drawer turns it on again');ok(!ctx.errs.length,'no console errors',ctx.errs);await ctx.close()}
 /* Silence saved: the button still gives sound */
 {const ctx=await mk(b,phone,{store:store('none')});const p=await open(ctx);await p.tap('#tfs');await p.waitForTimeout(700);ok((await snd(p)).t==='Sound on'&&await E(p,'sound')==='scene','with Silence saved, the button brings "Nature + music"');await ctx.close()}
 /* a browser that allows sound without a tap: the button says so */
 {const b3=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),ctx=await b3.newContext({...dt,serviceWorkers:'block'});await ctx.route(/analytics/,r=>r.fulfill({contentType:'text/javascript',body:''}));const p=await ctx.newPage();await p.goto(URL0+'/zen/');await p.waitForTimeout(800);
  ok(await p.textContent('#tfs')==='Sound on','no tap needed: the sound starts and the button says "Sound on" at once');await b3.close()}
 /* save data: no recording is fetched, the code sound plays */
 {const ctx=await mk(b,dt,{store:store('ocean')});let n=0;await ctx.route('**/zen/snd/*',r=>{n++;r.continue()});await ctx.addInitScript(()=>Object.defineProperty(navigator,'connection',{value:{saveData:true},configurable:true}));const p=await open(ctx);await p.click('#begin');await p.waitForTimeout(3000);
  ok(!n&&await E(p,'parts[0].seq.length>0&&parts[0].out.gain.value===1&&parts[0].fader.gain.value>.3'),'data saver on: nothing fetched, the code sound plays');await ctx.close()}
}

if(PICS){console.log('\npictures -> '+OUT);fs.mkdirSync(OUT,{recursive:true});
 for(const [w,h] of [[390,844],[375,667]]){
  const ctx=await mk(b,{...phone,viewport:{width:w,height:h},deviceScaleFactor:2},{realSpotify:true});const p=await open(ctx);await p.waitForTimeout(1500);
  await p.screenshot({path:`${OUT}/${w}x${h}-1-welcome-hint.png`});
  await beginAndSheet(p,true);await p.waitForTimeout(800);await p.screenshot({path:`${OUT}/${w}x${h}-2-music-sheet.png`});
  await p.fill('#spurl','https://open.spotify.com/album/6P1fz6f2eJdTTXMo1OgwKe?si=Tracking123');await p.tap('#spuse');await p.waitForTimeout(4000);
  await p.evaluate(()=>{const o=document.getElementById('own'),bar=document.getElementById('bar');bar.scrollTop=o.offsetTop-60});await p.waitForTimeout(500);
  await p.screenshot({path:`${OUT}/${w}x${h}-3-your-own-music.png`});await ctx.close()}
 const ctx=await mk(b,{viewport:{width:1280,height:800}},{});const p=await open(ctx);await beginAndSheet(p,false);await p.mouse.move(640,700);await p.waitForTimeout(800);
 await p.screenshot({path:`${OUT}/1280x800-music-sheet.png`});await ctx.close()
 console.log('pictures -> '+OUT2);fs.mkdirSync(OUT2,{recursive:true});
 for(const [nm,dev,touch] of [['390x844',{...phone,deviceScaleFactor:2},true],['1280x800',{viewport:{width:1280,height:800},deviceScaleFactor:2},false]]){
  const tp=(p,s)=>touch?p.tap(s):p.click(s);
  for(const [tone,view] of [['light','golden water'],['dark','moonrise meadow']]){
   const ctx=await mk(b,dev,{store:{'statrn-zen-view':view}});const p=await open(ctx);await tp(p,'#begin');await p.waitForTimeout(4600);
   if(tone==='light'){if(!touch)await p.mouse.move(640,760);await p.waitForTimeout(400);await p.screenshot({path:`${OUT2}/${nm}-1-drawer-breathe.png`})}
   await tp(p,'#breathe');await p.waitForTimeout(2300);await p.screenshot({path:`${OUT2}/${nm}-${tone==='light'?2:3}-breathe-in-${tone}-scene.png`});await ctx.close()}
  const ctx=await mk(b,dev,{store:{'statrn-zen-view':'sunset shore'}});await ctx.clock.install({time:new Date(2026,11,25,15,0)});const p=await open(ctx);await tp(p,'#begin');await p.waitForTimeout(4500);
  for(let i=0;i<24;i++)await p.clock.runFor(60000);for(let i=0;i<90&&await p.evaluate(()=>document.getElementById('brth').hidden);i++)await p.clock.runFor(1000);await p.waitForTimeout(1300);await p.screenshot({path:`${OUT2}/${nm}-4-25-minute-notice.png`});await ctx.close()}
}

await b.close();console.log(fails?`\n${fails} FAILED`:'\nall passed');process.exit(fails?1:0)})();
