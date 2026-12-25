/* STAT-RN NCLEX question of the day. Same question as the home page each day.
   Answers, streak and history stay in this browser (localStorage). Nothing is sent anywhere. */
DC.define('Qotd', class Component extends DCLogic {
  renderVals() {
    const st = this.state || {};
    const DQ = window.STATRN_DQ || [];
    const ls = (k, d) => { try { const v = window.localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
    const lsSet = (k, v) => { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
    const key = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const now = new Date();
    const dayOf = (off) => { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - off); return d; };
    const qFor = (d) => DQ.length ? DQ[(Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) * 37 + 11) % DQ.length] : null;
    const off = st.off || 0;                       // 0 = today, 1..7 = past days (practice)
    const day = dayOf(off), dayKey = key(day), dq = qFor(day);
    if (!dq) return { qReady: false, qLoading: true };
    const multi = Array.isArray(dq[3]);
    const ord = window.STATRN_ORDER(dq[1], dq[2]);  // display order; the saved answer keeps each choice's own index
    const right = (a) => multi ? (Array.isArray(a) && a.length === dq[3].length && a.every((x) => dq[3].includes(x))) : a === dq[3];
    const log = ls('statrn-daily', {});
    const prac = ls('statrn-daily-practice', {});
    const rec0 = off === 0 ? log[dayKey] : prac[dayKey]; const rec = rec0 && (!rec0.p || rec0.p === dq[1]) ? rec0 : null;
    const done = !!rec;
    const sel = st.sel || [];
    const L = ['A', 'B', 'C', 'D', 'E', 'F'];
    const record = (a) => {
      if (off === 0) {
        const l = ls('statrn-daily', {});
        if (!l[dayKey] || (l[dayKey].p && l[dayKey].p !== dq[1])) { l[dayKey] = { a, right: right(a), p: dq[1] }; lsSet('statrn-daily', l);
          if (!right(a)) { const mm = ls('statrn-missed', []); if (!mm.some((m) => m.n === dq[0] && m.p === dq[1])) { mm.push({ n: dq[0], p: dq[1] }); lsSet('statrn-missed', mm); } } }
      } else { const p = ls('statrn-daily-practice', {}); p[dayKey] = { a, right: right(a), p: dq[1] }; lsSet('statrn-daily-practice', p); }
      this.setState({ sel: [], tick: (st.tick || 0) + 1 });
    };
    const streak = (() => { let n = 0; const d = new Date(now.getFullYear(), now.getMonth(), now.getDate()); if (!log[key(d)]) d.setDate(d.getDate() - 1); for (;;) { if (!log[key(d)]) break; n++; d.setDate(d.getDate() - 1); } return n; })();
    const all = Object.values(log), nRight = all.filter((x) => x.right).length;
    const course = (c) => c.startsWith('Peds') ? ['Pediatrics', 'pediatrics', c.slice(9)] : c.startsWith('Patho') ? ['Pathophysiology', 'pathophysiology', c.slice(10)]
      : c.startsWith('Pharm') ? ['Pharmacology', 'pharmacology', c.slice(10)] : c.startsWith('OB') ? ['OB', 'ob-maternal-newborn', c.slice(7)]
      : c.startsWith('MS1') ? ['Med-Surg I', 'med-surg-1', c.slice(8)] : c.startsWith('MS2') ? ['Med-Surg II', 'med-surg-2', c.slice(8)]
      : c.startsWith('CC') ? ['Critical Care', 'critical-care', c.slice(7)] : c.startsWith('Fund') ? ['Fundamentals', 'fundamentals', c.slice(9)] : c.startsWith('MH') ? ['Mental Health', 'mental-health', c.slice(7)] : c === 'Atlas A' ? ['A&P I', 'anatomy-physiology-1', 'A']
      : (+c.split(' ')[1] <= 12 ? ['A&P I', 'anatomy-physiology-1', c.split(' ')[1]] : ['A&P II', 'anatomy-physiology-2', c.split(' ')[1]]);
    const [cName, cPath, cNum] = course(dq[0]);
    const href = '/' + cPath + '/' + (cNum === 'A' ? 'atlas-a' : 'chapter-' + String(cNum).padStart(2, '0')) + '/';
    const ans = done ? rec.a : null;
    const ansText = ord.map((i, k) => ((multi ? dq[3].includes(i) : i === dq[3]) ? L[k] : '')).filter(Boolean).join(', ');
    const base = 'width: 100%; min-height: 52px; padding: 12px 16px; border-radius: 10px; font: inherit; font-size: 17px; line-height: 1.45; text-align: left; cursor: pointer; color: #0F1B2D; ';
    const fmt = (d) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    const short = (d) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    const past = [1, 2, 3, 4, 5, 6, 7].map((o) => { const d = dayOf(o), k = key(d), q = qFor(d), r = log[k] || prac[k];
      return { date: short(d), tag: course(q[0])[0], text: q[1].length > 96 ? q[1].slice(0, 93).replace(/\s+\S*$/, '') + '…' : q[1],
        mark: r ? (r.right ? '✓ Right' : '✕ Missed') : 'Not tried', markStyle: 'font-size: 13px; font-weight: 700; white-space: nowrap; color: ' + (r ? (r.right ? '#1F7A4D' : '#B3192E') : '#5B6676'),
        open: () => { this.setState({ off: o, sel: [] }); try { document.getElementById('qotd-card').scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} } }; });
    return {
      qReady: true, qLoading: false,
      qDate: off === 0 ? fmt(day) : 'Practice · ' + fmt(day),
      qIsPast: off > 0, qBack: () => this.setState({ off: 0, sel: [] }),
      qTag: cName + ' · ' + dq[0].replace(/^(Peds|Patho|Pharm|OB|MS1|MS2|CC|Fund|MH) /, '') + (multi ? ' · Select all that apply' : ''),
      qPrompt: dq[1],
      qOptions: ord.map((i, k) => {
        const text = dq[2][i];
        const chosen = done ? (multi ? ans.includes(i) : ans === i) : sel.includes(i);
        const ok = multi ? dq[3].includes(i) : dq[3] === i;
        let look = 'border: 1.5px solid #C5CCD6; background: #FFFFFF;';
        if (done && ok) look = 'border: 2px solid #1F7A4D; background: #EAF6EF; font-weight: 600;';
        else if (done && chosen) look = 'border: 2px solid #B3192E; background: #FDECEE;';
        else if (!done && chosen) look = 'border: 2px solid #0F1B2D; background: #FFFFFF; font-weight: 600;';
        return { label: (multi ? (chosen ? '☑ ' : '☐ ') : '') + L[k] + '. ' + text, on: chosen ? 'true' : 'false', style: base + look,
          pick: () => { if (done) return; if (multi) this.setState({ sel: sel.includes(i) ? sel.filter((x) => x !== i) : sel.concat(i).sort() }); else record(i); } };
      }),
      qShowCheck: multi && !done, qCheck: () => { if (sel.length) record(sel.slice().sort()); },
      qAnswered: done,
      qVerdict: done ? (rec.right ? 'Correct!' : (multi ? 'Not quite. The answers are ' : 'Not quite. The answer is ') + ansText + '.') : '',
      qVerdictStyle: done && rec.right ? 'color: #1F7A4D' : 'color: #B3192E',
      qRationale: dq[4], qHref: href, qChapter: cName + ' ' + (cNum === 'A' ? 'Atlas A' : 'chapter ' + cNum),
      qStreak: streak ? streak + '-day streak' : 'Start a streak today',
      qCount: all.length ? all.length + (all.length === 1 ? ' question answered' : ' questions answered') : 'No answers yet',
      qPct: all.length ? Math.round(100 * nRight / all.length) + '% right' : '—',
      qPast: past,
      qMsg: st.msg || '', qHasMsg: !!st.msg,
      qShare: async () => {
        const text = 'STAT-RN NCLEX question of the day: ' + (done && rec.right ? 'I got it right' : 'can you get this one?') + (streak > 1 ? ' (' + streak + '-day streak)' : '') + ' statrneducation.com/study-tools/question-of-the-day/';
        try { if (navigator.share) { await navigator.share({ title: 'STAT-RN question of the day', text }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
        try { await navigator.clipboard.writeText(text); this.setState({ msg: 'Copied to share' }); } catch (e) { this.setState({ msg: '' }); }
      },
    };
  }
});
