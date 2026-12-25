    { name: 'stone house by the sea', snd: ['lapping', 'crickets', 'wind'], draw: function (t, dt) {
      var s = this.s || (this.s = {}), key = W + 'x' + H + 'x' + DPR, i, c, x, y, a, T = t * speed;
      if (s.key !== key) { this.build(s); s.key = key; }
      var gust = (.55 * Math.sin(T * .31) + .3 * Math.sin(T * .83 + 1.1) + .15 * Math.sin(T * 1.9 + .6)) * (.6 + .4 * Math.sin(T * .09 + 1));
      cx.drawImage(s.bg, 0, 0, W, H);
      /* first stars of the evening */
      for (i = 0; i < s.st.length; i++) { c = s.st[i]; a = c.a * (.55 + .45 * Math.sin(T * c.f + c.p)); cx.fillStyle = 'rgba(226,230,240,' + a.toFixed(3) + ')'; cx.fillRect(c.x, c.y, c.r, c.r); }
      /* the moon, still rising */
      var mx = s.mx, my = s.my + s.mr * 1.4 * Math.exp(-T / 260);
      cx.globalAlpha = .9; cx.drawImage(s.halo, mx - s.mr * 4, my - s.mr * 4, s.mr * 8, s.mr * 8); cx.globalAlpha = 1;
      cx.drawImage(s.moon, mx - s.mr - 2, my - s.mr - 2, s.mr * 2 + 4, s.mr * 2 + 4);
      /* dusk clouds, high and soft, crossing in front of the moon; evenly spaced so one is always in view */
      for (i = 0; i < s.ck.length; i++) { c = s.ck[i]; x = ((c.x + T * c.v) % c.sp) - c.w; if (x > W) continue; cx.globalAlpha = c.a; cx.drawImage(c.c, x, c.y, c.w, c.h); }
      /* thin dusk clouds drifting low */
      for (i = 0; i < s.cl.length; i++) { c = s.cl[i]; var span = W + c.w * 2; x = ((c.x * span + T * c.v) % span) - c.w; cx.globalAlpha = c.a; cx.drawImage(c.c, x, c.y, c.w, c.h); }
      cx.globalAlpha = 1;
      /* the olive tree behind the terrace */
      c = s.tree; cx.drawImage(c.c, c.x + gust * 1.3 * s.u, c.y + Math.abs(gust) * .3, c.w, c.h);
      /* the white sloop at anchor, bobbing */
      var b = s.boat, by = b.y + Math.sin(T * .62) * .9 * s.u, rot = Math.sin(T * .47 + 1) * .014;
      cx.save(); cx.translate(b.x, by); cx.rotate(rot); cx.drawImage(b.c, -b.ax, -b.ay, b.w, b.h); cx.restore();
      /* house, terrace and quay */
      cx.drawImage(s.fg, 0, 0, W, s.wl);
      /* the warm lamp inside the window */
      var wn = s.win, fl = .8 + .1 * Math.sin(T * 1.7) + .06 * Math.sin(T * 4.3 + 1) + .04 * Math.sin(T * 9.1);
      cx.fillStyle = 'rgba(196,140,78,' + (.22 * fl).toFixed(3) + ')'; cx.fillRect(wn.x, wn.y, wn.w, wn.h);
      /* the mirror: reflection broken into slow ripples */
      var j, rf = s.rf, rh = H - s.wl, st = 3;
      for (y = 0; y < rh; y += st) { var hh = Math.min(st, rh - y), A = (.25 + Math.min(.55, y / rh) * 2.6) * s.u, j = s.jt[(y / st) % 512 | 0], dx = Math.sin(y * .09 / s.u + T * .8) * A + Math.sin(y * .031 / s.u - T * .45) * A * .7 + Math.sin(T * j.f + j.p) * j.k * (.4 + Math.min(.45, y / rh) * 5) * s.u; cx.drawImage(rf.c, 0, y * DPR, rf.c.width, hh * DPR, dx, s.wl + y, rf.w, hh); }
      var br = s.brf; for (y = 0; y < br.h; y += 2) { var h2 = Math.min(2, br.h - y), d2 = Math.sin(y * .22 / s.u + T * 1.2) * (.3 + y / br.h * 2.2) * s.u + Math.sin(T * s.jt[y + 40].f + s.jt[y + 40].p) * s.jt[y + 40].k * (.4 + y / br.h * 4) * s.u; cx.drawImage(br.c, 0, y * DPR, br.c.width, h2 * DPR, b.x - b.ax + d2, by + b.wd + y, br.w, h2); }
      /* soft ripple lines catching the sky */
      for (i = 0; i < s.rp.length; i++) {
        c = s.rp[i]; a = Math.sin(T * c.f + c.p); if (a < .05) continue; x = (((c.x + T * c.v) % (W + c.w)) + W + c.w) % (W + c.w) - c.w * .5;
        cx.fillStyle = 'rgba(132,158,204,' + (a * c.a).toFixed(3) + ')'; cx.fillRect(x, c.y, c.w, c.t);
        cx.fillStyle = 'rgba(10,20,44,' + (a * c.a * .8).toFixed(3) + ')'; cx.fillRect(x + c.w * .1, c.y + c.t, c.w * .8, c.t);
      }
      /* the moon on the water: thin strips that sway and break, brightest near the horizon */
      for (i = 0; i < s.gl.length; i++) {
        c = s.gl[i]; a = Math.sin(T * c.f + c.p); if (a < .1) continue; a = a * c.a * (1.15 - c.r * .75);
        y = s.hy + 3 + (H - s.hy) * c.r; var spr = (2 + (y - s.hy) * .05) * s.u; x = mx + c.o * spr + Math.sin(T * .55 + c.p) * spr * .35;
        cx.fillStyle = 'rgba(232,206,176,' + a.toFixed(3) + ')'; cx.fillRect(x - c.w / 2, y, c.w, c.r > .45 ? 1.6 : 1);
      }
      /* a pine bough over everything, swaying */
      for (i = 0; i < s.pine.length; i++) { c = s.pine[i]; var ang = gust * c.amp + Math.sin(T * (.7 + i * .5) + i) * c.amp * .25; cx.save(); cx.translate(c.px, c.py); cx.rotate(ang); cx.drawImage(c.c, -c.px, -c.py, c.w, c.h); cx.restore(); }
      /* fine film grain */
      cx.save(); cx.translate(-Math.random() * 128, -Math.random() * 128); cx.fillStyle = cx.createPattern(s.gt, 'repeat'); cx.fillRect(0, 0, W + 128, H + 128); cx.restore();
    }, build: function (s) {
      var P = W < H, i, j, k, x, y, a, r, n, c, f, g;
      function mk(w, h) { var e = document.createElement('canvas'); e.width = Math.max(1, Math.ceil(w * DPR)); e.height = Math.max(1, Math.ceil(h * DPR)); var gg = e.getContext('2d'); gg.setTransform(DPR, 0, 0, DPR, 0, 0); return { c: e, g: gg, w: w, h: h }; }
      function ramp(st, v) { v = Math.max(0, Math.min(.999, v)) * (st.length - 1); var i0 = Math.floor(v), uu = v - i0, A = st[i0], Bq = st[i0 + 1]; return 'rgb(' + ((A[0] + (Bq[0] - A[0]) * uu) | 0) + ',' + ((A[1] + (Bq[1] - A[1]) * uu) | 0) + ',' + ((A[2] + (Bq[2] - A[2]) * uu) | 0) + ')'; }
      var hy = Math.round(P ? H * .5 : H * .52), hw = P ? W * .33 : Math.min(W * .13, H * .22), u = hw / 166, qh = hw * .14, wl = Math.round(hy + (P ? H * .07 : H * .075));
      var tx0 = P ? W * .1 : W * .2, tx1 = tx0 + hw, sw = hw * .17, yb = wl - qh, yt = yb - hw * 1.25, yp = yt - hw * .42, hxm = tx0 + hw / 2, qx1 = P ? W * .68 : W * .52;
      s.hy = hy; s.wl = wl; s.u = u;
      /* sky and still water */
      var B = mk(W, H); g = B.g; s.bg = B.c;
      var sg = g.createLinearGradient(0, 0, 0, hy); sg.addColorStop(0, '#182B4F'); sg.addColorStop(.55, '#284473'); sg.addColorStop(1, '#4B6693'); g.fillStyle = sg; g.fillRect(0, 0, W, hy + 1);
      var hz = g.createRadialGradient(0, hy, 0, 0, hy, W * (P ? 1.1 : .7)); hz.addColorStop(0, 'rgba(206,168,158,.16)'); hz.addColorStop(1, 'rgba(206,168,158,0)'); g.fillStyle = hz; g.fillRect(0, 0, W, hy);
      var wg = g.createLinearGradient(0, hy, 0, H); wg.addColorStop(0, '#34507F'); wg.addColorStop(.25, '#26406C'); wg.addColorStop(1, '#14254A'); g.fillStyle = wg; g.fillRect(0, hy, W, H - hy);
      g.fillStyle = 'rgba(16,28,56,.55)'; g.fillRect(0, hy, W, 1);
      for (i = 0; i < W * (H - hy) / 60; i++) { y = hy + Math.pow(Math.random(), 1.6) * (H - hy); g.fillStyle = Math.random() < .5 ? 'rgba(10,20,44,.08)' : 'rgba(120,146,190,.05)'; g.fillRect(R(0, W), y, R(8, 40) * (1 + (y - hy) / (H - hy) * 2), 1); }
      /* stone helpers */
      function blocks(e, x0, y0, x1, y1, rh, base, vr, lit) {
        e.fillStyle = 'rgb(' + (base[0] * .62 | 0) + ',' + (base[1] * .62 | 0) + ',' + (base[2] * .64 | 0) + ')'; e.fillRect(x0, y0, x1 - x0, y1 - y0);
        for (var yy = y0; yy < y1; ) {
          var rwh = rh * R(.7, 1.25), xx = x0 - R(0, rh * 2);
          while (xx < x1) { var bw = rh * R(1.1, 3.2), dv = R(-vr, vr); e.fillStyle = 'rgb(' + (base[0] + dv | 0) + ',' + (base[1] + dv * .95 | 0) + ',' + (base[2] + dv * .9 | 0) + ')'; e.fillRect(xx + .6, yy + .6, bw - 1.2, rwh - 1.2);
            e.fillStyle = 'rgba(255,240,226,' + (.22 * lit).toFixed(3) + ')'; e.fillRect(xx + .6, yy + .6, bw - 1.2, 1); e.fillRect(xx + .6, yy + .6, 1, rwh - 1.2);
            e.fillStyle = 'rgba(14,16,34,.3)'; e.fillRect(xx + .6, yy + rwh - 1.6, bw - 1.2, 1);
            for (var q = 0; q < bw * rwh / 18; q++) { e.fillStyle = Math.random() < .5 ? 'rgba(30,30,44,.12)' : 'rgba(250,240,228,.1)'; e.fillRect(xx + R(0, bw), yy + R(0, rwh), R(.6, 1.8), R(.6, 1.4)); }
            xx += bw; }
          yy += rwh;
        }
      }
      function speck(e, x0, y0, w, h, nn, dk, lt) { for (var q = 0; q < nn; q++) { e.fillStyle = Math.random() < .5 ? dk : lt; e.fillRect(x0 + R(0, w), y0 + R(0, h), R(.6, 2.2), R(.6, 1.6)); } }
      /* foreground: everything standing on the water line */
      var F = mk(W, wl); g = F.g; s.fg = F.c;
      var tyT = yb - hw * .52;
      /* terrace wall and a small annex with an arched door */
      g.save(); g.beginPath(); g.rect(-2, tyT, tx0 + 3, wl - tyT); g.clip(); blocks(g, -2, tyT, tx0 + 2, wl, 6 * u, [164, 152, 142], 20, .6); g.restore();
      var ax0 = tx0 - hw * .38, ayT = tyT - hw * .3;
      if (ax0 > -hw * .2) {
        g.fillStyle = '#B9AA98'; g.fillRect(ax0, ayT, tx0 - ax0, tyT - ayT + 1); speck(g, ax0, ayT, tx0 - ax0, tyT - ayT, 300 * u, 'rgba(60,50,50,.14)', 'rgba(250,240,226,.14)');
        var al = g.createLinearGradient(ax0, 0, tx0, 0); al.addColorStop(0, 'rgba(255,236,220,.08)'); al.addColorStop(1, 'rgba(30,34,60,.18)'); g.fillStyle = al; g.fillRect(ax0, ayT, tx0 - ax0, tyT - ayT);
        var ar = hw * .06, axc = ax0 + (tx0 - ax0) * .42; g.fillStyle = '#2A1E1C'; g.beginPath(); g.moveTo(axc - ar, tyT); g.lineTo(axc - ar, ayT + hw * .14); g.arc(axc, ayT + hw * .14, ar, Math.PI, 0); g.lineTo(axc + ar, tyT); g.closePath(); g.fill();
        g.fillStyle = 'rgba(90,40,30,.6)'; g.fillRect(axc - ar * .8, ayT + hw * .16, ar * 1.6, tyT - ayT - hw * .16);
        g.fillStyle = '#CBBDAB'; g.fillRect(ax0 - 2 * u, ayT - 2.5 * u, tx0 - ax0 + 2 * u, 3 * u);
      }
      /* ivy hanging over the terrace edge */
      for (k = 0; k < 26 * Math.max(.5, tx0 / (hw * 1.5)); k++) { var ivx = R(-4, tx0), ivd = Math.pow(Math.random(), 1.5) * hw * .3, ivw = R(4, 12) * u; for (i = 0; i < 40 + ivd * 2; i++) { var fy2 = Math.random(); x = ivx + R(-ivw, ivw) * (1 - fy2 * .5); y = tyT - 2 * u + fy2 * ivd; g.fillStyle = Math.random() < .06 ? '#6E3A28' : ['#28331F', '#34402A', '#46512F', '#1E281A'][i % 4]; g.beginPath(); g.ellipse(x, y, R(1, 2.2) * u, R(.8, 1.5) * u, R(-1, 1), 0, 6.283); g.fill(); } }
      /* rocky base along the water */
      var rks = []; for (i = 0; i < 170; i++) rks.push(wl - Math.pow(Math.random(), .8) * qh * 1.5); rks.sort(function (p1, p2) { return p1 - p2; });
      /* dark stone behind the rocks, so no water can show between them */
      g.fillStyle = '#4A4A5A'; g.beginPath(); g.moveTo(-12, wl + 1); g.lineTo(-12, wl - qh * 1.5); for (x = 0; x <= tx1 + sw; x += 7 * u) g.lineTo(x, wl - qh * R(1.35, 1.55)); g.lineTo(tx1 + sw + 2, wl + 1); g.closePath(); g.fill();
      for (i = 0; i < rks.length; i++) {
        x = R(-10, tx1 + sw + 6); var rw = hw * R(.025, .08), rh2 = rw * R(.4, .9), y0 = rks[i];
        g.beginPath(); var np = 5 + (i % 3); for (j = 0; j < np; j++) { a = Math.PI * (1 + j / (np - 1)) + R(-.2, .2); g.lineTo(x + Math.cos(a) * rw * R(.7, 1.1), y0 + Math.sin(a) * rh2 * R(.6, 1.15)); } g.lineTo(x + rw, wl + 1); g.lineTo(x - rw, wl + 1); g.closePath();
        var rg = g.createLinearGradient(x - rw * .7, y0 - rh2, x + rw * .6, y0 + rh2 * .3), lt2 = R(.85, 1.05); rg.addColorStop(0, 'rgb(' + (196 * lt2 | 0) + ',' + (182 * lt2 | 0) + ',' + (166 * lt2 | 0) + ')'); rg.addColorStop(.55, '#8E8580'); rg.addColorStop(1, '#4A4A5A'); g.fillStyle = rg; g.fill();
        g.strokeStyle = 'rgba(30,30,46,.3)'; g.lineWidth = .7; g.stroke();
      }
      g.fillStyle = 'rgba(30,34,52,.5)'; g.fillRect(-2, wl - 1.5 * u, qx1 + 4, 1.5 * u);
      /* the tower: plastered stone, lit softly from the west */
      g.save(); g.beginPath(); g.moveTo(tx0, yb); g.lineTo(tx0, yt); g.lineTo(hxm, yp); g.lineTo(tx1, yt); g.lineTo(tx1, yb); g.closePath(); g.clip();
      var fw = g.createLinearGradient(tx0, yp, tx1, yb); fw.addColorStop(0, '#D4C6B4'); fw.addColorStop(.6, '#C4B5A3'); fw.addColorStop(1, '#A69889'); g.fillStyle = fw; g.fillRect(tx0, yp, hw, yb - yp);
      for (i = 0; i < 4; i++) { var pxc = R(tx0 + hw * .1, tx1 - hw * .1), pyc = R(yt, yb - hw * .15), prx = hw * R(.08, .16); g.save(); g.beginPath(); for (j = 0; j < 7; j++) { var ccx2 = pxc + R(-1, 1) * prx, ccy2 = pyc + R(-.6, .6) * prx; g.moveTo(ccx2 + prx * .45, ccy2); g.arc(ccx2, ccy2, prx * R(.25, .5), 0, 6.283); } g.clip(); blocks(g, pxc - prx * 2, pyc - prx * 1.4, pxc + prx * 2, pyc + prx * 1.4, 5.5 * u, [184, 170, 156], 9, .45); g.fillStyle = 'rgba(200,186,170,.35)'; g.fillRect(pxc - prx * 2, pyc - prx * 1.4, prx * 4, prx * 2.8); g.restore(); }
      for (i = 0; i < hw * hw * .06; i++) { x = R(tx0, tx1); y = R(yp, yb); var ex = R(1, 5) * u, ey = ex * R(.4, 1); g.fillStyle = 'rgba(90,80,84,' + R(.04, .1).toFixed(3) + ')'; g.beginPath(); g.ellipse(x + .7, y + .7, ex, ey, 0, 0, 6.283); g.fill(); g.fillStyle = 'rgba(250,238,222,' + R(.05, .14).toFixed(3) + ')'; g.beginPath(); g.ellipse(x - .5, y - .5, ex * .85, ey * .85, 0, 0, 6.283); g.fill(); }
      speck(g, tx0, yp, hw, yb - yp, hw * hw * .12, 'rgba(60,54,60,.12)', 'rgba(255,246,232,.12)');
      for (y = yb; y > yt; ) { var qhh = hw * R(.07, .1), qw = hw * (Math.round((yb - y) / qhh) % 2 ? .12 : .2); g.fillStyle = '#D6CAB8'; g.fillRect(tx0, y - qhh + .6, qw, qhh - 1.2); g.fillStyle = 'rgba(40,36,50,.28)'; g.fillRect(tx0, y - 1.2, qw, 1); g.fillRect(tx0 + qw - 1, y - qhh, 1, qhh); y -= qhh; }
      var dmp = g.createLinearGradient(0, yb - hw * .3, 0, yb); dmp.addColorStop(0, 'rgba(70,66,70,0)'); dmp.addColorStop(1, 'rgba(70,66,70,.32)'); g.fillStyle = dmp; g.fillRect(tx0, yb - hw * .3, hw, hw * .3);
      g.restore();
      /* shaded side wall, roof edge and coping */
      g.beginPath(); g.moveTo(tx1, yb); g.lineTo(tx1, yt); g.lineTo(tx1 + sw, yt + sw * .14); g.lineTo(tx1 + sw, yb - sw * .04); g.closePath(); g.fillStyle = '#6C7189'; g.fill();
      g.save(); g.clip(); blocks(g, tx1, yt, tx1 + sw, yb, 6 * u, [104, 108, 132], 9, .25); g.fillStyle = 'rgba(70,76,104,.45)'; g.fillRect(tx1, yt, sw, yb - yt); g.restore();
      g.beginPath(); g.moveTo(hxm, yp); g.lineTo(tx1, yt); g.lineTo(tx1 + sw, yt + sw * .14); g.lineTo(hxm + sw, yp + sw * .12); g.closePath(); g.fillStyle = '#5D6077'; g.fill();
      g.strokeStyle = '#DED2C0'; g.lineWidth = 3.2 * u; g.lineJoin = 'round'; g.beginPath(); g.moveTo(tx0 - 2 * u, yt + 1.5 * u); g.lineTo(hxm, yp - 1.5 * u); g.lineTo(tx1 + 2 * u, yt + 1.5 * u); g.stroke();
      g.strokeStyle = 'rgba(40,38,60,.35)'; g.lineWidth = 1.2 * u; g.beginPath(); g.moveTo(tx0, yt + 4 * u); g.lineTo(hxm, yp + 2.2 * u); g.lineTo(tx1, yt + 4 * u); g.stroke();
      /* chimney on the west slope */
      var cw2 = hw * .11, cxl = tx0 + hw * .13, cyb = yt - (cxl + cw2 - tx0) / (hw / 2) * (yt - yp) + 2, cyt = yp - hw * .2;
      g.fillStyle = '#CFC1AE'; g.fillRect(cxl, cyt, cw2, cyb - cyt); g.fillStyle = '#7A7C92'; g.fillRect(cxl + cw2, cyt + 1, cw2 * .32, cyb - cyt - 1);
      speck(g, cxl, cyt, cw2, cyb - cyt, 60 * u, 'rgba(60,54,60,.16)', 'rgba(255,246,232,.14)');
      g.fillStyle = '#D9CDBA'; g.fillRect(cxl - 2 * u, cyt - 3 * u, cw2 * 1.32 + 4 * u, 3 * u); g.fillStyle = '#2A2630'; g.fillRect(cxl + cw2 * .25, cyt - 7 * u, cw2 * .5, 4 * u); g.fillStyle = '#C6B8A6'; g.fillRect(cxl + cw2 * .15, cyt - 8.5 * u, cw2 * .7, 1.8 * u);
      /* the window with a stone sill on little corbels */
      var ww = hw * .15, whh = hw * .21, wx = hxm - ww / 2, wy = yb - hw * .95;
      g.fillStyle = '#DACDBB'; g.fillRect(wx - 3 * u, wy - 3 * u, ww + 6 * u, whh + 6 * u); g.fillStyle = '#2E2220'; g.fillRect(wx, wy, ww, whh);
      var wgl = g.createLinearGradient(0, wy, 0, wy + whh); wgl.addColorStop(0, '#6A4A30'); wgl.addColorStop(1, '#3A2820'); g.fillStyle = wgl; g.fillRect(wx + 1.5 * u, wy + 1.5 * u, ww - 3 * u, whh - 3 * u);
      g.fillStyle = '#2A1E1A'; g.fillRect(hxm - .8 * u, wy, 1.6 * u, whh); g.fillRect(wx, wy + whh * .45, ww, 1.6 * u); g.fillRect(wx, wy + whh * .2, ww, 1 * u); g.fillRect(wx, wy + whh * .72, ww, 1 * u);
      g.fillStyle = 'rgba(16,16,30,.4)'; g.fillRect(wx, wy, 2 * u, whh);
      s.win = { x: wx + 1.5 * u, y: wy + 1.5 * u, w: ww - 3 * u, h: whh - 3 * u };
      g.fillStyle = '#DED2C0'; g.fillRect(wx - 5 * u, wy + whh + 2 * u, ww + 10 * u, 3 * u); g.fillStyle = 'rgba(30,30,50,.4)'; g.fillRect(wx - 5 * u, wy + whh + 5 * u, ww + 10 * u, 1.5 * u);
      g.fillStyle = '#CEC1AE'; for (i = 0; i < 3; i++) g.fillRect(wx - 2 * u + i * (ww / 2 + 2 * u) - (i === 2 ? 2 * u : 0), wy + whh + 5 * u, 3 * u, 4 * u);
      /* the red door, two worn steps */
      var dw = hw * .17, dh = hw * .36, dx = hxm - dw / 2;
      g.fillStyle = '#D8CBB8'; g.fillRect(dx - 3.5 * u, yb - dh - 4 * u, dw + 7 * u, dh + 4 * u);
      var dg = g.createLinearGradient(dx, 0, dx + dw, 0); dg.addColorStop(0, '#8E3A28'); dg.addColorStop(1, '#6E2A1E'); g.fillStyle = dg; g.fillRect(dx, yb - dh, dw, dh);
      for (i = 1; i < 5; i++) { g.fillStyle = 'rgba(30,8,6,.35)'; g.fillRect(dx + dw * i / 5, yb - dh, .8 * u, dh); }
      for (i = 0; i < 18; i++) { g.fillStyle = Math.random() < .6 ? 'rgba(40,10,8,.18)' : 'rgba(220,130,100,.1)'; g.fillRect(dx + R(0, dw), yb - dh + R(0, dh), .6, R(4, 14) * u); }
      g.fillStyle = 'rgba(20,10,20,.45)'; g.fillRect(dx, yb - dh, dw * .14, dh); g.fillRect(dx, yb - dh, dw, 2 * u);
      g.fillStyle = '#1E1616'; g.fillRect(dx + dw * .78, yb - dh * .5, 1.4 * u, 1.4 * u);
      /* the quay running out into the water */
      var qx0 = tx1 - hw * .05;
      g.save(); g.beginPath(); g.rect(qx0, wl - qh, qx1 - qx0, qh); g.clip(); blocks(g, qx0, wl - qh * .72, qx1, wl, qh * .36, [168, 156, 144], 14, .9); g.restore();
      var qt = g.createLinearGradient(0, wl - qh, 0, wl - qh * .72); qt.addColorStop(0, '#D6C8B4'); qt.addColorStop(1, '#B7A894'); g.fillStyle = qt; g.fillRect(qx0, wl - qh, qx1 - qx0, qh * .28);
      speck(g, qx0, wl - qh, qx1 - qx0, qh * .28, (qx1 - qx0) * .8, 'rgba(70,60,60,.16)', 'rgba(255,246,232,.16)');
      g.fillStyle = 'rgba(30,30,50,.35)'; g.fillRect(qx0, wl - qh * .74, qx1 - qx0, 1.2 * u);
      g.fillStyle = '#5F6178'; g.beginPath(); g.moveTo(qx1, wl - qh); g.lineTo(qx1 + qh * .45, wl - qh * 1.04); g.lineTo(qx1 + qh * .45, wl - qh * .06); g.lineTo(qx1, wl); g.closePath(); g.fill();
      /* the end face carries the same courses round the corner, in shade */
      (function () {
        var ew = qh * .45, r, c, y0 = wl - qh * .72, rh = qh * .36, sl = function (f, y) { return y - (y - (wl - qh)) * .02 * f - f * qh * (y < y0 ? .04 : .05); };
        g.save(); g.beginPath(); g.moveTo(qx1, wl - qh); g.lineTo(qx1 + ew, wl - qh * 1.04); g.lineTo(qx1 + ew, wl - qh * .06); g.lineTo(qx1, wl); g.closePath(); g.clip();
        g.fillStyle = 'rgba(150,146,158,.34)'; g.beginPath(); g.moveTo(qx1, wl - qh); g.lineTo(qx1 + ew, wl - qh * 1.04); g.lineTo(qx1 + ew, sl(1, y0)); g.lineTo(qx1, y0); g.fill();
        g.fillStyle = '#34364C'; g.beginPath(); g.moveTo(qx1, y0); g.lineTo(qx1 + ew, sl(1, y0)); g.lineTo(qx1 + ew, wl); g.lineTo(qx1, wl); g.fill();
        for (r = 0; r < 2; r++) { var ya = y0 + r * rh, js = r ? [0, .34, 1] : [0, .62, 1];
          for (c = 0; c < 2; c++) { var a = js[c], b = js[c + 1], v = R(-9, 9) | 0; g.fillStyle = 'rgb(' + (112 + v) + ',' + (111 + v) + ',' + (128 + v) + ')'; g.beginPath(); g.moveTo(qx1 + ew * a + .8, sl(a, ya) + 1); g.lineTo(qx1 + ew * b - .8, sl(b, ya) + 1); g.lineTo(qx1 + ew * b - .5, sl(b, ya + rh) - .5); g.lineTo(qx1 + ew * a + .7, sl(a, ya + rh) - .5); g.closePath(); g.fill();
            g.strokeStyle = 'rgba(190,184,196,.22)'; g.lineWidth = .8; g.beginPath(); g.moveTo(qx1 + ew * a + .7, sl(a, ya) + 1.2); g.lineTo(qx1 + ew * b - .5, sl(b, ya) + 1.2); g.stroke(); } }
        g.restore(); speck(g, qx1 + 1, wl - qh * .98, ew - 2, qh * .9, ew * qh / 9, 'rgba(24,26,46,.16)', 'rgba(210,204,214,.12)');
      })();
      var wet = g.createLinearGradient(0, wl - qh * .3, 0, wl); wet.addColorStop(0, 'rgba(40,44,60,0)'); wet.addColorStop(1, 'rgba(40,44,60,.45)'); g.fillStyle = wet; g.fillRect(qx0, wl - qh * .3, qx1 - qx0 + qh * .45, qh * .3);
      g.fillStyle = '#C9BBA8'; g.fillRect(dx - 6 * u, yb - 1.5 * u, dw + 12 * u, 2 * u); g.fillRect(dx - 9 * u, yb + 1 * u, dw + 18 * u, 2 * u);
      /* a lone figure at the end of the quay, looking out */
      var fh = hw * .2, fxp = qx1 - hw * .13, fyp = wl - qh;
      g.fillStyle = '#23252F'; g.fillRect(fxp - fh * .09, fyp - fh * .47, fh * .08, fh * .47); g.fillRect(fxp + fh * .01, fyp - fh * .47, fh * .08, fh * .47);
      g.fillStyle = '#9097A6'; g.beginPath(); g.moveTo(fxp - fh * .13, fyp - fh * .46); g.lineTo(fxp - fh * .14, fyp - fh * .8); g.quadraticCurveTo(fxp, fyp - fh * .86, fxp + fh * .14, fyp - fh * .8); g.lineTo(fxp + fh * .12, fyp - fh * .46); g.closePath(); g.fill();
      g.fillStyle = '#BCB6B2'; g.fillRect(fxp - fh * .14, fyp - fh * .8, fh * .07, fh * .32);
      g.fillStyle = '#6E737E'; g.fillRect(fxp + fh * .09, fyp - fh * .78, fh * .05, fh * .3);
      g.fillStyle = '#4A3A32'; g.beginPath(); g.ellipse(fxp, fyp - fh * .92, fh * .075, fh * .09, 0, 0, 6.283); g.fill(); g.fillStyle = '#2A2224'; g.beginPath(); g.ellipse(fxp + fh * .01, fyp - fh * .95, fh * .07, fh * .06, 0, 0, 6.283); g.fill();
      /* the olive tree sprite (behind the terrace) */
      var trc = P ? W * .02 : tx0 * .45, trr = hw * .42, tryc = tyT - trr * .55, TP = [[24, 30, 22], [42, 50, 36], [70, 78, 58], [116, 118, 92]];
      var Tr = mk(trr * 2.8, trr * 2.2), tg = Tr.g; tg.translate(-(trc - trr * 1.4), -(tryc - trr * 1.1));
      tg.strokeStyle = '#2E2624'; tg.lineWidth = 4 * u; tg.beginPath(); tg.moveTo(trc + trr * .1, tyT + 4); tg.quadraticCurveTo(trc - trr * .2, tryc + trr * .3, trc, tryc); tg.stroke();
      for (i = 0; i < 70; i++) { a = R(0, 6.283); r = trr * Math.sqrt(Math.random()) * .8; var tcx = trc + Math.cos(a) * r, tcy = tryc + Math.sin(a) * r * .75, tr2 = trr * R(.12, .24); tg.fillStyle = '#1E2618'; tg.beginPath(); tg.arc(tcx, tcy, tr2 * .7, 0, 6.283); tg.fill();
        for (j = 0; j < tr2 * tr2 * .5; j++) { var aa = R(0, 6.283), rr = tr2 * Math.sqrt(Math.random()), lv = .4 + .3 * (-Math.cos(aa) * rr / tr2 * .6 - Math.sin(aa) * rr / tr2 * .5) + .25 * ((trc - tcx) / trr * .4 - (tcy - tryc) / trr * .5) + R(-.2, .2); tg.fillStyle = ramp(TP, lv); tg.fillRect(tcx + Math.cos(aa) * rr, tcy + Math.sin(aa) * rr * .8, Math.max(1, 2 * u), Math.max(.8, 1.2 * u)); } }
      s.tree = { c: Tr.c, x: trc - trr * 1.4, y: tryc - trr * 1.1, w: Tr.w, h: Tr.h };
      /* the reflection, flipped once and tinted toward the water */
      var rw2 = Math.min(W, qx1 + hw * .5), RF = mk(rw2, H - wl), rg2 = RF.g;
      rg2.setTransform(DPR, 0, 0, -DPR, 0, wl * DPR); rg2.drawImage(Tr.c, s.tree.x, s.tree.y, s.tree.w, s.tree.h); rg2.drawImage(F.c, 0, 0, W, wl);
      rg2.setTransform(DPR, 0, 0, DPR, 0, 0); rg2.globalCompositeOperation = 'source-atop';
      var tint = rg2.createLinearGradient(0, 0, 0, H - wl); tint.addColorStop(0, 'rgba(26,44,86,.42)'); tint.addColorStop(1, 'rgba(18,32,66,.72)'); rg2.fillStyle = tint; rg2.fillRect(0, 0, rw2, H - wl);
      s.rf = RF;
      /* the sailboat sprite and its reflection */
      var bs = hw * .48, bx = P ? W * .82 : W * .71, byw = hy + (wl - hy) * .5, BW = bs * .95, BH = bs * 1.12, Bt = mk(BW, BH), bg2 = Bt.g, bax = BW * .5, bay = BH - bs * .1;
      bg2.translate(bax, bay);
      bg2.fillStyle = '#9AA0AE'; bg2.fillRect(-.6 * u, -bs * .98, 1.2 * u, bs * .96);
      var ms = bg2.createLinearGradient(-bs * .3, 0, 0, 0); ms.addColorStop(0, '#E8E3DA'); ms.addColorStop(1, '#B8BCC8'); bg2.fillStyle = ms; bg2.beginPath(); bg2.moveTo(-1 * u, -bs * .95); bg2.quadraticCurveTo(-bs * .12, -bs * .5, -bs * .34, -bs * .06); bg2.lineTo(-1 * u, -bs * .06); bg2.closePath(); bg2.fill();
      var js = bg2.createLinearGradient(0, 0, bs * .3, 0); js.addColorStop(0, '#D8D4CC'); js.addColorStop(1, '#A4A8B6'); bg2.fillStyle = js; bg2.beginPath(); bg2.moveTo(1 * u, -bs * .9); bg2.quadraticCurveTo(bs * .12, -bs * .45, bs * .3, -bs * .07); bg2.lineTo(1 * u, -bs * .07); bg2.closePath(); bg2.fill();
      bg2.strokeStyle = 'rgba(60,60,80,.35)'; bg2.lineWidth = .6; bg2.beginPath(); bg2.moveTo(-1 * u, -bs * .6); bg2.lineTo(-bs * .2, -bs * .3); bg2.stroke();
      bg2.fillStyle = '#E2DDD4'; bg2.beginPath(); bg2.moveTo(-bs * .4, -bs * .06); bg2.lineTo(bs * .38, -bs * .06); bg2.quadraticCurveTo(bs * .3, bs * .02, bs * .22, bs * .04); bg2.lineTo(-bs * .3, bs * .04); bg2.closePath(); bg2.fill();
      bg2.fillStyle = '#8A8E9E'; bg2.fillRect(-bs * .3, bs * .025, bs * .52, bs * .018);
      var BR = mk(BW, BH * .95); BR.g.setTransform(DPR, 0, 0, -DPR, 0, (bay + bs * .04) * DPR); BR.g.drawImage(Bt.c, 0, 0, BW, BH); BR.g.setTransform(DPR, 0, 0, DPR, 0, 0); BR.g.globalCompositeOperation = 'source-atop';
      var bt2 = BR.g.createLinearGradient(0, 0, 0, BR.h); bt2.addColorStop(0, 'rgba(40,60,100,.25)'); bt2.addColorStop(1, 'rgba(30,50,92,.8)'); BR.g.fillStyle = bt2; BR.g.fillRect(0, 0, BW, BR.h);
      s.boat = { c: Bt.c, x: bx, y: byw, w: BW, h: BH, ax: bax, ay: bay, wd: bs * .04 }; s.brf = { c: BR.c, w: BW, h: BR.h };
      /* the moon, its faint air, and a pine bough */
      s.mx = P ? W * .66 : W * .62; s.my = P ? H * .13 : H * .15; s.mr = P ? W * .045 : Math.min(W, H) * .033;
      var mr = s.mr, M = mk(mr * 2 + 4, mr * 2 + 4), mg = M.g, mc = mr + 2, mgr = mg.createRadialGradient(mc - mr * .3, mc - mr * .3, mr * .1, mc, mc, mr); mgr.addColorStop(0, '#F1DCC4'); mgr.addColorStop(.75, '#E4C2A2'); mgr.addColorStop(1, '#C99E80');
      mg.fillStyle = mgr; mg.beginPath(); mg.arc(mc, mc, mr, 0, 6.283); mg.fill(); mg.save(); mg.clip();
      for (i = 0; i < 9; i++) { mg.fillStyle = 'rgba(150,108,90,' + R(.1, .2).toFixed(3) + ')'; mg.beginPath(); mg.ellipse(mc + R(-.6, .5) * mr, mc + R(-.6, .5) * mr, mr * R(.12, .3), mr * R(.1, .22), R(0, 3), 0, 6.283); mg.fill(); }
      speck(mg, 0, 0, mr * 2 + 4, mr * 2 + 4, mr * mr * .8, 'rgba(140,100,84,.12)', 'rgba(255,240,224,.12)'); mg.restore(); s.moon = M.c;
      var Hl = mk(mr * 8, mr * 8), hlg = Hl.g.createRadialGradient(mr * 4, mr * 4, mr, mr * 4, mr * 4, mr * 4); hlg.addColorStop(0, 'rgba(200,176,170,.07)'); hlg.addColorStop(1, 'rgba(200,176,170,0)'); Hl.g.fillStyle = hlg; Hl.g.fillRect(0, 0, mr * 8, mr * 8); s.halo = Hl.c;
      s.pine = [];
      var pw = P ? W * .72 : W * .42, ph = P ? H * .26 : H * .4, PP = [[13, 17, 15], [22, 26, 21], [36, 36, 27], [58, 46, 31], [90, 59, 37], [122, 77, 45], [150, 97, 57]];
      var L0 = mk(pw, ph), L1 = mk(pw, ph);
      function bough(e, x0, y0, x1, y1, w0, w1, bend) { var mx2 = (x0 + x1) / 2 + bend * .4, my2 = (y0 + y1) / 2 + bend; e.strokeStyle = '#2C1B13'; e.lineCap = 'round'; for (var q = 0; q < 8; q++) { var f0 = q / 8, f1 = (q + 1) / 8; e.lineWidth = w0 + (w1 - w0) * f0; e.beginPath(); e.moveTo((1 - f0) * (1 - f0) * x0 + 2 * f0 * (1 - f0) * mx2 + f0 * f0 * x1, (1 - f0) * (1 - f0) * y0 + 2 * f0 * (1 - f0) * my2 + f0 * f0 * y1); e.lineTo((1 - f1) * (1 - f1) * x0 + 2 * f1 * (1 - f1) * mx2 + f1 * f1 * x1, (1 - f1) * (1 - f1) * y0 + 2 * f1 * (1 - f1) * my2 + f1 * f1 * y1); e.stroke(); }
        e.strokeStyle = 'rgba(150,80,46,.55)'; e.lineWidth = Math.max(.7, w1 * .45); e.beginPath(); e.moveTo(x0, y0 - w0 * .28); e.quadraticCurveTo(mx2, my2 - (w0 + w1) * .14, x1, y1 - w1 * .28); e.stroke();
        return function (ff) { return [(1 - ff) * (1 - ff) * x0 + 2 * ff * (1 - ff) * mx2 + ff * ff * x1, (1 - ff) * (1 - ff) * y0 + 2 * ff * (1 - ff) * my2 + ff * ff * y1]; }; }
      /* umbrella-pine limbs reaching in from the upper left */
      var lim = [bough(L0.g, -pw * .06, ph * .7, pw * .62, ph * .3, 11 * u, 3 * u, -ph * .12), bough(L0.g, -pw * .06, ph * 1.02, pw * .34, ph * .62, 7 * u, 2.4 * u, -ph * .06), bough(L0.g, pw * .1, -ph * .06, pw * .8, ph * .2, 6 * u, 2 * u, ph * .1), bough(L0.g, -pw * .04, ph * .3, pw * .3, ph * .06, 6 * u, 2 * u, ph * .05)];
      var pads = [];
      lim.forEach(function (fnb, bi) { var np = bi === 0 ? 9 : 6; for (var q = 0; q < np; q++) { var ff = .3 + .7 * (q + R(0, .6)) / np, pt = fnb(Math.min(1, ff)), rx = pw * R(.07, .12) * (1.15 - ff * .35), ex = pt[0] + R(-.3, .5) * rx, ey = pt[1] - R(.3, .9) * rx * .4;
        var e = ex > pw * .45 ? L1.g : L0.g; e.strokeStyle = '#2C1B13'; e.lineWidth = Math.max(1, 1.8 * u); e.beginPath(); e.moveTo(pt[0], pt[1]); e.quadraticCurveTo((pt[0] + ex) / 2, pt[1], ex, ey + rx * .2); e.stroke();
        pads.push({ x: ex, y: ey, rx: rx, L: ex > pw * .45 ? 1 : 0 }); } });
      for (i = 0; i < 5; i++) pads.push({ x: pw * R(-.02, .32), y: ph * R(-.04, .22), rx: pw * R(.09, .15), L: 0 });
      pads.sort(function (p1, p2) { return p2.y - p1.y; });
      /* each pad: dense needle tufts, rust-lit on top by the last light, near black beneath */
      pads.forEach(function (pd) { var e = pd.L ? L1.g : L0.g, ry = pd.rx * R(.4, .56), nt = Math.round(pd.rx * pd.rx * .028 / u) + 14, bk = {};
        for (var q = 0; q < nt; q++) { var aa = R(0, 6.283), rr = Math.sqrt(Math.random()), tcx = pd.x + Math.cos(aa) * rr * pd.rx, tcy = pd.y + Math.sin(aa) * rr * ry * (Math.sin(aa) > 0 ? .75 : 1), trd = pd.rx * R(.12, .22), nn = Math.round(trd * 2.4 / u) + 8, vy = (tcy - pd.y) / ry;
          for (var m = 0; m < nn; m++) { var na = (Math.random() < .5 ? 0 : Math.PI) + R(-.7, .7) * (Math.random() < .3 ? 1.6 : 1), nl = trd * R(.35, 1), sy = Math.sin(na), lv = .36 - vy * .36 - sy * .1 + R(-.22, .18) - (rr < .55 ? .08 : 0);
            var ci = Math.max(0, Math.min(15, Math.round(lv * 15))), ox = Math.cos(na) * nl, oy = sy * nl * .55 + nl * .18; (bk[ci] || (bk[ci] = [])).push(tcx, tcy, tcx + ox, tcy + oy); } }
        e.lineWidth = Math.max(.7, .9 * u); e.lineCap = 'round';
        for (var ck in bk) { var arr = bk[ck]; e.strokeStyle = ramp(PP, ck / 15); e.beginPath(); for (var m2 = 0; m2 < arr.length; m2 += 4) { e.moveTo(arr[m2], arr[m2 + 1]); e.lineTo(arr[m2 + 2], arr[m2 + 3]); } e.stroke(); } });
      s.pine.push({ c: L0.c, w: pw, h: ph, px: -pw * .05, py: ph * .5, amp: .005 }); s.pine.push({ c: L1.c, w: pw, h: ph, px: -pw * .05, py: ph * .5, amp: .011 });
      /* stars, clouds, ripples, moon path, grain */
      s.st = []; for (i = 0; i < 26; i++) s.st.push({ x: R(0, W), y: R(0, hy * .55), r: R(.8, 1.6), a: R(.12, .45), f: R(.4, 1.4), p: R(0, 6.28) });
      s.cl = []; for (i = 0; i < 3; i++) { var cw = W * R(.25, .45), chh = 18 * u + 6, C = mk(cw, chh); for (j = 0; j < 90; j++) { C.g.fillStyle = 'rgba(' + (196 + R(-10, 10) | 0) + ',170,176,' + R(.01, .026).toFixed(3) + ')'; C.g.beginPath(); C.g.ellipse(cw / 2 + R(-.42, .42) * cw * Math.random(), chh / 2 + R(-4, 4) * u, R(.06, .18) * cw, R(2.5, 5) * u, 0, 0, 6.283); C.g.fill(); } s.cl.push({ c: C.c, w: cw, h: chh, x: Math.random(), y: hy - H * R(.03, .16), v: R(1.5, 3.5), a: R(.6, 1) }); }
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
      s.jt = []; for (i = 0; i < 512; i++) s.jt.push({ p: R(0, 6.28), f: R(.5, 1.5), k: Math.pow(Math.random(), 2.2) * (Math.random() < .5 ? -1 : 1) });
      s.ck = []; var cv = Math.max(4, W * .0036), cwd = W * (P ? .95 : .52), csp = Math.max(W + cwd, 3 * cwd * .9);
      for (i = 0; i < 3; i++) { var cw3 = cwd * [1, .72, .85][i], ch3 = Math.min(H * .17, cw3 * .26); s.ck.push({ c: bank(cw3, ch3, '172,158,186', '78,92,136', 1200, .085), w: cw3, h: ch3, x: csp * i / 3 + W * .5, y: H * (P ? [.08, .3, .17][i] : [.09, .3, .02][i]), v: cv, sp: csp, a: [.85, .75, .7][i] }); }
      s.rp = []; for (i = 0; i < 64; i++) { var dpt = Math.pow(Math.random(), 1.7); s.rp.push({ y: hy + 2 + dpt * (H - hy - 4), x: R(0, W), w: (12 + dpt * 140) * R(.5, 1.3) * u, t: dpt > .5 ? 1.5 : 1, a: R(.12, .3), f: R(.2, .6), p: R(0, 6.28), v: R(-2, 2) }); }
      s.gl = []; for (i = 0; i < 150; i++) s.gl.push({ r: Math.pow(Math.random(), 1.5), o: (Math.random() + Math.random() - 1) * 1.1, w: R(4, 18) * u, a: R(.25, .6), f: R(.6, 1.6), p: R(0, 6.28) });
      var gt = document.createElement('canvas'); gt.width = gt.height = 128; var gx = gt.getContext('2d'), id = gx.createImageData(128, 128);
      for (i = 0; i < id.data.length; i += 4) { var v = Math.random() < .5 ? 0 : 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = Math.random() * 16; }
      gx.putImageData(id, 0, 0); s.gt = gt;
    } }
