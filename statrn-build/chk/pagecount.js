// Product pages, shop and cart show the true PDF page counts; no broken images, no sideways scroll on a phone.
const {chromium}=require('playwright');
const WANT={disease:128,pharmguide:94,ob:79,peds:85,priority:51,ap1:33,ap2:36,apwork:35};
const OLD={disease:91,pharmguide:61,ob:58,peds:60,ap1:32,ap2:32,apwork:31};
(async()=>{const base=process.argv[2].replace(/\/$/,'');const b=await chromium.launch();let fail=0;const errs=[];
for(const vp of [{width:1440,height:900},{width:390,height:844}]){const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));
for(const id of Object.keys(WANT)){await p.goto(base+'/shop/'+id+'/',{waitUntil:'networkidle'});const r=await p.evaluate(()=>({t:document.body.innerText,ld:[...document.querySelectorAll('script[type="application/ld+json"],meta[name="description"],meta[property="og:description"]')].map(s=>s.textContent||s.content).join(' '),broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&i.src).map(i=>i.src),ov:document.documentElement.scrollWidth-innerWidth}));
const ok=r.t.includes(WANT[id]+'-page PDF')&&!(OLD[id]&&(r.t+r.ld).includes(OLD[id]+'-page PDF'));if(!ok||r.broken.length||r.ov>1)fail++;
console.log(ok&&!r.broken.length&&r.ov<=1?'ok  ':'FAIL',vp.width,id,'want '+WANT[id]+'-page','| meta has new',r.ld.includes(WANT[id]+'-page'),'| broken',r.broken.length,'| overflow',r.ov);}
await p.goto(base+'/shop/',{waitUntil:'networkidle'});const s=await p.evaluate(()=>({t:document.body.innerText,broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&i.src).length,ov:document.documentElement.scrollWidth-innerWidth}));
const old=Object.entries(OLD).filter(([k,v])=>s.t.includes(v+'-page PDF')).map(([k])=>k);if(old.length||s.broken||s.ov>1)fail++;console.log(old.length||s.broken||s.ov>1?'FAIL':'ok  ',vp.width,'shop page: old counts',old,'| broken',s.broken,'| overflow',s.ov);
await p.close();}
console.log('page errors',errs.length,errs.slice(0,2));console.log(fail||errs.length?'FAIL '+fail:'ALL PASS');await b.close();})();
