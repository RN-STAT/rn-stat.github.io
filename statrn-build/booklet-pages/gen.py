"""Build the extra pages for the STAT-RN A&P lab booklets and workbook as HTML.

Every fact on the new pages comes from the booklets' own lab tables
(labs.json, extracted from the PDFs), so nothing new needs fact-checking.
"""
import json, random, html, sys, collections

D = json.load(open('labs.json'))
E = html.escape
CSS = open('fonts/local.css').read()

LOGO = ('<span class="logo"><b>STAT</b><svg viewBox="0 0 48 24" aria-hidden="true"><polyline points="0,12 14,12 18,3 24,21 29,12 48,12" '
        'fill="none" stroke="#C8102E" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>RN</b><sup>™</sup></span>')
PULSE = ('<svg class="pulse" viewBox="0 0 68 22" aria-hidden="true"><polyline points="0,10 25,10 30,1 35,20 40,10 68,10" fill="none" '
         'stroke="#C8102E" stroke-width="2.2" stroke-linejoin="miter"/></svg>')

BASE = CSS + """
@page { size: 612pt 792pt; margin: 0 }
* { box-sizing: border-box }
html, body { margin: 0; padding: 0 }
body { font-family: Inter, sans-serif; color: #0F1B2D; -webkit-print-color-adjust: exact; print-color-adjust: exact }
.pg { width: 612pt; height: 792pt; position: relative; overflow: hidden; page-break-after: always; padding: 37.8pt 39.6pt 0 }
.pg:last-child { page-break-after: auto }
.bar { position: absolute; left: 0; top: 0; width: 612pt; height: 6.75pt; background: #C8102E }
.eyebrow { font-size: 9.5pt; letter-spacing: 1.9pt; color: #5B6676; text-transform: uppercase; line-height: 1; display: flex; align-items: center; gap: 4pt; height: 9.5pt }
.logo { display: inline-flex; align-items: center; font-family: 'Space Grotesk', sans-serif; font-weight: 700; letter-spacing: 1.2pt }
.logo svg { width: 15pt; height: 7.5pt; margin: 0 0.6pt }
.logo sup { font-size: 0.45em; letter-spacing: 0; align-self: flex-start; margin-left: 0.6pt }
.pulse { position: absolute; right: 39.6pt; top: 38pt; width: 56pt; height: 18pt }
h1 { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 25pt; line-height: 1.05; margin: 6pt 0 2pt }
.sub { font-size: 11pt; line-height: 1.45; color: #3A4657; margin: 0 0 12pt }
.part { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 12pt; padding: 5pt 8pt; border-radius: 6pt; background: #EEF2F8; margin: 8pt 0 3pt }
.part.pink { background: #FDECEE } .part.cream { background: #FFF8D6 }
.how { font-size: 8.8pt; color: #5B6676; margin: 0 0 4pt }
.row { display: flex; align-items: flex-end; gap: 10pt; font-size: 9.4pt; line-height: 1.3; min-height: 18.5pt; padding: 2.5pt 0 1.5pt }
.row .q { flex: 1 1 auto }
.row .q .h { color: #5B6676 }
.row .ln { flex: 0 0 215pt; border-bottom: 0.75pt solid #9AA4B2; height: 13pt }
.row .n { flex: 0 0 16pt; color: #0F1B2D }
.score { margin-top: 10pt; display: flex; gap: 10pt; align-items: stretch }
.score .box { flex: 0 0 120pt; border: 1pt solid #D5DBE3; border-radius: 10pt; padding: 8pt 10pt; font-size: 9pt; color: #3A4657 }
.score .box b { display: block; font-family: 'Space Grotesk', sans-serif; font-size: 16pt; color: #0F1B2D; margin-top: 2pt }
.note { flex: 1 1 auto; border: 1pt solid #E0B800; background: #FFFBEA; border-radius: 10pt; padding: 8pt 12pt; font-family: Caveat, cursive; font-weight: 700; font-size: 14pt; line-height: 1.2; display: flex; align-items: center }
.foot { position: absolute; left: 39.6pt; right: 39.6pt; top: 753pt; border-top: 0.75pt solid #E1E5EB; display: flex; justify-content: space-between; align-items: center; padding-top: 6pt; font-size: 8.5pt; color: #5B6676 }
.foot .logo { color: #0F1B2D; font-size: 8.5pt; letter-spacing: 0 }
.foot .logo svg { width: 12pt; height: 6pt }
.stations { display: grid; grid-template-columns: 1fr 1fr; gap: 9pt }
.st { border: 1pt solid #D5DBE3; border-radius: 10pt; padding: 9pt 11pt 10pt; display: flex; flex-direction: column; gap: 5pt; min-height: 104pt }
.st .k { font-size: 7.8pt; font-weight: 700; letter-spacing: 1.6pt; color: #C8102E }
.st .c { font-size: 10pt; line-height: 1.35; font-weight: 600; flex: 1 1 auto }
.st .f { font-size: 8.6pt; color: #5B6676; display: flex; gap: 6pt; align-items: flex-end }
.st .f span { flex: 1 1 auto; border-bottom: 0.75pt solid #9AA4B2; height: 12pt }
.trap { border-radius: 10pt; background: #0F1B2D; color: #FFFFFF; padding: 10pt 12pt; font-size: 9.4pt; line-height: 1.45; margin-top: 10pt }
.trap .k { color: #FF8A99; font-size: 8pt; font-weight: 700; letter-spacing: 2pt; display: block; margin-bottom: 3pt }
.key { columns: 2; column-gap: 18pt; font-size: 8.3pt; line-height: 1.38 }
.key div { break-inside: avoid; margin: 0 0 7pt }
.key b { font-family: 'Space Grotesk', sans-serif; font-size: 9pt; display: block; margin-bottom: 1pt }
table.mk { width: 100%; border-collapse: collapse; font-size: 9pt }
table.mk th { background: #0F1B2D; color: #FFFFFF; text-align: left; font-size: 8pt; letter-spacing: 1.2pt; padding: 5pt 8pt }
table.mk td { padding: 4.5pt 8pt; border-bottom: 0.75pt solid #EEF1F5; vertical-align: top }
table.mk tr:nth-child(even) td { background: #F7F8FA }
"""

FUN = [
    "Missed one? Star it. Future you, standing at station 7, says thanks.",
    "Fewer than half? That's not a fail. That's a baseline assessment.",
    "Reassess tomorrow. Unlike pain scores, this one can wait 24 hours.",
    "If you can teach it back, you know it. Your roommate, your dog, or a very patient houseplant all count.",
    "Studying at 2 a.m. again? Same. Hydrate, then do one more page.",
    "Got them all? Celebrate with water and a real snack. Your heart rate will thank you.",
    "Wrong answers today are free. Wrong answers at the practical cost points.",
    "Say the answers out loud. Your classmates already think you talk to bones.",
    "Can't remember it? Write it, say it, point to it. Three routes beat one.",
    "Close the book and try again tomorrow. Spaced repetition beats cramming every shift.",
    "Perfect score? Document it. If it isn't documented, it didn't happen.",
    "Still shaky? Do this page again before your practical. Reps, not vibes.",
]


def page(eyebrow, title, sub, body, num):
    return (f'<section class="pg"><div class="bar"></div>{PULSE}<div class="eyebrow">{eyebrow}</div><h1>{E(title)}</h1>'
            f'<p class="sub">{sub}</p>{body}<div class="foot">{LOGO}<span>Study Till Absolutely Tired.</span><span>{num}</span></div></section>')


def clue(lab, r):
    dup = sum(1 for x in lab['rows'] if x[1] == r[1]) > 1
    return E(r[1]) + (f' <span class="h">({E(r[2][0].lower() + r[2][1:])})</span>' if dup else '')


def booklet(key, course, start_page):
    labs = D[key]
    eb = f'{LOGO} {course} Lab Booklet'
    pages, n = [], start_page
    keylist = []
    for i, lab in enumerate(labs):
        rows = lab['rows']
        rng = random.Random(f'{key}-{lab["num"]}')
        a = rows[:]; rng.shuffle(a)
        b = rows[:]; rng.shuffle(b)
        lab_page = 3 + i
        body = ('<div class="part">Part A · Name it</div><p class="how">Write the structure that matches each clue.</p>'
                + ''.join(f'<div class="row"><span class="n">{j+1}.</span><span class="q">{clue(lab, r)}</span><span class="ln"></span></div>' for j, r in enumerate(a))
                + '<div class="part pink">Part B · What does it do?</div><p class="how">Write what each structure does.</p>'
                + ''.join(f'<div class="row"><span class="n">{j+1}.</span><span class="q"><b>{E(r[0])}</b></span><span class="ln"></span></div>' for j, r in enumerate(b))
                + f'<div class="score"><div class="box">Your score<b>____ / {2*len(rows)}</b></div><div class="note">{E(FUN[i % len(FUN)])}</div></div>')
        pages.append(page(f'{eb} · Practice · Lab {lab["num"]:02d}', f'{lab["title"]}: practice',
                          f'Cover the lab page (page {lab_page}) and fill in every blank from memory. Then check Part A in the answer key and Part B against the lab page.', body, n))
        keylist.append((lab, a, lab_page))
        n += 1
    # mock practical: 20 stations spread across the 12 labs
    rng = random.Random(f'{key}-mock')
    picks = []
    for i, lab in enumerate(labs):
        ok = [r for r in lab['rows'] if sum(1 for x in lab['rows'] if x[1] == r[1]) == 1]
        k = 2 if i < 8 else 1
        for r in rng.sample(ok, k): picks.append((lab, r))
    rng.shuffle(picks)
    assert len(picks) == 20
    def stations(lo, hi):
        return '<div class="stations">' + ''.join(
            f'<div class="st"><span class="k">STATION {j+1} <span style="color:#5B6676;letter-spacing:0.4pt;font-weight:600">· LAB {lab["num"]:02d} · {E(lab["title"]).upper()}</span></span><span class="c">{E(r[1])}</span>'
            f'<span class="f">Name it <span></span></span><span class="f">What it does <span></span></span></div>'
            for j, (lab, r) in enumerate(picks) if lo <= j < hi) + '</div>'
    mock_start = n
    pages.append(page(f'{eb} · Mock lab practical', 'Mock lab practical',
                      'Twenty stations from all twelve labs. Set a timer for one minute per station and don\'t go back, just like the real thing. Two points per station: one for the name, one for what it does.',
                      stations(0, 10), n)); n += 1
    pages.append(page(f'{eb} · Mock lab practical', 'Mock lab practical, continued', 'Stations 11 to 20. Keep the timer running.',
                      stations(10, 20) + '<div class="score"><div class="box">Your score<b>____ / 40</b></div><div class="note">36–40: ready. 28–35: review your starred labs. Under 28? You\'re not failing, you\'re titrating.</div></div>', n)); n += 1
    key_start = n
    kb = '<div class="key">' + ''.join(
        f'<div><b>Lab {lab["num"]:02d} · {E(lab["title"])}</b>' + '; '.join(f'{j+1}. {E(r[0])}' for j, r in enumerate(a)) + f'. Part B: see page {lp}.</div>'
        for lab, a, lp in keylist) + '</div>'
    pages.append(page(f'{eb} · Answer key', 'Answer key: practice pages',
                      'Part A answers for every lab. For Part B, check each answer against the "What it does" column on that lab\'s page.', kb, n)); n += 1
    mk = ('<table class="mk"><tr><th>STATION</th><th>NAME IT</th><th>WHAT IT DOES</th><th>LAB</th></tr>'
          + ''.join(f'<tr><td>{j+1}</td><td><b>{E(r[0])}</b></td><td>{E(r[1 + 1])}</td><td>{lab["num"]:02d}</td></tr>' for j, (lab, r) in enumerate(picks))
          + '</table><div class="trap"><span class="k">BEFORE THE REAL PRACTICAL</span>Missed a station? Go back to that lab\'s page, find it on the model or slide, and say its name and job out loud. Then redo that lab\'s practice page. Check every ID against your lab manual and instructor.</div>')
    pages.append(page(f'{eb} · Answer key', 'Answer key: mock lab practical', 'Give yourself one point for the name and one for what it does. Close counts if the meaning is the same.', mk, n)); n += 1
    return pages, {'practice': start_page, 'mock': mock_start, 'key': key_start, 'end': n}


def workbook(start_page):
    eb = 'A&amp;P Lab Workbook · Mixed review'
    allf = collections.Counter(r[2] for k in D for l in D[k] for r in l['rows'])
    pages, n, keys = [], start_page, []
    for key, course in (('ap1', 'A&amp;P I'), ('ap2', 'A&amp;P II')):
        rng = random.Random(f'wb-{key}')
        items = []
        for i, lab in enumerate(D[key]):
            ok = [r for r in lab['rows'] if allf[r[2]] == 1]
            items += [(lab, r) for r in rng.sample(ok, 2 if i < 8 else 1)]
        rng.shuffle(items)
        assert len(items) == 20
        body = ('<div class="part">Part A · Which structure does this job?</div><p class="how">Each clue is what the structure does. Write the structure. Labs are mixed, like the practical.</p>'
                + ''.join(f'<div class="row"><span class="n">{j+1}.</span><span class="q">{E(r[2])}</span><span class="ln"></span></div>' for j, (lab, r) in enumerate(items))
                + f'<div class="score"><div class="box">Your score<b>____ / 20</b></div><div class="note">{E(FUN[3 if key == "ap1" else 9])}</div></div>')
        pages.append(page(f'{eb} · {course}', f'{"A&P I" if key == "ap1" else "A&P II"} mixed review',
                          f'Twenty structures from every {course} lab ({"Labs 01 to 12" if key == "ap1" else "Labs 13 to 24"}). Try it without the booklet first.', body, n))
        keys.append((course, items)); n += 1
    kb = ''.join(f'<div class="part">{c} mixed review</div><table class="mk"><tr><th>#</th><th>ANSWER</th><th>LAB</th></tr>'
                 + ''.join(f'<tr><td>{j+1}</td><td><b>{E(r[0])}</b></td><td>{lab["num"]:02d}</td></tr>' for j, (lab, r) in enumerate(it)) + '</table>'
                 for c, it in keys).replace('</table><div class="part">', '</table><!--split--><div class="part">')
    kb = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14pt">' + ''.join('<div>' + x + '</div>' for x in kb.split('<!--split-->')) + '</div>'
    pages.append(page(f'{eb} · Answer key', 'Answer key: mixed review', 'Missed one? Go to that lab in the booklet and find it on the model.', '<style>table.mk td{padding:4pt 6pt}</style>' + kb + '<div class="trap"><span class="k">NEXT STEP</span>Use the lab booklet\'s mock lab practical for a timed run. Then celebrate responsibly, because the next practical is already being written.</div>', n))
    return pages


def doc(pages):
    return f'<!doctype html><html><head><meta charset="utf-8"><style>{BASE}</style></head><body>{"".join(pages)}</body></html>'


if __name__ == '__main__':
    info = {}
    for key, course in (('ap1', 'A&amp;P I'), ('ap2', 'A&amp;P II')):
        p, info[key] = booklet(key, course, 15)
        open(f'new-{key}.html', 'w').write(doc(p))
    open('new-wb.html', 'w').write(doc(workbook(28)))
    json.dump(info, open('info.json', 'w'))
    print(info)
