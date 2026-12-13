"""Check a cases JSON file against SPEC.md: structure, indexes, step order, word limits. Prints OK or the problems.
Usage: python3 check.py <cases.json> [expected section names, separated by |]"""
import json, re, sys
STEPS = ['Recognize cues', 'Analyze cues', 'Prioritize hypotheses', 'Generate solutions', 'Take action', 'Evaluate outcomes']
TYPES = {'highlight', 'multiple-response', 'multiple-choice', 'drop-down', 'matrix', 'drag-and-drop'}
w = lambda s: len(re.sub(r'\[\[|\]\]', '', str(s)).split())
P = []
def lim(where, s, n):
    if w(s) > n: P.append(f'{where}: {w(s)} words > {n}: {str(s)[:60]!r}')
def bad(s):
    s = str(s)
    if '—' in s or '–' in s: return 'dash'
    if '!' in s: return 'exclamation'
    if '“' in s or '”' in s or '‘' in s or '’' in s: return 'curly quote'
    return None
def walk(x):
    if isinstance(x, str): yield x
    elif isinstance(x, list):
        for y in x: yield from walk(y)
    elif isinstance(x, dict):
        for y in x.values(): yield from walk(y)
cases = json.load(open(sys.argv[1]))
want = sys.argv[2].split('|') if len(sys.argv) > 2 else None
if want and [c.get('section') for c in cases] != want: P.append(f'sections {[c.get("section") for c in cases]} != {want}')
for ci, c in enumerate(cases):
    C = f'case {ci + 1} ({c.get("section")})'
    for k in ('section', 'title', 'setting', 'client', 'notes', 'time', 'vitals', 'labs', 'items'):
        if k not in c: P.append(f'{C}: missing {k}')
    lim(C + ' title', c.get('title', ''), 7); lim(C + ' setting', c.get('setting', ''), 12); lim(C + ' client', c.get('client', ''), 25); lim(C + ' notes', c.get('notes', ''), 70)
    v = c.get('vitals', []); l = c.get('labs', [])
    if not (2 <= len(v) <= 4): P.append(f'{C}: vitals needs a header + 1 to 3 rows')
    if any(len(r) != len(v[0]) for r in v): P.append(f'{C}: vitals rows have different lengths')
    if l and (len(l) > 7 or any(len(r) != 3 for r in l)): P.append(f'{C}: labs must be [Test, Result, Normal] with at most 6 rows')
    items = c.get('items', [])
    if [i.get('step') for i in items] != STEPS: P.append(f'{C}: steps must be the 6 NCJMM steps in order, got {[i.get("step") for i in items]}')
    types = set()
    shown = w(c.get('notes', '')) + w(c.get('client', '')); expl = 0
    for ii, it in enumerate(items):
        I = f'{C} item {ii + 1}'; t = it.get('type'); types.add(t)
        if t not in TYPES: P.append(f'{I}: bad type {t}'); continue
        lim(I + ' update', it.get('update', ''), 45); lim(I + ' stem', it.get('stem', ''), 35)
        lim(I + ' rationale', it.get('rationale', ''), 55); lim(I + ' strategy', it.get('strategy', ''), 22)
        if not it.get('rationale') or not it.get('strategy'): P.append(f'{I}: needs rationale and strategy')
        shown += w(it.get('update', '')) + w(it.get('stem', '')); expl += w(it.get('rationale', '')) + w(it.get('strategy', ''))
        a = it.get('answer')
        try:
            if t == 'highlight':
                tx = it['text']; lim(I + ' text', tx, 90); shown += w(tx)
                ph = re.findall(r'\[\[(.+?)\]\]', tx)
                if not 6 <= len(ph) <= 10: P.append(f'{I}: highlight needs 6 to 10 [[phrases]], has {len(ph)}')
                if not a or any(x not in ph for x in a): P.append(f'{I}: highlight answer must list bracketed phrases exactly')
            elif t in ('multiple-response', 'multiple-choice'):
                o = it['options']; n = (4, 4) if t == 'multiple-choice' else (5, 8)
                if not n[0] <= len(o) <= n[1]: P.append(f'{I}: {len(o)} options, want {n}')
                for x in o: lim(I + ' option', x, 12 if t == 'multiple-choice' else 10); shown += w(x)
                aa = [a] if t == 'multiple-choice' else a
                if not aa or any(not isinstance(x, int) or not 0 <= x < len(o) for x in aa): P.append(f'{I}: answer index out of range')
                if t == 'multiple-response' and len(set(aa)) != len(aa): P.append(f'{I}: duplicate answers')
            elif t == 'drop-down':
                s = it['sentence']; b = it['blanks']; lim(I + ' sentence', s, 30); shown += w(s) + sum(w(x) for bl in b for x in bl)
                nb = len(re.findall(r'\{\d\}', s))
                if nb != len(b) or nb not in (1, 2): P.append(f'{I}: blanks {nb} vs options {len(b)}')
                if any(not 3 <= len(bl) <= 4 for bl in b): P.append(f'{I}: each blank needs 3 to 4 options')
                if len(a) != len(b) or any(not 0 <= x < len(bl) for x, bl in zip(a, b)): P.append(f'{I}: answer index out of range')
            elif t == 'matrix':
                cols, rows = it['columns'], it['rows']
                if not 2 <= len(cols) <= 3: P.append(f'{I}: 2 or 3 columns')
                if not 4 <= len(rows) <= 6: P.append(f'{I}: 4 to 6 rows')
                for x in cols: lim(I + ' column', x, 4)
                for x in rows: lim(I + ' row', x, 9); shown += w(x)
                if len(a) != len(rows) or any(not 0 <= x < len(cols) for x in a): P.append(f'{I}: one answer column per row')
            elif t == 'drag-and-drop':
                if it.get('mode') == 'order':
                    st = it['steps']
                    if not 4 <= len(st) <= 5: P.append(f'{I}: 4 to 5 steps')
                    for x in st: lim(I + ' step', x, 9); shown += w(x)
                    if sorted(a) != list(range(len(st))): P.append(f'{I}: order answer must use every step once')
                else:
                    s, bk = it['sentence'], it['bank']; lim(I + ' sentence', s, 30); shown += w(s)
                    if not 4 <= len(bk) <= 6: P.append(f'{I}: bank needs 4 to 6 choices')
                    for x in bk: lim(I + ' bank', x, 6); shown += w(x)
                    nb = len(re.findall(r'\{\d\}', s))
                    if len(a) != nb or any(not 0 <= x < len(bk) for x in a) or len(set(a)) != len(a): P.append(f'{I}: rationale answer indexes')
        except (KeyError, TypeError) as e:
            P.append(f'{I}: missing or bad field {e}')
    if len(types) < 4: P.append(f'{C}: only {len(types)} item types, want at least 4')
    if shown > 520: P.append(f'{C}: shown text {shown} words > 520')
    if expl > 480: P.append(f'{C}: rationales + strategies {expl} words > 480')
    for s in walk(c):
        b = bad(s)
        if b: P.append(f'{C}: {b} in {s[:50]!r}')
print('OK' if not P else '\n'.join(P))
