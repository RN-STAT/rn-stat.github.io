// node tools/wash.js [page.html]   Prints the WASH lines for first.js: the average colours of every scene, top to bottom (computer and phone
// pictures averaged), shown behind the welcome card while the first scene gets ready. Start srv.js first. Run it after adding or repainting a scene.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),sum={};
let H=process.argv[2]?require('fs').readFileSync(process.argv[2],'utf8'):await(await fetch('http://localhost:'+(process.env.PORT||8123)+'/zen/')).text();H=H.replace("  function vol() {","  window.__e=function(k){return eval(k)};\n  function vol() {");
const q=await b.newPage();
for(const [w,h] of [[1280,800],[390,844]]){const p=await b.newPage({viewport:{width:w,height:h},serviceWorkers:'block'});await p.route(/analytics/,r=>r.fulfill({contentType:'text/javascript',body:''}));await p.route('**/zen/',r=>r.fulfill({contentType:'text/html',body:H}));await p.goto('http://localhost:'+(process.env.PORT||8123)+'/zen/');
await p.addStyleTag({content:'#veil,#sname,#hint{display:none!important}'});const n=await p.evaluate(()=>__e('SCENES.length'));
for(let i=0;i<n;i++){await p.waitForFunction(()=>__e('awake&&layers[front].has===keyOf(cur)&&!fading'),null,{timeout:60000});await p.waitForTimeout(900);const s=(await p.screenshot()).toString('base64'),name=await p.evaluate(()=>__e('SCENES[cur].name'));
const rows=await q.evaluate(async s=>{const im=new Image();im.src='data:image/png;base64,'+s;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);const N=7,out=[];for(let k=0;k<N;k++){const at=k/(N-1),y=Math.round(Math.min(im.height*.94,Math.max(0,at*im.height-im.height*.03))),d=x.getImageData(0,y,im.width,Math.round(im.height*.06)).data,m=[0,0,0];for(let i=0;i<d.length;i+=4)for(let j=0;j<3;j++)m[j]+=d[i+j];out.push(m.map(v=>v/(d.length/4)))}return out},s);
(sum[name]=sum[name]||[]).push(rows);await p.evaluate(()=>__e('go(cur+1)'))}await p.close()}
for(const n in sum)console.log(`    '${n}': '`+sum[n][0].map((r,k)=>r.map((v,j)=>Math.round((v+sum[n][1][k][j])/2).toString(16).padStart(2,'0')).join('')).join(' ')+"',");
await b.close()})()
