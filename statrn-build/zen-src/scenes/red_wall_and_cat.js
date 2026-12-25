    { name: 'red wall and cat', snd: ['ocean', 'gulls', 'wind'], draw: function (t, dt) {
      var s = this.s || (this.s = {}), key = W + 'x' + H + 'x' + DPR, i, j, c, x, y, a, h, g, u, p;
      if (s.key !== key) { this.build(s); s.key = key; }
      var T = t * speed, U = s.U;
      /* two sheets of wind-driven swell slide over each other, so the whole sea keeps moving. The finished sea is rebuilt
         into a back buffer over three frames (about a third of a pixel of drift each time) and swapped in */
      if (!s.sq || Math.abs(T - s.sT) > .5) { for (s.sk = i = 0; i < 3; i++) this.swell(s, T); s.sq = 1; } else this.swell(s, T);
      cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(s.B[s.sf][0], s.bpx, 0); cx.restore();
      /* small wind ripples drifting across the deep water */
      for (j = 0; j < 2; j++) {
        cx.strokeStyle = j ? 'rgba(8,20,36,.34)' : 'rgba(140,174,204,.2)'; cx.lineWidth = j ? 1.2 : 1; cx.beginPath();
        for (i = j; i < s.rm.length; i += 2) { c = s.rm[i]; a = Math.sin(T * c.f + c.p); if (a < -.1) continue;
          x = c.x + Math.sin(T * .35 + c.p) * 3 * c.z + T * 2.2 * c.z; x = ((x % (W + 40)) + W + 40) % (W + 40) - 20; y = c.y + Math.sin(T * .5 + c.p * 1.3) * .8 * c.z;
          cx.moveTo(x - c.l, y); cx.quadraticCurveTo(x, y - .8 * c.z, x + c.l, y); }
        cx.stroke();
      }
      /* warm glints of low sun */
      for (i = 0; i < s.gl.length; i++) { c = s.gl[i]; a = Math.sin(T * c.f + c.p) + .4 * Math.sin(T * c.f * 2.3 + c.p); if (a < .7) continue; a = (a - .7) * 1.4 * c.a;
        cx.fillStyle = 'rgba(255,226,180,' + Math.min(.8, a).toFixed(3) + ')'; cx.fillRect(c.x + Math.sin(T * .3 + c.p) * 2, c.y, c.w, 1); }
      /* the sailboat far below: wake, reflection, gentle bob */
      var hb = s.hb, bx = s.bx + Math.sin(T * .013) * W * .01, by = s.by + Math.sin(T * .009 + 1) * H * .004;
      /* its reflection, broken into level strips that sway and part more the further they lie from the hull */
      var rH = s.bRH, rs = Math.max(1.5, 1.7 * U), rn = 0;
      for (y = 0; y < rH; y += rs, rn++) { u = y / rH; p = Math.sin(rn * 12.9898) * 43.7; p -= Math.floor(p); a = Math.sin(T * (.7 + p * .8) + p * 40);
        cx.globalAlpha = (.5 - .3 * u) * (1 - u * u) * Math.max(0, Math.min(1, 1.15 - u * .8 + .75 * a * (.25 + u))); if (cx.globalAlpha < .01) continue;
        var rz = 1 + u * .35 * a, ro = (Math.sin(y * .5 / U + T * 1.3) * (.4 + u * 1.8) + a * p * u * 3) * U;
        cx.drawImage(s.bR, 0, y / rH * s.bR.height, s.bR.width, Math.min(rs, rH - y) / rH * s.bR.height, bx - s.bW * .5 * rz + ro, by + hb * .035 + y, s.bW * rz, rs * (p < .3 ? .7 : 1.04)); }
      cx.globalAlpha = 1;
      cx.save(); cx.translate(bx, by + Math.sin(T * .9) * .5 * U); cx.rotate(Math.sin(T * .6) * .022 + Math.sin(T * 1.7) * .006); cx.drawImage(s.boat, -s.bW * .5, -s.bH, s.bW, s.bH * 1.1); cx.restore();
      /* a gull gliding over the water, now and then */
      for (i = 0; i < s.gu.length; i++) { c = s.gu[i]; var span = W * 2.4; x = ((T * c.v + c.o * span) % span) - W * .2; if (x > W + 40) continue; y = c.y + Math.sin(T * .2 + c.p) * 18 * U + (x / W) * c.dy;
        var fl = Math.sin(T * .17 + c.p) > 0 ? Math.cos(T * c.f + c.p) : .35, ws = c.s, wy = fl * ws * .35;
        cx.fillStyle = 'rgba(12,26,40,.25)'; cx.beginPath(); cx.ellipse(x + ws * 1.6, y + ws * 2.6, ws * .9, ws * .25, 0, 0, 6.283); cx.fill();
        cx.fillStyle = 'rgba(206,210,212,.92)'; cx.beginPath(); cx.moveTo(x - ws, y - wy); cx.quadraticCurveTo(x - ws * .5, y - wy * .3 - ws * .18, x, y - ws * .05); cx.quadraticCurveTo(x + ws * .5, y - wy * .3 - ws * .18, x + ws, y - wy);
        cx.quadraticCurveTo(x + ws * .5, y - wy * .2 + ws * .04, x, y + ws * .1); cx.quadraticCurveTo(x - ws * .5, y - wy * .2 + ws * .04, x - ws, y - wy); cx.fill();
        cx.fillStyle = 'rgba(244,240,232,.95)'; cx.beginPath(); cx.ellipse(x, y, ws * .1, ws * .32, 0, 0, 6.283); cx.fill(); }
      /* wall, doorway and ledge (baked) */
      cx.drawImage(s.fg, 0, 0, W, H);
      /* a dry tuft of grass by the wall corner, swaying in gusts */
      var gust = .6 * Math.sin(T * .5) + .3 * Math.sin(T * 1.37 + 1) + .15 * Math.sin(T * 3.3);
      cx.lineCap = 'round';
      for (i = 0; i < s.tf.length; i++) { c = s.tf[i]; var bend = (c.l + gust * c.w + Math.sin(T * 2.6 + c.p) * .06) * c.h;
        cx.strokeStyle = c.c; cx.lineWidth = c.wd; cx.beginPath(); cx.moveTo(c.x, c.y); cx.quadraticCurveTo(c.x + bend * .25, c.y - c.h * .6, c.x + bend, c.y - c.h * (1 - Math.abs(bend) / c.h * .25)); cx.stroke(); }
      cx.lineCap = 'butt';
      /* the cat, back to us, watching the sea */
      h = s.ch; cx.save(); cx.translate(s.catX, s.catY);
      cx.drawImage(s.csh, -h, -h * .2, h * 1.7, h * .34);
      var tw = Math.pow(Math.max(0, Math.sin(T * .47 + 1)), 40), sw = .5 * Math.sin(T * .8) + .25 * Math.sin(T * 2.1) + tw * .6;
      /* tail on the stone, the tip lifting and curling */
      var tx0 = h * .2, ty0 = -h * .05, tx1 = h * .42, ty1 = -h * .01, tx2 = h * .62, ty2 = -h * (.06 + .1 * Math.max(0, sw)), tx3 = h * (.62 + .06 * sw), ty3 = -h * (.16 + .14 * Math.max(0, sw));
      cx.lineCap = 'round'; cx.strokeStyle = 'rgba(96,72,58,.32)'; cx.lineWidth = h * .085; cx.beginPath(); cx.moveTo(tx0, ty0 + h * .02); cx.bezierCurveTo(tx1, ty1 + h * .02, tx2, ty2 + h * .03, tx3, ty3 + h * .03); cx.stroke();
      for (i = 0; i < 4; i++) { cx.strokeStyle = s.tailG[i]; cx.lineWidth = h * [.084, .07, .046, .02][i]; a = -h * [0, .004, .012, .018][i]; cx.beginPath(); cx.moveTo(tx0, ty0 + a); cx.bezierCurveTo(tx1, ty1 + a, tx2, ty2 + a, tx3, ty3 + a * .6); cx.stroke(); } cx.lineCap = 'butt';
      var br = 1 + .012 * Math.sin(T * 1.5); cx.save(); cx.scale(1, br);
      cx.drawImage(s.cbody, -h * .5, -h * 1.1, h, h * 1.1);
      cx.restore();
      /* head: slow turns toward the boat, ear twitches */
      var look = Math.sin(T * .11) * .5 + Math.sin(T * .041 + 2) * .5, hx = h * (.03 + look * .025), hy = -h * .825 * br;
      cx.save(); cx.translate(hx, hy); cx.rotate(look * .05);
      var et = Math.pow(Math.max(0, Math.sin(T * .73 + 2)), 60);
      cx.save(); cx.translate(h * .082, -h * .088); cx.rotate(.14 + et * .35); cx.drawImage(s.cearR, -h * .08, -h * .16, h * .16, h * .2); cx.restore();
      cx.save(); cx.translate(-h * .082, -h * .088); cx.rotate(-.14); cx.drawImage(s.cearL, -h * .08, -h * .16, h * .16, h * .2); cx.restore();
      cx.drawImage(s.chead, -h * .2, -h * .19, h * .4, h * .36);
      cx.restore();
      cx.restore();
      /* fine film grain */
      var ox = Math.floor(Math.random() * 128), oy = Math.floor(Math.random() * 128);
      cx.save(); cx.translate(-ox, -oy); cx.fillStyle = s.grain; cx.fillRect(ox, oy, W, H); cx.restore();
    }, swell: function (s, T) {
      var g = s.B[1 - s.sf][1], D = DPR, U = s.U, w = s.sww, a, y;
      if (s.sk === 0) s.sT = T;
      T = s.sT; y = Math.sin(T * .45) * 1.6 * U; g.setTransform(D, 0, 0, D, 0, 0);
      if (s.sk === 0) { g.globalAlpha = 1; g.drawImage(s.sea, -s.bpx / D, 0, W, H); }
      else if (s.sk === 1) { a = (T * 7 * U) % w; g.globalAlpha = .62 + .2 * Math.sin(T * .37); g.drawImage(s.swA, a - w, y - 4 * U, w, s.swh); g.drawImage(s.swA, a, y - 4 * U, w, s.swh); }
      else { a = w - (T * 4 * U) % w; g.globalAlpha = .6 - .2 * Math.sin(T * .37 + .8); g.drawImage(s.swB, a - w, -y - 4 * U, w, s.swh); g.drawImage(s.swB, a, -y - 4 * U, w, s.swh); s.sf = 1 - s.sf; }
      s.sk = (s.sk + 1) % 3;
    }, build: function (s) {
      var port = W < H, U = Math.min(W, H) / 800 * (port ? 1.5 : 1), i, j, k, x, y, v, r, g, b, o, px, py, a;
      s.U = U;
      var G = new Float32Array(65536); for (i = 0; i < 65536; i++) G[i] = Math.random();
      var vn = function (x, y) { var xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi; xi &= 255; yi &= 255; var x1 = (xi + 1) & 255, y1 = (yi + 1) & 255;
        fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); var a = G[xi + yi * 256], bb = G[x1 + yi * 256], c = G[xi + y1 * 256], e = G[x1 + y1 * 256];
        return a + (bb - a) * fx + (c - a) * fy + (a - bb - c + e) * fx * fy; };
      var fb = function (x, y, o) { var v = 0, a = .5, tt = 0; for (var q = 0; q < o; q++) { v += vn(x, y) * a; tt += a; x = x * 2.03 + 17.1; y = y * 2.07 + 5.3; a *= .5; } return v / tt; };
      var mk = function (w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return [c, c.getContext('2d')]; };
      var cl = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
      /* ---- layout ---- */
      var xr = W * (port ? .36 : .30), xsf = W * (port ? .15 : .115), yl = H * (port ? .70 : .67);
      var dl = W * (port ? .205 : .158), dr = W * (port ? .315 : .252), dtop = H * (port ? .515 : .37), rad = (dr - dl) / 2, dcx = (dl + dr) / 2, dcy = dtop + rad;
      var xe = W * (port ? 1.08 : .82), ed = H * (port ? .2 : .34);
      var E = function (x) { if (x <= xr) return yl + (fb(x * .05, 4.4, 2) - .5) * 4 * U; var f = (x - xr) / (xe - xr); return yl + ed * Math.pow(f, 2.3) + (fb(x * .035, 1.7, 3) - .5) * 9 * U; };
      /* ---- sea, seen from high above (half resolution) ---- */
      var qz = .5, sw = Math.ceil(W * qz), sh = Math.ceil(H * qz), S = mk(sw, sh), sg = S[1], id = sg.createImageData(sw, sh), D = id.data;
      for (py = 0; py < sh; py++) { y = (py + .5) / qz; v = y / H; var pz = (.45 + .9 * v) * U;
        var br = 44 + (16 - 44) * Math.pow(v, .8), bg2 = 76 + (36 - 76) * Math.pow(v, .8), bb2 = 106 + (60 - 106) * Math.pow(v, .8);
        for (px = 0; px < sw; px++) { x = (px + .5) / qz;
          var n1 = fb(x * .016 / pz, y * .07 / pz, 3), n2 = fb(x * .05 / pz, y * .2 / pz, 2), sl = Math.sin(y / pz * .055 + n1 * 5) * .03;
          var m = .84 + .22 * n1 + .1 * n2 + sl, warm = Math.max(0, x / W - .45) * .12 * (1 - v);
          var vx = x / W - .55, vy = v - .5, vg = 1 - .25 * (vx * vx + vy * vy * 1.2);
          o = (py * sw + px) * 4; D[o] = (br * m + 40 * warm) * vg; D[o + 1] = (bg2 * m + 18 * warm) * vg; D[o + 2] = bb2 * m * vg; D[o + 3] = 255; } }
      sg.putImageData(id, 0, 0); s.sea = S[0];
      /* swell sheets: soft crests over troughs, larger toward the viewer; they tile side to side */
      s.swx = Math.floor(xr - 12 * U); s.sww = Math.ceil(W - s.swx); s.bpx = Math.round(s.swx * DPR); s.B = [mk(s.sww * DPR + 2, H * DPR), mk(s.sww * DPR + 2, H * DPR)]; s.sf = 0; s.sk = 0; s.sq = 0; s.sT = -1e9; s.swh = H + 8 * U;
      var sheet = function (nn) { var C = mk(s.sww * DPR, s.swh * DPR), e = C[1], z, x0, y0, f, l, th, m, an, rp; e.scale(DPR, DPR);
        for (z = 0; z < nn; z++) { f = Math.pow(Math.random(), .8); y0 = f * s.swh; x0 = Math.random() * s.sww; m = (.35 + f * 1.1) * U; l = (7 + Math.random() * 24) * m; th = (.7 + Math.random() * 1.5) * m; an = .05 + Math.random() * .16;
          for (rp = -1; rp <= 1; rp++) { if (x0 + rp * s.sww < -l || x0 + rp * s.sww > s.sww + l) continue;
            e.fillStyle = 'rgba(6,18,36,' + (an * 1.3).toFixed(3) + ')'; e.beginPath(); e.ellipse(x0 + rp * s.sww, y0 + th * 1.4, l, th, 0, 0, 6.283); e.fill();
            e.fillStyle = 'rgba(122,160,190,' + an.toFixed(3) + ')'; e.beginPath(); e.ellipse(x0 + rp * s.sww + l * .12, y0, l * .75, th * .6, 0, 0, 6.283); e.fill(); } }
        return C[0]; };
      j = Math.round(2600 * s.sww * H / (900 * 800) / (port ? 1.6 : 1)); s.swA = sheet(j); s.swB = sheet(j);
      /* ---- wall, doorway, ledge (per pixel, transparent where the sea shows) ---- */
      var qf = Math.min(1, 1100 / Math.max(W, H)), fw = Math.ceil(W * qf), fh = Math.ceil(H * qf), F = mk(fw, fh), fgc = F[1], fd = fgc.createImageData(fw, fh), FD = fd.data;
      var Ecol = new Float32Array(fw), Esl = new Float32Array(fw);
      for (px = 0; px < fw; px++) { x = (px + .5) / qf; Ecol[px] = E(x); }
      for (px = 0; px < fw; px++) { var e0 = Ecol[Math.max(0, px - 2)], e1 = Ecol[Math.min(fw - 1, px + 2)]; Esl[px] = Math.sqrt(1 + Math.pow((e1 - e0) / (4 / qf), 2)); }
      var x0s = xr * .12, ksh = port ? .75 : .95;
      for (py = 0; py < fh; py++) { y = (py + .5) / qf;
        var xre = xr + (fb(y * .03, 5.5, 3) - .5) * 7 * U, xse = xsf + (fb(y * .05, 9.1, 2) - .5) * 4 * U;
        for (px = 0; px < fw; px++) { x = (px + .5) / qf; o = (py * fw + px) * 4; var ey = Ecol[px], al = 255;
          if (y >= ey) {
            /* ledge: worn sandy limestone */
            var dist = (y - ey) / Esl[px], gr = fb(x * .12, y * .12, 3), lg = fb(x * .01, y * .012, 2);
            var wp = fb(x * .03, y * .045, 3), lm = (.8 + .2 * gr + .26 * lg + .1 * (wp - .5) + .08 * (fb(x * .4, y * .4, 1) - .5)) * (.96 + .08 * (G[(px * 7 + py * 131) & 65535] - .5));
            var crk = Math.abs(fb(x * .018 + 3.1, y * .03, 3) - .5); if (crk < .006 && fb(x * .006, y * .009, 2) > .56) lm *= 1 - .14 * (1 - crk / .006);
            r = 200 * lm; g = 172 * lm; b = 138 * lm;
            var lw = (22 + 16 * fb(x * .02, 7.7, 2)) * U, lip = cl(1 - dist / lw) * cl((x - xr + 6 * U) / (26 * U));
            if (lip > 0) { var rb = fb(x * .09, y * .09, 4), rb2 = fb((x + 2) * .09, y * .09, 4) - fb((x - 2) * .09, y * .09, 4), lit = 1 + rb2 * 3.5;
              var lr = 168 * (.75 + .5 * rb) * lit, lgg = 136 * (.75 + .5 * rb) * lit, lb = 104 * (.75 + .5 * rb) * lit; lip = Math.pow(lip, .8);
              r += (lr - r) * lip; g += (lgg - g) * lip; b += (lb - b) * lip; var rim = cl(1 - dist / (3 * U)) * cl((x - xr) / (12 * U)); r *= 1 - .2 * rim; g *= 1 - .22 * rim; b *= 1 - .24 * rim; }
            if (G[(px * 17 + py * 311) & 65535] > .985) { r *= .82; g *= .8; b *= .78; }
            var sunw = .95 + .1 * cl((x - xr * .5) / W); r *= sunw; g *= sunw;
            if (y - yl < 14 * U) { var ao = 1 - .3 * Math.pow(1 - (y - yl) / (14 * U), 2) * cl((xr + 10 * U - x) / (14 * U)); r *= ao; g *= ao; b *= ao; }
            var thr = cl((x - dl + 8 * U) / (5 * U)) * cl((dr + 14 * U - x) / (5 * U)) * cl(1 - (y - yl) / (10 * U)); r += (r * .9 + 22 - r) * thr; g += (g * .9 + 20 - g) * thr; b += (b * .9 + 18 - b) * thr;
            var shl = (x0s + (y - yl) * ksh) - x, sh2 = cl(shl / (22 * U) + .5); sh2 = sh2 * sh2 * (3 - 2 * sh2);
            r *= 1 - .47 * sh2; g *= 1 - .49 * sh2; b *= 1 - .47 * sh2;
          } else if (x < xre) {
            /* red plaster wall, sun from the right */
            var shade = x < xse, mt = fb(x * .006, y * .006, 3), bp = fb(x * .2, y * .2, 2), gx = fb((x + 1.2) * .13, y * .13, 3) - fb((x - 1.2) * .13, y * .13, 3);
            var gy2 = fb(x * .13, (y + 1.2) * .13, 3) - fb(x * .13, (y - 1.2) * .13, 3), vs = fb(x * .05, y * .004, 2), fz = G[(px * 31 + py * 977) & 65535] - .5;
            var li = shade ? 1 + gx * .6 - gy2 * .25 : 1 + gx * 1.5 - gy2 * .45, base = (.86 + .26 * mt) * (.94 + .1 * vs) * li * (.9 + .2 * bp) * (1 + fz * .1);
            if (shade) { r = 90 * base; g = 29 * base; b = 24 * base; var bounce = cl(1 - (xse - x) / (40 * U)) * .12; r *= 1 + bounce; }
            else { var wl2 = .94 + .1 * (y / H) + .06 * cl((x - xse) / (xre - xse)); r = 154 * base * wl2; g = 43 * base * wl2; b = 31 * base * wl2; if (x - xse < 2.5 * U) { r *= 1.1; g *= 1.1; b *= 1.08; } }
            if (G[(px * 13 + py * 257) & 65535] > .982) { r *= .72; g *= .7; b *= .7; }
            if (yl - y < 16 * U) { var dirt = 1 - .22 * Math.pow(1 - (yl - y) / (16 * U), 1.5); r *= dirt; g *= dirt; b *= dirt; }
            /* the arched doorway */
            var inA = x > dl && x < dr && y < yl && (y > dcy || (x - dcx) * (x - dcx) + (y - dcy) * (y - dcy) < rad * rad);
            if (inA) { var fxp = (x - dl) / (dr - dl), tex = .86 + .28 * fb(x * .12, y * .12, 3);
              if (fxp < .17) { r = 40 * tex; g = 30 * tex; b = 28 * tex; }
              else { var ty = cl((y - dtop) / (yl - dtop)), dk = (.5 + .5 * Math.pow(ty, .7)) * (fxp > .9 ? .62 : 1) * (1 - .1 * fxp);
                var it = .92 + .16 * fb(x * .03, y * .02, 2); r = 200 * tex * dk * it; g = 180 * tex * dk * it; b = 154 * tex * dk * it;
                if (y > yl - 7 * U) { r = 204 * tex; g = 190 * tex; b = 172 * tex; } }
              var ein = rad - Math.sqrt((x - dcx) * (x - dcx) + Math.min(0, y - dcy) * Math.min(0, y - dcy)); if (y < dcy + rad * .3 && ein < 2.5 * U && fxp > .17) { r *= .7; g *= .7; b *= .7; } }
            else if (x > dl - 3 * U && x < dr + 3 * U && y < yl && y > dtop - 3 * U) {
              var eo = Math.sqrt((x - dcx) * (x - dcx) + Math.min(0, y - dcy) * Math.min(0, y - dcy)) - rad; if (eo < 3 * U && eo > 0 && x > dcx) { r *= .86; g *= .84; b *= .84; } }
          } else {
            /* sea side: a thin dark band of cliff face just beyond the edge */
            var de = (ey - y) / Esl[px]; if (x > xr && de < 7 * U) { var cf = 1 - de / (7 * U), ct = .8 + .4 * fb(x * .1, y * .1, 3); r = 52 * ct; g = 36 * ct; b = 32 * ct; al = 255 * Math.pow(cf, 1.6) * .8; } else al = 0;
          }
          FD[o] = r; FD[o + 1] = g; FD[o + 2] = b; FD[o + 3] = al; } }
      fgc.putImageData(fd, 0, 0); s.fg = F[0];
      /* ---- ripples and glints ---- */
      s.rm = []; for (i = 0; i < (port ? 500 : 900); i++) { y = Math.random() * H; v = y / H; var z = (.45 + .9 * v) * U; s.rm.push({ x: Math.random() * (W + 40), y: y, z: z, l: (2 + Math.random() * 6) * z, f: .3 + Math.random() * .9, p: Math.random() * 6.28 }); }
      s.gl = []; for (i = 0; i < (port ? 70 : 140); i++) { x = W * (.45 + Math.random() * .55); y = H * Math.random() * .75; if (x < xr + 10) continue; v = y / H; s.gl.push({ x: x, y: y, w: (1 + Math.random() * 3) * (.45 + .9 * v) * U, f: .5 + Math.random() * 1.5, p: Math.random() * 6.28, a: .3 + Math.random() * .5 }); }
      /* ---- the sailboat (baked, drawn with a little bob) ---- */
      s.hb = Math.min(W, H) * (port ? .14 : .11); s.bx = W * (port ? .62 : .585); s.by = H * (port ? .42 : .43);
      var hb = s.hb, sc = DPR * 2; s.bW = hb * .7; s.bH = hb;
      var Bt = mk(s.bW * sc, s.bH * 1.1 * sc), bt = Bt[1]; bt.scale(sc, sc); bt.translate(s.bW * .5, s.bH);
      bt.fillStyle = 'rgba(6,16,28,.45)'; bt.beginPath(); bt.ellipse(hb * .02, hb * .045, hb * .27, hb * .05, 0, 0, 6.283); bt.fill();
      var hg = bt.createLinearGradient(-hb * .25, 0, hb * .25, 0); hg.addColorStop(0, '#9EA4AC'); hg.addColorStop(.6, '#DCDAD4'); hg.addColorStop(1, '#EFECE4');
      bt.fillStyle = hg; bt.beginPath(); bt.moveTo(-hb * .24, -hb * .03); bt.lineTo(hb * .25, -hb * .035); bt.lineTo(hb * .22, hb * .03); bt.lineTo(-hb * .21, hb * .035); bt.closePath(); bt.fill();
      bt.fillStyle = 'rgba(60,62,70,.55)'; bt.fillRect(-hb * .12, -hb * .055, hb * .24, hb * .03);
      bt.fillStyle = 'rgba(40,44,52,.5)'; bt.fillRect(-hb * .21, hb * .012, hb * .43, hb * .012);
      var mg = bt.createLinearGradient(-hb * .2, 0, 0, 0); mg.addColorStop(0, '#B4B6BC'); mg.addColorStop(1, '#D8D6D0'); bt.fillStyle = mg;
      bt.beginPath(); bt.moveTo(-hb * .01, -hb * .98); bt.lineTo(-hb * .2, -hb * .085); bt.lineTo(-hb * .01, -hb * .075); bt.closePath(); bt.fill();
      var jg = bt.createLinearGradient(0, 0, hb * .18, 0); jg.addColorStop(0, '#F0EDE6'); jg.addColorStop(1, '#E2DED6'); bt.fillStyle = jg;
      bt.beginPath(); bt.moveTo(hb * .005, -hb * .9); bt.lineTo(hb * .17, -hb * .08); bt.lineTo(hb * .01, -hb * .07); bt.closePath(); bt.fill();
      bt.strokeStyle = 'rgba(70,70,76,.8)'; bt.lineWidth = Math.max(.6, hb * .012); bt.beginPath(); bt.moveTo(0, -hb * .99); bt.lineTo(0, -hb * .05); bt.stroke();
      s.boat = Bt[0];
      s.bRH = hb * .8; var Br = mk(s.bW * DPR, s.bRH * DPR), brq = Br[1]; brq.save(); brq.scale(1, -1); brq.drawImage(Bt[0], 0, 0, Bt[0].width, s.bH * sc, 0, -Br[0].height, Br[0].width, Br[0].height); brq.restore(); s.bR = Br[0];
      brq.globalCompositeOperation = 'source-atop'; brq.fillStyle = 'rgba(70,104,138,.5)'; brq.fillRect(0, 0, Br[0].width, Br[0].height);
      /* ---- the cat (body, head, ears baked; posed live) ---- */
      var ch = s.ch = H * (port ? .064 : .076), csc = DPR * 2;
      var catx = xr + W * (port ? .085 : .055); s.catX = catx; s.catY = E(catx) + H * (port ? .022 : .03);
      var Cb = mk(ch * csc, ch * 1.1 * csc), cb = Cb[1]; cb.scale(csc, csc); cb.translate(ch * .5, ch * 1.1);
      /* outline of the seated body, tail side to the right: neck, sloping shoulders, waist, full haunches */
      var prof = [[-.78, .135, .135], [-.7, .15, .152], [-.62, .178, .178], [-.52, .2, .196], [-.42, .208, .204], [-.32, .222, .226], [-.22, .27, .278], [-.13, .312, .32], [-.05, .315, .322], [0, .262, .268]];
      var half = function (v, sd) { for (var q = 1; q < prof.length; q++) if (v <= prof[q][0]) { var a = prof[q - 1], b = prof[q], f = (v - a[0]) / (b[0] - a[0]); f = f * f * (3 - 2 * f) * .5 + f * .5; return (a[sd] + (b[sd] - a[sd]) * f) * ch; } return prof[9][sd] * ch; };
      var fur = function (q, x, y, dx, dy, ln, c, w) { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(x + dx * ln * .5, y + dy * ln * .5 + ln * .06, x + dx * ln, y + dy * ln + ln * .2); q.stroke(); };
      var tone = function (f, a) { f = Math.max(0, Math.min(1, f)); var A = [118, 116, 136], M = [190, 180, 175], Z = [250, 238, 218], p = f < .5 ? A : M, r = f < .5 ? M : Z, k = f < .5 ? f * 2 : f * 2 - 1; return 'rgba(' + [0, 1, 2].map(function (c) { return p[c] + (r[c] - p[c]) * k | 0; }).join(',') + ',' + a.toFixed(2) + ')'; };
      var soft = function (q, x, y, rx, ry, rot, c, a) { q.save(); q.translate(x, y); q.rotate(rot); q.scale(rx, ry); var g = q.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(' + c + ',' + a + ')'); g.addColorStop(.5, 'rgba(' + c + ',' + (a * .5).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + c + ',0)'); q.fillStyle = g; q.beginPath(); q.arc(0, 0, 1, 0, 6.283); q.fill(); q.restore(); };
      var fg2 = cb.createLinearGradient(-ch * .3, 0, ch * .3, 0); fg2.addColorStop(0, '#7F7D90'); fg2.addColorStop(.34, '#A6A0A6'); fg2.addColorStop(.62, '#D3C7BB'); fg2.addColorStop(1, '#F6E9D3');
      cb.fillStyle = fg2; cb.beginPath(); for (i = 0; i <= 40; i++) { v = -.78 + i / 40 * .78; cb.lineTo(-half(v, 1), v * ch); } for (i = 40; i >= 0; i--) { v = -.78 + i / 40 * .78; cb.lineTo(half(v, 2), v * ch); } cb.closePath(); cb.fill();
      cb.globalCompositeOperation = 'source-atop';
      soft(cb, ch * .17, -ch * .15, ch * .17, ch * .2, -.25, '255,246,228', .55); soft(cb, ch * .1, -ch * .52, ch * .13, ch * .2, .2, '255,246,228', .4);   /* lit haunch and shoulder */
      soft(cb, -ch * .19, -ch * .13, ch * .15, ch * .17, .25, '196,192,204', .5); soft(cb, -ch * .1, -ch * .54, ch * .09, ch * .15, -.2, '204,198,204', .45);
      soft(cb, ch * .03, -ch * .02, ch * .1, ch * .24, 0, '82,76,96', .5); soft(cb, -ch * .02, -ch * .32, ch * .1, ch * .2, 0, '120,114,130', .2);   /* cool hollow between the haunches */
      soft(cb, 0, -ch * .74, ch * .2, ch * .11, 0, '86,82,100', .55); soft(cb, 0, ch * .01, ch * .36, ch * .1, 0, '104,76,60', .6);   /* under the head, and warm bounce from the stone */
      for (i = 0; i < 900; i++) { v = -Math.random() * .75; var sx = Math.random() * 2 - 1; x = sx < 0 ? sx * half(v, 1) : sx * half(v, 2); fur(cb, x, v * ch, sx * .35, 1, ch * (.018 + Math.random() * .03), tone(.46 + sx * .42 + (Math.random() - .5) * .34, .2), ch * .007); }
      soft(cb, -ch * .2, -ch * .36, ch * .13, ch * .34, .08, '84,86,116', .5); soft(cb, ch * .02, -ch * .13, ch * .07, ch * .16, 0, '96,84,96', .3); soft(cb, ch * .24, -ch * .24, ch * .07, ch * .24, -.2, '255,234,196', .6);
      cb.globalCompositeOperation = 'source-over';
      for (i = 0; i < 420; i++) { v = -.74 + Math.random() * .73; j = i % 2; x = (j ? 1 : -1) * (half(v, j + 1) - ch * .012); fur(cb, x, v * ch, (j ? 1 : -1) * (.5 + Math.random() * .3), .8, ch * (.014 + Math.random() * .016), tone(j ? .8 + Math.random() * .2 : .05 + Math.random() * .3, .5), ch * .007); }
      s.cbody = Cb[0];
      var Ch = mk(ch * .4 * csc, ch * .36 * csc), chh = Ch[1]; chh.scale(csc, csc); chh.translate(ch * .2, ch * .19);
      var hrad = function (a) { return ch * (.142 + .022 * Math.pow(Math.abs(Math.cos(a - (Math.cos(a) > 0 ? .5 : -.5))), 6)); };   /* fuller at the cheeks */
      var hgd = chh.createLinearGradient(-ch * .16, 0, ch * .16, -ch * .03); hgd.addColorStop(0, '#828092'); hgd.addColorStop(.36, '#B0A9AC'); hgd.addColorStop(.65, '#DACEC1'); hgd.addColorStop(1, '#F8EBD5');
      chh.fillStyle = hgd; chh.beginPath(); for (i = 0; i < 48; i++) { a = i / 48 * 6.283; chh.lineTo(Math.cos(a) * hrad(a), Math.sin(a) * hrad(a) * .92); } chh.closePath(); chh.fill();
      chh.globalCompositeOperation = 'source-atop'; soft(chh, ch * .07, -ch * .06, ch * .1, ch * .1, 0, '255,248,232', .5); soft(chh, -ch * .02, ch * .13, ch * .2, ch * .1, 0, '92,88,106', .5); soft(chh, -ch * .005, -ch * .11, ch * .045, ch * .08, 0, '140,134,146', .3);
      for (i = 0; i < 420; i++) { a = Math.random() * 6.283; r = Math.sqrt(Math.random()) * .95; x = Math.cos(a) * hrad(a) * r; y = Math.sin(a) * hrad(a) * .92 * r; fur(chh, x, y, x / ch * 3, .9, ch * (.014 + Math.random() * .02), tone(.47 + x / ch * 2.8 + (Math.random() - .5) * .34, .2), ch * .006); }
      soft(chh, -ch * .11, ch * .02, ch * .08, ch * .14, 0, '84,86,116', .46);
      chh.globalCompositeOperation = 'source-over';
      for (i = 0; i < 230; i++) { a = Math.random() * 6.283; r = hrad(a) - ch * .01; fur(chh, Math.cos(a) * r, Math.sin(a) * r * .92, Math.cos(a) * .8, Math.sin(a) * .5 + .3, ch * (.012 + Math.random() * .013), tone(.5 + Math.cos(a) * .45 + (Math.random() - .5) * .2, .5), ch * .006); }
      s.chead = Ch[0];
      var ear = function (lit) { var Ce = mk(ch * .16 * csc, ch * .2 * csc), ce = Ce[1], q, x, y; ce.scale(csc, csc); ce.translate(ch * .08, ch * .16);
        q = ce.createLinearGradient(-ch * .06, 0, ch * .06, 0); q.addColorStop(0, lit ? '#CFC5BC' : '#8E8B99'); q.addColorStop(1, lit ? '#F6EAD8' : '#C2BAB8');
        var tip = lit ? ch * .018 : -ch * .018; ce.fillStyle = q; ce.beginPath(); ce.moveTo(-ch * .066, ch * .03); ce.quadraticCurveTo(-ch * .046 + tip * .4, -ch * .07, tip - ch * .008, -ch * .122); ce.quadraticCurveTo(tip, -ch * .132, tip + ch * .008, -ch * .122); ce.quadraticCurveTo(ch * .046 + tip * .4, -ch * .07, ch * .066, ch * .03); ce.closePath(); ce.fill();
        ce.globalCompositeOperation = 'source-atop'; soft(ce, tip * .5, ch * .03, ch * .06, ch * .07, 0, '110,104,120', .45); for (q = 0; q < 90; q++) { x = (Math.random() - .5) * ch * .12; y = ch * (.02 - Math.random() * .13); fur(ce, x, y, 0, -1, ch * .02, tone((lit ? .75 : .3) + (Math.random() - .5) * .5, .25), ch * .006); }
        return Ce[0]; };
      s.cearL = ear(false); s.cearR = ear(true);
      s.tailG = ['#A9A0A2', '#CFC4BB', '#E4D9CB', 'rgba(248,238,222,.7)'];
      /* soft shadow: tight and dark where the cat meets the stone, long and pale away from the sun */
      var Cs = mk(ch * 1.7 * csc * .5, ch * .34 * csc * .5), cs = Cs[1]; cs.scale(csc * .5, csc * .5); cs.translate(ch, ch * .2);
      soft(cs, -ch * .36, -ch * .01, ch * .6, ch * .11, -.05, '58,38,32', .5); soft(cs, 0, 0, ch * .42, ch * .085, 0, '46,30,26', .75); soft(cs, 0, ch * .005, ch * .32, ch * .04, 0, '30,20,18', .7);
      s.csh = Cs[0];
      /* ---- grass tuft ---- */
      s.tf = []; var tbx = xr + 3 * U, tby = E(xr + 3 * U) + 3 * U;
      for (i = 0; i < 11; i++) s.tf.push({ x: tbx + (Math.random() - .3) * 10 * U, y: tby + Math.random() * 2 * U, h: (8 + Math.random() * 16) * U, l: (Math.random() - .5) * .6, w: .12 + Math.random() * .1, p: Math.random() * 6.28, wd: (.8 + Math.random() * .7) * U, c: Math.random() < .5 ? 'rgba(170,146,88,.9)' : 'rgba(118,104,62,.9)' });
      /* ---- gulls ---- */
      s.gu = [{ v: 26 * U + 6, o: .05, y: H * .22, dy: H * .08, s: 9 * U, f: 4.4, p: 1 }];
      /* ---- grain ---- */
      var Gc = mk(128, 128), gg = Gc[1], gd = gg.createImageData(128, 128);
      for (i = 0; i < 16384; i++) { var gv = Math.random() < .5 ? 0 : 255; gd.data[i * 4] = gv; gd.data[i * 4 + 1] = gv; gd.data[i * 4 + 2] = gv; gd.data[i * 4 + 3] = Math.random() * 13; }
      gg.putImageData(gd, 0, 0); s.grain = gg.createPattern(Gc[0], 'repeat');
    } }
