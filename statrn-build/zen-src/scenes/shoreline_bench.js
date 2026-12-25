    { name: 'shoreline bench', snd: ['lapping', 'gulls', 'wind'], draw: function (t, dt) {
      var s = this.s || (this.s = {}), sp = speed, port = W < H, i, k, x, y, a, p, g, gr, A;
      if (!s.nz) {
        s.nz = document.createElement('canvas'); s.nz.width = s.nz.height = 160;
        var ng = s.nz.getContext('2d'), nd = ng.createImageData(160, 160);
        for (i = 0; i < nd.data.length; i += 4) { var nv = Math.random() < .5 ? 0 : 255; nd.data[i] = nd.data[i + 1] = nd.data[i + 2] = nv; nd.data[i + 3] = Math.random() * 15; }
        ng.putImageData(nd, 0, 0);
      }
      if (s.W !== W || s.H !== H || s.D !== DPR) {
        s.W = W; s.H = H; s.D = DPR;
        var seed = 9187, rn = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
        var mk = function (w, h) { var c2 = document.createElement('canvas'); c2.width = Math.max(1, Math.ceil(w * DPR)); c2.height = Math.max(1, Math.ceil(h * DPR)); var g2 = c2.getContext('2d'); g2.setTransform(DPR, 0, 0, DPR, 0, 0); return [c2, g2]; };
        var u = s.u = port ? Math.min(W / 390, H / 844) : Math.min(W / 1280, H / 800);
        var L = s.L = port
          ? { hz: H * .46, rt: H * .553, rb: H * .592, gt: H * .627, gb: H * .705, pt: H * .752, lx: W * .17, lb: H * .722, lt: H * .14, bx: W * .43, bh: H * .13 }
          : { hz: H * .52, rt: H * .628, rb: H * .668, gt: H * .702, gb: H * .77, pt: H * .805, lx: W * .2, lb: H * .786, lt: H * .17, bx: W * .6, bh: H * .135 };
        var area = W * H / (1280 * 800);
        /* --- sky --- */
        A = mk(W, L.hz + 2); g = A[1]; s.sky = A[0];
        gr = g.createLinearGradient(0, 0, 0, L.hz);
        gr.addColorStop(0, '#869f9e'); gr.addColorStop(.3, '#9db09f'); gr.addColorStop(.62, '#c7be9b'); gr.addColorStop(.87, '#dfc796'); gr.addColorStop(1, '#e6cc9a');
        g.fillStyle = gr; g.fillRect(0, 0, W, L.hz + 2);
        gr = g.createRadialGradient(-W * .08, L.hz * .95, 0, -W * .08, L.hz * .95, W * .8); gr.addColorStop(0, 'rgba(246,212,158,.42)'); gr.addColorStop(1, 'rgba(246,212,158,0)');
        g.fillStyle = gr; g.fillRect(0, 0, W, L.hz + 2);
        gr = g.createLinearGradient(0, L.hz - 50 * u, 0, L.hz); gr.addColorStop(0, 'rgba(236,214,174,0)'); gr.addColorStop(1, 'rgba(236,214,174,.45)');
        g.fillStyle = gr; g.fillRect(0, L.hz - 50 * u, W, 52 * u);
        for (i = 0; i < 2200 * area; i++) { g.fillStyle = rn() < .5 ? 'rgba(255,245,225,.05)' : 'rgba(60,70,70,.04)'; g.fillRect(rn() * W, rn() * L.hz, 1.2, 1.2); }
        /* high thin clouds, two tiling strips */
        var cloud = function (h, n, al, yc) {
          var C = mk(W, h), c2 = C[1];
          for (var j = 0; j < n; j++) {
            var xx = rn() * W, yy = h * (yc + (rn() - .5) * .5), ww = (60 + rn() * 220) * u, hh = (2.5 + rn() * 7) * u;
            for (var q = 0; q < 6; q++) {
              var ex = xx + (rn() - .5) * ww, ey = yy + (rn() - .5) * hh * 2, rw = ww * (.2 + rn() * .3), rh = hh * (.4 + rn() * .6);
              for (var rp = -1; rp <= 1; rp++) {
                c2.fillStyle = 'rgba(196,184,160,' + (al * .55).toFixed(3) + ')'; c2.beginPath(); c2.ellipse(ex + rp * W, ey + rh * .5, rw, rh, 0, 0, 6.283); c2.fill();
                c2.fillStyle = 'rgba(250,236,208,' + (al * .9).toFixed(3) + ')'; c2.beginPath(); c2.ellipse(ex + rp * W - rw * .1, ey - rh * .2, rw * .85, rh * .6, 0, 0, 6.283); c2.fill();
              }
            }
          }
          /* soften once (drawn three times across so the tile still joins); browsers without canvas filters get a scaled stand-in */
          var B = mk(W, h), bq = B[1]; bq.setTransform(1, 0, 0, 1, 0, 0);
          if ('filter' in bq) { bq.filter = 'blur(' + (3.6 * u * DPR).toFixed(1) + 'px)'; for (q = -1; q <= 1; q++) bq.drawImage(C[0], q * C[0].width, 0); bq.filter = 'none'; }
          else { bq.drawImage(C[0], 0, 0); soft(B[0], 3.6 * u * DPR); }
          return B[0];
        };
        var soft = function (c, px) { var L = [c], w = c.width, h = c.height, m, q; for (; px > 1.5; px /= 2) { w = Math.max(1, Math.ceil(w / 2)); h = Math.max(1, Math.ceil(h / 2)); m = document.createElement('canvas'); m.width = w; m.height = h; m.getContext('2d').drawImage(L[L.length - 1], 0, 0, w, h); L.push(m); } for (var z = L.length - 2; z >= 0; z--) { q = L[z].getContext('2d'); q.save(); q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.globalCompositeOperation = 'copy'; q.drawImage(L[z + 1], 0, 0, L[z].width, L[z].height); q.restore(); } };
        s.c1 = cloud(L.hz * .45, 12, .2, .45); s.c2 = cloud(L.hz * .3, 16, .22, .6); s.cv = Math.max(1, .62 * W / 390 / u);
        /* --- sea --- */
        var sh = L.rb - L.hz + 4; A = mk(W, sh); g = A[1]; s.sea = A[0]; s.sh = sh;
        gr = g.createLinearGradient(0, 0, 0, sh);
        gr.addColorStop(0, '#9a9f99'); gr.addColorStop(.2, '#8e999b'); gr.addColorStop(.7, '#7c8b91'); gr.addColorStop(1, '#74838a');
        g.fillStyle = gr; g.fillRect(0, 0, W, sh);
        gr = g.createLinearGradient(0, 0, 0, sh * .45); gr.addColorStop(0, 'rgba(226,208,172,.38)'); gr.addColorStop(1, 'rgba(226,208,172,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, sh * .45);
        gr = g.createRadialGradient(W * .05, 0, 0, W * .05, 0, W * .55); gr.addColorStop(0, 'rgba(236,204,150,.28)'); gr.addColorStop(1, 'rgba(236,204,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, sh);
        var ripples = function (g2, n, amp, wrap) {
          for (var j = 0; j < n; j++) {
            var f = Math.pow(rn(), 1.5), yy = f * (L.rt - L.hz + 6 * u), xx = rn() * W, l = (5 + rn() * 26) * (.25 + f * 1.6) * u, th = (.35 + f * .9) * (.6 + rn() * .6) * u;
            var lt = rn() < .5, al = amp * (.05 + rn() * .13);
            g2.fillStyle = lt ? 'rgba(238,222,190,' + al.toFixed(3) + ')' : 'rgba(52,66,74,' + al.toFixed(3) + ')';
            g2.beginPath(); g2.ellipse(xx, yy, l, th, 0, 0, 6.283); g2.fill();
            if (wrap && xx + l > W) { g2.beginPath(); g2.ellipse(xx - W, yy, l, th, 0, 0, 6.283); g2.fill(); }
          }
        };
        ripples(g, Math.round(3200 * area), 1, false);
        g.fillStyle = 'rgba(70,82,88,.1)'; g.fillRect(0, 0, W, 1);
        A = mk(W, sh); ripples(A[1], Math.round(2200 * area), 1, true); s.rip = A[0];
        s.gl = []; for (i = 0; i < 90; i++) { var gf = Math.pow(rn(), 1.3); s.gl.push({ x: W * Math.pow(rn(), 1.5), y: L.hz + 1 + gf * (L.rt - L.hz), l: (2 + rn() * 7) * (.3 + gf) * u, w: 1 + rn() * 2.5, ph: rn() * 6.28 }); }
        s.fm = []; for (i = 0; i < 110; i++) s.fm.push({ x: rn() * W, dy: (rn() * 7 - 2) * u, l: (2 + rn() * 6) * u, ph: rn() * 6.28 });
        /* --- ground: sand, grass, path, cast shadows --- */
        var g0 = L.rb - 10 * u; A = mk(W, H - g0); g = A[1]; s.gnd = A[0]; s.g0 = g0; g.translate(0, -g0);
        gr = g.createLinearGradient(0, g0, 0, L.gt + 10 * u); gr.addColorStop(0, '#cdb287'); gr.addColorStop(1, '#bb9f74');
        g.fillStyle = gr; g.fillRect(0, g0, W, L.gt + 12 * u - g0);
        for (i = 0; i < 4000 * area; i++) { g.fillStyle = rn() < .5 ? 'rgba(255,236,200,.14)' : 'rgba(90,70,46,.13)'; g.fillRect(rn() * W, g0 + rn() * (L.gt - g0 + 8 * u), 1.1 * u, 1.1 * u); }
        for (i = 0; i < 60; i++) { x = rn() * W; y = g0 + rn() * (L.gt - g0); g.fillStyle = 'rgba(96,74,48,.1)'; g.beginPath(); g.ellipse(x, y, (2 + rn() * 3) * u, 1 * u, 0, 0, 6.283); g.fill(); }
        var gtop = [], gpath = new Path2D();
        gpath.moveTo(-4, L.pt + 4 * u);
        for (x = -4; x <= W + 4; x += 3) { y = L.gt + Math.sin(x * .007 + 1) * 3 * u + Math.sin(x * .05) * 1.2 * u + (rn() - .5) * 2.4 * u; gtop.push([x, y]); gpath.lineTo(x, y); }
        gpath.lineTo(W + 4, L.pt + 4 * u); gpath.closePath(); s.gtop = gtop;
        gr = g.createLinearGradient(0, L.gt, 0, L.pt); gr.addColorStop(0, '#76743c'); gr.addColorStop(.4, '#5a6230'); gr.addColorStop(1, '#3c4524');
        g.fillStyle = gr; g.fill(gpath);
        g.save(); g.clip(gpath);
        for (i = 0; i < 10; i++) { x = rn() * W; y = L.gt + rn() * (L.pt - L.gt) * .6; var rw = (30 + rn() * 90) * u; gr = g.createRadialGradient(x, y, 0, x, y, rw); gr.addColorStop(0, 'rgba(190,166,120,.35)'); gr.addColorStop(1, 'rgba(190,166,120,0)'); g.save(); g.translate(x, y); g.scale(1, .18); g.translate(-x, -y); g.fillStyle = gr; g.fillRect(x - rw, y - rw, rw * 2, rw * 2); g.restore(); }
        var gc = ['#232b17', '#353f20', '#4c5629', '#686b36', '#8c8648', '#ad9f62'], gp = [];
        for (i = 0; i < gc.length; i++) gp.push(new Path2D());
        for (i = 0; i < 14000 * area; i++) {
          x = rn() * W; y = L.gt - 3 * u + rn() * (L.pt - L.gt + 6 * u); var dp = (y - L.gt) / (L.pt - L.gt), ln = (2 + rn() * 5) * (.6 + dp) * u, an = -1.57 + (rn() - .5) * .8;
          var bi = Math.max(0, Math.min(gc.length - 1, Math.floor((.7 - dp * .55 + (rn() - .5) * .8) * gc.length)));
          gp[bi].moveTo(x, y); gp[bi].lineTo(x + Math.cos(an) * ln, y + Math.sin(an) * ln);
        }
        g.lineCap = 'round'; for (i = 0; i < gc.length; i++) { g.strokeStyle = gc[i]; g.globalAlpha = .6; g.lineWidth = .9 * u; g.stroke(gp[i]); } g.globalAlpha = 1;
        g.restore();
        gr = g.createLinearGradient(0, L.pt, 0, H); gr.addColorStop(0, '#3e3d39'); gr.addColorStop(1, '#2a2a28');
        g.fillStyle = gr; g.fillRect(0, L.pt + 2 * u, W, H - L.pt);
        gr = g.createLinearGradient(0, L.pt, 0, L.pt + 60 * u); gr.addColorStop(0, 'rgba(200,170,120,.12)'); gr.addColorStop(1, 'rgba(200,170,120,0)'); g.fillStyle = gr; g.fillRect(0, L.pt, W, 60 * u);
        for (i = 0; i < 6000 * area; i++) { g.fillStyle = rn() < .5 ? 'rgba(200,190,170,.08)' : 'rgba(0,0,0,.14)'; g.fillRect(rn() * W, L.pt + rn() * (H - L.pt), 1.2 * u, 1.2 * u); }
        g.strokeStyle = 'rgba(16,16,14,.55)'; g.lineWidth = .9 * u; g.beginPath(); x = W * .58; y = L.pt + 3 * u; g.moveTo(x, y);
        while (y < H) { x += (rn() - .45) * 9 * u; y += (4 + rn() * 7) * u; g.lineTo(x, y); } g.stroke();
        for (i = 0; i < W / (2.5 * u); i++) { x = rn() * W; g.strokeStyle = rn() < .5 ? 'rgba(40,52,24,.8)' : 'rgba(90,100,48,.6)'; g.beginPath(); g.moveTo(x, L.pt); g.lineTo(x + (rn() - .3) * 3 * u, L.pt + (1 + rn() * 4) * u); g.stroke(); }
        /* long low-sun shadows falling to the right */
        var bw = L.bh * 1.9, b = L.bh / 100; s.bw = bw;
        gr = g.createLinearGradient(L.lx, 0, L.lx + W * .55, 0); gr.addColorStop(0, 'rgba(18,22,10,.55)'); gr.addColorStop(1, 'rgba(18,22,10,0)');
        g.fillStyle = gr; for (k = 0; k < 2; k++) { var sw0 = k ? 2 * u : 0; g.beginPath(); g.moveTo(L.lx - 4 * u - sw0, L.lb + 1 * u); g.lineTo(L.lx + 4 * u + sw0, L.lb - 2 * u); g.lineTo(L.lx + W * .55, L.lb + W * .018 - sw0); g.lineTo(L.lx + W * .55, L.lb + W * .03 + sw0); g.closePath(); g.fill(); }
        gr = g.createLinearGradient(L.bx, 0, L.bx + bw * 1.7, 0); gr.addColorStop(0, 'rgba(18,22,10,.5)'); gr.addColorStop(1, 'rgba(18,22,10,.08)');
        g.fillStyle = gr; g.beginPath(); g.moveTo(L.bx, L.gb + 1 * u); g.lineTo(L.bx + bw, L.gb - 1 * u); g.lineTo(L.bx + bw * 1.65, L.gb + 6 * b); g.lineTo(L.bx + bw * .6, L.gb + 9 * b); g.closePath(); g.fill();
        g.fillStyle = 'rgba(12,14,8,.3)'; for (k = 0; k < 3; k++) { g.beginPath(); g.ellipse(L.bx + bw * .5, L.gb, bw * (.5 + k * .03), (4 + k * 1.5) * b, 0, 0, 6.283); g.fill(); }
        /* --- breakwater rocks --- */
        var r0 = L.rt - 16 * u; A = mk(W, L.rb - r0 + 14 * u); g = A[1]; s.rk = A[0]; s.r0 = r0; g.translate(0, -r0);
        g.fillStyle = '#34312c'; g.beginPath(); g.moveTo(-10, L.rt + 7 * u);
        for (x = -10; x <= W + 10; x += 20) g.lineTo(x, L.rt + 5 * u + rn() * 4 * u); g.lineTo(W + 10, L.rb + 3 * u); g.lineTo(-10, L.rb + 3 * u); g.closePath(); g.fill();
        var rows = [[L.rt + 3 * u, 9, 19], [L.rt + (L.rb - L.rt) * .45, 12, 24], [L.rb - 6 * u, 14, 28]];
        for (k = 0; k < rows.length; k++) {
          x = -20 * u;
          while (x < W + 20 * u) {
            var sz = (rows[k][1] + rn() * (rows[k][2] - rows[k][1])) * u * (port ? .8 : 1), rx = sz * (.7 + rn() * .6), ry = sz * (.4 + rn() * .35), cy = rows[k][0] + (rn() - .5) * 4 * u, nv2 = 5 + Math.floor(rn() * 3), rot = (rn() - .5) * .5;
            var rp2 = new Path2D();
            for (i = 0; i < nv2; i++) { var aa = i / nv2 * 6.283 + (rn() - .5) * .5, rr = .75 + rn() * .35, px = x + Math.cos(aa + rot) * rx * rr, py = cy + Math.sin(aa + rot) * ry * rr; if (rn() < .5 && py < cy - ry * .55) py = cy - ry * (.55 + rn() * .2); if (i === 0) rp2.moveTo(px, py); else rp2.lineTo(px, py); }
            rp2.closePath();
            var cr = 96 + rn() * 58, cg = cr - 6 - rn() * 10, cb = cg - 8 - rn() * 14;
            g.fillStyle = 'rgb(' + (cr | 0) + ',' + (cg | 0) + ',' + (cb | 0) + ')'; g.fill(rp2);
            g.save(); g.clip(rp2);
            gr = g.createLinearGradient(x - rx, cy - ry, x + rx * .7, cy + ry); gr.addColorStop(0, 'rgba(252,214,156,.42)'); gr.addColorStop(.45, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(14,12,12,.6)');
            g.fillStyle = gr; g.fillRect(x - rx * 1.4, cy - ry * 1.4, rx * 2.8, ry * 2.8);
            for (i = 0; i < 16; i++) { g.fillStyle = rn() < .5 ? 'rgba(255,240,215,.13)' : 'rgba(20,18,16,.2)'; g.fillRect(x + (rn() - .5) * rx * 2, cy + (rn() - .5) * ry * 2, (.8 + rn()) * u, (.8 + rn()) * u); }
            g.fillStyle = 'rgba(20,18,15,.35)'; g.fillRect(x - rx, cy + ry * .55, rx * 2, ry);
            g.restore();
            x += rx * (.9 + rn() * .6);
          }
        }
        /* --- lamp post and bench (static foreground) --- */
        A = mk(W, H); g = A[1]; s.fg = A[0];
        var lx = L.lx, lb = L.lb, lt = L.lt;
        var lit = function (x0, w) { var q = g.createLinearGradient(x0, 0, x0 + w, 0); q.addColorStop(0, 'rgba(255,222,170,.32)'); q.addColorStop(.45, 'rgba(255,222,170,0)'); q.addColorStop(1, 'rgba(0,0,0,.32)'); return q; };
        g.fillStyle = '#8f887a'; g.fillRect(lx - 14 * u, lb - 10 * u, 28 * u, 10 * u); g.beginPath(); g.ellipse(lx, lb, 14 * u, 3.5 * u, 0, 0, 3.1416); g.fill();
        g.fillStyle = lit(lx - 14 * u, 28 * u); g.fillRect(lx - 14 * u, lb - 10 * u, 28 * u, 10 * u);
        g.fillStyle = '#a59d8c'; g.beginPath(); g.ellipse(lx, lb - 10 * u, 14 * u, 3.5 * u, 0, 0, 6.283); g.fill();
        g.fillStyle = '#1d1c1a'; g.beginPath(); g.moveTo(lx - 8 * u, lb - 10 * u); g.lineTo(lx + 8 * u, lb - 10 * u); g.lineTo(lx + 4 * u, lb - 30 * u); g.lineTo(lx - 4 * u, lb - 30 * u); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(lx - 3.6 * u, lb - 30 * u); g.lineTo(lx + 3.6 * u, lb - 30 * u); g.lineTo(lx + 2.6 * u, lt); g.lineTo(lx - 2.6 * u, lt); g.closePath(); g.fill();
        var cl = [lb - 32 * u, lt + (lb - lt) * .55, lt + 4 * u]; for (i = 0; i < 3; i++) g.fillRect(lx - 4.6 * u, cl[i] - 1.5 * u, 9.2 * u, 3 * u);
        g.strokeStyle = 'rgba(214,176,122,.45)'; g.lineWidth = .9 * u; g.beginPath(); g.moveTo(lx - 3 * u, lb - 31 * u); g.lineTo(lx - 2.1 * u, lt + 6 * u); g.stroke();
        g.fillStyle = '#1d1c1a'; g.fillRect(lx - 3.5 * u, lt - 6 * u, 7 * u, 7 * u);
        var shT = lt - 31 * u, shB = lt - 19 * u, sw2 = 30 * u;
        g.beginPath(); g.moveTo(lx - 3 * u, shT); g.lineTo(lx + 3 * u, shT); g.lineTo(lx + sw2, shB);
        for (i = 8; i >= 0; i--) { var sx = lx - sw2 + i * sw2 * 2 / 8; g.quadraticCurveTo(sx + sw2 / 8, shB + 3 * u, sx, shB); }
        g.closePath(); g.fillStyle = '#22211e'; g.fill();
        gr = g.createLinearGradient(lx - sw2, 0, lx + sw2, 0); gr.addColorStop(0, 'rgba(240,200,140,.25)'); gr.addColorStop(.5, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.2)'); g.fillStyle = gr; g.fill();
        g.strokeStyle = '#1d1c1a'; g.lineWidth = 2 * u; g.lineCap = 'round'; g.beginPath(); g.moveTo(lx, shT); g.lineTo(lx, shT - 30 * u); g.arc(lx - 7 * u, shT - 30 * u, 7 * u, 0, -Math.PI, true); g.lineTo(lx - 14 * u, shT - 25 * u); g.stroke();
        g.fillStyle = '#1d1c1a'; g.beginPath(); g.arc(lx, shT - 1 * u, 3 * u, 0, 6.283); g.fill();
        s.glo = [lx, lt - 10 * u, 11 * u, shB];
        /* green street sign on a short bracket arm, a little sun-faded and rust-streaked at the bolts */
        var sg = port ? Math.max(u, Math.min(1, W / 390)) : u, sW = (port ? 150 : 178) * sg, sH = (port ? 27 : 31) * sg, sX = lx + 9 * u, sY = lt + (port ? 64 : 58) * u, z2, bl2 = [sX + 9 * sg, sX + sW - 9 * sg];
        g.fillStyle = '#1d1c1a'; g.fillRect(lx - 5 * u, sY - 6 * sg, 10 * u, 3.4 * sg); g.fillRect(lx - 5 * u, sY + sH + 2.6 * sg, 10 * u, 3.4 * sg);
        g.fillRect(lx, sY - 5.4 * sg, sW * .97 + 9 * u, 2.2 * sg); g.fillRect(lx, sY + sH + 3.2 * sg, sW * .3, 2 * sg);
        g.fillStyle = 'rgba(240,206,150,.35)'; g.fillRect(lx + 4 * u, sY - 5.4 * sg, sW * .97 + 5 * u, .7 * sg);
        for (z2 = 0; z2 < 2; z2++) { g.fillStyle = '#1d1c1a'; g.fillRect(bl2[z2] - 1.3 * sg, sY - 4 * sg, 2.6 * sg, 6 * sg); }
        var rrect = function (x0, y0, w, h, r) { g.beginPath(); g.moveTo(x0 + r, y0); g.arcTo(x0 + w, y0, x0 + w, y0 + h, r); g.arcTo(x0 + w, y0 + h, x0, y0 + h, r); g.arcTo(x0, y0 + h, x0, y0, r); g.arcTo(x0, y0, x0 + w, y0, r); g.closePath(); };
        g.fillStyle = 'rgba(24,26,20,.55)'; rrect(sX + 1 * sg, sY + 1.4 * sg, sW, sH, 3 * sg); g.fill();
        gr = g.createLinearGradient(sX, sY, sX + sW * .25, sY + sH); gr.addColorStop(0, '#47735a'); gr.addColorStop(1, '#2f5a45'); g.fillStyle = gr; rrect(sX, sY, sW, sH, 3 * sg); g.fill();
        g.save(); g.clip();
        gr = g.createLinearGradient(sX, 0, sX + sW, 0); gr.addColorStop(0, 'rgba(255,220,166,.16)'); gr.addColorStop(.4, 'rgba(255,220,166,0)'); gr.addColorStop(1, 'rgba(10,18,14,.2)'); g.fillStyle = gr; g.fillRect(sX, sY, sW, sH);
        g.restore();
        g.strokeStyle = 'rgba(236,230,212,.88)'; g.lineWidth = 1.2 * sg; rrect(sX + 2.4 * sg, sY + 2.4 * sg, sW - 4.8 * sg, sH - 4.8 * sg, 2 * sg); g.stroke();
        g.fillStyle = '#EFE9D8'; g.textAlign = 'center'; g.textBaseline = 'middle'; var fz = 16.5 * sg, tx = 'FUTURE RN AHEAD', ff = 'px "Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif';
        g.font = '700 ' + fz.toFixed(1) + ff; var tw2 = g.measureText(tx).width; fz *= (sW - 25 * sg) / tw2; fz = Math.min(fz, sH * .6); g.font = '700 ' + fz.toFixed(1) + ff; g.fillText(tx, sX + sW / 2, sY + sH * .53);
        g.textAlign = 'start'; g.textBaseline = 'alphabetic';
        /* wear: grime along the lower edge, fine scuffs, bolts with faint rust runs */
        g.save(); rrect(sX, sY, sW, sH, 3 * sg); g.clip();
        gr = g.createLinearGradient(0, sY + sH * .6, 0, sY + sH); gr.addColorStop(0, 'rgba(30,28,18,0)'); gr.addColorStop(1, 'rgba(30,28,18,.3)'); g.fillStyle = gr; g.fillRect(sX, sY, sW, sH);
        for (i = 0; i < 150; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(26,40,30,.2)' : 'rgba(232,226,200,.13)'; g.fillRect(sX + Math.random() * sW, sY + Math.random() * sH, (.6 + Math.random() * 1.8) * sg, (.5 + Math.random() * .6) * sg); }
        for (z2 = 0; z2 < 2; z2++) { gr = g.createLinearGradient(0, sY + 3 * sg, 0, sY + 15 * sg); gr.addColorStop(0, 'rgba(120,72,38,.5)'); gr.addColorStop(1, 'rgba(120,72,38,0)'); g.fillStyle = gr; g.fillRect(bl2[z2] - .7 * sg, sY + 3 * sg, 1.5 * sg, 12 * sg); }
        g.restore();
        for (z2 = 0; z2 < 2; z2++) { g.fillStyle = '#a7a294'; g.beginPath(); g.arc(bl2[z2], sY + 3.4 * sg, 1.5 * sg, 0, 6.283); g.fill(); g.fillStyle = 'rgba(40,36,30,.6)'; g.fillRect(bl2[z2] - 1 * sg, sY + 3.2 * sg, 2 * sg, .5 * sg); }
        /* bench, weathered wood */
        var bx = L.bx, gb = L.gb;
        var board = function (x0, y0, w, h, vert) {
          var cr = 104 + rn() * 22, cg = cr - 15 - rn() * 6, cb = cg - 20 - rn() * 8;
          g.fillStyle = 'rgb(' + (cr | 0) + ',' + (cg | 0) + ',' + (cb | 0) + ')'; g.fillRect(x0, y0, w, h);
          g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip();
          var q = vert ? g.createLinearGradient(x0, 0, x0 + w, 0) : g.createLinearGradient(0, y0, 0, y0 + h);
          q.addColorStop(0, 'rgba(255,214,150,.34)'); q.addColorStop(1, 'rgba(20,12,6,.42)'); g.fillStyle = q; g.fillRect(x0, y0, w, h);
          q = g.createLinearGradient(bx, 0, bx + bw, 0); q.addColorStop(0, 'rgba(255,220,168,.1)'); q.addColorStop(1, 'rgba(0,0,0,.14)'); g.fillStyle = q; g.fillRect(x0, y0, w, h);
          var nl = Math.max(3, Math.round((vert ? w : h) / (.9 * b)));
          for (var j = 0; j < nl; j++) {
            g.strokeStyle = rn() < .65 ? 'rgba(52,38,24,' + (.12 + rn() * .2).toFixed(3) + ')' : 'rgba(226,214,192,' + (.08 + rn() * .12).toFixed(3) + ')'; g.lineWidth = (.3 + rn() * .5) * b; g.beginPath();
            var off = (j + rn()) / nl, ph = rn() * 6, am = rn() * .6 * b;
            if (vert) { for (var yy = y0; yy <= y0 + h; yy += 4 * b) { var xq = x0 + off * w + Math.sin(yy * .05 + ph) * am; if (yy === y0) g.moveTo(xq, yy); else g.lineTo(xq, yy); } }
            else { for (var xx = x0; xx <= x0 + w; xx += 4 * b) { var yq = y0 + off * h + Math.sin(xx * .04 + ph) * am; if (xx === x0) g.moveTo(xx, yq); else g.lineTo(xx, yq); } }
            g.stroke();
          }
          for (j = 0; j < 2; j++) if (rn() < .5) { g.fillStyle = 'rgba(40,28,16,.4)'; g.beginPath(); g.ellipse(x0 + rn() * w, y0 + rn() * h, (vert ? .8 : 1.6) * b, (vert ? 1.6 : .8) * b, 0, 0, 6.283); g.fill(); }
          g.fillStyle = 'rgba(255,214,152,.42)'; if (vert) g.fillRect(x0, y0, .7 * b, h); else g.fillRect(x0, y0, w, .7 * b);
          g.fillStyle = 'rgba(24,16,8,.55)'; if (vert) g.fillRect(x0 + w - .8 * b, y0, .8 * b, h); else g.fillRect(x0, y0 + h - .8 * b, w, .8 * b);
          g.restore();
        };
        board(bx + 2 * b, gb - 101 * b, 7 * b, 98 * b, true); board(bx + bw - 9 * b, gb - 101 * b, 7 * b, 98 * b, true);
        board(bx + 4 * b, gb - 24 * b, bw - 8 * b, 3.5 * b, false);
        g.fillStyle = 'rgba(14,10,6,.35)'; g.fillRect(bx + 2 * b, gb - 41 * b, bw - 4 * b, 16 * b);
        board(bx - 3 * b, gb - 98 * b, bw + 6 * b, 11 * b, false); board(bx - 3 * b, gb - 82 * b, bw + 6 * b, 11 * b, false); board(bx - 3 * b, gb - 66 * b, bw + 6 * b, 11 * b, false);
        g.fillStyle = 'rgba(14,10,6,.3)'; g.fillRect(bx - 3 * b, gb - 55 * b, bw + 6 * b, 4 * b);
        g.fillStyle = 'rgba(22,16,10,.8)'; g.fillRect(bx - 4 * b, gb - 53 * b, bw + 9 * b, 8 * b);
        board(bx - 4 * b, gb - 53 * b, bw + 8 * b, 2.4 * b, false); board(bx - 4.5 * b, gb - 50 * b, bw + 9 * b, 2.8 * b, false); board(bx - 5 * b, gb - 46.6 * b, bw + 10 * b, 5.6 * b, false);
        g.fillStyle = 'rgba(14,10,6,.45)'; g.fillRect(bx - 5 * b, gb - 41 * b, bw + 10 * b, 1.6 * b);
        var leg = function (x0) {
          board(x0, gb - 41 * b, 12 * b, 41 * b, true);
          g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.ellipse(x0 + 6 * b, gb, 3.4 * b, 11 * b, 0, 0, 6.283); g.fill(); g.restore();
        };
        leg(bx + 1 * b); leg(bx + bw - 13 * b);
        /* grass that sways */
        s.bl = []; for (i = 0; i < gtop.length; i += 1) if (rn() < .75) s.bl.push({ x: gtop[i][0] + rn() * 3, y: gtop[i][1] + 1.5 * u, h: (2.5 + rn() * 5) * u, l: (rn() - .5) * .6, c: rn() < .5 });
        s.wd = []; for (i = 0; i < 70; i++) {
          var nearB = i < 34; x = nearB ? (i < 20 ? bx + rn() * bw : lx + (rn() - .5) * 70 * u) : rn() * W; y = nearB ? (i < 20 ? gb + (rn() * 4 - 1) * u : lb + (rn() * 4 - 2) * u) : L.gt + rn() * (L.pt - L.gt);
          s.wd.push({ x: x, y: y, h: (6 + rn() * 12) * u * (.6 + (y - L.gt) / (L.pt - L.gt + 1) * .6), l: (rn() - .5) * .5, c: rn() < .5, seed: rn() < .35 });
        }
        s.gu = []; for (i = 0; i < 3; i++) s.gu.push({ x: rn() * W, y: L.hz * (.35 + rn() * .3), sz: (5 + rn() * 2.5) * u, v: (12 + rn() * 7) * u, ph: rn() * 6.28 });
        A = mk(W, H); g = A[1]; s.vig = A[0];
        gr = g.createRadialGradient(W * .5, H * .48, Math.max(W, H) * .35, W * .5, H * .48, Math.max(W, H) * .85);
        gr.addColorStop(0, 'rgba(30,20,10,0)'); gr.addColorStop(1, 'rgba(30,20,10,.36)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      }
      var u2 = s.u, L2 = s.L, T = t * sp;
      var gust = function (xx) { return (Math.sin(T * .8 - xx * .006) * .5 + Math.sin(T * 2.1 - xx * .019 + 1.3) * .25) * (.55 + .45 * Math.sin(T * .19 + xx * .0013)); };
      cx.drawImage(s.sky, 0, 0, W, L2.hz + 2);
      var o1 = (T * 4.6 * s.cv * u2) % W, o2 = (T * 6.2 * s.cv * u2) % W, c1h = L2.hz * .45, c2h = L2.hz * .3;
      cx.drawImage(s.c1, o1 - W, L2.hz * .06, W, c1h); cx.drawImage(s.c1, o1, L2.hz * .06, W, c1h);
      cx.drawImage(s.c2, o2 - W, L2.hz * .52, W, c2h); cx.drawImage(s.c2, o2, L2.hz * .52, W, c2h);
      /* distant gulls */
      cx.strokeStyle = 'rgba(70,68,62,.72)'; cx.lineWidth = 1.2 * u2; cx.lineCap = 'round';
      for (i = 0; i < s.gu.length; i++) {
        var q = s.gu[i], gx = ((q.x + T * q.v) % (W + 200)) - 100, gy = q.y + Math.sin(T * .3 + q.ph) * 6 * u2;
        var amp = .25 + .75 * Math.pow(Math.max(0, Math.sin(T * .45 + q.ph * 2)), 2), f = Math.sin(T * 5.5 + q.ph) * amp, z = q.sz;
        cx.beginPath(); cx.moveTo(gx - z, gy - z * .45 * f); cx.quadraticCurveTo(gx - z * .45, gy - z * .2 - z * .4 * f, gx, gy); cx.quadraticCurveTo(gx + z * .45, gy - z * .2 - z * .4 * f, gx + z, gy - z * .45 * f); cx.stroke();
      }
      /* sea */
      cx.drawImage(s.sea, 0, L2.hz, W, s.sh);
      var o3 = (T * 5 * u2) % W; cx.globalAlpha = .55 + .2 * Math.sin(T * .5);
      cx.drawImage(s.rip, o3 - W, L2.hz, W, s.sh); cx.drawImage(s.rip, o3, L2.hz, W, s.sh); cx.globalAlpha = 1;
      for (k = 0; k < 3; k++) {
        p = (T / 11 + k / 3) % 1; y = L2.hz + (L2.rt - L2.hz) * Math.pow(p, 1.6); var bh = (1.5 + 9 * p) * u2; a = .07 * Math.sin(Math.PI * p);
        cx.fillStyle = 'rgba(232,216,184,' + a.toFixed(3) + ')'; cx.fillRect(0, y, W, bh * .5);
        cx.fillStyle = 'rgba(40,54,62,' + a.toFixed(3) + ')'; cx.fillRect(0, y + bh * .5, W, bh * .5);
      }
      cx.fillStyle = 'rgb(250,234,200)';
      for (i = 0; i < s.gl.length; i++) { var gg = s.gl[i]; a = Math.pow(Math.max(0, Math.sin(T * gg.w + gg.ph)), 3) * .5; if (a < .02) continue; cx.globalAlpha = a; cx.fillRect(gg.x, gg.y, gg.l, .8 * u2); }
      cx.globalAlpha = 1;
      /* small sailboat on the horizon */
      var bxp = ((W * .64 + T * 1.4 * u2) % (W + 60)) - 30, byp = L2.hz + 2.2 * u2 + Math.sin(T * .9) * .35 * u2;
      cx.save(); cx.translate(bxp, byp); cx.rotate(Math.sin(T * .7) * .04);
      cx.fillStyle = 'rgba(232,226,212,.28)'; for (i = 0; i < 3; i++) cx.fillRect(-3 * u2 + Math.sin(T * 3 + i) * .8 * u2, (1.8 + i * 1.3) * u2, 6 * u2, .6 * u2);
      cx.fillStyle = 'rgba(62,62,60,.8)'; cx.fillRect(-4 * u2, -.6 * u2, 8 * u2, 1.4 * u2);
      cx.fillStyle = 'rgba(242,236,222,.88)'; cx.beginPath(); cx.moveTo(-.2 * u2, -9 * u2); cx.lineTo(-.2 * u2, -1 * u2); cx.lineTo(-3.6 * u2, -1 * u2); cx.closePath(); cx.fill();
      cx.fillStyle = 'rgba(214,208,194,.85)'; cx.beginPath(); cx.moveTo(.3 * u2, -8 * u2); cx.lineTo(.3 * u2, -1 * u2); cx.lineTo(2.8 * u2, -1 * u2); cx.closePath(); cx.fill();
      cx.restore();
      /* water lapping between the rocks */
      cx.fillStyle = 'rgb(238,232,214)';
      for (i = 0; i < s.fm.length; i++) { var fq = s.fm[i], lap = Math.max(0, Math.sin(T * 1.05 - fq.x * .006 + fq.ph * .25)); a = .6 * lap * lap * (.5 + .5 * Math.sin(fq.ph + T * .7)); if (a < .03) continue; cx.globalAlpha = a; cx.fillRect(fq.x, L2.rt + fq.dy - lap * 1.5 * u2, fq.l, 1 * u2); }
      cx.globalAlpha = 1;
      cx.drawImage(s.gnd, 0, s.g0, W, H - s.g0);
      cx.drawImage(s.rk, 0, s.r0, W, s.rk.height / DPR);
      /* grass edge in the wind */
      cx.lineWidth = .9 * u2;
      for (k = 0; k < 2; k++) {
        cx.strokeStyle = k ? 'rgba(150,146,80,.7)' : 'rgba(44,56,26,.85)'; cx.beginPath();
        for (i = 0; i < s.bl.length; i++) { var bl = s.bl[i]; if (bl.c !== !!k) continue; var an = -1.57 + bl.l + gust(bl.x) * .5; cx.moveTo(bl.x, bl.y); cx.quadraticCurveTo(bl.x, bl.y - bl.h * .5, bl.x + Math.cos(an) * bl.h, bl.y + Math.sin(an) * bl.h); }
        cx.stroke();
      }
      cx.drawImage(s.fg, 0, 0, W, H);
      /* the lamp has just come on: a soft, slightly uneven glow */
      var gl = s.glo, fl = .93 + .04 * Math.sin(T * 7.3) * Math.sin(T * 1.9 + 1) + .02 * Math.sin(T * 23.1);
      gr = cx.createRadialGradient(gl[0], gl[1], gl[2] * .5, gl[0], gl[1], gl[2] * 4); gr.addColorStop(0, 'rgba(255,222,164,' + (.12 * fl).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,222,164,0)');
      cx.fillStyle = gr; cx.fillRect(gl[0] - gl[2] * 4, gl[1] - gl[2] * 4, gl[2] * 8, gl[2] * 8);
      gr = cx.createRadialGradient(gl[0] - gl[2] * .35, gl[1] - gl[2] * .3, 0, gl[0], gl[1], gl[2]);
      gr.addColorStop(0, 'rgba(255,244,214,' + fl.toFixed(3) + ')'); gr.addColorStop(.6, 'rgba(236,210,156,' + fl.toFixed(3) + ')'); gr.addColorStop(1, 'rgba(178,146,92,1)');
      cx.fillStyle = gr; cx.beginPath(); cx.arc(gl[0], gl[1], gl[2], 0, 6.283); cx.fill();
      cx.fillStyle = 'rgba(255,214,150,' + (.22 * fl).toFixed(3) + ')'; cx.beginPath(); cx.ellipse(gl[0], gl[3] + .5 * u2, gl[2] * 1.9, 2 * u2, 0, 0, 6.283); cx.fill();
      /* tall stalks in front of the legs and base */
      cx.lineWidth = 1 * u2;
      for (k = 0; k < 2; k++) {
        cx.strokeStyle = k ? 'rgba(168,156,92,.75)' : 'rgba(52,62,30,.85)'; cx.beginPath();
        for (i = 0; i < s.wd.length; i++) { var w2 = s.wd[i]; if (w2.c !== !!k) continue; var an2 = -1.57 + w2.l + gust(w2.x) * .45; cx.moveTo(w2.x, w2.y); cx.quadraticCurveTo(w2.x + Math.cos(an2) * w2.h * .2, w2.y - w2.h * .55, w2.x + Math.cos(an2) * w2.h, w2.y + Math.sin(an2) * w2.h); }
        cx.stroke();
      }
      cx.fillStyle = 'rgba(170,150,96,.85)';
      for (i = 0; i < s.wd.length; i++) { var w3 = s.wd[i]; if (!w3.seed) continue; var an4 = -1.57 + w3.l + gust(w3.x) * .45; cx.beginPath(); cx.ellipse(w3.x + Math.cos(an4) * w3.h, w3.y + Math.sin(an4) * w3.h, .9 * u2, 2.2 * u2, an4 + 1.57, 0, 6.283); cx.fill(); }
      cx.drawImage(s.vig, 0, 0, W, H);
      cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); var nx = Math.floor(Math.random() * 160), ny = Math.floor(Math.random() * 160);
      cx.translate(-nx, -ny); cx.fillStyle = cx.createPattern(s.nz, 'repeat'); cx.fillRect(nx, ny, W * DPR, H * DPR); cx.restore();
    } }
