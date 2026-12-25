    { name: 'golden water', snd: ['lapping', 'drops'], draw: function (t, dt) {
      var s = this.s || (this.s = {});
      if (s.W !== W || s.H !== H || s.D !== DPR) this.build(s);
      var T = t * speed, D = DPR, i, j, k, f = s.f, hc = s.hc, sp = s.sp, cp = s.cp, W2 = W / 2, H2 = H / 2;
      if (s.t0 === undefined) { s.t0 = T; s.next = T + 2; for (i = 0; i < 3; i++) s.ev.push(this.drop(s, T - 4 - i * 6)); }
      if (T < s.t0) { s.t0 = T; s.next = T + 2; }
      if (T > s.next) { s.ev.push(this.drop(s, T)); s.next = T + 4 + Math.random() * 6; }
      for (i = s.ev.length - 1; i >= 0; i--) if (T - s.ev[i].t0 > 60) s.ev.splice(i, 1);
      cx.drawImage(s.bg, 0, 0, W, H);
      /* drifting wavelets: tiny flecks that come and go */
      var B = s.bk; for (i = 0; i < B.length; i++) B[i].length = 0;
      var wl = s.wl, nq = 4;
      for (i = 0; i < wl.length; i++) {
        var q = wl[i], ph = T * q.s + q.p, cyc = Math.floor(ph / 3.1416);
        if (cyc !== q.c) { q.c = cyc; s.place(q); }
        var a = Math.sin(ph); a = a * a;
        if (a < .08) continue;
        var X = q.X + (ph - q.c * 3.1416) / q.s * .015, Z = q.Z, dep = hc * sp + Z * cp, up = -hc * cp + Z * sp, x = W2 + f * X / dep, y = H2 - f * up / dep;
        if (y < -4 || y > H + 4) continue;
        var kk = f / dep, L = q.l * kk, lvl = Math.min(nq - 1, (a * nq) | 0), band = y < H * .42 ? 0 : y < H * .7 ? 1 : 2;
        B[(q.d * 3 + band) * nq + lvl].push(x - L, y, x + L * (.6 + .4 * q.w), y + kk * .004);
      }
      for (i = 0; i < B.length; i++) {
        var arr = B[i]; if (!arr.length) continue;
        var lvl2 = i % nq, bd = ((i / nq) | 0) % 3, dk = i >= 3 * nq;
        cx.globalAlpha = (.05 + .09 * lvl2) * (dk ? .5 : [.8, .5, .3][bd]);
        cx.strokeStyle = dk ? '#2e200d' : '#e9be7d'; cx.lineWidth = [.6, 1, 1.5][bd];
        cx.beginPath(); for (j = 0; j < arr.length; j += 4) { cx.moveTo(arr[j], arr[j + 1]); cx.lineTo(arr[j + 2], arr[j + 3]); } cx.stroke();
      }
      cx.globalAlpha = 1;
      /* concentric rings, shaded by which slope faces the eye */
      var P = s.pb; for (i = 0; i < P.length; i++) P[i] = new Path2D();
      var src = s.src, lam;
      for (j = 0; j < src.length; j++) {
        var S = src[j], age = T - S.t0;
        for (k = 0; k < S.n; k++) {
          var te = S.per ? Math.floor((T - S.t0) / S.pd) - k : k, ta = S.per ? T - S.t0 - te * S.pd : age - k * S.pd;
          var rho = S.v * ta; if (rho <= .02 || rho > S.rm) continue;
          var amp = S.A * Math.min(1, rho / .25) * Math.exp(-rho / S.dc) * (S.per ? .6 + .4 * Math.sin(te * .9) * Math.sin(te * .31 + 1) : (1 - k / S.n * .6) * Math.max(0, 1 - age / 55));
          if (amp < .02) continue;
          this.ring(s, S.X, S.Z, rho, amp, S.v * S.pd * .42 * (1 + rho * .03), S.ph + te * 1.7);
        }
      }
      for (j = 0; j < s.ev.length; j++) {
        var E = s.ev[j], ag = T - E.t0;
        for (k = 0; k < E.n; k++) {
          var r2 = E.v * (ag - k * E.pd); if (r2 <= .02 || r2 > 7) continue;
          var am = E.A * Math.min(1, r2 / .12) * Math.exp(-r2 / 1.7) * (1 - k / E.n * .5);
          if (am < .02) continue;
          this.ring(s, E.X, E.Z, r2, am, E.v * E.pd * .4 * (1 + r2 * .04), E.ph + k);
        }
      }
      for (i = 0; i < P.length; i++) {
        var lv = i % 8, lt = i < 8;
        cx.globalAlpha = (lv + 1) / 8 * (lt ? .42 : .5);
        cx.fillStyle = lt ? '#f0c27e' : '#2a1b09';
        cx.fill(P[i]);
      }
      cx.globalAlpha = 1;
      /* a few soft glints in the light path */
      var G = s.gl; cx.fillStyle = '#ffe4ae';
      for (i = 0; i < G.length; i++) {
        var g = G[i], tw = Math.sin(T * g.s + g.p); if (tw < .6) continue; tw = (tw - .6) / .4; tw *= tw;
        cx.globalAlpha = tw * g.a; cx.fillRect(g.x - g.w, g.y, g.w * 2, Math.max(.8, g.w * .25));
      }
      cx.globalAlpha = 1;
      cx.drawImage(s.fx, 0, 0, W, H);
      cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0);
      var gp = cx.createPattern(s.gr, 'repeat'), gk = Math.floor(T * 24); if (gp.setTransform) gp.setTransform(new DOMMatrix([1, 0, 0, 1, (gk * 37) % 128, (gk * 71) % 128]));
      cx.fillStyle = gp; cx.fillRect(0, 0, W * D, H * D); cx.restore();
    },
    drop: function (s, t0) {
      var x = W * (.12 + Math.random() * .76), y = H * (.3 + Math.random() * .5), w = s.inv(x, y);
      return { X: w[0], Z: w[1], t0: t0, n: 3 + ((Math.random() * 4) | 0), pd: .8 + Math.random() * .5, v: .12 + Math.random() * .05, A: .28 + Math.random() * .25, ph: Math.random() * 6 };
    },
    ring: function (s, Xc, Zc, rho, amp, w, ph) {
      var f = s.f, hc = s.hc, sp = s.sp, cp = s.cp, W2 = W / 2, H2 = H / 2, P = s.pb;
      var n = Math.max(34, Math.min(72, (rho * 12) | 0)), px = s.px, py = s.py, j, m, c;
      for (j = 0; j <= n; j++) {
        var th = j / n * 6.2832, ct = Math.cos(th), st = Math.sin(th), wob = 1 + .03 * Math.sin(3 * th + ph) + .018 * Math.sin(5 * th - ph * 1.3) + .01 * Math.sin(9 * th + ph * .7);
        for (m = 0; m < 3; m++) {
          var rr = rho * wob + (m - 1) * w, X = Xc + rr * ct, Z = Zc + rr * st, dep = hc * sp + Z * cp, up = -hc * cp + Z * sp;
          if (dep < .5) dep = .5;
          px[j * 3 + m] = W2 + f * X / dep; py[j * 3 + m] = H2 - f * up / dep;
        }
      }
      for (m = 0; m < 2; m++) {
        var cur = -1, j0 = 0;
        for (j = 0; j <= n; j++) {
          var key = -1;
          if (j < n) {
            var x0 = px[j * 3 + 1], y0 = py[j * 3 + 1];
            if (y0 > -30 && y0 < H + 30 && x0 > -60 && x0 < W + 60) {
              var sn = Math.sin((j + .5) / n * 6.2832), a = amp * (.4 + .6 * Math.abs(sn)), L = m ? a * sn - a * .25 : -a * sn + a * .25, lv = Math.round(Math.abs(L) * 12);
              if (lv >= 1) key = (L > 0 ? 0 : 8) + Math.min(8, lv) - 1;
            }
          }
          if (key !== cur) {
            if (cur >= 0) {
              var Pp = P[cur], q;
              Pp.moveTo(px[j0 * 3 + m], py[j0 * 3 + m]);
              for (q = j0 + 1; q <= j; q++) Pp.lineTo(px[q * 3 + m], py[q * 3 + m]);
              for (q = j; q >= j0; q--) Pp.lineTo(px[q * 3 + m + 1], py[q * 3 + m + 1]);
              Pp.closePath();
            }
            cur = key; j0 = j;
          }
        }
      }
    },
    build: function (s) {
      s.W = W; s.H = H; s.D = DPR;
      var D = DPR, port = W < H, i, j, x, y;
      var seed = 4421; function rn() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
      function rr(a, b) { return a + rn() * (b - a); }
      function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w * D)); c.height = Math.max(1, Math.ceil(h * D)); var g = c.getContext('2d'); g.setTransform(D, 0, 0, D, 0, 0); return { c: c, g: g }; }
      /* camera looking down onto a calm sea; horizon just above the frame */
      var f = Math.max(W, H) * 1.0, tp = (H * (port ? .64 : .62)) / f, ph = Math.atan(tp);
      s.f = f; s.hc = 10; s.sp = Math.sin(ph); s.cp = Math.cos(ph);
      s.inv = function (x, y) { var m = (H / 2 - y) / f, Z = s.hc * (s.cp + m * s.sp) / (s.sp - m * s.cp), dep = s.hc * s.sp + Z * s.cp; return [(x - W / 2) * dep / f, Z]; };
      var c0 = s.inv(W * .5, H * (port ? .58 : .6));
      s.src = [{ X: c0[0], Z: c0[1], t0: 0, per: true, n: 40, pd: 2.7, v: .1, rm: 9, dc: 3.4, A: .62, ph: 0 }];
      s.ev = []; s.t0 = undefined;
      s.pb = []; for (i = 0; i < 16; i++) s.pb.push(new Path2D());
      s.px = new Float32Array(74 * 3); s.py = new Float32Array(74 * 3);
      /* wavelet flecks */
      s.place = function (q) { var x = Math.random() * W * 1.1 - W * .05, y = H * (.12 + Math.pow(Math.random(), .8) * .9), w = s.inv(x, y); q.X = w[0]; q.Z = w[1]; q.d = Math.random() < .55 ? 1 : 0; q.w = Math.random(); q.l = .05 + Math.random() * .1; };
      s.wl = []; var nW = port ? 900 : 1300;
      for (i = 0; i < nW; i++) { var q = { s: rr(.25, .7), p: rr(0, 6.28), c: -9 }; s.place(q); q.c = Math.floor(q.p / 3.1416); s.wl.push(q); }
      s.bk = []; for (i = 0; i < 24; i++) s.bk.push([]);
      /* background: amber haze, darker toward the viewer */
      var BG = mk(W, H), g = BG.g, gr = g.createLinearGradient(0, 0, 0, H);
      gr.addColorStop(0, '#c4904e'); gr.addColorStop(.22, '#bb853f'); gr.addColorStop(.45, '#a26f30'); gr.addColorStop(.66, '#7a5323'); gr.addColorStop(.84, '#4f3817'); gr.addColorStop(1, '#2c2210');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      var rg = g.createRadialGradient(W * .52, -H * .12, 10, W * .52, -H * .12, H * .95);
      rg.addColorStop(0, 'rgba(255,214,150,.38)'); rg.addColorStop(.25, 'rgba(252,206,140,.24)'); rg.addColorStop(.5, 'rgba(250,196,124,.11)'); rg.addColorStop(.75, 'rgba(250,196,124,.03)'); rg.addColorStop(1, 'rgba(250,196,124,0)');
      g.fillStyle = rg; g.fillRect(0, 0, W, H);
      g.save(); g.translate(W * .52, 0); g.scale(1, 4);
      var cg = g.createRadialGradient(0, 0, 4, 0, 0, Math.min(W, H) * .45); cg.addColorStop(0, 'rgba(255,220,160,.15)'); cg.addColorStop(.3, 'rgba(255,220,160,.105)'); cg.addColorStop(.55, 'rgba(255,220,160,.05)'); cg.addColorStop(.8, 'rgba(255,220,160,.014)'); cg.addColorStop(1, 'rgba(255,220,160,0)');
      g.fillStyle = cg; g.fillRect(-W, 0, W * 2, H / 4); g.restore();
      /* fine static wave texture, scaled by perspective */
      var nT = W * H / (port ? 18 : 22);
      for (i = 0; i < nT; i++) {
        x = rn() * W; y = H * Math.pow(rn(), .7);
        var m = (H / 2 - y) / f, Z = s.hc * (s.cp + m * s.sp) / (s.sp - m * s.cp), dep = s.hc * s.sp + Z * s.cp, kk = f / dep, L = kk * rr(.04, .14), dk = rn() < .55, near = y / H;
        g.strokeStyle = dk ? 'rgba(40,26,10,' + (rr(.04, .12) * (.4 + near)).toFixed(3) + ')' : 'rgba(236,190,120,' + (rr(.04, .1) * (.5 + .8 * (1 - near))).toFixed(3) + ')';
        g.lineWidth = Math.max(.5, kk * rr(.006, .016));
        g.beginPath(); g.moveTo(x - L, y); g.quadraticCurveTo(x, y - kk * .006, x + L, y + rr(-.3, .3)); g.stroke();
      }
      s.bg = BG.c;
      /* glints in the soft light path */
      s.gl = []; for (i = 0; i < 46; i++) { y = H * Math.pow(rn(), 1.5) * .55; var spread = W * (.06 + y / H * .3); s.gl.push({ x: W * .52 + rr(-1, 1) * spread, y: y, w: rr(1, 3) * (.6 + y / H * 1.5), a: rr(.25, .55), s: rr(.6, 1.6), p: rr(0, 6.28) }); }
      /* finishing: vignette */
      var FX = mk(W, H); g = FX.g;
      var vg = g.createRadialGradient(W / 2, H * .45, Math.min(W, H) * .3, W / 2, H * .5, Math.max(W, H) * .78);
      vg.addColorStop(0, 'rgba(20,12,4,0)'); vg.addColorStop(1, 'rgba(20,12,4,.42)');
      g.fillStyle = vg; g.fillRect(0, 0, W, H);
      s.fx = FX.c;
      /* film grain tile */
      var gc = document.createElement('canvas'); gc.width = gc.height = 128; var gg = gc.getContext('2d'), id = gg.createImageData(128, 128);
      for (i = 0; i < id.data.length; i += 4) { var v = Math.random() < .5 ? 0 : 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = Math.random() * 16; }
      gg.putImageData(id, 0, 0); s.gr = gc;
    } }
