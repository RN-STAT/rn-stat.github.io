"""Check every chapter cover: the topic list sits on the red band, stays clear of the anatomy card and the side tabs,
and every topic name and page number from the plan is on the page. Also checks the front cover text."""
import pymupdf, json, sys, glob
S='/tmp/claude-0/s/414127098523/scratchpad'; bad=0; n=0
sys.path.insert(0,S+'/gstyle'); import cover as C
norm=lambda s:''.join(s.split())
for g in ['dg','pg','ob','peds','nclex']:
    d=pymupdf.open(f'{S}/{g}/{sys.argv[1] if len(sys.argv)>1 else "restyle-final.pdf"}'); P=json.load(open(f'{S}/{g}/plan.json')); plan=P['plan']
    items=[]
    for f in sorted(glob.glob(f'{S}/{g}/content/*.json')):
        x=json.load(open(f)); items+= x if isinstance(x,list) else x.get('items',x.get('topics',[]))
    by={}
    for it in items: by.setdefault(it['system'],[]).append(it['name'])
    # front cover
    t0=norm(d[0].get_text()); c=C.COVER[g]
    want=[*c['title'],c.get('sub',''),c['tag'].format(total=len(items)),c['tag2'],c['built'],'2027EDITION','STUDYSERIES',*c['topics'].split(' · ')]
    miss=[w for w in want if norm(w) not in t0]
    if miss: bad+=1; print('COVER',g,'missing',miss)
    for i,(name,div,first,cnt) in enumerate(plan,1):
        p=d[div-1]; n+=1; txt=norm(p.get_text())
        card=[q['rect'] for q in p.get_drawings() if q.get('fill')==(1.0,1.0,1.0) and q['rect'].width>400 and q['rect'].height>50]
        limit=(min(r.y0 for r in card)-8) if card else 758
        ys=[]; right=0; top=999
        for b in p.get_text('dict')['blocks']:
            for l in b.get('lines',[]):
                x0,y0,x1,y1=l['bbox']
                if x0>=575: continue  # side tabs
                right=max(right,x1)
                if y0>440 and not (card and y0>card[0].y0-1): ys.append(y1); top=min(top,y0)
        names=by[name]; assert len(names)==cnt
        miss=[x for x in names if norm(x) not in txt]+[f'page {first+k}' for k in range(cnt) if str(first+k) not in txt]
        if norm(name) not in txt: miss.append('title')
        if f'SECTION{i:02d}' not in txt: miss.append('section tag')
        ok = ys and max(ys)<=limit and right<=567.6 and top>455 and not miss
        if not ok: bad+=1; print('CHECK',g,name,'list bottom',round(max(ys),1) if ys else None,'limit',round(limit,1),'right',round(right,1),'top',round(top,1),'missing',miss)
print('front covers 5, chapter covers',n,'| problems',bad)
