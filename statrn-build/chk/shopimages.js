const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const B=process.argv[2];const out={};const err=[];
 for(const [name,opt] of [['desktop',{viewport:{width:1280,height:900}}],['phone',devices['iPhone 14']]]){
  const c=await b.newContext(opt);const p=await c.newPage();p.on('pageerror',e=>err.push(name+' '+e.message));
  const failed=[];p.on('response',r=>{if(r.url().includes('/files/')&&r.status()>=400)failed.push(r.status()+' '+r.url())});
  for(const u of ['','shop/','shop/disease/','shop/pharmguide/','shop/ob/','shop/peds/','shop/priority/','shop/ap1/','shop/ap2/','shop/apcards/','shop/apwork/']){
    await p.goto(B+u,{waitUntil:'load'});await p.waitForTimeout(900);
    await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}});await p.waitForTimeout(500);
    const r=await p.evaluate(()=>{const im=[...document.images].filter(i=>/files\/(shop|ap-lab)\//.test(i.src));return {n:im.length,broken:im.filter(i=>i.complete&&i.naturalWidth===0).length,unver:im.filter(i=>!/\?v=[a-f0-9]{10}$/.test(i.src)).length,ov:document.documentElement.scrollWidth-document.documentElement.clientWidth}});
    out[name+' /'+u]=r}
  // cart: add a guide, open the cart
  await p.goto(B+'shop/disease/',{waitUntil:'load'});await p.waitForTimeout(1200);
  const add=p.getByRole('button',{name:/Add to cart/}).first();await add.click();await p.goto(B+'cart/',{waitUntil:'load'});await p.waitForTimeout(1500);
  out[name+' cart']=await p.evaluate(()=>{const im=[...document.images].filter(i=>/files\/(shop|ap-lab)\//.test(i.src));return {n:im.length,broken:im.filter(i=>i.complete&&i.naturalWidth===0).length,unver:im.filter(i=>!/\?v=[a-f0-9]{10}$/.test(i.src)).length,text:(document.body.innerText.match(/Disease Survival Guide[^\n]*/)||[''])[0].slice(0,60)}});
  out[name+' failed requests']=failed;await c.close()}
 let bad=0;for(const k in out){const v=out[k];if(Array.isArray(v)){if(v.length)bad++}else if(v.broken||v.unver||v.ov>0||v.n===0)bad++}
 console.log(JSON.stringify(out));console.log('page errors',err.length,err.slice(0,3),'| problems',bad);await b.close()})()
