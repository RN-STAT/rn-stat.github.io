# Notes PDF check: body text baselines sit on the ruled lines; pages are letter size; text stays inside the page.
# usage: python3 chk/notes_check.py <src site dir> [report json]
import sys, os, json, glob, collections, pymupdf
SRC = sys.argv[1]; REP = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), '..', 'b4', 'notespdf-report.json')
rep = json.load(open(REP)); G = 22.5; TOP = 36.0; BASE = 15.8
fails = []; tot = collections.Counter()
files = sorted(set(os.path.join(SRC, x['rel']) for x in rep) | set(glob.glob(os.path.join(SRC, 'files', '*', 'notes', '*Notes-2.pdf'))))
for f in files:
    name = os.path.relpath(f, SRC); bad = []
    if not os.path.exists(f): fails.append(name + ': missing'); continue
    d = pymupdf.open(f); tot['files'] += 1; tot['pages'] += len(d); on = off = 0; offs = []
    for pn, p in enumerate(d):
        if abs(p.rect.width - 612) > 1 or abs(p.rect.height - 792) > 1: bad.append('page size')
        for b in p.get_text('dict')['blocks']:
            for l in b.get('lines', []):
                # only level lines of handwriting body text (tilted sticky notes and diagrams are cards, not lines)
                if abs(l['dir'][1]) > 0.0005: continue
                for s in l['spans']:
                    t = s['text'].strip()
                    if not t: continue
                    x0, y0, x1, y1 = s['bbox']
                    if x0 < 14 or x1 > 598: bad.append(f'text off the page edge p{pn+1}: {t[:30]}')
                    if not s['font'].startswith('PatrickHand') or round(s['size'], 1) not in (12.0, 13.5): continue
                    m = (s['origin'][1] - TOP) % G; dlt = min(abs(m - BASE), G - abs(m - BASE))
                    if dlt <= 1.0: on += 1
                    else: off += 1; offs.append((pn + 1, round(m, 1), t[:40]))
    tot['on'] += on; tot['off'] += off
    if on < 20: bad.append(f'only {on} text lines found')
    if off: bad.append(f'{off} off-line: ' + '; '.join(f'p{a} {c}' for a, b_, c in offs[:3]))
    if bad: fails.append(name + ': ' + ' | '.join(bad[:4]))
for x in fails[:50]: print('FAIL', x)
print(f"notes PDFs {tot['files']}, pages {tot['pages']}, text runs on a line {tot['on']}, off a line {tot['off']}, FAIL {len(fails)}")
print('ALL PASS' if not fails else 'NOT PASS')
