/* Main page logic, from design/Main.dc.html */
DC.define('Main', class Component extends DCLogic {
  /* The first draw replaces the page as sent. On a slow phone the student may already be at the question
     by then, so note where it is and put it back in the same place, with focus on its heading. */
  componentDidMount() {
    const was = this.dqWas, h = document.getElementById('question-of-the-day');
    if (!was || !h) return;
    if (was.focus) h.focus({ preventScroll: true });
    const nav = performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
    if (nav && nav.type !== 'navigate') return; /* reload and Back: the browser restores the place itself */
    if (was.focus && was.top > 141) { /* still on its way there: finish, and again once the smooth scroll has stopped */
      const go = () => h.scrollIntoView({ behavior: 'instant' });
      go(); requestAnimationFrame(() => requestAnimationFrame(go));
    } else if (was.top < window.innerHeight / 2) window.scrollBy({ top: h.getBoundingClientRect().top - was.top, behavior: 'instant' });
  }
  renderVals() {
    const st = this.state || {};
    if (this.dqWas === undefined) {
      const h = document.getElementById('question-of-the-day');
      this.dqWas = h && h.getBoundingClientRect ? { top: h.getBoundingClientRect().top, focus: document.activeElement === h } : null;
    }
    const open = !!st.coursesOpen;
    const hero = !!st.heroDone;
    const cta = !!st.ctaDone;
    if (!this.heroVideo) {
      this.heroVideo = (el) => {
        if (!el) return;
        try {
          el.muted = true;
          const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          const c = navigator.connection || {}; const lite = reduce || c.saveData || /(^|-)2g|3g/.test(c.effectiveType || '') || c.type === 'cellular' || !window.matchMedia || window.matchMedia('(max-width: 760px)').matches;
          if (lite) { el.pause(); } else { if (!el.getAttribute('src') && el.dataset.src) el.src = el.dataset.src; const pr = el.play(); if (pr && pr.catch) pr.catch(() => {}); }
        } catch (e) {}
      };
    }
    const DQ = (window.STATRN_DQ && window.STATRN_DQ.length) ? window.STATRN_DQ : [["Chapter 1", "A patient lies face up on the stretcher. Which term do you chart?", ["Prone", "Supine", "Supinated", "Pronated"], 1, "Supine means lying face up. Supinated describes the forearm, palms up or forward."]];
    const ls = (k, d) => { try { const v = window.localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
    const lsSet = (k, v) => { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
    const now = new Date();
    const dayKey = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
    const dayNum = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    const dqIdx = (dayNum * 37 + 11) % DQ.length;
    const dq = DQ[dqIdx];
    const dqMulti = Array.isArray(dq[3]);
    const dqOrd = window.STATRN_ORDER(dq[1], dq[2]); // display order; the saved answer keeps each choice's own index
    const dqLog = ls('statrn-daily', {});
    const dqToday = dqLog[dayKey] && (!dqLog[dayKey].p || dqLog[dayKey].p === dq[1]) ? dqLog[dayKey] : null;
    const dqSel = st.dqSel || [];
    const dqDone = !!dqToday;
    const dqRightFn = (a) => dqMulti ? (Array.isArray(a) && a.length === dq[3].length && a.every((x) => dq[3].includes(x))) : a === dq[3];
    const dqRecord = (a) => { const log = ls('statrn-daily', {}); if (!log[dayKey] || (log[dayKey].p && log[dayKey].p !== dq[1])) { log[dayKey] = { a, right: dqRightFn(a), p: dq[1] }; lsSet('statrn-daily', log); if (!dqRightFn(a)) { const mm = ls('statrn-missed', []); if (!mm.some((m) => m.n === dq[0] && m.p === dq[1])) { mm.push({ n: dq[0], p: dq[1] }); lsSet('statrn-missed', mm); } } } this.setState({ dqTick: (st.dqTick || 0) + 1 }); };
    const streak = (() => { let n = 0; const d = new Date(now); if (!dqLog[dayKey]) d.setDate(d.getDate() - 1); for (;;) { const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); if (!dqLog[k]) break; n++; d.setDate(d.getDate() - 1); } return n; })();
    const L = ['A', 'B', 'C', 'D', 'E'];
    const dqOpt = 'width: 100%; min-height: 48px; padding: 10px 14px; border-radius: 8px; font: inherit; font-size: 16px; line-height: 1.4; text-align: left; cursor: pointer; color: #0F1B2D; ';
    const dqAns = dqDone ? dqToday.a : null;
    const dqAnswerText = dqOrd.map((i, k) => ((dqMulti ? dq[3].includes(i) : i === dq[3]) ? L[k] : '')).filter(Boolean).join(', ');
    const setLS = (pairs) => () => { try { pairs.forEach(([k, v]) => window.localStorage.setItem(k, v)); } catch (e) {} };
    const dProg = ls('statrn-progress', {});
    const dMissed = ls('statrn-missed', []);
    const dPrep = ls('statrn-prep', { ch: [], date: '' });
    let dCourse = '', dChap = '';
    try { dCourse = window.localStorage.getItem('statrn-course') || ''; dChap = window.localStorage.getItem('statrn-chapter') || ''; } catch (e) {}
    const dPage = /Patho/.test(dCourse) ? 'PathoChapter.dc.html' : /Pharm/.test(dCourse) ? 'PharmChapter.dc.html' : /^OB/.test(dCourse) ? 'OBChapter.dc.html' : dCourse === 'Med-Surg I' ? 'MS1Chapter.dc.html' : dCourse === 'Med-Surg II' ? 'MS2Chapter.dc.html' : dCourse === 'Critical Care' ? 'CCChapter.dc.html' : dCourse === 'Fundamentals' ? 'FundChapter.dc.html' : /Pediatric/.test(dCourse) ? 'PedsChapter.dc.html' : dCourse === 'Mental Health' ? 'MHChapter.dc.html' : 'Chapter.dc.html';
    const dHasLast = !!(dChap && /Anatomy|Patho|Pharm|Pediatric|^OB|^Med-Surg I$/.test(dCourse));
    const dStudied = Object.keys(dProg).length;
    const dDays = (() => { if (!dPrep.date) return null; const t = new Date(dPrep.date + 'T00:00:00'); const n0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()); return Math.round((t - n0) / 86400000); })();
    /* The cards sit above the question of the day. Whether they show is settled when the page opens,
       so a first answer never pushes the question down; they appear on the next visit. */
    if (this.dashOn === undefined) this.dashOn = dHasLast || dStudied > 0 || Object.keys(dqLog).length > 0 || dMissed.length > 0 || !!dPrep.date;
    return {
      dashOn: this.dashOn,
      dashHasLast: dHasLast,
      dashLastHref: dPage,
      dashLastGo: () => {},
      dashLastTitle: dChap || 'Your last chapter',
      dashLastCourse: dCourse.replace('Anatomy & Physiology', 'A&P'),
      dashPrepGo: () => { try { window.localStorage.setItem('statrn-tools-tab', 'prep'); } catch (e) {} },
      dashExamBig: dDays === null ? 'Set your exam date' : dDays > 1 ? dDays + ' days to go' : dDays === 1 ? 'Exam tomorrow' : dDays === 0 ? 'Exam today. You got this.' : 'Exam done',
      dashExamSub: dDays === null ? 'Get a day-by-day study plan →' : dDays >= 0 ? (dPrep.ch || []).length + ' chapters in your plan →' : 'Set your next exam →',
      dashStreak: streak ? streak + '-day streak' : 'Start a streak',
      dashStreakSub: dqLog[dayKey] ? 'Done for today. See you tomorrow.' : 'Today\u2019s question is waiting ↓',
      dashWeakGo: () => { try { window.localStorage.setItem('statrn-tools-tab', 'weak'); } catch (e) {} },
      dashWeakBig: dMissed.length ? dMissed.length + (dMissed.length === 1 ? ' question' : ' questions') + ' to review' : 'No misses yet',
      dashWeakSub: dMissed.length ? 'Redo the ones you missed →' : 'Wrong answers land here →',
      dashChapters: dStudied ? 'You have opened ' + dStudied + (dStudied === 1 ? ' chapter.' : ' chapters.') : '',
      dqDate: now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
      dqStreak: streak ? streak + '-day streak' : 'Start a streak',
      dqTag: dq[0] + (dqMulti ? ' · Select all that apply' : ''),
      dqPrompt: dq[1],
      dqOptions: dqOrd.map((i, k) => {
        const text = dq[2][i];
        const chosen = dqDone ? (dqMulti ? dqAns.includes(i) : dqAns === i) : dqSel.includes(i);
        const correct = dqMulti ? dq[3].includes(i) : dq[3] === i;
        let look = 'border: 1px solid #C5CCD6; background: #FFFFFF;';
        if (dqDone && correct) look = 'border: 2px solid #1F7A4D; background: #EAF6EF; font-weight: 600;';
        else if (dqDone && chosen) look = 'border: 2px solid #B3192E; background: #FDECEE;';
        else if (!dqDone && chosen) look = 'border: 2px solid #0F1B2D; background: #FFFFFF; font-weight: 600;';
        return { label: (dqMulti ? (chosen ? '☑ ' : '☐ ') : '') + L[k] + '. ' + text, on: chosen ? 'true' : 'false', style: dqOpt + look,
          pick: () => { if (dqDone) return; if (dqMulti) { this.setState({ dqSel: dqSel.includes(i) ? dqSel.filter((x) => x !== i) : dqSel.concat(i).sort() }); } else { dqRecord(i); } } };
      }),
      dqShowCheck: dqMulti && !dqDone,
      dqCheck: () => { if (dqSel.length) dqRecord(dqSel.slice().sort()); },
      dqAnswered: dqDone,
      dqVerdict: dqDone ? (dqToday.right ? 'Correct!' : (dqMulti ? 'Not quite. The answers are ' : 'Not quite. The answer is ') + dqAnswerText + '.') : '',
      dqVerdictStyle: dqDone && dqToday.right ? 'color: #1F7A4D' : 'color: #B3192E',
      dqRationale: dq[4],
      dqChapter: dq[0],
      dqHref: dq[0].startsWith('Peds Ch. ') ? 'PedsChapter.dc.html' : dq[0].startsWith('Patho Ch. ') ? 'PathoChapter.dc.html' : dq[0].startsWith('Pharm Ch. ') ? 'PharmChapter.dc.html' : dq[0].startsWith('OB Ch. ') ? 'OBChapter.dc.html' : dq[0].startsWith('MS1 Ch. ') ? 'MS1Chapter.dc.html' : dq[0].startsWith('MS2 Ch. ') ? 'MS2Chapter.dc.html' : dq[0].startsWith('CC Ch. ') ? 'CCChapter.dc.html' : 'Chapter.dc.html',
      dqOpen: setLS([['statrn-course', dq[0].startsWith('Patho Ch. ') ? 'Pathophysiology' : dq[0].startsWith('Pharm Ch. ') ? 'Pharmacology' : dq[0].startsWith('OB Ch. ') ? 'OB / Maternal-Newborn' : dq[0].startsWith('MS1 Ch. ') ? 'Med-Surg I' : dq[0].startsWith('MS2 Ch. ') ? 'Med-Surg II' : dq[0].startsWith('CC Ch. ') ? 'Critical Care' : dq[0].startsWith('Peds Ch. ') ? 'Pediatrics' : (dq[0] === 'Atlas A' || parseInt(dq[0].split(' ')[1], 10) <= 12) ? 'Anatomy & Physiology I' : 'Anatomy & Physiology II'], ['statrn-chapter', (dq[0].startsWith('Patho Ch. ') || dq[0].startsWith('Pharm Ch. ')) ? 'Chapter ' + dq[0].slice(10) : dq[0].startsWith('Peds Ch. ') ? 'Chapter ' + dq[0].slice(9) : dq[0].startsWith('OB Ch. ') ? 'Chapter ' + dq[0].slice(7) : dq[0].startsWith('MS1 Ch. ') ? 'Chapter ' + dq[0].slice(8) : dq[0].startsWith('MS2 Ch. ') ? 'Chapter ' + dq[0].slice(8) : dq[0].startsWith('CC Ch. ') ? 'Chapter ' + dq[0].slice(7) : dq[0]]]),
      dqMsg: st.dqMsg || '', dqHasMsg: !!st.dqMsg,
      dqShare: async () => {
        const text = 'STAT-RN question of the day: ' + (dqDone && dqToday.right ? 'I got it right' : 'try this one') + (streak > 1 ? ' (' + streak + '-day streak)' : '') + '. Free nursing study notes: statrneducation.com';
        try { if (navigator.share) { await navigator.share({ title: 'STAT-RN question of the day', text }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
        try { await navigator.clipboard.writeText(text); this.setState({ dqMsg: 'Copied to share' }); } catch (e) { this.setState({ dqMsg: '' }); }
      },
      openNew: setLS([['statrn-course', 'OB / Maternal-Newborn'], ['statrn-chapter', 'Chapter 1']]),
      openExam: setLS([['statrn-tools-tab', 'prep']]),
      heroVideo: this.heroVideo,
      accent: this.props.accent ?? '#C8102E',
      coursesOpen: open,
      heroDone: hero, heroOpen: !hero,
      ctaDone: cta, ctaOpen: !cta,
      heroSubmit: () => this.setState({ heroDone: true }),
      ctaSubmit: () => this.setState({ ctaDone: true }),
      toggleCourses: () => this.setState({ coursesOpen: !open })
    };
  }
});
