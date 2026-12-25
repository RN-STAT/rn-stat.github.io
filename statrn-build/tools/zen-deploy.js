/* Deploy ONLY the files named on the command line (paths under statrn-site), keeping every other file and every
   function exactly as live (same hashes, nothing re-uploaded). Dry run unless the last arg is "go". */
const fs=require('fs'),crypto=require('crypto');
const API='https://api.netlify.com/api/v1',H={Authorization:'Bearer proxy-injected'},SITE='934e999b-fe7b-4d56-a09e-4f4079145b8f',ROOT=process.env.ROOT||require('path').resolve(__dirname,'../../statrn-site');
const args=process.argv.slice(2),GO=args[args.length-1]==='go',PATHS=args.filter(a=>a!=='go'&&a[0]!=='-'),GONE=args.filter(a=>a[0]==='-').map(a=>a.slice(1)) /* "-/path" takes a live file down */;
async function api(m,u,b,h={}){const r=await fetch(API+u,{method:m,headers:{...H,...h},body:b});const t=await r.text();if(!r.ok)throw new Error(m+' '+u+' '+r.status+' '+t.slice(0,200));return t?JSON.parse(t):{}}
(async()=>{
 const site=await api('GET',`/sites/${SITE}`),pub=site.published_deploy.id,old=await api('GET',`/deploys/${pub}`);
 const files={};for(let p=1;;p++){const a=await api('GET',`/deploys/${pub}/files?page=${p}&per_page=100`);if(!a.length)break;for(const f of a)files[f.id]=f.sha}
 const functions={};for(const f of old.available_functions)functions[f.n]=f.d;
 console.log('live',pub,'files',Object.keys(files).length,'functions',Object.keys(functions).join(','));
 const want={};const src={};for(const a of PATHS){/* Netlify lists file names in lower case */const p=!(a in files)&&a.toLowerCase() in files?a.toLowerCase():a;src[p]=a;const buf=fs.readFileSync(ROOT+a),s=crypto.createHash('sha1').update(buf).digest('hex');console.log(p in files?(files[p]===s?'SAME':'CHANGED'):'NEW',p,buf.length+'B');files[p]=s;want[s]=p}
 for(const g of GONE){const p=g in files?g:g.toLowerCase();if(p in files){delete files[p];console.log('REMOVE',p)}else console.log('NOT LIVE',g)}
 if(!GO)return console.log('dry run, nothing deployed');
 const dep=await api('POST',`/sites/${SITE}/deploys`,JSON.stringify({files,functions,async:false}),{'Content-Type':'application/json'});
 const req=dep.required||[],rf=dep.required_functions||[];console.log('deploy',dep.id,'required files',req.length,'required functions',rf.length);
 if(rf.length||req.some(s=>!want[s])){console.log('UNEXPECTED upload request, cancelling');await api('POST',`/deploys/${dep.id}/cancel`);return}
 for(const s of req)await api('PUT',`/deploys/${dep.id}/files${encodeURI(want[s])}`,fs.readFileSync(ROOT+src[want[s]]),{'Content-Type':'application/octet-stream'});
 for(let i=0;i<60;i++){const d=await api('GET',`/deploys/${dep.id}`);if(d.state==='ready'){await api('POST',`/sites/${SITE}/deploys/${dep.id}/restore`);return console.log('PUBLISHED',dep.id,'rollback to',pub)}if(d.state==='error')return console.log('ERROR',d.error_message);await new Promise(r=>setTimeout(r,3000))}
 console.log('timeout');
})().catch(e=>{console.error('FAILED',e.message);process.exit(1)});
