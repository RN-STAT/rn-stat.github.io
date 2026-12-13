"""Refresh the 'devices' shop mockups (laptop + phone) after a product's pages or front cover change.
Finds the old sample page inside each mockup, measures the exact page edges, and puts the new page render there.
Always starts from the saved original mockup, so it is safe to run again."""
import pymupdf, cv2, numpy as np, json, re, os, shutil, sys
S='/tmp/claude-0/s/414127098523/scratchpad/'; R=S+'src4/STAT-RN-site/'
m=json.load(open(R+'assets-map.json'))
c=json.loads(re.search(r'const CATALOG = (\[.*?\]);',open(R+'design/Shop.dc.html').read()).group(1))
PAGE={'disease':7,'pharmguide':5,'ob':38,'peds':21,'priority':10,'ap1':8,'ap2':9,'apwork':8}   # sample page shown, 1-based
COVER={'disease','pharmguide','ob','peds','priority'}   # products whose front cover changed too
def render(doc,i,w):
    p=doc[i]; z=w/p.rect.width; pm=p.get_pixmap(matrix=pymupdf.Matrix(z,z)); a=np.frombuffer(pm.samples,dtype=np.uint8).reshape(pm.h,pm.w,pm.n)[:,:,:3]
    return cv2.cvtColor(a,cv2.COLOR_RGB2BGR)
def locate(mock,doc,i,wr,frac):
    best=None; g=cv2.cvtColor(mock,cv2.COLOR_BGR2GRAY)
    for w in wr:
        t=render(doc,i,w); th=int(t.shape[0]*frac); tg=cv2.cvtColor(t[:th],cv2.COLOR_BGR2GRAY)
        if tg.shape[0]>=g.shape[0] or tg.shape[1]>=g.shape[1]: continue
        r=cv2.matchTemplate(g,tg,cv2.TM_CCOEFF_NORMED); _,v,_,loc=cv2.minMaxLoc(r)
        if best is None or v>best[0]: best=(v,w,loc)
    return best
def edges(mock,lx,ly,w,h,top_by_bg):
    """Exact page edges: columns and rows that differ from the dark frame around the page."""
    H,W=mock.shape[:2]; y0=max(0,ly+int(h*0.3)); y1=min(H-1,ly+int(h*0.55)) if ly+int(h*0.55)<H-30 else min(H-40,ly+int(h*0.3)+40)
    bg=np.median(mock[y0:y1,max(0,lx-7):max(1,lx-3)].reshape(-1,3),axis=0)
    notbg=(np.abs(mock.astype(int)-bg).max(axis=2)>45)
    colfrac=notbg[y0:y1].mean(axis=0)
    xs=[x for x in range(max(0,lx-10),min(W,lx+w+10)) if colfrac[x]>0.5]; x0,x1=min(xs),max(xs)
    top=ly
    if top_by_bg:
        rowfrac=notbg[:,x0+4:x1-4].mean(axis=1); ys=[y for y in range(max(0,ly-10),ly+12) if rowfrac[y]>0.5]; top=min(ys)
    return x0,x1,top,bg
for x in c:
    if x['id'] not in PAGE or (len(sys.argv)>1 and x['id'] not in sys.argv[1:]): continue
    rel=m[x['devices']]; f=R+rel; bk=S+'bk/prev-prerestyle/'+rel.replace('/','_')
    if not os.path.exists(bk): shutil.copy(f,bk)
    mock=cv2.imread(bk); H,W=mock.shape[:2]
    old=pymupdf.open(S+'bk/pdf-prerestyle/'+m[x['file']].split('files/')[-1]); new=pymupdf.open(R+m[x['file']]); i=PAGE[x['id']]-1
    res=mock.copy(); found=[]
    for name,(a0,a1),wr,frac in (('laptop',(0,int(W*0.72)),range(262,290),0.9),('phone',(int(W*0.68),W),range(172,198),0.3)):
        b=locate(mock[:,a0:a1],old,i,wr,frac); assert b and b[0]>0.6,(x['id'],name,b)
        v,w,(lx,ly)=b; lx+=a0; h=round(w*792/612)
        x0,x1,top,bg=edges(mock,lx,ly,w,h,name=='laptop')
        if name=='phone':
            # the phone screen is the bright run between the two dark bezel sides
            band=mock[ly+20:min(H-60,ly+70)]; dark=(band.max(axis=2)<90).mean(axis=0)>0.8
            cx=lx+w//2; l=cx
            while l>0 and not dark[l]: l-=1
            r=cx
            while r<W-1 and not dark[r]: r+=1
            x0,x1=l+1,r-1; bg=np.median(band[:,max(0,l-3):l+1].reshape(-1,3),axis=0)
            assert 170<x1-x0+1<205,(x['id'],'phone width',x1-x0+1)
        pw=x1-x0+1; tn=render(new,i,pw); ph=tn.shape[0]
        hh=min(ph,H-top); reg=res[top:top+hh,x0:x0+pw]
        if name=='laptop': reg[:]=tn[:hh]; found.append((name,round(v,2),'page',(x0,top,pw,hh)))
        else:
            src=mock[top:top+hh,x0:x0+pw].astype(int)
            mask=(np.abs(src-bg).max(axis=2)>45).astype(np.uint8)                  # screen content, not the dark bezel
            mask=cv2.morphologyEx(mask,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
            n,lab,st,_=cv2.connectedComponentsWithStats(mask); k=1+int(np.argmax(st[1:,cv2.CC_STAT_AREA])); mask=(lab==k).astype(np.uint8)
            cs,_=cv2.findContours(mask,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); fill=np.zeros_like(mask); cv2.drawContours(fill,cs,-1,1,-1)
            fill=cv2.erode(fill,np.ones((3,3),np.uint8)); m3=cv2.merge([fill]*3).astype(bool); reg[m3]=tn[:hh][m3]
            found.append((name,round(v,2),'page',(x0,top,pw,hh),'visible',round(float(fill.mean()),2)))
    if x['id'] in COVER:
        # front cover (page 1): on the laptop's left page and at the top of the phone screen
        for name,(a0,a1),wr in (('laptop',(0,int(W*0.5)),range(262,290)),('phone',(int(W*0.68),W),range(172,198))):
            bst=locate(mock[:,a0:a1],old,0,wr,1.0); assert bst and bst[0]>0.6,(x['id'],name,'cover',bst)
            v,w,(lx,ly)=bst; lx+=a0; h=round(w*792/612)
            # exact edges from the cover's red lower band
            red=(mock[:,:,2]>150)&(mock[:,:,1]<70)&(mock[:,:,0]<90)
            r0,r1=ly+int(h*0.72),min(H-1,ly+h+8)
            cols=[c_ for c_ in range(max(0,lx-8),min(W,lx+w+8)) if red[r0:r1,c_].mean()>0.5]; x0,x1=min(cols),max(cols)
            rows=[r_ for r_ in range(r0,r1) if red[r_,x0+3:x1-3].mean()>0.5]; bot=max(rows)
            pw=x1-x0+1; tn=render(new,0,pw); ph=tn.shape[0]; top=bot-ph+1
            assert abs(pw-w)<=4 and abs(top-ly)<=4,(x['id'],name,'cover edges',pw,w,top,ly)
            reg=res[top:top+ph,x0:x0+pw]
            if name=='laptop': reg[:]=tn
            else:
                # keep the phone body (rounded corners, camera notch): pixels that match the bezel color
                bez=np.median(mock[r0:bot,max(0,x0-5):x0-1].reshape(-1,3),axis=0)
                src=mock[top:top+ph,x0:x0+pw].astype(int)
                body=(np.abs(src-bez).max(axis=2)<=10).astype(np.uint8)
                body=cv2.morphologyEx(body,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))   # solid bezel only: drops scattered look-alike pixels in the cover
                n_,lab,st,_=cv2.connectedComponentsWithStats(body,connectivity=8); keep=np.zeros_like(body)
                for k in range(1,n_):
                    xx,yy,ww,hh2,ar=st[k]
                    if ar>=120 and yy<ph*0.2:                           # corners and notch sit in the top fifth
                        comp=(lab==k).astype(np.uint8)
                        if xx>0 and yy>0 and xx+ww<pw:                  # the notch: drop specks of old text stuck to its edge
                            comp=cv2.morphologyEx(comp,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
                        keep|=comp
                keep=cv2.dilate(keep,np.ones((3,3),np.uint8))
                m3=cv2.merge([1-keep]*3).astype(bool); reg[m3]=tn[m3]
            found.append((name,'cover',round(v,2),(x0,top,pw,ph)))
    cv2.imwrite(f,res,[cv2.IMWRITE_JPEG_QUALITY,90]); print(x['id'],found)
