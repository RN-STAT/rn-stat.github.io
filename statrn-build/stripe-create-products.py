import json, sys, urllib.request, urllib.parse, urllib.error
API = 'https://api.stripe.com/v1'
def st(method, path, data=None, idem=None):
    body = urllib.parse.urlencode(data or {}).encode() if method == 'POST' else None
    h = {'Authorization': 'Bearer proxy-injected', 'Content-Type': 'application/x-www-form-urlencoded'}
    if idem: h['Idempotency-Key'] = idem
    req = urllib.request.Request(API + path + ('?' + urllib.parse.urlencode(data) if method == 'GET' and data else ''), data=body, method=method, headers=h)
    try:
        with urllib.request.urlopen(req) as r: return json.loads(r.read())
    except urllib.error.HTTPError as e:
        d = json.loads(e.read()); d['_status'] = e.code; return d
items = json.load(open('stripe-items.json'))
only = sys.argv[1:]  # optional ids
for it in items:
    if only and it['id'] not in only: continue
    pid = 'statrn_' + it['id']
    p = st('GET', '/products/' + pid)
    if 'error' in p:
        if p['_status'] != 404: print('ERR get', it['id'], p['error']['message'][:120]); sys.exit(1)
        d = {'id': pid, 'name': it['name'], 'metadata[statrn_id]': it['id'], 'tax_code': 'txcd_10302000'}
        if it['desc']: d['description'] = it['desc']
        if it['cover']: d['images[0]'] = it['cover']
        p = st('POST', '/products', d, idem='mk-' + pid)
        if 'error' in p:
            d.pop('tax_code'); p = st('POST', '/products', d, idem='mk2-' + pid)
        if 'error' in p: print('ERR create', it['id'], p['error']['message'][:160]); sys.exit(1)
    if not p.get('livemode'): print('STOP: this key is TEST mode; product', pid, 'is test-only'); sys.exit(2)
    want = int(round(it['price'] * 100))
    pr = st('GET', '/prices', {'lookup_keys[0]': it['id'], 'active': 'true'})
    price = pr['data'][0] if pr.get('data') else None
    if price and price['unit_amount'] != want: print('price differs for', it['id'], price['unit_amount'], 'vs', want); price = None
    if not price:
        price = st('POST', '/prices', {'product': pid, 'unit_amount': want, 'currency': 'usd', 'lookup_key': it['id'], 'transfer_lookup_key': 'true', 'nickname': it['name']}, idem='pr-' + pid + '-' + str(want))
        if 'error' in price: print('ERR price', it['id'], price['error']['message'][:160]); sys.exit(1)
    if p.get('default_price') != price['id']:
        st('POST', '/products/' + pid, {'default_price': price['id']})
    print('OK', it['id'], '|', it['name'], '| $%.2f' % (want / 100), '| live', p['livemode'])
