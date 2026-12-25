    { name: 'northern lights', snd: ['wind', 'lapping'], draw: function (t, dt) {
      var s = this.s || (this.s = {}), port = W < H, tt = t * speed, i, j, k, x, y, a, g, gr, A;
      if (s.W !== W || s.H !== H || s.D !== DPR) {
        s.W = W; s.H = H; s.D = DPR; s.fc = 0;
        var seed = 77123, rn = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
        var mk = function (w, h, sc) { var c2 = document.createElement('canvas'); sc = sc || DPR; c2.width = Math.max(1, Math.ceil(w * sc)); c2.height = Math.max(1, Math.ceil(h * sc)); var g2 = c2.getContext('2d'); g2.setTransform(sc, 0, 0, sc, 0, 0); return [c2, g2]; };
        var u = s.u = port ? Math.min(W / 390, H / 844) * 1.05 : Math.min(W / 1280, H / 800);
        var hz = s.hz = Math.round(H * (port ? .585 : .61)), wl = s.wl = Math.round(hz + H * (port ? .03 : .045));
        /* smooth value noise */
        var perm = []; for (i = 0; i < 4096; i++) perm.push(rn());
        var vn = function (px, py) { var ix = Math.floor(px), iy = Math.floor(py), fx = px - ix, fy = py - iy; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
          var h0 = perm[(ix * 57 + iy * 131) & 4095], h1 = perm[(ix * 57 + 57 + iy * 131) & 4095], h2 = perm[(ix * 57 + iy * 131 + 131) & 4095], h3 = perm[(ix * 57 + 57 + iy * 131 + 131) & 4095];
          return (h0 + (h1 - h0) * fx) * (1 - fy) + (h2 + (h3 - h2) * fx) * fy; };
        var fb = function (px, py, o) { var v = 0, am = .5, q = 0; for (var z = 0; z < o; z++) { v += am * vn(px, py); q += am; px = px * 2.03 + 11.3; py = py * 2.03 + 5.7; am *= .5; } return v / q; };
        /* grain */
        A = mk(160, 160, 1); s.nz = A[0]; var id = A[1].createImageData(160, 160);
        for (i = 0; i < id.data.length; i += 4) { var nv = rn() < .5 ? 0 : 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = nv; id.data[i + 3] = rn() * 15; } A[1].putImageData(id, 0, 0);
        /* ---- sky ---- */
        A = mk(W, hz + 2); g = A[1]; s.sky = A[0];
        gr = g.createLinearGradient(0, 0, 0, hz); gr.addColorStop(0, '#152340'); gr.addColorStop(.35, '#1f3653'); gr.addColorStop(.7, '#345568'); gr.addColorStop(.92, '#5b7c82'); gr.addColorStop(1, '#6d8a89'); g.fillStyle = gr; g.fillRect(0, 0, W, hz + 2);
        for (i = 0; i < 60; i++) { x = rn() * W; y = rn() * hz; var rr = (90 + rn() * 240) * u, lt = rn() < .5; g.save(); g.translate(x, y); g.scale(1, .35);
          gr = g.createRadialGradient(0, 0, 0, 0, 0, rr); gr.addColorStop(0, lt ? 'rgba(120,160,160,.05)' : 'rgba(12,22,44,.07)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(-rr, -rr, rr * 2, rr * 2); g.restore(); }
        var ns = Math.round(W * hz / 900);
        for (i = 0; i < ns; i++) { y = Math.pow(rn(), 1.3) * hz * .93; a = (.14 + Math.pow(rn(), 3) * .7) * (1 - y / hz * .75); var sr = (.35 + Math.pow(rn(), 4) * .75) * Math.max(.8, u), wm = rn();
          g.fillStyle = 'rgba(' + (wm < .3 ? '250,232,208,' : wm < .7 ? '236,240,240,' : '206,222,244,') + a.toFixed(3) + ')'; g.beginPath(); g.arc(rn() * W, y, sr, 0, 6.283); g.fill(); }
        s.tw = []; for (i = 0; i < 46; i++) s.tw.push({ x: rn() * W, y: Math.pow(rn(), 1.2) * hz * .7, p: rn() * 6.28, f: .3 + rn() * .7, r: (.6 + rn() * .5) * Math.max(.85, u) });
        /* ---- far mountains: snow and rock shaded from a small height field ---- */
        A = mk(W, hz + 2); var far = A[0], fg = A[1];
        var ridge = function (px, base, amp, f, sh) { var v = px / u; var n1 = 1 - Math.abs(2 * fb(v * f + sh, sh * 3.1, 4) - 1), n2 = fb(v * f * .45 + sh * 2, 7.7, 2); return base - amp * u * (.18 + .95 * Math.pow(n1, 1.5) * (.35 + .95 * n2) + .035 * fb(v * .16, sh, 2)); };
        var range = function (base, amp, f, sh, lit, shd, rock, haze, hz1, snow) {
          var top = base - amp * u * 1.35, ih = Math.max(4, base - top), sc = Math.min(DPR, 1.4), B = mk(W, ih, sc), bw = B[0].width, bh = B[0].height, im = B[1].createImageData(bw, bh), D = im.data;
          for (var px = 0; px < bw; px++) { var X = px / sc, ry = ridge(X, base, amp, f, sh) - top;
            for (var py = Math.max(0, Math.floor(ry * sc)); py < bh; py++) {
              var d = (py / sc - ry) / u, V = X / u, wx = V * .04 + (fb(V * .05, d * .05 + sh, 2) - .5) * .55 + d * .006 * Math.sin(V * .031 + sh), wy = d * .021 + sh;
              var e = .07, r0 = fb(wx, wy, 5), r1 = fb(wx + e, wy, 5), sl = (r1 - r0) / e;
              var L = .5 + sl * .78 + (vn(V * .5, d * .28) - .5) * .3; L = L < 0 ? 0 : L > 1 ? 1 : L; L = L * L * (3 - 2 * L);
              var hf = Math.min(1, (py / sc - ry) / (base - top - ry + .01)), rk = fb(V * .11 + d * .05, d * .1 + sh * 5, 3) + hf * .34 - snow - L * .12 + (vn(V * .33, d * .16) - .5) * .22; rk = rk < 0 ? 0 : rk > .09 ? 1 : rk / .09;
              var m = haze + (hz1 - haze) * hf * hf, o = (py * bw + px) * 4, jt = (rn() - .5) * 9, al = Math.min(1, py + 1 - ry * sc);
              for (var c = 0; c < 3; c++) { var v = shd[c] + (lit[c] - shd[c]) * L; v += (rock[c] * (.75 + L * .5) - v) * rk * .82; D[o + c] = v + ([104, 134, 138][c] - v) * m + jt; }
              D[o + 3] = 255 * al; } }
          B[1].putImageData(im, 0, 0); fg.drawImage(B[0], 0, top, bw / sc, bh / sc); };
        range(hz + 1, H / u * (port ? .125 : .2), .0052, 3.4, [178, 198, 196], [82, 108, 126], [62, 84, 100], .3, .82, .6);
        gr = fg.createLinearGradient(0, hz - H * .1, 0, hz); gr.addColorStop(0, 'rgba(110,140,142,0)'); gr.addColorStop(1, 'rgba(118,148,148,.4)'); fg.globalCompositeOperation = 'source-atop'; fg.fillStyle = gr; fg.fillRect(0, hz - H * .1, W, H * .1 + 2); fg.globalCompositeOperation = 'source-over';
        /* wooded hills in front, built from small spruce marks */
        var woods = function (amp, f, sh, cols, n, hgt, lf, rt) { var top2 = function (px) { var e = px / W, q = lf + rt * e; return hz + 1 - amp * u * q * (.25 + fb(px / u * f + sh, sh, 3)); };
          fg.fillStyle = cols[1]; fg.beginPath(); fg.moveTo(-4, hz + 2); for (x = -4; x <= W + 4; x += 3) fg.lineTo(x, top2(x) + 2 * u); fg.lineTo(W + 4, hz + 2); fg.closePath(); fg.fill();
          for (var z = 0; z < n; z++) { x = rn() * W; var ty = top2(x), dp = Math.pow(rn(), 1.3), by = ty + dp * (hz + 1 - ty), th = hgt * u * (.5 + rn() * .8), tw = th * (.2 + rn() * .1), c = cols[Math.floor(rn() * cols.length)];
            fg.globalAlpha = .55 + rn() * .4; fg.fillStyle = c; fg.beginPath(); fg.moveTo(x, by - th); fg.lineTo(x + tw, by + 1); fg.lineTo(x - tw, by + 1); fg.closePath(); fg.fill();
            if (rn() < .22) { fg.globalAlpha = .16 + rn() * .16; fg.strokeStyle = '#a9c2bb'; fg.lineWidth = .6 * u; fg.beginPath(); fg.moveTo(x, by - th); fg.lineTo(x - tw * .7, by - th * .3); fg.stroke(); } } fg.globalAlpha = 1; };
        var ar = W / (1280 * u);
        woods(46, .009, 1.3, ['#2f4a55', '#36535c', '#29424e'], Math.round(2600 * ar), 8, 1.2, -.75);
        gr = fg.createLinearGradient(0, hz - 34 * u, 0, hz); gr.addColorStop(0, 'rgba(120,150,150,0)'); gr.addColorStop(1, 'rgba(126,156,154,.34)'); fg.globalCompositeOperation = 'source-atop'; fg.fillStyle = gr; fg.fillRect(0, hz - 34 * u, W, 36 * u); fg.globalCompositeOperation = 'source-over';
        woods(30, .013, 8.1, ['#1f3540', '#263e48', '#1a2e3a'], Math.round(2000 * ar), 9, .15, 1.05);
        s.far = far;
        /* ---- near point of land with spruces and a cabin; its own canvas so it mirrors about its own waterline ---- */
        A = mk(W, wl + 30 * u); var sp = A[1]; s.spit = A[0]; s.sph = wl + 30 * u;
        var x0 = W * (port ? .3 : .5), edge = function (px) { var v = (px - x0) / (W - x0); if (v <= 0) return wl + 3; return wl - Math.pow(v, .62) * H * (port ? .03 : .042) - Math.sin(px / u * .02) * 1.6 * u * v - (fb(px / u * .05, 2.2, 3) - .5) * 5 * u * Math.min(1, v * 6); };
        var shp = new Path2D(); shp.moveTo(x0, wl + 1); for (x = x0; x <= W + 6; x += 2) shp.lineTo(x, edge(x)); shp.lineTo(W + 6, wl + 1); shp.closePath();
        var spruce = function (g2, px, by, h, dk) { var w = h * (.17 + rn() * .05), n = Math.round(60 + h / u * 3.4), z;
          g2.strokeStyle = '#141d22'; g2.lineWidth = Math.max(.8, h * .022); g2.beginPath(); g2.moveTo(px, by); g2.lineTo(px, by - h * .94); g2.stroke(); g2.lineCap = 'round';
          for (z = 0; z < n; z++) { var f = Math.pow(z / n, .8), yy = by - h * (.985 - f * .9), sd = rn() < .5 ? -1 : 1, ww = w * (.1 + f * .95) * (.75 + .25 * Math.sin(f * h / u * .55 + px)) * (.55 + rn() * .5), dr = ww * (.3 + rn() * .22), lit = sd < 0 && rn() < .35;
            g2.strokeStyle = lit ? ['#3f5a55', '#4b6660', '#35504e'][z % 3] : ['#15252b', '#1b2e33', '#111e25', '#22383a'][z % 4]; g2.globalAlpha = .9; g2.lineWidth = Math.max(.7, h * (.012 + f * .014) * (.7 + rn() * .6));
            g2.beginPath(); g2.moveTo(px + sd * ww * .06, yy); g2.quadraticCurveTo(px + sd * ww * .55, yy + dr * .3, px + sd * ww, yy + dr); g2.stroke();
            if (rn() < .24 * dk) { g2.strokeStyle = 'rgba(196,212,208,' + (.3 + rn() * .4).toFixed(2) + ')'; g2.lineWidth = Math.max(.5, h * .009); g2.beginPath(); g2.moveTo(px + sd * ww * .35, yy + dr * .12); g2.quadraticCurveTo(px + sd * ww * .6, yy + dr * .3, px + sd * ww * .92, yy + dr * .82); g2.stroke(); } } g2.globalAlpha = 1; };
        var cbx = W * (port ? .66 : .745), cu = 20 * u, cby = edge(cbx) + 5 * u;
        /* trees behind the cabin */
        var T = []; for (i = 0; i < (port ? 11 : 24); i++) { x = port ? W * (.5 + rn() * .54) : W * (.62 + rn() * .4); var dxC = Math.abs(x - cbx) / cu, hh = (46 + rn() * 74) * u * (.55 + .6 * (x - x0) / (W - x0)); if (dxC < 1.6) hh = Math.min(hh, 66 * u) + 12 * u; T.push([x, hh]); }
        T.sort(function (p, q) { return p[1] - q[1]; }); T.forEach(function (o) { spruce(sp, o[0], edge(o[0]) + 4 * u, o[1], 1); });
        /* snowy ground */
        gr = sp.createLinearGradient(0, wl - H * .045, 0, wl); gr.addColorStop(0, '#9db3b7'); gr.addColorStop(.6, '#7b949d'); gr.addColorStop(1, '#4f6975'); sp.fillStyle = gr; sp.fill(shp);
        sp.save(); sp.clip(shp);
        for (i = 0; i < 2600 * ar; i++) { x = x0 + rn() * (W - x0); y = edge(x); y += rn() * (wl - y + 2); var li = fb(x / u * .03, y / u * .12, 3) > .5; sp.fillStyle = li ? 'rgba(204,218,216,' + (.1 + rn() * .22).toFixed(2) + ')' : 'rgba(58,82,98,' + (.08 + rn() * .2).toFixed(2) + ')'; sp.beginPath(); sp.ellipse(x, y, (2 + rn() * 9) * u, (.4 + rn() * .8) * u, -.04, 0, 6.283); sp.fill(); }
        /* tree and cabin shadows, window light lying on the snow */
        gr = sp.createRadialGradient(cbx - cu * .2, cby + 3 * u, 0, cbx - cu * .2, cby + 3 * u, cu * 2.4); gr.addColorStop(0, 'rgba(232,176,112,.38)'); gr.addColorStop(1, 'rgba(232,176,112,0)'); sp.fillStyle = gr; sp.save(); sp.translate(0, cby + 3 * u); sp.scale(1, .4); sp.translate(0, -cby - 3 * u); sp.fillRect(cbx - cu * 3, cby - cu * 3, cu * 6, cu * 6); sp.restore();
        sp.restore();
        /* waterline stones */
        for (i = 0; i < 150 * ar; i++) { x = x0 + 4 * u + Math.pow(rn(), .9) * (W - x0); var sw = (1.4 + Math.pow(rn(), 2.5) * 7) * u, sh2 = sw * (.45 + rn() * .3), sy = wl - rn() * 2.4 * u; sp.fillStyle = ['#2c3c45', '#364852', '#24333c', '#425560'][i % 4]; sp.beginPath(); sp.ellipse(x, sy, sw, sh2, 0, 3.1416, 0); sp.fill();
          sp.strokeStyle = 'rgba(190,206,204,' + (.25 + rn() * .4).toFixed(2) + ')'; sp.lineWidth = Math.max(.6, sh2 * .28); sp.beginPath(); sp.ellipse(x - sw * .08, sy, sw * .8, sh2 * .88, 0, 3.6, 5.7); sp.stroke(); }
        /* cabin: weathered red boards, white trim, snow on the roof */
        var bw2 = cu * 2.5, bh2 = cu * 1.12, bx = cbx - bw2 / 2, byy = cby - bh2, gw = cu * 1.05, pk = cu * .8, el = 3;
        sp.fillStyle = '#23323a'; sp.fillRect(bx - 2 * u, cby - 2 * u, bw2 + 4 * u, 3.4 * u);
        gr = sp.createLinearGradient(bx, 0, bx + bw2, 0); gr.addColorStop(0, '#8a3a31'); gr.addColorStop(gw / bw2, '#7c342e'); gr.addColorStop(gw / bw2 + .001, '#672b29'); gr.addColorStop(1, '#562526'); sp.fillStyle = gr;
        sp.beginPath(); sp.moveTo(bx, cby); sp.lineTo(bx, byy); sp.lineTo(bx + gw / 2, byy - pk); sp.lineTo(bx + gw, byy); sp.lineTo(bx + bw2, byy); sp.lineTo(bx + bw2, cby); sp.closePath(); sp.fill();
        for (x = bx + 1.2 * u; x < bx + bw2; x += 1.9 * u) { sp.strokeStyle = 'rgba(38,14,16,' + (.18 + rn() * .3).toFixed(2) + ')'; sp.lineWidth = .55 * u; var tp = x < bx + gw ? byy - pk * (1 - Math.abs(x - bx - gw / 2) / (gw / 2)) : byy; sp.beginPath(); sp.moveTo(x, tp); sp.lineTo(x, cby); sp.stroke(); }
        sp.fillStyle = '#5a6a70'; sp.fillRect(bx + bw2 * .7, byy - pk * 1.35, 4.6 * u, pk); sp.fillStyle = '#c6d3d1'; sp.fillRect(bx + bw2 * .7 - .8 * u, byy - pk * 1.35 - 1.6 * u, 6.2 * u, 2 * u);
        gr = sp.createLinearGradient(0, byy - pk, 0, byy); gr.addColorStop(0, '#c3d0cf'); gr.addColorStop(1, '#96abb0'); sp.fillStyle = gr;
        sp.beginPath(); sp.moveTo(bx + gw / 2, byy - pk - el * u); sp.lineTo(bx + bw2 - gw * .42, byy - pk - el * u); sp.lineTo(bx + bw2 + 2.6 * u, byy + 1.2 * u); sp.lineTo(bx + gw + 2 * u, byy + 1.2 * u); sp.closePath(); sp.fill();
        sp.strokeStyle = '#d3dedb'; sp.lineWidth = 2.5 * u; sp.lineJoin = 'round'; sp.beginPath(); sp.moveTo(bx - 2.4 * u, byy + 1.6 * u); sp.lineTo(bx + gw / 2, byy - pk - 1.6 * u); sp.lineTo(bx + gw + 2 * u, byy + 1.2 * u); sp.stroke();
        s.win = [[bx + gw * .3, byy + bh2 * .16, gw * .4, bh2 * .42], [bx + bw2 * .55, byy + bh2 * .2, bw2 * .13, bh2 * .38], [bx + bw2 * .77, byy + bh2 * .2, bw2 * .13, bh2 * .38]];
        s.win.forEach(function (w) { sp.fillStyle = '#d5ddd8'; sp.fillRect(w[0] - 1.1 * u, w[1] - 1.1 * u, w[2] + 2.2 * u, w[3] + 2.2 * u); gr = sp.createLinearGradient(0, w[1], 0, w[1] + w[3]); gr.addColorStop(0, '#d99a54'); gr.addColorStop(1, '#efc383'); sp.fillStyle = gr; sp.fillRect(w[0], w[1], w[2], w[3]); sp.fillStyle = '#c9cfc8'; sp.fillRect(w[0] + w[2] / 2 - .4 * u, w[1], .8 * u, w[3]); sp.fillRect(w[0], w[1] + w[3] / 2 - .35 * u, w[2], .7 * u); });
        s.chx = bx + bw2 * .7 + 2.3 * u; s.chy = byy - pk * 1.35 - 2 * u;
        /* two spruces in front, dry grass along the bank */
        spruce(sp, cbx + cu * 2.5, edge(cbx + cu * 2.5) + 9 * u, 82 * u, 1.2); spruce(sp, cbx - cu * 2.3, edge(cbx - cu * 2.3) + 6 * u, 56 * u, 1.2);
        for (i = 0; i < 300 * ar; i++) { x = x0 + rn() * (W - x0); y = edge(x) + rn() * (wl - edge(x)); var gh = (2 + rn() * 5) * u; sp.strokeStyle = rn() < .5 ? 'rgba(44,56,56,.6)' : 'rgba(150,144,116,.5)'; sp.lineWidth = .6 * u; sp.beginPath(); sp.moveTo(x, y); sp.lineTo(x + (rn() - .4) * gh * .6, y - gh); sp.stroke(); }
        /* ---- lake: tone, fine ripple marks (two drifting, tiling layers) ---- */
        var wh = H - hz; s.wh = wh; s.rs = DPR > 1 ? DPR * .5 : W > 1500 ? .7 : .85;
        s.pd = Math.ceil(14 * u); A = mk(W + s.pd * 2, wh, s.rs); s.rf = A[0]; s.rc = A[1]; A = mk(W, hz + 2); s.top = A[0]; s.tc = A[1]; s.fT = Math.max(0, Math.floor(hz - H * .34));
        /* everything that mirrors and does not move */
        A = mk(W, wh, s.rs); g = A[1]; s.mir = A[0];
        g.save(); g.translate(0, hz + 1 - hz); g.scale(1, -1); g.translate(0, -hz); g.drawImage(far, 0, 0, W, hz + 2); g.restore();
        g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(28,50,66,.36)'; g.fillRect(0, 0, W, wh); g.globalCompositeOperation = 'source-over';
        A = mk(W, wh, s.rs); var g3 = A[1]; g3.save(); g3.translate(0, wl - hz); g3.scale(1, -1); g3.translate(0, -wl); g3.drawImage(s.spit, 0, 0, W, s.sph); g3.restore(); g3.clearRect(0, 0, W, wl - hz - 1);
        g3.globalCompositeOperation = 'source-atop'; g3.fillStyle = 'rgba(26,46,62,.3)'; g3.fillRect(0, 0, W, wh); g.drawImage(A[0], 0, 0, W, wh);
        /* sky colour seen in the water */
        A = mk(8, wh, 1); g = A[1]; s.wb = A[0]; gr = g.createLinearGradient(0, 0, 0, wh); gr.addColorStop(0, '#587a82'); gr.addColorStop(.22, '#3a5a6b'); gr.addColorStop(.6, '#243e55'); gr.addColorStop(1, '#172a42'); g.fillStyle = gr; g.fillRect(0, 0, 8, wh);
        var rip = function (n, al) { var B = mk(W, wh), q = B[1]; for (var z = 0; z < n; z++) { var f = Math.pow(rn(), .8), yy = f * wh, l = (3 + rn() * 16) * (.35 + f * 1.4) * u, th = (.35 + rn() * .55) * (.6 + f) * u, xx = rn() * W, dk = rn() < .62, aa = al * (.05 + rn() * .16) * Math.min(1, .35 + f * 2); q.fillStyle = dk ? 'rgba(12,28,46,' + aa.toFixed(3) + ')' : 'rgba(170,204,196,' + (aa * .8).toFixed(3) + ')'; for (var r = 0; r < 2; r++) { q.beginPath(); q.ellipse(r ? xx - W : xx, yy, l, th, 0, 0, 6.283); q.fill(); if (xx + l < W) break; } } return B[0]; };
        var area = W * wh / (1280 * 312); s.r1 = rip(Math.round(7400 * area), 1);
        s.gl = []; for (i = 0; i < 170; i++) { var gf = Math.pow(rn(), .9); s.gl.push({ x: rn(), y: gf, l: (5 + rn() * 26) * (.4 + gf) * u, p: rn() * 6.28, f: .25 + rn() * .5, d: rn() < .5 }); }
        /* ---- aurora ---- */
        s.aq = Math.max(2, W / 340); s.aw = Math.ceil(W / s.aq); s.ah = Math.ceil(hz / s.aq); s.au = document.createElement('canvas'); s.au.width = s.aw; s.au.height = s.ah; s.ac = s.au.getContext('2d');
        s.ray = document.createElement('canvas'); s.ray.width = 16; s.ray.height = 256; g = s.ray.getContext('2d'); gr = g.createLinearGradient(0, 0, 0, 256);
        [[0, '122,104,140,0'], [.18, '128,112,146,.07'], [.38, '104,132,150,.17'], [.58, '100,160,146,.36'], [.76, '118,178,142,.62'], [.87, '156,204,156,.9'], [.915, '164,206,154,.8'], [.955, '140,184,142,.34'], [1, '130,176,140,0']].forEach(function (o) { gr.addColorStop(o[0], 'rgba(' + o[1] + ')'); }); g.fillStyle = gr; g.fillRect(0, 0, 16, 256); g.globalCompositeOperation = 'destination-in'; gr = g.createLinearGradient(0, 0, 16, 0); for (i = 0; i <= 8; i++) gr.addColorStop(i / 8, 'rgba(0,0,0,' + Math.pow(Math.sin(Math.PI * i / 8), 2).toFixed(3) + ')'); g.fillStyle = gr; g.fillRect(0, 0, 16, 256);
        s.hz2 = document.createElement('canvas'); s.hz2.width = s.hz2.height = 64; g = s.hz2.getContext('2d'); gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(112,170,146,.5)'); gr.addColorStop(.5, 'rgba(100,150,142,.2)'); gr.addColorStop(1, 'rgba(90,130,140,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
        /* bands: start and end x, hem height, ray length, strength */
        s.bd = port ? [
          { x0: -.35, x1: 1.12, y0: .8, y1: .5, h: .62, a: .5, p: .4, fo: .085, n: 170 },
          { x0: .1, x1: 1.4, y0: .44, y1: .3, h: .42, a: .4, p: 2.9, fo: .08, n: 120 }] : [
          { x0: -.16, x1: .86, y0: .82, y1: .44, h: .7, a: .72, p: .4, fo: .055, n: 190 },
          { x0: .3, x1: 1.2, y0: .46, y1: .3, h: .5, a: .52, p: 2.9, fo: .05, n: 130 }];
        var crop = function (c, x1, y1, w1, h1) { x1 = Math.floor(x1); y1 = Math.floor(y1); w1 = Math.ceil(w1); h1 = Math.ceil(h1); var B = mk(w1, h1); B[1].drawImage(c, -x1, -y1, c.width / DPR, c.height / DPR); return { c: B[0], x: x1, y: y1, w: B[0].width / DPR, h: B[0].height / DPR }; };
        s.rnz = []; for (i = 0; i < 256; i++) s.rnz.push(rn());
        /* smoke */
        s.pf = document.createElement('canvas'); s.pf.width = s.pf.height = 48; g = s.pf.getContext('2d'); gr = g.createRadialGradient(24, 24, 0, 24, 24, 24); gr.addColorStop(0, 'rgba(176,190,192,.5)'); gr.addColorStop(.5, 'rgba(170,186,190,.2)'); gr.addColorStop(1, 'rgba(160,180,186,0)'); g.fillStyle = gr; g.fillRect(0, 0, 48, 48);
        /* ---- near bank: snow, stones and dry grass in the bottom corner ---- */
        A = mk(W, H); g = A[1]; s.bank = A[0]; var bkY = function (px) { var v = px / W; return H * (port ? .915 : .885) + Math.pow(v, 1.5) * H * (port ? .16 : .26) - (fb(px / u * .02, 9.1, 3) - .5) * 16 * u; }; s.bkY = bkY;
        var bp = new Path2D(); bp.moveTo(-4, H + 4); for (x = -4; x <= W + 4; x += 3) bp.lineTo(x, bkY(x)); bp.lineTo(W + 4, H + 4); bp.closePath();
        gr = g.createLinearGradient(0, H * .87, 0, H); gr.addColorStop(0, '#8fa6ad'); gr.addColorStop(.35, '#67808d'); gr.addColorStop(1, '#354d60'); g.fillStyle = gr; g.fill(bp); g.save(); g.clip(bp);
        for (i = 0; i < 5200 * ar; i++) { x = rn() * W; y = bkY(x); if (y > H) continue; y += rn() * (H - y); var li2 = fb(x / u * .013, y / u * .05, 3) > .5; g.fillStyle = li2 ? 'rgba(196,212,212,' + (.06 + rn() * .18).toFixed(2) + ')' : 'rgba(36,56,74,' + (.06 + rn() * .18).toFixed(2) + ')'; g.beginPath(); g.ellipse(x, y, (3 + rn() * 13) * u, (.6 + rn() * 1.3) * u, .06, 0, 6.283); g.fill(); }
        g.restore();
        for (i = 0; i < 46 * Math.sqrt(ar); i++) { x = Math.pow(rn(), 1.1) * W; y = bkY(x) + (rn() * 4 - 1) * u; if (y > H + 5) continue; var qw = (3 + Math.pow(rn(), 2) * 17) * u, qh = qw * (.5 + rn() * .2); gr = g.createLinearGradient(0, y - qh, 0, y); gr.addColorStop(0, '#50646d'); gr.addColorStop(1, '#1f2f39'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, qw, qh, 0, 3.1416, 0); g.fill();
          g.save(); g.beginPath(); g.ellipse(x, y, qw, qh, 0, 3.1416, 0); g.clip(); for (j = 0; j < 14; j++) { g.fillStyle = rn() < .5 ? 'rgba(20,32,40,.25)' : 'rgba(140,160,164,.2)'; g.beginPath(); g.ellipse(x + (rn() - .5) * qw * 2, y - rn() * qh, qw * .18 * rn(), qh * .1, 0, 0, 6.283); g.fill(); } g.restore();
          g.fillStyle = 'rgba(200,214,213,.8)'; g.beginPath(); g.moveTo(x - qw * .7, y - qh * .66); g.quadraticCurveTo(x, y - qh * 1.42, x + qw * .66, y - qh * .72); g.quadraticCurveTo(x + qw * .1, y - qh * .78, x - qw * .7, y - qh * .66); g.fill(); }
        s.gr = []; for (i = 0; i < (port ? 260 : 420); i++) { x = Math.pow(rn(), 1.5) * W * (port ? 1 : .8); var cl = fb(x / u * .03, 4.4, 2); if (cl < .5) continue; y = bkY(x) + (2 + rn() * 14) * u; s.gr.push({ x: x, y: y, h: (8 + Math.pow(rn(), 1.6) * 34) * u * (.3 + cl), l: (rn() - .4) * .9, p: x * .012, c: Math.floor(rn() * 4), w: (.45 + rn() * .5) * u }); }
        s.gc = ['#1c2a30', '#2d3a3a', '#6d6b58', '#928a6c'];
        /* paper grain over every still layer except the lake, which gets it live */
        [[s.sky, hz + 2], [far, hz + 2], [s.spit, s.sph], [s.bank, H]].forEach(function (o) { g = o[0].getContext('2d'); g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = g.createPattern(s.nz, 'repeat'); g.fillRect(0, 0, W, o[1]); g.restore(); });
        s.farC = crop(far, 0, hz - H * .34, W, H * .34 + 2); s.spC = crop(s.spit, x0 - 8 * u, wl - 190 * u, W - x0 + 8 * u, 190 * u + 6 * u); s.bkC = crop(s.bank, 0, H * (port ? .87 : .84), W, H * (port ? .13 : .16)); s.far = s.spit = s.bank = null;
        g = s.r1.getContext('2d'); g.fillStyle = g.createPattern(s.nz, 'repeat'); g.fillRect(0, 0, W, wh);
      }
      var hz = s.hz, wl = s.wl, u = s.u, ac = s.ac, aw = s.aw, ah = s.ah, wh = s.wh;
      /* curtains: a folded ribbon seen edge on; where it doubles back the rays overlap and brighten */
      var ph3 = s.fc < 4 ? 3 : [0, 9, 1, 9, 2, 9][s.fc % 6]; s.fc++;
      if (ph3 === 0 || ph3 === 3) {
        ac.globalCompositeOperation = 'source-over'; ac.globalAlpha = 1; ac.clearRect(0, 0, aw, ah); ac.globalCompositeOperation = 'lighter';
        for (k = 0; k < s.bd.length; k++) { var b = s.bd[k], p = b.p, br = .86 + .14 * Math.sin(tt * .09 + p * 2);
          for (i = 0; i < 9; i++) { var hv = i / 8, hx = aw * (b.x0 + (b.x1 - b.x0) * hv), hy = ah * (b.y0 + (b.y1 - b.y0) * hv - b.h * .22), hr = ah * b.h * .62; ac.globalAlpha = b.a * .34 * (.7 + .3 * Math.sin(hv * 7 + tt * .07 + p)); ac.drawImage(s.hz2, hx - hr * 1.1, hy - hr, hr * 2.2, hr * 2); }
          var lx = -9, mw = port ? 9 : 6; for (i = 0; i < b.n; i++) { var v = i / b.n, w1 = Math.sin(v * 11 + tt * .055 + p), w2 = Math.sin(v * 23.7 - tt * .083 + p * 1.7 + w1 * .8), w3 = Math.sin(v * 47 + tt * .12 + p * 3 + w2);
            var fx = b.x0 + (b.x1 - b.x0) * v + b.fo * (w1 * .9 + w2 * .55 + w3 * .16);
            var hem = b.y0 + (b.y1 - b.y0) * (v + .12 * Math.sin(v * 5 + tt * .03 + p)) + .05 * Math.cos(v * 11 + tt * .055 + p) + .024 * Math.cos(v * 23.7 - tt * .083 + p * 1.7);
            var len = b.h * (.62 + .24 * Math.sin(v * 8.3 + tt * .07 + p * 2) + .1 * Math.sin(v * 29 + tt * .13) + .07 * Math.sin(v * 53 - tt * .1));
            var c1 = v * 19 + p * 40 + tt * .07 + w1 * .5 + 1.3 * Math.sin(v * 17 + p), i1 = Math.floor(c1), m1 = c1 - i1, c2 = v * 58 + p * 90 - tt * .12 + w2 * .6 + 1.7 * Math.sin(v * 31 + p * 2) + .8 * Math.sin(v * 67), i2 = Math.floor(c2), m2 = c2 - i2; m1 = m1 * m1 * (3 - 2 * m1); m2 = m2 * m2 * (3 - 2 * m2);
            var q1 = s.rnz[i1 & 255] * (1 - m1) + s.rnz[(i1 + 1) & 255] * m1, q2 = s.rnz[i2 & 255] * (1 - m2) + s.rnz[(i2 + 1) & 255] * m2, ry = .4 + .36 * q1 + .95 * q2 * q2 * (.4 + .6 * q1);
            var pt = .5 + .5 * Math.sin(v * 6.1 - tt * .1 + p * 1.3 + w1 * .5); pt = .3 + .7 * pt;
            var dn = lx < -8 ? 0 : (fx < lx ? .28 : 1) * Math.abs(fx - lx) * aw; lx = fx; a = b.a * br * ry * pt * Math.sin(Math.PI * v) * Math.min(1, 4 * dn / mw) * 1.04; if (a < .01) continue;
            ac.globalAlpha = a; var wd = Math.max(mw, dn * 4); ac.drawImage(s.ray, 0, 0, 16, 256, fx * aw - wd / 2, (hem - len) * ah, wd, len * ah * 1.06); } }
        ac.globalAlpha = 1;
        /* soften toward the horizon */
        ac.globalCompositeOperation = 'destination-out'; gr = ac.createLinearGradient(0, ah * .74, 0, ah); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.8)'); ac.fillStyle = gr; ac.fillRect(0, ah * .74, aw, ah * .26 + 1);
      }
      if (ph3 === 1 || ph3 === 3) { /* lake mirror */
        g = s.rc; g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.drawImage(s.wb, 0, 0, W + s.pd * 2, wh); g.globalCompositeOperation = 'screen'; g.globalAlpha = .66;
        g.save(); g.translate(0, hz * .8); g.scale(1, -.8); g.drawImage(s.au, 0, 0, aw, ah, s.pd, 0, W, hz); g.restore(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.drawImage(s.mir, s.pd, 0, W, wh); g.drawImage(s.mir, 0, 0, 2, s.mir.height, 0, 0, s.pd, wh); g.drawImage(s.mir, s.mir.width - 2, 0, 2, s.mir.height, W + s.pd, 0, s.pd, wh);
      }
      if (ph3 === 2 || ph3 === 3) { /* sky, curtains and hills together */
        g = s.tc; g.globalCompositeOperation = 'source-over'; g.drawImage(s.sky, 0, 0, W, hz + 2); g.globalCompositeOperation = 'screen'; g.drawImage(s.au, 0, 0, aw, ah, 0, 0, W, hz); g.globalCompositeOperation = 'source-over'; g.drawImage(s.farC.c, s.farC.x, s.farC.y, s.farC.w, s.farC.h);
      }
      cx.drawImage(s.top, 0, 0, W, hz + 2);
      for (i = 0; i < s.tw.length; i++) { var st = s.tw[i]; if (st.y > hz * .52) continue; a = .28 + .4 * (.5 + .5 * Math.sin(tt * st.f + st.p)); cx.fillStyle = 'rgba(240,240,232,' + a.toFixed(3) + ')'; cx.beginPath(); cx.arc(st.x, st.y, st.r, 0, 6.283); cx.fill(); }
      /* the lake: the mirror is cut into thin strips that sway more as they come nearer */
      var rs = s.rs, y0 = 0, rh = s.rf.height;
      while (y0 < wh) { var f = y0 / wh, sh = Math.max(1.6, (1.8 + f * 2.8) * u), am = (.5 + f * 7) * u, dx = am * (Math.sin(y0 / u * (.42 - f * .2) - tt * .75) * .55 + Math.sin(y0 / u * .121 + tt * .47) * .45 + Math.sin(y0 / u * (1.1 - f * .5) + tt * 1.1) * .22), sy2 = y0 * rs, sh3 = Math.min(rh - sy2, (sh + 1) * rs); if (sh3 <= 0) break;
        cx.drawImage(s.rf, 0, sy2, s.rf.width, sh3, dx - s.pd, hz + y0, s.rf.width / rs, sh3 / rs); y0 += sh; }
      cx.save(); cx.beginPath(); cx.rect(0, hz, W, wh); cx.clip();
      var o1 = (tt * 2.2 * u) % W; cx.drawImage(s.r1, o1 - W, hz + Math.sin(tt * .5) * u, W, wh); cx.drawImage(s.r1, o1, hz + Math.sin(tt * .5) * u, W, wh);
      for (i = 0; i < s.gl.length; i++) { var q = s.gl[i], sn = Math.sin(tt * q.f + q.p); if (sn < 0) continue; cx.fillStyle = (q.d ? 'rgba(14,30,48,' : 'rgba(188,218,204,') + (sn * .2).toFixed(3) + ')'; cx.fillRect(((q.x + tt * .0012) % 1) * (W + 60) - 40, hz + 3 + q.y * (wh - 6), q.l * (.6 + .4 * sn), Math.max(.8, (.6 + q.y * .7) * u)); }
      cx.restore();
      cx.fillStyle = 'rgba(180,204,200,.22)'; cx.fillRect(0, hz, W, Math.max(1, u * .8));
      /* chimney smoke bending on the breeze */
      for (i = 0; i < 16; i++) { var ph = ((tt * .028 + i / 16) % 1 + 1) % 1, pr = (2.4 + ph * 15) * u; cx.globalAlpha = .5 * Math.pow(1 - ph, 1.4) * Math.min(1, ph * 8); cx.drawImage(s.pf, s.chx + (Math.pow(ph, 1.6) * 46 + Math.sin(ph * 7 + tt * .12) * 4 * ph) * u - pr, s.chy - ph * 62 * u - pr, pr * 2, pr * 2); } cx.globalAlpha = 1;
      A = s.spC; cx.drawImage(A.c, A.x, A.y, A.w, A.h);
      /* window lamplight breathes a little */
      a = .1 + .07 * Math.sin(tt * .9) + .04 * Math.sin(tt * 2.3 + 1); cx.fillStyle = 'rgba(255,222,160,' + a.toFixed(3) + ')'; for (i = 0; i < s.win.length; i++) { var wn = s.win[i]; cx.fillRect(wn[0], wn[1], wn[2], wn[3]); }
      /* water moving along the near point */
      A = s.bkC; cx.drawImage(A.c, A.x, A.y, A.w, A.h);
      cx.lineCap = 'round';
      for (k = 0; k < 4; k++) { cx.strokeStyle = s.gc[k]; cx.lineWidth = (k < 2 ? .8 : .62) * u; cx.beginPath(); for (i = 0; i < s.gr.length; i++) { q = s.gr[i]; if (q.c !== k) continue; var bd = q.l + .13 * Math.sin(tt * .7 + q.p) + .06 * Math.sin(tt * 1.7 + q.p * 3); cx.moveTo(q.x, q.y); cx.quadraticCurveTo(q.x + bd * q.h * .3, q.y - q.h * .6, q.x + bd * q.h, q.y - q.h); } cx.stroke(); }
    } }
