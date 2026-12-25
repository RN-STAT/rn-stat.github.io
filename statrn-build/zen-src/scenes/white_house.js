    { name: 'white house', snd: ['birds', 'wind', 'ocean'], draw: function (t, dt) {
      var s = this.s || (this.s = {}), key = W + 'x' + H + 'x' + DPR, i, j, c, x, y, a, T = t * speed;
      if (s.key !== key) { this.build(s); s.key = key; }
      /* one irregular breeze drives every leaf, flower and blade */
      var gust = (.55 * Math.sin(T * .37) + .3 * Math.sin(T * .93 + 1.3) + .15 * Math.sin(T * 2.1 + .4)) * (.6 + .4 * Math.sin(T * .11 + 2));
      cx.drawImage(s.bg, 0, 0, W, H);
      /* soft fair-weather clouds crossing the clear sky, evenly spaced so one is always in view; they wrap out of sight */
      for (i = 0; i < s.cl.length; i++) { c = s.cl[i]; x = ((c.x + T * c.v) % c.sp) - c.w; if (x > W) continue; cx.globalAlpha = c.a; cx.drawImage(c.c, x, c.y, c.w, c.h); }
      cx.globalAlpha = 1;
      /* light moving on the far strip of sea */
      for (i = 0; i < s.sh.length; i++) {
        c = s.sh[i]; a = Math.sin(T * c.f + c.p); if (a < .2) continue;
        x = c.x + Math.sin(T * .17 + c.p) * 9; if (x + c.w > s.seaX1 || (x + c.w > s.hx0 - 1 && x < s.hx1 + 1)) continue;
        cx.fillStyle = 'rgba(178,194,204,' + (a * c.a).toFixed(3) + ')'; cx.fillRect(x, c.y, c.w, 1);
      }
      /* a far sail drifting along the horizon */
      c = s.fb; x = ((c.x0 + T * .7) % (s.hx0 + 30)) - 15; y = c.y + Math.sin(T * .9) * .35;
      {
        cx.save(); cx.beginPath(); cx.rect(0, 0, s.hx0, H); cx.clip(); /* it slips behind the house */
        cx.fillStyle = '#C8C4BA'; cx.beginPath(); cx.moveTo(x, y - c.h); cx.lineTo(x + c.h * .42, y - c.h * .08); cx.lineTo(x, y - c.h * .08); cx.closePath(); cx.fill();
        cx.fillStyle = '#A3A39E'; cx.beginPath(); cx.moveTo(x - .5, y - c.h * .82); cx.lineTo(x - c.h * .3, y - c.h * .1); cx.lineTo(x - .5, y - c.h * .1); cx.closePath(); cx.fill();
        cx.fillStyle = '#2A333C'; cx.fillRect(x - c.h * .32, y - c.h * .08, c.h * .78, Math.max(1, c.h * .09)); cx.restore();
      }
      /* swallows far off, flapping then gliding */
      cx.strokeStyle = 'rgba(26,32,40,.72)'; cx.lineCap = 'round';
      for (i = 0; i < s.birds.length; i++) {
        c = s.birds[i]; var span = W + 120; x = ((c.x * span + T * c.v) % span) - 60; y = c.y + Math.sin(T * .21 + c.p) * 9 + Math.sin(T * .7 + c.p) * 2;
        var gl = Math.sin(T * .45 + c.p * 3) > .35 ? .15 : 1, w = Math.sin(T * c.f + c.p) * gl, tip = -c.s * (.22 + .5 * w);
        cx.lineWidth = Math.max(1, c.s * .22); cx.beginPath(); cx.moveTo(x - c.s, y + tip); cx.quadraticCurveTo(x - c.s * .45, y - c.s * .22 + tip * .25, x, y); cx.quadraticCurveTo(x + c.s * .45, y - c.s * .22 + tip * .25, x + c.s, y + tip); cx.stroke();
      }
      /* dappled leaf shadows moving on the plaster */
      cx.save(); var pl = s.poly; cx.beginPath(); cx.moveTo(pl[0], pl[1]); for (i = 2; i < pl.length; i += 2) cx.lineTo(pl[i], pl[i + 1]); cx.closePath(); cx.clip();
      c = s.sA; cx.globalAlpha = .36; cx.drawImage(c.c, c.x + gust * 1.8, c.y + gust * .5, c.w, c.h);
      c = s.sB; cx.globalAlpha = .3; cx.drawImage(c.c, c.x + gust * 4 + Math.sin(T * 1.6) * .9, c.y + gust * 1.2 + Math.sin(T * 1.1) * .5, c.w, c.h);
      cx.restore(); cx.globalAlpha = 1;
      /* geraniums in the window box nodding */
      for (i = 0; i < s.fl.length; i++) { c = s.fl[i]; cx.fillStyle = c.c; cx.beginPath(); cx.arc(c.x + Math.sin(T * 1.5 + c.p) * .45 + gust * .7 * c.k, c.y + Math.sin(T * 1.9 + c.p) * .25, c.r, 0, 6.283); cx.fill(); }
      /* the old tree: inner crown barely moves, outer twigs move most */
      for (i = 0; i < s.can.length; i++) { c = s.can[i]; cx.drawImage(c.c, c.x + gust * c.amp + Math.sin(T * (1.2 + i * .45) + i) * c.amp * .22, c.y + Math.abs(gust) * c.amp * .18 + Math.sin(T * (.9 + i * .3)) * c.amp * .08, c.w, c.h); }
      /* grass at the foot of the tree and the wall */
      for (j = 0; j < 3; j++) {
        cx.strokeStyle = s.grc[j]; cx.lineWidth = 1; cx.beginPath();
        for (i = j; i < s.gr.length; i += 3) { c = s.gr[i]; x = c.x + c.l + (gust * .55 + Math.sin(T * 2.2 + c.p) * .18) * c.h * .4; cx.moveTo(c.x, c.y); cx.quadraticCurveTo(c.x + c.l * .3, c.y - c.h * .6, x, c.y - c.h); }
        cx.stroke();
      }
      /* fine film grain */
      cx.save(); cx.translate(-Math.random() * 128, -Math.random() * 128); cx.fillStyle = cx.createPattern(s.gt, 'repeat'); cx.fillRect(0, 0, W + 128, H + 128); cx.restore();
    }, build: function (s) {
      var P = W < H, i, j, k, x, y, a, r, n, c, f, g, q;
      function mk(w, h) { var e = document.createElement('canvas'); e.width = Math.max(1, Math.ceil(w * DPR)); e.height = Math.max(1, Math.ceil(h * DPR)); var gg = e.getContext('2d'); gg.setTransform(DPR, 0, 0, DPR, 0, 0); return { c: e, g: gg, w: w, h: h }; }
      function ramp(st, v) { v = Math.max(0, Math.min(.999, v)) * (st.length - 1); var i0 = Math.floor(v), u = v - i0, A = st[i0], Bq = st[i0 + 1]; return 'rgb(' + ((A[0] + (Bq[0] - A[0]) * u) | 0) + ',' + ((A[1] + (Bq[1] - A[1]) * u) | 0) + ',' + ((A[2] + (Bq[2] - A[2]) * u) | 0) + ')'; }
      var gy = Math.round(Math.min(H * .8, H - 175)), hw = P ? W * .54 : Math.min(W * .21, H * .34), u = hw / 260, wh = hw * .56, gh = hw * .44;
      var hx = P ? W * .45 : W * .56, hx0 = hx - hw / 2, hx1 = hx + hw / 2, yw = gy - wh, yp = yw - gh, hy = gy - Math.max(5, hw * .045);
      var tx = Math.min(W - hw * .06, hx1 + hw * .62);
      s.hx0 = hx0; s.hx1 = hx1; s.seaX1 = tx - hw * .55;
      var B = mk(W, H); g = B.g; s.bg = B.c;
      /* deep clear sky, a little paler and hazier at the horizon */
      var sg = g.createLinearGradient(0, 0, 0, hy); sg.addColorStop(0, '#1F354C'); sg.addColorStop(.45, '#2A465F'); sg.addColorStop(.85, '#3D5A71'); sg.addColorStop(1, '#4E687C'); g.fillStyle = sg; g.fillRect(0, 0, W, hy + 1);
      /* the sea strip */
      var eg = g.createLinearGradient(0, hy, 0, gy); eg.addColorStop(0, '#29405A'); eg.addColorStop(1, '#36526A'); g.fillStyle = eg; g.fillRect(0, hy, W, gy - hy + 1);
      g.fillStyle = 'rgba(150,170,184,.28)'; g.fillRect(0, hy, W, 1);
      /* pale stone terrace in the foreground */
      var gg2 = g.createLinearGradient(0, gy, 0, H); gg2.addColorStop(0, '#ADA597'); gg2.addColorStop(.2, '#989083'); gg2.addColorStop(1, '#625D56'); g.fillStyle = gg2; g.fillRect(0, gy, W, H - gy);
      n = W * (H - gy) / 22;
      for (i = 0; i < n; i++) { y = gy + Math.pow(Math.random(), 1.4) * (H - gy); var sz = 1 + (y - gy) / (H - gy) * 3; g.fillStyle = Math.random() < .55 ? 'rgba(60,50,40,' + R(.04, .13).toFixed(3) + ')' : 'rgba(244,234,214,' + R(.04, .12).toFixed(3) + ')'; g.fillRect(R(0, W), y, sz * R(1, 3.5), sz * R(.35, .9)); }
      g.lineWidth = 1;
      for (k = 1; k < 8; k++) { y = gy + (H - gy) * Math.pow(k / 8, 1.9); g.strokeStyle = 'rgba(70,60,50,' + (.08 + k * .012).toFixed(3) + ')'; g.beginPath(); g.moveTo(0, y); for (x = 0; x <= W + 40; x += 40) g.lineTo(x, y + R(-.7, .7)); g.stroke(); }
      g.fillStyle = 'rgba(40,40,46,.28)'; g.fillRect(0, gy, W, 1.5);
      /* the big old tree: trunk and limbs with bark */
      var ccx = P ? W * .8 : tx - hw * .2, ccy = gy - hw * (P ? 1.78 : 1.62), rad = hw * (P ? 1.05 : 1.12);
      /* a limb is a tapering ribbon along a curve, painted in lanes from its shaded side to its lit side so the light follows every bend */
      function limb(pos, wd, N, dim) {
        var pts = [], z, l, f, a, b, dx, dy, dl, sx, NL = 14, m, o;
        for (z = 0; z <= N; z++) { f = z / N; a = pos(Math.max(0, f - .01)); b = pos(Math.min(1, f + .01)); dx = b[0] - a[0]; dy = b[1] - a[1]; dl = Math.hypot(dx, dy) || 1; o = pos(f); sx = 1; pts.push([o[0], o[1], -dy / dl * sx, dx / dl * sx, wd(f), dx / dl, dy / dl]); }
        for (l = 0; l < NL; l++) {
          f = l / (NL - 1); m = f < .5 ? [[24, 20, 17], [50, 42, 35], f * 2] : [[50, 42, 35], [84, 72, 58], f * 2 - 1];
          g.fillStyle = 'rgb(' + [0, 1, 2].map(function (c) { return (m[0][c] + (m[1][c] - m[0][c]) * m[2]) * dim | 0; }).join(',') + ')';
          g.beginPath(); for (z = 0; z <= N; z++) { o = pts[z]; a = (l / NL - .5) * o[4]; g.lineTo(o[0] + o[2] * a, o[1] + o[3] * a); } for (z = N; z >= 0; z--) { o = pts[z]; g.lineTo(o[0] + o[2] * o[4] * .5, o[1] + o[3] * o[4] * .5); } g.closePath(); g.fill();
        }
        /* bark: short broken furrows that run with the grain */
        for (l = 0; l < 2; l++) {
          g.strokeStyle = l ? 'rgba(150,135,112,.13)' : 'rgba(14,11,9,.38)'; g.lineWidth = Math.max(.6, 1.1 * u); g.beginPath();
          for (z = 0; z < N * 22; z++) { o = pts[Math.random() * N | 0]; a = R(-.46, .46) * o[4]; m = R(3, 11) * u; if (Math.abs(a) * 2 > o[4] - 1.5) continue; dx = o[0] + o[2] * a + o[5] * R(0, 6) * u; dy = o[1] + o[3] * a + o[6] * R(0, 6) * u; g.moveTo(dx, dy); g.lineTo(dx + o[5] * m + R(-.6, .6), dy + o[6] * m); }
          g.stroke();
        }
      }
      function qd(a, b, c, f) { return [(1 - f) * (1 - f) * a[0] + 2 * f * (1 - f) * b[0] + f * f * c[0], (1 - f) * (1 - f) * a[1] + 2 * f * (1 - f) * b[1] + f * f * c[1]]; }
      var fx = tx - hw * .1, fy = gy - hw * .95, tb = [tx + hw * .01, gy + 2], tc = [tx + hw * .055, gy - hw * .5], tf = [fx, fy], lc = [fx - hw * .075, fy - hw * .22], le = [ccx - rad * .05, ccy - rad * .6];
      /* side limbs first, rooted inside the trunk and thickening into it */
      var sl = [[[fx + hw * .05, fy + hw * .24], [fx - hw * .1, fy - hw * .06], [ccx - rad * .58, ccy + rad * .16], .062], [[fx - hw * .01, fy + hw * .16], [fx + hw * .1, fy - hw * .12], [ccx + rad * .38, ccy - rad * .35], .062]];
      sl.forEach(function (q) { limb(function (f) { return qd(q[0], q[1], q[2], f); }, function (f) { return hw * (q[3] * Math.pow(1 - f, .75) + .012 + .016 * Math.pow(Math.max(0, 1 - f / .4), 2)) * Math.min(1, .25 + f / .16); }, 60, .84); });
      /* trunk and leader in one piece, flaring softly into the ground */
      limb(function (f) { return f < .55 ? qd(tb, tc, tf, f / .55) : qd(tf, lc, le, (f - .55) / .45); }, function (f) { var fl = Math.max(0, 1 - f / .13), r = f < .55 ? .19 - .07 * f / .55 : .12 * Math.pow(1 - (f - .55) / .45, .8) + .012; return hw * (r + .085 * fl * fl * fl); }, 90, 1);
      /* rocks at the foot of the tree */
      for (k = 0; k < 9; k++) {
        x = tx + hw * R(-.55, .25); var rw = hw * R(.04, .11), rh2 = rw * R(.45, .75), yb2 = gy + R(0, 3) * u;
        g.fillStyle = 'rgba(40,36,32,.3)'; g.beginPath(); g.ellipse(x - rw * .2, yb2, rw * 1.1, rw * .15, 0, 0, 6.283); g.fill();
        g.beginPath(); for (j = 0; j < 9; j++) { a = Math.PI + j / 8 * Math.PI; var rr = R(.85, 1.1); g.lineTo(x + Math.cos(a) * rw * rr, yb2 + Math.sin(a) * rh2 * rr); } g.closePath();
        var rg = g.createLinearGradient(x - rw, yb2, x + rw * .5, yb2 - rh2); rg.addColorStop(0, '#5F574C'); rg.addColorStop(1, '#B3A891'); g.fillStyle = rg; g.fill();
        g.save(); g.clip(); for (j = 0; j < rw * 6; j++) { g.fillStyle = Math.random() < .5 ? 'rgba(40,34,28,.18)' : 'rgba(230,220,200,.16)'; g.fillRect(x + R(-rw, rw), yb2 - R(0, rh2), R(1, 2.5), R(.6, 1.4)); } g.restore();
      }
      /* the white house: hand-plastered gable with soft wobbly edges */
      var poly = [], cn = [[hx0, gy], [hx0, yw], [hx, yp], [hx1, yw], [hx1, gy]];
      for (i = 0; i < cn.length - 1; i++) { var p0 = cn[i], p1 = cn[i + 1], seg = Math.ceil(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / 7); for (j = 0; j < seg; j++) { f = j / seg; poly.push(p0[0] + (p1[0] - p0[0]) * f + (j ? R(-.5, .5) : 0), p0[1] + (p1[1] - p0[1]) * f + (j ? R(-.5, .5) : 0)); } }
      poly.push(hx1, gy); s.poly = poly;
      function path(e) { e.beginPath(); e.moveTo(poly[0], poly[1]); for (var z = 2; z < poly.length; z += 2) e.lineTo(poly[z], poly[z + 1]); e.closePath(); }
      path(g); var wg = g.createLinearGradient(hx0, 0, hx1, 0); wg.addColorStop(0, '#D3C8B6'); wg.addColorStop(1, '#E6DCCA'); g.fillStyle = wg; g.fill();
      g.save(); path(g); g.clip();
      var vg = g.createLinearGradient(0, yp, 0, gy); vg.addColorStop(0, 'rgba(255,246,228,.1)'); vg.addColorStop(.65, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(96,80,62,.18)'); g.fillStyle = vg; g.fillRect(hx0 - 2, yp - 2, hw + 4, gy - yp + 4);
      n = hw * (gy - yp) / 26;
      for (i = 0; i < n; i++) {
        x = R(hx0, hx1); y = R(yp, gy); var rx = R(1.5, 6.5) * u, ry = rx * R(.35, 1), rot = R(-.7, .7);
        g.fillStyle = 'rgba(112,96,80,' + R(.05, .13).toFixed(3) + ')'; g.beginPath(); g.ellipse(x - .8, y + .8, rx, ry, rot, 0, 6.283); g.fill();
        g.fillStyle = 'rgba(255,250,238,' + R(.08, .22).toFixed(3) + ')'; g.beginPath(); g.ellipse(x + .6, y - .6, rx * .9, ry * .9, rot, 0, 6.283); g.fill();
      }
      for (i = 0; i < n * 1.5; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(90,78,64,.1)' : 'rgba(255,252,244,.12)'; g.fillRect(R(hx0, hx1), R(yp, gy), R(.6, 1.6), R(.6, 1.6)); }
      for (i = 0; i < 70; i++) { g.fillStyle = 'rgba(118,104,86,.06)'; g.beginPath(); g.ellipse(R(hx0, hx1), gy - Math.pow(Math.random(), 2) * wh * .22, R(4, 16) * u, R(2, 7) * u, 0, 0, 6.283); g.fill(); }
      var eg2 = g.createLinearGradient(hx0, 0, hx0 + 8 * u, 0); eg2.addColorStop(0, 'rgba(80,70,62,.22)'); eg2.addColorStop(1, 'rgba(80,70,62,0)'); g.fillStyle = eg2; g.fillRect(hx0 - 1, yp, 9 * u, gy - yp);
      g.strokeStyle = 'rgba(96,84,70,.28)'; g.lineWidth = .6;
      for (k = 0; k < 5; k++) { x = R(hx0 + 10, hx1 - 10); y = R(yw, gy - 10); g.beginPath(); g.moveTo(x, y); for (j = 0; j < 8; j++) { x += R(-3, 3) * u; y += R(1, 4) * u; g.lineTo(x, y); } g.stroke(); }
      g.restore();
      /* the red door, set back in the thick wall */
      var dw = hw * .17, dh = wh * .64, dx0 = hx + hw * .1, dy0 = gy - dh;
      g.fillStyle = '#B4A895'; g.fillRect(dx0 - 2.5 * u, dy0 - 2.5 * u, dw + 5 * u, dh + 2.5 * u);
      var dg = g.createLinearGradient(dx0, 0, dx0 + dw, 0); dg.addColorStop(0, '#723222'); dg.addColorStop(1, '#5E281C'); g.fillStyle = dg; g.fillRect(dx0, dy0, dw, dh);
      for (i = 0; i < 26; i++) { x = dx0 + R(0, dw); g.strokeStyle = Math.random() < .6 ? 'rgba(40,12,8,.22)' : 'rgba(200,120,90,.12)'; g.lineWidth = R(.4, 1); g.beginPath(); g.moveTo(x, dy0); g.quadraticCurveTo(x + R(-1, 1), dy0 + dh / 2, x + R(-.8, .8), gy); g.stroke(); }
      var pw2 = dw * .3, pm = dw * .14;
      [[dy0 + dh * .07, dh * .42], [dy0 + dh * .56, dh * .36]].forEach(function (rw2) { for (var z = 0; z < 2; z++) { var px = dx0 + pm + z * (pw2 + dw * .12), py = rw2[0], ph = rw2[1]; g.fillStyle = 'rgba(30,8,4,.42)'; g.fillRect(px, py, pw2, 1.2); g.fillRect(px + pw2 - 1.2, py, 1.2, ph); g.fillStyle = 'rgba(214,140,110,.22)'; g.fillRect(px, py + ph - 1, pw2, 1); g.fillRect(px, py, 1, ph); } });
      var rs = g.createLinearGradient(dx0 + dw * .8, 0, dx0 + dw, 0); rs.addColorStop(0, 'rgba(20,8,6,0)'); rs.addColorStop(1, 'rgba(20,8,6,.5)'); g.fillStyle = rs; g.fillRect(dx0 + dw * .8, dy0, dw * .2, dh);
      var ts = g.createLinearGradient(0, dy0, 0, dy0 + dh * .06); ts.addColorStop(0, 'rgba(20,8,6,.55)'); ts.addColorStop(1, 'rgba(20,8,6,0)'); g.fillStyle = ts; g.fillRect(dx0, dy0, dw, dh * .06);
      g.fillStyle = '#B8975A'; g.beginPath(); g.arc(dx0 + dw * .16, dy0 + dh * .53, Math.max(1.2, 1.7 * u), 0, 6.283); g.fill();
      g.fillStyle = '#D2C9B8'; g.fillRect(dx0 - 4 * u, gy - 3 * u, dw + 8 * u, 3 * u); g.fillStyle = 'rgba(60,50,40,.35)'; g.fillRect(dx0 - 4 * u, gy - .5, dw + 8 * u, 1.5);
      /* the window with its box of geraniums */
      var ww = hw * .12, whh = hw * .17, wx0 = hx - ww * .55, wy0 = yw - gh * .43;
      g.fillStyle = '#B2A692'; g.fillRect(wx0 - 2.5 * u, wy0 - 2.5 * u, ww + 5 * u, whh + 4 * u);
      g.fillStyle = '#2C2A28'; g.fillRect(wx0, wy0, ww, whh);
      var fr = Math.max(1, 1.6 * u);
      for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) { var gx0 = wx0 + fr + i * (ww / 2), gy0 = wy0 + fr + j * (whh * .45), gw = ww / 2 - fr * 1.5, gh2 = (j ? whh * .55 : whh * .45) - fr * 1.5; var gl2 = g.createLinearGradient(0, gy0, 0, gy0 + gh2); gl2.addColorStop(0, i ? '#43525C' : '#3A4852'); gl2.addColorStop(1, '#161B20'); g.fillStyle = gl2; g.fillRect(gx0, gy0, gw, gh2); g.fillStyle = 'rgba(140,130,112,.25)'; g.fillRect(gx0 + gw * .1, gy0 + gh2 * .2, gw * .25, gh2 * .8); }
      g.fillStyle = 'rgba(20,16,14,.45)'; g.fillRect(wx0 + ww - 2.5 * u, wy0, 2.5 * u, whh); g.fillRect(wx0, wy0, ww, 2 * u);
      g.fillStyle = '#DAD0BF'; g.fillRect(wx0 - 3.5 * u, wy0 + whh, ww + 7 * u, 2.6 * u); g.fillStyle = 'rgba(70,58,46,.35)'; g.fillRect(wx0 - 3.5 * u, wy0 + whh + 2.6 * u, ww + 7 * u, 2 * u);
      var bxH = hw * .033, byT = wy0 + whh - bxH;
      for (i = 0; i < 70; i++) { g.fillStyle = ['#3E4A26', '#4E5B2E', '#2E3820', '#5E6A38'][i % 4]; g.beginPath(); g.ellipse(wx0 + R(-1, ww + 1), byT - R(-1, bxH * .9), R(1, 2.2) * u + .5, R(.7, 1.4) * u + .4, R(-1, 1), 0, 6.283); g.fill(); }
      var bg3 = g.createLinearGradient(0, byT, 0, byT + bxH); bg3.addColorStop(0, '#94503A'); bg3.addColorStop(1, '#6E3826'); g.fillStyle = bg3; g.fillRect(wx0 - 1, byT, ww + 2, bxH);
      s.fl = [];
      for (i = 0; i < 24; i++) s.fl.push({ x: wx0 + R(0, ww), y: byT - R(.5, bxH * 1.1), r: R(.9, 1.8) * u + .3, c: ['#A3352B', '#B8443A', '#8E2C26', '#C0584A'][i % 4], k: R(.4, 1.4), p: R(0, 6.28) });
      /* two chairs and a little table, with their shadows to the left */
      var ch = hw * .15;
      function chair(x0, y0, h, d, col, al) {
        var fr2 = col || '#6B4429', fab = col || '#1C2735', far = col || '#4A2E1C'; g.globalAlpha = al || 1; g.lineCap = 'round';
        g.strokeStyle = far; g.lineWidth = Math.max(1, h * .045); var ox = h * .07, oy = -h * .035;
        g.beginPath(); g.moveTo(x0 + d * h * .2 + ox, y0 + oy); g.lineTo(x0 + d * h * .18 + ox, y0 - h * .45 + oy); g.moveTo(x0 - d * h * .18 + ox, y0 + oy); g.lineTo(x0 - d * h * .17 + ox, y0 - h * .45 + oy); g.stroke();
        g.fillStyle = fab; g.beginPath(); g.moveTo(x0 - d * h * .19, y0 - h * .46); g.lineTo(x0 - d * h * .3, y0 - h); g.lineTo(x0 - d * h * .17, y0 - h * .98); g.lineTo(x0 - d * h * .07, y0 - h * .47); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(x0 - d * h * .21, y0 - h * .47); g.lineTo(x0 + d * h * .22, y0 - h * .47); g.lineTo(x0 + d * h * .22 + ox, y0 - h * .42 + oy); g.lineTo(x0 - d * h * .21, y0 - h * .41); g.closePath(); g.fill();
        if (!col) { g.fillStyle = '#3A4A5E'; g.fillRect(Math.min(x0 - d * h * .21, x0 + d * h * .22), y0 - h * .48, h * .43, Math.max(.8, h * .02)); }
        g.strokeStyle = fr2; g.lineWidth = Math.max(1, h * .05);
        g.beginPath(); g.moveTo(x0 + d * h * .2, y0); g.lineTo(x0 + d * h * .19, y0 - h * .66); g.moveTo(x0 - d * h * .18, y0); g.lineTo(x0 - d * h * .2, y0 - h * .46); g.lineTo(x0 - d * h * .31, y0 - h * 1.02);
        g.moveTo(x0 - d * h * .25, y0 - h * .72); g.lineTo(x0 + d * h * .21, y0 - h * .67); g.stroke(); g.globalAlpha = 1;
      }
      function table(x0, y0, h, col, al) {
        g.globalAlpha = al || 1; g.strokeStyle = col || '#2E2A28'; g.lineWidth = Math.max(1, h * .035);
        g.beginPath(); g.moveTo(x0, y0 - h * .56); g.lineTo(x0 - h * .15, y0); g.moveTo(x0, y0 - h * .56); g.lineTo(x0 + h * .15, y0); g.moveTo(x0, y0 - h * .56); g.lineTo(x0 + h * .03, y0 - h * .02); g.stroke();
        g.fillStyle = col || '#7A5638'; g.beginPath(); g.ellipse(x0, y0 - h * .58, h * .22, h * .045, 0, 0, 6.283); g.fill();
        if (!col) { g.fillStyle = '#C4712E'; g.beginPath(); g.arc(x0 - h * .07, y0 - h * .66, h * .045, 0, 6.283); g.fill(); g.fillStyle = '#D9D3C6'; g.fillRect(x0 + h * .04, y0 - h * .7, h * .055, h * .09); g.fillStyle = 'rgba(70,40,20,.5)'; g.fillRect(x0 + h * .04, y0 - h * .7, h * .02, h * .09); }
        g.globalAlpha = 1;
      }
      var c1 = hx0 + hw * .16, t1 = hx0 + hw * .27, c2 = hx0 + hw * .38, cy0 = gy + 2 * u;
      g.save(); path(g); g.clip(); chair(c1 - ch * .42, cy0 - ch * .05, ch, 1, '#4A4858', .2); table(t1 - ch * .42, cy0 - ch * .05, ch, '#4A4858', .2); chair(c2 - ch * .42, cy0 - ch * .05, ch, -1, '#4A4858', .2); g.restore();
      g.fillStyle = 'rgba(40,36,38,.3)'; [c1, t1, c2].forEach(function (z) { g.beginPath(); g.ellipse(z - ch * .2, cy0, ch * .32, ch * .045, 0, 0, 6.283); g.fill(); });
      g.fillStyle = 'rgba(52,46,48,.18)'; g.fillRect(hx0, gy, hw, 2 * u);
      chair(c1, cy0, ch, 1); table(t1, cy0, ch); chair(c2, cy0, ch, -1);
      /* a soft vignette, like an old lens */
      var vgn = g.createRadialGradient(W * .5, H * .45, Math.min(W, H) * .35, W * .5, H * .45, Math.max(W, H) * .8); vgn.addColorStop(0, 'rgba(0,0,0,0)'); vgn.addColorStop(1, 'rgba(8,10,14,.22)'); g.fillStyle = vgn; g.fillRect(0, 0, W, H);
      /* the crown: many leaf clumps in three depth layers */
      var blobs = [];
      for (i = 0; i < 10; i++) { a = R(0, 6.283); r = rad * Math.sqrt(Math.random()) * .35; blobs.push([ccx + Math.cos(a) * r, ccy + Math.sin(a) * r * .9, rad * R(.36, .48)]); }
      for (i = 0; i < 16; i++) { a = i / 16 * 6.283 + R(-.2, .2); r = rad * R(.55, .8); blobs.push([ccx + Math.cos(a) * r, ccy + Math.sin(a) * r * .88, rad * R(.14, .3)]); }
      var lx = hx + hw * .06, ly = yp - hw * .03;
      for (i = 0; i < 7; i++) { f = i / 6; blobs.push([lx + (ccx - rad * .35 - lx) * f + R(-8, 8) * u, ly + (ccy + rad * .35 - ly) * f, hw * R(.11, .17) + f * rad * .18]); }
      function inside(px, py) { for (var z = 0; z < blobs.length; z++) { var b = blobs[z], ex = px - b[0], ey = py - b[1]; if (ex * ex + ey * ey < b[2] * b[2]) return true; } return false; }
      var cl = [], bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9, tries = 0;
      var gaps = []; for (i = 0; i < 7; i++) { a = R(0, 6.283); r = rad * R(.5, .78); gaps.push([ccx + Math.cos(a) * r, ccy + Math.sin(a) * r * .85, rad * R(.05, .1)]); }
      while (cl.length < 820 && tries++ < 40000) { x = R(ccx - rad * 1.5, ccx + rad * 1.5); y = R(ccy - rad * 1.4, ly + 20 * u); if (!inside(x, y)) continue; for (j = 0; j < gaps.length; j++) if (Math.hypot(x - gaps[j][0], y - gaps[j][1]) < gaps[j][2]) break; if (j < gaps.length) continue; r = rad * R(.036, .075) * (y > ccy + rad * .6 ? .8 : 1); cl.push({ x: x, y: y, r: r }); bx0 = Math.min(bx0, x - r * 1.8); by0 = Math.min(by0, y - r * 1.8); bx1 = Math.max(bx1, x + r * 1.8); by1 = Math.max(by1, y + r * 1.8); }
      cl.sort(function (p, q3) { return q3.y - p.y; });
      var ST = [[16, 20, 13], [28, 33, 20], [46, 50, 28], [70, 70, 38], [102, 96, 52], [136, 122, 70], [168, 150, 94], [190, 172, 118]], PAL = [];
      for (i = 0; i < 32; i++) PAL.push(ramp(ST, i / 31));
      s.can = []; var amps = [.8, 1.9, 3.4];
      for (k = 0; k < 3; k++) { var Lr = mk(bx1 - bx0, by1 - by0); Lr.g.translate(-bx0, -by0); s.can.push({ c: Lr.c, g: Lr.g, x: bx0, y: by0, w: bx1 - bx0, h: by1 - by0, amp: amps[k] * u }); }
      g = s.can[0].g; g.strokeStyle = '#1E1A16'; g.lineCap = 'round';
      for (i = 0; i < 9; i++) { a = R(-2.6, -.4); g.lineWidth = R(2, 5) * u; g.beginPath(); g.moveTo(fx, fy); x = fx + Math.cos(a) * rad * R(.4, .8); y = fy + Math.sin(a) * rad * R(.4, .8); g.quadraticCurveTo((fx + x) / 2 + R(-20, 20) * u, (fy + y) / 2 + R(-20, 20) * u, x, y); g.stroke(); }
      for (i = 0; i < cl.length; i++) { c = cl[i]; var dd = Math.hypot(c.x - ccx, c.y - ccy) / rad; c.dd = dd; c.L = dd < .5 ? 0 : dd < .85 ? 1 : 2; if (c.y > ccy + rad * .55) c.L = 2; }
      /* each clump is a few drooping leaf sprays: sunlit on its upper right, dark beneath; the inner crown is in deep shade */
      for (k = 0; k < 3; k++) {
        g = s.can[k].g;
        for (i = 0; i < cl.length; i++) {
          c = cl[i]; if (c.L !== k) continue;
          var glob = ((c.x - ccx) * .35 - (c.y - ccy) * .7) / rad, ao = Math.min(1, c.dd) * .22 - .14, ns = 2 + (Math.random() * 3 | 0);
          for (var sp = 0; sp < ns; sp++) {
            var scx = c.x + R(-.45, .45) * c.r, scy = c.y + R(-.35, .35) * c.r, sr = c.r * R(.55, .85), sa = R(.25, 1.1) * (Math.random() < .5 ? 1 : -1);
            n = Math.round(sr * sr * .4 / u) + 8; var bk = {};
            for (j = 0; j < n; j++) {
              var gx1 = (Math.random() + Math.random() + Math.random() - 1.5) * .9, gy1 = (Math.random() + Math.random() + Math.random() - 1.5) * .7;
              var ox2 = gx1 * sr, oy2 = gy1 * sr + gx1 * gx1 * sr * .35, loc = (gx1 * .35 - gy1 * 1.1);
              var Lv = .36 + .26 * loc + .34 * glob + ao + R(-.13, .13);
              if (Math.random() < .07) Lv -= .25;
              var ci = Math.max(0, Math.min(31, Math.round(Lv * 31))); (bk[ci] || (bk[ci] = [])).push(scx + ox2, scy + oy2);
            }
            for (var ck in bk) { var arr = bk[ck]; g.fillStyle = PAL[ck]; g.beginPath(); for (j = 0; j < arr.length; j += 2) { var lw = Math.max(1, R(1.5, 3.3) * u), la2 = sa + R(-.7, .7); g.moveTo(arr[j] + Math.cos(la2) * lw, arr[j + 1] + Math.sin(la2) * lw); g.ellipse(arr[j], arr[j + 1], lw, lw * R(.38, .62), la2, 0, 6.283); } g.fill(); }
          }
        }
      }
      /* leaf shadow masks for the wall: drooping sprays of leaves cast by the tree, softened once */
      function shade(list) {
        var bw = hw + 24, bh = gy - yp + 24, M = mk(bw, bh), mg = M.g; mg.translate(-(hx0 - 12), -(yp - 12)); mg.fillStyle = '#000';
        list.forEach(function (z) { var px = z.x, py = z.y, an = z.a; for (var m = 0; m < z.n; m++) { an += R(-.12, .12); px += Math.cos(an) * z.st; py += Math.sin(an) * z.st;
          for (var q = 0; q < 3; q++) { var sd = q === 2 ? 0 : q ? 1 : -1, la = an + sd * R(.5, 1.3) + R(-.3, .3), ll = R(2.4, 5) * u * z.k; mg.beginPath(); mg.ellipse(px + Math.cos(la) * ll * .7, py + Math.sin(la) * ll * .7, ll, ll * R(.35, .5), la, 0, 6.283); mg.fill(); } } });
        var F = mk(bw, bh); F.g.setTransform(1, 0, 0, 1, 0, 0); if ('filter' in F.g) { F.g.filter = 'blur(' + (.9 * DPR).toFixed(1) + 'px)'; F.g.drawImage(M.c, 0, 0); F.g.filter = 'none'; } else F.g.drawImage(M.c, 0, 0);
        F.g.globalCompositeOperation = 'source-in'; F.g.fillStyle = '#4C5562'; F.g.fillRect(0, 0, F.c.width, F.c.height);
        return { c: F.c, x: hx0 - 12, y: yp - 12, w: bw, h: bh };
      }
      var LA = [], LB = [];
      for (i = 0; i < 46; i++) { var fx3 = Math.pow(Math.random(), 1.5), hcx = hx1 + 6 * u - fx3 * hw * .68, hcy = yp + gh * .15 + Math.pow(Math.random(), 1.2) * (wh + gh) * (.72 - fx3 * .4), hr = R(8, 20) * u;
        for (j = 0; j < 4 + (Math.random() * 4 | 0); j++) { var z = { x: hcx + R(-1, 1) * hr, y: hcy + R(-.7, .7) * hr, a: Math.PI * .5 + R(-.2, 1.1), n: 2 + (Math.random() * 4 | 0), st: R(3, 5) * u, k: R(.75, 1.2) }; (i % 2 ? LA : LB).push(z); } }
      s.sA = shade(LA); s.sB = shade(LB);
      /* clouds, sea glints, far sail, birds, grass, grain */
      /* a drifting bank: uneven rounded crowns on a soft rolling base, torn into wisps at the ends */
      function bank(w, h, lit, shd, n, al) {
        var C = mk(w, h), e = C.g, p1 = R(0, 6.28), p2 = R(0, 6.28), z, uu, env, rx, ry, yy, xx, k, col, q, f, m, d;
        var cr = [[R(.24, .3), R(.4, .55), R(.075, .1)], [R(.42, .5), R(.74, .86), R(.085, .115)], [R(.6, .66), R(.55, .72), R(.06, .085)], [R(.75, .8), R(.24, .36), R(.05, .07)]];
        if (Math.random() < .5) cr.forEach(function (c) { c[0] = 1 - c[0]; });
        function pt(x, y, rx, ry, col, a) { var q = e.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, 'rgba(' + col + ',' + a.toFixed(3) + ')'); q.addColorStop(.5, 'rgba(' + col + ',' + (a * .45).toFixed(3) + ')'); q.addColorStop(1, 'rgba(' + col + ',0)'); e.save(); e.translate(x, y); e.scale(rx, ry); e.fillStyle = q; e.beginPath(); e.arc(0, 0, 1, 0, 6.283); e.fill(); e.restore(); }
        for (z = 0; z < n * 1.5; z++) {
          uu = R(.08, .92); env = .2 * Math.pow(Math.sin(Math.PI * (uu - .04) / .92), .8); for (m = 0; m < 4; m++) { d = (uu - cr[m][0]) / cr[m][2]; env = Math.max(env, cr[m][1] * Math.exp(-Math.pow(Math.abs(d), 2.7) * .55)); }
          env *= .9 + .1 * Math.sin(uu * 43 + p1); k = Math.random(); f = z < n * .35 ? 1 : z < n * .8 ? .5 : .24;
          rx = Math.min(w * R(.025, .06) * (.5 + env * .6) * f, w * Math.min(uu, 1 - uu)); ry = Math.min(rx * R(.45, .75), h * .16); xx = uu * w;
          yy = h * (.74 + .035 * Math.sin(uu * 11 + p1) + .025 * Math.sin(uu * 23 + p2)) - k * Math.max(0, env * h * .66 - ry * .6); if (yy + ry > h * .97) continue;
          col = k > R(.2, .75) - .25 * env ? lit : shd; pt(xx, yy, rx, ry, col, al * R(.5, 1) * (f < .3 ? 1.35 : f < 1 ? 1.1 : .75));
        }
        /* wisps trailing off the base and both ends */
        for (z = 0; z < 90; z++) { uu = z % 3 ? (Math.random() < .5 ? R(.09, .3) : R(.7, .91)) : R(.2, .8); rx = Math.min(w * R(.03, .09), w * Math.min(uu, 1 - uu)); pt(uu * w, h * (.74 + .05 * Math.sin(uu * 11 + p1) + R(-.05, .09)), rx, h * R(.012, .035), z % 4 ? shd : lit, al * R(.5, 1.1)); }
        return C.c;
      }
      s.cl = []; var cv = Math.max(4.2, W * .0042), cn = 3, cwd = W * (P ? .95 : .5), csp = Math.max(W + cwd, cn * cwd * .92);
      for (i = 0; i < cn; i++) { var cw3 = cwd * [1, .74, .86][i], ch3 = Math.min(H * .2, cw3 * .3); s.cl.push({ c: bank(cw3, ch3, '176,194,202', '96,124,142', 1300, .1), w: cw3, h: ch3, x: csp * (i / cn) + W * .62, y: H * (P ? [.05, .135, .09][i] : [.1, .33, .04][i]), v: cv, sp: csp, a: [.9, .75, .8][i] }); }
      s.sh = []; for (i = 0; i < 70; i++) s.sh.push({ x: R(0, W), y: R(hy + 1.5, gy - 1.5), w: R(3, 14) * u + 2, a: R(.15, .42), f: R(.4, 1.3), p: R(0, 6.28) });
      s.fb = { x0: R(0, hx0 * .5), y: hy + 1.5, h: Math.max(6, hw * .055) };
      s.birds = []; for (i = 0; i < 3; i++) s.birds.push({ x: Math.random(), y: H * R(.1, P ? .3 : .42), v: R(9, 18), s: R(3, 4.5) * u + 1.5, f: R(6, 8), p: R(0, 6.28) });
      s.gr = [];
      for (i = 0; i < 110; i++) { var gx2 = i < 70 ? tx + hw * R(-.6, .35) : (i < 90 ? hx0 + R(-12, 18) * u : hx1 + R(-10, 14) * u); s.gr.push({ x: gx2, y: gy + R(-1, 4) * u, h: R(4, 13) * u, l: R(-2.5, 2.5) * u, p: R(0, 6.28) }); }
      s.grc = ['rgba(92,98,58,.9)', 'rgba(134,130,80,.85)', 'rgba(58,64,38,.9)'];
      var gt = document.createElement('canvas'); gt.width = gt.height = 128; var gx = gt.getContext('2d'), id = gx.createImageData(128, 128);
      for (i = 0; i < id.data.length; i += 4) { var v = Math.random() < .5 ? 0 : 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = Math.random() * 16; }
      gx.putImageData(id, 0, 0); s.gt = gt;
    } }
