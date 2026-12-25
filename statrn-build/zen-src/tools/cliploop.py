# Home page Zen clips, step 2 of 3 (after clips.js films the frames):
#   python3 cliploop.py <outdir> <W> <H> <fps> <L s> <F s> <scene frames dir> [more scene dirs]
# Seamless loop: each scene shows L s; the last F s of each scene cross-fade into the next, and the last into the first.
# Each scene dir must hold at least (L+F)*fps frames; scene frame j sits at output time k*L - F + j.
import sys,os,glob,numpy as np
from PIL import Image
out,W,H,fps,L,F=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),float(sys.argv[4]),float(sys.argv[5]),float(sys.argv[6]);dirs=sys.argv[7:]
os.makedirs(out,exist_ok=True);Lf,Ff=round(L*fps),round(F*fps);K=len(dirs);N=K*Lf
fl=[sorted(glob.glob(d+'/*.jpg')+glob.glob(d+'/*.png')) for d in dirs]
for k,f in enumerate(fl): assert len(f)>=Lf+Ff,(dirs[k],len(f),Lf+Ff)
cache={}
def get(k,j):
  key=(k,j)
  if key not in cache:
    im=Image.open(fl[k][j]).convert('RGB')
    if im.size!=(W,H): im=im.resize((W,H),Image.LANCZOS)
    cache[key]=np.asarray(im,dtype=np.float32)
    if len(cache)>8: cache.pop(next(iter(cache)))
  return cache[key]
for t in range(N):
  k=t//Lf
  e=(k+1)*Lf-Ff
  if t<e: img=get(k,t-k*Lf+Ff)
  else:
    x=(t-e+1)/Ff;x=x*x*(3-2*x);k2=(k+1)%K;img=get(k,t-k*Lf+Ff)*(1-x)+get(k2,t-(k+1)*Lf+Ff)*x
  Image.fromarray(np.clip(img+.5,0,255).astype(np.uint8)).save(f'{out}/{t:05d}.png',compress_level=1)
print(out,N,'frames')
