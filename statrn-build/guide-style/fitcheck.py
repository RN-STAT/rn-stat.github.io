"""Per-page text scale in a guide PDF. Topic pages are designed with 10pt box text; the fit script shrinks crowded pages."""
import pymupdf, sys, collections
def scan(f):
    d=pymupdf.open(f); sizes=collections.Counter(); low=[]
    for i,p in enumerate(d):
        t=p.get_text()
        if 'MEMORYHOOK' not in t.upper().replace(' ','') or i<3: continue
        c=collections.Counter()
        for b in p.get_text('dict')['blocks']:
            for l in b.get('lines',[]):
                if abs(l['dir'][1])>0.01: continue
                for s in l['spans']:
                    if 6.9<=s['size']<=10.05 and s['font'].startswith('Type3'): c[round(s['size'],1)]+=len(s['text'])
        if not c: continue
        body=max(k for k,v in c.items() if v>60)   # list text is the largest common size at or below 10pt
        sizes[body]+=1
        if body<9.5: low.append((i+1,body))
    return sizes, low
for f in sys.argv[1:]:
    s,low=scan(f); print(f.split('/')[-1], dict(sorted(s.items())), '| most shrunk:', sorted(low,key=lambda x:x[1])[:6])
