'use strict';
/* PATH OF ETERNITY — mesin animasi canvas 2D prosedural orisinal.
   Semua layar hidup: surga, meditasi, 50 wilayah unik (biome+seed+landmark),
   tribulation, combat, sekte, kediaman, alchemy, forge, beast, market.
   Tanpa aset eksternal. Hormati prefers-reduced-motion & settings.anim. */
(function () {
  var POE = (typeof window !== 'undefined' ? (window.POE = window.POE || {}) : {});

  /* ---------- util ---------- */
  function hashStr(s) {
    var h = 2166136261;
    s = String(s == null ? '' : s);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0);
  }
  function rng(seed) {
    var a = (typeof seed === 'number' ? seed : hashStr(seed)) >>> 0 || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rgba(hex, alpha) {
    if (!hex || hex[0] !== '#') return 'rgba(255,233,168,' + alpha + ')';
    var h = hex.slice(1);
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + alpha + ')';
  }
  function shade(hex, f) {
    if (!hex || hex[0] !== '#') return hex || '#123';
    var h = hex.slice(1);
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    var r = clamp(Math.round(((n >> 16) & 255) * f), 0, 255);
    var g = clamp(Math.round(((n >> 8) & 255) * f), 0, 255);
    var b = clamp(Math.round((n & 255) * f), 0, 255);
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  /* ---------- elemen latar ---------- */
  function sky(ctx, w, h, colors) {
    var g = ctx.createLinearGradient(0, 0, 0, h);
    var cols = (colors && colors.length) ? colors : ['#0a2a4a', '#0e4a3f', '#123524'];
    for (var i = 0; i < cols.length; i++) g.addColorStop(i / Math.max(1, cols.length - 1), cols[i]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  function stars(ctx, w, h, t, seed, n) {
    var r = rng(seed + ':stars');
    for (var i = 0; i < (n || 70); i++) {
      var x = r() * w, y = r() * h * 0.62, s = 0.6 + r() * 1.8, ph = r() * 6.28;
      var tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.9 + ph));
      ctx.fillStyle = 'rgba(255,246,214,' + (0.75 * tw).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(x, y, s, 0, 6.283); ctx.fill();
    }
  }
  function moon(ctx, x, y, rad, t) {
    var glow = ctx.createRadialGradient(x, y, rad * 0.4, x, y, rad * 3.4);
    glow.addColorStop(0, 'rgba(255,240,200,0.5)');
    glow.addColorStop(1, 'rgba(255,240,200,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(x, y, rad * 3.4, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#fdf3d0';
    ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.283); ctx.fill();
    ctx.fillStyle = 'rgba(214,192,140,0.5)';
    ctx.beginPath(); ctx.arc(x - rad * 0.3, y - rad * 0.15, rad * 0.16, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(x + rad * 0.25, y + rad * 0.3, rad * 0.11, 0, 6.283); ctx.fill();
    /* cincin qi mengelilingi bulan, berputar pelan */
    ctx.save();
    ctx.translate(x, y); ctx.rotate(t * 0.12);
    ctx.strokeStyle = 'rgba(255,217,120,0.55)'; ctx.lineWidth = 1.6;
    ctx.setLineDash([10, 14]);
    ctx.beginPath(); ctx.arc(0, 0, rad * 1.45, 0, 6.283); ctx.stroke();
    ctx.restore(); ctx.setLineDash([]);
  }
  function cloud(ctx, x, y, s, color, alpha) {
    ctx.fillStyle = rgba(color || '#ffffff', alpha == null ? 0.85 : alpha);
    ctx.beginPath();
    ctx.ellipse(x, y, 46 * s, 15 * s, 0, 0, 6.283);
    ctx.ellipse(x - 30 * s, y + 5 * s, 30 * s, 11 * s, 0, 0, 6.283);
    ctx.ellipse(x + 32 * s, y + 5 * s, 32 * s, 12 * s, 0, 0, 6.283);
    ctx.ellipse(x + 2 * s, y - 10 * s, 28 * s, 13 * s, 0, 0, 6.283);
    ctx.fill();
    /* ekor awan bergulung khas lukisan tinta */
    ctx.beginPath();
    ctx.ellipse(x + 62 * s, y + 8 * s, 20 * s, 7 * s, -0.25, 0, 6.283);
    ctx.fill();
  }
  function cloudLayer(ctx, w, h, t, seed, yBase, count, color, alpha, speed) {
    var r = rng(seed + ':clouds' + yBase);
    for (var i = 0; i < count; i++) {
      var s = 0.5 + r() * 1.1;
      var span = w + 340;
      var x = ((r() * span + t * (speed || 9) * s) % span) - 170;
      var y = yBase + r() * h * 0.16 + Math.sin(t * 0.35 + i * 1.7) * 5;
      cloud(ctx, x, y, s, color, alpha);
    }
  }
  function mountains(ctx, w, h, t, seed, baseY, amp, color, drift) {
    var r = rng(seed + ':mtn' + baseY);
    var peaks = [];
    var n = 7;
    for (var i = 0; i <= n; i++) peaks.push(0.35 + r() * 0.65);
    var off = drift ? Math.sin(t * 0.05) * 6 : 0;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-20, h);
    for (var j = 0; j <= n; j++) {
      var x = (j / n) * (w + 40) - 20 + off;
      var y = baseY - peaks[j] * amp;
      if (j === 0) ctx.lineTo(x, y);
      else {
        var px = ((j - 1) / n) * (w + 40) - 20 + off;
        var py = baseY - peaks[j - 1] * amp;
        ctx.quadraticCurveTo((px + x) / 2, Math.max(py, y) + amp * 0.34, x, y);
      }
    }
    ctx.lineTo(w + 20, h);
    ctx.closePath(); ctx.fill();
    return peaks;
  }
  function pine(ctx, x, y, s, color, sway) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(sway || 0);
    ctx.fillStyle = '#3a2417';
    ctx.fillRect(-2.4 * s, -26 * s, 4.8 * s, 26 * s);
    ctx.fillStyle = color || '#14532d';
    for (var i = 0; i < 3; i++) {
      var wy = -24 * s - i * 17 * s, ww = (30 - i * 7) * s;
      ctx.beginPath();
      ctx.moveTo(-ww, wy); ctx.quadraticCurveTo(0, wy - 20 * s, ww, wy);
      ctx.quadraticCurveTo(0, wy + 7 * s, -ww, wy);
      ctx.fill();
    }
    ctx.restore();
  }
  function bamboo(ctx, x, y, s, t, ph) {
    ctx.save(); ctx.translate(x, y);
    ctx.rotate(Math.sin(t * 0.8 + ph) * 0.045);
    ctx.strokeStyle = '#2e8a5f'; ctx.lineWidth = 5 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(4 * s, -70 * s, 10 * s, -138 * s); ctx.stroke();
    ctx.strokeStyle = 'rgba(20,70,45,0.8)'; ctx.lineWidth = 2 * s;
    for (var i = 1; i < 5; i++) {
      ctx.beginPath(); ctx.moveTo(-3 * s + i * 1.6 * s, -i * 28 * s); ctx.lineTo(4 * s + i * 1.6 * s, -i * 28 * s); ctx.stroke();
    }
    ctx.fillStyle = '#3fae74';
    for (var j = 0; j < 6; j++) {
      var ly = -70 * s - j * 13 * s, dir = j % 2 ? 1 : -1;
      ctx.save(); ctx.translate(dir * 4 * s, ly); ctx.rotate(dir * (0.7 + Math.sin(t * 1.6 + ph + j) * 0.12));
      ctx.beginPath(); ctx.ellipse(dir * 15 * s, 0, 16 * s, 4.4 * s, 0, 0, 6.283); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  function pagoda(ctx, x, y, s, roof, body, t) {
    ctx.save(); ctx.translate(x, y);
    var floors = 4, fw = 58 * s;
    for (var i = 0; i < floors; i++) {
      var fy = -i * 34 * s, wdt = fw * (1 - i * 0.16);
      ctx.fillStyle = body || '#5b2d20';
      ctx.fillRect(-wdt / 2, fy - 30 * s, wdt, 30 * s);
      ctx.fillStyle = 'rgba(255,214,120,' + (0.75 + 0.25 * Math.sin(t * 2 + i)).toFixed(3) + ')';
      ctx.fillRect(-7 * s, fy - 22 * s, 14 * s, 16 * s);
      ctx.fillStyle = roof || '#173f35';
      ctx.beginPath();
      ctx.moveTo(-wdt / 2 - 16 * s, fy - 28 * s);
      ctx.quadraticCurveTo(0, fy - 52 * s, wdt / 2 + 16 * s, fy - 28 * s);
      ctx.quadraticCurveTo(0, fy - 38 * s, -wdt / 2 - 16 * s, fy - 28 * s);
      ctx.fill();
    }
    ctx.strokeStyle = '#e8b94a'; ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.moveTo(0, -floors * 34 * s - 14 * s); ctx.lineTo(0, -floors * 34 * s - 38 * s); ctx.stroke();
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.arc(0, -floors * 34 * s - 42 * s, 5 * s, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  function heavenGate(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y);
    var pulse = 0.75 + 0.25 * Math.sin(t * 1.6);
    var glow = ctx.createRadialGradient(0, -70 * s, 10, 0, -70 * s, 190 * s);
    glow.addColorStop(0, 'rgba(255,226,150,' + (0.55 * pulse).toFixed(3) + ')');
    glow.addColorStop(1, 'rgba(255,226,150,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, -70 * s, 190 * s, 0, 6.283); ctx.fill();
    /* pilar */
    [-86, 86].forEach(function (px) {
      var pg = ctx.createLinearGradient(px * s - 12 * s, 0, px * s + 12 * s, 0);
      pg.addColorStop(0, '#7a5210'); pg.addColorStop(0.5, '#f2cd72'); pg.addColorStop(1, '#7a5210');
      ctx.fillStyle = pg;
      ctx.fillRect(px * s - 12 * s, -150 * s, 24 * s, 150 * s);
      ctx.fillStyle = '#9a6b14';
      ctx.fillRect(px * s - 17 * s, -158 * s, 34 * s, 12 * s);
      ctx.fillRect(px * s - 17 * s, -10 * s, 34 * s, 12 * s);
    });
    /* atap bertingkat melengkung */
    [[-150, 235], [-196, 185], [-236, 130]].forEach(function (lv, i) {
      var ly = lv[0] * s, lw = lv[1] * s;
      ctx.fillStyle = i === 1 ? '#8c2f26' : '#a83a2c';
      ctx.beginPath();
      ctx.moveTo(-lw, ly);
      ctx.quadraticCurveTo(-lw * 0.55, ly - 30 * s, 0, ly - 34 * s);
      ctx.quadraticCurveTo(lw * 0.55, ly - 30 * s, lw, ly);
      ctx.quadraticCurveTo(lw * 0.6, ly + 13 * s, 0, ly + 10 * s);
      ctx.quadraticCurveTo(-lw * 0.6, ly + 13 * s, -lw, ly);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,217,120,0.9)'; ctx.lineWidth = 2.4 * s;
      ctx.beginPath();
      ctx.moveTo(-lw, ly);
      ctx.quadraticCurveTo(-lw * 0.55, ly - 30 * s, 0, ly - 34 * s);
      ctx.quadraticCurveTo(lw * 0.55, ly - 30 * s, lw, ly);
      ctx.stroke();
    });
    /* papan nama bercahaya */
    ctx.fillStyle = '#123f36';
    ctx.fillRect(-52 * s, -186 * s, 104 * s, 30 * s);
    ctx.strokeStyle = '#e8b94a'; ctx.lineWidth = 2.5 * s;
    ctx.strokeRect(-52 * s, -186 * s, 104 * s, 30 * s);
    ctx.fillStyle = 'rgba(255,233,168,' + pulse.toFixed(3) + ')';
    ctx.font = 'bold ' + Math.round(19 * s) + 'px serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('天 門', 0, -170 * s);
    ctx.restore();
  }
  function crane(ctx, x, y, s, t, ph) {
    var flap = Math.sin(t * 5.2 + ph) * 0.55;
    ctx.save(); ctx.translate(x, y);
    ctx.strokeStyle = 'rgba(250,250,246,0.95)'; ctx.lineCap = 'round';
    ctx.lineWidth = 3.4 * s;
    ctx.beginPath(); ctx.moveTo(-16 * s, 0); ctx.quadraticCurveTo(0, -3 * s, 18 * s, -2 * s); ctx.stroke();
    ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.moveTo(0, -2 * s);
    ctx.quadraticCurveTo(-14 * s, (-14 - flap * 16) * s, -30 * s, (-8 - flap * 24) * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2 * s, -2 * s);
    ctx.quadraticCurveTo(14 * s, (-14 - flap * 16) * s, 28 * s, (-10 - flap * 24) * s); ctx.stroke();
    ctx.strokeStyle = 'rgba(40,40,40,0.8)'; ctx.lineWidth = 2 * s;
    ctx.beginPath(); ctx.moveTo(-16 * s, 0); ctx.lineTo(-28 * s, 4 * s); ctx.stroke();
    ctx.fillStyle = '#c0392b';
    ctx.beginPath(); ctx.arc(19 * s, -3 * s, 2.6 * s, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  function lantern(ctx, x, y, s, t, ph, color) {
    var sway = Math.sin(t * 1.5 + ph) * 0.14;
    ctx.save(); ctx.translate(x, y); ctx.rotate(sway);
    ctx.strokeStyle = 'rgba(30,20,10,0.85)'; ctx.lineWidth = 1.6 * s;
    ctx.beginPath(); ctx.moveTo(0, -26 * s); ctx.lineTo(0, -10 * s); ctx.stroke();
    var flick = 0.82 + 0.18 * Math.sin(t * 7 + ph * 3);
    var glow = ctx.createRadialGradient(0, 4 * s, 2, 0, 4 * s, 34 * s);
    glow.addColorStop(0, rgba(color || '#ffb347', 0.55 * flick));
    glow.addColorStop(1, rgba(color || '#ffb347', 0));
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 4 * s, 34 * s, 0, 6.283); ctx.fill();
    ctx.fillStyle = color || '#c0392b';
    ctx.beginPath(); ctx.ellipse(0, 4 * s, 13 * s, 15 * s, 0, 0, 6.283); ctx.fill();
    ctx.strokeStyle = 'rgba(255,217,120,0.85)'; ctx.lineWidth = 1.2 * s;
    [-7, 0, 7].forEach(function (dx) {
      ctx.beginPath(); ctx.ellipse(dx * s * 0.7, 4 * s, Math.max(2, (13 - Math.abs(dx)) * s * 0.72), 15 * s, 0, 0, 6.283); ctx.stroke();
    });
    ctx.fillStyle = '#e8b94a';
    ctx.fillRect(-6 * s, -13 * s, 12 * s, 4 * s);
    ctx.fillRect(-6 * s, 17 * s, 12 * s, 4 * s);
    ctx.strokeStyle = '#e8b94a'; ctx.lineWidth = 1.4 * s;
    ctx.beginPath(); ctx.moveTo(0, 21 * s); ctx.quadraticCurveTo(Math.sin(t * 2 + ph) * 4 * s, 30 * s, Math.sin(t * 2 + ph) * 6 * s, 38 * s); ctx.stroke();
    ctx.restore();
  }
  function waterfall(ctx, x, y, wdt, hgt, t) {
    var g = ctx.createLinearGradient(x, y, x, y + hgt);
    g.addColorStop(0, 'rgba(200,240,255,0.85)');
    g.addColorStop(1, 'rgba(120,200,235,0.25)');
    ctx.fillStyle = g;
    ctx.fillRect(x - wdt / 2, y, wdt, hgt);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.6;
    for (var i = 0; i < 5; i++) {
      var lx = x - wdt / 2 + (i + 0.5) * (wdt / 5);
      var off = ((t * 130 + i * 47) % hgt);
      ctx.beginPath(); ctx.moveTo(lx, y + off); ctx.lineTo(lx, y + Math.min(hgt, off + 34)); ctx.stroke();
    }
    /* kabut percikan di dasar */
    for (var j = 0; j < 4; j++) {
      var mx = x + Math.sin(t * 1.8 + j * 2.1) * wdt * 0.7;
      ctx.fillStyle = 'rgba(255,255,255,0.20)';
      ctx.beginPath(); ctx.ellipse(mx, y + hgt + 4, wdt * 0.55, 9, 0, 0, 6.283); ctx.fill();
    }
  }
  function river(ctx, w, h, t, yBase, color) {
    ctx.fillStyle = color || 'rgba(24,90,110,0.85)';
    ctx.beginPath();
    ctx.moveTo(0, yBase);
    for (var x = 0; x <= w; x += 28) ctx.lineTo(x, yBase + Math.sin(x * 0.012 + t * 0.7) * 5);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(190,240,255,0.55)'; ctx.lineWidth = 1.5;
    for (var i = 0; i < 16; i++) {
      var sx = ((i * 173 + t * 42) % (w + 80)) - 40;
      var sy = yBase + 12 + (i % 5) * ((h - yBase) / 6);
      var len = 16 + (i % 4) * 9;
      ctx.globalAlpha = 0.35 + 0.4 * Math.abs(Math.sin(t * 2 + i));
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + len, sy); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  /* ---------- karakter meditasi ---------- */
  function formation(ctx, x, y, rad, t, color) {
    ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.34);
    var c = color || '#ffd978';
    [1, 0.78, 0.52].forEach(function (f, i) {
      ctx.save(); ctx.rotate(t * (i % 2 ? -0.35 : 0.28) * (1 + i * 0.3));
      ctx.strokeStyle = rgba(c, 0.85 - i * 0.18);
      ctx.lineWidth = 2.2;
      ctx.setLineDash(i === 1 ? [14, 10] : []);
      ctx.beginPath(); ctx.arc(0, 0, rad * f, 0, 6.283); ctx.stroke();
      ctx.setLineDash([]);
      /* rune di keliling */
      var n = 12 - i * 2;
      ctx.fillStyle = rgba(c, 0.9);
      ctx.font = 'bold ' + Math.round(rad * 0.13) + 'px serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var runes = '道氣靈仙天玄玉清長生';
      for (var j = 0; j < n; j++) {
        var a = (j / n) * 6.283;
        ctx.save();
        ctx.translate(Math.cos(a) * rad * f, Math.sin(a) * rad * f);
        ctx.rotate(a + Math.PI / 2);
        ctx.fillText(runes[(j + i * 3) % runes.length], 0, 0);
        ctx.restore();
      }
      ctx.restore();
    });
    /* segitiga trigram berputar */
    ctx.save(); ctx.rotate(-t * 0.5);
    ctx.strokeStyle = rgba(c, 0.6); ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (var k = 0; k < 3; k++) {
      var aa = k / 3 * 6.283 - Math.PI / 2;
      var px = Math.cos(aa) * rad * 0.64, py = Math.sin(aa) * rad * 0.64;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.stroke();
    ctx.restore();
    ctx.restore();
  }
  function meditator(ctx, x, y, s, t, opts) {
    opts = opts || {};
    var robe = opts.robe || '#1d5c4d', robe2 = opts.robe2 || '#123f36';
    var skin = '#f2c9a4', hair = opts.hair || '#1a1410';
    var breath = Math.sin(t * 1.35) * 0.5 + 0.5;         /* 0..1 napas */
    var lift = breath * 3.2 * s;                          /* tubuh naik-turun halus */
    var sway = Math.sin(t * 0.7) * 1.6 * s;
    /* aura */
    var auraR = (86 + breath * 14) * s;
    var aura = ctx.createRadialGradient(x, y - 52 * s, 8, x, y - 52 * s, auraR);
    aura.addColorStop(0, rgba(opts.aura || '#7fe7c4', 0.34));
    aura.addColorStop(0.65, rgba(opts.aura || '#7fe7c4', 0.13));
    aura.addColorStop(1, rgba(opts.aura || '#7fe7c4', 0));
    ctx.fillStyle = aura;
    ctx.beginPath(); ctx.arc(x, y - 52 * s, auraR, 0, 6.283); ctx.fill();
    /* cincin aura miring berputar di belakang */
    ctx.save(); ctx.translate(x, y - 54 * s); ctx.rotate(Math.sin(t * 0.4) * 0.16);
    ctx.strokeStyle = rgba(opts.aura || '#7fe7c4', 0.5); ctx.lineWidth = 2 * s;
    ctx.setLineDash([16 * s, 12 * s]); ctx.lineDashOffset = -t * 26 * s;
    ctx.beginPath(); ctx.ellipse(0, 0, 62 * s, 76 * s, 0, 0, 6.283); ctx.stroke();
    ctx.restore(); ctx.setLineDash([]);

    ctx.save(); ctx.translate(x + sway * 0.3, y - lift);
    /* kaki bersila (alas jubah) */
    var rg = ctx.createLinearGradient(0, -70 * s, 0, 6 * s);
    rg.addColorStop(0, robe); rg.addColorStop(1, robe2);
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(-58 * s, 2 * s);
    ctx.quadraticCurveTo(-52 * s, -26 * s, -26 * s, -34 * s);
    ctx.lineTo(26 * s, -34 * s);
    ctx.quadraticCurveTo(52 * s, -26 * s, 58 * s, 2 * s);
    ctx.quadraticCurveTo(0, 12 * s, -58 * s, 2 * s);
    ctx.fill();
    /* lipatan silang kaki */
    ctx.strokeStyle = rgba('#000000', 0.28); ctx.lineWidth = 2 * s;
    ctx.beginPath(); ctx.moveTo(-40 * s, -4 * s); ctx.quadraticCurveTo(0, -18 * s, 40 * s, -4 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-30 * s, -16 * s); ctx.quadraticCurveTo(0, -28 * s, 30 * s, -16 * s); ctx.stroke();
    /* torso jubah */
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(-30 * s, -30 * s);
    ctx.quadraticCurveTo(-34 * s, -78 * s, -20 * s, -96 * s);
    ctx.quadraticCurveTo(0, -104 * s, 20 * s, -96 * s);
    ctx.quadraticCurveTo(34 * s, -78 * s, 30 * s, -30 * s);
    ctx.quadraticCurveTo(0, -22 * s, -30 * s, -30 * s);
    ctx.fill();
    /* kerah silang + sabuk emas */
    ctx.strokeStyle = '#e8b94a'; ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.moveTo(-13 * s, -98 * s); ctx.lineTo(10 * s, -66 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(13 * s, -98 * s); ctx.lineTo(-10 * s, -66 * s); ctx.stroke();
    ctx.fillStyle = '#8c2f26';
    ctx.fillRect(-26 * s, -52 * s, 52 * s, 8 * s);
    ctx.fillStyle = '#e8b94a';
    ctx.fillRect(-6 * s, -53 * s, 12 * s, 10 * s);
    /* lengan + tangan mudra di pangkuan, bergerak mengikuti napas */
    var hy = (-38 - breath * 3) * s;
    ctx.strokeStyle = robe; ctx.lineWidth = 13 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-24 * s, -88 * s); ctx.quadraticCurveTo(-38 * s, -58 * s, -13 * s, hy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24 * s, -88 * s); ctx.quadraticCurveTo(38 * s, -58 * s, 13 * s, hy); ctx.stroke();
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.ellipse(0, hy, 13 * s, 7 * s, 0, 0, 6.283); ctx.fill();
    /* bola qi di antara telapak, berdenyut */
    var orbR = (6.5 + breath * 3.4) * s;
    var orb = ctx.createRadialGradient(0, hy - 8 * s, 1, 0, hy - 8 * s, orbR * 2.6);
    orb.addColorStop(0, 'rgba(255,255,235,0.98)');
    orb.addColorStop(0.4, rgba(opts.aura || '#7fe7c4', 0.85));
    orb.addColorStop(1, rgba(opts.aura || '#7fe7c4', 0));
    ctx.fillStyle = orb;
    ctx.beginPath(); ctx.arc(0, hy - 8 * s, orbR * 2.6, 0, 6.283); ctx.fill();
    /* leher + kepala */
    ctx.fillStyle = skin;
    ctx.fillRect(-6 * s, -112 * s, 12 * s, 14 * s);
    ctx.beginPath(); ctx.ellipse(0, -124 * s, 17 * s, 20 * s, 0, 0, 6.283); ctx.fill();
    /* rambut: sanggul + helaian tertiup angin */
    ctx.fillStyle = hair;
    ctx.beginPath(); ctx.ellipse(0, -136 * s, 18 * s, 13 * s, 0, Math.PI, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -150 * s, 8.5 * s, 0, 6.283); ctx.fill();
    ctx.strokeStyle = '#e8b94a'; ctx.lineWidth = 2.6 * s;
    ctx.beginPath(); ctx.moveTo(-13 * s, -152 * s); ctx.lineTo(14 * s, -146 * s); ctx.stroke();
    ctx.fillStyle = '#7fe7c4';
    ctx.beginPath(); ctx.arc(15 * s, -146 * s, 3.4 * s, 0, 6.283); ctx.fill();
    ctx.strokeStyle = hair; ctx.lineWidth = 4.6 * s; ctx.lineCap = 'round';
    [-1, 1].forEach(function (dir) {
      var w1 = Math.sin(t * 1.7 + dir) * 5 * s, w2 = Math.sin(t * 1.7 + dir + 1.2) * 8 * s;
      ctx.beginPath();
      ctx.moveTo(dir * 15 * s, -132 * s);
      ctx.quadraticCurveTo(dir * 24 * s + w1, -104 * s, dir * 20 * s + w2, -72 * s);
      ctx.stroke();
    });
    /* wajah tenang: mata terpejam, alis, titik qi di dahi */
    ctx.strokeStyle = 'rgba(60,35,20,0.9)'; ctx.lineWidth = 1.9 * s;
    [-1, 1].forEach(function (dir) {
      ctx.beginPath(); ctx.arc(dir * 7 * s, -124 * s, 4.4 * s, 0.25, Math.PI - 0.25); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(dir * 11 * s, -131 * s); ctx.quadraticCurveTo(dir * 7 * s, -133.4 * s, dir * 3 * s, -131.6 * s); ctx.stroke();
    });
    ctx.beginPath(); ctx.arc(0, -112 * s, 4 * s, 0.35, Math.PI - 0.35); ctx.stroke();
    var dot = 0.6 + 0.4 * Math.sin(t * 2.4);
    ctx.fillStyle = 'rgba(255,217,120,' + dot.toFixed(3) + ')';
    ctx.beginPath(); ctx.arc(0, -136 * s, 2.6 * s, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  function qiSpiral(ctx, x, y, t, color, n) {
    for (var i = 0; i < (n || 42); i++) {
      var p = ((t * 0.16 + i / (n || 42)) % 1);
      var ang = p * 12.56 + i * 0.7;
      var rad = (1 - p) * 120 + 8;
      var px = x + Math.cos(ang) * rad;
      var py = y + Math.sin(ang) * rad * 0.42 - p * 46;
      ctx.fillStyle = rgba(color || '#aef2d4', (0.15 + p * 0.75).toFixed(3));
      ctx.beginPath(); ctx.arc(px, py, 1.4 + p * 2.6, 0, 6.283); ctx.fill();
    }
  }
  function risingQi(ctx, w, h, t, seed, color, n) {
    var r = rng(seed + ':qi');
    for (var i = 0; i < (n || 46); i++) {
      var bx = r() * w, sp = 14 + r() * 30, ph = r() * 6.28, sz = 1 + r() * 2.8;
      var y = h - ((t * sp + r() * h) % (h + 30));
      var x = bx + Math.sin(t * 0.9 + ph) * 16;
      var fade = clamp(y / h, 0, 1);
      ctx.fillStyle = rgba(color || '#aef2d4', (0.75 * fade).toFixed(3));
      ctx.beginPath(); ctx.arc(x, y, sz, 0, 6.283); ctx.fill();
    }
  }
  function falling(ctx, w, h, t, seed, kind, n) {
    var r = rng(seed + ':fall' + kind);
    for (var i = 0; i < (n || 34); i++) {
      var bx = r() * w, sp = 22 + r() * 40, ph = r() * 6.28, sz = 2 + r() * 4;
      var y = ((t * sp + r() * h) % (h + 24)) - 12;
      var x = bx + Math.sin(t * 1.1 + ph) * 22 + (kind === 'snow' ? Math.sin(t * 0.6 + ph) * 14 : t * 6 % 40);
      if (kind === 'snow') {
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.beginPath(); ctx.arc(x % (w + 20), y, sz * 0.55, 0, 6.283); ctx.fill();
      } else if (kind === 'ember') {
        var ey = h - ((t * (sp + 26) + r() * h) % (h + 24));
        ctx.fillStyle = 'rgba(255,' + (140 + Math.floor(r() * 80)) + ',60,0.9)';
        ctx.beginPath(); ctx.arc(x % (w + 20), ey, sz * 0.42, 0, 6.283); ctx.fill();
      } else if (kind === 'rain') {
        ctx.strokeStyle = 'rgba(180,220,255,0.55)'; ctx.lineWidth = 1.3;
        var ry = ((t * 340 + r() * h) % (h + 30)) - 15;
        ctx.beginPath(); ctx.moveTo(bx, ry); ctx.lineTo(bx - 5, ry + 15); ctx.stroke();
      } else { /* petal / leaf */
        ctx.save(); ctx.translate(x % (w + 30), y); ctx.rotate(t * 1.8 + ph);
        ctx.fillStyle = kind === 'leaf' ? 'rgba(110,200,120,0.85)' : 'rgba(255,183,213,0.88)';
        ctx.beginPath(); ctx.ellipse(0, 0, sz, sz * 0.48, 0, 0, 6.283); ctx.fill();
        ctx.restore();
      }
    }
  }
  function godRays(ctx, x, y, t, color) {
    ctx.save(); ctx.translate(x, y);
    for (var i = 0; i < 7; i++) {
      var a = -0.9 + i * 0.3 + Math.sin(t * 0.3 + i) * 0.05;
      var len = 420, wid = 26 + 18 * Math.sin(t * 0.8 + i * 1.4);
      var g = ctx.createLinearGradient(0, 0, Math.sin(a) * len, Math.cos(a) * len);
      g.addColorStop(0, rgba(color || '#ffe9a8', 0.20));
      g.addColorStop(1, rgba(color || '#ffe9a8', 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.sin(a) * len - wid, Math.cos(a) * len);
      ctx.lineTo(Math.sin(a) * len + wid, Math.cos(a) * len);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  function lightning(ctx, x, y, len, seed, alpha) {
    var r = rng(seed);
    ctx.save();
    ctx.shadowColor = 'rgba(170,210,255,0.95)'; ctx.shadowBlur = 18;
    ctx.strokeStyle = 'rgba(235,245,255,' + alpha + ')';
    ctx.lineWidth = 3.2; ctx.lineJoin = 'round';
    var px = x, py = y;
    ctx.beginPath(); ctx.moveTo(px, py);
    var segs = 9;
    for (var i = 1; i <= segs; i++) {
      px += (r() - 0.5) * 56;
      py = y + (len / segs) * i;
      ctx.lineTo(px, py);
      if (r() > 0.55) { /* cabang */
        ctx.moveTo(px, py);
        ctx.lineTo(px + (r() - 0.5) * 90, py + len * 0.16);
        ctx.moveTo(px, py);
      }
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(140,180,255,' + (alpha * 0.6) + ')'; ctx.lineWidth = 7;
    ctx.stroke();
    ctx.restore();
  }

  /* ---------- siluet beast / monster ---------- */
  function beastShape(ctx, x, y, s, t, shape, color, accent) {
    var bob = Math.sin(t * 1.8) * 3 * s;
    var breath = 1 + Math.sin(t * 2.2) * 0.03;
    ctx.save(); ctx.translate(x, y + bob); ctx.scale(breath, breath);
    ctx.fillStyle = color || '#2b4a67';
    ctx.strokeStyle = color || '#2b4a67'; ctx.lineCap = 'round';
    var eye = accent || '#ffd978';
    function eyes(ex, ey, gap) {
      ctx.fillStyle = eye;
      ctx.beginPath(); ctx.arc(ex - gap, ey, 3.2 * s, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(ex + gap, ey, 3.2 * s, 0, 6.283); ctx.fill();
      ctx.fillStyle = color || '#2b4a67';
    }
    if (shape === 'dragon' || shape === 'serpent') {
      ctx.lineWidth = 17 * s;
      ctx.beginPath();
      for (var i = 0; i <= 24; i++) {
        var p = i / 24;
        var px = -78 * s + p * 156 * s;
        var py = Math.sin(p * 6.4 + t * 2.6) * 20 * s - p * 26 * s;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      var hx = 84 * s, hy = Math.sin(6.4 + t * 2.6) * 20 * s - 26 * s;
      ctx.beginPath(); ctx.ellipse(hx, hy, 21 * s, 15 * s, 0.2, 0, 6.283); ctx.fill();
      ctx.strokeStyle = eye; ctx.lineWidth = 3.4 * s;
      ctx.beginPath(); ctx.moveTo(hx - 6 * s, hy - 13 * s); ctx.quadraticCurveTo(hx - 20 * s, hy - 34 * s, hx - 30 * s, hy - 30 * s); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(hx + 4 * s, hy - 14 * s); ctx.quadraticCurveTo(hx - 4 * s, hy - 36 * s, hx - 14 * s, hy - 36 * s); ctx.stroke();
      ctx.strokeStyle = rgba(eye, 0.75); ctx.lineWidth = 2 * s;
      ctx.beginPath(); ctx.moveTo(hx + 16 * s, hy + 6 * s); ctx.quadraticCurveTo(hx + 34 * s, hy + 12 * s + Math.sin(t * 3) * 4 * s, hx + 42 * s, hy + 4 * s); ctx.stroke();
      eyes(hx + 6 * s, hy - 4 * s, 7 * s);
      if (shape === 'dragon') { /* sayap */
        ctx.fillStyle = rgba(accent || '#ffd978', 0.5);
        var flap = Math.sin(t * 3.4) * 12 * s;
        ctx.beginPath();
        ctx.moveTo(-6 * s, -14 * s);
        ctx.quadraticCurveTo(-44 * s, -64 * s - flap, -84 * s, -46 * s - flap);
        ctx.quadraticCurveTo(-46 * s, -30 * s, -30 * s, -8 * s);
        ctx.closePath(); ctx.fill();
      }
    } else if (shape === 'bird' || shape === 'phoenix') {
      var fl = Math.sin(t * 4.2) * 0.5;
      ctx.beginPath(); ctx.ellipse(0, 0, 34 * s, 20 * s, -0.25, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(32 * s, -18 * s, 13 * s, 0, 6.283); ctx.fill();
      ctx.fillStyle = eye;
      ctx.beginPath(); ctx.moveTo(43 * s, -20 * s); ctx.lineTo(60 * s, -14 * s); ctx.lineTo(43 * s, -10 * s); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba(color || '#2b4a67', 0.92);
      [-1, 1].forEach(function (dir) {
        ctx.save(); ctx.translate(-4 * s, -8 * s); ctx.rotate(dir * (0.5 + fl * 0.55));
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-52 * s, -34 * s, -92 * s, -16 * s);
        ctx.quadraticCurveTo(-52 * s, 2 * s, -66 * s, 14 * s);
        ctx.quadraticCurveTo(-30 * s, 12 * s, 0, 8 * s);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      });
      ctx.strokeStyle = rgba(accent || '#ff9a3c', 0.9); ctx.lineWidth = 4.4 * s;
      for (var f = 0; f < 4; f++) {
        ctx.beginPath();
        ctx.moveTo(-28 * s, 8 * s);
        ctx.quadraticCurveTo(-64 * s, (16 + f * 9) * s + Math.sin(t * 3 + f) * 6 * s, -96 * s, (6 + f * 13) * s);
        ctx.stroke();
      }
      eyes(36 * s, -20 * s, 5 * s);
    } else if (shape === 'turtle') {
      ctx.beginPath(); ctx.ellipse(0, 0, 62 * s, 38 * s, 0, Math.PI, 6.283); ctx.fill();
      ctx.fillRect(-62 * s, -2 * s, 124 * s, 10 * s);
      ctx.strokeStyle = rgba(eye, 0.65); ctx.lineWidth = 2.4 * s;
      for (var hx2 = -2; hx2 <= 2; hx2++) {
        ctx.beginPath(); ctx.ellipse(hx2 * 26 * s, -16 * s, 13 * s, 15 * s, 0, 0, 6.283); ctx.stroke();
      }
      ctx.fillStyle = color || '#2b4a67';
      ctx.beginPath(); ctx.ellipse(72 * s, -8 * s + Math.sin(t * 1.6) * 3 * s, 16 * s, 12 * s, 0, 0, 6.283); ctx.fill();
      [-42, 40].forEach(function (lx) {
        ctx.beginPath(); ctx.ellipse(lx * s, 14 * s, 15 * s, 8 * s, 0, 0, 6.283); ctx.fill();
      });
      eyes(78 * s, -12 * s, 5 * s);
    } else if (shape === 'ghost' || shape === 'demon') {
      var wob = Math.sin(t * 2.4) * 5 * s;
      ctx.beginPath();
      ctx.moveTo(-36 * s, 42 * s);
      ctx.quadraticCurveTo(-42 * s, -34 * s, 0, -52 * s);
      ctx.quadraticCurveTo(42 * s, -34 * s, 36 * s, 42 * s);
      for (var gI = 0; gI < 4; gI++) {
        var gx = 36 * s - gI * 18 * s;
        ctx.quadraticCurveTo(gx - 9 * s, 42 * s + (gI % 2 ? -12 : 10) * s + wob * 0.4, gx - 18 * s, 42 * s);
      }
      ctx.closePath(); ctx.fill();
      if (shape === 'demon') {
        ctx.strokeStyle = eye; ctx.lineWidth = 5 * s;
        ctx.beginPath(); ctx.moveTo(-24 * s, -42 * s); ctx.quadraticCurveTo(-44 * s, -70 * s, -30 * s, -82 * s); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(24 * s, -42 * s); ctx.quadraticCurveTo(44 * s, -70 * s, 30 * s, -82 * s); ctx.stroke();
      }
      ctx.fillStyle = eye;
      ctx.beginPath(); ctx.ellipse(-14 * s, -16 * s, 6 * s, 9 * s, 0, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.ellipse(14 * s, -16 * s, 6 * s, 9 * s, 0, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, 8 * s, 8 * s, 12 * s + Math.sin(t * 3) * 3 * s, 0, 0, 6.283); ctx.fill();
    } else if (shape === 'spider') {
      ctx.lineWidth = 5 * s;
      for (var leg = 0; leg < 4; leg++) {
        [-1, 1].forEach(function (dir) {
          var lift = Math.sin(t * 5 + leg * 1.6 + (dir > 0 ? 2 : 0)) * 7 * s;
          ctx.beginPath();
          ctx.moveTo(dir * 16 * s, -6 * s + leg * 6 * s);
          ctx.quadraticCurveTo(dir * 52 * s, (-30 + leg * 13) * s + lift, dir * 78 * s, (16 + leg * 10) * s);
          ctx.stroke();
        });
      }
      ctx.beginPath(); ctx.ellipse(-16 * s, 2 * s, 34 * s, 27 * s, 0, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(26 * s, -6 * s, 19 * s, 0, 6.283); ctx.fill();
      ctx.fillStyle = eye;
      [[32, -14], [42, -8], [30, -2], [42, 2]].forEach(function (e) {
        ctx.beginPath(); ctx.arc(e[0] * s, e[1] * s, 3 * s, 0, 6.283); ctx.fill();
      });
    } else if (shape === 'golem' || shape === 'crystal') {
      ctx.beginPath();
      ctx.moveTo(-38 * s, 46 * s); ctx.lineTo(-46 * s, -18 * s); ctx.lineTo(-20 * s, -52 * s);
      ctx.lineTo(18 * s, -58 * s); ctx.lineTo(46 * s, -20 * s); ctx.lineTo(38 * s, 46 * s);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba(eye, 0.9);
      [[-18, -34, 12], [16, -42, 15], [2, -6, 10]].forEach(function (cr, ci) {
        var gl = 0.65 + 0.35 * Math.sin(t * 2.6 + ci * 2);
        ctx.globalAlpha = gl;
        ctx.beginPath();
        ctx.moveTo(cr[0] * s, (cr[1] - cr[2]) * s);
        ctx.lineTo((cr[0] + cr[2] * 0.6) * s, cr[1] * s);
        ctx.lineTo(cr[0] * s, (cr[1] + cr[2]) * s);
        ctx.lineTo((cr[0] - cr[2] * 0.6) * s, cr[1] * s);
        ctx.closePath(); ctx.fill();
      });
      ctx.globalAlpha = 1;
      ctx.fillStyle = color || '#2b4a67';
      [-1, 1].forEach(function (dir) {
        var swing = Math.sin(t * 1.7 + dir) * 5 * s;
        ctx.save(); ctx.translate(dir * 42 * s, -26 * s); ctx.rotate(dir * 0.24 + swing * 0.01);
        ctx.fillRect(-11 * s, 0, 22 * s, 58 * s);
        ctx.beginPath(); ctx.arc(0, 62 * s, 15 * s, 0, 6.283); ctx.fill();
        ctx.restore();
      });
      eyes(0, -40 * s, 11 * s);
    } else { /* wolf / tiger / fox / beast berkaki empat */
      var tailWag = Math.sin(t * 3.2) * 0.3;
      ctx.beginPath(); ctx.ellipse(0, 0, 56 * s, 27 * s, 0, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(56 * s, -24 * s, 21 * s, 0, 6.283); ctx.fill();
      ctx.beginPath(); /* moncong */
      ctx.moveTo(68 * s, -30 * s); ctx.lineTo(90 * s, -16 * s); ctx.lineTo(66 * s, -10 * s);
      ctx.closePath(); ctx.fill();
      [-1, 1].forEach(function (dir) { /* telinga */
        ctx.beginPath();
        ctx.moveTo((46 + dir * 9) * s, -40 * s);
        ctx.lineTo((50 + dir * 11) * s, -62 * s);
        ctx.lineTo((60 + dir * 9) * s, -42 * s);
        ctx.closePath(); ctx.fill();
      });
      ctx.lineWidth = 11 * s;
      [-38, -16, 26, 44].forEach(function (lx, li) {
        var step = Math.sin(t * 2.6 + li * 1.7) * 3 * s;
        ctx.beginPath(); ctx.moveTo(lx * s, 18 * s); ctx.lineTo((lx + step) * s, 52 * s); ctx.stroke();
      });
      ctx.lineWidth = (shape === 'fox' ? 15 : 9) * s;
      ctx.beginPath();
      ctx.moveTo(-52 * s, -10 * s);
      ctx.quadraticCurveTo(-88 * s, -34 * s + tailWag * 22 * s, -96 * s, -58 * s + tailWag * 30 * s);
      ctx.stroke();
      if (shape === 'fox') { /* ekor tambahan mengembang */
        for (var ft = 0; ft < 3; ft++) {
          ctx.lineWidth = 10 * s;
          ctx.beginPath();
          ctx.moveTo(-50 * s, -4 * s);
          ctx.quadraticCurveTo(-86 * s, (-6 + ft * 14) * s + Math.sin(t * 3 + ft) * 8 * s, -102 * s, (-24 + ft * 22) * s);
          ctx.stroke();
        }
      }
      if (shape === 'tiger') {
        ctx.strokeStyle = 'rgba(20,16,12,0.75)'; ctx.lineWidth = 4.4 * s;
        for (var st = 0; st < 5; st++) {
          ctx.beginPath();
          ctx.moveTo((-36 + st * 18) * s, -24 * s);
          ctx.quadraticCurveTo((-30 + st * 18) * s, 0, (-36 + st * 18) * s, 22 * s);
          ctx.stroke();
        }
      }
      eyes(62 * s, -28 * s, 7 * s);
    }
    /* aura napas di sekeliling beast */
    ctx.strokeStyle = rgba(accent || '#ffd978', 0.35 + 0.2 * Math.sin(t * 2.2));
    ctx.lineWidth = 2 * s;
    ctx.setLineDash([10 * s, 12 * s]); ctx.lineDashOffset = -t * 30 * s;
    ctx.beginPath(); ctx.ellipse(0, 6 * s, 104 * s, 62 * s, 0, 0, 6.283); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  /* ---------- landmark wilayah ---------- */
  function landmark(ctx, x, y, s, t, kind, accent) {
    ctx.save(); ctx.translate(x, y);
    var a = accent || '#ffd978';
    if (kind === 'pagoda' || kind === 'tower') { pagoda(ctx, 0, 0, s, '#173f35', '#5b2d20', t); }
    else if (kind === 'gate') { heavenGate(ctx, 0, 0, s * 0.62, t); }
    else if (kind === 'tree' || kind === 'lotus') {
      ctx.strokeStyle = '#4a2f1c'; ctx.lineWidth = 13 * s; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-8 * s, -70 * s, 4 * s, -128 * s); ctx.stroke();
      ctx.lineWidth = 7 * s;
      [[-58, -104], [56, -116], [-30, -140], [38, -148]].forEach(function (b) {
        ctx.beginPath(); ctx.moveTo(0, -92 * s);
        ctx.quadraticCurveTo(b[0] * 0.6 * s, (b[1] + 16) * s, b[0] * s, b[1] * s); ctx.stroke();
      });
      var r = rng('tree' + kind);
      for (var i = 0; i < 26; i++) {
        var cx = (r() - 0.5) * 168 * s, cy = (-104 - r() * 66) * s + Math.sin(t * 1.3 + i) * 3 * s;
        ctx.fillStyle = kind === 'lotus' ? 'rgba(255,183,213,0.9)' : rgba(a, 0.82);
        ctx.beginPath(); ctx.arc(cx, cy, (10 + r() * 15) * s, 0, 6.283); ctx.fill();
      }
      lantern(ctx, -44 * s, -86 * s, 0.8 * s, t, 1);
      lantern(ctx, 48 * s, -96 * s, 0.8 * s, t, 3);
    } else if (kind === 'crystal' || kind === 'obelisk') {
      [[-34, 88, -0.16], [0, 138, 0.05], [36, 98, 0.2]].forEach(function (cr, ci) {
        ctx.save(); ctx.rotate(cr[2]);
        var g = ctx.createLinearGradient(0, -cr[1] * s, 0, 0);
        g.addColorStop(0, rgba(a, 0.98)); g.addColorStop(1, rgba(a, 0.35));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo((cr[0] - 17) * s, 0); ctx.lineTo(cr[0] * s, -cr[1] * s); ctx.lineTo((cr[0] + 17) * s, 0);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 1.6 * s;
        ctx.beginPath(); ctx.moveTo(cr[0] * s, -cr[1] * s); ctx.lineTo(cr[0] * s, 0); ctx.stroke();
        ctx.restore();
        var pulse = 0.4 + 0.3 * Math.sin(t * 2.4 + ci * 2);
        ctx.fillStyle = rgba(a, pulse * 0.35);
        ctx.beginPath(); ctx.arc(cr[0] * s, -cr[1] * 0.55 * s, 30 * s, 0, 6.283); ctx.fill();
      });
    } else if (kind === 'volcano') {
      ctx.fillStyle = '#3d2b2b';
      ctx.beginPath();
      ctx.moveTo(-110 * s, 0); ctx.lineTo(-26 * s, -118 * s); ctx.lineTo(26 * s, -118 * s); ctx.lineTo(110 * s, 0);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,106,40,' + (0.8 + 0.2 * Math.sin(t * 3)).toFixed(3) + ')';
      ctx.beginPath(); ctx.ellipse(0, -118 * s, 27 * s, 8 * s, 0, 0, 6.283); ctx.fill();
      ctx.strokeStyle = 'rgba(255,140,50,0.95)'; ctx.lineWidth = 5 * s; ctx.lineCap = 'round';
      [-0.5, 0.1, 0.55].forEach(function (dx, i) {
        ctx.beginPath();
        ctx.moveTo(dx * 22 * s, -114 * s);
        ctx.quadraticCurveTo((dx * 70 + Math.sin(t * 2 + i) * 6) * s, -58 * s, dx * 92 * s, -2 * s);
        ctx.stroke();
      });
      for (var sm = 0; sm < 5; sm++) {
        var sp = ((t * 0.14 + sm / 5) % 1);
        ctx.fillStyle = 'rgba(90,80,80,' + (0.4 * (1 - sp)).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(Math.sin(sp * 7 + sm) * 18 * s + sp * 34 * s, (-128 - sp * 86) * s, (12 + sp * 26) * s, 0, 6.283);
        ctx.fill();
      }
    } else if (kind === 'waterfall') {
      ctx.fillStyle = '#274b3f';
      ctx.beginPath();
      ctx.moveTo(-96 * s, 0); ctx.lineTo(-70 * s, -150 * s); ctx.lineTo(70 * s, -150 * s); ctx.lineTo(96 * s, 0);
      ctx.closePath(); ctx.fill();
      waterfall(ctx, 0, -148 * s, 44 * s, 148 * s, t);
      pine(ctx, -74 * s, -132 * s, 0.8 * s, '#14532d', Math.sin(t) * 0.02);
      pine(ctx, 76 * s, -124 * s, 0.65 * s, '#14532d', Math.cos(t) * 0.02);
    } else if (kind === 'statue' || kind === 'sword') {
      ctx.fillStyle = '#4c4438';
      ctx.fillRect(-42 * s, -18 * s, 84 * s, 18 * s);
      ctx.fillRect(-30 * s, -34 * s, 60 * s, 16 * s);
      if (kind === 'sword') {
        ctx.save(); ctx.translate(0, -34 * s); ctx.rotate(Math.sin(t * 0.8) * 0.02);
        var bg = ctx.createLinearGradient(-8 * s, 0, 8 * s, 0);
        bg.addColorStop(0, '#8fa3b8'); bg.addColorStop(0.5, '#eef6ff'); bg.addColorStop(1, '#8fa3b8');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.moveTo(-8 * s, 0); ctx.lineTo(-8 * s, -118 * s); ctx.lineTo(0, -148 * s); ctx.lineTo(8 * s, -118 * s); ctx.lineTo(8 * s, 0);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#e8b94a'; ctx.fillRect(-24 * s, -6 * s, 48 * s, 8 * s);
        ctx.restore();
        ctx.strokeStyle = rgba(a, 0.55 + 0.3 * Math.sin(t * 2.2)); ctx.lineWidth = 2 * s;
        ctx.setLineDash([8 * s, 10 * s]); ctx.lineDashOffset = -t * 40 * s;
        ctx.beginPath(); ctx.ellipse(0, -92 * s, 40 * s, 66 * s, 0, 0, 6.283); ctx.stroke();
        ctx.setLineDash([]);
      } else {
        meditator(ctx, 0, -30 * s, 0.72 * s, t * 0.35, { robe: '#6b6152', robe2: '#4c4438', hair: '#3a342a', aura: a });
      }
    } else if (kind === 'bridge') {
      ctx.strokeStyle = '#6b3a26'; ctx.lineWidth = 9 * s; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-120 * s, 0); ctx.quadraticCurveTo(0, -64 * s, 120 * s, 0); ctx.stroke();
      ctx.lineWidth = 4 * s;
      ctx.beginPath(); ctx.moveTo(-120 * s, -26 * s); ctx.quadraticCurveTo(0, -90 * s, 120 * s, -26 * s); ctx.stroke();
      for (var bp = -4; bp <= 4; bp++) {
        var bx = bp * 27 * s, by = -64 * s * (1 - Math.pow(bp / 4.6, 2));
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by - 26 * s); ctx.stroke();
      }
      lantern(ctx, -104 * s, -44 * s, 0.75 * s, t, 2);
      lantern(ctx, 104 * s, -44 * s, 0.75 * s, t, 5);
    } else if (kind === 'dragon') {
      beastShape(ctx, 0, -72 * s, 0.85 * s, t, 'dragon', shade(a, 0.55), a);
    } else { /* paviliun umum */
      pagoda(ctx, 0, 0, s * 0.8, '#173f35', '#5b2d20', t);
    }
    ctx.restore();
  }

  /* ---------- adegan ---------- */
  function ground(ctx, w, h, t, yBase, color, seed, tufts) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, yBase + 14);
    ctx.quadraticCurveTo(w * 0.3, yBase - 16, w * 0.55, yBase + 4);
    ctx.quadraticCurveTo(w * 0.8, yBase + 20, w, yBase - 6);
    ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    if (tufts) {
      var r = rng(seed + ':tuft');
      ctx.strokeStyle = rgba('#9fe8b0', 0.5); ctx.lineWidth = 1.6;
      for (var i = 0; i < 42; i++) {
        var gx = r() * w, gy = yBase + 18 + r() * (h - yBase - 24);
        var sway = Math.sin(t * 1.9 + i * 1.3) * 3;
        ctx.beginPath(); ctx.moveTo(gx, gy);
        ctx.quadraticCurveTo(gx + sway * 0.5, gy - 7, gx + sway, gy - 12);
        ctx.stroke();
      }
    }
  }
  var BIOME_FALL = {
    snow: 'snow', frozen: 'snow', ice: 'snow', winter: 'snow',
    volcano: 'ember', fire: 'ember', lava: 'ember', blood: 'ember', abyss: 'ember', demon: 'ember',
    storm: 'rain', swamp: 'rain', sea: 'rain', rain: 'rain',
    forest: 'leaf', bamboo: 'leaf', jungle: 'leaf', plains: 'leaf', valley: 'leaf',
    lotus: 'petal', heaven: 'petal', celestial: 'petal', moon: 'petal', sakura: 'petal'
  };
  function biomeFall(biome) {
    if (!biome) return 'petal';
    var b = String(biome).toLowerCase();
    for (var k in BIOME_FALL) if (b.indexOf(k) >= 0) return BIOME_FALL[k];
    return 'petal';
  }

  function drawScene(ctx, w, h, t, scene, opts, bursts) {
    opts = opts || {};
    var region = opts.region || {};
    var seed = opts.seed != null ? opts.seed : (region.seed != null ? region.seed : (region.id || scene));
    var accent = opts.accent || region.accent || '#ffd978';
    var skyCols = opts.sky || region.sky;
    var groundCol = opts.ground || region.ground || '#0e3527';
    var cx = w / 2;

    if (scene === 'heaven') {
      sky(ctx, w, h, skyCols || ['#1a2f63', '#2b5d8a', '#7fb6c9', '#f6d9a0']);
      stars(ctx, w, h, t, seed, 46);
      godRays(ctx, cx, -30, t, '#ffe9a8');
      moon(ctx, w * 0.82, h * 0.18, Math.min(w, h) * 0.055, t);
      mountains(ctx, w, h, t, seed + 'far', h * 0.86, h * 0.4, 'rgba(38,74,104,0.55)', true);
      heavenGate(ctx, cx, h * 0.8, Math.min(w / 560, h / 430) + 0.34, t);
      cloudLayer(ctx, w, h, t, seed + 'a', h * 0.6, 5, '#ffffff', 0.5, 13);
      cloudLayer(ctx, w, h, t, seed + 'b', h * 0.8, 6, '#fff6e0', 0.88, 20);
      /* lantai awan surga */
      for (var ci = 0; ci < 9; ci++) {
        var cxx = (ci / 8) * w + Math.sin(t * 0.5 + ci * 1.8) * 14;
        cloud(ctx, cxx, h * 0.97, 1.25, '#ffffff', 0.96);
      }
      for (var cr = 0; cr < 4; cr++) {
        var crx = ((t * (26 + cr * 7) + cr * w * 0.31) % (w + 240)) - 120;
        crane(ctx, crx, h * (0.2 + cr * 0.09) + Math.sin(t * 1.4 + cr * 2) * 9, 0.72, t, cr * 1.9);
      }
      risingQi(ctx, w, h, t, seed, '#ffe9a8', 52);
      falling(ctx, w, h, t, seed, 'petal', 22);
      meditator(ctx, cx, h * 0.9, Math.min(w, h) / 430 + 0.42, t, { aura: '#ffe9a8', robe: '#7a5a16', robe2: '#4c3808' });
      formation(ctx, cx, h * 0.905, Math.min(w, h) * 0.24, t, '#ffe9a8');
    } else if (scene === 'meditation' || scene === 'cultivation' || scene === 'home') {
      sky(ctx, w, h, skyCols || ['#0a2440', '#0e4a3f', '#1c6a4a']);
      stars(ctx, w, h, t, seed, 80);
      moon(ctx, w * 0.16, h * 0.17, Math.min(w, h) * 0.06, t);
      mountains(ctx, w, h, t, seed + 'far', h * 0.8, h * 0.46, 'rgba(18,58,66,0.75)', true);
      waterfall(ctx, w * 0.85, h * 0.34, Math.max(16, w * 0.035), h * 0.42, t);
      mountains(ctx, w, h, t, seed + 'near', h * 0.92, h * 0.34, 'rgba(10,42,36,0.92)', false);
      cloudLayer(ctx, w, h, t, seed, h * 0.42, 4, '#dff5ea', 0.32, 8);
      ground(ctx, w, h, t, h * 0.82, groundCol, seed, true);
      pine(ctx, w * 0.1, h * 0.94, 1.15, '#0f4630', Math.sin(t * 0.9) * 0.018);
      pine(ctx, w * 0.9, h * 0.95, 0.95, '#0f4630', Math.cos(t * 0.8) * 0.018);
      bamboo(ctx, w * 0.2, h * 0.97, 0.9, t, 1);
      bamboo(ctx, w * 0.8, h * 0.97, 0.8, t, 4);
      lantern(ctx, w * 0.27, h * 0.62, 0.95, t, 2);
      lantern(ctx, w * 0.73, h * 0.62, 0.95, t, 5);
      formation(ctx, cx, h * 0.9, Math.min(w, h) * 0.3, t, accent);
      meditator(ctx, cx, h * 0.885, Math.min(w, h) / 360 + 0.5, t, { aura: opts.aura || '#7fe7c4', robe: opts.robe, robe2: opts.robe2, hair: opts.hair });
      qiSpiral(ctx, cx, h * 0.78, t, opts.aura || '#aef2d4', 46);
      risingQi(ctx, w, h, t, seed, '#aef2d4', 40);
      falling(ctx, w, h, t, seed, 'petal', 26);
      crane(ctx, ((t * 30) % (w + 260)) - 130, h * 0.24 + Math.sin(t * 1.5) * 8, 0.8, t, 0);
    } else if (scene === 'region' || scene === 'explore') {
      sky(ctx, w, h, skyCols || ['#123a5c', '#17594a', '#2b7a52']);
      stars(ctx, w, h, t, seed, 56);
      moon(ctx, w * 0.84, h * 0.16, Math.min(w, h) * 0.05, t);
      godRays(ctx, w * 0.2, -20, t, accent);
      mountains(ctx, w, h, t, seed + 'far', h * 0.84, h * 0.44, shade(groundCol, 1.7), true);
      cloudLayer(ctx, w, h, t, seed, h * 0.3, 5, '#ffffff', 0.4, 11);
      mountains(ctx, w, h, t, seed + 'near', h * 0.95, h * 0.3, shade(groundCol, 1.12), false);
      var biome = String(region.biome || opts.biome || '').toLowerCase();
      if (biome.indexOf('sea') >= 0 || biome.indexOf('lake') >= 0 || biome.indexOf('river') >= 0 || biome.indexOf('lotus') >= 0) {
        river(ctx, w, h, t, h * 0.8, 'rgba(20,86,116,0.92)');
        for (var lp = 0; lp < 7; lp++) {
          var lpx = ((lp * 149 + Math.sin(t * 0.7 + lp) * 12) % w);
          var lpy = h * 0.86 + (lp % 3) * h * 0.045;
          ctx.fillStyle = 'rgba(62,160,96,0.95)';
          ctx.beginPath(); ctx.ellipse(lpx, lpy, 17, 6, 0, 0, 6.283); ctx.fill();
          ctx.fillStyle = 'rgba(255,183,213,0.95)';
          ctx.beginPath(); ctx.arc(lpx, lpy - 5, 4.6, 0, 6.283); ctx.fill();
        }
      } else {
        ground(ctx, w, h, t, h * 0.84, groundCol, seed, true);
      }
      landmark(ctx, cx, h * 0.88, Math.min(w, h) / 400 + 0.44, t, region.landmark || opts.landmark || 'pagoda', accent);
      var r = rng(seed + ':flora');
      for (var fi = 0; fi < 6; fi++) {
        var fx = (0.06 + r() * 0.88) * w;
        if (Math.abs(fx - cx) < w * 0.14) fx += w * 0.2;
        var fs = 0.55 + r() * 0.7;
        if (biome.indexOf('bamboo') >= 0) bamboo(ctx, fx, h * 0.97, fs, t, fi * 1.7);
        else pine(ctx, fx, h * 0.97, fs, shade(groundCol, 0.8), Math.sin(t * 0.9 + fi) * 0.02);
      }
      falling(ctx, w, h, t, seed, biomeFall(region.biome || opts.biome), 36);
      risingQi(ctx, w, h, t, seed, accent, 30);
      crane(ctx, ((t * 24 + 200) % (w + 260)) - 130, h * 0.2 + Math.sin(t * 1.3) * 7, 0.66, t, 2);
    } else if (scene === 'tribulation') {
      sky(ctx, w, h, ['#0b0f26', '#1b1f42', '#33254d']);
      stars(ctx, w, h, t, seed, 30);
      /* awan badai berputar */
      for (var sc = 0; sc < 7; sc++) {
        var sa = t * 0.14 + sc / 7 * 6.283;
        var sx = cx + Math.cos(sa) * w * 0.3;
        var sy = h * 0.16 + Math.sin(sa) * h * 0.07;
        cloud(ctx, sx, sy, 1.5, '#232742', 0.94);
      }
      cloudLayer(ctx, w, h, t, seed, h * 0.05, 6, '#1a1e38', 0.9, 26);
      mountains(ctx, w, h, t, seed, h * 0.94, h * 0.36, '#141126', false);
      ground(ctx, w, h, t, h * 0.86, '#191430', seed, false);
      formation(ctx, cx, h * 0.9, Math.min(w, h) * 0.3, t * 1.7, '#b9d6ff');
      meditator(ctx, cx, h * 0.885, Math.min(w, h) / 360 + 0.5, t, { aura: '#b9d6ff', robe: '#2c2f5e', robe2: '#171a38' });
      /* petir berkala: siklus 2,6 dtk, kilat di awal siklus */
      var cyc = t % 2.6;
      if (cyc < 0.34) {
        var flash = 1 - cyc / 0.34;
        ctx.fillStyle = 'rgba(200,220,255,' + (0.24 * flash).toFixed(3) + ')';
        ctx.fillRect(0, 0, w, h);
        var boltSeed = Math.floor(t / 2.6) * 7919 + 13;
        lightning(ctx, cx + Math.sin(boltSeed) * w * 0.16, h * 0.14, h * 0.62, boltSeed, 0.55 + 0.45 * flash);
        if (cyc < 0.18) lightning(ctx, w * (0.2 + 0.6 * ((boltSeed % 97) / 97)), h * 0.1, h * 0.5, boltSeed + 5, 0.7 * flash);
      }
      falling(ctx, w, h, t, seed, 'rain', 60);
      risingQi(ctx, w, h, t, seed, '#b9d6ff', 26);
    } else if (scene === 'combat' || scene === 'arena') {
      sky(ctx, w, h, skyCols || ['#200f1e', '#3d1430', '#5e1f2e']);
      stars(ctx, w, h, t, seed, 60);
      moon(ctx, cx, h * 0.2, Math.min(w, h) * 0.085, t);
      mountains(ctx, w, h, t, seed, h * 0.92, h * 0.4, 'rgba(24,10,24,0.9)', false);
      ground(ctx, w, h, t, h * 0.84, '#2a1220', seed, false);
      /* lingkaran arena */
      formation(ctx, cx, h * 0.9, Math.min(w, h) * 0.42, t * 1.3, '#ff8a7a');
      /* aura berdenyut dua sisi */
      [w * 0.26, w * 0.74].forEach(function (ax, ai) {
        var col = ai === 0 ? '#7fe7c4' : '#ff8a7a';
        for (var ring = 0; ring < 3; ring++) {
          var rp = ((t * 0.5 + ring / 3) % 1);
          ctx.strokeStyle = rgba(col, (0.5 * (1 - rp)).toFixed(3));
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.ellipse(ax, h * 0.86, 30 + rp * 74, 10 + rp * 24, 0, 0, 6.283);
          ctx.stroke();
        }
      });
      if (opts.shape) beastShape(ctx, w * 0.74, h * 0.72, Math.min(w, h) / 380 + 0.4, t, opts.shape, opts.beastColor || '#5e2b3a', accent);
      meditator(ctx, w * 0.26, h * 0.86, Math.min(w, h) / 430 + 0.44, t, { aura: '#7fe7c4' });
      falling(ctx, w, h, t, seed, 'ember', 34);
      risingQi(ctx, w, h, t, seed, '#ffb3a0', 30);
    } else if (scene === 'sect' || scene === 'clan') {
      sky(ctx, w, h, skyCols || ['#10283f', '#14532d', '#1d6a4a']);
      stars(ctx, w, h, t, seed, 50);
      moon(ctx, w * 0.14, h * 0.16, Math.min(w, h) * 0.05, t);
      mountains(ctx, w, h, t, seed + 'far', h * 0.86, h * 0.42, 'rgba(16,52,48,0.8)', true);
      cloudLayer(ctx, w, h, t, seed, h * 0.46, 4, '#e8f6ee', 0.36, 9);
      ground(ctx, w, h, t, h * 0.84, groundCol, seed, true);
      pagoda(ctx, cx, h * 0.9, Math.min(w, h) / 330 + 0.5, '#173f35', '#5b2d20', t);
      pagoda(ctx, w * 0.16, h * 0.92, 0.62, '#1d4a3a', '#4c2a1e', t + 2);
      pagoda(ctx, w * 0.84, h * 0.92, 0.62, '#1d4a3a', '#4c2a1e', t + 4);
      heavenGate(ctx, cx, h * 0.97, 0.42, t);
      lantern(ctx, w * 0.34, h * 0.66, 1, t, 1);
      lantern(ctx, w * 0.66, h * 0.66, 1, t, 4);
      pine(ctx, w * 0.07, h * 0.97, 1, '#0f4630', Math.sin(t) * 0.02);
      pine(ctx, w * 0.93, h * 0.97, 1, '#0f4630', Math.cos(t) * 0.02);
      falling(ctx, w, h, t, seed, 'petal', 28);
      risingQi(ctx, w, h, t, seed, accent, 34);
      crane(ctx, ((t * 28 + 90) % (w + 260)) - 130, h * 0.22, 0.7, t, 1);
      crane(ctx, ((t * 28 + 60) % (w + 260)) - 130, h * 0.27, 0.55, t, 3);
    } else if (scene === 'dwelling') {
      sky(ctx, w, h, skyCols || ['#16324f', '#17594a', '#2b7a52']);
      stars(ctx, w, h, t, seed, 44);
      moon(ctx, w * 0.86, h * 0.16, Math.min(w, h) * 0.05, t);
      mountains(ctx, w, h, t, seed, h * 0.88, h * 0.38, 'rgba(16,52,48,0.8)', true);
      ground(ctx, w, h, t, h * 0.82, groundCol, seed, true);
      /* rumah utama */
      var hs = Math.min(w, h) / 380 + 0.5;
      ctx.save(); ctx.translate(cx, h * 0.9); ctx.scale(hs, hs);
      ctx.fillStyle = '#e8dcc0'; ctx.fillRect(-86, -92, 172, 92);
      ctx.fillStyle = '#5b2d20';
      [-64, -22, 22, 64].forEach(function (px) { ctx.fillRect(px - 5, -92, 10, 92); });
      ctx.fillStyle = 'rgba(255,214,120,' + (0.8 + 0.2 * Math.sin(t * 2.2)).toFixed(3) + ')';
      ctx.fillRect(-52, -74, 30, 36); ctx.fillRect(24, -74, 30, 36);
      ctx.fillStyle = '#3a2417'; ctx.fillRect(-14, -58, 28, 58);
      ctx.fillStyle = '#173f35';
      ctx.beginPath();
      ctx.moveTo(-118, -88); ctx.quadraticCurveTo(0, -140, 118, -88);
      ctx.quadraticCurveTo(0, -106, -118, -88); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-72, -122); ctx.quadraticCurveTo(0, -158, 72, -122);
      ctx.quadraticCurveTo(0, -134, -72, -122); ctx.fill();
      ctx.strokeStyle = '#e8b94a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-118, -88); ctx.quadraticCurveTo(0, -140, 118, -88); ctx.stroke();
      /* cerobong + asap */
      ctx.fillStyle = '#6b6152'; ctx.fillRect(52, -132, 16, 30);
      for (var sm2 = 0; sm2 < 5; sm2++) {
        var sp2 = ((t * 0.16 + sm2 / 5) % 1);
        ctx.fillStyle = 'rgba(235,240,238,' + (0.42 * (1 - sp2)).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(60 + Math.sin(sp2 * 8 + sm2) * 12 + sp2 * 30, -140 - sp2 * 78, 8 + sp2 * 20, 0, 6.283);
        ctx.fill();
      }
      ctx.restore();
      lantern(ctx, cx - w * 0.17, h * 0.62, 1, t, 2);
      lantern(ctx, cx + w * 0.17, h * 0.62, 1, t, 5);
      /* kebun spiritual: baris tanaman bercahaya bergoyang */
      var gr = rng(seed + ':garden');
      for (var gi = 0; gi < 26; gi++) {
        var gx2 = (0.05 + gr() * 0.9) * w;
        if (Math.abs(gx2 - cx) < w * 0.16) continue;
        var gy2 = h * (0.9 + gr() * 0.08);
        var sway2 = Math.sin(t * 1.8 + gi * 1.4) * 3;
        ctx.strokeStyle = 'rgba(110,220,150,0.9)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(gx2, gy2);
        ctx.quadraticCurveTo(gx2 + sway2 * 0.5, gy2 - 10, gx2 + sway2, gy2 - 18); ctx.stroke();
        ctx.fillStyle = 'rgba(174,242,212,' + (0.6 + 0.4 * Math.sin(t * 2.6 + gi)).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(gx2 + sway2, gy2 - 20, 3.2, 0, 6.283); ctx.fill();
      }
      bamboo(ctx, w * 0.09, h * 0.98, 1, t, 2);
      bamboo(ctx, w * 0.92, h * 0.98, 0.9, t, 6);
      falling(ctx, w, h, t, seed, 'petal', 24);
      risingQi(ctx, w, h, t, seed, '#aef2d4', 36);
    } else if (scene === 'alchemy') {
      sky(ctx, w, h, ['#160f24', '#2b1735', '#47203a']);
      stars(ctx, w, h, t, seed, 40);
      mountains(ctx, w, h, t, seed, h * 0.94, h * 0.3, 'rgba(20,12,28,0.9)', false);
      ground(ctx, w, h, t, h * 0.86, '#241430', seed, false);
      var fs = Math.min(w, h) / 340 + 0.5;
      ctx.save(); ctx.translate(cx, h * 0.9); ctx.scale(fs, fs);
      /* tungku pil */
      var fg = ctx.createLinearGradient(-70, 0, 70, 0);
      fg.addColorStop(0, '#4c3808'); fg.addColorStop(0.5, '#c9973a'); fg.addColorStop(1, '#4c3808');
      ctx.fillStyle = fg;
      ctx.beginPath(); ctx.ellipse(0, -58, 72, 58, 0, 0, 6.283); ctx.fill();
      ctx.fillRect(-34, -132, 68, 26);
      ctx.beginPath(); ctx.ellipse(0, -132, 44, 13, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#2b1d05';
      ctx.beginPath(); ctx.ellipse(0, -136, 34, 9, 0, 0, 6.283); ctx.fill();
      /* mulut tungku menyala */
      var flick = 0.8 + 0.2 * Math.sin(t * 9) + 0.08 * Math.sin(t * 23);
      var mouth = ctx.createRadialGradient(0, -44, 2, 0, -44, 40);
      mouth.addColorStop(0, 'rgba(255,240,190,' + flick.toFixed(3) + ')');
      mouth.addColorStop(0.5, 'rgba(255,140,50,0.9)');
      mouth.addColorStop(1, 'rgba(180,40,20,0.15)');
      ctx.fillStyle = mouth;
      ctx.beginPath(); ctx.ellipse(0, -44, 27, 21, 0, 0, 6.283); ctx.fill();
      /* lidah api */
      for (var fl2 = 0; fl2 < 5; fl2++) {
        var fx3 = -20 + fl2 * 10, fh = (30 + 16 * Math.sin(t * 8 + fl2 * 1.9)) * flick;
        ctx.fillStyle = fl2 % 2 ? 'rgba(255,170,60,0.9)' : 'rgba(255,110,40,0.9)';
        ctx.beginPath();
        ctx.moveTo(fx3 - 7, -34);
        ctx.quadraticCurveTo(fx3 + Math.sin(t * 7 + fl2) * 6, -34 - fh * 0.6, fx3, -34 - fh);
        ctx.quadraticCurveTo(fx3 + 7, -34 - fh * 0.5, fx3 + 7, -34);
        ctx.closePath(); ctx.fill();
      }
      /* kaki tungku + ukiran */
      ctx.fillStyle = '#6b4d10';
      [-44, 0, 44].forEach(function (lx) { ctx.fillRect(lx - 8, -12, 16, 14); });
      ctx.strokeStyle = 'rgba(255,233,168,0.8)'; ctx.lineWidth = 2.4;
      ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 24;
      ctx.beginPath(); ctx.ellipse(0, -84, 62, 30, 0, 0, 6.283); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      /* uap qi berwarna naik dari tungku */
      for (var st2 = 0; st2 < 16; st2++) {
        var pp = ((t * 0.22 + st2 / 16) % 1);
        var sx2 = cx + Math.sin(pp * 9 + st2) * (14 + pp * 46);
        var sy2 = h * 0.9 - fs * 140 - pp * h * 0.34;
        ctx.fillStyle = 'rgba(' + (st2 % 3 === 0 ? '174,242,212' : (st2 % 3 === 1 ? '255,217,120' : '255,183,213')) + ',' + (0.5 * (1 - pp)).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(sx2, sy2, 4 + pp * 15, 0, 6.283); ctx.fill();
      }
      lantern(ctx, w * 0.16, h * 0.4, 1, t, 1, '#ff9a3c');
      lantern(ctx, w * 0.84, h * 0.4, 1, t, 4, '#ff9a3c');
      falling(ctx, w, h, t, seed, 'ember', 30);
      risingQi(ctx, w, h, t, seed, '#ffd978', 26);
    } else if (scene === 'forge' || scene === 'blacksmith') {
      sky(ctx, w, h, ['#140d0d', '#2b1410', '#47201a']);
      stars(ctx, w, h, t, seed, 26);
      mountains(ctx, w, h, t, seed, h * 0.94, h * 0.32, 'rgba(22,12,10,0.92)', false);
      ground(ctx, w, h, t, h * 0.86, '#2a1812', seed, false);
      var bs = Math.min(w, h) / 340 + 0.5;
      /* tungku tempa besar di kiri */
      ctx.save(); ctx.translate(w * 0.3, h * 0.92); ctx.scale(bs, bs);
      ctx.fillStyle = '#4a3428';
      ctx.beginPath();
      ctx.moveTo(-64, 0); ctx.lineTo(-52, -104); ctx.quadraticCurveTo(0, -128, 52, -104); ctx.lineTo(64, 0);
      ctx.closePath(); ctx.fill();
      var ff = 0.82 + 0.18 * Math.sin(t * 10);
      var fmouth = ctx.createRadialGradient(0, -46, 2, 0, -46, 44);
      fmouth.addColorStop(0, 'rgba(255,244,200,' + ff.toFixed(3) + ')');
      fmouth.addColorStop(0.55, 'rgba(255,130,40,0.95)');
      fmouth.addColorStop(1, 'rgba(160,30,10,0.2)');
      ctx.fillStyle = fmouth;
      ctx.beginPath(); ctx.ellipse(0, -46, 32, 27, 0, 0, 6.283); ctx.fill();
      for (var ffl = 0; ffl < 6; ffl++) {
        var ffx = -24 + ffl * 10, ffh = (34 + 18 * Math.sin(t * 9 + ffl * 2.1)) * ff;
        ctx.fillStyle = ffl % 2 ? 'rgba(255,180,70,0.92)' : 'rgba(255,105,35,0.92)';
        ctx.beginPath();
        ctx.moveTo(ffx - 8, -36);
        ctx.quadraticCurveTo(ffx + Math.sin(t * 8 + ffl) * 7, -36 - ffh * 0.6, ffx, -36 - ffh);
        ctx.quadraticCurveTo(ffx + 8, -36 - ffh * 0.5, ffx + 8, -36);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      /* landasan + pedang membara + palu memukul berkala */
      ctx.save(); ctx.translate(w * 0.66, h * 0.92); ctx.scale(bs, bs);
      ctx.fillStyle = '#3a3f4a';
      ctx.beginPath();
      ctx.moveTo(-58, -34); ctx.lineTo(38, -34); ctx.lineTo(72, -24); ctx.lineTo(38, -16);
      ctx.lineTo(20, -16); ctx.lineTo(14, 0); ctx.lineTo(-22, 0); ctx.lineTo(-28, -16); ctx.lineTo(-58, -16);
      ctx.closePath(); ctx.fill();
      var heat = 0.7 + 0.3 * Math.sin(t * 3.2);
      ctx.fillStyle = 'rgba(255,' + Math.floor(120 + heat * 90) + ',50,0.98)';
      ctx.save(); ctx.translate(0, -40); ctx.rotate(-0.06);
      ctx.fillRect(-64, -4, 118, 8);
      ctx.beginPath(); ctx.moveTo(54, -4); ctx.lineTo(76, 0); ctx.lineTo(54, 4); ctx.closePath(); ctx.fill();
      ctx.restore();
      var hammerP = (t % 1.5) / 1.5;
      var hammerA = hammerP < 0.72 ? -0.9 + Math.pow(hammerP / 0.72, 2) * 0.55 : -0.35 + Math.pow((hammerP - 0.72) / 0.28, 0.5) * -0.55;
      ctx.save(); ctx.translate(34, -96); ctx.rotate(hammerA);
      ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-46, 34); ctx.stroke();
      ctx.fillStyle = '#565e6e';
      ctx.save(); ctx.translate(-52, 38); ctx.rotate(0.65); ctx.fillRect(-13, -17, 26, 34); ctx.restore();
      ctx.restore();
      /* percikan saat palu menghantam */
      if (hammerP > 0.7 && hammerP < 0.94) {
        var sp3 = (hammerP - 0.7) / 0.24;
        var sr = rng('spark' + Math.floor(t / 1.5));
        for (var spi = 0; spi < 22; spi++) {
          var sang = sr() * 6.283, sdist = sp3 * (36 + sr() * 70);
          var spx = Math.cos(sang) * sdist, spy = -44 + Math.sin(sang) * sdist * 0.6 + sp3 * sp3 * 46;
          ctx.fillStyle = 'rgba(255,' + (170 + Math.floor(sr() * 70)) + ',70,' + (1 - sp3).toFixed(3) + ')';
          ctx.beginPath(); ctx.arc(spx, spy, 2.4, 0, 6.283); ctx.fill();
        }
      }
      ctx.restore();
      falling(ctx, w, h, t, seed, 'ember', 44);
      risingQi(ctx, w, h, t, seed, '#ffb37a', 20);
    } else if (scene === 'beast') {
      sky(ctx, w, h, skyCols || ['#10283f', '#17594a', '#2b7a52']);
      stars(ctx, w, h, t, seed, 54);
      moon(ctx, w * 0.16, h * 0.17, Math.min(w, h) * 0.055, t);
      mountains(ctx, w, h, t, seed, h * 0.9, h * 0.4, 'rgba(14,46,44,0.85)', true);
      cloudLayer(ctx, w, h, t, seed, h * 0.5, 4, '#e8f6ee', 0.3, 8);
      ground(ctx, w, h, t, h * 0.82, groundCol, seed, true);
      formation(ctx, cx, h * 0.9, Math.min(w, h) * 0.34, t, accent);
      beastShape(ctx, cx, h * 0.74, Math.min(w, h) / 330 + 0.52, t, opts.shape || 'wolf', opts.beastColor || '#2b6a4f', accent);
      bamboo(ctx, w * 0.1, h * 0.98, 1, t, 1);
      bamboo(ctx, w * 0.9, h * 0.98, 0.9, t, 5);
      falling(ctx, w, h, t, seed, 'leaf', 30);
      risingQi(ctx, w, h, t, seed, accent, 38);
    } else if (scene === 'market') {
      sky(ctx, w, h, skyCols || ['#1c1a3a', '#3a2050', '#6a2f4a']);
      stars(ctx, w, h, t, seed, 64);
      moon(ctx, w * 0.85, h * 0.15, Math.min(w, h) * 0.05, t);
      mountains(ctx, w, h, t, seed, h * 0.9, h * 0.3, 'rgba(24,16,40,0.9)', false);
      ground(ctx, w, h, t, h * 0.84, '#2c1c30', seed, false);
      /* deretan kios */
      var stallCols = ['#8c2f26', '#17594a', '#7a5210', '#2b4a7a'];
      for (var sti = 0; sti < 4; sti++) {
        var stx = w * (0.14 + sti * 0.24), sty = h * 0.92, sts = Math.min(w, h) / 430 + 0.42;
        ctx.save(); ctx.translate(stx, sty); ctx.scale(sts, sts);
        ctx.fillStyle = '#4a2f1c';
        ctx.fillRect(-62, -52, 124, 52);
        ctx.fillStyle = 'rgba(255,214,120,0.92)';
        ctx.fillRect(-52, -44, 104, 26);
        /* barang dagangan berkilau */
        for (var gi2 = 0; gi2 < 6; gi2++) {
          ctx.fillStyle = ['#7fe7c4', '#ffd978', '#ff9ecb', '#9fd0ff'][gi2 % 4];
          var gl2 = 0.7 + 0.3 * Math.sin(t * 3 + gi2 * 1.7 + sti);
          ctx.globalAlpha = gl2;
          ctx.beginPath(); ctx.arc(-42 + gi2 * 17, -30, 6, 0, 6.283); ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = stallCols[sti % 4];
        ctx.beginPath();
        ctx.moveTo(-76, -52); ctx.quadraticCurveTo(0, -92, 76, -52);
        ctx.quadraticCurveTo(0, -66, -76, -52); ctx.fill();
        ctx.strokeStyle = '#e8b94a'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(-76, -52); ctx.quadraticCurveTo(0, -92, 76, -52); ctx.stroke();
        ctx.restore();
        lantern(ctx, stx - w * 0.07, h * 0.66, 0.9, t, sti * 1.8);
        lantern(ctx, stx + w * 0.07, h * 0.66, 0.9, t, sti * 1.8 + 2);
      }
      /* tali bendera berkibar */
      for (var row = 0; row < 2; row++) {
        var ry2 = h * (0.3 + row * 0.13);
        ctx.strokeStyle = 'rgba(255,233,168,0.5)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(0, ry2);
        ctx.quadraticCurveTo(cx, ry2 + 34, w, ry2); ctx.stroke();
        for (var bi = 0; bi < 11; bi++) {
          var bp2 = bi / 10;
          var bx2 = bp2 * w;
          var by2 = ry2 + Math.sin(bp2 * Math.PI) * 30;
          var wave = Math.sin(t * 4 + bi * 1.2 + row * 2) * 5;
          ctx.fillStyle = stallCols[(bi + row) % 4];
          ctx.beginPath();
          ctx.moveTo(bx2 - 11, by2); ctx.lineTo(bx2 + 11, by2);
          ctx.lineTo(bx2 + wave, by2 + 26);
          ctx.closePath(); ctx.fill();
        }
      }
      falling(ctx, w, h, t, seed, 'petal', 20);
      risingQi(ctx, w, h, t, seed, '#ffd978', 34);
    } else { /* fallback: meditasi */
      drawScene(ctx, w, h, t, 'meditation', opts, bursts);
      return;
    }

    /* ledakan partikel (burst) di atas adegan */
    if (bursts && bursts.length) {
      for (var bu = bursts.length - 1; bu >= 0; bu--) {
        var b = bursts[bu];
        var age = t - b.t0;
        if (age > 1.6) { bursts.splice(bu, 1); continue; }
        var br = rng(b.seed);
        var bcol = b.kind === 'gold' ? '#ffd978' : (b.kind === 'lightning' ? '#b9d6ff' : (b.kind === 'fire' ? '#ff9a3c' : '#aef2d4'));
        for (var pi = 0; pi < 60; pi++) {
          var ang = br() * 6.283, dist = age * (70 + br() * 190);
          var px2 = cx + Math.cos(ang) * dist;
          var py2 = h * 0.62 + Math.sin(ang) * dist * 0.72 - age * 46 + age * age * 60;
          ctx.fillStyle = rgba(bcol, Math.max(0, 0.95 - age / 1.6).toFixed(3));
          ctx.beginPath(); ctx.arc(px2, py2, 2.6 - age * 1.1, 0, 6.283); ctx.fill();
        }
        ctx.strokeStyle = rgba(bcol, Math.max(0, 0.7 - age / 1.6).toFixed(3));
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(cx, h * 0.62, age * 240, age * 150, 0, 0, 6.283); ctx.stroke();
        if (b.kind === 'lightning' && age < 0.4) {
          lightning(ctx, cx, 0, h * 0.62, b.seed, 1 - age / 0.4);
        }
      }
    }
  }

  /* ---------- API publik ---------- */
  var SCENES = ['heaven', 'meditation', 'region', 'combat', 'tribulation', 'sect', 'clan',
    'dwelling', 'alchemy', 'forge', 'blacksmith', 'beast', 'market', 'explore', 'arena', 'home', 'cultivation'];

  function mount(canvas, scene, opts) {
    if (!canvas || typeof canvas.getContext !== 'function') {
      return { stop: function () {}, setScene: function () {}, burst: function () {} };
    }
    var ctx = canvas.getContext('2d');
    var curScene = scene || 'meditation';
    var curOpts = opts || {};
    var bursts = [];
    var raf = 0, running = false, visible = true, destroyed = false;
    var start = (typeof performance !== 'undefined' ? performance.now() : Date.now());
    var lastW = 0, lastH = 0;

    function reducedMotion() {
      if (curOpts.reduced != null) return !!curOpts.reduced;
      if (curOpts.anim === false) return true;
      try {
        return typeof window !== 'undefined' && window.matchMedia &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      } catch (e) { return false; }
    }
    function resize() {
      var rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { width: canvas.width, height: canvas.height };
      var dpr = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
      var w = Math.max(2, Math.round(rect.width || canvas.clientWidth || 320));
      var h = Math.max(2, Math.round(rect.height || canvas.clientHeight || 240));
      if (w !== lastW || h !== lastH) {
        lastW = w; lastH = h;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      return { w: lastW, h: lastH };
    }
    function frame(now) {
      if (destroyed) return;
      var t = ((now || performance.now()) - start) / 1000;
      var size = resize();
      drawScene(ctx, size.w, size.h, t, curScene, curOpts, bursts);
      if (running && visible && !reducedMotion()) {
        raf = requestAnimationFrame(frame);
      } else {
        running = false;
      }
    }
    function play() {
      if (destroyed || running) return;
      if (reducedMotion()) { /* satu frame statis yang tetap indah */
        var size = resize();
        drawScene(ctx, size.w, size.h, 4.2, curScene, curOpts, []);
        return;
      }
      if (!visible) return;
      running = true;
      raf = requestAnimationFrame(frame);
    }
    var io = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) play();
        else if (raf) { cancelAnimationFrame(raf); raf = 0; running = false; }
      }, { threshold: 0.02 });
      io.observe(canvas);
    }
    var onVis = function () {
      if (typeof document !== 'undefined' && document.hidden) {
        if (raf) { cancelAnimationFrame(raf); raf = 0; running = false; }
      } else play();
    };
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('visibilitychange', onVis);
    }
    play();

    return {
      stop: function () {
        destroyed = true;
        if (raf) cancelAnimationFrame(raf);
        if (io) io.disconnect();
        if (typeof document !== 'undefined' && document.removeEventListener) {
          document.removeEventListener('visibilitychange', onVis);
        }
      },
      setScene: function (nextScene, nextOpts) {
        curScene = nextScene || curScene;
        if (nextOpts) curOpts = nextOpts;
        lastW = 0; /* paksa ukur ulang */
        if (reducedMotion() || !running) play();
      },
      burst: function (kind) {
        var t = ((typeof performance !== 'undefined' ? performance.now() : Date.now()) - start) / 1000;
        bursts.push({ kind: kind || 'qi', t0: t, seed: Math.floor(Math.random() * 1e9) });
        if (!running) play();
      },
      redraw: function () { lastW = 0; if (!running) play(); }
    };
  }

  POE.Anim = {
    mount: mount,
    SCENES: SCENES,
    /* diekspos untuk tes/QA parent */
    _drawScene: drawScene,
    _beastShape: beastShape,
    _landmark: landmark,
    _meditator: meditator
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = POE;
})();
