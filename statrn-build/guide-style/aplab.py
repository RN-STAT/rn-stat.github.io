"""Match the A&P lab booklets and workbook to the guide style, editing the PDFs in place:
  1. "Lab practical trap" box: navy -> brand red, label pink -> white.
  2. Side tabs: wider, with the label moved inside a 0.25 in printer margin.
Works on the plain (pre video page) copies, then re-adds the video pages. Every page is compared before and after:
any pixel that changed must be inside a trap box or the tab strip."""
import pymupdf, re, os, sys, shutil, json
import numpy as np
S='/tmp/claude-0/s/414127098523/scratchpad'; FILES=f'{S}/src4/STAT-RN-site/files'
NAVY=(15/255,27/255,45/255); RED_OP=b'.7843 .0627 .1804 rg\n'; PINK=b'1 .5412 .6 RG 1 .5412 .6 rg'; WHITE=b'1 1 1 RG 1 1 1 rg'
TOK=re.compile(rb'\s*(?:(%[^\n]*)|(\((?:\\.|[^\\()]|\((?:\\.|[^\\()])*\))*\))|(<<|>>)|(<[0-9A-Fa-f\s]*>)|([\[\]])|(/[^\s/\[\]<>()]*)|([+-]?(?:\d+\.?\d*|\.\d+))|([A-Za-z\'"*]+))',re.S)
def compose(M,C): return (M[0]*C[0]+M[1]*C[2], M[0]*C[1]+M[1]*C[3], M[2]*C[0]+M[3]*C[2], M[2]*C[1]+M[3]*C[3], M[4]*C[0]+M[5]*C[2]+C[4], M[4]*C[1]+M[5]*C[3]+C[5])
def paths(s):
    """Yield (start, end, fill, bbox in top-left page points) for every filled path in a content stream."""
    ctm=(1,0,0,1,0,0); st=[]; fill=None; ops=[]; pts=[]; pstart=None; pos=0; out=[]
    while True:
        m=TOK.match(s,pos)
        if not m: break
        pos=m.end()
        if m.group(7) is not None: ops.append((float(m.group(7)),m.start(7))); continue
        if m.group(8) is None: ops.append((None,m.start())); continue
        op=m.group(8); v=[o[0] for o in ops]
        assert op!=b'BI','inline image'
        T=lambda x,y:(ctm[0]*x+ctm[2]*y+ctm[4], ctm[1]*x+ctm[3]*y+ctm[5])
        if op==b'q': st.append((ctm,fill))
        elif op==b'Q': ctm,fill=st.pop()
        elif op==b'cm': ctm=compose(tuple(v[-6:]),ctm)
        elif op==b'rg': fill=tuple(v[-3:])
        elif op in (b'g',b'k',b'sc',b'scn'): fill=None
        elif op in (b'm',b'l',b'c',b'v',b'y',b're'):
            if pstart is None: pstart=ops[0][1]
            if op==b're': x,y,w,h=v[-4:]; pts+=[T(x,y),T(x+w,y),T(x,y+h),T(x+w,y+h)]
            else: pts+=[T(v[i],v[i+1]) for i in range(0,len(v)-1,2)]
        elif op in (b'f',b'F',b'f*',b'B',b'B*',b'b',b'b*',b'S',b's',b'n'):
            if pts and op in (b'f',b'F',b'f*'):
                xs=[p[0] for p in pts]; ys=[p[1] for p in pts]
                out.append((pstart,m.end(8),fill,(min(xs),792-max(ys),max(xs),792-min(ys))))
            pts=[]; pstart=None
        ops=[]
    return out
def near(a,b,t=1.5): return all(abs(x-y)<t for x,y in zip(a,b))
def retab(s):
    """Rewrite a tab overlay stream with the print-safe geometry."""
    out=[]; dx=None; n=0
    for ln in s.decode('latin1').split('\n'):
        t=ln.split()
        if len(t)==3 and t[2]=='m' and t[0] in ('592','600'): dx=7 if t[0]=='592' else 13; n+=1
        if dx and t and t[-1] in ('m','l') and len(t)==3 and float(t[0])<610: t[0]=f'{float(t[0])-dx:g}'; ln=' '.join(t)
        elif dx and t and t[-1]=='c' and len(t)==7:
            for i in (0,2,4):
                if float(t[i])<610: t[i]=f'{float(t[i])-dx:g}'
            ln=' '.join(t)
        elif len(t)==7 and t[-1]=='cm' and t[:4]==['0','-1','1','0'] and t[4] in ('602.5','606.5'): t[4]='582.5' if t[4]=='602.5' else '584.2'; ln=' '.join(t); dx=None
        out.append(ln)
    return '\n'.join(out).encode('latin1'), n
def fix(src,dst):
    doc=pymupdf.open(src); stats=dict(trap=0,tabs=0,links=0,pages=0); regions={}
    for pno,page in enumerate(doc):
        allow=[]
        cs=page.get_contents()
        # tabs
        for x in cs:
            s=doc.xref_stream(x)
            if b'0 -1 1 0 60' in s and len(s)<6000:
                new,n=retab(s)
                if n: doc.update_stream(x,new); stats['tabs']+=n; allow.append((572,0,612,792))
        for l in page.get_links():
            r=l['from']
            if r.x1>611 and abs(r.x0-586)<0.6: l['from']=pymupdf.Rect(579,r.y0,r.x1,r.y1); page.update_link(l); stats['links']+=1
            elif r.x1>611 and abs(r.x0-594)<0.6: l['from']=pymupdf.Rect(581,r.y0,r.x1,r.y1); page.update_link(l); stats['links']+=1
        # trap boxes
        targets=[]
        for g in page.get_drawings():
            f=g.get('fill'); r=g['rect']
            if f and near(f,NAVY,0.02) and r.width>100 and r.height>30 and 'TRAP' in page.get_text(clip=r).upper().replace(' ','').replace('\n',''):
                targets.append(tuple(r))
        for x in cs:
            s=doc.xref_stream(x); hits=[]
            if not targets or len(s)<6000 and b'0 -1 1 0 60' in s: continue
            for a,b,fill,bb in paths(s):
                for tr in targets:
                    if near(bb,tr) and fill and near(fill,NAVY,0.02): hits.append((a,b,fill,tr))
            if not hits: continue
            for a,b,fill,tr in sorted(hits,reverse=True):
                restore=('%.4g %.4g %.4g rg\n'%fill).encode()
                s=s[:b]+b'\n'+restore+s[b:]; s=s[:a]+RED_OP+s[a:]; stats['trap']+=1; allow.append(tr)
            s=s.replace(PINK,WHITE); doc.update_stream(x,s)
        if allow: regions[pno]=allow; stats['pages']+=1
        assert len([t for t in targets])==len([a for a in allow if a[0]!=572]), ('trap not found in stream',pno,targets)
    doc.save(dst,garbage=3,deflate=True)
    # compare every page before and after
    a=pymupdf.open(src); b=pymupdf.open(dst); bad=[]; changed=0
    for i in range(len(a)):
        pa=a[i].get_pixmap(dpi=72); pb=b[i].get_pixmap(dpi=72)
        A=np.frombuffer(pa.samples,dtype=np.uint8).reshape(pa.h,pa.w,pa.n).astype(int); B=np.frombuffer(pb.samples,dtype=np.uint8).reshape(pb.h,pb.w,pb.n).astype(int)
        d=(np.abs(A-B).max(axis=2)>24)
        if not d.any(): continue
        changed+=1; ok=np.zeros_like(d)
        for (x0,y0,x1,y1) in regions.get(i,[]): ok[max(0,int(y0)-2):int(y1)+3, max(0,int(x0)-2):int(x1)+3]=True
        if (d&~ok).any(): ys,xs=np.where(d&~ok); bad.append((i+1,int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())))
        if a[i].get_text()!=b[i].get_text(): bad.append((i+1,'text changed'))
    return stats,changed,bad
if __name__=='__main__':
    sys.path.insert(0,S+'/qr'); import stamp
    C=stamp.cards(f'{S}/out86/videos/index.html'); VID={r[0]:r for r in json.load(open(f'{S}/qr/guides.json'))}
    for f in ['STAT-RN A&P I Lab Booklet.pdf','STAT-RN A&P II Lab Booklet.pdf','STAT-RN A&P Lab Workbook.pdf']:
        rel='ap-lab/'+f; orig=f'{S}/bk/pdf-orig/{rel}'; keep=f'{S}/bk/pdf-orig-prerestyle/{rel}'; pubkeep=f'{S}/bk/pdf-prerestyle/{rel}'
        for a,b in ((orig,keep),(f'{FILES}/{rel}',pubkeep)):
            if not os.path.exists(b): os.makedirs(os.path.dirname(b),exist_ok=True); shutil.copy2(a,b)
        stats,changed,bad=fix(keep,orig)
        shutil.copy2(orig,f'{FILES}/{rel}'); _,ids,head,at=VID[rel]; n=stamp.stamp(rel,ids,C,head,at)
        new=pymupdf.open(f'{FILES}/{rel}'); old=pymupdf.open(pubkeep)
        same=[i for i in range(min(len(new),len(old))) if new[i].get_text()==old[i].get_text()]
        print(f,'|',stats,'| pages changed',changed,'| outside allowed areas',bad[:5],'| pages',len(old),'->',len(new),'text same on',len(same),'| video codes',n,'| outline same',old.get_toc()==new.get_toc(),'| links',sum(len(p.get_links()) for p in old),'->',sum(len(p.get_links()) for p in new))
