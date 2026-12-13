"""Set store prices in the catalog line of Shop, Product and Cart design files. Usage: price-raise.py <design dir> id=price ...
Only the price numbers change; the script stops if the catalog line does not round-trip exactly."""
import json, re, sys
R = sys.argv[1].rstrip('/') + '/'; NEW = {a.split('=')[0]: float(a.split('=')[1]) for a in sys.argv[2:]}
for f in ['Shop', 'Product', 'Cart']:
    p = R + f + '.dc.html'; s = open(p).read()
    ms = list(re.finditer(r'const CATALOG = (\[.*?\]);', s)); assert len(ms) == 1, (f, len(ms))
    raw = ms[0].group(1); c = json.loads(raw)
    styles = [dict(ensure_ascii=False), dict(ensure_ascii=True), dict(ensure_ascii=False, separators=(',', ':')), dict(ensure_ascii=True, separators=(',', ':'))]
    st = [k for k in styles if json.dumps(c, **k) == raw]; assert st, (f, 'catalog line does not round-trip')
    ch = []
    for x in c:
        if x['id'] in NEW and x['price'] != NEW[x['id']]:
            v = NEW[x['id']]; ch.append((x['id'], x['price'], v)); x['price'] = int(v) if v == int(v) else v
    open(p, 'w').write(s[:ms[0].start(1)] + json.dumps(c, **st[0]) + s[ms[0].end(1):])
    print(f, ch)
