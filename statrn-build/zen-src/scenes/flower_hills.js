    { name: 'flower hills', snd: ['wind', 'birds'], draw: function (t, dt) {
      var s = this.s || (this.s = {}), key = W + 'x' + H + 'x' + DPR, i, c, x, y, a, b, e, v, sp;
      if (s.key !== key) { this.build(s); s.key = key; }
      var T = t * speed, rg = s.rg;
      cx.drawImage(s.sky, 0, 0, W, H);
      /* clouds drift slowly to the right, far ones slower */
      for (i = 0; i < s.cl.length; i++) { c = s.cl[i]; sp = W + c.w; x = ((c.x + T * c.v) % sp) - c.w; cx.drawImage(c.img, x, c.y, c.w, c.h); }
      /* a pair of swallows wheeling high up */
      cx.strokeStyle = 'rgba(16,30,62,.8)'; cx.lineWidth = 1.3; cx.lineCap = 'round'; cx.beginPath();
      for (i = 0; i < s.bd.length; i++) { c = s.bd[i]; var bp = ((T + c.o) % c.T) / c.T; x = -60 + bp * (W + 120); y = c.y + Math.sin(bp * 6.283 * 2 + c.p) * H * .03; b = Math.sin(T * c.f + c.p) * c.s * .7;
        cx.moveTo(x - c.s, y - b); cx.quadraticCurveTo(x - c.s * .4, y - b * .3 - c.s * .25, x, y); cx.quadraticCurveTo(x + c.s * .4, y - b * .3 - c.s * .25, x + c.s, y - b); }
      cx.stroke(); cx.lineCap = 'butt';
      /* the little red tram climbing along the ridge */
      var L = s.tl, sp2 = W + L * 2 + s.tg, tx = ((T * s.tv + s.t0) % sp2) - L * 1.1, ty = rg(tx), ang = Math.atan((rg(tx + L * .3) - rg(tx - L * .3)) / (L * .6));
      cx.save(); cx.translate(tx, ty + s.tb + Math.sin(T * 6.1) * .25 + Math.sin(T * 2.3) * .2); cx.rotate(ang); cx.drawImage(s.tram, -s.tw / 2, -s.th, s.tw, s.th); cx.restore();
      cx.drawImage(s.field, 0, 0, W, H);
      cx.save(); cx.translate(tx + L * .08, ty + 2); cx.rotate(ang); cx.fillStyle = 'rgba(70,58,22,.28)'; cx.beginPath(); cx.ellipse(0, 0, L * .5, Math.max(1.5, L * .018), 0, 0, 6.283); cx.fill(); cx.restore();
      /* cloud shadows and wind sheen roll over the field */
      cx.save(); cx.clip(s.fp);
      for (i = 0; i < s.sh.length; i++) { c = s.sh[i]; sp = W + c.w; x = ((c.x + T * c.v) % sp) - c.w; cx.globalAlpha = c.a; cx.drawImage(s.shi, x, rg(x + c.w * .5) + c.dy, c.w, c.h); }
      for (i = 0; i < s.wv.length; i++) { c = s.wv[i]; var ph = (T * c.v + c.p) % 1; x = -c.w + ph * (W + c.w * 2); y = rg(x) + c.d * (H - rg(x)); cx.globalAlpha = c.a * Math.sin(ph * Math.PI);
        cx.save(); cx.translate(x, y); cx.rotate(s.sa); cx.drawImage(s.wvi, -c.w * .5, -c.h * .5, c.w, c.h); cx.restore(); }
      cx.restore(); cx.globalAlpha = 1;
      /* near flowers and grass swaying in gusts */
      var g1 = T * 1, g2 = T * 2.5, ge = T * .19, G = s.gs, F = s.fl;
      for (i = 0; i < G.length; i++) { c = G[i]; v = .5 + .5 * Math.sin(ge - c.x * .003); e = .3 + .7 * v * v; c.d = (e * (.6 * Math.sin(g1 + c.x * .007) + .3 * Math.sin(g2 + c.x * .019 + c.p)) + c.l) * c.h * .34; }
      for (i = 0; i < F.length; i++) { c = F[i]; v = .5 + .5 * Math.sin(ge - c.x * .003); e = .3 + .7 * v * v; c.d = (e * (.6 * Math.sin(g1 + c.x * .007) + .3 * Math.sin(g2 + c.x * .019 + c.p)) + c.l) * c.h * .3; }
      cx.lineWidth = 1.2; cx.strokeStyle = '#2C5536'; cx.beginPath();
      for (i = 0; i < G.length; i += 2) { c = G[i]; cx.moveTo(c.x, c.y); cx.quadraticCurveTo(c.x + c.d * .25, c.y - c.h * .6, c.x + c.d, c.y - c.h); }
      cx.stroke(); cx.strokeStyle = '#4D7B44'; cx.beginPath();
      for (i = 1; i < G.length; i += 2) { c = G[i]; cx.moveTo(c.x, c.y); cx.quadraticCurveTo(c.x + c.d * .25, c.y - c.h * .6, c.x + c.d, c.y - c.h); }
      cx.stroke(); cx.strokeStyle = '#335E3A'; cx.lineWidth = 1; cx.beginPath();
      for (i = 0; i < F.length; i++) { c = F[i]; cx.moveTo(c.x, c.y); cx.quadraticCurveTo(c.x + c.d * .2, c.y - c.h * .55, c.x + c.d, c.y - c.h); }
      cx.stroke();
      for (i = 0; i < F.length; i++) { c = F[i]; cx.drawImage(s.sp[c.k], c.x + c.d - c.s * .5, c.y - c.h - c.s * .5, c.s, c.s); }
      cx.drawImage(s.gr, 0, 0, W, H);
    }, build: function (s) {
      var port = W < H, sd = 9157, rn = function () { sd = sd * 16807 % 2147483647; return (sd - 1) / 2147483646; };
      var mk = function (w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w * DPR)); c.height = Math.max(1, Math.ceil(h * DPR)); var g = c.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0); return [c, g]; };
      var hx = function (h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; };
      var jit = function (h, n) { var p = hx(h); return 'rgb(' + [0, 1, 2].map(function (k) { return Math.max(0, Math.min(255, Math.round(p[k] + (rn() - .5) * n))); }).join(',') + ')'; };
      var pick = function (a) { return a[Math.floor(rn() * a.length)]; };
      var i, j, k, x, y, r, gr, g, q, u, v, sc = Math.min(1.25, Math.max(.75, H / 800));
      var y0 = H * (port ? .6 : .7), y1 = H * (port ? .52 : .545), Hb = H - (port ? 150 : 70);
      var rg = function (x) { return y0 + (y1 - y0) * (x / W) + Math.sin(x * .0042 + 1.3) * H * .007 + Math.sin(x * .013 + .2) * H * .0025; };
      s.rg = rg; s.sa = Math.atan((y1 - y0) / W);
      /* deep summer sky, laid in with soft brush dabs */
      var S = mk(W, H); g = S[1];
      gr = g.createLinearGradient(0, 0, 0, y0); gr.addColorStop(0, '#163872'); gr.addColorStop(.45, '#1E4A93'); gr.addColorStop(.8, '#2C61AB'); gr.addColorStop(1, '#3A73B8'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      var SKY = [[22, 56, 114], [30, 74, 147], [44, 97, 171], [58, 115, 184]];
      for (i = 0; i < 2400; i++) { x = rn() * W; y = rn() * y0; var f = y / y0 * 3, a0 = SKY[Math.floor(f)], a1 = SKY[Math.min(3, Math.floor(f) + 1)], fr = f - Math.floor(f);
        g.fillStyle = 'rgba(' + [0, 1, 2].map(function (k) { return Math.round(a0[k] + (a1[k] - a0[k]) * fr + (rn() - .5) * 18); }).join(',') + ',' + (.12 + rn() * .2).toFixed(2) + ')';
        g.beginPath(); g.ellipse(x, y, (6 + rn() * 26) * sc, (3 + rn() * 9) * sc, (rn() - .5) * .5, 0, 6.283); g.fill(); }
      gr = g.createLinearGradient(0, y1 - H * .14, 0, y0); gr.addColorStop(0, 'rgba(110,160,214,0)'); gr.addColorStop(1, 'rgba(110,160,214,.35)'); g.fillStyle = gr; g.fillRect(0, y1 - H * .14, W, y0 - y1 + H * .14);
      s.sky = S[0];
      /* painterly cumulus: dabs coloured by how each lobe faces the sun (upper left) */
      var pcn = 0, pcloud = function (cw, ch, np) { sd = [777, 8888, 31337, 99991][pcn++ % 4]; var C = mk(cw, ch), q = C[1], base = ch * .8, P = [], n, d0 = Math.min(2.9, Math.max(1.6, cw / 340) * sc);
        for (n = 0; n < np; n++) { u = .06 + rn() * .88; var env = Math.pow(Math.sin(u * Math.PI), .8), hh = env * (.35 + .65 * rn()); r = ch * (.1 + rn() * .15) * (.55 + env * .6); P.push([u * cw, base - r * .3 - hh * (base - r * 1.2 - 4), r]); }
        var nb = Math.max(6, Math.round(np * .8)); for (n = 0; n < nb; n++) { u = .04 + (n + rn() * .8) / nb * .9; r = ch * (.1 + rn() * .08) * (.6 + .5 * Math.sin(u * Math.PI)); P.push([u * cw, base - r * .5, r]); }
        var COL = ['#6B90CC', '#86A7DA', '#A8C1E6', '#CEDBEE', '#EEF1EF', '#FBFAF3'], N = Math.round(cw * ch / (d0 * d0 * 5)), m;
        var lamAt = function (px, py, bi) { var nx = (px - bi[0]) / bi[2], ny = (py - bi[1]) / bi[2], lam = -(nx * .5 + ny * .86) * .5 + .45 + (base - py) / base * .38 - .12; return py > base - ch * .14 ? lam - .3 : lam; };
        P.forEach(function (p) { var gg = q.createRadialGradient(p[0] - p[2] * .3, p[1] - p[2] * .45, 0, p[0], p[1], p[2]); var L = (base - p[1]) / base; gg.addColorStop(0, L > .35 ? '#E6ECF0' : '#BFD1EA'); gg.addColorStop(.7, L > .2 ? '#A3BDE4' : '#8CABDC'); gg.addColorStop(1, '#7C9DD4'); q.fillStyle = gg; q.beginPath(); q.arc(p[0], p[1], p[2] * .8, 0, 6.283); q.fill(); });
        q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.moveTo(0, ch); for (n = 0; n <= cw; n += 3) q.lineTo(n, base + 1 + Math.sin(n * .05) * ch * .012 + Math.sin(n * .013 + 2) * ch * .02 + rn() * ch * .015); q.lineTo(cw, ch); q.fill(); q.globalCompositeOperation = 'source-over';
        for (n = 0; n < N; n++) { var px = rn() * cw, py = rn() * ch, best = -1, bi = null;
          for (m = 0; m < P.length; m++) { var dx = px - P[m][0], dy = py - P[m][1], ff = 1 - Math.sqrt(dx * dx + dy * dy) / P[m][2]; if (ff > best) { best = ff; bi = P[m]; } }
          if (best < 0 || (best < .14 && rn() > best / .14)) continue; if (py > base + Math.sin(px * .013 + 2) * ch * .02 + (rn() - .3) * ch * .04) continue;
          var lam = lamAt(px, py, bi) + (rn() - .5) * .16, ci = lam > .8 ? 5 : lam > .63 ? 4 : lam > .48 ? 3 : lam > .33 ? 2 : lam > .17 ? 1 : 0;
          q.fillStyle = jit(COL[ci], 10); q.globalAlpha = .7 + rn() * .3; q.beginPath(); q.ellipse(px, py, d0 * (1.3 + rn() * 1.8), d0 * (.8 + rn() * 1.1), rn() * 3.14, 0, 6.283); q.fill(); }
        q.globalAlpha = 1; return C[0]; };
      var CL = port ? [[W * 1.25, .36, -W * .08, H * .17, 2, 46], [W * .38, .34, W * .5, y1 - H * .075, 3.4, 34], [W * .22, .32, W * .04, H * .4, 2.8, 26], [W * .3, .3, W * .62, H * .1, 1.6, 28]]
                    : [[W * .76, .3, W * .14, H * .1, 2.2, 52], [W * .16, .34, W * .6, y1 - H * .12, 3.6, 34], [W * .1, .32, W * .04, H * .46, 3, 26], [W * .14, .3, W * .82, H * .36, 2.6, 28]];
      s.vk = 1.5 * Math.max(.85, (W / 1280 + .3) / 1.3); s.cl = CL.map(function (d) { var ch = d[0] * d[1]; return { img: pcloud(d[0], ch, d[5]), w: d[0], h: ch, x: d[2] + d[0], y: d[3], v: d[4] * s.vk }; });
      /* the hillside: thousands of dabs of grass and wildflowers laid along the slope */
      var Fc = mk(W, H); q = Fc[1];
      var fp = new Path2D(); fp.moveTo(0, H + 2); for (x = 0; x <= W + 4; x += 4) fp.lineTo(x, rg(x)); fp.lineTo(W + 4, H + 2); fp.closePath(); s.fp = fp;
      gr = q.createLinearGradient(0, y1, 0, Hb); gr.addColorStop(0, '#E2C75A'); gr.addColorStop(.3, '#D4B345'); gr.addColorStop(.62, '#A99A3E'); gr.addColorStop(.82, '#557843'); gr.addColorStop(1, '#3A603E'); q.fillStyle = gr; q.fill(fp);
      var YEL = ['#E3C751', '#D8B640', '#EBD270', '#CDA93A', '#E6C24A'], RED = ['#B8322A', '#C5432E', '#9E2B26', '#CF5431'], GRN = ['#3E6A44', '#4F7C48', '#33593C', '#5E8A4E', '#6E9452'], BLU = ['#3D69B3', '#5684C9', '#2F5698', '#6D96D2'], ORG = ['#DA9531', '#E0A83E', '#C97F2A'];
      var band = function (dd, c0, w, x, ph) { var cc = c0 + .035 * Math.sin(x * .006 + ph) + .02 * Math.sin(x * .017 + ph * 2); return Math.exp(-Math.pow((dd - cc) / w, 2)) * (.55 + .45 * Math.sin(x * .004 + ph * 3)); };
      var ND = Math.round(W * H / (port ? 16 : 20));
      for (i = 0; i < ND; i++) { x = rn() * W; var top = rg(x), dd = Math.pow(rn(), 1.1) * (H - top + 4) / (Hb - top + 4); y = top + dd * (Hb - top + 4);
        var rb = Math.max(band(dd, .2, .03, x, 0), band(dd, .37, .045, x, 1.7), band(dd, .55, .06, x, 3.1)), col, z = rn();
        if (rn() < rb * .8) col = pick(RED);
        else if (dd < .5) col = dd < .1 && z < .45 ? '#E8D68E' : z < .1 ? '#A39A44' : z < .17 ? pick(ORG) : z < .2 ? '#8FA04A' : pick(YEL);
        else col = z < .44 ? pick(GRN) : z < .62 ? pick(BLU) : z < .8 ? (rn() < .5 ? pick(YEL) : pick(ORG)) : z < .93 ? pick(RED) : '#E6E2D2';
        var ln = (1.5 + Math.min(1, dd * dd) * 7) * (.6 + rn() * .8) * sc; q.fillStyle = jit(col, 16); q.beginPath();
        if (dd > .5 && GRN.indexOf(col) >= 0) { q.ellipse(x, y, ln * .22, ln * 1.1, (rn() - .5) * .5, 0, 6.283); } else if (dd > .5) { q.ellipse(x, y, ln * .6, ln * .5, rn() * 3, 0, 6.283); } else q.ellipse(x, y, ln, ln * (.32 + rn() * .3), s.sa + (rn() - .5) * .7, 0, 6.283); q.fill(); }
      for (i = 0; i < W * .7; i++) { x = rn() * W; y = rg(x) + 1; q.strokeStyle = jit(rn() < .6 ? '#C9AE45' : '#8E9A48', 20); q.lineWidth = 1; q.beginPath(); q.moveTo(x, y + 1); q.lineTo(x + (rn() - .5) * 2, y - (1 + rn() * 3) * sc); q.stroke(); }
      q.save(); q.clip(fp); gr = q.createLinearGradient(0, y1, 0, y0 + H * .1); gr.addColorStop(0, 'rgba(206,222,236,.2)'); gr.addColorStop(1, 'rgba(206,222,236,0)'); q.fillStyle = gr; q.fillRect(0, y1 - 10, W, y0 - y1 + H * .1 + 10); q.restore();
      s.field = Fc[0];
      /* cloud shadow and wind sheen sprites */
      var dab = function (e, x0, y0, rx, ry, col) { var z = e.createRadialGradient(0, 0, 0, 0, 0, 1); z.addColorStop(0, 'rgba(' + col + ',.9)'); z.addColorStop(.35, 'rgba(' + col + ',.72)'); z.addColorStop(.7, 'rgba(' + col + ',.22)'); z.addColorStop(1, 'rgba(' + col + ',0)'); e.save(); e.translate(x0, y0); e.scale(rx, ry); e.fillStyle = z; e.beginPath(); e.arc(0, 0, 1, 0, 6.283); e.fill(); e.restore(); };
      var Sh = mk(240, 60), sq = Sh[1]; dab(sq, 120, 30, 116, 29, '44,52,26'); s.shi = Sh[0];
      s.sh = [{ w: W * .55, h: H * .1, x: W * .3, v: 2.2 * s.vk, dy: H * .02, a: .26 }, { w: W * .3, h: H * .07, x: W * 1.1, v: 3.4 * s.vk, dy: H * .12, a: .2 }];
      var Wv = mk(200, 30), wq = Wv[1]; dab(wq, 100, 15, 96, 14, '255,246,206'); s.wvi = Wv[0];
      s.wv = []; for (i = 0; i < 4; i++) s.wv.push({ w: W * (.3 + rn() * .2), h: H * (.025 + rn() * .02), v: .025 + rn() * .02, p: rn(), d: .06 + rn() * .4, a: .12 + rn() * .08 });
      /* the two-car tram, drawn once */
      var Lt = port ? W * .44 : Math.min(W * .2, 290), hb = Lt * .115, hw = hb * .2, pt = hb * 1.05, TW = Lt + 6, TH = hb + hw + pt + 4, C = mk(TW, TH), tq = C[1], rail = TH - 1, by = rail - hw - hb, roof = by - hb * .07;
      var car = function (xa, xb, front) { var w = xb - xa, rr = hb * .2;
        tq.fillStyle = '#A5362C'; tq.beginPath(); tq.moveTo(xa, by + hb); tq.lineTo(xa, by + rr); tq.quadraticCurveTo(xa, by, xa + rr, by); tq.lineTo(xb - rr * (front ? 1.8 : 1), by); tq.quadraticCurveTo(xb, by, xb, by + rr * (front ? 1.6 : 1)); tq.lineTo(xb, by + hb); tq.closePath(); tq.fill();
        tq.fillStyle = '#7F2820'; tq.fillRect(xa, by + hb * .74, w, hb * .26); tq.fillStyle = 'rgba(60,18,14,.5)'; tq.fillRect(xa, by + hb * .7, w, Math.max(.8, hb * .04));
        tq.fillStyle = '#463C39'; tq.beginPath(); tq.moveTo(xa + rr * .6, by + 1); tq.quadraticCurveTo(xa + w * .5, roof - hb * .05, xb - rr * (front ? 1.5 : .6), by + 1); tq.fill();
        tq.fillStyle = 'rgba(236,140,110,.5)'; tq.fillRect(xa + rr, by + .5, w - rr * 2, Math.max(.7, hb * .04));
        var nwn = 7, x0 = xa + w * .05, x1 = xb - w * (front ? .1 : .05), st = (x1 - x0) / nwn, wy = by + hb * .2, wh = hb * .3;
        for (j = 0; j < nwn; j++) { if (j === 3) { tq.fillStyle = '#8A2D25'; tq.fillRect(x0 + j * st + st * .12, wy - hb * .04, st * .76, hb * .74); tq.fillStyle = '#2A3246'; tq.fillRect(x0 + j * st + st * .22, wy, st * .56, wh * .8); continue; }
          tq.fillStyle = '#26304A'; tq.fillRect(x0 + j * st + st * .14, wy, st * .72, wh); tq.fillStyle = 'rgba(120,150,196,.55)'; tq.fillRect(x0 + j * st + st * .14, wy, st * .4, wh * .35); }
        if (front) { tq.fillStyle = '#C0622F'; tq.fillRect(xb - w * .07, by + hb * .12, w * .07, hb * .62); tq.fillStyle = '#26304A'; tq.fillRect(xb - w * .06, wy, w * .05, wh); tq.fillStyle = '#EFE2B4'; tq.beginPath(); tq.arc(xb - w * .03, by + hb * .62, Math.max(1, hb * .07), 0, 6.283); tq.fill(); }
        [xa + w * .2, xb - w * .2].forEach(function (bx) { tq.fillStyle = '#2B2523'; tq.fillRect(bx - w * .09, rail - hw - 1, w * .18, hw * .7); tq.fillStyle = '#1C1817'; [-1, 1].forEach(function (sg) { tq.beginPath(); tq.arc(bx + sg * w * .05, rail - hw * .45, hw * .45, 0, 6.283); tq.fill(); }); });
        tq.fillStyle = 'rgba(40,10,8,.25)'; tq.fillRect(xa, by + hb * .9, w, hb * .1); };
      car(3, 3 + Lt * .485, false); car(3 + Lt * .505, 3 + Lt, true);
      tq.fillStyle = '#2B2523'; tq.fillRect(3 + Lt * .48, by + hb * .62, Lt * .03, hb * .16);
      var px = 3 + Lt * .8, pw = Lt * .09, ptop = roof - pt * .85; tq.strokeStyle = '#2C2828'; tq.lineWidth = Math.max(.9, Lt / 260); tq.beginPath();
      tq.moveTo(px - pw * .5, roof + 1); tq.lineTo(px + pw * .05, roof - pt * .42); tq.lineTo(px - pw * .25, ptop); tq.moveTo(px + pw * .45, roof + 1); tq.lineTo(px + pw * .05, roof - pt * .42);
      tq.moveTo(px - pw * .65, ptop); tq.lineTo(px + pw * .3, ptop); tq.stroke(); tq.fillStyle = '#2C2828'; tq.fillRect(px - pw * .55, roof - 1, pw * 1.1, 2);
      s.tram = C[0]; s.tw = TW; s.th = TH; s.tl = Lt; s.tb = 1 + hw * .5; s.tv = port ? 5 : 9 * W / 1280; s.tg = W * .4; s.t0 = W * .55 + Lt * 1.1;
      /* animated foreground flowers */
      var HC = [['#E3C34A', '#F0D468', '#C9A436'], ['#BC3229', '#D24A33', '#A32A24'], ['#3E6AB5', '#5A88CB', '#3359A0'], ['#DB9130', '#E8A642', '#C47A27'], ['#E8E4D6', '#F2EFE4', '#D4D0C2']];
      s.sp = [];
      for (k = 0; k < 5; k++) for (j = 0; j < 3; j++) { var Sp = mk(20, 20), pq = Sp[1], nd = 4 + Math.floor(rn() * 4);
        for (i = 0; i < nd; i++) { u = rn() * 6.283; v = Math.sqrt(rn()) * 5; x = 10 + Math.cos(u) * v; y = 10 + Math.sin(u) * v * .8; r = 1.8 + rn() * 1.6;
          pq.fillStyle = jit(HC[k][2], 14); pq.beginPath(); pq.ellipse(x + .8, y + 1, r, r * .8, rn() * 3, 0, 6.283); pq.fill();
          pq.fillStyle = jit(HC[k][rn() < .5 ? 0 : 1], 14); pq.beginPath(); pq.ellipse(x - .3, y - .4, r * .8, r * .65, rn() * 3, 0, 6.283); pq.fill(); }
        s.sp.push(Sp[0]); }
      s.fl = []; var NF = port ? 460 : 820, yA;
      for (i = 0; i < NF; i++) { x = rn() * (W + 20) - 10; yA = rg(x) + .5 * (Hb - rg(x)); k = Math.pow(rn(), .8); y = yA + k * (H + 12 - yA); var sz = (3 + 9 * Math.pow(k, 1.3)) * (.7 + rn() * .6) * sc, z = rn();
        s.fl.push({ x: x, y: y, s: sz, h: sz * (1.3 + rn() * 1.8), k: (z < .26 ? 0 : z < .5 ? 1 : z < .76 ? 2 : z < .92 ? 3 : 4) * 3 + Math.floor(rn() * 3), l: (rn() - .5) * .6, p: rn() * 6.283, d: 0 }); }
      s.fl.sort(function (p, q) { return p.y - q.y; });
      s.gs = []; for (i = 0; i < (port ? 260 : 460); i++) { x = rn() * (W + 20) - 10; yA = rg(x) + .47 * (Hb - rg(x)); k = Math.pow(rn(), .8); s.gs.push({ x: x, y: yA + k * (H + 12 - yA), h: (5 + 26 * Math.pow(k, 1.3)) * (.6 + rn() * .8) * sc, l: (rn() - .3) * .7, p: rn() * 6.283, d: 0 }); }
      s.bd = [{ y: H * (port ? .14 : .08), T: 70, o: 10, s: 4.5, f: 3.2, p: 0 }, { y: H * (port ? .17 : .1), T: 70, o: 7.5, s: 4, f: 3.6, p: 2 }];
      /* fine grain, like gouache on paper */
      var Gc = mk(W, H), gq = Gc[1], gt = document.createElement('canvas'); gt.width = gt.height = 128; var gx = gt.getContext('2d'), id = gx.createImageData(128, 128);
      for (i = 0; i < 128 * 128; i++) { v = rn() < .5 ? 30 : 250; id.data[i * 4] = v; id.data[i * 4 + 1] = v * .97; id.data[i * 4 + 2] = v * .9; id.data[i * 4 + 3] = rn() * 15; }
      gx.putImageData(id, 0, 0); gq.fillStyle = gq.createPattern(gt, 'repeat'); gq.fillRect(0, 0, W, H);
      gr = gq.createRadialGradient(W * .5, H * .45, Math.min(W, H) * .4, W * .5, H * .45, Math.max(W, H) * .95); gr.addColorStop(0, 'rgba(10,20,40,0)'); gr.addColorStop(1, 'rgba(10,20,40,.22)'); gq.fillStyle = gr; gq.fillRect(0, 0, W, H);
      s.gr = Gc[0];
    } }
