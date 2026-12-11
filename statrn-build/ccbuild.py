import re,sys
D='src4/STAT-RN-site/design/'
EL=r'<(?:rect|polygon|path|circle|text|ellipse|line|polyline)\b[^>]*>(?:[^<]*</(?:rect|polygon|path|circle|text|ellipse|line|polyline)>)?'

def monitor(svgtag):
    tag=re.sub(r'aria-label="[^"]*"','aria-label="A bedside patient monitor shows a normal heart rhythm: heart rate 78, oxygen 98 percent, blood pressure 118 over 76, respirations 16. The patient is stable."',svgtag)
    ecg=[]
    x=78
    while x<168:
        ecg+= [f"{x},72",f"{x+6},72",f"{x+8},69",f"{x+10},72",f"{x+13},72",f"{x+14},74",f"{x+16},56",f"{x+18},79",f"{x+20},72",f"{x+25},72",f"{x+28},67",f"{x+32},72"]
        x+=34
    ecg=' '.join(ecg)
    pl=[];x=78
    while x<168:
        pl+=[f"{x},118",f"{x+5},104",f"{x+9},108",f"{x+12},106",f"{x+20},116",f"{x+26},118"];x+=26
    pl=' '.join(pl)
    rr="M78 150 C88 138 98 138 108 150 S128 162 138 150 S158 138 168 150"
    sweep=lambda i,d:f'<clipPath id="ccsw{i}"><rect x="76" y="{d[0]}" width="0" height="{d[1]}"><animate attributeName="width" from="0" to="94" dur="{d[2]}s" repeatCount="indefinite"/></rect></clipPath>'
    return tag+f'''<style>.hb{{animation:cchb 0.77s ease-out infinite}}@keyframes cchb{{0%,100%{{opacity:1}}50%{{opacity:0.25}}}}@media (prefers-reduced-motion: reduce){{.hb{{animation:none}}}}</style>
<defs>{sweep(1,(50,34,2.3))}{sweep(2,(98,24,2.3))}{sweep(3,(134,26,4))}</defs>
<ellipse cx="165" cy="278" rx="120" ry="7" fill="#0F1B2D" opacity="0.08"></ellipse>
<rect x="160" y="178" width="10" height="72" rx="3" fill="#8A93A3"></rect>
<path d="M112 256 H218" stroke="#5B6472" stroke-width="8" stroke-linecap="round"></path>
<circle cx="116" cy="266" r="8" fill="#0F1B2D"></circle><circle cx="116" cy="266" r="3" fill="#D5DBE3"></circle>
<circle cx="165" cy="266" r="8" fill="#0F1B2D"></circle><circle cx="165" cy="266" r="3" fill="#D5DBE3"></circle>
<circle cx="214" cy="266" r="8" fill="#0F1B2D"></circle><circle cx="214" cy="266" r="3" fill="#D5DBE3"></circle>
<rect x="60" y="28" width="210" height="154" rx="12" fill="#3A4556"></rect>
<rect x="70" y="38" width="190" height="134" rx="5" fill="#0F1B2D"></rect>
<text x="78" y="48" font-family="Space Grotesk, sans-serif" font-size="7" font-weight="700" fill="#5FD39A">II  NSR</text>
<polyline points="{ecg}" fill="none" stroke="#5FD39A" stroke-opacity="0.18" stroke-width="1.6" stroke-linejoin="round"></polyline>
<polyline clip-path="url(#ccsw1)" points="{ecg}" fill="none" stroke="#5FD39A" stroke-width="1.8" stroke-linejoin="round"></polyline>
<text x="78" y="98" font-family="Space Grotesk, sans-serif" font-size="6" font-weight="700" fill="#4FC3F7">Pleth</text>
<polyline points="{pl}" fill="none" stroke="#4FC3F7" stroke-opacity="0.18" stroke-width="1.6"></polyline>
<polyline clip-path="url(#ccsw2)" points="{pl}" fill="none" stroke="#4FC3F7" stroke-width="1.8"></polyline>
<text x="78" y="134" font-family="Space Grotesk, sans-serif" font-size="6" font-weight="700" fill="#FFE58A">Resp</text>
<path d="{rr}" fill="none" stroke="#FFE58A" stroke-opacity="0.18" stroke-width="1.6"></path>
<path clip-path="url(#ccsw3)" d="{rr}" fill="none" stroke="#FFE58A" stroke-width="1.8"></path>
<line x1="176" y1="42" x2="176" y2="168" stroke="#22334A" stroke-width="1"></line>
<text x="182" y="52" font-family="Space Grotesk, sans-serif" font-size="7" font-weight="700" fill="#5FD39A">HR</text>
<path class="hb" d="M214 47 c-2 -3 -6 -1 -4 2 l4 4 l4 -4 c2 -3 -2 -5 -4 -2 z" fill="#5FD39A"></path>
<text x="254" y="80" text-anchor="end" font-family="Space Grotesk, sans-serif" font-size="28" font-weight="700" fill="#5FD39A">78</text>
<text x="182" y="98" font-family="Space Grotesk, sans-serif" font-size="7" font-weight="700" fill="#4FC3F7">SpO₂ %</text>
<text x="254" y="120" text-anchor="end" font-family="Space Grotesk, sans-serif" font-size="22" font-weight="700" fill="#4FC3F7">98</text>
<text x="182" y="134" font-family="Space Grotesk, sans-serif" font-size="6.5" font-weight="700" fill="#FFFFFF">NIBP</text>
<text x="254" y="148" text-anchor="end" font-family="Space Grotesk, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF">118/76</text>
<text x="182" y="164" font-family="Space Grotesk, sans-serif" font-size="6.5" font-weight="700" fill="#FFE58A">RR</text>
<text x="254" y="165" text-anchor="end" font-family="Space Grotesk, sans-serif" font-size="11" font-weight="700" fill="#FFE58A">16</text>
<circle cx="250" cy="176" r="2.2" fill="#5FD39A"></circle>
</svg>'''

def code(svg0):
    tag=re.match(r'<svg[^>]*>',svg0).group(0)
    tag=re.sub(r'aria-label="[^"]*"','aria-label="Code blue! A student nurse sprints with the crash cart, holding a saline flush and shouting, Flush? The defibrillator shows ventricular fibrillation. Select the defibrillator to silence the alarm."',tag)
    body=svg0[len(tag):-len('</svg>')]
    style=re.search(r'<style>.*?</style>',body,re.S).group(0)
    body=body.replace(style,'')
    i=body.index('<path d="M60 170')
    i=body.rfind('<g>',0,i)
    cart=body[:i]
    rest=body[i:]
    # nurse group = from i to the '<g aria-hidden' (flush)
    j=rest.index('<g aria-hidden="true">')
    nurse=rest[:j]; flush=rest[j:]
    assert nurse.startswith('<g>'), nurse[:40]
    nurse=nurse[3:]
    nurse=nurse[:nurse.rstrip().rfind('</g>')]
    els=re.findall(EL,nurse)
    legs=els[:7]; upper=els[7:]
    bubble=[e for e in upper if 'M110 16' in e or 'Flush?!' in e]
    upper=[e for e in upper if e not in bubble]
    for e in legs: assert ('M60 170' in e or 'M85 186' in e or 'M58 255' in e or 'Q54 256' in e or 'Q86 256' in e or 'y="267"' in e), e
    ellipse=re.search(r'<ellipse cx="180" cy="278"[^>]*>(?:</ellipse>)?',cart).group(0)
    cart=cart.replace(ellipse,'')
    pants='#172E6E'
    def leg(d): return f'<path d="{d}" fill="none" stroke="{pants}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"></path>'
    def shoe(x,y,r): return f'<ellipse cx="{x}" cy="{y}" rx="13" ry="6" fill="#FFFFFF" stroke="#C9D1DC" stroke-width="1.5" transform="rotate({r} {x} {y})"></ellipse>'
    poseA=leg("M80 172 L62 210 L40 226")+shoe(34,228,-35)+leg("M94 172 L114 212 L110 254")+shoe(118,260,0)
    poseB=leg("M94 172 L104 214 L84 240")+shoe(78,244,-30)+leg("M80 172 L76 214 L72 254")+shoe(80,260,0)
    defib=('<rect x="160" y="52" width="140" height="60" rx="10" fill="#FFFFFF" fill-opacity="0" style="cursor: pointer" role="button" tabindex="0" aria-label="Silence the alarm" onClick="{{silence}}"></rect>')
    css=style.replace('</style>','')+'.run{animation:ccbob 0.36s ease-in-out infinite}.pa{animation:ccpa 0.36s steps(1) infinite}.pb{animation:ccpb 0.36s steps(1) infinite}.spd{animation:ccspd 0.5s linear infinite}@keyframes ccbob{50%{transform:translateY(-3px)}}@keyframes ccpa{50%{opacity:0}}@keyframes ccpb{0%{opacity:0}50%{opacity:1}}@keyframes ccspd{from{transform:translateX(12px);opacity:0.9}to{transform:translateX(-14px);opacity:0}}@media (prefers-reduced-motion: reduce){.run,.pa,.pb,.spd{animation:none}.pb{opacity:0}}</style>'
    speed=''.join(f'<path class="spd" d="M{x} {y} h{w}" stroke="#8A93A3" stroke-width="3" stroke-linecap="round" style="animation-delay:{dl}s"></path>' for x,y,w,dl in [(4,110,22,0),(10,150,16,0.15),(2,195,24,0.3),(14,240,14,0.1)])
    return (tag+css+'<ellipse cx="170" cy="278" rx="150" ry="7" fill="#0F1B2D" opacity="0.08"></ellipse>'+speed+
        '<g class="run">'+cart+'<g class="pa">'+poseA+'</g><g class="pb">'+poseB+'</g>'+
        '<g transform="rotate(12 86 172)">'+''.join(upper)+flush+'</g></g>'+''.join(bubble)+defib+'</svg>')

def fills(prev,cur,lvl):
    pe=set(re.findall(EL,prev))
    out=[];k=0
    def rep(m):
        nonlocal k
        e=m.group(0)
        if e in pe or e.startswith('<text'): return e
        mx=re.search(r' (?:x|cx|x1)="([\d.]+)"',e); my=re.search(r' (?:y|cy|y1)="([\d.]+)"',e)
        if not mx or not my: return e
        if not (150<=float(mx.group(1))<=300 and 140<=float(my.group(1))<=262): return e
        d=min(k*0.09,2.4);k+=1
        if ' class="' in e: return e
        return e.replace(' ',f' class="ccf" style="animation-delay:{d:.2f}s" ',1)
    body=re.sub(EL,rep,cur)
    css='<style>.ccf{animation:ccfill 0.5s ease-out both;transform-box:fill-box}@keyframes ccfill{from{opacity:0;transform:translateY(-8px)}}@media (prefers-reduced-motion: reduce){.ccf{animation:none}}</style>'
    t=re.match(r'<svg[^>]*>',body).group(0)
    return t+css+body[len(t):],k

for name in ['Shop','Cart']:
    p=D+name+'.dc.html';t=open(p).read()
    svgs={}
    for m in re.finditer(r'(<sc-if value="\{\{cc(\d)\}\}"[^>]*>)(<svg[\s\S]*?</svg>)(</sc-if>)',t): svgs[m.group(2)]=m
    assert sorted(svgs)==list('012345'),svgs.keys()
    s=lambda k:svgs[k].group(3)
    new={}
    new['0']=monitor(re.match(r'<svg[^>]*>',s('0')).group(0))
    prev=s('0')
    for k in '1234':
        new[k],n=fills(prev,s(k),k); print(name,k,'new els',n); prev=s(k)
    new['5']=s('5')
    codesvg=code(s('0'))
    # rebuild
    out=t
    for k in '012345':
        out=out.replace(svgs[k].group(0),svgs[k].group(1)+new[k]+svgs[k].group(4),1)
    w0=svgs['0'].group(1)
    out=out.replace(w0, '<sc-if value="{{ccCode}}" hint-placeholder-val="{{ false }}">'+codesvg+'</sc-if>'+w0,1)
    # logic
    def must(a,b):
        global out
        assert out.count(a)==1,(name,a[:60],out.count(a)); out=out.replace(a,b)
    must("        const t0 = ctx.currentTime + 0.02;\n        for (let i = 0; i < 6; i++) {","        const t0 = ctx.currentTime + 0.02;\n        window.__statrnCodeOsc = [];\n        for (let i = 0; i < 11; i++) {")
    must("o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.27);","o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.27); window.__statrnCodeOsc.push(o);")
    must("      } catch (e) {}\n    };\n","      } catch (e) {}\n    };\n    const silence = () => { try { (window.__statrnCodeOsc || []).forEach((o) => { try { o.stop(); } catch (e) {} }); window.__statrnCodeOsc = []; } catch (e) {} this.setState({ ccMuted: true }); };\n    const startCode = () => { this.setState({ ccCode: true, ccMuted: false }); clearTimeout(window.__statrnCodeT); window.__statrnCodeT = setTimeout(() => this.setState({ ccCode: false }), 3000); };\n    const code = !!st.ccCode;\n")
    must("const ccLevel = cart.includes('b-all') ? 5 : nProd === 0 ? 0 : nProd <= 2 ? 1 : nProd <= 5 ? 2 : nProd <= 9 ? 3 : 4;",
         "const ccLevel = nProd === 0 ? 0 : (cart.includes('b-all') || nProd >= CATALOG.length) ? 5 : Math.max(1, Math.min(4, Math.ceil(nProd * 4 / CATALOG.length)));")
    must("cc0: ccLevel === 0, cc1: ccLevel === 1, cc2: ccLevel === 2, cc3: ccLevel === 3, cc4: ccLevel === 4, cc5: ccLevel === 5,",
         "ccCode: code, silence, cc0: !code && ccLevel === 0, cc1: !code && ccLevel === 1, cc2: !code && ccLevel === 2, cc3: !code && ccLevel === 3, cc4: !code && ccLevel === 4, cc5: !code && ccLevel === 5,")
    must("ccLine: ccLevel === 0 ? 'Code blue! Your crash cart is empty. Stock it up.'",
         "ccLine: code ? (st.ccMuted ? 'Alarm silenced. Now restock that cart!' : 'Code blue! Tap the defib to silence the alarm.') : ccLevel === 0 ? 'Patient stable. Your crash cart is empty. Stock it up.'")
    n=out.count("codeBlue(); }")
    assert n>=1,name
    out=out.replace("codeBlue(); }","codeBlue(); startCode(); }")
    print(name,'remove handlers',n)
    open(p,'w').write(out)
