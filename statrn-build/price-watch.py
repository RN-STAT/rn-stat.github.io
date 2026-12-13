"""Publish the new-price site the moment Stripe matches it.

Every 30 s:
  1. Read the live checkout ready check. When Stripe shows the new amount for all five guides
     (the owner changed them in the Stripe Dashboard), publish the draft deploy.
  2. If this session's Stripe credential becomes a secret or restricted key, change the five
     Stripe prices with stripe-reprice.py, then publish the draft deploy.
Stops after publishing, on any error, or after MAX_MIN minutes. Never publishes on a partial match.
"""
import json, time, subprocess, sys, urllib.request, urllib.error, urllib.parse
S = '/tmp/claude-0/s/414127098523/scratchpad'
SITE = '934e999b-fe7b-4d56-a09e-4f4079145b8f'
DRAFT = open(f'{S}/draft_price_deploy.txt').read().strip()
LIVE = open(f'{S}/cur_deploy.txt').read().strip()
NEW = {'disease': 24.99, 'pharmguide': 21.99, 'ob': 19.99, 'peds': 19.99, 'priority': 19.99}
MAX_MIN = int(sys.argv[1]) if len(sys.argv) > 1 else 115
NL = {'Authorization': 'Bearer proxy-injected'}

def get(url, headers=None):
    req = urllib.request.Request(url, headers=headers or {'User-Agent': 'Mozilla/5.0', 'Cache-Control': 'no-cache'})
    try:
        with urllib.request.urlopen(req, timeout=40) as r: return r.status, json.loads(r.read())
    except urllib.error.HTTPError as e:
        try: return e.code, json.loads(e.read())
        except Exception: return e.code, {}
def ready_check():
    return get(f'https://www.statrneducation.com/.netlify/functions/checkout?t={int(time.time())}')[1]
def published():
    return get(f'https://api.netlify.com/api/v1/sites/{SITE}', NL)[1].get('published_deploy', {}).get('id')
def publish(why):
    cur = published()
    if cur != LIVE: print('STOP: the published deploy changed to', cur, '(expected', LIVE + '); not publishing'); sys.exit(3)
    req = urllib.request.Request(f'https://api.netlify.com/api/v1/sites/{SITE}/deploys/{DRAFT}/restore', data=b'', method='POST', headers=NL)
    with urllib.request.urlopen(req, timeout=60) as r: d = json.loads(r.read())
    open(f'{S}/cur_deploy.txt', 'w').write(DRAFT)
    print(time.strftime('%H:%M:%S'), 'PUBLISHED new prices (' + why + '):', DRAFT, d.get('state'), d.get('published_at'))
    for _ in range(12):
        time.sleep(15); rc = ready_check(); a = rc.get('amounts', {})
        ok = rc.get('status') == 'ok' and not rc.get('mismatch') and all(abs(a.get(k, {}).get('store', 0) - v) < 0.001 and abs(a.get(k, {}).get('stripe', 0) - v) < 0.001 for k, v in NEW.items())
        if ok:
            print('VERIFIED live checkout: ready', len(rc.get('ready', [])), '| mismatch', rc.get('mismatch'), '|', {k: a[k]['store'] for k in NEW}); sys.exit(0)
    print('WARN published, but the ready check has not confirmed yet:', json.dumps({k: rc.get(k) for k in ('status', 'ready', 'mismatch', 'amounts')})[:600]); sys.exit(4)

t0 = time.time(); last = None
print(time.strftime('%H:%M:%S'), 'watching; draft', DRAFT, 'live', LIVE)
while time.time() - t0 < MAX_MIN * 60:
    rc = ready_check(); a = rc.get('amounts', {})
    seen = {k: a.get(k, {}).get('stripe') for k in NEW}
    if seen != last: print(time.strftime('%H:%M:%S'), 'Stripe amounts now', seen, '| mismatch', rc.get('mismatch')); last = seen
    if rc.get('status') == 'ok' and all(seen[k] is not None and abs(seen[k] - v) < 0.001 for k, v in NEW.items()):
        publish('Stripe updated in the Dashboard')
    code, d = get('https://api.stripe.com/v1/prices?' + urllib.parse.urlencode({'lookup_keys[0]': 'disease', 'active': 'true'}), NL)
    if code == 200:
        print(time.strftime('%H:%M:%S'), 'Stripe key now usable; changing the five prices')
        r = subprocess.run(['python3', f'{S}/stripe-reprice.py'] + [f'{k}={v}' for k, v in NEW.items()], capture_output=True, text=True)
        print(r.stdout.strip()); print(r.stderr.strip()[-400:])
        if r.returncode != 0 or r.stdout.count('OK ') < 5: print('STOP: Stripe price change did not finish; not publishing'); sys.exit(5)
        publish('Stripe updated by script')
    time.sleep(30)
print(time.strftime('%H:%M:%S'), 'TIMEOUT after', MAX_MIN, 'min; last Stripe amounts', last); sys.exit(6)
