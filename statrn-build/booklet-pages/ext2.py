import pdfplumber, json, sys, re
out={}
for key,f in [('ap1','STAT-RN A&P I Lab Booklet.pdf'),('ap2','STAT-RN A&P II Lab Booklet.pdf')]:
    pdf=pdfplumber.open(sys.argv[1]+'/'+f); labs=[]
    for i,pg in enumerate(pdf.pages):
        txt=pg.extract_text() or ''
        L=txt.split('\n')
        m=re.search(r'LAB (\d+)',L[0] if L else '')
        if not m: continue
        W=pg.extract_words(keep_blank_chars=False, use_text_flow=False, extra_attrs=['fontname','size'])
        hdr=[w for w in W if w['text'] in('FIND','HOW','WHAT')]
        y0=max(w['bottom'] for w in hdr); xs=sorted(w['x0'] for w in hdr)
        end=min([w['top'] for w in W if w['text'] in('Practical','LAB') and w['top']>y0]+[9999])
        body=[w for w in W if y0<w['top']<end-2]
        # cluster lines
        lines={}
        for w in body: lines.setdefault(round(w['top']),[]).append(w)
        ys=sorted(lines)
        rows=[]; cur=None; prev=None
        for y in ys:
            ws=lines[y]; c0=[w for w in ws if w['x0']<xs[1]-4]
            starts_new = c0 and ('Bold' in c0[0]['fontname'] or 'SemiBold' in c0[0]['fontname']) and (prev is None or y-prev>13)
            if cur is None or starts_new:
                cur=['','','']; rows.append(cur)
            for w in sorted(ws,key=lambda w:w['x0']):
                ci=0 if w['x0']<xs[1]-4 else (1 if w['x0']<xs[2]-4 else 2)
                cur[ci]=(cur[ci]+' '+w['text']).strip()
            prev=y
        tip=txt[txt.find('Practical tips'):]
        labs.append({'num':int(m.group(1)),'title':L[1],'sub':L[2],'rows':rows,'tail':tip})
    out[key]=labs
json.dump(out,open('labs.json','w'),indent=1)
n=0
for k,v in out.items():
    for l in v: n+=len(l['rows']); print(k,l['num'],len(l['rows']))
print('total',n)
