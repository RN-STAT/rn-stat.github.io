"""Change Stripe prices for STAT-RN products. Usage: stripe-reprice.py [--dry] id=amount ...
Makes a new price, moves the lookup key to it, sets it as the product default, then archives the old price."""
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
args = sys.argv[1:]; dry = '--dry' in args; args = [a for a in args if a != '--dry']
for a in args:
    pid_, amt = a.split('='); want = int(round(float(amt) * 100)); pid = 'statrn_' + pid_
    pr = st('GET', '/prices', {'lookup_keys[0]': pid_, 'active': 'true'})
    if 'error' in pr: print('ERR read', pid_, pr['error']['message'][:140]); sys.exit(1)
    old = pr['data'][0] if pr.get('data') else None
    if old and not old.get('livemode'): print('STOP: test-mode key'); sys.exit(2)
    if old and old['unit_amount'] == want: print('OK already', pid_, '$%.2f' % (want / 100)); continue
    print(('DRY ' if dry else '') + 'change', pid_, 'from', old and old['unit_amount'], 'to', want)
    if dry: continue
    d = {'product': pid, 'unit_amount': want, 'currency': 'usd', 'lookup_key': pid_, 'transfer_lookup_key': 'true'}
    if old:
        if old.get('nickname'): d['nickname'] = old['nickname']
        if old.get('tax_behavior') and old['tax_behavior'] != 'unspecified': d['tax_behavior'] = old['tax_behavior']
    new = st('POST', '/prices', d, idem='reprice-' + pid + '-' + str(want))
    if 'error' in new: print('ERR price', pid_, new['error']['message'][:160]); sys.exit(1)
    up = st('POST', '/products/' + pid, {'default_price': new['id']})
    if 'error' in up: print('ERR default', pid_, up['error']['message'][:160]); sys.exit(1)
    if old:
        ar = st('POST', '/prices/' + old['id'], {'active': 'false'})
        if 'error' in ar: print('WARN could not archive old price for', pid_, ar['error']['message'][:120])
    chk = st('GET', '/prices', {'lookup_keys[0]': pid_, 'active': 'true'})
    print('OK', pid_, '$%.2f' % (chk['data'][0]['unit_amount'] / 100), 'active prices with key:', len(chk['data']))
