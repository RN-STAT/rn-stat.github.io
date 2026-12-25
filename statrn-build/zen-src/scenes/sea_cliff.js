    { name: 'sea cliff', snd: ['ocean', 'gulls', 'wind'], draw: function (t, dt) {
      var s = this.s || (this.s = {}), sp = speed, port = W < H, i, k, x, y, a, p, g, gr, A, d;
      if (!s.nz) {
        s.nz = document.createElement('canvas'); s.nz.width = s.nz.height = 160;
        var ng = s.nz.getContext('2d'), nd = ng.createImageData(160, 160);
        for (i = 0; i < nd.data.length; i += 4) { var nv = Math.random() < .5 ? 0 : 255; nd.data[i] = nd.data[i + 1] = nd.data[i + 2] = nv; nd.data[i + 3] = Math.random() * 15; }
        ng.putImageData(nd, 0, 0);
      }
      if (s.W !== W || s.H !== H || s.D !== DPR) {
        s.W = W; s.H = H; s.D = DPR;
        var seed = 4242, rn = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
        var mk = function (w, h) { var c2 = document.createElement('canvas'); c2.width = Math.max(1, Math.ceil(w * DPR)); c2.height = Math.max(1, Math.ceil(h * DPR)); var g2 = c2.getContext('2d'); g2.setTransform(DPR, 0, 0, DPR, 0, 0); return [c2, g2]; };
        var u = s.u = port ? Math.min(W / 390, H / 844) : Math.min(W / 1280, H / 800);
        var y0 = port ? H * .8 : H * 1.0, y1 = port ? H * .55 : H * .47, q1 = rn() * 6, q2 = rn() * 6, q3 = rn() * 6;
        var ey = s.ey = function (xx) { var v = xx / W; return y0 + (y1 - y0) * v + H * (.013 * Math.sin(v * 5.3 + q1) + .006 * Math.sin(v * 13.7 + q2) + .0025 * Math.sin(v * 41 + q3)); };
        s.ang = Math.atan2(y1 - y0, W);
        /* wave marks: crest (light) over trough (dark), bigger and stronger toward the viewer */
        var waves = function (g2, n, amp, wrap) {
          for (var j = 0; j < n; j++) {
            var yy = Math.pow(rn(), .85) * H, f = yy / H, sc = .3 + f * 1.15, xx = rn() * W;
            var l = (3 + rn() * 13) * sc * u, th = (.45 + rn() * .8) * sc * u, al = amp * (.05 + rn() * .12) * Math.min(1, f * 2.4), tilt = (rn() - .5) * .08;
            for (var rep = 0; rep < (wrap ? 2 : 1); rep++) {
              var ox = rep ? xx - W : xx;
              if (rep && xx + l < W) break;
              g2.fillStyle = 'rgba(12,36,48,' + (al * 1.25).toFixed(3) + ')'; g2.beginPath(); g2.ellipse(ox, yy + th * 1.5, l, th * 1.1, tilt, 0, 6.283); g2.fill();
              if (rn() < .6) { g2.fillStyle = 'rgba(196,220,224,' + al.toFixed(3) + ')'; g2.beginPath(); g2.ellipse(ox + l * .15, yy, l * .7, th * .6, tilt, 0, 6.283); g2.fill(); }
            }
          }
        };
        var area = W * H / (1280 * 800);
        /* --- static water --- */
        A = mk(W, H); g = A[1]; s.water = A[0];
        gr = g.createLinearGradient(0, 0, 0, H);
        gr.addColorStop(0, '#93b1bc'); gr.addColorStop(.2, '#7596a3'); gr.addColorStop(.42, '#557889'); gr.addColorStop(.72, '#3b6274'); gr.addColorStop(1, '#2d5363');
        g.fillStyle = gr; g.fillRect(0, 0, W, H);
        for (i = 0; i < 46; i++) {
          x = rn() * W; y = H * (.18 + rn() * .82); var rr = (90 + rn() * 260) * u, lt = rn() < .45;
          gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, lt ? 'rgba(130,168,176,.09)' : 'rgba(16,42,56,.11)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
          g.save(); g.translate(x, y); g.scale(1, .3); g.translate(-x, -y); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); g.restore();
        }
        waves(g, Math.round(7000 * area), .8, false);
        /* water darkens in the lee of the cliff */
        g.lineJoin = 'round';
        for (k = 0; k < 7; k++) { g.strokeStyle = 'rgba(10,30,40,.045)'; g.lineWidth = (8 + k * 12) * u; g.beginPath(); for (x = -10; x <= W + 10; x += 8) { if (x <= -10) g.moveTo(x, ey(x)); else g.lineTo(x, ey(x)); } g.stroke(); }
        /* moving wave layers (tile horizontally) */
        A = mk(W, H); waves(A[1], Math.round(4200 * area), 1, true); s.wv1 = A[0];
        A = mk(W, H); waves(A[1], Math.round(4200 * area), 1, true); s.wv2 = A[0];
        /* --- fog + mist wisps (horizontally invariant fog, tiling wisps) --- */
        var fh = H * .62; A = mk(W, fh); g = A[1]; s.fog = A[0]; s.fh = fh;
        gr = g.createLinearGradient(0, 0, 0, fh);
        gr.addColorStop(0, 'rgba(150,180,192,.9)'); gr.addColorStop(.14, 'rgba(140,172,186,.6)'); gr.addColorStop(.4, 'rgba(130,164,178,.2)'); gr.addColorStop(1, 'rgba(120,156,170,0)');
        g.fillStyle = gr; g.fillRect(0, 0, W, fh);
        for (i = 0; i < 26; i++) {
          x = rn() * W; y = fh * (.12 + rn() * .55); var ew = (120 + rn() * 300) * u, eh = (10 + rn() * 26) * u;
          var ma = .21 + rn() * .2; ew *= 1.05; eh = eh * 1.2 + 14 * u;
          gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, 'rgba(178,201,208,' + ma.toFixed(3) + ')'); gr.addColorStop(.45, 'rgba(174,197,205,' + (ma * .62).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(170,194,202,0)'); g.fillStyle = gr;
          for (var rp = -1; rp <= 1; rp++) { g.save(); g.translate(x + rp * W, y); g.scale(ew, eh); g.beginPath(); g.arc(0, 0, 1, 0, 6.283); g.fill(); g.restore(); }
        }
        /* --- foam: two lacy patterns that trade places --- */
        var fyT = 1e9, fyB = -1e9; for (x = -30 * u; x <= W + 30 * u; x += 2) { y = ey(x); if (y < fyT) fyT = y; if (y > fyB) fyB = y; }
        var fT = Math.max(0, Math.floor((fyT - H * .085 - 22 * u) * DPR)), fBm = Math.max(fT + 1, Math.min(Math.ceil(H * DPR), Math.ceil((fyB + 16 * u) * DPR)));
        var foam = function (n, ph) {
          var F = [document.createElement('canvas')]; F[0].width = Math.max(1, Math.ceil(W * DPR)); F[0].height = fBm - fT; F[1] = F[0].getContext('2d'); F[1].setTransform(DPR, 0, 0, DPR, 0, -fT); var f2 = F[1];
          if ('filter' in f2) f2.filter = 'blur(' + Math.max(1, Math.round(1.6 * u)) + 'px)';
          f2.strokeStyle = 'rgba(222,233,233,.32)'; f2.lineWidth = 5 * u; f2.beginPath();
          for (x = -10; x <= W + 10; x += 6) { y = ey(x) - 2.5 * u + Math.sin(x * .03 + ph) * 1.2 * u; if (x <= -10) f2.moveTo(x, y); else f2.lineTo(x, y); } f2.stroke();
          f2.filter = 'none';
          for (var j = 0; j < n; j++) {
            var xx = rn() * W, ye = ey(xx); if (ye > H + 6) continue;
            var band = (.55 + .45 * Math.sin(xx * .009 + ph)) * H * .085, dd = Math.pow(rn(), 2.3) * band, yy = ye - dd - 1.5 * u;
            if (Math.sin(xx * .052 + yy * .11 + ph) + Math.sin(xx * .021 - yy * .083 + ph * 2) < -.35) continue;
            var al = (.18 + rn() * .5) * (1 - dd / (band + 1)) + .05, l = (2 + rn() * 7) * u * (.6 + yy / H), th = (.7 + rn() * 1.4) * u;
            f2.fillStyle = 'rgba(232,240,238,' + al.toFixed(3) + ')'; f2.beginPath(); f2.ellipse(xx, yy, l, th, s.ang * .6, 0, 6.283); f2.fill();
          }
          return F[0];
        };
        /* cut each foam layer into column tiles cropped to the rows that hold any foam (exact pixel copies, one clear row
           kept on each side so the sub-pixel draw blends edges exactly as before) */
        var fcol = function (F) {
          var out = [], nc = 10, fw = F.width, fh2 = F.height, cw = Math.ceil(fw / nc), al = F.getContext('2d').getImageData(0, 0, fw, fh2).data, r0, r1, rw, cl;
          for (var c3 = 0; c3 < nc; c3++) {
            var X0 = c3 * cw, X1 = Math.min(fw, X0 + cw); if (X1 <= X0) break;
            for (r0 = -1, rw = 0; rw < fh2 && r0 < 0; rw++) for (cl = X0; cl < X1; cl++) if (al[(rw * fw + cl) * 4 + 3]) { r0 = rw; break; }
            if (r0 < 0) continue;
            for (r1 = -1, rw = fh2 - 1; rw >= r0 && r1 < 0; rw--) for (cl = X0; cl < X1; cl++) if (al[(rw * fw + cl) * 4 + 3]) { r1 = rw; break; }
            var t0 = Math.max(0, r0 - 1), t1 = Math.min(fh2, r1 + 2), C = document.createElement('canvas'); C.width = X1 - X0; C.height = t1 - t0;
            C.getContext('2d').drawImage(F, X0, t0, X1 - X0, t1 - t0, 0, 0, X1 - X0, t1 - t0); out.push({ c: C, x: X0, y: fT + t0 });
          }
          return out;
        };
        s.fA = fcol(foam(Math.round(3400 * area), 1.1)); s.fB = fcol(foam(Math.round(3400 * area), 4.2));
        s.fp = []; for (i = 0; i < 240; i++) { x = rn() * W; if (ey(x) > H + 4) continue; s.fp.push({ x: x, d: Math.pow(rn(), 1.8) * H * .075, l: (2 + rn() * 6) * u, th: (.7 + rn() * 1.2) * u, w: .6 + rn() * 1.4, ph: rn() * 6.28, a: .25 + rn() * .5 }); }
        /* --- grassy slope --- */
        A = mk(W, H); g = A[1]; s.slope = A[0];
        var pth = new Path2D(); pth.moveTo(-4, ey(-4)); for (x = 0; x <= W + 4; x += 4) pth.lineTo(x, ey(x)); pth.lineTo(W + 4, H + 4); pth.lineTo(-4, H + 4); pth.closePath(); s.pth = pth;
        g.save(); g.clip(pth);
        gr = g.createLinearGradient(W * .95, y1, W * .1, H * 1.05);
        gr.addColorStop(0, '#53602f'); gr.addColorStop(.28, '#3c4d27'); gr.addColorStop(.6, '#26361f'); gr.addColorStop(1, '#111b15');
        g.fillStyle = gr; g.fillRect(0, 0, W, H);
        for (i = 0; i < 90; i++) {
          x = rn() * W; var ye2 = ey(x); if (ye2 > H) continue; y = ye2 + rn() * (H - ye2); var br = (60 + rn() * 200) * u, lt2 = rn() < .45;
          gr = g.createRadialGradient(x, y, 0, x, y, br); gr.addColorStop(0, lt2 ? 'rgba(150,156,80,.13)' : 'rgba(12,22,10,.2)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
          g.save(); g.translate(x, y); g.rotate(s.ang); g.scale(1, .32); g.translate(-x, -y); g.fillStyle = gr; g.fillRect(x - br, y - br, br * 2, br * 2); g.restore();
        }
        var cols = ['#0f1913', '#18281b', '#24361f', '#334626', '#4a5a2c', '#6a7038', '#8a8148'], paths = [];
        for (i = 0; i < cols.length; i++) paths.push(new Path2D());
        var nG = Math.round(46000 * area);
        for (i = 0; i < nG; i++) {
          x = rn() * W; var ye3 = ey(x); if (ye3 > H) continue; y = ye3 + Math.pow(rn(), 1.2) * (H - ye3 + 4);
          var dep = (y - ye3) / H, sc2 = .5 + y / H * 1.1, ln = (1.2 + rn() * 3.6) * sc2 * u;
          var an = rn() < .7 ? s.ang + (rn() - .5) * .5 : -1.2 + (rn() - .5) * .9;
          var b = .5 - dep * 1.3 + (rn() - .5) * .75 + .18 * Math.sin(x * .011 + y * .02);
          var bi = Math.max(0, Math.min(cols.length - 1, Math.floor(b * cols.length)));
          paths[bi].moveTo(x, y); paths[bi].lineTo(x + Math.cos(an) * ln, y + Math.sin(an) * ln);
        }
        g.lineCap = 'round';
        for (i = 0; i < cols.length; i++) { g.strokeStyle = cols[i]; g.globalAlpha = .55; g.lineWidth = (i > 4 ? .7 : 1) * u; g.stroke(paths[i]); }
        g.globalAlpha = 1;
        /* slight darkening band right under the lip, like the ground rolling over */
        g.strokeStyle = 'rgba(20,30,14,.18)'; g.lineWidth = 10 * u; g.beginPath(); for (x = -4; x <= W + 4; x += 6) { if (x <= -4) g.moveTo(x, ey(x) + 9 * u); else g.lineTo(x, ey(x) + 9 * u); } g.stroke();
        g.restore();
        /* static tufts along the lip */
        for (i = 0; i < W / (1.6 * u); i++) {
          x = rn() * W; var ye4 = ey(x); if (ye4 > H) continue; var hh = (1.5 + rn() * 3.5) * u * (.5 + ye4 / H), an2 = -1.57 + (rn() - .5) * .9;
          g.strokeStyle = rn() < .5 ? 'rgba(40,52,26,.7)' : 'rgba(120,126,66,.5)'; g.lineWidth = .8 * u; g.beginPath(); g.moveTo(x, ye4 + 1.5 * u); g.lineTo(x + Math.cos(an2) * hh, ye4 + 1.5 * u + Math.sin(an2) * hh); g.stroke();
        }
        s.tufts = []; for (i = 0; i < W / (2.4 * u); i++) { x = rn() * W; if (ey(x) > H) continue; s.tufts.push({ x: x, h: (3 + rn() * 5) * u * (.5 + ey(x) / H), l: (rn() - .5) * .6, c: rn() < .55 }); }
        /* figure */
        s.fx = W * (port ? .66 : .68); s.fy = ey(s.fx) + (port ? 11 : 13) * u; s.fH = (port ? 28 : 34) * u;
        /* gulls */
        var gc = port ? [W * .46, H * .4, W * .78, H * .2] : [W * .42, H * .42, W * .42, H * .26];
        s.gulls = []; for (i = 0; i < 11; i++) { var gy = gc[1] + (rn() - .5) * gc[3]; s.gulls.push({ x: gc[0] + (rn() - .5) * gc[2], y: gy, sz: (12 + rn() * 7) * u * (.75 + gy / H * .6), ph: rn() * 6.28, p2: rn() * 6.28, v: (8 + rn() * 3) * u }); }
        /* vignette */
        A = mk(W, H); g = A[1]; s.vig = A[0];
        gr = g.createRadialGradient(W * .5, H * .45, Math.max(W, H) * .35, W * .5, H * .45, Math.max(W, H) * .85);
        gr.addColorStop(0, 'rgba(6,14,18,0)'); gr.addColorStop(1, 'rgba(6,14,18,.42)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
        /* lip polyline (same vertices as the slope path) for the wind bands */
        s.lx = [-4]; s.ly = [ey(-4)]; for (x = 0; x <= W + 4; x += 4) { s.lx.push(x); s.ly.push(ey(x)); }
        /* caches for the slow layers: the sea (water .. fog, double-buffered, rebuilt a quarter per frame) and the slope
           with its wind bands (rebuilt whole inside one frame, so one buffer is enough) */
        var mkO = function () { var c2 = document.createElement('canvas'); c2.width = s.water.width; c2.height = s.water.height; var g2 = c2.getContext('2d', { alpha: false }); g2.setTransform(DPR, 0, 0, DPR, 0, 0); return [c2, g2]; };
        s.sea = [mkO(), mkO()]; s.slc = mk(W, H); s.bk = 0; s.ph = 0; s.lastT = -1e9; s.cyc = 0;
      }
      var u2 = s.u, ey2 = s.ey, T = t * sp, Dp = DPR, Wd = s.water.width;
      var gust = function (xx) { return (Math.sin(T * .9 - xx * .006) * .5 + Math.sin(T * 2.3 - xx * .021 + 1.3) * .25) * (.55 + .45 * Math.sin(T * .23 + xx * .0015)); };
      /* one quarter of a cache rebuild, all at the cycle's time T0 (the slow layers refresh at 15 Hz, a quarter per frame) */
      var stage = function (q, T0) {
        var G = s.sea[s.bk][1], K = s.slc, g2 = K[1], wx, k2, x2, y2, p2, d2, a2;
        var lay = function (L, ox, oy, ga) {
          var X = ox * Dp, Y = oy * Dp, fx = Math.floor(X), fy = Math.floor(Y), ax = X - fx, ay = Y - fy;
          /* sub-pixel offset as three weighted whole-pixel blits (triangle interpolation): same position as a filtered
             draw, but whole-pixel copies are several times cheaper than resampled ones */
          var hi = ax >= ay, w3 = [1 - (hi ? ax : ay), hi ? ax - ay : ay - ax, hi ? ay : ax], o3 = [0, 0, hi ? 1 : 0, hi ? 0 : 1, 1, 1], sw = 0;
          for (wx = 0; wx < 3; wx++) { if (w3[wx] < .02) w3[wx] = 0; sw += w3[wx]; }
          G.save(); G.setTransform(1, 0, 0, 1, 0, 0);
          for (wx = 0; wx < 3; wx++) {
            if (!w3[wx]) continue;
            var dx = (((fx + o3[wx * 2]) % Wd) + Wd) % Wd; G.globalAlpha = ga * w3[wx] / sw; G.drawImage(L, dx - Wd, fy + o3[wx * 2 + 1]); G.drawImage(L, dx, fy + o3[wx * 2 + 1]);
          }
          G.restore();
        };
        if (q === 0) {
          G.save(); G.setTransform(1, 0, 0, 1, 0, 0); G.drawImage(s.water, 0, 0); G.restore();
          lay(s.wv1, (T0 * 7 * u2) % W, Math.sin(T0 * .4) * 1.2 * u2, .55 + .25 * Math.sin(T0 * .6));
        } else if (q === 1) {
          lay(s.wv2, W - (T0 * 4.3 * u2) % W, -Math.sin(T0 * .4) * 1.2 * u2, .5 - .22 * Math.sin(T0 * .6));
        } else if (q === 2) {
          /* swells rolling in toward the cliff */
          var P = T0 / 14; G.lineCap = 'round';
          for (k2 = 0; k2 < 3; k2++) {
            p2 = (P + k2 / 3) % 1; d2 = H * .2 * Math.pow(1 - p2, 1.3) + 3 * u2; a2 = .17 * Math.pow(Math.sin(p2 * Math.PI), .8) * Math.min(1, p2 / .15);
            if (a2 < .005) continue;
            G.setLineDash([(26 + k2 * 9) * u2, (34 + k2 * 7) * u2, (48 - k2 * 7) * u2, (22 + k2 * 5) * u2, (14 + k2 * 4) * u2, (40 + k2 * 6) * u2]); G.lineDashOffset = -k2 * 90 * u2;
            G.strokeStyle = 'rgba(12,36,48,' + (a2 * .55).toFixed(3) + ')'; G.lineWidth = 6 * u2 * (.5 + p2); G.beginPath();
            for (x2 = 0; x2 <= W; x2 += 12) { y2 = ey2(x2) - d2 + 2.6 * u2 + Math.sin(x2 * .011 + k2 * 2 + T0 * .3) * 3 * u2 * (1 - p2); if (x2 === 0) G.moveTo(x2, y2); else G.lineTo(x2, y2); }
            G.stroke();
            G.strokeStyle = 'rgba(190,214,218,' + (a2 * .42).toFixed(3) + ')'; G.lineWidth = 3.2 * u2 * (.5 + p2); G.beginPath();
            for (x2 = 0; x2 <= W; x2 += 12) { y2 = ey2(x2) - d2 + Math.sin(x2 * .011 + k2 * 2 + T0 * .3) * 3 * u2 * (1 - p2); if (x2 === 0) G.moveTo(x2, y2); else G.lineTo(x2, y2); }
            G.stroke();
          }
          G.setLineDash([]); G.lineDashOffset = 0; G.lineCap = 'butt';
          /* foam forms after each swell breaks, then thins and spreads (cropped tiles, same sub-pixel draw as before) */
          var ta = ((P * 3) % 1) * 14 / 3, rz = Math.min(1, ta / 1.2); rz = rz * rz * (3 - 2 * rz);
          var e = .077 * (1 - rz) + rz * Math.exp(-ta * .55); ta += (14 / 3) * (1 - rz); var spread = ta * u2 * 1.1;
          var foamL = function (cols, oy, ga) {
            G.save(); G.setTransform(1, 0, 0, 1, 0, 0); G.globalAlpha = ga;
            for (var c3 = 0; c3 < cols.length; c3++) G.drawImage(cols[c3].c, cols[c3].x, cols[c3].y + oy * Dp);
            G.restore();
          };
          foamL(s.fA, -spread, .28 + .6 * e); foamL(s.fB, -spread * .4, .2 + .3 * (1 - e));
          G.fillStyle = 'rgb(230,238,236)';
          for (var i2 = 0; i2 < s.fp.length; i2++) {
            var f = s.fp[i2], al = f.a * (.3 + .7 * Math.max(0, Math.sin(T0 * f.w + f.ph))) * (.45 + .75 * e);
            if (al < .02) continue; G.globalAlpha = al; G.fillRect(f.x + ta * u2 * .6, ey2(f.x) - f.d * (1 + ta * .07) - 2 * u2, f.l, f.th);
          }
          G.globalAlpha = 1;
        } else {
          /* fog and drifting mist: smooth across x (gradient + heavily blurred wisps), so a whole-pixel offset looks identical */
          var X3 = Math.round(((T0 * Math.max(8.5 * u2, W * .009) ) % W) * Dp) % Wd;
          G.save(); G.setTransform(1, 0, 0, 1, 0, 0); G.drawImage(s.fog, X3 - Wd, 0); G.drawImage(s.fog, X3, 0); G.restore();
          /* the slope, with wind moving across the grass: the bands are so soft that every other cycle is plenty */
          if (!s.kup) return;
          g2.save(); g2.setTransform(1, 0, 0, 1, 0, 0); g2.clearRect(0, 0, K[0].width, K[0].height); g2.drawImage(s.slope, 0, 0); g2.restore();
          var lx = s.lx, ly = s.ly, nl = lx.length;
          for (k2 = 0; k2 < 2; k2++) {
            var span2 = W + 900 * u2, gxp = ((T0 * (48 + k2 * 17) * u2 + k2 * span2 * .5) % span2) - 450 * u2, bw = (220 + k2 * 90) * u2;
            var xa = Math.max(lx[0], gxp - bw), xb = Math.min(lx[nl - 1], gxp + bw); if (xb <= xa) continue;
            var gr2 = g2.createLinearGradient(gxp - bw, 0, gxp + bw, 0);
            gr2.addColorStop(0, 'rgba(196,192,118,0)'); gr2.addColorStop(.5, 'rgba(196,192,118,' + (k2 ? .05 : .075) + ')'); gr2.addColorStop(.62, 'rgba(10,18,8,.05)'); gr2.addColorStop(1, 'rgba(10,18,8,0)');
            /* band rectangle intersected with the slope path, as one polygon (cheaper than a clip) */
            var i0 = 0; while (i0 < nl - 1 && lx[i0 + 1] <= xa) i0++;
            g2.beginPath(); g2.moveTo(xa, ly[i0] + (ly[i0 + 1] - ly[i0]) * (xa - lx[i0]) / (lx[i0 + 1] - lx[i0]));
            var i1 = i0 + 1; for (; i1 < nl && lx[i1] < xb; i1++) g2.lineTo(lx[i1], ly[i1]);
            var j1 = Math.min(nl - 1, i1), j0 = j1 - 1; g2.lineTo(xb, ly[j0] + (ly[j1] - ly[j0]) * (xb - lx[j0]) / (lx[j1] - lx[j0]));
            g2.lineTo(xb, H + 4); g2.lineTo(xa, H + 4); g2.closePath(); g2.fillStyle = gr2; g2.fill();
          }
        }
      };
      if (Math.abs(T - s.lastT) > .5) { s.kup = 1; for (var q0 = 0; q0 < 4; q0++) stage(q0, T); s.bk ^= 1; s.ph = 0; s.cyc = 0; }
      else {
        if (s.ph === 0) { s.T0 = T; s.kup = ++s.cyc & 1; }
        stage(s.ph, s.T0); if (++s.ph === 4) { s.ph = 0; s.bk ^= 1; }
      }
      s.lastT = T;
      var fr = s.bk ^ 1;
      cx.drawImage(s.sea[fr][0], 0, 0, W, H);
      /* gulls gliding below, now and then a few wingbeats */
      for (i = 0; i < s.gulls.length; i++) {
        var b = s.gulls[i], gx = ((b.x - T * b.v) % (W + 160) + W + 160) % (W + 160) - 80, gy = b.y + (b.x - gx) * .12 + Math.sin(T * .21 + b.ph) * 9 * u2 + Math.sin(T * .53 + b.p2) * 3 * u2;
        var burst = Math.pow(Math.max(0, Math.sin(T * .33 + b.p2)), 6), fl = Math.sin(T * 8.5 + b.ph) * burst + Math.sin(T * 1.6 + b.ph) * .07;
        var sz = b.sz, span = sz * 1.2 * (1 - .42 * Math.abs(fl)), tipx = fl * sz * .22, hd = 2.05 + Math.sin(T * .21 + b.ph) * .15;
        cx.save(); cx.translate(gx, gy); cx.scale(1, .6); cx.rotate(hd);
        for (var sd = -1; sd <= 1; sd += 2) {
          cx.fillStyle = sd > 0 ? 'rgba(236,239,235,.96)' : 'rgba(210,218,218,.95)';
          cx.beginPath(); cx.moveTo(sz * .14, 0); cx.quadraticCurveTo(sz * .3, sd * span * .3, sz * .2 + tipx * .5, sd * span * .5);
          cx.quadraticCurveTo(sz * .02 + tipx, sd * span * .8, -sz * .32 + tipx, sd * span);
          cx.quadraticCurveTo(-sz * .08 + tipx * .5, sd * span * .55, -sz * .14, sd * span * .3); cx.lineTo(-sz * .12, 0); cx.closePath(); cx.fill();
          cx.fillStyle = 'rgba(42,48,52,.8)'; cx.beginPath(); cx.moveTo(-sz * .32 + tipx, sd * span); cx.lineTo(-sz * .14 + tipx * .9, sd * span * .86); cx.lineTo(-sz * .2 + tipx * .8, sd * span * .78); cx.closePath(); cx.fill();
        }
        cx.fillStyle = 'rgba(232,235,232,.97)'; cx.beginPath(); cx.ellipse(0, 0, sz * .42, sz * .085, 0, 0, 6.283); cx.fill();
        cx.beginPath(); cx.arc(sz * .4, 0, sz * .07, 0, 6.283); cx.fill();
        cx.fillStyle = 'rgba(150,160,162,.5)'; cx.beginPath(); cx.moveTo(-sz * .4, 0); cx.lineTo(-sz * .56, -sz * .07); cx.lineTo(-sz * .56, sz * .07); cx.closePath(); cx.fill();
        cx.restore();
      }
      /* the slope with its wind bands (cached), then tufts and figure live */
      cx.drawImage(s.slc[0], 0, 0, W, H);
      cx.lineWidth = .9 * u2; cx.lineCap = 'round';
      for (k = 0; k < 2; k++) {
        cx.strokeStyle = k ? 'rgba(128,132,70,.6)' : 'rgba(34,46,24,.8)'; cx.beginPath();
        for (i = 0; i < s.tufts.length; i++) {
          var tf = s.tufts[i]; if (tf.c !== !!k) continue;
          var by = ey2(tf.x) + 2 * u2, an3 = -1.57 + tf.l + gust(tf.x) * .55;
          cx.moveTo(tf.x, by); cx.quadraticCurveTo(tf.x + Math.cos(an3) * tf.h * .3, by - tf.h * .55, tf.x + Math.cos(an3) * tf.h, by + Math.sin(an3) * tf.h);
        }
        cx.stroke();
      }
      /* lone figure in a dark coat */
      var fx = s.fx, fy = s.fy, fH = s.fH, sw = gust(fx) * .9 * u2;
      cx.fillStyle = 'rgba(10,16,8,.32)'; cx.beginPath(); cx.ellipse(fx - fH * .22, fy + fH * .02, fH * .26, fH * .05, -.3, 0, 6.283); cx.fill();
      cx.fillStyle = '#111517'; cx.fillRect(fx - fH * .075, fy - fH * .22, fH * .05, fH * .22); cx.fillRect(fx + fH * .02, fy - fH * .21, fH * .05, fH * .21);
      cx.fillStyle = '#161b1e'; cx.beginPath(); cx.moveTo(fx - fH * .1, fy - fH * .79); cx.lineTo(fx + fH * .1, fy - fH * .79);
      cx.quadraticCurveTo(fx + fH * .14, fy - fH * .5, fx + fH * .16 + sw, fy - fH * .19); cx.lineTo(fx - fH * .15 + sw * .6, fy - fH * .2);
      cx.quadraticCurveTo(fx - fH * .14, fy - fH * .5, fx - fH * .1, fy - fH * .79); cx.fill();
      cx.beginPath(); cx.arc(fx, fy - fH * .875, fH * .072, 0, 6.283); cx.fill();
      cx.fillStyle = 'rgba(150,168,168,.22)'; cx.fillRect(fx + fH * .085, fy - fH * .76, fH * .025, fH * .5);
      cx.drawImage(s.vig, 0, 0, W, H);
      cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); var gx2 = Math.floor(Math.random() * 160), gy2 = Math.floor(Math.random() * 160);
      cx.translate(-gx2, -gy2); cx.fillStyle = cx.createPattern(s.nz, 'repeat'); cx.fillRect(gx2, gy2, W * DPR, H * DPR); cx.restore();
    } }
