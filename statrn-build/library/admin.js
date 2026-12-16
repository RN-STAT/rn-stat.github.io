(() => {
  'use strict';
  const FN = '/.netlify/functions/vcode', KEY = 'statrn-desk', IDLE = 15 * 60 * 1000;
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  let key = '', cur = null, last = Date.now(), made = [];
  try { key = sessionStorage.getItem(KEY) || ''; } catch (e) {}
  const say = (id, t, ok) => { const m = $(id); m.textContent = t || ''; m.className = 'ad-msg' + (ok ? ' ad-ok' : ''); };
  const day = (t) => (t ? new Date(t).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '—');
  const when = (t) => (t ? new Date(t).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—');
  async function call(op, data) {
    last = Date.now();
    let r, j = {};
    try {
      r = await fetch(FN, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ action: 'admin', key, op }, data || {})) });
      try { j = await r.json(); } catch (e) {}
    } catch (e) { return { error: 'No connection. Check your internet and try again.' }; }
    if (r.status === 403) { lock(); return { error: 'That key didn’t work.', locked: true }; }
    if (!r.ok) return { error: j.error || 'Something went wrong. Try again.' };
    return j;
  }
  function lock(msg) {
    key = ''; cur = null; made = [];
    try { sessionStorage.removeItem(KEY); } catch (e) {}
    $('a-app').hidden = true; $('a-lock').hidden = false; $('a-out').hidden = true;
    $('a-card').hidden = true; $('a-made').hidden = true; $('a-q').value = '';
    say('a-kmsg', msg || '');
  }
  async function unlock() {
    const r = await call('ping');
    if (r.error) { say('a-kmsg', r.locked ? 'That key didn’t work. After 5 wrong tries, this page locks for an hour.' : r.error); return; }
    try { sessionStorage.setItem(KEY, key); } catch (e) {}
    $('a-lock').hidden = true; $('a-app').hidden = false; $('a-out').hidden = false; $('a-key').value = '';
    $('a-sendbox').hidden = !r.email;
    tab('find'); $('a-q').focus();
  }
  function tab(name) {
    for (const t of ['find', 'issue', 'log']) { $('a-t-' + t).setAttribute('aria-selected', String(t === name)); $('a-p-' + t).hidden = t !== name; }
    if (name === 'log') loadLog();
  }
  function status(r) {
    if (r.revoked) return ['Revoked', 'ad-r'];
    if (!r.redeemedAt) return ['Not used yet', 'ad-n'];
    if (Date.now() >= r.expiresAt) return ['Expired', 'ad-y'];
    return ['Active', 'ad-g'];
  }
  function draw(r) {
    cur = r;
    const c = $('a-card'); c.textContent = ''; c.hidden = false;
    const st = status(r);
    const h = el('p', 'ad-code', r.code); h.appendChild(el('span', 'ad-pill ' + st[1], st[0])); c.appendChild(h);
    const dl = el('dl', 'ad-dl');
    const row = (k, v) => { dl.appendChild(el('dt', '', k)); dl.appendChild(el('dd', '', v)); };
    row('Where it came from', r.source === 'order' ? 'Online order' : r.source === 'trial' ? 'Trial' : 'Made by hand' + (r.note ? ' (' + r.note + ')' : ''));
    row('Made', day(r.created));
    if (!r.redeemedAt) row('Locked to email', r.lockedTo || 'None: works with any email');
    row('Student email', r.email || '—');
    row('Redeemed', day(r.redeemedAt));
    row('Access ends', day(r.expiresAt));
    row('Devices signed in', String(r.devices));
    if (r.revoked) row('Revoked', day(r.revokedAt));
    c.appendChild(dl);
    const acts = el('div', 'ad-acts');
    const btn = (label, cls, fn) => { const b = el('button', 'ad-btn ' + cls, label); b.type = 'button'; b.addEventListener('click', fn); acts.appendChild(b); return b; };
    if (r.revoked) btn('Restore access', '', () => act('restore', {}, 'Access restored.'));
    else btn('Revoke access', 'ad-red', () => { if (confirm('Revoke ' + r.code + '? The student is signed out everywhere and the code stops working. You can restore it later.')) act('revoke', {}, 'Access revoked.'); });
    if (r.redeemedAt) {
      for (const m of [1, 3, 6]) btn('+' + m + (m === 1 ? ' month' : ' months'), 'ad-ghost', () => { if (confirm('Add ' + m + (m === 1 ? ' month' : ' months') + ' to ' + r.code + '?')) act('extend', { months: m }, 'Added ' + m + (m === 1 ? ' month.' : ' months.')); });
      btn('Sign out all devices', 'ad-ghost', () => act('signout', {}, 'Signed out on every device.'));
    }
    btn(r.redeemedAt ? 'Change student email' : 'Change locked email', 'ad-ghost', () => {
      const v = prompt(r.redeemedAt ? 'New email for this student (fixes a typo; they sign in again with it):' : 'Email this code must be redeemed with (leave empty to allow any email):', r.redeemedAt ? r.email : r.lockedTo);
      if (v === null) return;
      act('email', { email: v.trim() }, 'Email updated.');
    });
    c.appendChild(acts);
  }
  async function act(op, data, done) {
    if (!cur) return;
    say('a-fmsg', 'Working…', true);
    const r = await call(op, Object.assign({ code: cur.code }, data));
    if (r.error) { say('a-fmsg', r.error); return; }
    draw(r.rec); say('a-fmsg', done, true);
  }
  async function find() {
    const q = $('a-q').value.trim();
    if (!q) { say('a-fmsg', 'Enter a code or an email.'); return; }
    say('a-fmsg', 'Looking…', true); $('a-card').hidden = true;
    const r = await call('find', { q });
    if (r.error) { say('a-fmsg', r.error); return; }
    say('a-fmsg', ''); draw(r.rec);
  }
  async function issue() {
    const n = Number($('a-n').value) || 1, email = $('a-lockto').value.trim(), note = $('a-note').value.trim();
    if (n < 1 || n > 50) { say('a-imsg', 'Make 1 to 50 codes at a time.'); return; }
    $('a-make').disabled = true; say('a-imsg', 'Making codes…', true);
    const r = await call('issue', { n, email, note, send: $('a-send').checked });
    $('a-make').disabled = false;
    if (r.error) { say('a-imsg', r.error); return; }
    made = made.concat(r.codes);
    $('a-made').hidden = false; $('a-list').textContent = made.join('\n');
    say('a-imsg', r.codes.length + (r.codes.length === 1 ? ' code made.' : ' codes made.') + (r.mailed ? ' Emailed to ' + email + '.' : '') + ' Each works once, for 6 months from the day it’s redeemed.', true);
  }
  async function loadLog() {
    const b = $('a-logbody'); b.textContent = '';
    const r = await call('log');
    if (r.error) { say('a-lmsg', r.error); return; }
    say('a-lmsg', r.log.length ? '' : 'Nothing yet. Every change you make here is listed.', true);
    const names = { issue: 'Made codes', revoke: 'Revoked', restore: 'Restored', extend: 'Extended', signout: 'Signed out devices', email: 'Changed email' };
    for (const x of r.log) {
      const tr = el('tr');
      tr.appendChild(el('td', '', when(x.at)));
      tr.appendChild(el('td', '', names[x.op] || x.op));
      tr.appendChild(el('td', '', x.op === 'issue' ? x.n + (x.n === 1 ? ' code' : ' codes') + (x.note ? ' (' + x.note + ')' : '') : x.code + (x.months ? ' (+' + x.months + ' mo)' : '')));
      b.appendChild(tr);
    }
  }
  $('a-kform').addEventListener('submit', (e) => { e.preventDefault(); key = $('a-key').value.trim(); if (key.length < 32) { say('a-kmsg', 'That key is too short. Your admin key has at least 32 characters.'); return; } say('a-kmsg', 'Checking…', true); unlock(); });
  $('a-fform').addEventListener('submit', (e) => { e.preventDefault(); find(); });
  $('a-iform').addEventListener('submit', (e) => { e.preventDefault(); issue(); });
  $('a-out').addEventListener('click', () => lock('Locked.'));
  for (const t of ['find', 'issue', 'log']) $('a-t-' + t).addEventListener('click', () => tab(t));
  $('a-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(made.join('\n')); say('a-imsg', 'Copied ' + made.length + (made.length === 1 ? ' code.' : ' codes.'), true); } catch (e) { say('a-imsg', 'Couldn’t copy. Select the codes and copy them by hand.'); } });
  $('a-csv').addEventListener('click', () => {
    const a = el('a'); a.href = URL.createObjectURL(new Blob(['code\n' + made.join('\n') + '\n'], { type: 'text/csv' })); a.download = 'library-codes.csv';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  $('a-clear').addEventListener('click', () => { made = []; $('a-made').hidden = true; say('a-imsg', ''); });
  for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, () => { last = Date.now(); }, true);
  setInterval(() => { if (key && Date.now() - last > IDLE) lock('Locked after 15 minutes without activity.'); }, 20000);
  if (key) unlock(); else $('a-lock').hidden = false;
})();
