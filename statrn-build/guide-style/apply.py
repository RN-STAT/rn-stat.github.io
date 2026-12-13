"""Patch a guide's gen.py to use gstyle (color code, lead-ins, QR slot). Always starts from gen.pre-restyle.py."""
import sys, os, re, shutil
S = '/tmp/claude-0/s/414127098523/scratchpad'
GREEN_KEY = {
 'dg': 'findings you expect with the condition, and normal or goal values.',
 'ob': 'findings you expect with the topic, and normal or goal values.',
 'peds': 'findings you expect with the condition, and normal or goal values.',
 'pg': 'therapeutic levels and normal or goal lab values.',
 'nclex': 'normal values you must know cold.',
}
def once(t, a, b, n=1, what=''):
    c = t.count(a)
    assert c == n, f'{what or a[:50]!r}: found {c}, want {n}'
    return t.replace(a, b)
for g in sys.argv[1:]:
    p = f'{S}/{g}/gen.py'; bk = f'{S}/{g}/gen.pre-restyle.py'
    if not os.path.exists(bk): shutil.copy2(p, bk)
    t = open(bk).read()
    t = once(t, "E = html.escape\n", f"E = html.escape\nsys.path.insert(0, '{S}/gstyle'); import gstyle as G\nGUIDE = '{g}'\n")
    t = once(t, "\ndef foot(n, label):\n", "\nBASE += G.CSS\n\ndef foot(n, label):\n")
    t = once(t, """return f'<div class="foot">{LOGO}<span>{E(label)}</span><span>{n}</span></div>'""",
             """return f'<div class="foot"><span class="fl">{LOGO}<span class="site">statrneducation.com</span></span><span>{E(label)}</span><span class="pn">{n}</span></div>'""")
    t = once(t, """    return f'<{tag}>' + ''.join(f'<li>{E(x)}</li>' for x in xs) + f'</{tag}>'""", "    return G.lis(xs, tag)")
    t = once(t, """''.join(f'<tr><td>{E(x["label"])}</td><td>{E(x["value"])}</td></tr>' for x in d['numbers'])""", "''.join(G.row(x) for x in d['numbers'])")
    # teach / quick practice: neutral (blue now means nursing priority)
    assert t.count('<div class="box blue">') == 2, g
    t = t.replace('<div class="box blue">', '<div class="box">')
    # look for = expected findings (disease, OB, peds)
    if g in ('dg', 'ob', 'peds'):
        t = once(t, '<div class="box"><span class="k">Look for</span>{lis(', '<div class="box green"><span class="k">Look for: expected findings</span>{lis(')
        t = once(t, '<div class="box"><span class="k">Look for</span>The ', '<div class="box green"><span class="k">Look for: expected findings</span>The ')
    # trap + QR slot on topic pages; trap label on the legend
    t = once(t, """<div class="trap"><span class="k">NCLEX TRAP</span>{E(d["trap"])}</div></div>""", """<div class="trap">{G.TRAP_K}{E(d["trap"])}</div>{G.slot(GUIDE, d)}</div>""")
    t = once(t, '<div class="trap"><span class="k">NCLEX TRAP</span>', '<div class="trap">{G.TRAP_K}')
    # legend: color key + QR note, placed right after the legend grid
    m = re.search(r'(<div class="trap">\{G\.TRAP_K\}[^\n]*</div>\n</div>\n)(<h3>Study tips</h3>)', t)
    assert m, g + ' legend end'
    key = '<h3>Color code</h3>\n{G.KEY.format(green=' + repr(GREEN_KEY[g]) + ')}\n'
    note = '<p class="small" style="margin-top:7pt">Scan the code in the bottom corner of a page with your phone camera. It opens the free STAT-RN notes and quizzes for the course, or a 1-minute video when the page has one.</p>\n'
    t = t[:m.start(2)] + key + note + t[m.start(2):]
    t = once(t, "open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'fit.js')).read()", 'G.FIT')
    # front cover + chapter covers in the A&P cover style (gstyle/cover.py)
    m = re.search(r"out\.append\(f\'\'\'<section class=\"pg cover\">.*?</section>\'\'\'\)", t, re.S)
    assert m and '<section class="pg' not in m.group(0)[30:], g + ' cover'
    t = t[:m.start()] + "out.append(G.cover(GUIDE, total, LOGOW))" + t[m.end():]
    m = re.search(r"    return f\'\'\'<section class=\"pg div\">.*?</section>\'\'\'\n", t, re.S)
    assert m and m.group(0).count('<section') == 1, g + ' divider'
    t = t[:m.start()] + "    return G.divider(GUIDE, i, name, INTRO[name], items, pages, vhbox, LOGOW)\n" + t[m.end():]
    if g == 'pg':  # the blood drop picture was only on the old chapter cover
        t = once(t, ' 000660,', '')
    # NCLEX case studies section (gstyle/cases.py), after the last chapter
    t = once(t, "    refs_page = n; ty_page = n + 1; back = n + 2\n", "    CS, cdiv, chow, cpages, n = G.CASES.plan(GUIDE, n)\n    refs_page = n; ty_page = n + 1; back = n + 2\n")
    t = once(t, "    toc += f'<div class=\"s\"><b><span>References and image credits", "    if CS: toc += f'<div class=\"s\"><b><span>{len(plan) + 1:02d} · NCLEX case studies</span><span>{cdiv}</span></b></div>'\n    toc += f'<div class=\"s\"><b><span>References and image credits")
    t = once(t, "    out.append(open('refs.html')", "    if CS: out.append(G.CASES.section(GUIDE, len(plan) + 1, CS, cdiv, chow, cpages, LOGOW, foot))\n    out.append(open('refs.html')")
    t = once(t, "'refs': refs_page, 'thanks'", "'cases': ({'div': cdiv, 'how': chow, 'pages': cpages, 'titles': [c['title'] for c in CS], 'end': refs_page - 1} if CS else None), 'refs': refs_page, 'thanks'")
    t = once(t, "+ G.FIT +", "+ G.FIT + G.CASES.JS +")
    # side tab and PDF bookmarks for the case section (tabs.py and outline.py, patched once)
    for f, a, b in (('tabs.py', "W, H = 612, 792\n", "if P.get('cases'): secs.append(('Cases', P['cases']['div'], P['cases']['end']))\nW, H = 612, 792\n"),
                    ('outline.py', "toc+= [[1,'References", "if P.get('cases'):\n  C=P['cases'];nm=f\"{len(P['plan'])+1:02d} NCLEX case studies\";toc.append([1,nm,C['div']]);links.append((f\"{len(P['plan'])+1:02d} · NCLEX case studies\",C['div']));toc.append([2,'How to answer Next Gen items',C['how']])\n  for ti,pp in zip(C['titles'],C['pages']): toc.append([2,ti,pp])\ntoc+= [[1,'References")):
        q = f'{S}/{g}/{f}'; u = open(q).read()
        if "P.get('cases')" not in u: open(q, 'w').write(once(u, a, b, what=g + ' ' + f))
    open(p, 'w').write(t)
    print(g, 'patched')
