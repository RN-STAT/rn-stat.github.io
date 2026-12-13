# Worksheet check: every worksheet PDF matches its manifest and the site's quiz bank.
# usage: python3 chk/ws_check.py <src site dir> <built site dir> [manifest]
import json, re, sys, os, glob
import pymupdf

SRC, OUT = sys.argv[1], sys.argv[2]
MAN = sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.path.dirname(__file__), '..', 'b4', 'worksheets-manifest.json')
man = json.load(open(MAN))
qb = json.load(open(os.path.join(OUT, 'js', 'quizbank.json')))
L = 'ABCDEFGHIJ'
ws = lambda s: re.sub(r'\s+', ' ', s).strip()
# compare text loosely: PDFs can change spaces and ligatures
loose = lambda s: re.sub(r'[^a-z0-9]+', '', s.lower().replace('ﬁ', 'fi').replace('ﬂ', 'fl'))
fails = []; stats = {'files': 0, 'pages': 0, 'A': 0, 'B': 0, 'C': 0, 'D': 0, 'E': 0}

for m in man:
    f = os.path.join(SRC, m['rel']); bad = []
    if not os.path.exists(f): fails.append(m['u'] + ': file missing'); continue
    d = pymupdf.open(f); stats['files'] += 1; stats['pages'] += len(d)
    pages = [p.get_text() for p in d]; txt = '\n'.join(pages); lt = loose(txt)
    ki = next((i for i, t in enumerate(pages) if 'Answer key' in t), None)
    if ki is None: bad.append('no answer key page')
    body = loose('\n'.join(pages[:ki])) if ki else lt; key = '\n'.join(pages[ki:]) if ki is not None else ''; lkey = loose(key)
    for part in ['Part A', 'Part B', 'Part C', 'Part D', 'Part E']:
        if loose(part) not in body: bad.append(part + ' heading missing')
    # counts
    nA, nB, nC, nD, nE = len(m['A']), len(m['B']), len(m['C']), len(m['D']), len(m['E'])
    for k, n, lo in [('A', nA, 4), ('B', nB, 4), ('C', nC, 2), ('D', nD, 2), ('E', nE, 6)]:
        stats[k] += n
        if n < lo: bad.append(f'Part {k} has only {n} items')
    # every item is printed in the body; answers only in the key
    for i, (t, dsc) in enumerate(m['A']):
        if loose(dsc) not in body: bad.append(f'A{i+1} description not printed')
        if loose(t) not in body: bad.append(f'A{i+1} term missing from the bank')
        if m['bank'][L.index(m['keyA'][i])] != t: bad.append(f'A{i+1} key letter does not point to its term')
        if loose(f"{i+1}. {m['keyA'][i]} ({t})") not in lkey: bad.append(f'A{i+1} key line missing')
    if sorted(m['keyA']) != list(L[:nA]): bad.append('Part A letters are not each used once')
    if len(set(x[0].lower() for x in m['A'] + m['B'])) != nA + nB: bad.append('a term is used twice in Parts A and B')
    for i, (t, dsc) in enumerate(m['B']):
        if loose(dsc) not in body: bad.append(f'B{i+1} description not printed')
        if loose(t) not in lkey: bad.append(f'B{i+1} answer missing from key')
    for i, s in enumerate(m['C']):
        if loose(s) not in body: bad.append(f'C{i+1} not printed')
    for i, s in enumerate(m['D']):
        if loose(s[1]) not in body: bad.append(f'D{i+1} not printed')
    ent = next((e for e in qb.get(m['course'], []) if e['num'] == m['chapter']), None)
    if not ent: bad.append('chapter not in quiz bank')
    for i, q in enumerate(m['E']):
        if loose(q['stem']) not in body: bad.append(f'E{i+1} stem not printed')
        for o in q['opts']:
            if loose(o) not in body: bad.append(f'E{i+1} option not printed')
        if len(q['opts']) < 3: bad.append(f'E{i+1} has {len(q["opts"])} options')
        if loose(f"{i+1}. {q['key']}. {q['why']}") not in lkey: bad.append(f'E{i+1} key line missing')
        # the key must equal the site quiz bank's key for the same stem
        if ent:
            src = next((x for x in ent['qs'] if loose(re.sub(r'[\U0001F000-\U0001FFFF☀-➿⬀-⯿️‍]', '', x[0])) == loose(q['stem'])), None)
            if not src: bad.append(f'E{i+1} not found in the quiz bank')
            else:
                # options may be mixed on the worksheet: compare the keyed option text, not the letter
                strip = lambda o: loose(re.sub(r'[\U0001F000-\U0001FFFF☀-➿⬀-⯿️‍]', '', o))
                want = sorted(strip(src[1][j]) for j in (src[2] if isinstance(src[2], list) else [src[2]]))
                got = sorted(loose(q['opts'][L.index(k)]) for k in q['key'].split(', '))
                if sorted(strip(o) for o in src[1]) != sorted(loose(o) for o in q['opts']): bad.append(f'E{i+1} options differ from quiz bank')
                if want != got: bad.append(f'E{i+1} key {q["key"]} points to a different answer than the quiz bank')
                if isinstance(src[2], list) and 'select all' not in q['stem'].lower() and 'select all' not in txt.lower(): bad.append(f'E{i+1} multi-answer without a select-all cue')
    # layout: nothing printed outside the page, fonts embedded, no leftover placeholders
    for pn, p in enumerate(d):
        r = p.rect
        for b in p.get_text('blocks'):
            if b[0] < 20 or b[2] > r.width - 20 or b[1] < 8 or b[3] > r.height - 8:
                if b[4].strip(): bad.append(f'text near the page edge on page {pn+1}'); break
    if re.search(r'undefined|\[object|NaN|\{\{|null\b', txt): bad.append('placeholder text in PDF')
    if re.search(r'[\U0001F000-\U0001FFFF]', txt): bad.append('emoji left in PDF')
    if bad: fails.append(m['u'] + ': ' + '; '.join(bad[:6]))

linked = set(m['rel'] for m in man)
ondisk = set(os.path.relpath(x, SRC) for x in glob.glob(os.path.join(SRC, 'files', '*', 'worksheets', '*.pdf')))
for x in sorted(ondisk - linked): fails.append('worksheet file not built by the generator: ' + x)
for x in fails[:60]: print('FAIL', x)
print(f"worksheets {stats['files']}, pages {stats['pages']}, items A {stats['A']} B {stats['B']} C {stats['C']} D {stats['D']} E {stats['E']}, FAIL {len(fails)}")
print('ALL PASS' if not fails and stats['files'] == len(man) else 'NOT PASS')
