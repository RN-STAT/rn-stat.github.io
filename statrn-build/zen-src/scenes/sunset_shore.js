    { name: 'sunset shore', snd: ['ocean', 'gulls'], draw: function (t, dt) {
      var s = this.s || (this.s = {}), key = W + 'x' + H + 'x' + DPR, i, k, c, x, y, a, p, ph, u, f;
      if (s.key !== key) { this.build(s); s.key = key; }
      var j, T = t * speed, n = s.n, ys = s.ys, xs = s.xs, pr = s.pr, gy = s.gy, fx = s.fx, bx = s.bx;
      cx.drawImage(s.bg, 0, 0, W, H);
      /* long swells far out, rolling slowly toward the beach */
      cx.lineWidth = 1.2;
      for (k = 0; k < 4; k++) {
        ph = (T / 26 + k / 4) % 1; a = Math.sin(ph * Math.PI) * .16; f = 380 + 420 * (1 - ph);
        cx.strokeStyle = 'rgba(38,46,62,' + a.toFixed(3) + ')'; cx.beginPath();
        for (i = 0; i < n; i += 2) { x = xs[i] + (f + 22 * Math.sin(gy[i] * .006 + k * 2.3)) * pr[i]; if (i) cx.lineTo(x, ys[i]); else cx.moveTo(x, ys[i]); }
        cx.stroke();
      }
      /* breaking waves: a dark wave face, then a band of white water */
      for (k = 0; k < 5; k++) {
        ph = (T / 16 + k / 5 + .07 * Math.sin(k * 2.1)) % 1;
        var dk = 24 + 330 * Math.pow(1 - ph, 1.3), wd = 20 + 58 * (1 - ph), al = Math.pow(Math.sin(ph * Math.PI), .7);
        for (i = 0; i < n; i++) { p = pr[i]; fx[i] = xs[i] + (dk + 18 * Math.sin(gy[i] * .006 + k * 1.7 + T * .03) + 7 * Math.sin(gy[i] * .017 + k * 3.1)) * p; bx[i] = fx[i] + wd * p * (.5 + .35 * Math.sin(gy[i] * .021 + k * 2.7 + T * .05) + .15 * Math.sin(gy[i] * .09 + k * 4)); fx[i] += 3 * p * Math.sin(gy[i] * .11 + k * 1.3); }
        cx.beginPath(); for (i = 0; i < n; i++) { if (i) cx.lineTo(bx[i] + 6 * pr[i], ys[i]); else cx.moveTo(bx[i] + 6 * pr[i], ys[i]); } for (i = n - 1; i >= 0; i--) cx.lineTo(bx[i] + (16 + 20 * (1 - ph)) * pr[i], ys[i]);
        cx.closePath(); cx.fillStyle = 'rgba(30,38,54,' + (al * .1).toFixed(3) + ')'; cx.fill();
        if (k % 3 !== s.fst) continue;
        /* white water, a third of the waves each frame, into the layer that shows once complete: soft stamps of torn lace, dense along the crest, thinning and parting behind it */
        var cyc = Math.floor(T / 16 + k / 5 + .07 * Math.sin(k * 2.1)), o = (cyc * 131 + k * 577) & 2047;
        for (i = 1; i < n; i++) {
          p = pr[i]; var m = (.5 + .5 * Math.sin(gy[i] * .011 + k * 2.1 + T * .04)) * (.6 + .4 * Math.sin(gy[i] * .037 + k * 5.3 - T * .03)) + .18 * Math.sin(gy[i] * .083 + k * 2.9);
          m = Math.max(0, Math.min(1, m * 1.6 - .12)); m = m * m * (3 - 2 * m); var wb = bx[i] - fx[i];
          for (j = 0; j < 2; j++) { a = s.rd[(o + i * 7 + j * 3) & 2047]; f = s.rd[(o + i * 7 + j * 3 + 1) & 2047]; c = s.rd[(o + i * 7 + j * 3 + 2) & 2047];
            var sz = j ? (22 + 24 * f) * p : (11 + 10 * f) * p, da = j ? al * (.12 + .62 * m) * (1 - .7 * a) * (.5 + .5 * f) : al * (.1 + .9 * m) * (.6 + .4 * f) * (1 - ph * .25); if (da < .04) continue;
            x = j ? fx[i] + a * a * wb * 1.25 : fx[i] + (a - .35) * 5 * p; s.fq.globalAlpha = da; s.fq.drawImage(s.fo[c * 8 | 0], x - sz * .5, ys[i] + (f - .5) * 6 - sz * .6, sz, sz * 1.2); }
        }
      }
      if (++s.fst > 2) { s.fst = 0; a = s.fA; s.fA = s.fC; s.fC = a; s.fq = a[1]; s.fq.clearRect(0, 0, W, H); }
      if (!s.frd) { if (!s.fst) s.frd = 1; this.draw(t, 0); return; }
      cx.drawImage(s.fA[0], 0, 0, W, H);
      /* sun glints, flickering on wet sand and on the water */
      for (i = 0; i < s.gl.length; i++) { c = s.gl[i]; a = Math.sin(T * c.f + c.p) + .35 * Math.sin(T * c.f * 2.7 + c.p * 3); if (a < .55) continue; a = Math.min(1, (a - .55) * 1.6) * c.a;
        cx.fillStyle = 'rgba(255,198,150,' + a.toFixed(3) + ')'; cx.fillRect(c.x + Math.sin(T * .4 + c.p) * 2 * c.s, c.y, c.w, c.s > .8 ? 1.4 : 1); }
      /* the chair's mirror image on the wet sand (under the thin water) */
      cx.globalAlpha = .5; var rH = s.chH * 1.7, rs = Math.max(2, Math.round(2.4 * s.U * DPR)) / DPR;
      if (!s.chQ) { s.chQ = document.createElement('canvas'); s.chQ.width = Math.ceil(s.chW * DPR); s.chQ.height = Math.ceil(rH * DPR); s.chQ.getContext('2d').drawImage(s.chR, 0, 0, s.chQ.width, s.chQ.height); }
      for (y = 0; y < rH; y += rs) { a = Math.min(rs, rH - y); u = (.25 + y / rH * 1.9) * s.U; p = Math.sin(y * 12.9898) * 43.7; p -= Math.floor(p);
        cx.drawImage(s.chQ, 0, y * DPR, s.chQ.width, a * DPR, s.chx + Math.sin(y * .16 / s.U + T * .9) * u + Math.sin(T * (.6 + p) + p * 40) * u * p * p * 1.6, s.chy + y, s.chW, a); }
      cx.globalAlpha = 1;
      /* swash: thin sheets of water sliding up the sand and slipping back */
      var fr = s.fr;
      for (k = 0; k < s.sw.length; k++) {
        c = s.sw[k]; ph = ((T + c.o) / c.P) % 1;
        c.u = u = ph < .26 ? 1 - Math.pow(1 - ph / .26, 2.4) : 1 - (function (z) { return z * z * (3 - 2 * z); })((ph - .26) / .74); c.fd = ph < .26 ? Math.min(1, ph / .1) : 1 - (ph - .26) / .74; c.cy = Math.floor((T + c.o) / c.P);
        for (i = 0; i < n; i++) fr[k][i] = xs[i] - c.r * (.62 + .3 * Math.sin(gy[i] * .008 + c.q) + .1 * Math.sin(gy[i] * .029 + c.q * 2) + .05 * Math.sin(gy[i] * .09 + c.q)) * u * pr[i];
        /* the sheet itself, feathered at both sides */
        cx.fillStyle = 'rgba(88,100,124,' + (.036 * (.4 + .6 * u)).toFixed(4) + ')';
        for (j = 0; j < 5; j++) { cx.beginPath(); for (i = 0; i < n; i++) cx.lineTo(fr[k][i] + j * 3.2 * pr[i], ys[i]); for (i = n - 1; i >= 0; i--) cx.lineTo(xs[i] + (52 - j * 12) * pr[i], ys[i]); cx.closePath(); cx.fill(); }
      }
      /* lace along each front; where one sheet has run over another, the foam underneath melts away */
      for (k = 0; k < s.sw.length; k++) {
        c = s.sw[k]; o = (c.cy * 197 + k * 733) & 2047; if (c.fd * c.u < .02) continue;
        for (i = 1; i < n; i++) {
          p = pr[i]; var cov = 1; for (j = 0; j < s.sw.length; j++) if (j !== k) { a = (fr[k][i] - fr[j][i]) / (18 * p) + .5; a = a < 0 ? 0 : a > 1 ? 1 : a; cov *= 1 - .94 * a * Math.min(1, s.sw[j].u * 4); }
          if (cov < .05) continue; m = .55 + .3 * Math.sin(gy[i] * .019 + c.q * 3) + .25 * Math.sin(gy[i] * .061 + c.q * 5 + c.cy); m = m < .12 ? .12 : m > 1 ? 1 : m;
          for (j = 0; j < 2; j++) { a = s.rd[(o + i * 5 + j * 3) & 2047]; f = s.rd[(o + i * 5 + j * 3 + 1) & 2047]; y = s.rd[(o + i * 5 + j * 3 + 2) & 2047];
            sz = j ? (15 + 18 * f) * p : (9 + 7 * f) * p; da = cov * c.fd * (.25 + .75 * c.u) * (j ? .52 * m * (1 - .6 * a) : .3 + .6 * m); if (da < .04) continue;
            x = j ? fr[k][i] + (2 + a * (8 + 20 * c.u)) * p : fr[k][i] + a * 3 * p; cx.globalAlpha = da; cx.drawImage(s.fo[y * 8 | 0], x - sz * .4, ys[i] + (f - .5) * 6 - sz * .6, sz, sz * 1.2); }
        }
      }
      cx.globalAlpha = 1;
      /* the empty folding chair at the water's edge */
      cx.drawImage(s.ch, s.chx, s.chy - s.chH, s.chW, s.chH);
      /* two gulls drifting along the beach */
      cx.strokeStyle = 'rgba(48,40,50,.8)'; cx.lineCap = 'round'; cx.lineWidth = 1.3 * s.U + .3;
      for (i = 0; i < s.gu.length; i++) { c = s.gu[i]; var span = W + 300; x = W + 150 - ((T * c.v + c.o * span) % span); y = c.y + Math.sin(T * .23 + c.p) * 14 * s.U;
        var flap = Math.sin(T * .19 + c.p) > -.2 ? Math.sin(T * c.f + c.p) : .25, ws = c.s, wy = flap * ws * .5;
        cx.beginPath(); cx.moveTo(x - ws, y - wy); cx.quadraticCurveTo(x - ws * .45, y - wy * .2 - ws * .22, x, y); cx.quadraticCurveTo(x + ws * .45, y - wy * .2 - ws * .22, x + ws, y - wy); cx.stroke(); }
      cx.lineCap = 'butt';
      /* fine film grain */
      var ox = Math.floor(Math.random() * 128), oy = Math.floor(Math.random() * 128);
      cx.save(); cx.translate(-ox, -oy); cx.fillStyle = s.grain; cx.fillRect(ox, oy, W, H); cx.restore();
    }, build: function (s) {
      var port = W < H, U = (W + H) / 2080, i, j, k, x, y, v, d, p;
      s.U = U;
      var G = new Float32Array(65536); for (i = 0; i < 65536; i++) G[i] = Math.random();
      var vn = function (x, y) { var xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi; xi &= 255; yi &= 255; var x1 = (xi + 1) & 255, y1 = (yi + 1) & 255;
        fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); var a = G[xi + yi * 256], b = G[x1 + yi * 256], c = G[xi + y1 * 256], e = G[x1 + y1 * 256];
        return a + (b - a) * fx + (c - a) * fy + (a - b - c + e) * fx * fy; };
      var fb = function (x, y, o) { var v = 0, a = .5, tt = 0; for (var q = 0; q < o; q++) { v += vn(x, y) * a; tt += a; x = x * 2.03 + 17.1; y = y * 2.07 + 5.3; a *= .5; } return v / tt; };
      var A = port ? .30 : .42, B = port ? .38 : .22, q1 = R(0, 6.28), q2 = R(0, 6.28);
      var xsf = function (y) { var v = y / H; return W * (A + B * v + (port ? .06 : .04) * Math.sin(v * 4.3 + q1) + .02 * Math.sin(v * 10.7 + q2) + .006 * Math.sin(v * 27 + q1 * 2)); };
      var psf = function (y) { return U * (.42 + .82 * y / H); };
      var st = 6 * Math.max(1, U); s.n = Math.ceil(H / st) + 3; s.ys = []; s.xs = []; s.pr = []; s.gy = []; s.fx = []; s.bx = []; s.mx = [];
      var acc = 0; for (i = 0; i < s.n; i++) { y = i * st - st; s.ys.push(y); s.xs.push(xsf(y)); s.pr.push(psf(y)); acc += st / psf(y); s.gy.push(acc); s.fx.push(0); s.bx.push(0); s.mx.push(0); }
      var mk = function (w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return [c, c.getContext('2d')]; };
      /* ---- baked beach, wet sand and sea (half resolution, per pixel) ---- */
      var qz = .5, bw = Math.ceil(W * qz), bh = Math.ceil(H * qz), Bc = mk(bw, bh), bg = Bc[1], id = bg.createImageData(bw, bh), D = id.data;
      var refl = [[0, 176, 138, 146], [.28, 214, 148, 120], [.6, 196, 120, 102], [1, 104, 82, 96]], rc = [0, 0, 0];
      var px, py, o, r, g, b, gyr = 0;
      for (py = 0; py < bh; py++) {
        y = (py + .5) / qz; v = y / H; var xsr = xsf(y), pp = psf(y);
        for (k = 1; k < 3 && v > refl[k][0]; k++); var ra = refl[k - 1], rb = refl[k], ff = Math.max(0, Math.min(1, (v - ra[0]) / (rb[0] - ra[0])));
        rc[0] = ra[1] + (rb[1] - ra[1]) * ff; rc[1] = ra[2] + (rb[2] - ra[2]) * ff; rc[2] = ra[3] + (rb[3] - ra[3]) * ff;
        gyr += 1 / qz / pp;
        var xg = W * (port ? .50 + .12 * v : .53 + .09 * v) + W * .02 * Math.sin(v * 5 + q2), wg = W * (port ? .2 : .12) * (.5 + .7 * v);
        var wl = -(300 + 140 * fb(gyr * .004, 3.3, 2));
        var hz = Math.pow(Math.max(0, 1 - v / .2), 1.6);
        for (px = 0; px < bw; px++) {
          x = (px + .5) / qz; d = (x - xsr) / pp; var dx = (x - xg) / wg, ig = Math.exp(-dx * dx);
          var rs = .65 * fb(x * .011 / pp, gyr * .085, 3) + .35 * fb(x * .03 / pp, gyr * .2, 2);
          if (d < 0) {
            var w = Math.max(0, Math.min(1, (d - wl) / -wl)); w = w * w * (3 - 2 * w);
            var gn = .9 + .2 * fb(x * .06 / pp, gyr * .06, 3) + .08 * (fb(x * .4 / pp, gyr * .4, 1) - .5), dl = 1 - .48 * Math.exp(-x / (xsr * .4));
            var dr0 = (60 * gn + rc[0] * .22) * dl, dg0 = (52 * gn + rc[1] * .17) * dl, db0 = (60 * gn + rc[2] * .2) * dl;
            var lm = (.62 + .5 * rs) * (.66 + .34 * w), sk = ig * (.45 + 1.1 * Math.max(0, rs - .4)) * (.4 + .6 * w);
            var wr = rc[0] * lm + 100 * sk, wgc = rc[1] * lm + 56 * sk, wb = rc[2] * lm + 26 * sk;
            var mw = w * .97, band = Math.exp(-Math.pow((w - .07) / .1, 2)) * (.04 + .06 * rs);
            r = (dr0 + (wr - dr0) * mw) * (1 - band); g = (dg0 + (wgc - dg0) * mw) * (1 - band); b = (db0 + (wb - db0) * mw) * (1 - band);
          } else {
            var dm = Math.min(1, d / 170); dm = Math.pow(dm, .7);
            var sl = .72 + .45 * rs, sr = rc[0] * sl + ig * rs * 80, sg = rc[1] * sl + ig * rs * 46, sb = rc[2] * sl + ig * rs * 24;
            var sw = .82 + .38 * fb(d * .028, gyr * .013, 3) + .1 * (fb(x * .03 / pp, gyr * .09, 2) - .5);
            var er = 42 * sw, eg = 60 * sw, eb = 78 * sw;
            r = sr + (er - sr) * dm; g = sg + (eg - sg) * dm; b = sb + (eb - sb) * dm;
            var fz = Math.min(1, Math.max(0, (d - 10) / 50)) * (1 - .7 * Math.min(1, Math.max(0, (d - 260) / 200)));
            var fo = .6 * fb(d * .06 + gyr * .004, gyr * .03, 4) + .4 * fb(d * .14, gyr * .08, 3), lace = Math.max(0, Math.min(1, (fo - .53) * 7)) * fz * .42;
            r += (190 - r) * lace; g += (186 - g) * lace; b += (196 - b) * lace;
            var gl = ig * Math.max(0, Math.min(1, (rs - .56) * 6)) * (1 - dm * .4); r += 120 * gl; g += 68 * gl; b += 34 * gl;
            var fr = Math.pow(1 - v, 2.6) * .45; r += (168 - r) * fr; g += (130 - g) * fr; b += (140 - b) * fr;
          }
          r += (178 - r) * hz * .8; g += (140 - g) * hz * .8; b += (146 - b) * hz * .8;
          var vx = x / W - .5, vy = y / H - .45, vg = 1 - .32 * (vx * vx * 1.3 + vy * vy * 1.5);
          o = (py * bw + px) * 4; D[o] = r * vg; D[o + 1] = g * vg; D[o + 2] = b * vg; D[o + 3] = 255;
        }
      }
      bg.putImageData(id, 0, 0); s.bg = Bc[0];
      /* ---- foam: eight round-edged scraps of torn lace ---- */
      s.fo = []; for (k = 0; k < 8; k++) { var F = mk(64, 64), fg = F[1], fd = fg.createImageData(64, 64), ox1 = Math.random() * 200, oy1 = Math.random() * 200;
        for (y = 0; y < 64; y++) for (x = 0; x < 64; x++) { var wx = x + 9 * (vn(x * .07 + ox1, y * .07 + 40) - .5), wy = y + 9 * (vn(x * .07 + 90, y * .07 + oy1) - .5);
          var web = 1 - Math.abs(2 * vn(wx * .1 + ox1, wy * .1 + oy1) - 1), pt = fb(x * .06 + oy1, y * .06 + ox1, 3), rr2 = Math.hypot(x - 31.5, y - 31.5) / 31.5 + (pt - .5) * .7, fall = 1 - rr2; fall = fall < 0 ? 0 : fall > 1 ? 1 : fall; fall = fall * fall * (3 - 2 * fall);
          var edge = 1 - Math.hypot(x - 31.5, y - 31.5) / 31.5; edge = edge < 0 ? 0 : Math.min(1, edge * 4); web = Math.pow(web, 2) * .5 + .2 + Math.max(0, (pt - .46) * 2.4); v = fall * edge * Math.min(1, web);
          d = (y * 64 + x) * 4; fd.data[d] = 232; fd.data[d + 1] = 224; fd.data[d + 2] = 226; fd.data[d + 3] = v * 255; }
        fg.putImageData(fd, 0, 0); s.fo.push(F[0]); }
      s.rd = new Float32Array(2048); for (i = 0; i < 2048; i++) s.rd[i] = Math.random() * .9999;
      s.fst = 0; s.frd = 0; s.fA = mk(W * DPR, H * DPR); s.fA[1].scale(DPR, DPR); s.fC = mk(W * DPR, H * DPR); s.fC[1].scale(DPR, DPR); s.fq = s.fC[1];
      s.fr = [new Float32Array(s.n), new Float32Array(s.n), new Float32Array(s.n)];
      /* ---- grain ---- */
      var Gc = mk(128, 128), gg = Gc[1], gd = gg.createImageData(128, 128);
      for (i = 0; i < 16384; i++) { var gv = Math.random() < .5 ? 0 : 255; gd.data[i * 4] = gv; gd.data[i * 4 + 1] = gv; gd.data[i * 4 + 2] = gv; gd.data[i * 4 + 3] = Math.random() * 14; }
      gg.putImageData(gd, 0, 0); s.grain = gg.createPattern(Gc[0], 'repeat');
      /* ---- glints along the sun path ---- */
      s.gl = [];
      for (i = 0; i < (port ? 200 : 300); i++) { y = H * (.06 + Math.random() * .72); v = y / H; var xg2 = W * (port ? .50 + .12 * v : .53 + .09 * v) + W * .02 * Math.sin(v * 5 + q2), wg2 = W * (port ? .2 : .12) * (.5 + .7 * v);
        x = xg2 + (Math.random() + Math.random() + Math.random() - 1.5) * wg2 * .9; p = psf(y); if ((x - xsf(y)) / p < -70) continue;
        s.gl.push({ x: x, y: y, w: (1.5 + Math.random() * 5) * p * 1.4, s: p, f: .6 + Math.random() * 1.6, p: Math.random() * 6.28, a: .25 + Math.random() * .55 }); }
      /* ---- swash parameters ---- */
      s.sw = [{ P: 11, o: 0, r: 82, q: 1 }, { P: 13.5, o: 4.6, r: 64, q: 2.6 }, { P: 9.2, o: 7.1, r: 48, q: 4.4 }];
      /* ---- the chair and its reflection ---- */
      var cyc = H * (port ? .62 : .63), pc = psf(cyc), hc = 72 * pc * (port ? 1.3 : 1);
      s.chQ = null; s.chW = hc * 1.05; s.chH = hc; s.chx = xsf(cyc) - 30 * pc - s.chW * .6; s.chy = cyc;
      var sc = DPR * 2, C = mk(s.chW * sc, s.chH * sc), cg = C[1];
      var chair = function (g, h) {
        var L = function (a, b2, c2, d2) { g.moveTo(a * h, b2 * h); g.lineTo(c2 * h, d2 * h); };
        g.lineCap = 'round'; g.lineJoin = 'round';
        g.save(); g.translate(.08 * h, -.035 * h); g.strokeStyle = 'rgba(44,38,46,.9)'; g.lineWidth = .028 * h; g.beginPath();
        L(.16, .99, .66, .57); L(.78, .99, .26, .57); L(.13, .99, .05, .06); L(.77, .99, .67, .41); L(.05, .39, .71, .41); g.stroke(); g.restore();
        var gr = g.createLinearGradient(0, 0, 0, .65 * h); gr.addColorStop(0, '#5E6A80'); gr.addColorStop(1, '#3A4254'); g.fillStyle = gr;
        g.beginPath(); g.moveTo(.05 * h, .07 * h); g.lineTo(.13 * h, .03 * h); g.quadraticCurveTo(.18 * h, .3 * h, .22 * h, .54 * h); g.lineTo(.15 * h, .58 * h); g.quadraticCurveTo(.1 * h, .32 * h, .05 * h, .07 * h); g.fill();
        g.fillStyle = '#434B5E'; g.beginPath(); g.moveTo(.15 * h, .58 * h); g.lineTo(.22 * h, .54 * h); g.lineTo(.74 * h, .53 * h); g.quadraticCurveTo(.5 * h, .62 * h, .68 * h, .6 * h); g.quadraticCurveTo(.42 * h, .66 * h, .15 * h, .58 * h); g.fill();
        g.strokeStyle = '#2A252D'; g.lineWidth = .032 * h; g.beginPath();
        L(.16, .99, .66, .57); L(.78, .99, .26, .57); L(.13, .99, .04, .05); L(.77, .99, .66, .41); L(.04, .39, .71, .41); g.stroke();
        g.strokeStyle = 'rgba(232,160,120,.75)'; g.lineWidth = .014 * h; g.beginPath(); L(.04, .375, .7, .395); g.moveTo(.05 * h, .06 * h); g.quadraticCurveTo(.09 * h, .03 * h, .13 * h, .02 * h); g.stroke();
        g.strokeStyle = 'rgba(232,160,120,.35)'; g.beginPath(); L(.22, .535, .73, .52); g.stroke();
      };
      cg.scale(sc, sc); chair(cg, s.chH); s.ch = C[0];
      var Rc = mk(s.chW * sc, s.chH * sc), rg = Rc[1];
      rg.scale(sc, sc); rg.translate(0, s.chH); rg.scale(1, -1);
      for (j = 0; j < 4; j++) { rg.save(); rg.globalAlpha = .4; rg.translate((j - 1.5) * .8, 0); chair(rg, s.chH); rg.restore(); }
      rg.setTransform(1, 0, 0, 1, 0, 0); rg.globalCompositeOperation = 'destination-out';
      for (y = 0; y < Rc[0].height; y += 2 + Math.random() * 3) { rg.fillStyle = 'rgba(0,0,0,' + (.2 + Math.random() * .6).toFixed(2) + ')'; rg.fillRect(Math.random() * 8 - 4, y, Rc[0].width + 8, 1 + Math.random() * 2); }
      var fd = rg.createLinearGradient(0, 0, 0, Rc[0].height); fd.addColorStop(0, 'rgba(0,0,0,0)'); fd.addColorStop(1, 'rgba(0,0,0,.95)'); rg.fillStyle = fd; rg.fillRect(0, 0, Rc[0].width, Rc[0].height);
      s.chR = Rc[0];
      /* ---- gulls ---- */
      s.gu = [{ v: 22 * U + 8, o: .1, y: H * (port ? .16 : .14), s: 7 * U + 2, f: 4.2, p: 1 }, { v: 19 * U + 7, o: .16, y: H * (port ? .2 : .19), s: 6 * U + 2, f: 4.6, p: 2.7 }];
    } }
