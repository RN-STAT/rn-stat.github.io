# Loudness of every sound choice, by ear weighting (Python with numpy and scipy; ffmpeg; Node with Playwright). Run from zen-src.
#   python3 tools/levels.py fix     re-balance: sets T (code sounds and instruments) and TAPE_LV (recordings) in audio.js, then rebuilds the page
#   python3 tools/levels.py [dir]   measure all single sounds, the 12 scenes with and without music and the 6 tracks as they leave the page
# A sound is judged on its audible part: the loudest 30% of its 0.4 s blocks, so birds count when they sing, not in the gaps.
# "low" is the share of the time a choice is almost silent (below -55 LUFS): keep it at 0 for everything but chimes, single drops and piano notes.
# "K" is LUFS (BS.1770), "A" is dBA. K hears deep sounds loudly, A softly; the balance aims at the middle of the two, so neither ear
# weighting puts one choice more than about 4 dB from another. TARGET is that middle at volume 55.
import json,os,re,subprocess,sys,tempfile,wave,shutil
import numpy as np
from scipy.signal import bilinear_zpk,zpk2sos,sosfilt
SR=44100;TARGET=-38.5;TMP=tempfile.mkdtemp(dir=os.environ.get('TMPDIR'));SND='../../statrn-site/zen/snd/';PAGE='../../statrn-site/zen/index.html'
NUDGE={'ocean':.8,'drops':-1.5}  # dB: the sea leads five scenes and comes in waves; the hum under the drops is louder on some chords than on others
KIND="drops rain ocean pad bowls focus stream fire wind chimes piano birds crickets lapping".split()
INST=['inst:piano:220','inst:harp:246.94','inst:flute:293.66','inst:pad:220','inst:bowl:196']
SCENES=['sea cliff','shoreline bench','moonrise meadow','flower hills','jungle beach','golden water','sunset shore','red wall and cat','white house','stone house by the sea','northern lights','fireplace']
def bq(f0,Q,G=None):
    K=np.tan(np.pi*f0/SR);a0=1+K/Q+K*K;a=[1,2*(K*K-1)/a0,(1-K/Q+K*K)/a0]
    if G is None: return [1,-2,1]+a
    V=10**(G/20);B=V**.4996667741545416;return [(V+B*K/Q+K*K)/a0,2*(K*K-V)/a0,(V-B*K/Q+K*K)/a0]+a
KW=np.array([bq(1681.974450955533,.7071752369554196,3.999843853973347),bq(38.13547087602444,.5003270373238773)])
w=2*np.pi;z,p,k=bilinear_zpk([0]*4,[-w*20.598997]*2+[-w*107.65265,-w*737.86223]+[-w*12194.217]*2,(w*12194.217)**2*10**.1,SR);AW=zpk2sos(z,p,k)
dB=lambda v:10*np.log10(max(v,1e-12))
def blocks(x,f):
    y=sosfilt(f,x,axis=0)**2;c=np.vstack([np.zeros(2),np.cumsum(y,0)]);n=int(.4*SR);i=np.arange(0,len(y)-n+1,n//4);return ((c[i+n]-c[i])/n).sum(1)
def top(v): v=np.sort(v)[::-1];return v[:max(1,int(len(v)*.3))].mean()
def loud(x):
    b=blocks(x,KW);g=b[b>1e-7];g=g[g>g.mean()*.1] if len(g) else np.array([1e-12])
    return {'K':dB(top(b))-.691,'A':dB(top(blocks(x,AW))),'I':dB(g.mean())-.691,'pk':2*dB(np.abs(x).max()**2)/2,'low':100*np.mean(b<10**((-55+.691)/10))}
mid=lambda m:.55*m['K']+.45*m['A']
def wav(f):
    q=wave.open(f);return np.frombuffer(q.readframes(q.getnframes()),'<i2').reshape(-1,2)/32768
def render(jobs,secs,out,page=PAGE,**env):
    subprocess.run(['node','tools/rec.js',page,out,str(secs),*jobs],check=True,env={**os.environ,**env})
    return {j:wav(f'{out}/'+re.sub('[: ]','_',j)+'.wav')[SR*4:] for j in jobs}
def fix():
    s=open('audio.js').read();old=json.loads(re.search(r'var TAPE_LV = (\{.*?\});',s).group(1).replace("'",'"'));out={}
    for n,L in sorted(json.load(open(SND+'loops.json')).items()):
        # keep the file's own channels: ffmpeg makes a mono file 3 dB softer when it turns it into stereo, a browser does not
        ch=int(re.search(r'\d',subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=channels','-of','csv=p=0',f'{SND}{n}.m4a'],text=True)).group())
        a=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f'{SND}{n}.m4a','-f','f32le','-ar',str(SR),'-']),'<f4').reshape(-1,ch)[int(L['start']*SR):int(L['end']*SR)]
        if ch==1: a=np.repeat(a,2,1)
        g=10**((TARGET+NUDGE.get(n,0)-mid(loud(a))-20*np.log10(.55**2*.9))/20);pk=np.abs(a).max()*.9;lim=min(1,.75/(g*pk));out[n]=round(float(g*lim),3)
        print(f"{n:11} was {old.get(n)} now {out[n]}{'  (held back by its peaks)' if lim<1 else ''}")
    s=re.sub(r'var TAPE_LV = \{.*?\};',lambda _:'var TAPE_LV = { '+', '.join(f"'{k}': {v}" for k,v in out.items())+' };',s,count=1)
    m=render([f'kind:{k}' for k in KIND]+INST,64,TMP,NOREAL='1')
    for j,x in m.items():
        n=j.split(':')[1];d=TARGET+(NUDGE.get(n,0) if j[0]=='k' else 0)-mid(loud(x));blk=r"(T = \{ drops: [^}]*\})" if j[0]=='k' else r"(T = \{ piano: [^}]*\})"
        b=re.search(blk,s).group(1);v=float(re.search(n+r": ([\d.]+)",b).group(1));s=s.replace(b,re.sub(n+r": [\d.]+",f"{n}: {round(v*10**(d/20),2)}",b));print(f'{j:20} {d:+.1f} dB')
    open('audio.js','w').write(s);subprocess.run([sys.executable,'assemble.py'],check=True)
def table(rows):
    print(f"{'':34}{'K':>7}{'A':>7}{'mid':>7}{'LUFS-I':>8}{'peak':>7}{'low':>6}")
    for j,x in rows.items(): m=loud(x);rows[j]=m;print(f"{j:34}{m['K']:7.1f}{m['A']:7.1f}{mid(m):7.1f}{m['I']:8.1f}{m['pk']:7.1f}{m['low']:5.0f}%")
    for k in 'KAI': v=[m[k] for m in rows.values()];print(f'  spread {k}: {max(v)-min(v):.1f} dB ({min(v):.1f} to {max(v):.1f})')
if __name__=='__main__':
    if sys.argv[1:]==['fix']: fix()
    else:
        o=sys.argv[1] if len(sys.argv)>1 else TMP;st={f'track{i}':[[.1,f'playTrack({i})']] for i in range(6)};json.dump(st,open(TMP+'/st.json','w'))
        print('Single sounds');table(render([f'snd:{k}' for k in KIND if k not in('crickets','lapping')],64,o))
        print('Scenes');table(render([f'scene:{s}{x}' for s in SCENES for x in('',':only')],44,o))
        print('Tracks');table(render([f'x:track{i}' for i in range(6)],44,o,STEPS=TMP+'/st.json'))
    shutil.rmtree(TMP)
