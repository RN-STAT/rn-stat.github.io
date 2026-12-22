const fs=require('fs'),path=require('path'),{JSDOM}=require('jsdom');const root=process.argv[2];
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const all=walk(root);const bad=new Map();let n=0;
const exists=p=>{try{const s=fs.statSync(p);return s.isFile()||fs.existsSync(path.join(p,'index.html'));}catch{return false}};
for(const f of all.filter(f=>f.endsWith('.html'))){
  const d=new JSDOM(fs.readFileSync(f,'utf8')).window.document;
  for(const el of d.querySelectorAll('[href],[src],[poster]'))for(const at of ['href','src','poster']){
    let u=el.getAttribute(at);if(!u)continue;u=u.split('#')[0].split('?')[0];
    if(!u||/^(https?:|mailto:|data:|javascript:|tel:)/.test(u)||u.startsWith('//'))continue;n++;
    u=decodeURIComponent(u);const p=u.startsWith('/')?path.join(root,u):path.join(path.dirname(f),u);
    if(!exists(p))bad.set(path.relative(root,f)+' -> '+u,1);}
}
for(const f of all.filter(f=>f.endsWith('.js'))){const t=fs.readFileSync(f,'utf8');
  // Keep the folders before files/ or media/ (e.g. pathopharm/media/x.mp4); fall back to the bare path.
  for(const m of t.matchAll(/((?:[\w-]+\/)*)((?:files|media)\/[^"'`\\]+?\.(?:pdf|pptx|jpg|jpeg|png|svg|mp4|webp))/gi)){n++;
    const u=decodeURIComponent(m[1]+m[2]),b=decodeURIComponent(m[2]);
    if(!fs.existsSync(path.join(root,u))&&!fs.existsSync(path.join(root,b)))bad.set('JS '+path.relative(root,f)+' -> '+u,1);}}
console.log('refs',n,'broken',bad.size);[...bad.keys()].slice(0,20).forEach(x=>console.log(x));
