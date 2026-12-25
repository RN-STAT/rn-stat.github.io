// node scene.js <scene.js> <outPrefix> <WxH[@dpr],...> <t,t,...>   draws one scene file exactly as the Zen engine does (OffscreenCanvas shim, no DOM) and saves JPEGs + timing
const {chromium}=require('playwright'),fs=require('fs');const [,,file,out,sizes,ts]=process.argv;
(async()=>{const b=await chromium.launch(),code=fs.readFileSync(file,'utf8');
for(const sz of sizes.split(',')){const m=sz.match(/(\d+)x(\d+)(?:@([\d.]+))?/),w=+m[1],h=+m[2],d=+(m[3]||1);
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:d});p.on('pageerror',e=>console.log('ERR',e.message));
await p.setContent('<body style="margin:0;background:#000"><canvas id=c style="width:100vw;height:100vh;display:block"></canvas>');
await p.evaluate(([code,w,h,d])=>{const c=document.getElementById('c');c.width=w*d;c.height=h*d;const shim={createElement:()=>new OffscreenCanvas(1,1)};
 const mk=new Function('cx','W','H','DPR','speed','R','document','return ('+code+')');const cx=c.getContext('2d');cx.setTransform(d,0,0,d,0,0);
 window.S=mk(cx,w,h,d,+(window.SPD||1),(a,b)=>a+Math.random()*(b-a),shim)},[code,w,h,d]);
for(const t of ts.split(',')){const r=await p.evaluate(t=>{try{const f=[];let a=performance.now();S.draw(t-1,.0167);const bld=performance.now()-a;for(let k=1;k<=60;k++){a=performance.now();S.draw(t-1+k/60,.0167);f.push(performance.now()-a)}f.sort((x,y)=>x-y);return `first ${bld.toFixed(0)}ms med ${f[30].toFixed(1)} p95 ${f[56].toFixed(1)} max ${f[59].toFixed(1)}`}catch(e){return e.stack}},+t);
 console.log(sz,'t='+t,r);await p.screenshot({path:`${out}-${w}x${h}-t${t}.jpg`,type:'jpeg',quality:88})}
await p.close()}await b.close()})();
