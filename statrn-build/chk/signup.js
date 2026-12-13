const {chromium}=require('playwright');(async()=>{const base=process.argv[2].replace(/\/$/,'');const b=await chromium.launch();let fail=0;
for(const scheme of ['light','dark']){const c=await b.newContext({viewport:{width:390,height:844},colorScheme:scheme,deviceScaleFactor:scheme==='light'?2:1});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(base+'/',{waitUntil:'load'});await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const el=[...document.querySelectorAll('p')].find(x=>/sticker kit opens right away/.test(x.textContent)&&x.offsetParent);if(!el)return null;const cs=getComputedStyle(el);let bgEl=el,bg='rgba(0, 0, 0, 0)';while(bgEl){const c=getComputedStyle(bgEl).backgroundColor;if(c&&!/rgba\(0, 0, 0, 0\)|transparent/.test(c)){bg=c;break}bgEl=bgEl.parentElement}
 const rc=el.getBoundingClientRect();return{text:el.textContent.trim(),color:cs.color,bg,size:cs.fontSize,right:rc.right,vw:document.documentElement.clientWidth,sw:document.documentElement.scrollWidth,old:/study emails/.test(document.body.innerText)}});
if(!r){fail++;console.log(scheme,'FAIL line not found');await c.close();continue}
const lum=s=>{const m=s.match(/[\d.]+/g).map(Number);const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(m[0])+0.7152*f(m[1])+0.0722*f(m[2])};
const L1=lum(r.color),L2=lum(r.bg);const cr=(Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);
const ok=cr>=4.5&&r.right<=r.vw+0.5&&r.sw<=r.vw&&!r.old&&!errs.length;if(!ok)fail++;
console.log(scheme,ok?'ok':'FAIL','|',r.text,'| contrast',cr.toFixed(2),'| size',r.size,'| overflow',r.sw>r.vw,'| old wording left',r.old,'| errors',errs.length);
if(scheme==='light'&&process.argv[3]){const el=await p.$('label[for="hero-email"]');const bb=await el.boundingBox();await p.screenshot({path:process.argv[3],clip:{x:0,y:Math.max(0,bb.y-40),width:390,height:230}})}
await c.close()}
const p=await (await b.newContext()).newPage();await p.goto(base+'/policies/');const t=await p.evaluate(()=>document.body.innerText);const ok=/join free for the welcome kit or join a shop waitlist/.test(t)&&!/study emails/.test(t);if(!ok)fail++;console.log('policy',ok?'ok':'FAIL');
console.log(fail?'FAIL':'ALL PASS');await b.close()})();
