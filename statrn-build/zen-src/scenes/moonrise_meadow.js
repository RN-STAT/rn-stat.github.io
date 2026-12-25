    { name: 'moonrise meadow', snd: ['crickets', 'wind'], draw: function (t, dt) {
      var s = this.s || (this.s = {}), key = W + 'x' + H + 'x' + DPR, i, c, x, y, a, b, e, v, r;
      if (s.key !== key) { this.build(s); s.key = key; s.xa = -1; }
      var T = t * speed, D = DPR;
      /* sky, land, grain and the slowly drifting cumulus come from a cached frame; the cloud zone is re-rendered
         into the back buffer one step per frame (5 steps, a fresh zone every 5 frames: about a third of a pixel of drift each time) */
      if (s.xa < 0) { s.xT = T; for (i = 0; i < 5; i++) this.zone(s, 0, i); s.xa = 0; s.xn = 5; }
      else { if (s.xn === 0) s.xT = T; if (s.xn < 5) { this.zone(s, 1 - s.xa, s.xn); if (s.xn === 4) s.xa = 1 - s.xa; } s.xn = (s.xn + 1) % 5; }
      cx.drawImage(s.X[s.xa][0], 0, 0, W, H);
      /* stars clear of the cloud twinkle live (their colour already carries the grain over them) */
      for (i = 0; i < s.st.length; i++) { c = s.st[i]; if (c.z) continue; a = c.a * (.55 + .45 * Math.sin(T * c.f + c.p)); cx.fillStyle = c.col + a.toFixed(3) + ')'; cx.fillRect(c.x, c.y, c.r, c.r); }
      /* a few birds flying home, small and far */
      var bp = (T % 95) / 95, bx0 = -120 + bp * (W + 320);
      v = s.vg(bx0 - 40, s.by); cx.strokeStyle = 'rgba(' + Math.round(30 - 16 * v) + ',' + Math.round(34 - 18 * v) + ',' + Math.round(58 - 24 * v) + ',.72)';
      cx.lineWidth = 1.2; cx.lineCap = 'round'; cx.beginPath();
      for (i = 0; i < s.bd.length; i++) { c = s.bd[i]; x = bx0 - c.dx; y = s.by + c.dy + Math.sin(T * .5 + c.p) * 4; b = Math.sin(T * c.f + c.p) * c.s * .6;
        cx.moveTo(x - c.s, y - b); cx.quadraticCurveTo(x - c.s * .4, y - b * .3 - c.s * .2, x, y); cx.quadraticCurveTo(x + c.s * .4, y - b * .3 - c.s * .2, x + c.s, y - b); }
      cx.stroke(); cx.lineCap = 'butt';
      var g1 = T * .9, g2 = T * 2.3, ge = T * .16;
      /* trees lean a touch in the gusts */
      for (i = 0; i < s.tr.length; i++) { c = s.tr[i]; v = .5 + .5 * Math.sin(ge - c.x * .0025); e = .35 + .65 * v * v; b = (Math.sin(g1 * .7 + c.p) * .6 + Math.sin(g2 * .6 + c.p * 2) * .25) * .012 * e;
        cx.save(); cx.translate(c.x, c.y); cx.transform(1, 0, -b, 1, 0, 0); cx.drawImage(c.img, -c.w * .5, -c.h, c.w, c.h); cx.restore(); }
      /* grass and wildflowers swaying in irregular gusts */
      var G = s.gs, F = s.fl;
      for (i = 0; i < G.length; i++) { c = G[i]; v = .5 + .5 * Math.sin(ge - c.x * .0025); e = .3 + .7 * v * v; c.d = (e * (.6 * Math.sin(g1 + c.x * .006) + .3 * Math.sin(g2 + c.x * .017 + c.p)) + c.l) * c.h * .32; }
      for (i = 0; i < F.length; i++) { c = F[i]; v = .5 + .5 * Math.sin(ge - c.x * .0025); e = .3 + .7 * v * v; c.d = (e * (.6 * Math.sin(g1 + c.x * .006) + .3 * Math.sin(g2 + c.x * .017 + c.p)) + c.l) * c.h * .3; }
      cx.strokeStyle = '#323A49'; cx.lineWidth = 1; cx.beginPath();
      for (i = 0; i < G.length; i++) { c = G[i]; cx.moveTo(c.x, c.y); cx.quadraticCurveTo(c.x + c.d * .25, c.y - c.h * .6, c.x + c.d, c.y - c.h); }
      cx.stroke();
      cx.strokeStyle = '#3B4454'; cx.lineWidth = .8; cx.beginPath();
      for (i = 0; i < F.length; i++) { c = F[i]; if (c.n) continue; cx.moveTo(c.x, c.y); cx.quadraticCurveTo(c.x + c.d * .2, c.y - c.h * .55, c.x + c.d, c.y - c.h); }
      cx.stroke();
      /* the 1.3px near stems as two 1px hairlines .3px apart: the same line, without the costly wide-stroke rasterizer */
      cx.strokeStyle = '#2E3644'; cx.lineWidth = 1;
      for (a = -.15; a < .2; a += .3) { cx.beginPath(); for (i = 0; i < F.length; i++) { c = F[i]; if (!c.n) continue; x = c.x + a; cx.moveTo(x, c.y); cx.quadraticCurveTo(x + c.d * .2, c.y - c.h * .55, x + c.d, c.y - c.h); } cx.stroke(); }
      for (i = 0; i < F.length; i++) { c = F[i]; cx.drawImage(s.sp[c.k], c.x + c.d - c.s * .5, c.y - c.h - c.s * .55, c.s, c.s); }
      /* film grain and vignette over the live parts (the cached frame already has it everywhere else) */
      for (i = 0; i < s.lv.length; i++) { r = s.lv[i]; cx.drawImage(s.gr, r[0], r[1], r[2] - r[0], r[3] - r[1], r[0] / D, r[1] / D, (r[2] - r[0]) / D, (r[3] - r[1]) / D); }
    }, zone: function (s, k, n) {
      /* one step of re-rendering the cloud zone of cached frame k at time s.xT: 0 sky and the stars it may hide, 1 cumulus, 2 its second layer, 3 wisps, 4 land and grain */
      var g = s.X[k][1], z = s.z, D = DPR, T = s.xT, i, c, a, x, r, zx, zy, zw, zh;
      if (!z) return;
      zx = z[0] / D; zy = z[1] / D; zw = (z[2] - z[0]) / D; zh = (z[3] - z[1]) / D;
      /* two cumulus follow one another across the sky and wrap well out of sight, so one is always in view */
      x = ((s.cx0 + s.cw + T * s.cvx) % (s.cP * 2)) - s.cw; var x2 = ((s.cx0 + s.cw + s.cP * 1.04 + T * s.cvx) % (s.cP * 2)) - s.cw, w2 = s.cw * .84, h2 = s.ch * .6;
      g.save(); g.beginPath(); g.rect(zx, zy, zw, zh); g.clip();
      if (n === 0) {
        g.clearRect(zx, zy, zw, zh); g.drawImage(s.sky, z[0], z[1], z[2] - z[0], z[3] - z[1], zx, zy, zw, zh);
        for (i = 0; i < s.st.length; i++) { c = s.st[i]; if (!c.z) continue; a = c.a * (.55 + .45 * Math.sin(T * c.f + c.p)); g.fillStyle = 'rgba(222,226,248,' + a.toFixed(3) + ')'; g.fillRect(c.x, c.y, c.r, c.r); }
      } else if (n === 1) { if (x < W) g.drawImage(s.c1, x, s.cy0, s.cw, s.ch); if (x2 < W) g.drawImage(s.c2, x2, s.cy0 + s.ch - h2 - s.ch * .02, w2, h2); }
      else if (n === 2) { if (x >= W) { g.restore(); return; } g.globalAlpha = .5 + .5 * Math.sin(T * .045); g.drawImage(s.c2, x + 1.5, s.cy0 - 1, s.cw, s.ch); g.globalAlpha = 1; }
      else if (n === 3) {
        for (i = 0; i < s.ws.length; i++) { c = s.ws[i]; g.globalAlpha = c.a; g.drawImage(c.img, ((c.x + c.w + T * c.v) % (W + c.w)) - c.w, c.y, c.w, c.h); }
        g.globalAlpha = 1;
      } else {
        g.drawImage(s.land, z[0], z[1], z[2] - z[0], z[3] - z[1], zx, zy, zw, zh);
        g.beginPath(); g.rect(zx, zy, zw, zh);
        for (i = 0; i < s.lv.length; i++) { r = s.lv[i]; a = [Math.max(r[0], z[0]), Math.max(r[1], z[1]), Math.min(r[2], z[2]), Math.min(r[3], z[3])]; if (a[2] > a[0] && a[3] > a[1]) g.rect(a[0] / D, a[1] / D, (a[2] - a[0]) / D, (a[3] - a[1]) / D); }
        g.clip('evenodd'); g.drawImage(s.gr, z[0], z[1], z[2] - z[0], z[3] - z[1], zx, zy, zw, zh);
      }
      g.restore();
    }, build: function (s) {
      var port = W < H, sd = 4177, rn = function () { sd = sd * 16807 % 2147483647; return (sd - 1) / 2147483646; };
      var mk = function (w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w * DPR)); c.height = Math.max(1, Math.ceil(h * DPR)); var g = c.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0); return [c, g]; };
      var mix = function (p, q, k) { return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k]; };
      var rgba = function (p, al) { return 'rgba(' + (p[0] | 0) + ',' + (p[1] | 0) + ',' + (p[2] | 0) + ',' + al + ')'; };
      var i, j, x, y, r, gr, g, u, v, k, hz = H * (port ? .585 : .61), sc = Math.min(1.25, Math.max(.75, H / 800));
      /* sky, afterglow and the full moon */
      var S = mk(W, H); g = S[1];
      gr = g.createLinearGradient(0, 0, 0, hz); gr.addColorStop(0, '#232A51'); gr.addColorStop(.35, '#323C6C'); gr.addColorStop(.68, '#475185'); gr.addColorStop(.88, '#5B6293'); gr.addColorStop(1, '#6C6A96');
      g.fillStyle = gr; g.fillRect(0, 0, W, hz + 40);
      gr = g.createRadialGradient(W * .06, hz, 0, W * .06, hz, Math.max(W, H) * .65); gr.addColorStop(0, 'rgba(170,124,152,.34)'); gr.addColorStop(.45, 'rgba(146,110,148,.12)'); gr.addColorStop(1, 'rgba(146,110,148,0)');
      g.fillStyle = gr; g.fillRect(0, 0, W, hz + 40);
      var cw = port ? W * .98 : Math.min(W * .5, H * .95), ch = cw * (port ? .56 : .44), base = hz - H * (port ? .06 : .085), ccx = W * (port ? .45 : .43), pd = cw * .08;
      s.cw = cw + pd * 2; s.ch = ch + pd * 2; s.cx0 = ccx - cw / 2 - pd; s.cy0 = base - ch - pd; s.cvx = Math.max(3.4, W * .0034); s.cP = Math.max(s.cw + W * .22, (W + s.cw) * .52);
      var mr = Math.max(9, Math.min(W, H) * (port ? .036 : .03)), mx = ccx + cw * (port ? .25 : .27), my = base - ch * (port ? .97 : .96);
      gr = g.createRadialGradient(mx, my, mr, mx, my, mr * 4.5); gr.addColorStop(0, 'rgba(232,222,196,.09)'); gr.addColorStop(1, 'rgba(232,222,196,0)'); g.fillStyle = gr; g.fillRect(mx - mr * 5, my - mr * 5, mr * 10, mr * 10);
      gr = g.createRadialGradient(mx - mr * .3, my - mr * .3, mr * .1, mx, my, mr); gr.addColorStop(0, '#F5ECD3'); gr.addColorStop(.75, '#E9DDBC'); gr.addColorStop(1, '#D3C5A2');
      g.fillStyle = gr; g.beginPath(); g.arc(mx, my, mr, 0, 6.283); g.fill();
      g.save(); g.beginPath(); g.arc(mx, my, mr, 0, 6.283); g.clip();
      [[-.28, -.22, .34, .25], [.18, -.32, .24, .18], [.04, .06, .3, .2], [-.32, .28, .2, .16], [.34, .22, .16, .22], [.38, -.06, .12, .1], [-.05, .42, .18, .1]].forEach(function (m) { g.fillStyle = 'rgba(150,140,118,' + (.1 + rn() * .08).toFixed(2) + ')'; g.beginPath(); g.ellipse(mx + m[0] * mr, my + m[1] * mr, m[2] * mr, m[3] * mr, rn() * 3, 0, 6.283); g.fill(); });
      for (i = 0; i < 70; i++) { u = rn() * 6.283; v = Math.sqrt(rn()) * mr; g.fillStyle = rn() < .5 ? 'rgba(120,110,90,.14)' : 'rgba(255,250,232,.16)'; g.fillRect(mx + Math.cos(u) * v, my + Math.sin(u) * v, .8 + rn(), .8 + rn()); }
      g.restore();
      s.sky = S[0];
      s.st = []; for (i = 0; i < 46; i++) { x = rn() * W; y = rn() * rn() * hz * .6; if (Math.abs(x - mx) < mr * 5 && Math.abs(y - my) < mr * 5) continue; s.st.push({ x: x, y: y, r: rn() < .2 ? 1.4 : 1, a: .12 + rn() * .3, f: .4 + rn() * 1.2, p: rn() * 6.283 }); }
      /* the cumulus: hundreds of shaded puffs, tower in the middle, flat base */
      var prof = function (u) { return Math.max(.26 * (1 - Math.pow(Math.abs(u - .5) / .5, 4)), .97 * Math.exp(-Math.pow((u - .45) / .13, 2)), .55 * Math.exp(-Math.pow((u - .23) / .1, 2)), .48 * Math.exp(-Math.pow((u - .7) / .11, 2)), .3 * Math.exp(-Math.pow((u - .86) / .07, 2))); };
      /* big lobes fill the profile; each carries smaller puffs on its surface, and those carry smaller ones again.
         Small puffs take their parent's lighting, so the cauliflower shows on the edges while the body stays soft. */
      sd = 1605662516;
      var lobes = [], P = [], lx = -.38, ly = -.92;
      for (i = 0; i < 110 && lobes.length < 62; i++) { u = .03 + rn() * .94; var hm = prof(u); if (hm < .08) continue; r = ch * (.065 + rn() * .055) * (.6 + hm * .7); v = rn() < .55 ? .72 + rn() * .28 : rn();
        lobes.push({ x: u * cw, y: ch - r * .85 - v * Math.max(0, hm * ch - r * 1.7), r: r }); }
      for (i = 0; i < 16; i++) { u = .04 + (i + rn() * .7) / 16 * .92; r = ch * (.05 + rn() * .035); lobes.push({ x: u * cw, y: ch - r * .9, r: r }); }
      lobes.sort(function (p, q) { return p.y - q.y; });
      var kids = function (p, n, f0, f1, d) { var out = [], m, an, kr, kx, ky, nx, ny; for (m = 0; m < n; m++) { an = -Math.PI * (-.22 + rn() * 1.44); kr = p.r * (f0 + rn() * f1); nx = Math.cos(an); ny = Math.sin(an); kx = p.x + nx * p.r * (d + rn() * .14); ky = p.y + ny * p.r * (d + rn() * .14);
          if (ky + kr * .4 > ch) continue; out.push({ x: kx, y: ky, r: kr, lam: Math.max(0, Math.min(1, p.lam + (nx * lx + ny * ly) * .28)) }); } out.sort(function (p, q) { return p.y - q.y; }); return out; };
      /* filler lobes laid in behind the rest, so no window of sky opens through the body */
      [[.5, .36, .13], [.535, .3, .1], [.45, .55, .13], [.45, .68, .07], [.6, .2, .1], [.36, .28, .12]].forEach(function (f) { P.push({ x: f[0] * cw, y: ch - f[1] * ch, r: f[2] * ch, lam: .2 + .5 * f[1], lv: 0 }); });
      lobes.forEach(function (lb) { lb.lam = .28 + .55 * Math.max(0, (ch - lb.y) / ch) + (rn() - .5) * .1; lb.lv = 0; P.push(lb);
        kids(lb, 4, .3, .14, .22).concat(kids(lb, 10 + Math.floor(rn() * 5), .24, .16, .74)).forEach(function (k1) { k1.lv = 1; P.push(k1); kids(k1, 4 + Math.floor(rn() * 3), .36, .18, .74).forEach(function (k2) { k2.lv = 2; P.push(k2); }); }); });
      var LIT = [252, 242, 238], PNK = [238, 198, 206], MID = [168, 158, 196], DP = [98, 98, 144];
      var colAt = function (lam, L, x) { var sd = Math.max(0, Math.min(1, 1 - x / cw * 1.5)), lit = mix(mix(PNK, LIT, Math.min(1, L * 1.4)), [244, 194, 204], sd * .3), sh = mix(DP, MID, Math.min(1, .2 + L));
        return mix(sh, lit, Math.max(0, Math.min(1, lam))); };
      var cloud = function (jit) { var C = mk(cw + pd * 2, ch + pd * 2), q = C[1]; q.translate(pd, pd);
        P.forEach(function (p) { var px = p.x + (jit ? (rn() - .5) * p.r * .3 : 0), py = p.y + (jit ? (rn() - .5) * p.r * .22 : 0), pr = p.r * (jit ? .9 + rn() * .2 : 1);
          var L = Math.max(0, Math.min(1, (ch - py) / ch)), gg, sp = p.lv === 0 ? .55 : .16;
          gg = q.createRadialGradient(px + lx * pr * .45, py + ly * pr * .45, pr * .05, px, py, pr);
          gg.addColorStop(0, rgba(colAt(p.lam + sp, L, px), 1)); gg.addColorStop(.55, rgba(colAt(p.lam, L, px), 1)); gg.addColorStop(.9, rgba(colAt(p.lam - sp * .75, L, px), 1)); gg.addColorStop(1, rgba(colAt(p.lam - sp * .8, L, px), p.lv === 2 ? .85 : 0));
          q.fillStyle = gg; q.beginPath(); q.arc(px, py, pr, 0, 6.283); q.fill(); });
        q.globalCompositeOperation = 'source-atop'; var gg = q.createLinearGradient(0, ch * .5, 0, ch); gg.addColorStop(0, 'rgba(92,92,136,0)'); gg.addColorStop(1, 'rgba(92,92,136,.45)'); q.fillStyle = gg; q.fillRect(-pd, -pd, cw + pd * 2, ch + pd * 2);
        q.globalCompositeOperation = 'destination-out'; gg = q.createLinearGradient(0, ch * .94, 0, ch * 1.03); gg.addColorStop(0, 'rgba(0,0,0,0)'); gg.addColorStop(1, 'rgba(0,0,0,1)'); q.fillStyle = gg; q.fillRect(-pd, ch * .9, cw + pd * 2, pd + ch * .2);
        q.globalCompositeOperation = 'source-over';
        var D = mk(cw + pd * 2, ch + pd * 2), dq = D[1]; dq.setTransform(1, 0, 0, 1, 0, 0); if ('filter' in dq) dq.filter = 'blur(' + (Math.max(.9, ch / 300) * DPR).toFixed(2) + 'px)'; dq.drawImage(C[0], 0, 0); if ('filter' in dq) dq.filter = 'none'; dq.globalAlpha = .45; dq.drawImage(C[0], 0, 0); return D[0]; };
      s.c1 = cloud(false); s.c2 = cloud(true);
      var soft = function (c, px) { var L = [c], w = c.width, h = c.height, m, q; for (; px > 1.5; px /= 2) { w = Math.max(1, Math.ceil(w / 2)); h = Math.max(1, Math.ceil(h / 2)); m = document.createElement('canvas'); m.width = w; m.height = h; m.getContext('2d').drawImage(L[L.length - 1], 0, 0, w, h); L.push(m); } for (var z = L.length - 2; z >= 0; z--) { q = L[z].getContext('2d'); q.save(); q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.globalCompositeOperation = 'copy'; q.drawImage(L[z + 1], 0, 0, L[z].width, L[z].height); q.restore(); } };
      s.ws = [];
      for (i = 0; i < 3; i++) { var ww = W * (port ? 1.1 + rn() * .3 : .5 + rn() * .3), wh = H * (.022 + rn() * .015), Wc = mk(ww, wh), wq = Wc[1]; if ('filter' in wq) wq.filter = 'blur(' + (3.6 * DPR).toFixed(1) + 'px)';
        for (j = 0; j < 70; j++) { x = ww * (.5 + (rn() + rn() + rn() - 1.5) * .3); var ew = ww * (.012 + rn() * .045) * (1 - Math.abs(x / ww - .5)); wq.fillStyle = rgba(mix([150, 140, 180], [214, 184, 200], rn()), (.08 + rn() * .16).toFixed(2)); wq.beginPath(); wq.ellipse(x, wh * (.35 + rn() * .3), ew, wh * (.06 + rn() * .1), 0, 0, 6.283); wq.fill(); }
        if (!('filter' in wq)) soft(Wc[0], 3.6 * DPR);
        s.ws.push({ img: Wc[0], w: ww, h: wh, x: port ? W * (1.1 + i * .7) - W * rn() * .3 : W * (.1 + rn() * .35) + (i === 2 ? W * .2 : 0), y: base - ch * (.04 - i * .05) - wh * .5, a: .4 + rn() * .3, v: s.cvx * (.7 + i * .12) }); }
      /* land: far blue hills, tree line, meadow with baked far flowers */
      var Lc = mk(W, H); g = Lc[1];
      var hill = function (x, b, a, f, ph) { return b - a * (.55 + .3 * Math.sin(x * f + ph) + .15 * Math.sin(x * f * 2.9 + ph * 1.7)); };
      gr = g.createLinearGradient(0, hz - H * .06, 0, hz); gr.addColorStop(0, '#5A6292'); gr.addColorStop(1, '#4A5282'); g.fillStyle = gr;
      g.beginPath(); g.moveTo(0, hz + 4); for (x = 0; x <= W + 4; x += 4) g.lineTo(x, hill(x, hz - H * .004, H * (port ? .03 : .04), .0042, 1.1)); g.lineTo(W + 4, hz + 4); g.fill();
      g.fillStyle = '#3E4673'; g.beginPath(); g.moveTo(0, hz + 4); for (x = 0; x <= W + 4; x += 4) g.lineTo(x, hill(x, hz + 1, H * .014, .009, 3.2)); g.lineTo(W + 4, hz + 4); g.fill();
      for (i = 0; i < W * .55; i++) { x = rn() * W; var dn = .5 + .5 * Math.sin(x * .021) * Math.sin(x * .0067 + 2); if (rn() > dn + .15) continue; var th = (2 + rn() * rn() * 13) * sc * (.4 + dn * .8);
        var tb = hill(x, hz + 1, H * .014, .009, 3.2) + 1.5, nd = 4 + Math.floor(rn() * 6); g.fillStyle = ['#2A3152', '#262C4A', '#30385C', '#2D3455'][i % 4];
        for (j = 0; j < nd; j++) { var oy = rn(); g.beginPath(); g.ellipse(x + (rn() - .5) * th * (1.1 - oy * .6), tb - th * (.2 + oy * .7), th * (.18 + rn() * .22), th * (.16 + rn() * .2), rn() * 3, 0, 6.283); g.fill(); } }
      gr = g.createLinearGradient(0, hz, 0, H); gr.addColorStop(0, '#454C66'); gr.addColorStop(.18, '#3A4157'); gr.addColorStop(.55, '#2C3242'); gr.addColorStop(1, '#1F242F'); g.fillStyle = gr; g.fillRect(0, hz + 1, W, H - hz);
      var mb = function (x) { return hz + H * (port ? .045 : .05) - (x / W) * H * .03 + Math.sin(x * .006 + .8) * H * .006; };
      g.fillStyle = 'rgba(52,58,76,.85)'; g.beginPath(); g.moveTo(0, H); for (x = 0; x <= W + 4; x += 4) g.lineTo(x, mb(x)); g.lineTo(W + 4, H); g.fill();
      g.strokeStyle = 'rgba(120,124,164,.22)'; g.lineWidth = 1; g.beginPath(); for (x = 0; x <= W; x += 4) x ? g.lineTo(x, mb(x)) : g.moveTo(x, mb(x)); g.stroke();
      for (i = 0; i < 5200; i++) { x = rn() * W; k = rn(); y = hz + 2 + Math.pow(k, 1.3) * (H - hz); var ln = (1.5 + k * 7) * sc; g.strokeStyle = rn() < .5 ? 'rgba(24,28,38,' + (.25 + rn() * .3).toFixed(2) + ')' : 'rgba(96,104,130,' + (.12 + rn() * .18).toFixed(2) + ')'; g.lineWidth = .6 + k; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rn() - .5) * ln * .5, y - ln); g.stroke(); }
      var yTop = hz + H * (port ? .055 : .075), flc = [[128, 108, 194], [146, 126, 208], [112, 96, 176], [164, 146, 220]];
      for (i = 0; i < (port ? 1800 : 3600); i++) { x = rn() * W; k = rn(); y = hz + H * .015 + k * (yTop + H * .05 - hz); var dn2 = .5 + .5 * Math.sin(x * .011 + y * .03) * Math.sin(x * .004 - 1.3); if (rn() > .2 + dn2 * .8) continue;
        var fc = mix(flc[i % 4], [104, 106, 150], (1 - k) * .45); g.fillStyle = rgba(fc, (.45 + rn() * .4).toFixed(2)); r = (.5 + k * 1.4) * sc; g.fillRect(x, y, r * 1.4, r); }
      s.land = Lc[0];
      /* tree sprites: canopy built from many leaf dabs */
      var tree = function (w, h) { var C = mk(w, h), q = C[1], m = w / 2, lumps = [];
        q.strokeStyle = '#1A1F30'; q.lineCap = 'round'; q.lineWidth = w * .035; q.beginPath(); q.moveTo(m, h); q.quadraticCurveTo(m - w * .02, h * .75, m + w * .01, h * .5); q.stroke();
        var cy = h * .4; lumps.push([m, cy, w * .2], [m - w * .16, cy + h * .05, w * .17], [m + w * .15, cy + h * .07, w * .15], [m + w * .03, cy - h * .13, w * .16]);
        for (j = 0; j < 12; j++) { var la = j / 12 * 6.283 + (rn() - .5) * .5, dn = Math.sin(la) > 0 ? .62 : .84, rl = .24 + rn() * .13; lumps.push([m + Math.cos(la) * w * rl, cy + Math.sin(la) * h * rl * .95 * dn, w * (.07 + rn() * .065)]); }
        /* leaves are shared out by area, so the big middle is as leafy as the edges at every size */
        var sum = 0; lumps.forEach(function (L) { sum += L[2] * L[2]; q.fillStyle = '#1D2236'; q.beginPath(); q.ellipse(L[0], L[1], L[2] * .8, L[2] * .68, 0, 0, 6.283); q.fill(); });
        lumps.forEach(function (L) { var N = Math.ceil(7600 * L[2] * L[2] / sum); for (j = 0; j < N; j++) { var an = rn() * 6.283, dd = Math.sqrt(rn()) * L[2] * (1 + (rn() < .1 ? .12 : 0)), lx = L[0] + Math.cos(an) * dd, ly = L[1] + Math.sin(an) * dd * .85, up = (L[1] - ly) / L[2];
          q.fillStyle = up > .35 && rn() < .4 ? (rn() < .3 ? '#3D4666' : '#333B57') : ['#1C2134', '#21273C', '#262D44', '#1E2438'][j % 4]; q.beginPath(); q.ellipse(lx, ly, w * (.006 + rn() * .009), w * (.004 + rn() * .006), rn() * 3, 0, 6.283); q.fill(); } });
        return C[0]; };
      sd = 1899575719; s.tr = []; var th0 = H * (port ? .13 : .2), tw0 = th0 * 1.35;
      s.tr.push({ img: tree(tw0 * .45, th0 * .45), w: tw0 * .45, h: th0 * .45, x: W * (port ? .2 : .27), y: mb(W * (port ? .2 : .27)) + H * .006, p: 1.3 });
      s.tr.push({ img: tree(tw0, th0), w: tw0, h: th0, x: W * (port ? .9 : .87), y: mb(W * (port ? .9 : .87)) + H * .012, p: 0 });
      /* flower head sprites: clusters of tiny florets, lit from the sky above */
      s.sp = [];
      for (k = 0; k < 3; k++) for (j = 0; j < 4; j++) { var C = mk(32, 32), q = C[1], n = 12 + Math.floor(rn() * 10), pts = [];
        for (i = 0; i < n; i++) { u = rn() * 6.283; v = Math.sqrt(rn()); pts.push([16 + Math.cos(u) * v * 10, 17 + Math.sin(u) * v * 7 - (1 - v) * 3, 1.7 + rn() * 1.7]); }
        pts.forEach(function (p) { q.fillStyle = 'rgba(70,64,112,.7)'; q.beginPath(); q.arc(p[0] + .8, p[1] + 1, p[2], 0, 6.283); q.fill(); });
        pts.forEach(function (p) { var L = (24 - p[1]) / 14, col = mix(flc[Math.floor(rn() * 4)], [196, 184, 234], Math.max(0, L) * .3); col = mix(col, [112, 112, 156], (2 - k) * .18); q.fillStyle = rgba(col, 1); q.beginPath(); q.arc(p[0], p[1], p[2], 0, 6.283); q.fill(); });
        s.sp.push(C[0]); }
      /* animated flowers and grass in front */
      s.fl = []; var NF = port ? 800 : 1500;
      for (i = 0; s.fl.length < NF && i < NF * 5; i++) { x = rn() * (W + 20) - 10; k = Math.pow(rn(), .8); y = yTop + k * (H + 12 - yTop); var dn3 = .5 + .5 * Math.sin(x * .009 + y * .013 + 1) * Math.sin(x * .0037 - y * .006); if (rn() > .25 + .75 * dn3) continue;
        var sz = (3.5 + 15 * Math.pow(k, 1.4)) * (.75 + rn() * .5) * sc * (port ? .85 : 1); s.fl.push({ x: x, y: y, s: sz, h: sz * (1.2 + rn() * 1.4), k: (k < .3 ? 0 : k < .65 ? 1 : 2) * 4 + Math.floor(rn() * 4), n: k > .5, l: (rn() - .5) * .6, p: rn() * 6.283, d: 0 }); }
      s.fl.sort(function (p, q) { return p.y - q.y; });
      s.gs = []; for (i = 0; i < (port ? 280 : 520); i++) { x = rn() * (W + 20) - 10; k = Math.pow(rn(), .8); s.gs.push({ x: x, y: yTop - 3 + k * (H + 12 - yTop), h: (5 + 30 * Math.pow(k, 1.3)) * (.6 + rn() * .8) * sc, l: (rn() - .3) * .7, p: rn() * 6.283, d: 0 }); }
      s.bd = []; for (i = 0; i < 4; i++) s.bd.push({ dx: i * 22 + rn() * 12, dy: Math.abs(i - 1.2) * 7 + rn() * 5, s: 3.5 + rn() * 1.5, f: 2.4 + rn() * .9, p: rn() * 6.283 });
      s.by = H * (port ? .3 : .2);
      /* fine film grain and a soft cool vignette */
      var Gc = mk(W, H), gq = Gc[1], gt = document.createElement('canvas'); gt.width = gt.height = 128; var gx = gt.getContext('2d'), id = gx.createImageData(128, 128);
      for (i = 0; i < 128 * 128; i++) { v = rn() < .5 ? 24 : 240; id.data[i * 4] = v; id.data[i * 4 + 1] = v; id.data[i * 4 + 2] = v * 1.05; id.data[i * 4 + 3] = rn() * 16; }
      gx.putImageData(id, 0, 0); gq.fillStyle = gq.createPattern(gt, 'repeat'); gq.fillRect(0, 0, W, H);
      gr = gq.createRadialGradient(W * .5, H * .45, Math.min(W, H) * .35, W * .5, H * .45, Math.max(W, H) * .9); gr.addColorStop(0, 'rgba(14,16,34,0)'); gr.addColorStop(1, 'rgba(14,16,34,.34)'); gq.fillStyle = gr; gq.fillRect(0, 0, W, H);
      s.gr = Gc[0];
      /* caches for the frame: sky, land and grain composited once into two buffers; the live parts (trees, meadow band)
         are left without grain, which is laid over them each frame; the cloud zone is re-rendered into the back buffer */
      var D = DPR, PW = Math.ceil(W * D), PH = Math.ceil(H * D);
      var ir = function (x0, y0, x1, y1) { x0 = Math.max(0, Math.floor(x0 * D)); y0 = Math.max(0, Math.floor(y0 * D)); x1 = Math.min(PW, Math.ceil(x1 * D)); y1 = Math.min(PH, Math.ceil(y1 * D)); return x1 > x0 && y1 > y0 ? [x0, y0, x1, y1] : null; };
      var yb = H; s.gs.forEach(function (c) { yb = Math.min(yb, c.y - c.h - 2); }); s.fl.forEach(function (c) { yb = Math.min(yb, c.y - c.h - c.s * .55 - 2); });
      var yB = Math.max(0, Math.floor(yb * D)), tq = [];
      s.tr.forEach(function (c) { var m = c.h * .0103 + 2, q = ir(c.x - c.w * .5 - m, c.y - c.h - 2, c.x + c.w * .5 + m, c.y + 2); if (q) { q[3] = Math.min(q[3], yB); if (q[3] > q[1]) tq.push(q); } });
      for (i = 0; i < tq.length; i++) for (j = i + 1; j < tq.length; j++) { var p = tq[i], q = tq[j]; if (p[0] < q[2] && q[0] < p[2] && p[1] < q[3] && q[1] < p[3]) { tq[i] = [Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[2], q[2]), Math.max(p[3], q[3])]; tq.splice(j, 1); i = -1; break; } }
      s.lv = (yB < PH ? [[0, yB, PW, PH]] : []).concat(tq);
      /* the zone the cumulus and wisps can reach; stars inside it are drawn under the cloud in the cache */
      var rs = [[0, s.cy0 - 2, W, s.cy0 + s.ch + 1]];
      s.ws.forEach(function (c) { rs.push([0, c.y - 1, W, c.y + c.h + 1]); });
      var zb = [1e9, 1e9, -1e9, -1e9], hit = function (q, x0, y0, x1, y1) { return x0 < q[2] && q[0] < x1 && y0 < q[3] && q[1] < y1; };
      rs.forEach(function (q) { zb = [Math.min(zb[0], q[0]), Math.min(zb[1], q[1]), Math.max(zb[2], q[2]), Math.max(zb[3], q[3])]; });
      var vg = function (x, y) { var r0 = Math.min(W, H) * .35, r1 = Math.max(W, H) * .9, dd = Math.sqrt((x - W * .5) * (x - W * .5) + (y - H * .45) * (y - H * .45)); return .34 * Math.max(0, Math.min(1, (dd - r0) / (r1 - r0))); };
      s.vg = vg;
      s.st.forEach(function (c) { c.z = rs.some(function (q) { return hit(q, c.x - 1, c.y - 1, c.x + c.r + 1, c.y + c.r + 1); });
        if (c.z) { zb = [Math.min(zb[0], c.x - 1), Math.min(zb[1], c.y - 1), Math.max(zb[2], c.x + c.r + 1), Math.max(zb[3], c.y + c.r + 1)]; return; }
        /* a live star is drawn over the grain, so it carries the grain's colour: star' = grain over star */
        var ix = ((Math.floor(c.x) % 128) + 128) % 128, iy = ((Math.floor(c.y) % 128) + 128) % 128, o = (iy * 128 + ix) * 4, an = id.data[o + 3] / 255, av = vg(c.x + c.r * .5, c.y + c.r * .5), al = av + an * (1 - av);
        var cv = [14, 16, 34], cs = [222, 226, 248], col = [0, 1, 2].map(function (m) { return Math.round(cs[m] * (1 - al) + av * cv[m] + (1 - av) * an * id.data[o + m]); });
        c.col = 'rgba(' + col.join(',') + ','; });
      s.z = ir(zb[0], zb[1], zb[2], zb[3]);
      var X0 = mk(W, H), xg = X0[1];
      xg.drawImage(s.sky, 0, 0, W, H); xg.drawImage(s.land, 0, 0, W, H);
      xg.save(); xg.beginPath(); xg.rect(0, 0, PW / D, PH / D); s.lv.forEach(function (q) { xg.rect(q[0] / D, q[1] / D, (q[2] - q[0]) / D, (q[3] - q[1]) / D); }); xg.clip('evenodd'); xg.drawImage(s.gr, 0, 0, W, H); xg.restore();
      var X1 = mk(W, H); X1[1].setTransform(1, 0, 0, 1, 0, 0); X1[1].drawImage(X0[0], 0, 0); X1[1].setTransform(D, 0, 0, D, 0, 0);
      s.X = [X0, X1];
    } }
