# Run from zen-src: python3 tools/reclevel.py   Matches each recording to the ear-weighted loudness of the code sounds (about -48.5 dBA at volume 55, measured with rec.js and ana.py) and writes TAPE_LV in audio.js.
import json,re,subprocess,numpy as np
S='../../statrn-site/zen/snd/';db=lambda x:20*np.log10(max(x,1e-7));VOL55=db(.55**2*.9);out={}
for n,L in sorted(json.load(open(S+'loops.json')).items()):
    a=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f'{S}{n}.m4a','-f','f32le','-ar','44100','-ac','2','-']),'<f4').reshape(-1,2)
    a=a[int(L['start']*44100):int(L['end']*44100)];m=a.mean(1);rms=np.sqrt((a**2).mean());N=8192
    P=(np.abs(np.fft.rfft(m[:len(m)//N*N].reshape(-1,N)*np.hanning(N),axis=1))**2).mean(0);f=np.maximum(np.fft.rfftfreq(N,1/44100),1)
    A=(12194**2*f**4)/((f**2+20.6**2)*np.sqrt((f**2+107.7**2)*(f**2+737.9**2))*(f**2+12194**2))*1.2589
    r=db(rms)+VOL55;ph=db(np.sqrt((P*A**2).sum()/P.sum()))+r
    d=min(-32-r,-48.5-ph);g=10**(d/20);pk=np.abs(a).max()*g*.9;g*=min(1,.7/pk);out[n]=round(float(g),3)
    print(f"{n:11} len {len(a)/44100:6.1f}s rms {db(rms):6.1f} dBA {ph-VOL55:6.1f} -> gain {g:.3f}  dBA at 55% {ph+db(g):6.1f}  peak at 100% {min(pk,.7):.2f}")
s=open('audio.js').read();s=re.sub(r'var TAPE_LV = \{.*?\};',lambda _:'var TAPE_LV = { '+', '.join(f"'{k}': {v}" for k,v in out.items())+' };',s,count=1);open('audio.js','w').write(s)
