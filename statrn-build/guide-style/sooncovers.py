"""Front covers for products that are not on sale yet (Clinical Pocket Guide, Clinical Templates, Dosage Calculations
Workbook, ECG Rhythm Workbook), in the same A&P-style cover as the guides. These products have no PDF yet, so this
writes the shop cover picture only: same file name and size as before. Then run soonmock.py for the device mockups.
Usage: python3 sooncovers.py [id ...]   (needs playwright for node; run from the scratch folder)"""
import json, re, os, sys, shutil, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cover as COV
from PIL import Image
S = '/tmp/claude-0/s/414127098523/scratchpad/'; R = S + 'src4/STAT-RN-site/'; W = S + 'soon/'
IDS = ['pocket', 'templates', 'dose', 'ecg']
m = json.load(open(R + 'assets-map.json'))
cat = json.loads(re.search(r'const CATALOG = (\[.*?\]);', open(R + 'design/Shop.dc.html').read()).group(1))
head = open(S + 'nclex/guide.html').read(); head = head[head.index('<style>') + 7:head.index('</style>')]
head = head.replace("url('fonts/", "url('file://" + S + "nclex/fonts/")
LOGOW = ('<span class="logo"><b>STAT</b><svg viewBox="0 0 48 24" aria-hidden="true"><polyline points="0,12 14,12 18,3 24,21 29,12 48,12" '
         'fill="none" stroke="#FF5A6E" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>RN</b><sup>™</sup></span>')
SHOT = '''const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:1100},deviceScaleFactor:3});
await p.goto('file://'+process.argv[2]);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
const info=await p.evaluate(()=>{const s=document.querySelector('section');const r=s.getBoundingClientRect();const out=[];
for(const e of s.querySelectorAll('.hd,.ring,.ttl,.lower,.ttl *,.lower *')){const q=e.getBoundingClientRect();if(q.right>r.right+0.5||q.left<r.left-0.5||q.bottom>r.bottom+0.5)out.push([e.className||e.tagName,Math.round(q.right-r.right),Math.round(q.bottom-r.bottom)])}
const t=s.querySelector('.ttl').getBoundingClientRect(),l=s.querySelector('.lower').getBoundingClientRect(),bd=s.querySelector('.band').getBoundingClientRect();
return {out,ttlBottom:t.bottom*0.75,lowerTop:l.top*0.75,bandTop:bd.top*0.75,h1:[...s.querySelectorAll('h1 span')].map(x=>[x.textContent,Math.round(x.getBoundingClientRect().height*0.75),Math.round(x.scrollWidth*0.75)])}});
console.log(JSON.stringify(info));await p.locator('section').screenshot({path:process.argv[3]});await b.close()})()'''
open(W + 'soonshot.js', 'w').write(SHOT)
os.makedirs(S + 'bk/shop-presoon', exist_ok=True)
for x in cat:
    if x['id'] not in IDS or (len(sys.argv) > 1 and x['id'] not in sys.argv[1:]): continue
    rel = m[x['cover']]; f = R + rel; bk = S + 'bk/shop-presoon/' + os.path.basename(rel)
    if not os.path.exists(bk): shutil.copy(f, bk)
    size = Image.open(bk).size
    page = f'<!doctype html><html><head><meta charset="utf-8"><style>{head}\n{COV.CSS}</style></head><body>{COV.cover(x["id"], 0, LOGOW)}</body></html>'
    open(W + x['id'] + '.html', 'w').write(page)
    r = subprocess.run(['node', W + 'soonshot.js', W + x['id'] + '.html', W + x['id'] + '.png'], capture_output=True, text=True, cwd=S)
    assert r.returncode == 0, r.stderr[-600:]
    im = Image.open(W + x['id'] + '.png').convert('RGB')
    assert abs(im.width / im.height - size[0] / size[1]) < 0.004, (x['id'], im.size, size)
    im.resize(size, Image.LANCZOS).save(f, 'JPEG', quality=92, optimize=True)
    print(x['id'], os.path.basename(rel), size, r.stdout.strip())
