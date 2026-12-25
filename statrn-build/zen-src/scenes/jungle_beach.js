    { name: 'jungle beach', snd: ['ocean', 'birds', 'wind'], draw: function (t, dt) {
      var s = this.s || (this.s = {});
      if (s.W !== W || s.H !== H || s.D !== DPR) this.build(s);
      var T = t * speed;
      /* everything here moves well under a pixel per frame, so the finished picture is rebuilt over four
         frames into a back buffer (one step per frame) and swapped in; the small far palms, slower still,
         live in their own band rebuilt over eight frames; after a gap (first frame, resize, coming back
         to the scene) all of it is rebuilt at once */
      if (!s.ok || Math.abs(T - s.lt) > .5) { s.k = s.ak = 0; do this.far(s, T); while (s.ak); do this.step(s, T); while (s.k); s.ok = 1; }
      else {
        this.far(s, T); this.step(s, T);
        /* make the browser paint this step now rather than all at once when the buffer is shown */
        s.fl.drawImage(s.L[1 - s.f], 0, 0, 1, 1, 0, 0, 1, 1); s.fl.drawImage(s.A[1 - s.af], 0, 0, 1, 1, 0, 0, 1, 1); s.fl.canvas.width = 1;
      }
      s.lt = T;
      cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(s.L[s.f], 0, 0); cx.restore();
      /* white seabirds gliding along the surf, their shadows on the water below */
      var i, m = Math.min(W, H) / 800 * (W < H ? 1.7 : 1);
      for (i = 0; i < 3; i++) {
        var sp = W * 1.5 + 200, q = (T * (17 + i * 2.5) * m + i * sp * .37 + W * .5) % sp, x = W + 60 - q, y = H * (.1 + i * .075) + Math.sin(T * .16 + i * 2.1) * H * .035 - (x / W - .5) * H * -.08, z = (8 - i) * m;
        if (x < -60 || x > W + 60) continue;
        var fl = Math.sin(T * .33 + i * 2.4) > -.1 ? Math.sin(T * (4.6 + i * .5) + i * 2) : .3, wy = fl * z * .42;
        cx.fillStyle = 'rgba(10,30,54,.22)'; cx.beginPath(); cx.ellipse(x + z * 1.8, y + z * 3, z * .85, z * .2, .1, 0, 6.283); cx.fill();
        cx.fillStyle = 'rgba(240,238,230,.95)'; cx.beginPath(); cx.moveTo(x - z, y - wy); cx.quadraticCurveTo(x - z * .5, y - wy * .3 - z * .2, x, y - z * .06); cx.quadraticCurveTo(x + z * .5, y - wy * .3 - z * .2, x + z, y - wy);
        cx.quadraticCurveTo(x + z * .5, y - wy * .2 + z * .05, x, y + z * .13); cx.quadraticCurveTo(x - z * .5, y - wy * .2 + z * .05, x - z, y - wy); cx.fill();
        cx.beginPath(); cx.ellipse(x - z * .06, y, z * .34, z * .1, .08, 0, 6.283); cx.fill();
      }
    },
    step: function (s, T) {
      var g = s.Lg[1 - s.f], D = s.D, k = s.k, n = s.palms.length;
      g.setTransform(1, 0, 0, 1, 0, 0);
      if (k === 0) { s.cT = T; g.drawImage(s.sea, 0, 0); }
      if (k < 2) {
        /* sea and the three farther waves; then the nearest wave, the swash, the walker, the forest and far palms */
        g.setTransform(D, 0, 0, D, 0, 0); g.save(); g.transform(s.co, s.si, -s.si, s.co, 0, s.y0);
        if (k === 0) this.waves(s, s.cT, g, 0, 3, 0); else this.waves(s, s.cT, g, 3, 4, 1);
        g.restore();
        if (k === 0) { s.k = 1; return; }
        this.walk(s, s.cT, g);
        g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(s.for, 0, s.fyp); g.drawImage(s.A[s.af], 0, s.aTop);
        s.k = 2; return;
      }
      /* the near palm crowns in two runs, then the finishing light, then swap */
      if (k === 2) { this.palms(s, g, s.nF, s.c2, s.cT, 0); s.k = 3; return; }
      this.palms(s, g, s.c2, n, s.cT, 0);
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(s.fx, 0, 0);
      s.f = 1 - s.f; s.k = 0;
    },
    far: function (s, T) {
      var g = s.Ag[1 - s.af], j = s.ak;
      if (j === 0) { s.aT = T; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, s.pw, s.A[0].height); }
      this.palms(s, g, s.ac[j], s.ac[j + 1], s.aT, -s.aTop);
      s.ak = j + 1; if (s.ak === s.ac.length - 1) { s.af = 1 - s.af; s.ak = 0; }
    },
    palms: function (s, g, i0, i1, Tc, oy) {
      var pl = s.palms, D = s.D, sw = s.spr[0].width, g1 = Tc * .5, g2 = Tc * 1.27, g3 = Tc * .13, i, P, bx;
      for (i = i0; i < i1; i++) {
        P = pl[i];
        var gu = Math.sin(g3 - P.x * .0021 + 1.7); gu = gu > 0 ? gu * gu * gu : 0;
        var a = P.a + P.m * (.45 * Math.sin(g1 + P.x * .006 + P.p) + .25 * Math.sin(g2 + P.x * .017 + P.p * 2) + 1.1 * gu);
        var c = Math.cos(a), n = Math.sin(a), x = P.x + n * P.r * 1.5, y = P.y + (1 - c) * P.r, sz = P.r * 3, f = P.f, q = sz / sw;
        g.setTransform(D * c * f, D * n * f, -D * n, D * c, D * x, D * y + oy);
        bx = s.sbb[P.v]; g.drawImage(s.spr[P.v], bx[0], bx[1], bx[2], bx[3], -sz / 2 + bx[0] * q, -sz / 2 + bx[1] * q, bx[2] * q, bx[3] * q);
      }
    },
    walk: function (s, T, g) {
      /* tiny walker on the dry sand */
      var wu = s.wa + ((T * s.wv) % s.wl), pv = s.wy + s.nS(wu) * .3;
      var px = wu * s.co - pv * s.si, py = s.y0 + wu * s.si + pv * s.co, hh = s.wh, st = Math.sin(T * 3.6), sw = st * hh * .15;
      g.fillStyle = 'rgba(112,92,64,.32)'; g.beginPath(); g.ellipse(px + hh * .42, py + .5, hh * .5, hh * .12, .2, 0, 6.283); g.fill();
      g.lineCap = 'round'; g.strokeStyle = '#8a7656'; g.lineWidth = Math.max(.9, hh * .12);
      g.beginPath(); g.moveTo(px, py - hh * .47); g.lineTo(px + sw, py); g.moveTo(px, py - hh * .47); g.lineTo(px - sw, py); g.stroke();
      g.strokeStyle = '#2c3f6a'; g.lineWidth = Math.max(.8, hh * .09);
      g.beginPath(); g.moveTo(px, py - hh * .8); g.lineTo(px - sw * .8, py - hh * .5); g.moveTo(px, py - hh * .8); g.lineTo(px + sw * .8, py - hh * .5); g.stroke();
      g.fillStyle = '#2f4472'; g.fillRect(px - hh * .1, py - hh * .86, hh * .2, hh * .42);
      g.fillStyle = '#3a2a1f'; g.beginPath(); g.arc(px, py - hh * .95, hh * .1, 0, 6.283); g.fill();
      g.lineCap = 'butt';
    },
    waves: function (s, T, g, oa, ob, sw) {
      var N = 4, Tt = 34, Z = s.Z, Dm = s.Dm, us = s.us, nU = us.length, yy = s.yy, bb = s.bb, ww = s.ww, i, k, u, o, on, sc = s.sc;
      var lace = s.lp, list = [];
      for (i = 0; i < N; i++) { var q = T / Tt + i / N; list.push({ p: q - Math.floor(q), c: Math.floor(q), i: i }); }
      list.sort(function (a, b) { return a.p - b.p; });
      for (o = oa; o < ob; o++) {
        var wv = list[o], p = wv.p, h = s.hash(wv.c * 7.1 + wv.i * 13.3), h2 = s.hash(wv.c * 3.7 + wv.i * 5.9 + 1), h3 = s.hash(wv.c * 11.3 + wv.i * 2.1 + 2);
        var yb = -Dm * Math.pow(1 - p, 1.5), d0 = -yb, str = .8 + .4 * h, fin = Math.min(1, p / .12);
        var k1 = .003 + .003 * h2, f1 = h3 * 6.28, k2 = .009 + .005 * h, f2 = h2 * 6.28, A = 4 + d0 * .045, mixS = Math.max(0, 1 - d0 / Z), any = false, zsum = 0;
        for (k = 0; k < nU; k++) {
          u = us[k];
          var y = yb + A * (.6 * Math.sin(u * k1 + f1 + T * .04) + .4 * Math.sin(u * k2 + f2)) + s.nS(u) * mixS;
          yy[k] = y;
          var d = -y, zb = Z * str * (.8 + .2 * Math.sin(u * .0021 + h * 6.28) + .1 * Math.sin(u * .008 + h3 * 9));
          var b = (zb - d) / (Z * .06); b = b < 0 ? 0 : b > 1 ? 1 : b;
          bb[k] = b; ww[k] = zb - d > 0 ? zb - d : 0; if (b > .5) { any = true; zsum += ww[k]; }
        }
        /* runs of broken crest, each easing in and out so crest, foam and shadow thin away to nothing */
        var runs = [], st0 = -1, tt = s.tt, tl, kk, ta, tb2;
        for (k = 0; k < nU; k++) tt[k] = 0;
        for (k = 0; k <= nU; k++) { var br = k < nU && bb[k] > .02; if (br && st0 < 0) st0 = k; if (!br && st0 >= 0) { if (k - st0 > 3) runs.push([st0, k - 1]); st0 = -1; } }
        for (i = 0; i < runs.length; i++) { var q0 = runs[i][0], q1 = runs[i][1]; tl = Math.max(4, Math.min((q1 - q0) * .5, 200 * sc / 9));
          for (kk = q0; kk <= q1; kk++) { ta = q0 === 0 ? 1 : Math.min(1, (kk - q0) / tl); tb2 = q1 === nU - 1 ? 1 : Math.min(1, (q1 - kk) / tl); ta = Math.min(ta, tb2); tt[kk] = ta * ta * (3 - 2 * ta); } }
        /* unbroken swell: shaded trough + lit back */
        var cl = 1 - (d0 - Z) / (Dm * .9); cl = cl < 0 ? 0 : cl > 1 ? 1 : cl;
        var sA = fin * (.12 + .42 * cl);
        if (sA > .01) {
          var o1 = (3 + 4 * cl) * sc, thk = (4 + 10 * cl) * sc, fq = h * 6.28, fq2 = h3 * 6.28;
          g.fillStyle = 'rgba(16,32,60,' + (sA * .5).toFixed(3) + ')';
          g.beginPath();
          for (k = 0; k < nU; k++) g.lineTo(us[k], yy[k] + o1 * .5);
          for (k = nU - 1; k >= 0; k--) { var m1 = .5 + .32 * Math.sin(us[k] * .006 + fq) + .18 * Math.sin(us[k] * .019 + fq2); g.lineTo(us[k], yy[k] + o1 * .5 + thk * m1 * (1 - tt[k])); }
          g.closePath(); g.fill();
          g.fillStyle = 'rgba(170,192,210,' + (sA * .42).toFixed(3) + ')';
          g.beginPath();
          for (k = 0; k < nU; k++) g.lineTo(us[k], yy[k] - .5);
          for (k = nU - 1; k >= 0; k--) { var m2 = .5 + .4 * Math.sin(us[k] * .009 + fq2 + 1) + .2 * Math.sin(us[k] * .027 + fq); m2 = m2 < 0 ? 0 : m2; g.lineTo(us[k], yy[k] - .5 - (.6 + 2.2 * cl) * sc * m2 * (1 - tt[k])); }
          g.closePath(); g.fill();
        }
        if (!any) continue;
        var fs = Math.min(1, d0 / (Z * .16)), age = Math.min(1, zsum / Math.max(1, nU * .5) / Z);
        fs = fs < 0 ? 0 : fs;
        /* dark curling face just in front of a fresh break */
        g.fillStyle = 'rgba(16,52,72,' + (.42 * fs).toFixed(3) + ')';
        g.beginPath();
        for (i = 0; i < runs.length; i++) {
          var r0 = runs[i][0], r1 = runs[i][1];
          g.moveTo(us[r0], yy[r0] + 1);
          for (k = r0; k <= r1; k++) g.lineTo(us[k], yy[k] + 1);
          for (k = r1; k >= r0; k--) { var fr = 1 - ww[k] / (Z * .45); fr = fr < 0 ? 0 : fr; g.lineTo(us[k], yy[k] + 1 + (4 + 18 * fr * str) * sc * Math.min(1, ww[k] / (Z * .12)) * tt[k]); }
          g.closePath();
        }
        g.fill();
        /* trailing whitewater lace, moving with the wave */
        if (lace.setTransform) lace.setTransform(new DOMMatrix([1 / s.D, 0, 0, 1 / s.D, h * 400, yb]));
        g.fillStyle = lace;
        for (var pass = 0; pass < 2; pass++) {
          g.globalAlpha = (pass ? .7 : .62) * fs * (1 - .4 * age);
          g.beginPath();
          for (i = 0; i < runs.length; i++) {
            r0 = runs[i][0]; r1 = runs[i][1];
            for (k = r0; k <= r1; k++) { var tr = Math.min(ww[k] * .9, Z * .6) * (pass ? .35 : 1) * tt[k] + 2 * tt[k]; if (k === r0) g.moveTo(us[k], yy[k] - tr); else g.lineTo(us[k], yy[k] - tr); }
            for (k = r1; k >= r0; k--) g.lineTo(us[k], yy[k] + 2 * tt[k]);
            g.closePath();
          }
          g.fill();
        }
        g.globalAlpha = 1;
        /* foam lip */
        g.lineCap = 'round';
        g.fillStyle = 'rgba(242,234,212,' + (.88 * fs).toFixed(3) + ')';
        var lw0 = (3 + 4.5 * (1 - age)) * sc;
        g.beginPath();
        for (i = 0; i < runs.length; i++) {
          r0 = runs[i][0]; r1 = runs[i][1];
          for (k = r0; k <= r1; k++) { var tp = Math.min(1, ww[k] / (Z * .22)) * tt[k], lwk = lw0 * tp * (.8 + .4 * s.hash(k * 1.3 + wv.c)); if (k === r0) g.moveTo(us[k], yy[k] - lwk * .6); else g.lineTo(us[k], yy[k] - lwk * .6); }
          for (k = r1; k >= r0; k--) { tp = Math.min(1, ww[k] / (Z * .22)) * tt[k]; g.lineTo(us[k], yy[k] + lw0 * tp * .45); }
          g.closePath();
        }
        g.fill();
        var dabs = s.dabs, dn = dabs.length, base = (wv.i * 131 + wv.c * 17) % dn;
        g.strokeStyle = 'rgba(250,244,226,' + (.45 * fs).toFixed(3) + ')'; g.lineWidth = 1.1 * sc;
        g.beginPath();
        for (i = 0; i < 150; i++) {
          var dd = dabs[(base + i) % dn]; k = dd.k;
          if (tt[k] < .25 + .6 * dd.o) continue;
          var ly = yy[k] - dd.o * Math.min(ww[k] * .6, Z * .4) - 1;
          g.moveTo(us[k] + dd.x, ly); g.lineTo(us[k] + dd.x + dd.l * sc, ly + dd.s);
        }
        g.stroke();
        g.lineCap = 'butt';
      }
      /* swash running up the wet sand and sliding back */
      if (!sw) return;
      var ph = T * N / Tt + .03; ph -= Math.floor(ph);
      var cyc = Math.floor(T * N / Tt + .03), e = ph < .17 ? Math.sin(ph / .17 * 1.5708) : Math.pow(1 - (ph - .17) / .83, 1.6), S = s.S;
      g.beginPath(); g.moveTo(us[0], -12);
      for (k = 0; k < nU; k++) { u = us[k]; s.ee[k] = s.nS(u) + S * e * (.75 + .3 * Math.sin(u * .011 + cyc * 2.3) + .12 * Math.sin(u * .037 + cyc)); g.lineTo(u, s.ee[k]); }
      g.lineTo(us[nU - 1], -12); g.closePath();
      g.fillStyle = 'rgba(150,182,196,' + (.3 + .25 * e).toFixed(3) + ')'; g.fill();
      g.strokeStyle = 'rgba(244,238,222,' + (.18 + .45 * e).toFixed(3) + ')'; g.lineWidth = 1.5 * sc; g.setLineDash([34 * sc, 5 * sc, 12 * sc, 3 * sc, 58 * sc, 8 * sc, 20 * sc, 4 * sc]); g.lineDashOffset = cyc * 23;
      g.beginPath(); for (k = 0; k < nU; k++) { if (k) g.lineTo(us[k], s.ee[k]); else g.moveTo(us[k], s.ee[k]); } g.stroke();
      g.strokeStyle = 'rgba(236,232,220,' + (.12 + .16 * e).toFixed(3) + ')'; g.lineWidth = 1; g.lineDashOffset = cyc * 41 + 17;
      g.beginPath(); for (k = 0; k < nU; k++) { var yv = s.ee[k] - 3 - 4 * (.5 + .5 * Math.sin(us[k] * .05 + cyc)); if (k) g.lineTo(us[k], yv); else g.moveTo(us[k], yv); } g.stroke(); g.setLineDash([]);
    },
    build: function (s) {
      s.W = W; s.H = H; s.D = DPR;
      var D = DPR, port = W < H, sc = port ? Math.max(.8, W / 430) : Math.max(.8, H / 800), i, k, x, y, u, v, j;
      s.sc = sc;
      var seed = 9137; function rn() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
      function rr(a, b) { return a + rn() * (b - a); }
      function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w * D)); c.height = Math.max(1, Math.ceil(h * D)); var g = c.getContext('2d'); g.setTransform(D, 0, 0, D, 0, 0); return { c: c, g: g }; }
      s.hash = function (n) { var q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };
      var sa = rr(0, 6), sb = rr(0, 6), sd = rr(0, 6);
      s.nS = function (u) { return (6 * Math.sin(u * .0055 + sa) + 3.5 * Math.sin(u * .016 + sb) + 1.5 * Math.sin(u * .047 + sd)) * sc; };
      /* composition: shoreline runs on a diagonal; forest makes a V below */
      var y0 = H * (port ? .35 : .27), y1 = H * (port ? .45 : .45), th = Math.atan2(y1 - y0, W), co = Math.cos(th), si = Math.sin(th);
      s.y0 = y0; s.co = co; s.si = si;
      var ax = W * (port ? .55 : .5), ya = H * (port ? .555 : .65), yl = H * (port ? .41 : .41), yr = H * (port ? .455 : .5);
      var fb = []; for (i = 0; i < 6; i++) fb.push([rr(.01, .03), rr(0, 6), rr(3, 9) * sc]);
      function fe(x) {
        var y = x < ax ? yl + (ya - yl) * Math.pow(x / ax, 1.25) : yr + (ya - yr) * Math.pow((W - x) / (W - ax), 1.25);
        for (var m = 0; m < 3; m++) y += Math.sin(x * fb[m][0] + fb[m][1]) * fb[m][2] * .6;
        return y;
      }
      function toS(x, y) { return [x * co + (y - y0) * si, -x * si + (y - y0) * co]; }
      var cs = [toS(0, 0), toS(W, 0), toS(0, H), toS(W, H)], uMin = 1e9, uMax = -1e9, vMin = 1e9, vMax = -1e9;
      for (i = 0; i < 4; i++) { uMin = Math.min(uMin, cs[i][0]); uMax = Math.max(uMax, cs[i][0]); vMin = Math.min(vMin, cs[i][1]); vMax = Math.max(vMax, cs[i][1]); }
      uMin -= 40; uMax += 40; vMin -= 30;
      var Z = H * (port ? .21 : .22); s.Z = Z; s.Dm = -vMin + 20; s.S = 13 * sc;
      s.us = []; for (u = uMin; u <= uMax + 10; u += 9) s.us.push(u);
      s.yy = new Float32Array(s.us.length); s.bb = new Float32Array(s.us.length); s.ww = new Float32Array(s.us.length); s.ee = new Float32Array(s.us.length); s.tt = new Float32Array(s.us.length);
      s.dabs = []; for (i = 0; i < 900; i++) s.dabs.push({ k: (rn() * s.us.length) | 0, x: rr(-4, 4), o: Math.pow(rn(), 1.6), l: rr(6, 22), s: rr(-1.2, 1.2) });
      /* ---- sea + beach (shore space) ---- */
      var SE = mk(W, H), g = SE.g;
      g.setTransform(D * co, D * si, -D * si, D * co, 0, D * y0);
      var stops = [[vMin, [27, 50, 88]], [-Z * 1.9, [33, 62, 104]], [-Z * 1.05, [45, 82, 124]], [-Z * .5, [70, 112, 148]], [-Z * .15, [112, 148, 170]], [0, [150, 170, 172]], [s.S * 1.2, [170, 158, 134]]];
      function colAt(v) { if (v <= stops[0][0]) return stops[0][1]; for (var m = 1; m < stops.length; m++) if (v <= stops[m][0]) { var a = stops[m - 1], b = stops[m], f = (v - a[0]) / (b[0] - a[0]); return [a[1][0] + (b[1][0] - a[1][0]) * f, a[1][1] + (b[1][1] - a[1][1]) * f, a[1][2] + (b[1][2] - a[1][2]) * f]; } return stops[stops.length - 1][1]; }
      var gr = g.createLinearGradient(0, vMin, 0, s.S * 1.2);
      for (i = 0; i < stops.length; i++) { var c = stops[i][1]; gr.addColorStop((stops[i][0] - vMin) / (s.S * 1.2 - vMin), 'rgb(' + c.join(',') + ')'); }
      g.fillStyle = gr; g.fillRect(uMin, vMin, uMax - uMin, vMax - vMin + 10);
      var nst = (uMax - uMin) * (-vMin) / 55;
      for (i = 0; i < nst; i++) {
        u = rr(uMin, uMax); v = rr(vMin, s.S); c = colAt(v); var dj = rr(-14, 14), L = rr(5, 24);
        g.strokeStyle = 'rgba(' + ((c[0] + dj) | 0) + ',' + ((c[1] + dj) | 0) + ',' + ((c[2] + dj * 1.2) | 0) + ',' + rr(.2, .45).toFixed(2) + ')';
        g.lineWidth = rr(.8, 2.6); g.beginPath(); g.moveTo(u, v); g.lineTo(u + L, v + rr(-1.5, 1.5)); g.stroke();
      }
      /* beach bands */
      var bl = 14 * sc, ow = function (u) { return (13 + 11 * (.5 + .5 * Math.sin(u * .007 + 1.3)) + 4 * Math.sin(u * .031)) * sc; };
      var vb0 = function (u) { return s.S * 1.15 + s.nS(u) + 1.5 * Math.sin(u * .09); };
      var vo1 = function (u) { return vb0(u) + bl + 4 * Math.sin(u * .021 + 2) * sc; };
      function band(fa, fb2, col) { g.beginPath(); for (u = uMin; u <= uMax; u += 6) g.lineTo(u, fa(u)); for (u = uMax; u >= uMin; u -= 6) g.lineTo(u, fb2(u)); g.closePath(); g.fillStyle = col; g.fill(); }
      band(vb0, function () { return vMax + 20; }, '#dcd2bb');
      band(vo1, function (u) { return vo1(u) + ow(u); }, '#c4955f');
      band(function (u) { return vo1(u) + ow(u); }, function () { return vMax + 20; }, '#ece3d1');
      /* sand strokes */
      var nsd = (uMax - uMin) * (vMax - s.S) / 40;
      for (i = 0; i < nsd; i++) {
        u = rr(uMin, uMax); v = rr(vb0(u), vMax); var o1 = vo1(u), o2 = o1 + ow(u);
        var cc = v < o1 ? [222, 212, 190] : v < o2 ? [204, 148, 90] : [236, 228, 212], dj2 = rr(-16, 10);
        if (v > o2) { var far = Math.min(1, (v - o2) / (80 * sc)); dj2 += 4 * far; }
        g.strokeStyle = 'rgba(' + ((cc[0] + dj2) | 0) + ',' + ((cc[1] + dj2) | 0) + ',' + ((cc[2] + dj2 * 1.1) | 0) + ',' + rr(.25, .5).toFixed(2) + ')';
        g.lineWidth = rr(.8, 2.8); g.beginPath(); g.moveTo(u, v); g.lineTo(u + rr(4, 18), v + rr(-1.4, 1.4)); g.stroke();
      }
      /* painterly variation: soft blotches, erosion streaks on the scarp, ragged band edges */
      for (i = 0; i < 900; i++) {
        u = rr(uMin, uMax); v = rr(vb0(u), vMax); var br2 = rr(6, 30) * sc, lt2 = rn() < .5;
        g.fillStyle = lt2 ? 'rgba(250,244,230,' + rr(.03, .07).toFixed(2) + ')' : 'rgba(150,120,80,' + rr(.015, .04).toFixed(2) + ')';
        g.beginPath(); g.ellipse(u, v, br2, br2 * rr(.1, .22), rr(-.12, .12), 0, 6.283); g.fill();
      }
      for (i = 0; i < (uMax - uMin) / 5; i++) {
        u = rr(uMin, uMax); var a1 = vo1(u), w1 = ow(u), st2 = a1 + rr(0, .4) * w1, en2 = a1 + rr(.6, 1.05) * w1, dk3 = rr(-1, 1);
        g.strokeStyle = dk3 < 0 ? 'rgba(168,110,58,' + rr(.1, .25).toFixed(2) + ')' : 'rgba(232,184,128,' + rr(.1, .25).toFixed(2) + ')';
        g.lineWidth = rr(.8, 2.2); g.beginPath(); g.moveTo(u, st2); g.lineTo(u + rr(-2, 2), en2); g.stroke();
      }
      for (i = 0; i < (uMax - uMin) / 3; i++) {
        u = rr(uMin, uMax); var top = rn() < .5, vv = top ? vo1(u) : vo1(u) + ow(u);
        g.fillStyle = top ? (rn() < .5 ? 'rgba(220,210,186,.8)' : 'rgba(200,146,90,.8)') : (rn() < .5 ? 'rgba(236,228,212,.85)' : 'rgba(204,150,92,.8)');
        g.beginPath(); g.ellipse(u, vv + rr(-2, 2) * sc, rr(2, 7) * sc, rr(1, 2.4) * sc, 0, 0, 6.283); g.fill();
      }
      /* scarp shading: lit top lip, soft shadow at its foot */
      g.lineWidth = 1.4 * sc; g.strokeStyle = 'rgba(150,96,50,.45)'; g.beginPath(); for (u = uMin; u <= uMax; u += 6) g.lineTo(u, vo1(u) + 1); g.stroke();
      g.strokeStyle = 'rgba(255,246,228,.55)'; g.beginPath(); for (u = uMin; u <= uMax; u += 6) g.lineTo(u, vo1(u) + ow(u)); g.stroke();
      /* faint wind ripples on dry sand */
      g.strokeStyle = 'rgba(196,180,150,.18)'; g.lineWidth = .8;
      for (i = 0; i < 160; i++) { u = rr(uMin, uMax); v = rr(vo1(u) + ow(u) + 6, vMax); g.beginPath(); g.moveTo(u, v); g.quadraticCurveTo(u + 10, v - 2, u + rr(16, 34), v + rr(-1, 1)); g.stroke(); }
      s.sea = SE.c;
      /* ---- walker path on the dry sand, visible in the V ---- */
      s.wh = (port ? 9 : 8.5) * sc * .95;
      var ua = toS(ax, ya)[0], vf = toS(ax, ya)[1], vw0 = vo1(ua) + ow(ua);
      s.wy = vw0 + (vf - vw0) * .42;
      var vis = function (u) { var X = u * co - s.wy * si, Y = y0 + u * si + s.wy * co; return X > 0 && X < W && Y < fe(X) - s.wh * .3; };
      var lo = ua, hi = ua, lim = Math.min(W, H) * .32; while (vis(lo - 4) && lo > ua - lim) lo -= 4; while (vis(hi + 4) && hi < ua + lim) hi += 4;
      s.wa = lo - 18 * sc; s.wl = (hi - lo) + 36 * sc; s.wv = 3.2 * sc;
      /* ---- palm crown sprites ---- */
      var RS = 64, spr = [];
      function palm(g, x, y, r, amb) {
        var nf = 11 + ((rn() * 5) | 0), fr = [];
        for (j = 0; j < nf; j++) fr.push({ a: j / nf * 6.283 + rr(-.22, .22), L: r * rr(.85, 1.15) });
        fr.sort(function (p, q) { return Math.sin(p.a) - Math.sin(q.a); });
        g.lineCap = 'round';
        for (var fi = 0; fi < fr.length; fi++) {
          var F = fr[fi], dx = Math.cos(F.a), dy = Math.sin(F.a) * .55, L = F.L * (1 + .25 * Math.abs(Math.cos(F.a)));
          var p1x = x + dx * L * .55, p1y = y + dy * L * .55 - L * .22, p2x = x + dx * L * .95, p2y = y + dy * L * .95 + L * (.16 + .2 * Math.abs(dx));
          var lit = Math.max(0, -(dx * .75 + dy * .9)) * .9 + .1, nl = 15;
          for (var sd2 = -1; sd2 <= 1; sd2 += 2) for (k = 1; k <= nl; k++) {
            var tt = .06 + k / (nl + 1) * .94, it = 1 - tt;
            var qx = it * it * x + 2 * it * tt * p1x + tt * tt * p2x, qy = it * it * y + 2 * it * tt * p1y + tt * tt * p2y;
            var tx = 2 * it * (p1x - x) + 2 * tt * (p2x - p1x), ty = 2 * it * (p1y - y) + 2 * tt * (p2y - p1y), tl = Math.sqrt(tx * tx + ty * ty) || 1; tx /= tl; ty /= tl;
            var nx = -ty * sd2, ny = tx * sd2, ll = L * .3 * Math.sin(Math.PI * Math.min(.98, tt * .9 + .12)) * rr(.75, 1.15);
            var ex = qx + (nx * .55 + tx * .6) * ll, ey = qy + (ny * .55 + ty * .6) * ll + ll * .6;
            var dk = rr(-6, 6) + amb;
            var lf = .35 + .65 * lit;
            g.strokeStyle = 'rgb(' + ((22 + 18 * lf + dk) | 0) + ',' + ((36 + 26 * lf + dk * 1.3) | 0) + ',' + ((24 + 10 * lf + dk) | 0) + ')';
            g.lineWidth = Math.max(.6, r * .02);
            g.beginPath(); g.moveTo(qx, qy); g.quadraticCurveTo(qx + nx * ll * .5, qy + ny * ll * .5, ex, ey); g.stroke();
            if (rn() < lit * .6) {
              g.strokeStyle = rn() < .2 ? 'rgba(160,146,84,' + (.25 + .35 * lit).toFixed(2) + ')' : 'rgba(84,106,58,' + (.35 + .4 * lit).toFixed(2) + ')';
              g.lineWidth = Math.max(.5, r * .014);
              g.beginPath(); g.moveTo(qx + (ex - qx) * .1, qy + (ey - qy) * .1); g.quadraticCurveTo(qx + nx * ll * .45, qy + ny * ll * .45, qx + (ex - qx) * rr(.55, .9), qy + (ey - qy) * rr(.55, .9)); g.stroke();
            }
          }
          g.strokeStyle = lit > .5 ? 'rgba(112,104,62,.38)' : 'rgba(30,40,26,.6)'; g.lineWidth = Math.max(.5, r * .016);
          g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(p1x, p1y, p2x, p2y); g.stroke();
        }
        g.fillStyle = 'rgba(30,34,22,.9)'; g.beginPath(); g.arc(x, y, r * .07, 0, 6.283); g.fill();
        g.lineCap = 'butt';
      }
      for (i = 0; i < 12; i++) { var P2 = mk(RS * 3, RS * 3); palm(P2.g, RS * 1.5, RS * 1.35, RS, rr(-4, 4)); spr.push(P2.c); }
      s.spr = spr;
      /* tight source boxes around each crown (2px clear margin), so far less empty sprite is filled per draw */
      s.sbb = spr.map(function (c) {
        var d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, x0 = c.width, y0b = c.height, x1 = -1, y1b = -1, X, Y;
        for (Y = 0; Y < c.height; Y++) for (X = 0; X < c.width; X++) if (d[(Y * c.width + X) * 4 + 3]) { if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0b) y0b = Y; if (Y > y1b) y1b = Y; }
        if (x1 < 0) return [0, 0, 1, 1];
        x0 = Math.max(0, x0 - 2); y0b = Math.max(0, y0b - 2); x1 = Math.min(c.width, x1 + 3); y1b = Math.min(c.height, y1b + 3); return [x0, y0b, x1 - x0, y1b - y0b];
      });
      /* ---- forest (screen space) ---- */
      var FO = mk(W, H); g = FO.g;
      var yTop = H; for (x = 0; x <= W; x += 4) yTop = Math.min(yTop, fe(x)); s.fy = Math.max(0, Math.floor(yTop - 70 * sc));
      g.beginPath(); g.moveTo(0, H + 5); for (x = 0; x <= W; x += 4) g.lineTo(x, fe(x)); g.lineTo(W, H + 5); g.closePath();
      g.fillStyle = '#152318'; g.fill();
      var pathP = [], pq;
      var pStart = port ? .62 : .76;
      for (pq = 0; pq <= 1; pq += .01) { var py2 = H * (pStart + (1.04 - pStart) * pq); pathP.push([ax + W * (port ? -.06 : -.03) + Math.sin(pq * 5.2 + .6) * W * (port ? .09 : .05) - pq * W * .05, py2, (14 + 52 * pq) * sc]); }
      function pathAt(y) { var best = null, bd = 1e9; for (var m = 0; m < pathP.length; m++) { var d = Math.abs(pathP[m][1] - y); if (d < bd) { bd = d; best = pathP[m]; } } return y < pathP[0][1] - 10 ? null : best; }
      function blob(x, y, r, q) {
        var nL = 10 + r * 1.1, dkk = rr(-5, 5) - q * 6, hz = Math.max(0, 1 - q * 3) * 10;
        g.fillStyle = 'rgba(6,12,9,.5)'; g.beginPath(); g.ellipse(x + r * .25, y + r * .3, r * 1.05, r * .85, 0, 0, 6.283); g.fill();
        g.fillStyle = 'rgb(' + ((20 + dkk + hz * .5) | 0) + ',' + ((34 + dkk + hz * .6) | 0) + ',' + ((24 + dkk + hz) | 0) + ')';
        g.beginPath(); g.ellipse(x, y, r, r * .8, 0, 0, 6.283); g.fill();
        g.lineCap = 'round';
        for (var m = 0; m < nL; m++) {
          var aa = rr(0, 6.283), rd = r * Math.sqrt(rn()), lx = x + Math.cos(aa) * rd, ly = y + Math.sin(aa) * rd * .8;
          var lt = Math.max(0, -((lx - x) * .7 + (ly - y) * .9) / r), da = rr(-2.6, -.6), ln = r * rr(.2, .45);
          var cc2 = lt > .45 && rn() < .5 ? (rn() < .25 ? [118, 112, 64] : [58, 80, 44]) : [28 + dkk + hz * .5, 46 + dkk + hz * .6, 30 + dkk + hz];
          g.strokeStyle = 'rgba(' + (cc2[0] | 0) + ',' + (cc2[1] | 0) + ',' + (cc2[2] | 0) + ',' + rr(.55, .9).toFixed(2) + ')';
          g.lineWidth = Math.max(.7, r * rr(.03, .07));
          g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx + Math.cos(da) * ln, ly + Math.sin(da) * ln * .6 + ln * .3); g.stroke();
        }
        g.lineCap = 'butt';
      }
      /* bushes: far (small) first, near (large) last */
      var bl2 = [];
      var nb = (W * (H - yTop)) / (150 * sc * sc);
      for (i = 0; i < nb; i++) { x = rr(-20, W + 20); var e0 = fe(Math.max(0, Math.min(W, x))); y = rr(e0 - 4, H + 30); var q = Math.max(0, (y - yTop) / (H - yTop)); bl2.push([x, y, (6 + 38 * Math.pow(q, 1.2)) * sc * rr(.7, 1.25), q]); }
      for (x = -6; x <= W + 6; x += 6 * sc) bl2.push([x, fe(Math.max(0, Math.min(W, x))) + rr(0, 6) * sc, rr(5, 10) * sc, 0]);
      bl2.sort(function (a, b) { return a[1] - b[1]; });
      var pathDone = false;
      for (i = 0; i < bl2.length; i++) {
        if (!pathDone && i === bl2.length - 1) {
          pathDone = true;
          for (k = 0; k < pathP.length; k++) { var pp = pathP[k]; g.fillStyle = '#ddd2bd'; g.beginPath(); g.ellipse(pp[0], pp[1], pp[2], pp[2] * .55, 0, 0, 6.283); g.fill(); }
          for (k = 0; k < 700; k++) { var pp2 = pathP[(rn() * pathP.length) | 0], ox = rr(-1, 1) * pp2[2] * .9, oy = rr(-1, 1) * pp2[2] * .45, dj3 = rr(-14, 8);
            g.strokeStyle = 'rgba(' + ((232 + dj3) | 0) + ',' + ((222 + dj3) | 0) + ',' + ((202 + dj3) | 0) + ',.5)'; g.lineWidth = rr(.8, 2); g.beginPath(); g.moveTo(pp2[0] + ox, pp2[1] + oy); g.lineTo(pp2[0] + ox + rr(4, 12), pp2[1] + oy + rr(-1, 1)); g.stroke(); }
        }
        var B = bl2[i], pa = pathAt(B[1]);
        if (pa && Math.abs(B[0] - pa[0]) < pa[2] * .95 - B[2] * .3) continue;
        blob(B[0], B[1], B[2], B[3]);
      }
      for (k = 0; k < pathP.length; k += 1) { var pe = pathP[k]; for (j = -1; j <= 1; j += 2) if (rn() < .8) blob(pe[0] + j * pe[2] * rr(.85, 1.15), pe[1] + rr(-4, 4), rr(.18, .4) * pe[2] + 3 * sc, .5); }
      /* palms: placed in rows, far to near; small ones baked, big ones sway */
      var pl = [], rT = 12 * sc, rB = (port ? 95 : 100) * sc;
      for (y = yTop - 6; y < H + rB * .8;) {
        var qq = Math.max(0, Math.min(1, (y - yTop) / (H - yTop))), r = rT + (rB - rT) * Math.pow(qq, 1.25);
        for (x = rr(-r, 0); x < W + r; x += r * rr(1.3, 1.9)) {
          var yy = y + rr(-.25, .25) * r, ef = fe(Math.max(0, Math.min(W, x)));
          if (yy < ef + r * .1 && !(yy > ef - r * .9 && rn() < .45)) continue;
          if (rn() < .18) continue;
          var pa2 = pathAt(yy);
          if (pa2 && Math.abs(x - pa2[0]) < pa2[2] * 1.05 + r * .55 && rn() < .92) continue;
          pl.push({ x: x, y: yy, r: r * rr(.85, 1.15), v: (rn() * 12) | 0, a: rr(-.12, .12), m: rr(.03, .06), p: rr(0, 6.28), f: rn() < .5 ? -1 : 1, e: yy < ef + r * 2.5 || (pa2 && Math.abs(x - pa2[0]) < pa2[2] * 2.2) });
        }
        y += r * rr(.6, .85);
      }
      pl.sort(function (a, b) { return a.y - b.y; });
      var dyn = [];
      for (i = 0; i < pl.length; i++) {
        var P = pl[i];
        if (P.e) { /* visible trunk against sand */
          var tl2 = P.r * rr(1.6, 2.4), lean = rr(-.25, .25) * P.r;
          g.lineCap = 'round'; g.strokeStyle = '#2b281d'; g.lineWidth = Math.max(1, P.r * .085);
          g.beginPath(); g.moveTo(P.x, P.y + P.r * .05); g.quadraticCurveTo(P.x + lean * .2, P.y + tl2 * .5, P.x + lean, P.y + tl2); g.stroke();
          g.strokeStyle = 'rgba(150,128,88,.55)'; g.lineWidth = Math.max(.5, P.r * .03);
          g.beginPath(); g.moveTo(P.x - P.r * .025, P.y + P.r * .1); g.quadraticCurveTo(P.x + lean * .2 - P.r * .03, P.y + tl2 * .5, P.x + lean - P.r * .03, P.y + tl2); g.stroke();
          g.lineCap = 'butt';
        }
        g.fillStyle = 'rgba(5,10,8,.35)'; g.beginPath(); g.ellipse(P.x + P.r * .3, P.y + P.r * .45, P.r * .95, P.r * .6, 0, 0, 6.283); g.fill();
        if (P.r < 17 * sc && !P.e) {
          g.save(); g.translate(P.x, P.y); g.rotate(P.a); g.scale(P.f, 1); var sz = P.r * 3; g.drawImage(spr[P.v], -sz / 2, -sz / 2, sz, sz); g.restore();
        } else dyn.push(P);
      }
      s.palms = dyn; s.for = FO.c;
      /* split the swaying palms by cost: the far (small, slow) ones go to their own band in eight runs,
         the near ones are drawn in two runs of about equal cost */
      var wt = [], wtot = 0, SWp = spr[0].width, acc = 0, nF = 0;
      for (i = 0; i < dyn.length; i++) { var bq = s.sbb[dyn[i].v], qd = dyn[i].r * 3 * D / SWp; wt.push(bq[2] * bq[3] * qd * qd + 2500); wtot += wt[i]; }
      for (i = 0; i < dyn.length && acc + wt[i] <= wtot * .45; i++) acc += wt[i];
      s.nF = nF = i; s.ac = [0];
      for (acc = 0, i = 0; i < nF; i++) { acc += wt[i]; while (s.ac.length < 8 && acc >= wtot * .45 * s.ac.length / 8) s.ac.push(i + 1); }
      while (s.ac.length < 8) s.ac.push(nF);
      s.ac.push(nF);
      var wn = 0; for (i = nF; i < dyn.length; i++) wn += wt[i];
      for (acc = 0, s.c2 = dyn.length, i = nF; i < dyn.length; i++) { acc += wt[i]; if (acc >= wn * .5) { s.c2 = i + 1; break; } }
      var aT = 1e9, aB = -1e9; for (i = 0; i < nF; i++) { aT = Math.min(aT, dyn[i].y - dyn[i].r * 2.2); aB = Math.max(aB, dyn[i].y + dyn[i].r * 2.2); }
      /* ---- foam lace texture (tiles) ---- */
      var LW = 320, LH = 120, LA = mk(LW, LH), lg = LA.g;
      lg.fillStyle = 'rgba(240,233,214,.82)'; lg.fillRect(0, 0, LW, LH);
      lg.globalCompositeOperation = 'destination-out';
      for (i = 0; i < 1100; i++) {
        var hx = rr(0, LW), hy = rr(0, LH), rx = Math.pow(rn(), 2.2) * 18 + 1.5, ry = rx * rr(.14, .4), al = rr(.5, 1);
        lg.fillStyle = 'rgba(0,0,0,' + al.toFixed(2) + ')';
        for (var wx = -1; wx <= 1; wx++) for (var wy = -1; wy <= 1; wy++) { lg.beginPath(); lg.ellipse(hx + wx * LW, hy + wy * LH, rx, ry, rr(-.25, .25), 0, 6.283); lg.fill(); }
      }
      lg.globalCompositeOperation = 'source-over';
      for (i = 0; i < 700; i++) { var lx2 = rr(0, LW), ly2 = rr(0, LH); lg.strokeStyle = rn() < .7 ? 'rgba(252,247,232,.6)' : 'rgba(150,176,196,.45)'; lg.lineWidth = rr(.6, 1.6); lg.beginPath(); lg.moveTo(lx2, ly2); lg.quadraticCurveTo(lx2 + 6, ly2 + rr(-1.5, 1.5), lx2 + rr(6, 20), ly2 + rr(-1, 1)); lg.stroke(); }
      s.lace = LA.c; s.lp = LA.g.createPattern(LA.c, 'repeat');
      /* ---- finishing: warm light, vignette, canvas weave ---- */
      var FX = mk(W, H); g = FX.g;
      var wg = g.createLinearGradient(0, 0, W, H); wg.addColorStop(0, 'rgba(255,214,150,.10)'); wg.addColorStop(.6, 'rgba(255,214,150,0)'); wg.addColorStop(1, 'rgba(20,30,50,.12)');
      g.fillStyle = wg; g.fillRect(0, 0, W, H);
      var vg = g.createRadialGradient(W / 2, H * .45, Math.min(W, H) * .35, W / 2, H * .5, Math.max(W, H) * .8); vg.addColorStop(0, 'rgba(10,14,18,0)'); vg.addColorStop(1, 'rgba(10,14,18,.34)');
      g.fillStyle = vg; g.fillRect(0, 0, W, H);
      var tp = Math.max(3, Math.round(2.2 * D)), TS = tp * 36, tc = document.createElement('canvas'); tc.width = tc.height = TS;
      var tg = tc.getContext('2d'), id = tg.createImageData(TS, TS), hr = [], vc = [];
      for (i = 0; i < 36; i++) { hr.push(rr(-1, 1)); vc.push(rr(-1, 1)); }
      for (y = 0; y < TS; y++) for (x = 0; x < TS; x++) {
        var ty2 = (y / tp) | 0, tx2 = (x / tp) | 0, over = (tx2 + ty2) & 1, fy = (y % tp) / (tp - 1), fx2 = (x % tp) / (tp - 1);
        var val = over ? hr[ty2] * .5 + (1 - Math.abs(fy - .5) * 2) * .9 - .45 : vc[tx2] * .5 + (1 - Math.abs(fx2 - .5) * 2) * .9 - .45;
        val = val * .6 + (Math.random() - .5) * .7;
        var ix = (y * TS + x) * 4, lv = val > 0 ? 255 : 0;
        id.data[ix] = id.data[ix + 1] = id.data[ix + 2] = lv; id.data[ix + 3] = Math.min(255, Math.abs(val) * (val > 0 ? 9 : 12));
      }
      tg.putImageData(id, 0, 0);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = g.createPattern(tc, 'repeat'); g.fillRect(0, 0, FX.c.width, FX.c.height); g.restore();
      s.fx = FX.c;
      /* ---- frame buffers; rows from yO down are fully covered by the opaque forest ---- */
      s.pw = FX.c.width; s.ph = FX.c.height; s.fyp = Math.min(s.ph - 1, Math.floor(s.fy * D));
      var fd = FO.g.getImageData(0, s.fyp, s.pw, s.ph - s.fyp).data, row, yO = s.ph;
      for (row = s.ph - s.fyp - 1; row >= 0; row--) { var op = true; for (x = 0, k = row * s.pw * 4 + 3; x < s.pw; x++, k += 4) if (fd[k] !== 255) { op = false; break; } if (!op) break; yO = s.fyp + row; }
      s.yO = Math.max(1, yO);
      /* keep only the rows of sea and forest that are ever shown */
      function crop(src, y0c, hc) { var c = document.createElement('canvas'); c.width = s.pw; c.height = Math.max(1, hc); c.getContext('2d').drawImage(src, 0, -y0c); return c; }
      s.sea = crop(s.sea, 0, s.yO); s.for = crop(FO.c, s.fyp, s.ph - s.fyp);
      s.aTop = nF ? Math.max(0, Math.floor(aT * D) - 2) : 0;
      var aH = nF ? Math.min(s.ph, Math.ceil(aB * D) + 2) - s.aTop : 1;
      s.L = []; s.Lg = []; s.A = []; s.Ag = [];
      for (i = 0; i < 2; i++) {
        var lc = document.createElement('canvas'); lc.width = s.pw; lc.height = s.ph; s.L.push(lc); s.Lg.push(lc.getContext('2d', { alpha: false }));
        var ac = document.createElement('canvas'); ac.width = s.pw; ac.height = Math.max(1, aH); s.A.push(ac); s.Ag.push(ac.getContext('2d'));
      }
      s.fl = document.createElement('canvas').getContext('2d');
      s.f = s.af = 0; s.k = s.ak = 0; s.ok = 0;
    } }
