// node rec.js <html> <outdir> <secs> <job> ...   job: kind:<k> | inst:<name>:<root> | snd:<key> | scene:<name>[:only]   renders audio offline on a virtual clock -> 16-bit wav
const {chromium}=require('playwright'),fs=require('fs');const [,,html,out,secs,...jobs]=process.argv;
(async()=>{fs.mkdirSync(out,{recursive:true});let src=fs.readFileSync(html,'utf8').replace(/<script defer[^>]*><\/script>/,'');
src=src.replace("  function vol() {","  window.__e=function(k){return eval(k)};\n  function vol() {");
const b=await chromium.launch();const q=jobs.slice();
await Promise.all([0,1,2].map(async()=>{for(;;){const job=q.shift();if(!job)return;const p=await b.newPage();p.on('pageerror',e=>console.log(job,'ERR',e.message));
await p.addInitScript(([secs,job])=>{const SR=44100,RT=window.setTimeout.bind(window),Q=[];let now=0,id=1e6;
 const oc=new OfflineAudioContext(2,SR*secs,SR);Object.defineProperty(oc,'state',{get:()=>'running'});const rs=oc.resume.bind(oc);
 window.AudioContext=function(){return oc};window.webkitAudioContext=window.AudioContext;
 window.setTimeout=(f,d,...a)=>{Q.push({at:now+(d||0),f,a,id:++id});return id};window.setInterval=(f,d)=>{Q.push({at:now+d,f,a:[],id:++id,ev:d});return id};
 window.clearTimeout=window.clearInterval=i=>{const k=Q.findIndex(x=>x.id===i);if(k>=0)Q.splice(k,1)};window.requestAnimationFrame=()=>0;
 const pn=performance.now.bind(performance);performance.now=()=>now;window.Worker=undefined;
 const [t,n,x]=job.split(':');try{localStorage.setItem('statrn-zen-vol','55');localStorage.setItem('statrn-zen-sound',t==='snd'?n:t==='scene'?(x==='only'?'scenenat':'scene'):'none');}catch(e){}
 const run=()=>{for(let g=0;g<3000;g++){let m=-1;Q.forEach((q,i)=>{if(q.at<=now&&(m<0||q.at<Q[m].at))m=i});if(m<0)break;const q=Q[m];if(q.ev)q.at+=q.ev;else Q.splice(m,1);if(!q.f)continue;if(/paint\(/.test(q.f))continue;q.f(...q.a)}};
 window.__go=async()=>{const E=window.__e;if(t==='kind')E("(function(){var p=build('"+n+"');if(p.fade){pump();p.fade(1,.05,.5)}else p.out.gain.setTargetAtTime(1,.05,.5)})()");
  if(t==='inst')E("(function(){var p=buildInst({inst:'"+n+"',root:"+x+"});if(p.fade){pump();p.fade(1,.05,.5)}else p.out.gain.setTargetAtTime(1,.05,.5)})()");
  if(t==='scene')E("(function(){SCENES.forEach(function(s,i){if(s.name==='"+n+"')cur=i});if(layer){layer.end();layer=null}sceneSound()})()");
  for(let s=.05;s<secs-.05;s+=.05){const T=s;oc.suspend(T).then(()=>{now=T*1000;run();rs()})}
  const r=await oc.startRendering();const L=r.getChannelData(0),Rr=r.getChannelData(1),o=new Int16Array(L.length*2);for(let i=0;i<L.length;i++){o[2*i]=Math.max(-1,Math.min(1,L[i]))*32767;o[2*i+1]=Math.max(-1,Math.min(1,Rr[i]))*32767}
  const u=new Uint8Array(o.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}},[+secs,job]);
 await p.route('**/*',r=>r.request().url()==='http://localhost/'?r.fulfill({contentType:'text/html',body:src}):r.abort());await p.goto('http://localhost/');
 const d=Buffer.from(await p.evaluate(()=>__go()),'base64'),h=Buffer.alloc(44);h.write('RIFF');h.writeUInt32LE(36+d.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(2,22);h.writeUInt32LE(44100,24);h.writeUInt32LE(176400,28);h.writeUInt16LE(4,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(d.length,40);
 fs.writeFileSync(`${out}/${job.replace(/[: ]/g,'_')}.wav`,Buffer.concat([h,d]));await p.close()}}));await b.close()})();
