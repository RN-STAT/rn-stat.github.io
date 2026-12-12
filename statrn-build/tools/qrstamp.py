import pymupdf, segno, json, glob, sys
MAP = {
 'dg': {'heart-failure':'heart-failure','asthma':'copd-vs-asthma','copd':'copd-vs-asthma','acute-kidney-injury':'aki',
        'cirrhosis':'cirrhosis','type-1-diabetes-dka':'dka','type-2-diabetes-hhs':'dka-vs-hhs','siadh-diabetes-insipidus':'siadh-vs-di',
        'stroke':'stroke','increased-icp-tbi':'increased-icp','sepsis-septic-shock':'sepsis','preeclampsia-hellp':'magnesium-sulfate'},
 'pg': {'ace-inhibitors':'ace-inhibitors','beta-blockers':'beta-blockers','digoxin':'digoxin','loop-diuretics':'loop-diuretics',
        'heparin-lmwh':'anticoagulants','warfarin':'anticoagulants','direct-oral-anticoagulants':'anticoagulants',
        'insulin':'insulin','opioids':'opioids','vancomycin':'vancomycin'},
}
NAVY=(15/255,27/255,45/255); RED=(200/255,16/255,46/255)
def stamp(d, src, out):
    names={}
    for f in sorted(glob.glob(f'{d}/content/*.json')):
        for t in json.load(open(f)): names[t['id']]=t['name']
    doc=pymupdf.open(src); done=[]
    for tid, vid in MAP[d].items():
        nm=names[tid]; hit=None
        for i,p in enumerate(doc):
            if i<3: continue
            spans=[s for b in p.get_text('dict')['blocks'] for l in b.get('lines',[]) for s in l['spans'] if s['size']>20]
            if spans and spans[0]['text'].strip()==nm.split()[0] or (spans and ' '.join(s['text'] for s in spans).strip().startswith(nm[:20])):
                hit=i; break
        if hit is None: print('NOT FOUND',tid,nm); continue
        p=doc[hit]
        box=[r['rect'] for r in p.get_drawings() if 410<r['rect'].x0<430 and 25<r['rect'].y0<45 and r['rect'].width>120]
        assert box, tid
        B=box[0]; W,H=54,66; x1,y1=B.x1-6,B.y1-6; T=pymupdf.Rect(x1-W,y1-H,x1,y1)
        url=f'https://www.statrneducation.com/v/{vid}/'
        p.draw_rect(T, color=NAVY, fill=(1,1,1), width=0.8, radius=0.12)
        q=segno.make(url, error='l', boost_error=False, micro=False); m=list(q.matrix); n=len(m)
        s=44/ n; ox=T.x0+(W-44)/2; oy=T.y0+4
        sh=p.new_shape()
        for r,row in enumerate(m):
            for c,v in enumerate(row):
                if v: sh.draw_rect(pymupdf.Rect(ox+c*s, oy+r*s, ox+(c+1)*s+0.05, oy+(r+1)*s+0.05))
        sh.finish(color=None, fill=(0,0,0), width=0); sh.commit()
        ty=oy+44+4.2; tw=pymupdf.get_text_length('WATCH', fontname='hebo', fontsize=7)+8.5; tx=T.x0+(W-tw)/2
        tri=p.new_shape(); tri.draw_polyline([(tx,ty),(tx,ty+6),(tx+5.2,ty+3),(tx,ty)]); tri.finish(color=None, fill=RED, closePath=True); tri.commit()
        p.insert_text((tx+8.5, ty+5.6), 'WATCH', fontsize=7, fontname='hebo', color=RED)
        p.insert_link({'kind': pymupdf.LINK_URI, 'from': T, 'uri': url})
        done.append((hit+1, tid, vid, q.version))
    doc.save(out, garbage=3, deflate=True)
    for x in done: print(d, *x)
for d in ('dg','pg'): stamp(d, f'{d}/new-audit.pdf', f'{d}/qr.pdf')
