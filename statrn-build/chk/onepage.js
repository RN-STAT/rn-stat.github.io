const {chromium}=require('playwright');
(async()=>{const url=process.argv[2];const n=+process.argv[3]||5;const b=await chromium.launch();let bad=0;
for(let i=0;i<n;i++){const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ').slice(0,300)));
await p.goto(url,{waitUntil:'load'});await p.waitForTimeout(1500);if(errs.length){bad++;console.log('run',i,errs.slice(0,2))}await c.close()}
console.log(url,'runs',n,'with errors',bad);await b.close()})();
