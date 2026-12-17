/* PATH OF ETERNITY - Living hero layer.
   Parallax + qi particles + tappable qi orbs + hotspots over painterly art.
   Classic script, no dependencies. API:
     var living = POE.Living.mount(heroEl, { onTap(x,y), onOrb(), onHotspot(id), scene });
     living.burst(x, y); living.destroy();
*/
(function (global) {
  'use strict';

  var POE = global.POE || (global.POE = {});

  var STYLE_ID = 'poe-living-style';
  var CSS = [
    '.poe-living{--px:0px;--py:0px;--orb-core:#fffbe8;--orb-mid:#ffe9a3;--orb-edge:rgba(94,213,255,.88);--orb-glow:rgba(120,220,255,.75);--orb-halo:rgba(242,207,107,.38)}',
    '.poe-living.living-season-spring{--orb-core:#fff7fb;--orb-mid:#ffc7dd;--orb-edge:rgba(126,231,165,.9);--orb-glow:rgba(255,183,213,.8);--orb-halo:rgba(126,231,165,.42)}',
    '.poe-living.living-season-summer{--orb-core:#fffdf0;--orb-mid:#ffd166;--orb-edge:rgba(255,122,61,.92);--orb-glow:rgba(255,170,60,.85);--orb-halo:rgba(255,209,102,.45)}',
    '.poe-living.living-season-autumn{--orb-core:#fff8e6;--orb-mid:#f6bd60;--orb-edge:rgba(214,90,49,.92);--orb-glow:rgba(240,140,60,.85);--orb-halo:rgba(246,189,96,.45)}',
    '.poe-living.living-season-winter{--orb-core:#ffffff;--orb-mid:#dff6ff;--orb-edge:rgba(110,190,255,.92);--orb-glow:rgba(150,220,255,.9);--orb-halo:rgba(200,235,255,.5)}',
    '.poe-living.living-season-heaven{--orb-core:#fffdf5;--orb-mid:#ffe9a3;--orb-edge:rgba(186,140,255,.92);--orb-glow:rgba(255,220,130,.9);--orb-halo:rgba(186,140,255,.45)}',
    '.living-canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}',
    '.living-glow{position:absolute;inset:-12%;pointer-events:none;z-index:1;mix-blend-mode:screen;opacity:.55;',
    'background:radial-gradient(42% 34% at calc(50% + var(--px)) calc(42% + var(--py)),rgba(140,220,255,.34),rgba(242,207,107,.12) 46%,transparent 72%);',
    'transform:translate3d(calc(var(--px)*.55),calc(var(--py)*.55),0)}',
    '.living-orb{position:absolute;z-index:4;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;',
    'border:1px solid rgba(255,240,190,.95);cursor:pointer;padding:0;',
    'background:radial-gradient(circle at 38% 34%,var(--orb-core) 0,var(--orb-mid) 24%,var(--orb-edge) 58%,rgba(36,116,255,.14) 78%,transparent 82%);',
    'box-shadow:0 0 18px 6px var(--orb-glow),0 0 42px 14px var(--orb-halo);',
    'animation:living-orb-pulse 1.35s ease-in-out infinite;transition:opacity .35s ease,transform .35s ease}',
    '.living-orb:focus-visible{outline:2px solid #ffe9a3;outline-offset:3px}',
    '.living-orb.living-orb-out{opacity:0;transform:scale(1.65)}',
    '@keyframes living-orb-pulse{0%,100%{transform:scale(.88)}50%{transform:scale(1.1)}}',
    '.living-ripple{position:absolute;z-index:3;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;',
    'border:2px solid rgba(255,214,110,.98);box-shadow:0 0 22px rgba(242,207,107,.9),0 0 44px rgba(255,183,80,.45),inset 0 0 14px rgba(255,233,163,.85);',
    'pointer-events:none;animation:living-ripple .85s cubic-bezier(.16,.7,.3,1) forwards}',
    '.living-ripple::after{content:"";position:absolute;inset:3px;border-radius:50%;border:1px solid rgba(255,240,190,.9);box-shadow:inset 0 0 10px rgba(255,214,110,.7)}',
    '.living-ripple-echo{animation-delay:.14s;opacity:0}',
    '.living-hotspot-hint{position:absolute;z-index:2;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;pointer-events:none;',
    'background:radial-gradient(circle,#fffbe8 0,#ffe9a3 38%,rgba(242,207,107,.55) 62%,transparent 72%);opacity:.75}',
    '.living-hotspot-hint::before,.living-hotspot-hint::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:1.5px solid rgba(255,224,138,.85);animation:living-hotspot-pulse 2.6s ease-out infinite}',
    '.living-hotspot-hint::after{animation-delay:1.3s}',
    '@keyframes living-hotspot-pulse{0%{transform:scale(.55);opacity:.95}70%{opacity:.25}100%{transform:scale(2.6);opacity:0}}',
    '.living-ripple-hotspot{border-color:rgba(255,224,138,.98);box-shadow:0 0 26px rgba(242,207,107,.95),inset 0 0 16px rgba(255,233,163,.8)}',
    '@keyframes living-ripple{from{transform:scale(.35);opacity:1}to{transform:scale(5.2);opacity:0}}',
    '@media (prefers-reduced-motion:reduce){.living-orb{animation:none}.living-ripple{animation-duration:.01s}.living-hotspot-hint::before,.living-hotspot-hint::after{animation:none;opacity:.35}}'
  ].join('\n');

  function now() {
    return (global.performance && global.performance.now) ? global.performance.now() : Date.now();
  }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function noop() {}

  function ensureStyle(doc) {
    try {
      if (!doc || !doc.createElement || !doc.head || !doc.head.appendChild) return;
      if (doc.getElementById && doc.getElementById(STYLE_ID)) return;
      var style = doc.createElement('style');
      style.id = STYLE_ID;
      style.textContent = CSS;
      doc.head.appendChild(style);
    } catch (e) { /* styling is best-effort */ }
  }

  function mount(heroEl, opts) {
    opts = opts || {};
    var doc = global.document;
    if (!heroEl || !doc || !doc.createElement) {
      return { destroy: noop, burst: noop };
    }
    ensureStyle(doc);

    var destroyed = false;
    var reduced = false;
    try {
      reduced = !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (e) { reduced = false; }

    if (heroEl.classList && heroEl.classList.add) heroEl.classList.add('poe-living');

    // Season drives orb colour + falling particle kind. Accept an explicit
    // opts.season (id or Indonesian label), else sniff scene/background,
    // else fall back to the real-world month.
    var season = (function () {
      var raw = String(opts.season || opts.scene || '').toLowerCase();
      var bg = '';
      try { bg = String((heroEl.style && heroEl.style.backgroundImage) || ''); } catch (e) { bg = ''; }
      var hay = raw + ' ' + bg.toLowerCase();
      if (/heaven|surga/.test(hay)) return 'heaven';
      if (/spring|semi/.test(hay)) return 'spring';
      if (/summer|panas/.test(hay)) return 'summer';
      if (/autumn|fall|gugur/.test(hay)) return 'autumn';
      if (/winter|dingin|salju/.test(hay)) return 'winter';
      var month = new Date().getMonth();
      return month >= 2 && month <= 4 ? 'spring' : month >= 5 && month <= 7 ? 'summer'
        : month >= 8 && month <= 10 ? 'autumn' : 'winter';
    })();
    if (heroEl.classList && heroEl.classList.add) heroEl.classList.add('living-season-' + season);

    // Remember the art's resting background position so parallax offsets it
    // instead of replacing the page's chosen crop.
    var baseX = 50, baseY = 50, originalBg = '';
    try {
      originalBg = (heroEl.style && heroEl.style.backgroundPosition) || '';
      var computed = global.getComputedStyle ? global.getComputedStyle(heroEl).backgroundPosition : '';
      var m = /(-?[\d.]+)%\s+(-?[\d.]+)%/.exec(computed || '');
      if (m) { baseX = parseFloat(m[1]); baseY = parseFloat(m[2]); }
    } catch (e) { /* keep defaults */ }

    var glow = doc.createElement('div');
    glow.className = 'living-glow';
    glow.setAttribute && glow.setAttribute('aria-hidden', 'true');

    var canvas = doc.createElement('canvas');
    canvas.className = 'living-canvas';
    canvas.setAttribute && canvas.setAttribute('aria-hidden', 'true');
    var ctx = null;
    try { ctx = canvas.getContext && canvas.getContext('2d'); } catch (e) { ctx = null; }

    if (heroEl.appendChild) {
      heroEl.appendChild(glow);
      heroEl.appendChild(canvas);
    }

    // Pulsing gold hints over the invisible hotspot zones (crane/tree/falls).
    var hotspotHints = [];
    [['crane', 17, 51], ['tree', 83, 18], ['falls', 50, 84]].forEach(function (h, hi) {
      var hint = doc.createElement('span');
      hint.className = 'living-hotspot-hint';
      hint.setAttribute && hint.setAttribute('aria-hidden', 'true');
      if (hint.style) {
        hint.style.left = h[1] + '%';
        hint.style.top = h[2] + '%';
        hint.style.animationDelay = (hi * 0.85) + 's';
      }
      hotspotHints.push(hint);
      if (heroEl.appendChild) heroEl.appendChild(hint);
    });

    var W = 0, H = 0, dpr = 1;
    function resize() {
      var w = heroEl.clientWidth || 0;
      var h = heroEl.clientHeight || 0;
      if (!w || !h) {
        try {
          var r = heroEl.getBoundingClientRect && heroEl.getBoundingClientRect();
          if (r) { w = r.width || w; h = r.height || h; }
        } catch (e) { /* ignore */ }
      }
      w = Math.max(1, Math.round(w || 320));
      h = Math.max(1, Math.round(h || 240));
      dpr = clamp(global.devicePixelRatio || 1, 1, 1.6);
      if (w !== W || h !== H) {
        W = w; H = h;
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        seedParticles();
      }
    }

    /* ---------------- particles ---------------- */
    var motes = [], petals = [], sparks = [], crane = null;
    var nextCraneAt = now() + rand(5000, 11000);

    function seedParticles() {
      // Density tuned for phones: sparse, cheap circles only.
      var area = W * H;
      var moteCount = reduced ? 0 : clamp(Math.round(area / 14000), 18, 58);
      var petalCount = reduced ? 0 : clamp(Math.round(area / 30000), 9, 28);
      motes = []; petals = [];
      var i;
      for (i = 0; i < moteCount; i++) motes.push(newMote(true));
      for (i = 0; i < petalCount; i++) petals.push(newPetal(true));
    }
    function newMote(anywhere) {
      return {
        x: Math.random() * W,
        y: anywhere ? Math.random() * H : H + 6,
        r: rand(1, 2.8),
        vy: rand(9, 30),
        sway: rand(0, Math.PI * 2),
        swayAmp: rand(4, 15),
        gold: Math.random() < 0.32,
        a: rand(0.35, 0.9)
      };
    }
    var PETAL_KINDS = {
      spring: ['petal', 'petal', 'blossom', 'leaf'],
      summer: ['leaf', 'leaf', 'petal', 'ember'],
      autumn: ['leaf', 'leaf', 'leaf', 'petal'],
      winter: ['snow', 'snow', 'snow', 'petal'],
      heaven: ['petal', 'blossom', 'leaf', 'ember']
    };
    function newPetal(anywhere) {
      var kinds = PETAL_KINDS[season] || PETAL_KINDS.spring;
      var kind = kinds[Math.floor(Math.random() * kinds.length)];
      return {
        kind: kind,
        x: Math.random() * W,
        y: anywhere ? Math.random() * H : -10,
        r: kind === 'snow' ? rand(1.6, 3.6) : rand(3.4, 7.2),
        vy: kind === 'snow' ? rand(18, 42) : kind === 'ember' ? rand(-16, -6) : rand(14, 36),
        vx: rand(-11, 15),
        rot: rand(0, Math.PI * 2),
        vr: rand(-1.8, 1.8),
        sway: rand(0, Math.PI * 2),
        swaySpeed: rand(1.4, 2.6),
        flutter: rand(0.6, 1.5),
        tone: Math.random(),
        a: rand(0.45, 0.9)
      };
    }
    function petalColour(p) {
      if (p.kind === 'leaf') return season === 'autumn'
        ? (p.tone < 0.5 ? 'rgba(230,126,52,' : 'rgba(196,74,42,')
        : (p.tone < 0.5 ? 'rgba(110,205,130,' : 'rgba(70,170,105,');
      if (p.kind === 'blossom') return 'rgba(255,214,232,';
      if (p.kind === 'snow') return 'rgba(240,250,255,';
      if (p.kind === 'ember') return 'rgba(255,178,84,';
      return p.tone < 0.5 ? 'rgba(255,183,213,' : 'rgba(255,205,226,';
    }
    function burst(x, y, count, gold) {
      if (destroyed) return;
      if (x == null) x = W / 2;
      if (y == null) y = H / 2;
      var n = reduced ? 0 : (count || 22);
      for (var i = 0; i < n; i++) {
        var ang = Math.random() * Math.PI * 2;
        var sp = rand(36, 190);
        sparks.push({
          x: x, y: y,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp - 34,
          r: rand(1.1, 3.4),
          life: 0, ttl: rand(0.45, 1.05),
          gold: gold ? Math.random() < 0.72 : Math.random() < 0.38
        });
      }
      if (sparks.length > 260) sparks.splice(0, sparks.length - 260);
      ensureLoop();
    }

    function drawCrane(c, t) {
      var flap = Math.sin(t * 0.011 + c.phase) * 0.55;
      var s = c.scale, dir = c.dir;
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.scale(dir * s, s);
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = 'rgba(18,38,52,0.92)';
      ctx.strokeStyle = 'rgba(18,38,52,0.92)';
      ctx.lineWidth = 2.4;
      // Far wing, near wing (flapping), body, neck + head, tail.
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-16, -12 - flap * 13, -34, -5 - flap * 20);
      ctx.quadraticCurveTo(-16, -2, 2, 3);
      ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(2, 1);
      ctx.quadraticCurveTo(-8, -17 - flap * 15, -25, -15 - flap * 24);
      ctx.quadraticCurveTo(-7, -4, 5, 4);
      ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-13, 3);
      ctx.quadraticCurveTo(2, -4, 16, 1);
      ctx.quadraticCurveTo(4, 7, -13, 6);
      ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(13, 0);
      ctx.quadraticCurveTo(24, -6, 31, -8);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(32, -8, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-12, 4); ctx.lineTo(-27, 9); ctx.lineTo(-13, 8);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      ctx.globalAlpha = 1;
    }

    function draw(t, dt) {
      if (!ctx || !W || !H) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      var i, p;

      for (i = 0; i < motes.length; i++) {
        p = motes[i];
        p.y -= p.vy * dt;
        p.sway += dt * 1.5;
        if (p.y < -8) motes[i] = p = newMote(false);
        var mx = p.x + Math.sin(p.sway) * p.swayAmp + px * 0.35;
        var tw = 0.65 + 0.35 * Math.sin(t * 0.003 + p.sway * 3);
        ctx.beginPath();
        ctx.fillStyle = p.gold
          ? 'rgba(255,224,138,' + (p.a * tw).toFixed(3) + ')'
          : 'rgba(150,226,255,' + (p.a * tw).toFixed(3) + ')';
        ctx.arc(mx, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = p.gold ? 'rgba(255,224,138,0.12)' : 'rgba(150,226,255,0.12)';
        ctx.arc(mx, p.y, p.r * 3.1, 0, Math.PI * 2);
        ctx.fill();
      }

      for (i = 0; i < petals.length; i++) {
        p = petals[i];
        p.y += p.vy * dt;
        p.sway += dt * (p.swaySpeed || 1.9);
        p.x += (p.vx + Math.sin(p.sway) * 20) * dt;
        p.rot += p.vr * dt;
        if (p.y > H + 14 || p.y < -16 || p.x < -24 || p.x > W + 24) petals[i] = p = newPetal(false);
        ctx.save();
        ctx.translate(p.x + px * 0.5, p.y + py * 0.3);
        ctx.rotate(p.rot + Math.sin(p.sway * 1.7) * 0.35);
        // Flutter: squash oscillates so leaves/petals tumble in 3D-ish.
        var squash = 0.35 + 0.65 * Math.abs(Math.sin(p.sway * (p.flutter || 1)));
        ctx.scale(1, p.kind === 'snow' || p.kind === 'ember' ? 1 : 0.58 * squash + 0.18);
        ctx.beginPath();
        ctx.fillStyle = petalColour(p) + p.a.toFixed(3) + ')';
        if (p.kind === 'leaf') {
          ctx.moveTo(-p.r, 0);
          ctx.quadraticCurveTo(0, -p.r * 0.85, p.r, 0);
          ctx.quadraticCurveTo(0, p.r * 0.85, -p.r, 0);
        } else if (p.kind === 'blossom') {
          for (var b = 0; b < 5; b++) {
            var ba = (b / 5) * Math.PI * 2;
            ctx.moveTo(Math.cos(ba) * p.r * 0.55 + p.r * 0.5, Math.sin(ba) * p.r * 0.55);
            ctx.arc(Math.cos(ba) * p.r * 0.55, Math.sin(ba) * p.r * 0.55, p.r * 0.5, 0, Math.PI * 2);
          }
        } else {
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
        }
        ctx.fill();
        if (p.kind === 'ember' || p.kind === 'snow') {
          ctx.beginPath();
          ctx.fillStyle = petalColour(p) + '0.14)';
          ctx.arc(0, 0, p.r * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!crane && !reduced && t >= nextCraneAt) {
        var dir = Math.random() < 0.5 ? 1 : -1;
        crane = {
          x: dir > 0 ? -60 : W + 60,
          y: rand(H * 0.1, H * 0.34),
          dir: dir,
          speed: rand(34, 58),
          scale: rand(0.75, 1.15),
          phase: rand(0, Math.PI * 2)
        };
      }
      if (crane) {
        crane.x += crane.dir * crane.speed * dt;
        crane.y += Math.sin(t * 0.0016 + crane.phase) * 7 * dt;
        drawCrane(crane, t);
        if (crane.x < -90 || crane.x > W + 90) {
          crane = null;
          nextCraneAt = t + rand(9000, 18000);
        }
      }

      for (i = sparks.length - 1; i >= 0; i--) {
        p = sparks[i];
        p.life += dt;
        if (p.life >= p.ttl) { sparks.splice(i, 1); continue; }
        p.vy += 130 * dt;
        p.vx *= (1 - 1.7 * dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        var fade = 1 - p.life / p.ttl;
        ctx.beginPath();
        ctx.fillStyle = p.gold
          ? 'rgba(255,224,138,' + (0.95 * fade).toFixed(3) + ')'
          : 'rgba(150,226,255,' + (0.95 * fade).toFixed(3) + ')';
        ctx.arc(p.x, p.y, p.r * (0.5 + fade * 0.7), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /* ---------------- parallax loop ---------------- */
    var px = 0, py = 0, targetPx = 0, targetPy = 0, smoothPx = 0, smoothPy = 0;
    var rafId = null, lastT = 0, visible = true, interactingUntil = 0;

    function applyParallax() {
      if (!heroEl.style) return;
      if (heroEl.style.setProperty) {
        heroEl.style.setProperty('--px', px.toFixed(1) + 'px');
        heroEl.style.setProperty('--py', py.toFixed(1) + 'px');
      }
      heroEl.style.backgroundPosition =
        'calc(' + baseX + '% + ' + (-px).toFixed(1) + 'px) calc(' + baseY + '% + ' + (-py).toFixed(1) + 'px)';
    }

    function frame(t) {
      rafId = null;
      if (destroyed || !visible) return;
      var dt = lastT ? clamp((t - lastT) / 1000, 0.001, 0.05) : 0.016;
      lastT = t;
      resize();
      if (!reduced) {
        // Gentle idle drift when nobody is touching, so the scene breathes.
        var idleX = t < interactingUntil ? 0
          : Math.sin(t * 0.00042) * 3.4 + Math.sin(t * 0.00113 + 1.7) * 1.1;
        var idleY = t < interactingUntil ? 0
          : Math.cos(t * 0.00035) * 2.2 + Math.cos(t * 0.00091 + 0.6) * 0.8;
        // Double smoothing: raw target -> smoothed target -> position.
        // Kills pointer jitter and gives a soft ease-out settle.
        var kTarget = 1 - Math.pow(0.0006, dt);
        smoothPx += ((targetPx + idleX) - smoothPx) * kTarget;
        smoothPy += ((targetPy + idleY) - smoothPy) * kTarget;
        var k = 1 - Math.pow(0.004, dt); // frame-rate independent lerp
        px += (smoothPx - px) * k;
        py += (smoothPy - py) * k;
        if (Math.abs(smoothPx - px) < 0.01) px = smoothPx;
        if (Math.abs(smoothPy - py) < 0.01) py = smoothPy;
        applyParallax();
        draw(t, dt);
      }
      ensureLoop();
    }
    function ensureLoop() {
      if (destroyed || reduced || !visible || rafId != null) return;
      if (!global.requestAnimationFrame) return;
      rafId = global.requestAnimationFrame(frame);
    }
    function stopLoop() {
      if (rafId != null && global.cancelAnimationFrame) global.cancelAnimationFrame(rafId);
      rafId = null;
      lastT = 0;
    }

    /* ---------------- qi orbs ---------------- */
    var orbs = [], orbTimer = null;
    function scheduleOrb(delay) {
      if (destroyed) return;
      if (orbTimer != null) clearTimeout(orbTimer);
      orbTimer = setTimeout(function () {
        orbTimer = null;
        if (visible && orbs.length < 3) spawnOrb();
        scheduleOrb(rand(3800, 7600));
      }, delay == null ? rand(1600, 3600) : delay);
    }
    function spawnOrb() {
      if (destroyed || orbs.length >= 3) return;
      resize();
      var orb = doc.createElement('button');
      orb.type = 'button';
      orb.className = 'living-orb';
      orb.setAttribute && orb.setAttribute('aria-label', 'Ambil orb qi');
      var xPct = rand(14, 86), yPct = rand(16, 72);
      if (orb.style) {
        orb.style.left = xPct + '%';
        orb.style.top = yPct + '%';
      }
      var record = { el: orb, timer: null, gone: false };
      function collect(ev) {
        if (ev) {
          if (ev.stopPropagation) ev.stopPropagation();
          if (ev.preventDefault) ev.preventDefault();
        }
        if (record.gone) return;
        record.gone = true;
        burst(W * xPct / 100, H * yPct / 100, 34, true);
        ripple(W * xPct / 100, H * yPct / 100, true);
        removeOrb(record, true);
        if (typeof opts.onOrb === 'function') opts.onOrb();
      }
      record.collect = collect;
      if (orb.addEventListener) orb.addEventListener('pointerdown', collect);
      orbs.push(record);
      if (heroEl.appendChild) heroEl.appendChild(orb);
      record.timer = setTimeout(function () { removeOrb(record, false); }, 6500);
    }
    function removeOrb(record, collected) {
      var idx = orbs.indexOf(record);
      if (idx >= 0) orbs.splice(idx, 1);
      if (record.timer != null) clearTimeout(record.timer);
      record.timer = null;
      var el = record.el;
      if (el.removeEventListener && record.collect) el.removeEventListener('pointerdown', record.collect);
      if (collected && el.classList && el.classList.add) {
        el.classList.add('living-orb-out');
        setTimeout(function () { detach(el); }, 360);
      } else {
        detach(el);
      }
    }
    function detach(el) {
      try {
        if (el.parentNode && el.parentNode.removeChild) el.parentNode.removeChild(el);
        else if (el.remove) el.remove();
      } catch (e) { /* already gone */ }
    }

    /* ---------------- tap / drag / hotspots ---------------- */
    var ripples = [];
    function ripple(x, y, hotspot) {
      // Gold double ripple: main ring + delayed echo ring.
      [false, true].forEach(function (echo) {
        if (echo && reduced) return;
        var el = doc.createElement('span');
        el.className = 'living-ripple' + (hotspot ? ' living-ripple-hotspot' : '') +
          (echo ? ' living-ripple-echo' : '');
        el.setAttribute && el.setAttribute('aria-hidden', 'true');
        if (el.style) { el.style.left = x + 'px'; el.style.top = y + 'px'; }
        if (heroEl.appendChild) heroEl.appendChild(el);
        ripples.push(el);
        setTimeout(function () {
          var i = ripples.indexOf(el); if (i >= 0) ripples.splice(i, 1);
          detach(el);
        }, reduced ? 60 : (echo ? 1020 : 880));
      });
    }

    function localPoint(ev) {
      var r = null;
      try { r = heroEl.getBoundingClientRect && heroEl.getBoundingClientRect(); } catch (e) { r = null; }
      var cx = (ev && ev.clientX) || 0, cy = (ev && ev.clientY) || 0;
      var x = r ? cx - (r.left || 0) : cx;
      var y = r ? cy - (r.top || 0) : cy;
      return { x: clamp(x, 0, W || x), y: clamp(y, 0, H || y) };
    }
    function hotspotAt(x, y) {
      if (!W || !H) return null;
      var fx = x / W, fy = y / H;
      if (fx < 0.34 && fy >= 0.34 && fy <= 0.68) return 'crane';
      if (fx > 0.66 && fy < 0.36) return 'tree';
      if (fx >= 0.34 && fx <= 0.68 && fy > 0.68) return 'falls';
      return null;
    }
    function aimParallax(x, y) {
      if (reduced || !W || !H) return;
      var nx = clamp((x / W) * 2 - 1, -1, 1);
      var ny = clamp((y / H) * 2 - 1, -1, 1);
      targetPx = -nx * 15;
      targetPy = -ny * 10;
      interactingUntil = now() + 2600;
      ensureLoop();
    }

    var dragging = false;
    function onPointerDown(ev) {
      if (destroyed) return;
      resize();
      dragging = true;
      var p = localPoint(ev);
      aimParallax(p.x, p.y);
      // Taps on real controls inside the hero belong to those controls.
      var tgt = ev && ev.target;
      if (tgt && tgt.closest && tgt.closest('button,a,input,select,textarea')) return;
      var spot = hotspotAt(p.x, p.y);
      ripple(p.x, p.y, !!spot);
      burst(p.x, p.y, spot ? 30 : 20, !!spot);
      if (spot) {
        if (typeof opts.onHotspot === 'function') opts.onHotspot(spot);
      } else if (typeof opts.onTap === 'function') {
        opts.onTap(p.x, p.y);
      }
    }
    function onPointerMove(ev) {
      if (destroyed || reduced) return;
      // Hover on desktop, drag on touch: both steer the parallax.
      if (ev && ev.pointerType === 'touch' && !dragging) return;
      var p = localPoint(ev);
      aimParallax(p.x, p.y);
    }
    function onPointerUp() { dragging = false; }
    function onPointerLeave() {
      dragging = false;
      targetPx = 0; targetPy = 0;
      ensureLoop();
    }
    function onResize() { resize(); }

    var listeners = [];
    function listen(target, type, fn, options) {
      if (target && target.addEventListener) {
        target.addEventListener(type, fn, options);
        listeners.push([target, type, fn, options]);
      }
    }
    listen(heroEl, 'pointerdown', onPointerDown);
    listen(heroEl, 'pointermove', onPointerMove, { passive: true });
    listen(heroEl, 'pointerup', onPointerUp);
    listen(heroEl, 'pointercancel', onPointerUp);
    listen(heroEl, 'pointerleave', onPointerLeave);
    listen(global, 'resize', onResize);

    var observer = null;
    if (global.IntersectionObserver) {
      try {
        observer = new global.IntersectionObserver(function (entries) {
          for (var i = 0; i < entries.length; i++) {
            visible = !!entries[i].isIntersecting;
          }
          if (visible) { resize(); ensureLoop(); } else { stopLoop(); }
        }, { threshold: 0.04 });
        observer.observe(heroEl);
      } catch (e) { observer = null; visible = true; }
    }

    resize();
    applyParallax();
    if (reduced) {
      draw(now(), 0.016); // one still frame, no motion
    } else {
      ensureLoop();
    }
    scheduleOrb();

    function destroy() {
      if (destroyed) return;
      destroyed = true;
      stopLoop();
      if (observer) { try { observer.disconnect(); } catch (e) { /* ignore */ } observer = null; }
      for (var i = 0; i < listeners.length; i++) {
        var l = listeners[i];
        if (l[0].removeEventListener) l[0].removeEventListener(l[1], l[2], l[3]);
      }
      listeners = [];
      if (orbTimer != null) clearTimeout(orbTimer);
      orbTimer = null;
      while (orbs.length) removeOrb(orbs[0], false);
      while (ripples.length) detach(ripples.pop());
      while (hotspotHints.length) detach(hotspotHints.pop());
      detach(canvas);
      detach(glow);
      if (heroEl.classList && heroEl.classList.remove) { heroEl.classList.remove('poe-living'); heroEl.classList.remove('living-season-' + season); }
      if (heroEl.style) {
        heroEl.style.backgroundPosition = originalBg;
        if (heroEl.style.removeProperty) {
          heroEl.style.removeProperty('--px');
          heroEl.style.removeProperty('--py');
        }
      }
      motes = []; petals = []; sparks = []; crane = null;
    }

    return {
      destroy: destroy,
      burst: function (x, y) { resize(); burst(x, y, 26, false); }
    };
  }

  POE.Living = { mount: mount };

  if (typeof module !== 'undefined' && module.exports) module.exports = POE.Living;
})(typeof window !== 'undefined' ? window : globalThis);
