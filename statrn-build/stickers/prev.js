const { chromium } = require('playwright'); const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900},deviceScaleFactor:1});
await p.goto('file://'+path.join(__dirname,'preview.html'));await p.waitForFunction(()=>[...document.images].length===12&&[...document.images].every(i=>i.complete&&i.style.width));
await p.screenshot({path:'preview.png',fullPage:true});await b.close();})();
