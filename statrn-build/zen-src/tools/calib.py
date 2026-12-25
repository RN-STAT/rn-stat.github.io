# Run from zen-src: python3 tools/calib.py 1   (re-balances the loudness table T in audio.js; writes next.html and an/, both temporary)
import subprocess,re,sys
H='next.html'
K="drops rain ocean pad bowls focus stream fire wind chimes piano birds gulls crickets lapping".split();I=[('piano',220),('harp',246.94),('flute',293.66),('pad',196),('bowl',196)]
for it in range(int(sys.argv[1])):
    subprocess.run('python3 assemble.py next.html; rm -rf an',shell=True)
    ps=[subprocess.Popen(['node','tools/rec.js',H,'an','30',*j]) for j in ([f'kind:{k}' for k in K]+[f'inst:{a}:{b}' for a,b in I],)];[p.wait() for p in ps]
    r=subprocess.run('python3 tools/ana.py an/*.wav',shell=True,capture_output=True,text=True).stdout;print(r)
    s=open('audio.js').read()
    for l in r.splitlines()[1:]:
        w=l.split();n,rms,ph=w[0],float(w[1]),float(w[-1]);k=n.split('_')[1];d=(-50-ph)*.7;d=max(-39-rms,min(-35.5-rms,d))
        if k=='gulls' or abs(d)<.5: continue
        blk=r"(T = \{ drops: [^}]*\})" if n.startswith('kind') else r"(T = \{ piano: [^}]*\})"
        b=re.search(blk,s).group(1);v=float(re.search(k+r": ([\d.]+)",b).group(1));s=s.replace(b,re.sub(k+r": [\d.]+",f"{k}: {round(v*10**(d/20),2)}",b))
    open('audio.js','w').write(s)
subprocess.run('python3 assemble.py next.html',shell=True)
