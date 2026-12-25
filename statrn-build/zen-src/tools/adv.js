// node tools/adv.js   Independent hard checks of the to-do round: rapid taps, chips then Begin, Begin with no tap, own Spotify <-> STAT-RN mix,
// odd links, reduced motion, old features (the six scenes, Previous/Next, side-scrolling list, timer, drawer hiding after 10 s), focus rings,
// console errors on a direct visit. Start srv.js first. The phone's tap-before-sound rule and navigator.audioSession are simulated.
const {chromium,devices}=require('playwright');
const U='http://localhost:'+(process.env.PORT||8123);let fails=0;
const ok=(c,m,x)=>{if(!c)fails++;console.log((c?'  pass ':'  FAIL ')+m+(x!==undefined?'  '+JSON.stringify(x):''))};
const LINK='https://open.spotify.com/playlist/37i9dQZF1DX8Uebhn9wzrS';
function gate(opt){
  if(window!==top||location.protocol!=='http:')return;
  window.__log=[];const L=s=>window.__log.push(s),act=()=>!!(navigator.userActivation&&navigator.userActivation.isActive);
  const Real=window.AudioContext;window.__acs=0;
  window.AudioContext=window.webkitAudioContext=class extends Real{constructor(...a){super(...a);window.__acs++;this.__b=!act();L('ac:new:'+act())}
    get state(){return this.__b?'suspended':super.state}
    resume(){L('ac:resume:'+act());if(this.__b&&!act())return new Promise(()=>{});this.__b=false;return super.resume()}};
  if(opt.session){const s={_t:'auto'};Object.defineProperty(s,'type',{get(){return this._t},set(v){this._t=v;L('session:'+v+':'+act())}});Object.defineProperty(navigator,'audioSession',{value:s,configurable:true})}
  else{try{delete Navigator.prototype.audioSession}catch(e){}}
  const pl=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){L('play:'+act());return pl.call(this)};
}
let H=null;
async function mk(b,dev,opt={}){
  if(!H){H=await(await fetch(U+'/zen/')).text();H=H.replace('  function vol() {','  window.__e=function(k){return eval(k)};\n  function vol() {')}
  const ctx=await b.newContext({...dev,serviceWorkers:'block',reducedMotion:opt.rm?'reduce':'no-preference'});ctx.errs=[];
  await ctx.route(/analytics/,r=>r.fulfill({contentType:'text/javascript',body:''}));
  await ctx.route(/open\.spotify\.com/,r=>r.fulfill({contentType:'text/html',body:'<!doctype html><body></body>'}));
  if(!opt.real)await ctx.route('**/zen/',r=>r.fulfill({contentType:'text/html',body:H}));
  await ctx.addInitScript(gate,{session:opt.session!==false});
  ctx.on('page',p=>{p.on('console',m=>{if(m.type()==='error')ctx.errs.push(m.text())});p.on('pageerror',e=>ctx.errs.push(e.message))});
  return ctx;
}
const E=(p,k)=>p.evaluate(k=>__e(k),k);const log=p=>p.evaluate(()=>window.__log.slice());
async function open(ctx){const p=await ctx.newPage();await p.goto(U+'/zen/');await p.waitForTimeout(1500);return p}
const phone=devices['iPhone 13'];
(async()=>{const b=await chromium.launch();

console.log('A. rapid taps on the welcome screen (15 taps in about 1 s)');
{const ctx=await mk(b,phone);const p=await open(ctx);
 for(let i=0;i<15;i++){await p.touchscreen.tap(100+i*10,60+(i%3)*20);await p.waitForTimeout(50)}
 const g=[];for(let i=0;i<6;i++){await p.waitForTimeout(500);g.push(+(await E(p,'master.gain.value')).toFixed(4))}
 ok(g.every((v,i)=>!i||v>=g[i-1]-1e-4),'gain rises steadily, the fade-in never restarts',g);
 ok(Math.abs(g[5]-await E(p,'vol()*SOFT'))<.01,'ends at the soft welcome level');
 ok(await E(p,'__acs')<=2&&await E(p,'parts.length')<=6,'one AudioContext (plus load probe) and a normal part count',await E(p,'[__acs,parts.length,layer&&layer.key]'));
 ok((await log(p)).filter(s=>s.startsWith('session:')).every(s=>s==='session:playback:true'),'every session change was "playback" inside a tap');
 ok(!await E(p,'started'),'tapping the background never begins the room');
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('B. chips tapped fast, then Begin straight away');
{const ctx=await mk(b,phone);const p=await open(ctx);
 for(const k of ['drops','rain','scenenat','rain','drops'])await p.locator(`#pick1 [data-snd="${k}"]`).tap();
 await p.tap('#begin');await p.waitForTimeout(1500);
 ok(await E(p,'layer&&layer.key')==='drops'&&await E(p,'sound')==='drops','last chip wins',await E(p,'[layer&&layer.key,sound]'));
 await p.waitForTimeout(3500);ok(Math.abs(await E(p,'master.gain.value-vol()'))<.01,'Begin lifts the sound to full volume',await E(p,'[master.gain.value,vol()]'));
 ok(await E(p,'parts.length')<=6,'old sounds were let go',await E(p,'parts.length'));
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('C. Begin with no tap before it');
{const ctx=await mk(b,phone);const p=await open(ctx);
 await p.tap('#begin');await p.waitForTimeout(300);const lg=await log(p);
 const si=lg.indexOf('session:playback:true'),ai=lg.findIndex(s=>s.startsWith('ac:')&&s.endsWith(':true'));
 ok(si>=0&&ai>si,'Begin sets "playback" before the AudioContext, in the same tap',lg);
 await p.waitForTimeout(4000);ok(await E(p,'ac.state==="running"&&!!layer')&&Math.abs(await E(p,'master.gain.value-vol()'))<.01,'sound plays at full volume');
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('C2. older iPhone (no audioSession), Begin with no tap before it');
{const ctx=await mk(b,phone,{session:false});const p=await open(ctx);
 await p.tap('#begin');await p.waitForTimeout(400);const lg=await log(p);
 ok(lg.indexOf('play:true')>=0&&lg.indexOf('play:true')<lg.findIndex(s=>s.startsWith('ac:')&&s.endsWith(':true')),'silent <audio> starts in the Begin tap, before the AudioContext',lg);
 ok(await E(p,'hush&&!hush.paused&&ac.state==="running"'),'silent audio playing, Web Audio running');
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('D. switching between own Spotify and the STAT-RN mix, 6 rounds');
{const ctx=await mk(b,phone);const p=await open(ctx);await p.tap('#begin');await p.waitForTimeout(4000);await p.tap('#plbtn');await p.waitForTimeout(800);
 let bad=[];for(let r=0;r<6;r++){
  await p.fill('#spurl',LINK+'?si=x'+r);await p.tap('#spuse');await p.waitForTimeout(350);
  let s=await p.evaluate(()=>({fr:document.querySelectorAll('#spframe iframe').length,box:!document.getElementById('spbox').hidden}));
  let z=await E(p,'[mine,sound,track,navigator.audioSession.type]');if(s.fr!==1||!s.box||!z[0]||z[1]!=='scenenat'||z[2]!==-1||z[3]!=='ambient')bad.push(['own',r,s,z]);
  if(r%3===0)await p.tap('#spmix');else if(r%3===1)await p.locator('#trks button').nth(r%6).tap();else await p.tap('#playp');
  await p.waitForTimeout(400);
  s=await p.evaluate(()=>({fr:document.querySelectorAll('#spframe iframe').length,box:!document.getElementById('spbox').hidden}));
  z=await E(p,'[mine,sound,track,navigator.audioSession.type,layer&&layer.key]');if(s.fr!==0||s.box||z[0]||z[1]!=='playlist'||z[2]<0||z[3]!=='playback')bad.push(['mix',r,s,z])}
 ok(bad.length===0,'each switch: one player at most, right mode, right audio session',bad);
 ok(await E(p,'parts.length')<=8,'sound parts stay bounded',await E(p,'parts.length'));
 // pause the mix while in STAT-RN mode, then go to own music: session stays off until Zen sound plays
 await p.tap('#playp');await p.waitForTimeout(400);ok(await E(p,'navigator.audioSession.type')==='auto','paused mix: session back to auto');
 await p.fill('#spurl',LINK);await p.tap('#spuse');await p.waitForTimeout(500);
 ok(await E(p,'[sound,navigator.audioSession.type,!!layer]')+''==='scenenat,ambient,true','own music after a paused mix: nature only, ambient',await E(p,'[sound,navigator.audioSession.type,!!layer]'));
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('E. odd and hostile links');
{const ctx=await mk(b,phone);const p=await open(ctx);
 const t=await p.evaluate(()=>[['https://open.spotify.com/playlist/37i9dQZF1DX8Uebhn9wzrS"><script>alert(1)</script>',''],['OPEN.SPOTIFY.COM/ALBUM/6P1fz6f2eJdTTXMo1OgwKe','https://open.spotify.com/album/6P1fz6f2eJdTTXMo1OgwKe'],
  ['https://open.spotify.com/playlist/37i9dQZF1DX8Uebhn9wzrSx',''],['https://open.spotify.com/user/abc/playlist/37i9dQZF1DX8Uebhn9wzrS',''],['https://spotify.link/AbCdEf12345',''],
  ['http://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC#x','https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC'],['https://user:pw@open.spotify.com/album/6P1fz6f2eJdTTXMo1OgwKe','https://open.spotify.com/album/6P1fz6f2eJdTTXMo1OgwKe'],
  ['data:text/html,open.spotify.com/album/6P1fz6f2eJdTTXMo1OgwKe',''],['Check this out https://open.spotify.com/album/6P1fz6f2eJdTTXMo1OgwKe?si=1','']].map(([i,w])=>[i,__e('spotify('+JSON.stringify(i)+')'),w]));
 ok(t.every(r=>r[1]===r[2]),'parser',t.filter(r=>r[1]!==r[2]));
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('F. reduced motion');
{const ctx=await mk(b,{viewport:{width:1280,height:800}},{rm:true});const p=await open(ctx);
 ok(await E(p,'speed')===.25,'speed is 0.25',await E(p,'speed'));
 await p.click('#begin');await p.waitForTimeout(4000);ok(await E(p,'started&&ac.state==="running"'),'Begin works');
 const vt=await p.evaluate(()=>[...document.styleSheets].flatMap(s=>{try{return [...s.cssRules]}catch(e){return []}}).filter(r=>r.cssText.includes('view-transition')&&r.cssText.includes('reduce')).map(r=>r.cssText).length);
 ok(vt>=1,'page fade is switched off under reduced motion',vt);
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('G. old features (phone and computer)');
for(const [nm,dev,touch] of [['phone',phone,true],['computer',{viewport:{width:1280,height:800}},false]]){
 const ctx=await mk(b,dev);const p=await open(ctx);const tap=s=>touch?p.tap(s):p.click(s);
 const names=await E(p,'SCENES.map(function(s){return s.name})'),N=names.length;ok(names.slice().sort().join()===['moonrise meadow','golden water','sunset shore','northern lights','fireplace','3 a.m. window'].sort().join(),nm+': the six scenes',names);
 await tap('#begin');await p.waitForTimeout(3800);
 ok(await p.evaluate(()=>document.getElementById('bar').classList.contains('show')),nm+': drawer opens after Begin');
 const c0=await E(p,'cur');await tap('#next');await p.waitForTimeout(300);const c1=await E(p,'cur');await tap('#prev');await p.waitForTimeout(300);await tap('#prev');await p.waitForTimeout(300);const c2=await E(p,'cur');
 ok(c1===(c0+1)%N&&c2===(c0+N-1)%N,nm+': Next and Previous scene (wraps)',[c0,c1,c2]);
 await tap('#sndbtn');await p.waitForTimeout(500);const r=await p.evaluate(()=>{const e=document.getElementById('pick2');return {open:!e.hidden,sw:e.scrollWidth,cw:e.clientWidth,snap:getComputedStyle(e).scrollSnapType,ox:getComputedStyle(e).overflowX}});
 ok(r.open&&(touch?r.sw>r.cw:true)&&/x/.test(r.snap)&&/auto|scroll/.test(r.ox),nm+': sound list scrolls side to side with snap',r);
 await tap('#sndbtn');await p.waitForTimeout(300);
 const tb0=await p.textContent('#timer');await tap('#timer');await p.waitForTimeout(200);const tb1=await p.textContent('#timer');ok(tb0!==tb1,nm+': timer button changes',[tb0,tb1]);await tap('#timer');await tap('#timer');
 if(!touch){ok(await p.isVisible('#full'),nm+': full screen button shown')}
 if(!touch)await p.mouse.move(640,100);
 await p.waitForTimeout(12500);
 const h=await p.evaluate(()=>({bar:document.getElementById('bar').classList.contains('show'),up:document.getElementById('up').classList.contains('show'),upLabel:document.getElementById('up').getAttribute('aria-label'),upH:document.getElementById('up').getBoundingClientRect().height}));
 ok(!h.bar&&h.up&&h.upLabel==='Show controls'&&h.upH>=44,nm+': drawer hides after 10 s, arrow "Show controls" stays',h);
 await tap('#up');await p.waitForTimeout(900);ok(await p.evaluate(()=>document.getElementById('bar').classList.contains('show')),nm+': arrow brings the drawer back');
 ok(ctx.errs.length===0,nm+': no console errors',ctx.errs);await ctx.close()}

console.log('H. focus ring on the new controls (keyboard)');
{const ctx=await mk(b,{viewport:{width:1280,height:800}});const p=await open(ctx);await p.click('#begin');await p.waitForTimeout(3800);await p.click('#plbtn');await p.waitForTimeout(600);
 await p.fill('#spurl',LINK);await p.click('#spuse');await p.waitForTimeout(300);
 const rings={};for(const id of ['prevp','playp','nextp','spurl','spuse','spapp','spmix']){await p.evaluate(()=>document.activeElement&&document.activeElement.blur());await p.focus('#'+id);await p.keyboard.press('Shift');
  rings[id]=await p.evaluate(id=>{const e=document.getElementById(id);document.getElementById(id).focus();const s=getComputedStyle(e);return s.outlineStyle+' '+s.outlineColor},id)}
 ok(Object.values(rings).every(v=>v.includes('rgb(255, 216, 77)')),'every new control shows the #FFD84D ring',rings);
 ok(ctx.errs.length===0,'no console errors',ctx.errs);await ctx.close()}

console.log('I. the real page, direct visit, phone and computer, full run');
for(const dev of [phone,{viewport:{width:1280,height:800}}]){const ctx=await mk(b,dev,{real:true});const p=await open(ctx);
 if(dev===phone){await p.touchscreen.tap(195,60);await p.waitForTimeout(400);await p.tap('#begin')}else{await p.mouse.click(640,40);await p.click('#begin')}
 await p.waitForTimeout(5000);for(let i=0;i<4;i++){await p.keyboard.press('ArrowDown');await p.waitForTimeout(900)}
 ok(ctx.errs.length===0,(dev===phone?'phone':'computer')+': no console errors on a direct visit',ctx.errs);await ctx.close()}

await b.close();console.log(fails?`\n${fails} FAILED`:'\nall passed');process.exit(fails?1:0)})();
