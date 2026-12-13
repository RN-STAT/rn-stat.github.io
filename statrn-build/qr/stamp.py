# Add "Watch it move" QR pages to STAT-RN PDFs. Always works from pristine copies in bk/pdf-orig.
import pymupdf, segno, json, re, os, sys, shutil, html as H
S='/tmp/claude-0/s/414127098523/scratchpad'; FILES=f'{S}/src4/STAT-RN-site/files'; ORIG=f'{S}/bk/pdf-orig'
NAVY=(15/255,27/255,45/255); RED=(200/255,16/255,46/255); GRAY=(0.42,0.46,0.53); LINE=(0.88,0.9,0.92)
def cards(page_html):
    t=open(page_html).read(); out={}
    for m in re.finditer(r'<article class="pp-card" id="v-([a-z0-9-]+)"[^>]*>([\s\S]*?)</article>', t):
        a=m.group(2); g=lambda r: (re.search(r,a) or [None,''])[1]
        strip=lambda s: H.unescape(re.sub(r'<[^>]+>','',s)).strip()
        out[m.group(1)]=dict(title=strip(g(r'<h2[^>]*>([\s\S]*?)</h2>')), blurb=strip(g(r'<p[^>]*>([\s\S]*?)</p>')), trap=strip(g(r'Test trap:</b>([\s\S]*?)</div>')))
    return out
def qr(page, rect, url):
    q=segno.make(url, error='m', micro=False); m=list(q.matrix); n=len(m); s=rect.width/n
    sh=page.new_shape()
    for r,row in enumerate(m):
        for c,v in enumerate(row):
            if v: sh.draw_rect(pymupdf.Rect(rect.x0+c*s, rect.y0+r*s, rect.x0+(c+1)*s+0.05, rect.y0+(r+1)*s+0.05))
    sh.finish(color=None, fill=(0,0,0), width=0); sh.commit()
CSS="*{font-family:helvetica;color:#0F1B2D} .t{font-size:13.5pt;font-weight:bold;margin:0} .b{font-size:9.5pt;color:#3A4657;margin:2pt 0 0} .tr{font-size:9pt;margin:4pt 0 0} .tr b{color:#C8102E} .u{font-size:8pt;color:#6B7686;margin:3pt 0 0}"
def add_pages(doc, ids, C, head, at=None):
    per=5; pages=[ids[i:i+per] for i in range(0,len(ids),per)]; made=0
    for pi,grp in enumerate(pages):
        pos = (at+made) if at is not None else -1
        p=doc.new_page(pno=pos, width=612, height=792); made+=1
        p.insert_text((42,40),'STAT-RN',fontname='hebo',fontsize=9,color=NAVY)
        p.insert_text((90,40),head,fontname='helv',fontsize=8.5,color=GRAY)
        w=pymupdf.get_text_length('statrneducation.com',fontname='helv',fontsize=8.5); p.insert_text((570-w,40),'statrneducation.com',fontname='helv',fontsize=8.5,color=GRAY)
        p.draw_line((42,50),(570,50),color=RED,width=1.6)
        p.insert_text((42,90),'Watch it move' + (f'  ({pi+1} of {len(pages)})' if len(pages)>1 else ''),fontname='hebo',fontsize=26,color=NAVY)
        p.insert_htmlbox(pymupdf.Rect(42,100,570,140),'<p>Scan a code with your phone camera to watch a free 1-minute STAT-RN animation for this '+('chapter' if 'Chapter' in head else 'guide')+'. Each one ends with a test trap.</p>',css='*{font-family:helvetica;font-size:10.5pt;color:#3A4657;margin:0}')
        y=142
        for vid in grp:
            c=C[vid]; url=f'https://www.statrneducation.com/v/{vid}/'
            R=pymupdf.Rect(42,y,570,y+112); p.draw_rect(R,color=LINE,fill=(1,1,1),width=1,radius=0.08)
            Q=pymupdf.Rect(R.x0+10,R.y0+8,R.x0+10+84,R.y0+8+84); qr(p,Q,url)
            ty=Q.y1+3; tw=pymupdf.get_text_length('WATCH',fontname='hebo',fontsize=8)+10; tx=Q.x0+(84-tw)/2
            tri=p.new_shape(); tri.draw_polyline([(tx,ty+1),(tx,ty+8),(tx+6,ty+4.5),(tx,ty+1)]); tri.finish(color=None,fill=RED,closePath=True); tri.commit()
            p.insert_text((tx+10,ty+8),'WATCH',fontname='hebo',fontsize=8,color=RED)
            body=f'<p class="t">{H.escape(c["title"])}</p><p class="b">{H.escape(c["blurb"])}</p>'+(f'<p class="tr"><b>Test trap:</b> {H.escape(c["trap"])}</p>' if c['trap'] else '')+f'<p class="u">statrneducation.com/v/{vid}</p>'
            T=pymupdf.Rect(R.x0+108,R.y0+9,R.x1-12,R.y1-6)
            spare,scale=p.insert_htmlbox(T,body,css=CSS,scale_low=0.75)
            if spare<0: raise SystemExit(f'text overflow {vid}')
            p.insert_link({'kind':pymupdf.LINK_URI,'from':R,'uri':url})
            y+=122
    return made
def stamp(rel, ids, C, head, at=None):
    src=f'{FILES}/{rel}'; o=f'{ORIG}/{rel}'
    if not os.path.exists(o): os.makedirs(os.path.dirname(o),exist_ok=True); shutil.copy2(src,o)
    ids=[i for i in dict.fromkeys(ids) if i in C]
    if not ids: return 0
    doc=pymupdf.open(o); n0=len(doc)
    a = None if at is None else (n0+at if at<0 else at)
    made=add_pages(doc, ids, C, head, a)
    md=doc.metadata; md['keywords']=((md.get('keywords') or '')+' statrn-video-qr').strip(); doc.set_metadata(md)
    tmp=src+'.tmp'; doc.save(tmp,garbage=3,deflate=True); os.replace(tmp,src)
    return len(ids)
if __name__=='__main__':
    C=cards(sys.argv[1]); M=json.load(open(f'{S}/qr/map.json')); only=sys.argv[2:] 
    tot=0; files=0
    for k,c in M.items():
        for ch,ids in c['ch'].items():
            for kind,sub,lab in (('notes','notes','Notes'),('ws','worksheets','Worksheet')):
                rel=f"{c['dir']}/{sub}/"+c[kind].format(n=ch)
                if only and rel not in only: continue
                n=stamp(rel, ids, C, f"{c['course']} · Chapter {ch} {lab} · Videos")
                if n: files+=1; tot+=n
    for rel,ids,head,at in json.load(open(f'{S}/qr/guides.json')) if os.path.exists(f'{S}/qr/guides.json') and not only else []:
        n=stamp(rel, ids, C, head, at); files+=1; tot+=n; print('guide',rel,n)
    print('files',files,'codes',tot,'cards known',len(C))
