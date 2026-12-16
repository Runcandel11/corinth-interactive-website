/* JANGAN MENDAKI SETELAH SENJA — audio prosedural orisinal (WebAudio).
   Corinth Interactive. Tidak ada berkas suara eksternal: semua ambience dan
   SFX disintesis di sini dari noise terfilter + osilator, jadi game tetap
   ringan dan benar-benar offline. Audio baru dibuat sesudah interaksi
   pertama pemain (kebijakan autoplay browser), dan selalu bisa dibisukan.
   API: JMSS_AUDIO.unlock(), .ambience(nama), .sfx(nama,{pan,jarak}),
        .setVolume(0..1), .setMuted(bool), .stopAmbience(), .ready() */
(function () {
  'use strict';
  var ctx = null, master = null, ambGain = null, sfxGain = null;
  var volume = 0.8, muted = false;
  var current = null;          // {name, nodes:[], timers:[], gain}
  var noiseBuf = null;

  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try { ctx = new AC(); } catch (e) { return false; }
    master = ctx.createGain();
    master.gain.value = muted ? 0 : volume;
    // Kompresor lembut supaya petir/bisikan tidak melompat menyakiti telinga.
    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20; comp.ratio.value = 5; comp.attack.value = 0.01; comp.release.value = 0.3;
    master.connect(comp); comp.connect(ctx.destination);
    ambGain = ctx.createGain(); ambGain.gain.value = 0.9; ambGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.gain.value = 1; sfxGain.connect(master);
    var len = ctx.sampleRate * 3;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = noiseBuf.getChannelData(0), last = 0;
    for (var i = 0; i < len; i++) {           // pink-ish: lebih lembut dari white noise
      var w = Math.random() * 2 - 1;
      last = last * 0.72 + w * 0.28;
      d[i] = (last * 1.9 + w * 0.35) * 0.7;
    }
    return true;
  }
  function noiseSrc() {
    var s = ctx.createBufferSource();
    s.buffer = noiseBuf; s.loop = true;
    s.playbackRate.value = 0.85 + Math.random() * 0.3;
    return s;
  }
  function filt(type, freq, q) {
    var f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q || 0.7; return f;
  }
  function gain(v) { var g = ctx.createGain(); g.gain.value = v; return g; }
  function panner(pan) {
    if (ctx.createStereoPanner) { var p = ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan || 0)); return p; }
    return gain(1);
  }
  function lfo(rate, depth, target, base) {
    var o = ctx.createOscillator(), g = gain(depth);
    o.frequency.value = rate; o.connect(g); g.connect(target);
    if (base != null) target.value = base;
    o.start(); return o;
  }
  function env(g, t, peak, attack, decay) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  }

  /* ---------------- ambience ----------------
     Tiap resep mengembalikan {nodes, timers}; semua lewat satu gain supaya
     bisa di-crossfade saat scene berganti. */
  function bed(out, opts) {  // lapisan noise terfilter yang bernapas
    var s = noiseSrc(), f = filt(opts.type || 'lowpass', opts.freq, opts.q), g = gain(opts.vol);
    s.connect(f); f.connect(g); g.connect(out); s.start();
    var nodes = [s];
    if (opts.sway) nodes.push(lfo(opts.sway, opts.vol * 0.42, g.gain, opts.vol));
    if (opts.sweep) nodes.push(lfo(opts.sweep, opts.freq * 0.28, f.frequency, opts.freq));
    return nodes;
  }
  function drone(out, freq, vol, type) {
    var o = ctx.createOscillator(), g = gain(vol), f = filt('lowpass', freq * 4, 0.5);
    o.type = type || 'sine'; o.frequency.value = freq;
    o.connect(f); f.connect(g); g.connect(out); o.start();
    return [o, lfo(0.05 + Math.random() * 0.05, vol * 0.35, g.gain, vol)];
  }
  function occasionally(minMs, maxMs, fn, timers) {
    var alive = true;
    (function loop() {
      var id = setTimeout(function () { if (!alive) return; try { fn(); } catch (e) {} loop(); },
        minMs + Math.random() * (maxMs - minMs));
      timers.push({ id: id, kill: function () { alive = false; clearTimeout(id); } });
    })();
  }
  function chirp(out, base, vol, pan) {          // burung / serangga malam
    var t = ctx.currentTime, o = ctx.createOscillator(), g = gain(0), p = panner(pan);
    o.type = 'sine';
    var n = 2 + Math.floor(Math.random() * 3);
    for (var i = 0; i < n; i++) {
      var s = t + i * 0.16;
      o.frequency.setValueAtTime(base * (1 + Math.random() * 0.15), s);
      o.frequency.exponentialRampToValueAtTime(base * 1.35, s + 0.06);
      o.frequency.exponentialRampToValueAtTime(base * 0.95, s + 0.12);
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(vol, s + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.13);
    }
    o.connect(g); g.connect(p); p.connect(out); o.start(t); o.stop(t + n * 0.16 + 0.3);
  }
  function cricket(out, vol) {
    var t = ctx.currentTime, o = ctx.createOscillator(), g = gain(0), p = panner(Math.random() * 1.6 - 0.8);
    o.type = 'sine'; o.frequency.value = 4200 + Math.random() * 700;
    for (var i = 0; i < 7; i++) {
      var s = t + i * 0.07;
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(vol, s + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.05);
    }
    o.connect(g); g.connect(p); p.connect(out); o.start(t); o.stop(t + 0.8);
  }
  function drop(out, vol) {                       // tetes air dari daun / tenda
    var t = ctx.currentTime, o = ctx.createOscillator(), g = gain(0), p = panner(Math.random() * 1.7 - 0.85);
    o.type = 'sine';
    o.frequency.setValueAtTime(1500 + Math.random() * 900, t);
    o.frequency.exponentialRampToValueAtTime(520, t + 0.09);
    env(g, t, vol, 0.006, 0.16);
    o.connect(g); g.connect(p); p.connect(out); o.start(t); o.stop(t + 0.3);
  }

  var RECIPES = {
    kota: function (out, timers) {
      var n = bed(out, { freq: 320, vol: 0.16, sway: 0.07 })
        .concat(bed(out, { type: 'bandpass', freq: 900, q: 0.4, vol: 0.035, sway: 0.13 }))
        .concat(drone(out, 58, 0.028));
      occasionally(4000, 11000, function () {      // kendaraan lewat, doppler kasar
        var t = ctx.currentTime, s = noiseSrc(), f = filt('bandpass', 700, 0.8), g = gain(0);
        var p = panner(-0.8);
        if (p.pan) p.pan.linearRampToValueAtTime(0.8, t + 2.4);
        f.frequency.setValueAtTime(950, t); f.frequency.linearRampToValueAtTime(480, t + 2.4);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.10, t + 1.1);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 2.5);
        s.connect(f); f.connect(g); g.connect(p); p.connect(out); s.start(t); s.stop(t + 2.7);
      }, timers);
      return n;
    },
    hutan: function (out, timers) {
      var n = bed(out, { freq: 620, vol: 0.10, sway: 0.06, sweep: 0.045 })
        .concat(bed(out, { type: 'bandpass', freq: 2600, q: 0.35, vol: 0.022, sway: 0.09 }));
      occasionally(2500, 8000, function () { chirp(out, 2400 + Math.random() * 1400, 0.035, Math.random() * 1.7 - 0.85); }, timers);
      occasionally(7000, 18000, function () { sfxNow('ranting', { pan: Math.random() * 1.6 - 0.8, jarak: 0.75, out: out }); }, timers);
      return n;
    },
    sungai: function (out, timers) {
      var n = bed(out, { type: 'bandpass', freq: 780, q: 0.32, vol: 0.20, sway: 0.16, sweep: 0.11 })
        .concat(bed(out, { type: 'highpass', freq: 3400, vol: 0.045, sway: 0.23 }))
        .concat(bed(out, { freq: 240, vol: 0.07 }));
      occasionally(900, 3200, function () { drop(out, 0.05); }, timers);
      return n;
    },
    hujan: function (out, timers) {
      var n = bed(out, { type: 'highpass', freq: 1100, vol: 0.13, sway: 0.08 })
        .concat(bed(out, { type: 'bandpass', freq: 2400, q: 0.3, vol: 0.10, sway: 0.13 }))
        .concat(bed(out, { freq: 380, vol: 0.08, sway: 0.05 }));
      occasionally(250, 1100, function () { drop(out, 0.075); }, timers);
      occasionally(16000, 42000, function () { sfxNow('petir', { jarak: 0.8, out: out }); }, timers);
      return n;
    },
    malam: function (out, timers) {
      var n = bed(out, { freq: 420, vol: 0.055, sway: 0.04, sweep: 0.03 })
        .concat(drone(out, 46, 0.035)).concat(drone(out, 69.3, 0.014, 'triangle'));
      occasionally(1400, 4200, function () { cricket(out, 0.020); }, timers);
      occasionally(9000, 24000, function () { sfxNow('ranting', { pan: Math.random() * 1.8 - 0.9, jarak: 0.65, out: out }); }, timers);
      occasionally(20000, 50000, function () { chirp(out, 620, 0.028, Math.random() * 1.4 - 0.7); }, timers); // burung malam
      return n;
    },
    kabut: function (out, timers) {
      // Kabut menelan suara: hampir sunyi, dengung rendah, tetes sesekali.
      var n = bed(out, { freq: 260, vol: 0.045, sway: 0.03 })
        .concat(drone(out, 41, 0.042)).concat(drone(out, 61.7, 0.016, 'triangle'));
      occasionally(3000, 9000, function () { drop(out, 0.055); }, timers);
      occasionally(15000, 36000, function () { sfxNow('napas', { jarak: 0.85, out: out }); }, timers);
      return n;
    },
    tenda: function (out, timers) {
      var n = bed(out, { freq: 340, vol: 0.05, sway: 0.05 })
        .concat(bed(out, { type: 'bandpass', freq: 1800, q: 0.4, vol: 0.014, sway: 0.19 }));
      occasionally(1200, 3600, function () { cricket(out, 0.013); }, timers);
      occasionally(5000, 13000, function () {          // kain tenda berkibar
        var t = ctx.currentTime, s = noiseSrc(), f = filt('bandpass', 620, 0.6), g = gain(0);
        env(g, t, 0.07, 0.18, 0.55);
        s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + 1);
      }, timers);
      return n;
    },
    api: function (out, timers) {
      var n = bed(out, { freq: 500, vol: 0.07, sway: 0.2 });
      occasionally(90, 420, function () {              // percikan bara
        var t = ctx.currentTime, s = noiseSrc(), f = filt('highpass', 2600, 0.7), g = gain(0);
        env(g, t, 0.05 + Math.random() * 0.09, 0.004, 0.05 + Math.random() * 0.08);
        var pp = panner(Math.random() - 0.5); s.connect(f); f.connect(g); g.connect(pp); pp.connect(out); s.start(t); s.stop(t + 0.3);
      }, timers);
      occasionally(1600, 5000, function () { cricket(out, 0.014); }, timers);
      return n;
    },
    radio: function (out, timers) {
      var n = bed(out, { type: 'bandpass', freq: 1700, q: 0.45, vol: 0.055, sway: 0.5 })
        .concat(bed(out, { freq: 400, vol: 0.04 }));
      occasionally(3500, 10000, function () { sfxNow('radio', { out: out }); }, timers);
      return n;
    },
    sunyi: function (out) { return bed(out, { freq: 200, vol: 0.018 }).concat(drone(out, 38, 0.02)); }
  };
  var AMBIENCE_ALIAS = {
    cerah: 'hutan', siang: 'hutan', pagi: 'hutan', sore: 'hutan', senja: 'hutan', desa: 'hutan',
    basecamp: 'hutan', jalan: 'kota', kafe: 'kota', toko: 'kota', kos: 'kota', dalam: 'tenda',
    badai: 'hujan', gerimis: 'hujan', angin: 'kabut', goa: 'kabut', tebing: 'kabut',
    camp: 'api', unggun: 'api', fajar: 'hutan', bintang: 'malam', statik: 'radio', static: 'radio',
    hening: 'sunyi', diam: 'sunyi', 'hutan-malam': 'malam', 'hutan-senja': 'hutan',
    'hutan-pagi': 'hutan', pos: 'kabut', 'radio-desis': 'radio', '': 'sunyi'
  };

  function stopAmbience(fade) {
    if (!current || !ctx) { current = null; return; }
    var c = current; current = null;
    c.timers.forEach(function (t) { t.kill(); });
    var t = ctx.currentTime, f = fade == null ? 1.1 : fade;
    c.gain.gain.cancelScheduledValues(t);
    c.gain.gain.setValueAtTime(c.gain.gain.value, t);
    c.gain.gain.linearRampToValueAtTime(0.0001, t + f);
    setTimeout(function () {
      c.nodes.forEach(function (n) { try { n.stop(); } catch (e) {} try { n.disconnect(); } catch (e) {} });
      try { c.gain.disconnect(); } catch (e) {}
    }, f * 1000 + 120);
  }
  function ambience(name) {
    if (!ctx) return;                                  // belum ada interaksi: jangan paksa
    var key = String(name == null ? '' : name).toLowerCase().trim();
    if (!RECIPES[key]) key = AMBIENCE_ALIAS[key] || (key.indexOf('hujan') >= 0 ? 'hujan'
      : key.indexOf('kabut') >= 0 ? 'kabut' : key.indexOf('malam') >= 0 ? 'malam'
      : key.indexOf('sungai') >= 0 || key.indexOf('air') >= 0 ? 'sungai'
      : key.indexOf('kota') >= 0 ? 'kota' : key.indexOf('radio') >= 0 ? 'radio'
      : key.indexOf('tenda') >= 0 ? 'tenda' : 'hutan');
    if (current && current.name === key) return;
    stopAmbience(1.2);
    var g = gain(0.0001); g.connect(ambGain);
    var timers = [];
    var nodes = RECIPES[key](g, timers) || [];
    g.gain.exponentialRampToValueAtTime(1, ctx.currentTime + 1.4);
    current = { name: key, nodes: nodes, timers: timers, gain: g };
  }

  /* ---------------- SFX ----------------
     jarak 0 = di telinga, 1 = jauh (lebih pelan + lebih tumpul). */
  function bus(opts) {
    var jarak = Math.max(0, Math.min(1, opts.jarak || 0));
    var g = gain(Math.pow(1 - jarak * 0.82, 1.4));
    var f = filt('lowpass', 16000 - jarak * 12500, 0.5);
    var p = panner(opts.pan);
    g.connect(f); f.connect(p);   // gain -> lowpass (jarak) -> stereo pan -> tujuan
    return { input: g, tail: p, jarak: jarak };
  }
  function sfxNow(name, opts) {
    opts = opts || {};
    if (!ctx) return;
    var key = String(name || '').toLowerCase().trim();
    var alias = { langkah_kaki: 'langkah', jejak: 'langkah', zipper: 'ritsleting', resleting: 'ritsleting',
      nafas: 'napas', bisik: 'bisikan', suara: 'bisikan', panggilan: 'bisikan', whistle: 'peluit',
      shutter: 'kamera', foto: 'kamera', guntur: 'petir', geledek: 'petir', patah: 'ranting',
      kayu: 'ranting', statik: 'radio', static: 'radio', klik: 'klik', tombol: 'klik',
      jantung: 'jantung', detak: 'jantung', pintu: 'ranting', burung: 'burung', air: 'tetes',
      tetesan: 'tetes', korek: 'korek', api: 'korek', kertas: 'kertas', halaman: 'kertas' };
    key = alias[key] || key;
    var b = bus(opts);
    b.tail.connect(opts.out || sfxGain);
    var out = b.input, t = ctx.currentTime + (opts.delay || 0);
    function burst(at, type, freq, q, peak, attack, decay) {
      var s = noiseSrc(), f = filt(type, freq, q), g = gain(0);
      env(g, at, peak, attack, decay);
      s.connect(f); f.connect(g); g.connect(out); s.start(at); s.stop(at + attack + decay + 0.25);
      return f;
    }
    function tone(at, type, f0, f1, peak, attack, decay) {
      var o = ctx.createOscillator(), g = gain(0);
      o.type = type; o.frequency.setValueAtTime(f0, at);
      if (f1) o.frequency.exponentialRampToValueAtTime(f1, at + attack + decay * 0.7);
      env(g, at, peak, attack, decay);
      o.connect(g); g.connect(out); o.start(at); o.stop(at + attack + decay + 0.3);
      return o;
    }
    switch (key) {
      case 'ranting':                                  // patahan kering, dua retak
        burst(t, 'highpass', 1900, 0.8, 0.55, 0.003, 0.07);
        burst(t + 0.045, 'bandpass', 950, 1.4, 0.34, 0.003, 0.11);
        burst(t + 0.13, 'lowpass', 700, 0.7, 0.10, 0.01, 0.22);
        break;
      case 'langkah': {                                // empat langkah di serasah
        var n = opts.jumlah || 4;
        for (var i = 0; i < n; i++) {
          var at = t + i * (0.52 + Math.random() * 0.07);
          burst(at, 'lowpass', 520, 0.6, 0.30, 0.012, 0.13);
          burst(at + 0.02, 'bandpass', 2100, 0.5, 0.11, 0.008, 0.16);
        }
        break;
      }
      case 'ritsleting': {
        var s = noiseSrc(), f = filt('bandpass', 3400, 2.2), g = gain(0);
        f.frequency.setValueAtTime(2600, t);
        f.frequency.linearRampToValueAtTime(4600, t + 0.55);
        g.gain.setValueAtTime(0.0001, t);
        for (var j = 0; j < 26; j++) {                 // gigi ritsleting
          var a = t + j * 0.022;
          g.gain.linearRampToValueAtTime(0.16, a + 0.006);
          g.gain.linearRampToValueAtTime(0.045, a + 0.02);
        }
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.72);
        s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + 0.9);
        break;
      }
      case 'napas': {
        var f2 = burst(t, 'bandpass', 640, 0.55, 0.20, 0.42, 0.5);
        f2.frequency.linearRampToValueAtTime(880, t + 0.45);
        burst(t + 1.05, 'bandpass', 520, 0.55, 0.15, 0.3, 0.65);
        break;
      }
      case 'bisikan': {                                // formant bergeser, tanpa kata yang jelas
        var s3 = noiseSrc(), g3 = gain(0);
        var fA = filt('bandpass', 720, 5), fB = filt('bandpass', 1850, 6);
        s3.connect(fA); s3.connect(fB); fA.connect(g3); fB.connect(g3); g3.connect(out);
        g3.gain.setValueAtTime(0.0001, t);
        var syl = [0, 0.24, 0.42, 0.78, 1.02, 1.34];
        syl.forEach(function (off, i) {
          var a = t + off;
          fA.frequency.setValueAtTime(560 + Math.random() * 420, a);
          fB.frequency.setValueAtTime(1400 + Math.random() * 1100, a);
          g3.gain.linearRampToValueAtTime(0.13 + (i % 2) * 0.07, a + 0.07);
          g3.gain.linearRampToValueAtTime(0.012, a + 0.20);
        });
        g3.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
        s3.start(t); s3.stop(t + 2);
        tone(t, 'sine', 96, 84, 0.05, 0.4, 1.3);      // dengung di bawahnya
        break;
      }
      case 'peluit': {
        var o = ctx.createOscillator(), g4 = gain(0), vib = ctx.createOscillator(), vg = gain(46);
        o.type = 'sine'; o.frequency.value = 2680;
        vib.frequency.value = 31; vib.connect(vg); vg.connect(o.frequency);
        g4.gain.setValueAtTime(0.0001, t);
        g4.gain.exponentialRampToValueAtTime(0.20, t + 0.04);
        g4.gain.setValueAtTime(0.20, t + 0.62);
        g4.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
        o.connect(g4); g4.connect(out); o.start(t); vib.start(t); o.stop(t + 1.1); vib.stop(t + 1.1);
        tone(t, 'sine', 5360, 5360, 0.035, 0.04, 0.7);
        burst(t, 'highpass', 4000, 0.7, 0.05, 0.05, 0.6);
        break;
      }
      case 'kamera':
        burst(t, 'highpass', 2400, 0.9, 0.34, 0.002, 0.035);
        burst(t + 0.09, 'bandpass', 1300, 1.6, 0.26, 0.002, 0.05);
        tone(t + 0.16, 'square', 190, 150, 0.035, 0.01, 0.12);   // motor fokus
        break;
      case 'petir': {
        burst(t, 'highpass', 1600, 0.5, 0.22, 0.006, 0.28);
        var f5 = burst(t + 0.05, 'lowpass', 190, 0.6, 0.85, 0.05, 2.6);
        f5.frequency.linearRampToValueAtTime(80, t + 2.2);
        burst(t + 0.5, 'lowpass', 320, 0.6, 0.30, 0.25, 1.8);
        tone(t + 0.05, 'sine', 48, 34, 0.30, 0.06, 2.2);
        break;
      }
      case 'radio': {
        burst(t, 'bandpass', 1750, 0.5, 0.16, 0.02, 0.5);
        tone(t + 0.03, 'square', 1180, 1180, 0.030, 0.008, 0.09);  // bip PTT
        burst(t + 0.62, 'bandpass', 1500, 0.5, 0.10, 0.02, 0.22);
        break;
      }
      case 'jantung':
        for (var k = 0; k < 4; k++) {
          tone(t + k * 0.78, 'sine', 62, 44, 0.42, 0.012, 0.16);
          tone(t + k * 0.78 + 0.19, 'sine', 56, 42, 0.28, 0.012, 0.14);
        }
        break;
      case 'korek':
        burst(t, 'highpass', 3000, 0.7, 0.20, 0.01, 0.10);
        burst(t + 0.08, 'bandpass', 900, 0.4, 0.14, 0.06, 0.7);
        break;
      case 'kertas':
        burst(t, 'bandpass', 2800, 0.45, 0.13, 0.05, 0.28);
        burst(t + 0.22, 'bandpass', 2100, 0.45, 0.09, 0.04, 0.22);
        break;
      case 'kompor':
        burst(t, 'bandpass', 2600, 0.4, 0.12, 0.08, 1.1);
        burst(t + 0.1, 'highpass', 4200, 0.5, 0.05, 0.1, 0.9);
        break;
      case 'longsor': {
        var f6 = burst(t, 'lowpass', 420, 0.6, 0.55, 0.25, 2.2);
        f6.frequency.linearRampToValueAtTime(120, t + 2.0);
        for (var m = 0; m < 9; m++) burst(t + 0.15 + m * 0.19, 'bandpass', 700 + Math.random() * 700, 1.2, 0.12, 0.01, 0.14);
        tone(t, 'sine', 52, 36, 0.20, 0.2, 1.9);
        break;
      }
      case 'ketukan':
        for (var q = 0; q < 3; q++) {
          burst(t + q * 0.62, 'bandpass', 340, 2.4, 0.42, 0.004, 0.12);
          tone(t + q * 0.62, 'sine', 118, 84, 0.22, 0.005, 0.16);
        }
        break;
      case 'hening': tone(t, 'sine', 40, 38, 0.05, 0.6, 1.6); break;  // hampir diam, bukan bunyi
      case 'tetes': drop(out, 0.14); break;
      case 'burung': chirp(out, 2600 + Math.random() * 900, 0.07, 0); break;
      case 'klik': burst(t, 'bandpass', 1900, 2, 0.10, 0.002, 0.04); break;
      case 'sukses': tone(t, 'sine', 523.25, 523.25, 0.09, 0.01, 0.5); tone(t + 0.13, 'sine', 783.99, 783.99, 0.08, 0.01, 0.8); break;
      case 'gagal': tone(t, 'triangle', 196, 174, 0.12, 0.01, 0.7); break;
      case 'dengung': tone(t, 'sine', 44, 41, 0.22, 0.5, 2.4); tone(t, 'triangle', 66, 62, 0.06, 0.5, 2.4); break;
      default: burst(t, 'bandpass', 900, 0.6, 0.10, 0.01, 0.25);
    }
  }
  window.JMSS_AUDIO = {
    unlock: function () { return ensure(); },
    ready: function () { return !!ctx; },
    ambience: ambience,
    stopAmbience: stopAmbience,
    sfx: function (name, opts) { if (ctx && name) { try { sfxNow(name, opts || {}); } catch (e) {} } },
    setVolume: function (v) {
      volume = Math.max(0, Math.min(1, Number(v) || 0));
      if (master && !muted) master.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.15);
    },
    setMuted: function (m) {
      muted = !!m;
      if (master) master.gain.linearRampToValueAtTime(muted ? 0.0001 : volume, ctx.currentTime + 0.15);
    },
    isMuted: function () { return muted; },
    ambiences: Object.keys(RECIPES),
    sfxNames: ['ranting', 'langkah', 'ritsleting', 'napas', 'bisikan', 'peluit', 'kamera', 'petir',
      'radio', 'jantung', 'korek', 'kertas', 'tetes', 'burung', 'klik', 'sukses', 'gagal', 'dengung',
      'kompor', 'longsor', 'ketukan', 'hening', 'pintu', 'panggilan', 'bisik']
  };
})();
