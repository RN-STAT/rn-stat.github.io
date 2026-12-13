"""Put the restyled guides in place (scratch source tree only): published cover kept, video pages re-added."""
import pymupdf, shutil, os, sys, json
S='/tmp/claude-0/s/414127098523/scratchpad'; FILES=f'{S}/src4/STAT-RN-site/files'
sys.path.insert(0, S+'/qr'); import stamp
G=[('dg','disease/STAT-RN Disease Survival Guide.pdf'),('pg','pharm/STAT-RN Pharm Survival Guide.pdf'),('ob','ob/STAT-RN OB Survival Guide.pdf'),('peds','peds/STAT-RN Peds Survival Guide.pdf'),('nclex','nclex/STAT-RN Priority Guide for the NCLEX-RN.pdf')]
C=stamp.cards(f'{S}/out86/videos/index.html'); VID={r[0]:r for r in json.load(open(f'{S}/qr/guides.json'))}
for d,rel in G:
    pub=f'{S}/bk/pdf-prerestyle/{rel}'; assert os.path.exists(pub), pub
    a=pymupdf.open(pub); b=pymupdf.open(f'{S}/{d}/restyle-final.pdf')
    toc=b.get_toc(False); b.delete_page(0); b.insert_pdf(a,from_page=0,to_page=0,start_at=0); b.set_toc(toc)
    md=dict(a.metadata); md['keywords']=(md.get('keywords') or '').replace('statrn-video-qr','').strip(); b.set_metadata(md)
    orig=f'{S}/bk/pdf-orig/{rel}'
    if os.path.exists(orig):
        old=f'{S}/bk/pdf-orig-prerestyle/{rel}'
        if not os.path.exists(old): os.makedirs(os.path.dirname(old),exist_ok=True); shutil.copy2(orig,old)
    os.makedirs(os.path.dirname(orig),exist_ok=True)
    b.save(orig,garbage=3,deflate=True); shutil.copy2(orig,f'{FILES}/{rel}')
    n=0
    if rel in VID:
        _,ids,head,at=VID[rel]; n=stamp.stamp(rel,ids,C,head,at)
    f=pymupdf.open(f'{FILES}/{rel}')
    ta=[(l,t) for l,t,p in a.get_toc()]; tf=[(l,t) for l,t,p in f.get_toc()]
    uri=lambda doc: sum(1 for p in doc for l in p.get_links() if l.get('uri'))
    goto=lambda doc: sum(1 for p in doc for l in p.get_links() if l.get('kind')==pymupdf.LINK_GOTO)
    print(d,'pages',len(a),'->',len(f),'| video codes',n,'| outline same titles',ta==tf,len(tf),'| inside links',goto(a),'->',goto(f),'| web links',uri(a),'->',uri(f),'| MB',round(os.path.getsize(pub)/1e6,1),'->',round(os.path.getsize(f'{FILES}/{rel}')/1e6,1),'| title',f.metadata.get('title'))
