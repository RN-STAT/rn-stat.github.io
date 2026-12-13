"""Put the new front cover into the 'devices' shop mockups (laptop + phone) of the products that are not on sale yet.
Same method as mockups.py, but these products have no PDF, so it works from the cover pictures:
finds the old cover inside the mockup, measures its exact edges from the red lower band, and pastes the new cover there.
Always starts from the saved original mockup (bk/shop-presoon), so it is safe to run again. Run sooncovers.py first."""
import cv2, numpy as np, json, re, os, shutil, sys
S='/tmp/claude-0/s/414127098523/scratchpad/'; R=S+'src4/STAT-RN-site/'; BK=S+'bk/shop-presoon/'
IDS=['pocket','templates','dose','ecg']
m=json.load(open(R+'assets-map.json'))
c=json.loads(re.search(r'const CATALOG = (\[.*?\]);',open(R+'design/Shop.dc.html').read()).group(1))
def fit(img,w): return cv2.resize(img,(w,round(img.shape[0]*w/img.shape[1])),interpolation=cv2.INTER_AREA)
def locate(area,old,wr):
    best=None; g=cv2.cvtColor(area,cv2.COLOR_BGR2GRAY)
    for w in wr:
        tg=cv2.cvtColor(fit(old,w),cv2.COLOR_BGR2GRAY)
        if tg.shape[0]>=g.shape[0] or tg.shape[1]>=g.shape[1]: continue
        r=cv2.matchTemplate(g,tg,cv2.TM_CCOEFF_NORMED); _,v,_,loc=cv2.minMaxLoc(r)
        if best is None or v>best[0]: best=(v,w,loc)
    return best
for x in c:
    if x['id'] not in IDS or (len(sys.argv)>1 and x['id'] not in sys.argv[1:]): continue
    rel=m[x['devices']]; f=R+rel; bk=BK+os.path.basename(rel)
    if not os.path.exists(bk): shutil.copy(f,bk)
    old=cv2.imread(BK+os.path.basename(m[x['cover']])); new=cv2.imread(R+m[x['cover']]); assert old is not None and new is not None
    mock=cv2.imread(bk); H,W=mock.shape[:2]; res=mock.copy(); found=[]
    for name,(a0,a1),wr in (('laptop',(0,int(W*0.5)),range(150,300)),('phone',(int(W*0.68),W),range(140,205))):
        bst=locate(mock[:,a0:a1],old,wr); assert bst and bst[0]>0.6,(x['id'],name,'cover',bst)
        v,w,(lx,ly)=bst; lx+=a0; h=round(w*old.shape[0]/old.shape[1])
        red=(mock[:,:,2]>150)&(mock[:,:,1]<70)&(mock[:,:,0]<90)                        # the cover's red lower band
        r0,r1=ly+int(h*0.75),min(H-1,ly+h+8)
        cols=[c_ for c_ in range(max(0,lx-8),min(W,lx+w+8)) if red[r0:r1,c_].mean()>0.5]; x0,x1=min(cols),max(cols)
        rows=[r_ for r_ in range(r0,r1) if red[r_,x0+3:x1-3].mean()>0.5]; bot=max(rows)
        pw=x1-x0+1; tn=fit(new,pw); ph=tn.shape[0]; top=bot-ph+1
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
                if ar>=120 and yy<ph*0.2:                                              # corners and notch sit in the top fifth
                    comp=(lab==k).astype(np.uint8)
                    if xx>0 and yy>0 and xx+ww<pw:                                     # the notch: drop specks of old text stuck to its edge
                        comp=cv2.morphologyEx(comp,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
                    keep|=comp
            keep=cv2.dilate(keep,np.ones((3,3),np.uint8))
            m3=cv2.merge([1-keep]*3).astype(bool); reg[m3]=tn[m3]
        found.append((name,'cover',round(v,2),(x0,top,pw,ph)))
    cv2.imwrite(f,res,[cv2.IMWRITE_JPEG_QUALITY,90]); print(x['id'],os.path.basename(rel),found)
