import numpy as np,sys,wave
db=lambda x:20*np.log10(max(x,1e-7))
print(f"{'file':34}{'rms':>7}{'peak':>7}{'crest':>6}{'p5-50ms':>8}{'gap>1s':>7}{'>3k tone':>9}{'hf%':>5}{'click':>6}{'swell':>6}")
for f in sys.argv[1:]:
    w=wave.open(f);a=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768;a=a[44100*4:];m=a.mean(1);sr=44100
    rms=np.sqrt((a**2).mean());pk=np.abs(a).max()
    n=2205;e=np.sqrt((m[:len(m)//n*n].reshape(-1,n)**2).mean(1))
    q=e<rms*10**(-30/20);g=c=0
    for v in q: c=c+1 if v else 0; g=max(g,c)
    N=8192;S=np.abs(np.fft.rfft(m[:len(m)//N*N].reshape(-1,N)*np.hanning(N),axis=1))**2;P=S.mean(0);fr=np.fft.rfftfreq(N,1/sr);tot=P.sum()
    h=fr>3000;md=np.array([np.median(P[max(0,i-40):i+41]) for i in np.where(h)[0]]);tone=10*np.log10((P[h]/np.maximum(md,1e-12)).max());lvl=10*np.log10(max(P[h].max()/P.max(),1e-9))
    A=lambda f:(12194**2*f**4)/((f**2+20.6**2)*np.sqrt((f**2+107.7**2)*(f**2+737.9**2))*(f**2+12194**2))*1.2589
    aw=db(np.sqrt((P*A(np.maximum(fr,1))**2).sum()/tot))+db(rms)
    HP=1/np.sqrt(1+(350/np.maximum(fr,1))**8)
    phone=db(np.sqrt((P*(A(np.maximum(fr,1))*HP)**2).sum()/tot))+db(rms)
    cen=(P*fr).sum()/tot
    d2=np.abs(np.diff(m,2));clk=(d2>12*np.sqrt((d2**2).mean())).sum()
    # periodic swell: strongest autocorrelation of slow envelope between 3 and 25 s
    s=e[:len(e)//4*4].reshape(-1,4).mean(1);s=s-s.mean();ac=np.correlate(s,s,'full')[len(s)-1:];ac/=ac[0]+1e-12;k=ac[15:min(125,len(ac)//2)];sw=k.max() if len(k) else 0
    print(f"{f.split('/')[-1][:-4]:34}{db(rms):7.1f}{db(pk):7.1f}{db(pk)-db(rms):6.1f}{db(np.percentile(e,5)):8.1f}{g*.05:7.2f}{(f'{tone:.0f}/{lvl:.0f}'):>9}{100*P[h].sum()/tot:5.1f}{clk:6d}{sw:6.2f} dBA{aw:6.1f} cen{cen:5.0f} phone {phone:.1f}")
