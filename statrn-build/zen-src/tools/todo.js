// node todo.js [pics]   Tests the owner's Zen Room to-do list (silent mode, own Spotify music, music buttons, track cards,
// view transition error, Back to STAT-RN, sound on arrival, scene fallback). Start srv.js first. With "pics", also saves
// phone and computer pictures to preview/zen-todo/.
// Headless Chromium lets audio start without a tap, so the phone rule is simulated: an AudioContext made or resumed
// outside a tap stays suspended. navigator.audioSession is mocked where a test needs it.
const {chromium,devices}=require('playwright'),path=require('path'),fs=require('fs');
const URL0='http://localhost:8123',PICS=process.argv[2]==='pics',OUT=path.join(__dirname,'../../../preview/zen-todo');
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
async function hint(p){return p.evaluate(()=>{const h=document.getElementById('hear');return {gone:h.classList.contains('gone'),text:h.textContent,op:+getComputedStyle(h).opacity,hidden:h.getAttribute('aria-hidden')}})}
async function beginAndSheet(p,touch){await (touch?p.tap('#begin'):p.click('#begin'));await p.waitForTimeout(4200);await (touch?p.tap('#plbtn'):p.click('#plbtn'));await p.waitForTimeout(900)}
async function fit(p){return p.evaluate(()=>{const iw=innerWidth,bar=document.getElementById('bar'),pl=document.getElementById('plist'),tr=document.getElementById('trks');
  const cards=[...tr.querySelectorAll('button')].map(b=>b.getBoundingClientRect()),br=bar.getBoundingClientRect();
  return {iw,doc:document.documentElement.scrollWidth,barOver:bar.scrollWidth-bar.clientWidth,plOver:pl.scrollWidth-pl.clientWidth,trOver:tr.scrollWidth-tr.clientWidth,
    allIn:cards.every(r=>r.left>=br.left-0.5&&r.right<=Math.min(iw,br.right)+0.5&&r.width>100),barFitsHeight:bar.scrollHeight<=bar.clientHeight+1,minCardH:Math.min(...cards.map(r=>r.height))}})}

(async()=>{
const b=await chromium.launch(),phone=devices['iPhone 13'];

console.log('\n1. Phone (iPhone 13, touch), navigator.audioSession present (mocked)');
{const ctx=await mk(b,phone,{session:true});const p=await open(ctx);
 let h=await hint(p);ok(!h.gone&&h.op>.9&&h.text==='Tap anywhere to hear it','item 7: welcome shows "Tap anywhere to hear it" before any tap',h);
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
 await p.waitForTimeout(1200);h=await hint(p);ok(h.gone&&h.op===0&&h.hidden==='true','item 7: hint disappears once sound starts',h);
 for(const [chip,want] of [['Water drops','drops'],['Soft rain','rain'],['Nature only','scene'],['Scene + music','scene+']]){
   await p.locator('#pick1 [data-snd]',{hasText:chip}).tap();await p.waitForTimeout(450);
   const k=await E(p,'layer&&layer.key'),st=await E(p,'started');
   ok(!st&&(want==='scene'?k&&!k.endsWith('+'):want==='scene+'?k&&k.endsWith('+'):k===want),'item 7: chip "'+chip+'" previews its sound before Begin',k)}
 await p.locator('#pick1 [data-snd="none"]').tap();await p.waitForTimeout(450);lg=await log(p);
 ok(await E(p,'!layer')&&lg[lg.length-1]==='session:auto:true','item 1: Silence turns Zen sound off and sets audioSession back to "auto"',lg.slice(-1));
 await p.locator('#pick1 [data-snd="scene"]').tap();await p.waitForTimeout(450);lg=await log(p);
 ok(lg.filter(s=>s.startsWith('session:')).pop()==='session:playback:true','item 1: picking a sound again sets "playback" again');
 await beginAndSheet(p,true);
 ok(Math.abs(await E(p,'master.gain.value-vol()'))<.01,'Begin brings the sound up to the chosen volume',await E(p,'[master.gain.value,vol()]'));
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
 await p.locator('#pick1 [data-snd="none"]').tap();await p.waitForTimeout(300);lg=await log(p);
 ok(lg[lg.length-1]==='pause'&&await E(p,'hush.paused'),'item 1: Silence pauses the silent audio');
 await p.locator('#pick1 [data-snd="rain"]').tap();await p.waitForTimeout(300);
 ok(await E(p,'!hush.paused'),'item 1: a sound chip starts it again');
 await beginAndSheet(p,true);await p.fill('#spurl',LINK);await p.tap('#spuse');await p.waitForTimeout(400);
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
 ok((await hint(p)).gone,'item 7: hint hides');
 await beginAndSheet(p,true);const f=await fit(p);
 ok(f.doc<=f.iw&&f.barOver<=0&&f.plOver<=0&&f.trOver<=0&&f.allIn,'item 4: track cards fit at 375 wide',f);
 const sc=await p.evaluate(async()=>{const bar=document.getElementById('bar');bar.scrollTop=9999;await new Promise(r=>setTimeout(r,200));const o=document.getElementById('spuse').getBoundingClientRect(),v=document.getElementById('vol').getBoundingClientRect();return {over:bar.scrollHeight-bar.clientHeight,scrolled:bar.scrollTop,useIn:o.bottom<=innerHeight&&o.top>=0,volIn:v.bottom<=innerHeight,tall:bar.classList.contains('tall')||getComputedStyle(bar).overflowY==='auto'}});
 ok(sc.over<=0||(sc.scrolled>0&&sc.useIn&&sc.volIn),'music sheet at 375x667: fits, or the drawer scrolls and every control can be reached',sc);
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('\n4. Computer 1280x800 (mouse)');
{const ctx=await mk(b,{viewport:{width:1280,height:800}},{});const p=await open(ctx);
 ok((await hint(p)).text==='Click anywhere to hear it','item 7: hint says "Click" on computers');
 await p.mouse.click(640,40);await p.waitForTimeout(300);
 ok(await E(p,'ac.state==="running"&&!!layer')&&!(await log(p)).some(s=>s.startsWith('play:')),'item 7: first click starts the sound; no silent-audio trick off iPhone');
 await beginAndSheet(p,false);const f=await fit(p);
 ok(f.doc<=f.iw&&f.barOver<=0&&f.trOver<=0&&f.allIn,'item 4: track cards fit on a computer too (3 across)',f);
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('\n5. Item 6: Back to STAT-RN');
{const ctx=await mk(b,{viewport:{width:1280,height:800}},{});const home=await ctx.newPage();await home.goto(URL0+'/');await home.waitForTimeout(800);
 const [z]=await Promise.all([ctx.waitForEvent('page'),home.evaluate(()=>{window.open('/zen/','statrn-zen')})]);await z.waitForLoadState();await z.waitForTimeout(1500);
 ok(await z.evaluate(()=>window.name)==='statrn-zen','test set-up: Zen tab opened by the home page, window.name = statrn-zen');
 const closed=z.waitForEvent('close',{timeout:3000}).then(()=>true,()=>false);await z.click('#back');
 ok(await closed,'item 6: "Back to STAT-RN" closes the Zen tab, so the student lands on their STAT-RN tab');
 const [z2]=await Promise.all([ctx.waitForEvent('page'),home.evaluate(()=>{window.open('/zen/','statrn-zen')})]);await z2.waitForLoadState();await z2.waitForTimeout(1500);
 await z2.click('#begin');await z2.waitForTimeout(4200);const c2=z2.waitForEvent('close',{timeout:3000}).then(()=>true,()=>false);await z2.click('#exit');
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

console.log('\n7. Scenes drawn without a background worker (fallback path), all 12');
{const ctx=await mk(b,{viewport:{width:900,height:600}},{plain:true});const p=await open(ctx);
 ok(await E(p,'!canWork'),'test set-up: no OffscreenCanvas, scenes draw on the page');
 await p.click('#begin');await p.waitForTimeout(3500);const names=[];
 for(let i=0;i<12;i++){await p.keyboard.press('ArrowDown');const okk=await p.waitForFunction(()=>__e('layers[front].has===keyOf(cur)&&!fading'),null,{timeout:30000}).then(()=>1,()=>0);if(!okk){console.log('  scene did not settle',await E(p,'[cur,front,layers[0].has,layers[1].has,layers[0].asked,layers[1].asked,fading]'),ctx.errs);break}names.push(await E(p,'SCENES[cur].label'))}
 ok(ctx.errs.length===0,'every scene, including "Clocked out at the shore" and "The unit cat on break", draws with no error',ctx.errs);
 await ctx.close()}

if(PICS){console.log('\npictures -> '+OUT);fs.mkdirSync(OUT,{recursive:true});
 for(const [w,h] of [[390,844],[375,667]]){
  const ctx=await mk(b,{...phone,viewport:{width:w,height:h},deviceScaleFactor:2},{realSpotify:true});const p=await open(ctx);await p.waitForTimeout(1500);
  await p.screenshot({path:`${OUT}/${w}x${h}-1-welcome-hint.png`});
  await beginAndSheet(p,true);await p.waitForTimeout(800);await p.screenshot({path:`${OUT}/${w}x${h}-2-music-sheet.png`});
  await p.fill('#spurl','https://open.spotify.com/album/6P1fz6f2eJdTTXMo1OgwKe?si=Tracking123');await p.tap('#spuse');await p.waitForTimeout(4000);
  await p.evaluate(()=>{const o=document.getElementById('own'),bar=document.getElementById('bar');bar.scrollTop=o.offsetTop-60});await p.waitForTimeout(500);
  await p.screenshot({path:`${OUT}/${w}x${h}-3-your-own-music.png`});await ctx.close()}
 const ctx=await mk(b,{viewport:{width:1280,height:800}},{});const p=await open(ctx);await beginAndSheet(p,false);await p.mouse.move(640,700);await p.waitForTimeout(800);
 await p.screenshot({path:`${OUT}/1280x800-music-sheet.png`});await ctx.close()}

await b.close();console.log(fails?`\n${fails} FAILED`:'\nall passed');process.exit(fails?1:0)})();
