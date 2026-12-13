// Shop and cart show the expected prices. Usage: node pricecheck.js <base>
const {chromium}=require('playwright');
const WANT={disease:'24.99',pharmguide:'21.99',ob:'19.99',peds:'19.99',priority:'19.99',ap1:'8.99',ap2:'8.99',apcards:'7.99',apwork:'9.99'};
(async()=>{const base=process.argv[2].replace(/\/$/,'');const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));let fail=0;
for(const id of Object.keys(WANT)){await p.goto(base+'/shop/'+id+'/');await p.waitForTimeout(700);const t=await p.evaluate(()=>document.body.innerText);const got=(t.match(/\$\d+\.\d\d|\$\d+\b/g)||[]);const ok=got.includes('$'+WANT[id]);if(!ok)fail++;console.log(ok?'ok  ':'FAIL',id,'want $'+WANT[id],'page shows',[...new Set(got)].slice(0,5).join(' '));
  const ld=await p.evaluate(()=>[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>s.textContent).join(' '));const m=ld.match(/"price":\s*"?([\d.]+)/);if(m&&m[1]!==WANT[id]&&Number(m[1])!==Number(WANT[id])){fail++;console.log('FAIL structured data price',id,m[1])}}
await p.goto(base+'/');await p.evaluate(()=>localStorage.setItem('statrn-cart',JSON.stringify(['disease','pharmguide','ob','peds','priority'])));
await p.goto(base+'/cart/');await p.waitForTimeout(1500);const txt=await p.evaluate(()=>document.body.innerText);
const sum=(24.99+21.99+19.99*3).toFixed(2);const ok=txt.includes('$'+sum);if(!ok)fail++;console.log(ok?'ok  ':'FAIL','cart total want $'+sum,'shows',(txt.match(/\$\d+\.\d\d/g)||[]).slice(0,8).join(' '));
await p.goto(base+'/shop/');await p.waitForTimeout(1000);const st=await p.evaluate(()=>document.body.innerText);const old=(st.match(/\$(22|19|17)(\.00)?(?![\d.])/g)||[]);if(old.length)fail++;console.log(old.length?'FAIL':'ok  ','shop page old prices left',old.length,'| shows',[...new Set(st.match(/\$\d+\.\d\d/g)||[])].join(' '));
console.log('errors',errs.length,errs.slice(0,2));console.log(fail||errs.length?'FAIL '+fail:'ALL PASS');await b.close();})();
