# Home page Zen clips: how much of the picture moves.
# motion.py <video or dir> [gap_s=0.5] [thr=10] [fps] : mean % of pixels whose luma changes by > thr between frames gap_s apart
import sys,os,subprocess,numpy as np,glob
from PIL import Image
src=sys.argv[1];gap=float(sys.argv[2]) if len(sys.argv)>2 else .5;thr=float(sys.argv[3]) if len(sys.argv)>3 else 10
def lum(a):return a[...,0]*.299+a[...,1]*.587+a[...,2]*.114
if os.path.isdir(src):
  fps=float(sys.argv[4]) if len(sys.argv)>4 else 30
  fr=[lum(np.asarray(Image.open(f).convert('RGB'),dtype=np.float32)) for f in sorted(glob.glob(src+'/*.jpg'))]
else:
  pr=subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height,r_frame_rate','-of','csv=p=0',src],text=True).strip().split(',')
  w,h=int(pr[0]),int(pr[1]);n,d=pr[2].split('/');fps=float(n)/float(d)
  raw=subprocess.check_output(['ffmpeg','-v','error','-i',src,'-f','rawvideo','-pix_fmt','rgb24','-'])
  a=np.frombuffer(raw,np.uint8).reshape(-1,h,w,3).astype(np.float32);fr=[lum(x) for x in a]
g=max(1,round(gap*fps));v=[(np.abs(fr[i+g]-fr[i])>thr).mean()*100 for i in range(0,len(fr)-g)]
print(f'{os.path.basename(src.rstrip("/"))}: {np.mean(v):.2f}% changed (gap {gap}s thr {thr}, {len(fr)} frames @ {fps:g})')
