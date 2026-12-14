/* PedsDose page logic, from design/PedsDose.dc.html */
DC.define('PedsDose', class Component extends DCLogic {
  renderVals() {
    const st = this.state || {};
    const g = (k, d) => (st[k] !== undefined ? st[k] : d);
    const w = g('w', ''), wu = g('wu', 'kg'), u = g('u', 'mg'), basis = g('basis', 'day'), f = g('f', 3);
    const lo = g('lo', ''), hi = g('hi', ''), dose = g('dose', ''), maxS = g('maxS', ''), maxD = g('maxD', ''), ca = g('ca', ''), cv = g('cv', '');
    const num = (v) => { const s = String(v == null ? '' : v).replace(/,/g, '').trim(); if (!/^\d*\.?\d+$|^\d+\.$/.test(s)) return NaN; return parseFloat(s); };
    const fmt = (n, d) => { const p = Math.pow(10, d == null ? 2 : d); const r = Math.round(n * p) / p; return r.toLocaleString('en-US', { maximumFractionDigits: d == null ? 2 : d }); };
    const set = (k) => (e) => { const v = e && e.target ? String(e.target.value).slice(0, 12) : ''; this.setState({ [k]: v }); };
    const pillOn = 'min-height: 44px; padding: 8px 14px; border-radius: 999px; font: inherit; font-size: 15px; cursor: pointer; border: 1px solid #0F1B2D; background: #0F1B2D; color: #FFFFFF; font-weight: 600';
    const pillOff = 'min-height: 44px; padding: 8px 14px; border-radius: 999px; font: inherit; font-size: 15px; cursor: pointer; border: 1px solid #C5CCD6; background: #FFFFFF; color: #0F1B2D';
    const opts = (list, cur, key) => list.map(([id, label]) => ({ label, on: id === cur ? 'true' : 'false', style: id === cur ? pillOn : pillOff, pick: () => this.setState({ [key]: id }) }));
    const FREQ = [[1, 'q24h · 1/day'], [2, 'q12h · 2/day'], [3, 'q8h · 3/day'], [4, 'q6h · 4/day'], [6, 'q4h · 6/day']];
    const fLabel = { 1: 'q24h', 2: 'q12h', 3: 'q8h', 4: 'q6h', 6: 'q4h' }[f];
    const EX = [
      ['Amoxicillin', { w: '44', wu: 'lb', u: 'mg', basis: 'day', lo: '25', hi: '50', dose: '250', f: 3, maxS: '', maxD: '', ca: '250', cv: '5' }],
      ['Acetaminophen', { w: '15', wu: 'kg', u: 'mg', basis: 'dose', lo: '10', hi: '15', dose: '325', f: 4, maxS: '1000', maxD: '', ca: '160', cv: '5' }],
      ['Ibuprofen', { w: '22', wu: 'lb', u: 'mg', basis: 'dose', lo: '5', hi: '10', dose: '40', f: 4, maxS: '400', maxD: '', ca: '100', cv: '5' }]
    ];
    const EMPTY = { w: '', wu: 'kg', u: 'mg', basis: 'day', lo: '', hi: '', dose: '', f: 3, maxS: '', maxD: '', ca: '', cv: '' };

    const alerts = [], steps = [];
    const alert = (lvl, head, text) => alerts.push({ head, text, style: 'padding: 12px 14px; border-radius: 10px; font-size: 15px; line-height: 1.5; ' + (lvl === 'stop' ? 'background: #FDECEE; border: 1px solid #F7B6C0; color: #7A0F1F' : 'background: #FFF4D6; border: 1px solid #F0D58A; color: #5C3D00') });
    const dot = (c) => 'flex: 0 0 auto; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 15px; color: #FFFFFF; background: ' + c;
    const step = (title, math, note, c) => steps.push({ n: String(steps.length + 1), title, math, note, dot: dot(c || '#0F1B2D') });
    const box = (bg, bd, fg) => 'display: flex; flex-direction: column; gap: 6px; padding: 20px; border-radius: 14px; background: ' + bg + '; border: 2px solid ' + bd + '; color: ' + fg;
    let v = { k: 'Waiting for numbers', t: 'Start with the weight', b: "Enter the child's weight, or tap a practice order to see it worked out.", s: box('#FFFFFF', '#E1E5EB', '#0F1B2D') };

    const W = num(w);
    let kg = NaN;
    if (w !== '' && !(W > 0)) alert('stop', 'Check the weight.', 'Enter a number, such as 18.5.');
    if (W > 0) {
      kg = Math.round((wu === 'lb' ? W / 2.2 : W) * 10) / 10;
      if (wu === 'lb') step('Convert pounds to kilograms', fmt(W, 1) + ' lb ÷ 2.2 = ' + fmt(kg, 1) + ' kg', 'Round the weight to the tenths place, then use kg for every step.');
      else step('Weight in kilograms', fmt(kg, 1) + ' kg (about ' + fmt(kg * 2.2, 1) + ' lb)', "Match this to the weight in kg on the chart or MAR.");
      if (kg < 0.4 || kg > 150) { alert('stop', 'This weight looks wrong.', 'A child usually weighs between 0.4 and 150 kg. Recheck the number and the unit.'); kg = NaN; }
      else if (wu === 'kg' && kg > 90) alert('warn', 'Is this weight in pounds?', 'Dosing on a weight in pounds more than doubles the dose. Confirm the unit.');
      else if (wu === 'lb' && W < 4.5) alert('warn', 'Is this weight in kilograms?', 'This is under 2 kg. Confirm the unit, or use a neonatal reference.');
    }

    let L = num(lo), H = hi === '' ? L : num(hi), doseLo = NaN, doseHi = NaN, dayLo = NaN, dayHi = NaN;
    if (lo !== '' && !(L >= 0)) alert('stop', 'Check the safe range.', 'Enter numbers only, such as 25 and 50.');
    else if (L > H) alert('stop', 'The range is backward.', 'The low number is bigger than the high number. Swap them.');
    else if (kg > 0 && L > 0 && H > 0) {
      const ru = u + '/kg/' + (basis === 'day' ? 'day' : 'dose');
      const rng = (a, b, d) => (a === b ? fmt(a, d) : fmt(a, d) + ' to ' + fmt(b, d));
      if (basis === 'day') {
        dayLo = L * kg; dayHi = H * kg; doseLo = dayLo / f; doseHi = dayHi / f;
        step('Find the safe daily range', fmt(kg, 1) + ' kg × ' + rng(L, H, 3) + ' ' + ru + ' = ' + rng(dayLo, dayHi) + ' ' + u + '/day',
          'Divided ' + fLabel + ' (' + f + ' doses): ' + rng(doseLo, doseHi) + ' ' + u + ' per dose.');
      } else {
        doseLo = L * kg; doseHi = H * kg; dayLo = doseLo * f; dayHi = doseHi * f;
        step('Find the safe range per dose', fmt(kg, 1) + ' kg × ' + rng(L, H, 3) + ' ' + ru + ' = ' + rng(doseLo, doseHi) + ' ' + u + ' per dose',
          'Given ' + fLabel + ' (' + f + ' doses), that is ' + rng(dayLo, dayHi) + ' ' + u + '/day.');
      }
    }

    const D = num(dose), MS = num(maxS), MD = num(maxD);
    if (dose !== '' && !(D > 0)) alert('stop', 'Check the ordered dose.', 'Enter a number, such as 250.');
    if (maxS !== '' && !(MS > 0)) alert('stop', 'Check the max per dose.', 'Enter a number, or leave it blank.');
    if (maxD !== '' && !(MD > 0)) alert('stop', 'Check the max per day.', 'Enter a number, or leave it blank.');
    let verdict = '';
    if (D > 0 && doseHi > 0) {
      const day = D * f, r2 = (n) => Math.round(n * 100) / 100;
      const cmp = basis === 'day' ? day : D, cLo = basis === 'day' ? dayLo : doseLo, cHi = basis === 'day' ? dayHi : doseHi, per = basis === 'day' ? u + '/day' : u + ' per dose';
      const math = basis === 'day' ? fmt(D) + ' ' + u + ' × ' + f + ' doses = ' + fmt(day) + ' ' + u + '/day' : fmt(D) + ' ' + u + ' per dose (' + fmt(day) + ' ' + u + '/day)';
      if (r2(cmp) < r2(cLo)) verdict = 'low'; else if (r2(cmp) > r2(cHi)) verdict = 'high'; else verdict = 'safe';
      const word = { safe: 'Inside the safe range of ' + fmt(cLo) + (cLo === cHi ? '' : ' to ' + fmt(cHi)) + ' ' + per + '.', low: 'Below the safe range of ' + fmt(cLo) + ' to ' + fmt(cHi) + ' ' + per + '.', high: 'Above the safe range of ' + fmt(cLo) + ' to ' + fmt(cHi) + ' ' + per + '.' }[verdict];
      step('Compare the order to the range', math, word, verdict === 'safe' ? '#1E7B4F' : verdict === 'low' ? '#9A6700' : '#C8102E');
      if (D >= doseHi * 9.5) alert('stop', 'Possible tenfold error.', 'The order is about ' + fmt(D / doseHi, 0) + ' times the top of the range. Look for a misplaced decimal or a mg/mcg mix-up.');
      else if (doseLo > 0 && D <= doseLo / 9.5) alert('stop', 'Possible tenfold error.', 'The order is about one-tenth of the range or less. Look for a misplaced decimal or a mg/mcg mix-up.');

      const capNotes = [];
      if (MS > 0 && D > MS) { verdict = 'high'; capNotes.push(fmt(D) + ' ' + u + ' is above the max of ' + fmt(MS) + ' ' + u + ' per dose.'); }
      if (MD > 0 && day > MD) { verdict = 'high'; capNotes.push(fmt(day) + ' ' + u + '/day is above the max of ' + fmt(MD) + ' ' + u + '/day.'); }
      if (MS > 0 || MD > 0) {
        if (MS > 0 && doseHi > MS) capNotes.push('For this weight, the mg/kg math tops the max. The max wins: give no more than ' + fmt(MS) + ' ' + u + ' per dose.');
        if (MD > 0 && dayHi > MD) capNotes.push('For this weight, the daily mg/kg math tops the max. The max wins: no more than ' + fmt(MD) + ' ' + u + '/day.');
        step('Check the max dose', (MS > 0 ? 'Max ' + fmt(MS) + ' ' + u + '/dose' : '') + (MS > 0 && MD > 0 ? ' · ' : '') + (MD > 0 ? 'Max ' + fmt(MD) + ' ' + u + '/day' : ''),
          capNotes.length ? capNotes.join(' ') : 'The order is at or under the max.', capNotes.length && (D > MS && MS > 0 || day > MD && MD > 0) ? '#C8102E' : '#1E7B4F');
      } else step('Check the max dose', 'No max entered', 'Look it up. Many drugs cap at the adult dose, even for a heavy child.', '#5B6676');
    }

    const CA = num(ca), CV = num(cv);
    if ((ca !== '' && !(CA > 0)) || (cv !== '' && !(CV > 0))) alert('stop', 'Check the concentration.', 'Enter it as an amount per mL, such as 250 ' + u + ' per 5 mL.');
    if (D > 0 && CA > 0 && CV > 0 && verdict) {
      const mL = D / CA * CV;
      step('Work out the volume', fmt(D) + ' ' + u + ' ÷ ' + fmt(CA) + ' ' + u + ' × ' + fmt(CV) + ' mL = ' + fmt(mL) + ' mL',
        verdict === 'safe' ? 'Draw up ' + fmt(mL) + ' mL in an oral syringe for liquids. Round per your facility policy.' : "Practice math only. Don't draw this up until the provider clarifies the order.",
        verdict === 'safe' ? '#0F1B2D' : '#5B6676');
      if (mL < 0.1) alert('warn', 'Very small volume.', 'Under 0.1 mL is hard to measure. Confirm the concentration and the syringe with pharmacy.');
    }

    const stops = alerts.some((a) => /#FDECEE/.test(a.style));
    if (verdict === 'safe' && !stops) v = { k: 'Result', t: 'Within the safe range you entered', b: 'The order is inside the safe range and under any max you entered. Still do your rights of med administration.', s: box('#E8F5EE', '#1E7B4F', '#0F3D27') };
    else if (verdict === 'high') v = { k: 'Result', t: 'Do not give. Hold and call the provider.', b: 'The order is above the safe range or the max dose. Clarify it before you give anything, and document that you held it.', s: box('#FDECEE', '#C8102E', '#7A0F1F') };
    else if (verdict === 'low') v = { k: 'Result', t: 'Below the safe range. Clarify first.', b: 'An underdose may not work. Hold and clarify with the provider before you give it.', s: box('#FFF4D6', '#9A6700', '#5C3D00') };
    else if (verdict === 'safe' && stops) v = { k: 'Result', t: 'Fix the flagged numbers first', b: 'The math lands in range, but a safety check failed. Recheck before you trust the result.', s: box('#FFF4D6', '#9A6700', '#5C3D00') };
    else if (kg > 0) v = { k: 'Next step', t: !(L > 0) ? 'Add the safe range' : 'Add the ordered dose', b: !(L > 0) ? 'Find the mg/kg range in your drug reference, then pick per day or per dose.' : 'Enter the dose on the order and how often it is given.', s: box('#FFFFFF', '#E1E5EB', '#0F1B2D') };

    return {
      w, u, lo, hi, dose, maxS, maxD, ca, cv,
      rangeUnit: u + '/kg/' + (basis === 'day' ? 'day' : 'dose'),
      wUnits: opts([['kg', 'kg'], ['lb', 'lb']], wu, 'wu'),
      dUnits: opts([['mg', 'mg'], ['mcg', 'mcg']], u, 'u'),
      bases: opts([['day', 'Per day (divided)'], ['dose', 'Per dose']], basis, 'basis'),
      freqs: opts(FREQ, f, 'f'),
      examples: EX.map(([label, s]) => ({ label, pick: () => this.setState(Object.assign({}, s)) })),
      clearAll: () => this.setState(Object.assign({}, EMPTY)),
      setW: set('w'), setLo: set('lo'), setHi: set('hi'), setDose: set('dose'), setMaxS: set('maxS'), setMaxD: set('maxD'), setCa: set('ca'), setCv: set('cv'),
      alerts, hasAlerts: alerts.length > 0, steps, hasSteps: steps.length > 0,
      vKicker: v.k, vTitle: v.t, vBody: v.b, vStyle: v.s
    };
  }
});
