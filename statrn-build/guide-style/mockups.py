"""Refresh the 'devices' shop mockups for the restyled guides: find the old sample page inside each mockup and put the new page in the same spot."""
import pymupdf, cv2, numpy as np, json, re, os, shutil, sys
S='/tmp/claude-0/s/414127098523/scratchpad/'; R=S+'src4/STAT-RN-site/'
m=json.load(open(R+'assets-map.json'))
c=json.loads(re.search(r'const CATALOG = (\[.*?\]);',open(R+'design/Shop.dc.html').read()).group(1))
PAGE={'disease':7,'pharmguide':5,'ob':38,'peds':21,'priority':10}   # the sample page, 1-based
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
out=[]
for x in c:
    if x['id'] not in PAGE: continue
    f=R+m[x['devices']]; bk=S+'bk/prev-prerestyle/'+m[x['devices']].replace('/','_')
    if not os.path.exists(bk): shutil.copy(f,bk)
    mock=cv2.imread(bk); H,W=mock.shape[:2]
    old=pymupdf.open(S+'bk/pdf-prerestyle/'+m[x['file']].split('files/')[-1]); new=pymupdf.open(R+m[x['file']]); i=PAGE[x['id']]-1
    res=mock.copy(); found=[]
    # laptop (big page, left two thirds) then phone (small page, right third)
    for name,(x0,x1),wr,frac in (('laptop',(0,int(W*0.72)),range(240,340,1),0.9),('phone',(int(W*0.68),W),range(150,240,1),0.3)):
        sub=mock[:,x0:x1]; b=locate(sub,old,i,wr,frac)
        if not b or b[0]<0.55: found.append((name,'not found',b and round(b[0],2))); continue
        v,w,(lx,ly)=b; lx+=x0
        to=render(old,i,w); tn=render(new,i,w)
        hh=min(to.shape[0],H-ly); ww=min(to.shape[1],W-lx)
        reg=res[ly:ly+hh,lx:lx+ww]; o=to[:hh,:ww]; n=tn[:hh,:ww]
        diff=np.abs(reg.astype(int)-o.astype(int)).max(axis=2).astype(np.uint8)
        mask=(cv2.blur(diff,(5,5))<60).astype(np.uint8)          # where the mockup really shows the page
        mask=cv2.erode(mask,np.ones((3,3),np.uint8)); mask=cv2.morphologyEx(mask,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
        # keep only the big connected page area
        nlab,lab,stats,_=cv2.connectedComponentsWithStats(mask); 
        if nlab>1:
            k=1+int(np.argmax(stats[1:,cv2.CC_STAT_AREA])); mask=(lab==k).astype(np.uint8)
        mask3=cv2.merge([mask]*3).astype(bool)
        reg[mask3]=n[mask3]; found.append((name,round(v,2),w,(lx,ly),round(mask.mean(),2)))
    cv2.imwrite(f,res,[cv2.IMWRITE_JPEG_QUALITY,90]); out.append(m[x['devices']]); print(x['id'],found)
print('written',out)
