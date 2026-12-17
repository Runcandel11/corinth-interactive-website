'use strict';
/* PATH OF ETERNITY — Audio prosedural orisinal (Corinth Interactive)
   Seluruh suara dibangkitkan WebAudio: petikan guqin, lonceng, angin, air,
   petir, tempa, dan efek antarmuka. Tanpa berkas audio eksternal.
   AudioContext hanya dibuat/dijalankan sesudah gestur pemain (init/play). */
(function () {
  var POE = (typeof window !== 'undefined'
    ? (window.POE = window.POE || {})
    : (globalThis.POE = globalThis.POE || {}));

  var ctx = null;
  var master = null;
  var sfxBus = null;
  var ambientBus = null;
  var echoSend = null;
  var noiseBuffer = null;
  var enabled = true;
  var ambientScene = null;
  var ambientNodes = null;   // {gain, sources:[], timer}
  var lastPlayAt = {};       // anti-spam per nama suara

  var MASTER_LEVEL = 0.5;    // volume aman, jauh di bawah clipping

  function now() { return ctx ? ctx.currentTime : 0; }

  function makeNoiseBuffer() {
    var len = ctx.sampleRate * 2;
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buf.getChannelData(0);
    var last = 0;
    for (var i = 0; i < len; i++) {
      var white = Math.random() * 2 - 1;
      // Sedikit pink-ish supaya angin/air tidak kasar di telinga.
      last = (last + 0.02 * white) / 1.02;
      data[i] = (last * 3.2 + white * 0.25) * 0.7;
    }
    return buf;
  }

  function ensureContext() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume();
      return true;
    }
    var AC = (typeof window !== 'undefined')
      ? (window.AudioContext || window.webkitAudioContext) : null;
    if (!AC) return false;
    try {
      ctx = new AC();
    } catch (e) {
      ctx = null;
      return false;
    }

    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.knee.value = 24;
    comp.ratio.value = 8;
    comp.attack.value = 0.004;
    comp.release.value = 0.24;
    comp.connect(ctx.destination);

    master = ctx.createGain();
    master.gain.value = enabled ? MASTER_LEVEL : 0;
    master.connect(comp);

    sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.9;
    sfxBus.connect(master);

    ambientBus = ctx.createGain();
    ambientBus.gain.value = 0.55;
    ambientBus.connect(master);

    // Gema ruang batu giok: delay pendek + umpan balik lembut.
    echoSend = ctx.createGain();
    echoSend.gain.value = 1;
    var delay = ctx.createDelay(1);
    delay.delayTime.value = 0.27;
    var feedback = ctx.createGain();
    feedback.gain.value = 0.32;
    var echoFilter = ctx.createBiquadFilter();
    echoFilter.type = 'lowpass';
    echoFilter.frequency.value = 2400;
    var echoOut = ctx.createGain();
    echoOut.gain.value = 0.35;
    echoSend.connect(delay);
    delay.connect(echoFilter);
    echoFilter.connect(feedback);
    feedback.connect(delay);
    echoFilter.connect(echoOut);
    echoOut.connect(master);

    noiseBuffer = makeNoiseBuffer();

    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('visibilitychange', function () {
        if (!ctx) return;
        if (document.hidden) ctx.suspend();
        else if (enabled) ctx.resume();
      });
    }
    return true;
  }

  /* ---------- Primitif suara ---------- */

  function adsrGain(t, peak, attack, decay) {
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    return g;
  }

  function tone(freq, opts) {
    opts = opts || {};
    var t = opts.at != null ? opts.at : now();
    var dur = opts.dur || 0.4;
    var osc = ctx.createOscillator();
    osc.type = opts.type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (opts.glideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(opts.glideTo, 1), t + dur);
    }
    var g = adsrGain(t, opts.vol || 0.15, opts.attack || 0.008, dur);
    osc.connect(g);
    g.connect(opts.bus || sfxBus);
    if (opts.echo) g.connect(echoSend);
    osc.start(t);
    osc.stop(t + dur + 0.1);
    return osc;
  }

  /* Petikan senar ala guqin: fundamental + harmonik yang cepat padam,
     plus sentuhan gesekan jari di awal. */
  function pluck(freq, opts) {
    opts = opts || {};
    var t = opts.at != null ? opts.at : now();
    var vol = opts.vol || 0.16;
    var dur = opts.dur || 1.6;
    var bus = opts.bus || sfxBus;
    var partials = [
      { mult: 1, amp: 1, decay: dur },
      { mult: 2, amp: 0.45, decay: dur * 0.55 },
      { mult: 3, amp: 0.2, decay: dur * 0.32 },
      { mult: 4.02, amp: 0.08, decay: dur * 0.18 }
    ];
    for (var i = 0; i < partials.length; i++) {
      var p = partials[i];
      var osc = ctx.createOscillator();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.value = freq * p.mult;
      var g = adsrGain(t, vol * p.amp, 0.004, p.decay);
      osc.connect(g);
      g.connect(bus);
      if (opts.echo !== false) {
        var send = ctx.createGain();
        send.gain.value = 0.5;
        g.connect(send);
        send.connect(echoSend);
      }
      osc.start(t);
      osc.stop(t + p.decay + 0.1);
    }
    // Gesekan jari: desis sangat pendek berfilter tinggi.
    noiseBurst({ at: t, dur: 0.05, vol: vol * 0.25, type: 'highpass', freq: 3200, bus: bus });
  }

  function bell(freq, opts) {
    opts = opts || {};
    var t = opts.at != null ? opts.at : now();
    var vol = opts.vol || 0.12;
    var ratios = [1, 2.02, 2.74, 3.76, 5.4];
    var amps = [1, 0.55, 0.32, 0.18, 0.07];
    for (var i = 0; i < ratios.length; i++) {
      tone(freq * ratios[i], {
        at: t, vol: vol * amps[i], dur: (opts.dur || 2.2) * (1 - i * 0.13),
        attack: 0.003, bus: opts.bus, echo: true
      });
    }
  }

  function noiseBurst(opts) {
    opts = opts || {};
    var t = opts.at != null ? opts.at : now();
    var dur = opts.dur || 0.3;
    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;
    src.playbackRate.value = opts.rate || 1;
    var filter = ctx.createBiquadFilter();
    filter.type = opts.type || 'lowpass';
    filter.frequency.setValueAtTime(opts.freq || 1200, t);
    if (opts.freqTo) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(opts.freqTo, 20), t + dur);
    }
    filter.Q.value = opts.q || 0.7;
    var g = adsrGain(t, opts.vol || 0.15, opts.attack || 0.01, dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(opts.bus || sfxBus);
    if (opts.echo) g.connect(echoSend);
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur + 0.1);
    return src;
  }

  function thump(opts) {
    opts = opts || {};
    tone(opts.from || 120, {
      at: opts.at, glideTo: opts.to || 45, dur: opts.dur || 0.35,
      vol: opts.vol || 0.3, type: 'sine', attack: 0.005, bus: opts.bus
    });
  }

  /* Tangga nada pentatonik Gong (C D E G A) untuk petikan ambient. */
  var SCALE = [130.81, 146.83, 164.81, 196.0, 220.0, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

  /* ---------- Efek suara bernama ---------- */

  var SOUNDS = {
    click: function () {
      pluck(659.25, { vol: 0.07, dur: 0.5, echo: false });
      tone(1318.5, { vol: 0.03, dur: 0.12, echo: false });
    },

    breakthrough: function () {
      var t = now();
      // Qi berkumpul naik, lalu meledak lembut + lonceng besar + arpeggio.
      noiseBurst({ at: t, dur: 0.9, vol: 0.1, type: 'bandpass', freq: 300, freqTo: 2600, q: 2.2, attack: 0.55 });
      tone(196, { at: t, glideTo: 784, dur: 0.9, vol: 0.06, type: 'triangle' });
      thump({ at: t + 0.88, from: 150, to: 50, dur: 0.7, vol: 0.32 });
      noiseBurst({ at: t + 0.88, dur: 0.8, vol: 0.14, type: 'lowpass', freq: 3200, freqTo: 300, echo: true });
      bell(523.25, { at: t + 0.9, vol: 0.14, dur: 3 });
      var notes = [261.63, 329.63, 392.0, 523.25, 659.25, 784.0];
      for (var i = 0; i < notes.length; i++) {
        pluck(notes[i], { at: t + 0.92 + i * 0.13, vol: 0.13, dur: 1.8 });
      }
    },

    tribulation: function () {
      var t = now();
      // Retakan petir tajam, lalu gemuruh panjang bergulung.
      noiseBurst({ at: t, dur: 0.18, vol: 0.34, type: 'highpass', freq: 1800, attack: 0.002 });
      noiseBurst({ at: t + 0.03, dur: 0.5, vol: 0.26, type: 'bandpass', freq: 900, freqTo: 220, q: 1.1, attack: 0.005 });
      thump({ at: t + 0.02, from: 110, to: 36, dur: 0.9, vol: 0.36 });
      noiseBurst({ at: t + 0.35, dur: 2.2, vol: 0.16, type: 'lowpass', freq: 420, freqTo: 90, attack: 0.3, rate: 0.6, echo: true });
      noiseBurst({ at: t + 1.1, dur: 1.6, vol: 0.08, type: 'lowpass', freq: 260, freqTo: 70, attack: 0.5, rate: 0.5, echo: true });
    },

    combatHit: function () {
      var t = now();
      // Ayunan pedang + benturan.
      noiseBurst({ at: t, dur: 0.16, vol: 0.1, type: 'bandpass', freq: 2600, freqTo: 700, q: 3, attack: 0.03 });
      thump({ at: t + 0.1, from: 170, to: 60, dur: 0.22, vol: 0.26 });
      noiseBurst({ at: t + 0.1, dur: 0.14, vol: 0.16, type: 'lowpass', freq: 1800, freqTo: 300 });
      tone(880 + Math.random() * 220, { at: t + 0.1, dur: 0.18, vol: 0.045, type: 'square' });
    },

    combatWin: function () {
      var t = now();
      var notes = [392.0, 523.25, 659.25, 784.0];
      for (var i = 0; i < notes.length; i++) {
        pluck(notes[i], { at: t + i * 0.14, vol: 0.14, dur: 1.6 });
      }
      bell(1046.5, { at: t + 0.5, vol: 0.09, dur: 2.4 });
      noiseBurst({ at: t, dur: 0.7, vol: 0.05, type: 'highpass', freq: 5000, attack: 0.2 });
    },

    pill: function () {
      var t = now();
      // Gelembung tungku, lalu pil jadi: denting giok jernih.
      for (var i = 0; i < 5; i++) {
        tone(300 + Math.random() * 500, {
          at: t + i * 0.09, glideTo: 700 + Math.random() * 600,
          dur: 0.12, vol: 0.045, type: 'sine'
        });
      }
      bell(1318.5, { at: t + 0.5, vol: 0.1, dur: 1.8 });
      pluck(880, { at: t + 0.5, vol: 0.1, dur: 1.4 });
      pluck(1174.66, { at: t + 0.66, vol: 0.09, dur: 1.4 });
    },

    forge: function () {
      var t = now();
      for (var i = 0; i < 3; i++) {
        var at = t + i * 0.32;
        // Dentang palu pada baja: parsial inharmonik + desis bara.
        var base = 1240 + i * 90;
        [1, 2.76, 5.4, 8.9].forEach(function (r, j) {
          tone(base * r, { at: at, vol: 0.09 / (j + 1), dur: 0.5 - j * 0.09, attack: 0.002, echo: true });
        });
        noiseBurst({ at: at, dur: 0.2, vol: 0.1, type: 'highpass', freq: 4000 });
        thump({ at: at, from: 200, to: 80, dur: 0.15, vol: 0.14 });
      }
      noiseBurst({ at: t + 0.95, dur: 0.7, vol: 0.08, type: 'bandpass', freq: 3000, freqTo: 900, q: 1.4, attack: 0.08 });
    },

    coin: function () {
      var t = now();
      for (var i = 0; i < 4; i++) {
        var at = t + i * 0.07 + Math.random() * 0.02;
        var f = 2093 + Math.random() * 700;
        tone(f, { at: at, vol: 0.06, dur: 0.35, attack: 0.002, echo: true });
        tone(f * 1.5, { at: at, vol: 0.025, dur: 0.22, attack: 0.002 });
      }
    },

    quest: function () {
      var t = now();
      pluck(523.25, { at: t, vol: 0.12, dur: 1.2 });
      pluck(659.25, { at: t + 0.16, vol: 0.12, dur: 1.2 });
      pluck(784.0, { at: t + 0.32, vol: 0.13, dur: 1.8 });
      bell(1567.98, { at: t + 0.32, vol: 0.05, dur: 1.6 });
    },

    levelup: function () {
      var t = now();
      var notes = [261.63, 392.0, 523.25, 784.0, 1046.5];
      for (var i = 0; i < notes.length; i++) {
        pluck(notes[i], { at: t + i * 0.11, vol: 0.13, dur: 1.7 });
      }
      bell(784.0, { at: t + 0.45, vol: 0.1, dur: 2.6 });
      noiseBurst({ at: t, dur: 0.9, vol: 0.06, type: 'bandpass', freq: 500, freqTo: 3000, q: 2, attack: 0.4 });
    },

    beast: function () {
      var t = now();
      // Geraman lembut + dengus: nada rendah bergetar (tremolo via LFO).
      var osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(98, t);
      osc.frequency.linearRampToValueAtTime(82, t + 0.7);
      var filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      var g = adsrGain(t, 0.12, 0.12, 0.75);
      var lfo = ctx.createOscillator();
      lfo.frequency.value = 23;
      var lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.05;
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      osc.connect(filter);
      filter.connect(g);
      g.connect(sfxBus);
      osc.start(t); osc.stop(t + 1);
      lfo.start(t); lfo.stop(t + 1);
      noiseBurst({ at: t + 0.55, dur: 0.4, vol: 0.07, type: 'bandpass', freq: 700, freqTo: 350, q: 1.2, attack: 0.1 });
      pluck(392.0, { at: t + 0.8, vol: 0.07, dur: 1 });
    },

    explore: function () {
      var t = now();
      // Langkah angin + petikan jauh + kicau burung roh.
      noiseBurst({ at: t, dur: 1.1, vol: 0.09, type: 'bandpass', freq: 400, freqTo: 1100, q: 1.6, attack: 0.35 });
      pluck(329.63, { at: t + 0.15, vol: 0.1, dur: 1.8 });
      pluck(440.0, { at: t + 0.55, vol: 0.09, dur: 1.8 });
      for (var i = 0; i < 3; i++) {
        tone(2400 + Math.random() * 600, {
          at: t + 0.7 + i * 0.16, glideTo: 3100 + Math.random() * 500,
          dur: 0.09, vol: 0.03, type: 'sine', echo: true
        });
      }
    },

    journey: function () {
      var t = now();
      // Langkah kaki di jalan tanah + angin perjalanan + petikan penanda arah.
      for (var i = 0; i < 4; i++) {
        var at = t + i * 0.34;
        thump({ at: at, from: 95, to: 48, dur: 0.16, vol: i % 2 ? 0.1 : 0.13 });
        noiseBurst({ at: at, dur: 0.12, vol: 0.045, type: 'lowpass', freq: 700, freqTo: 250 });
      }
      noiseBurst({ at: t, dur: 1.7, vol: 0.075, type: 'bandpass', freq: 380, freqTo: 1250, q: 1.5, attack: 0.45, echo: true });
      pluck(293.66, { at: t + 0.25, vol: 0.09, dur: 1.9 });
      pluck(440.0, { at: t + 0.85, vol: 0.085, dur: 2.0 });
      pluck(587.33, { at: t + 1.35, vol: 0.07, dur: 1.8 });
    },

    converse: function () {
      var t = now();
      // Nada bicara lembut: dua petikan tanya-jawab, sangat pelan.
      pluck(440.0, { at: t, vol: 0.07, dur: 1.1 });
      pluck(523.25, { at: t + 0.28, vol: 0.065, dur: 1.1 });
      tone(660, { at: t + 0.28, glideTo: 590, dur: 0.35, vol: 0.025, type: 'sine', echo: true });
      pluck(392.0, { at: t + 0.62, vol: 0.06, dur: 1.3 });
    },

    'event-good': function () {
      var t = now();
      // Lonceng naik: tiga dentang makin tinggi + kilau qi.
      bell(659.25, { at: t, vol: 0.09, dur: 1.8 });
      bell(880.0, { at: t + 0.18, vol: 0.1, dur: 2.0 });
      bell(1318.5, { at: t + 0.38, vol: 0.11, dur: 2.4 });
      pluck(1046.5, { at: t + 0.38, vol: 0.09, dur: 1.6 });
      noiseBurst({ at: t + 0.3, dur: 0.7, vol: 0.04, type: 'highpass', freq: 5500, attack: 0.15 });
    },

    'event-bad': function () {
      var t = now();
      // Dengung rendah tidak enak: dua nada berdekatan berdenyut + thump pelan.
      tone(110, { at: t, glideTo: 98, dur: 1.1, vol: 0.13, type: 'triangle', attack: 0.08, echo: true });
      tone(116.54, { at: t, glideTo: 103.83, dur: 1.1, vol: 0.1, type: 'triangle', attack: 0.08 });
      thump({ at: t + 0.05, from: 85, to: 42, dur: 0.6, vol: 0.18 });
      noiseBurst({ at: t, dur: 1.0, vol: 0.05, type: 'lowpass', freq: 320, freqTo: 120, attack: 0.25 });
    },

    marry: function () {
      var t = now();
      // Genta pernikahan: lonceng besar berurutan + arpeggio gembira + taburan koin giok.
      bell(523.25, { at: t, vol: 0.13, dur: 3.0 });
      bell(659.25, { at: t + 0.35, vol: 0.12, dur: 3.0 });
      bell(784.0, { at: t + 0.7, vol: 0.13, dur: 3.4 });
      bell(1046.5, { at: t + 1.05, vol: 0.11, dur: 3.2 });
      var notes = [523.25, 659.25, 784.0, 1046.5, 1318.5];
      for (var i = 0; i < notes.length; i++) {
        pluck(notes[i], { at: t + 0.15 + i * 0.16, vol: 0.11, dur: 2.0 });
      }
      for (var j = 0; j < 5; j++) {
        tone(2200 + Math.random() * 700, { at: t + 0.9 + j * 0.09, vol: 0.035, dur: 0.4, attack: 0.002, echo: true });
      }
    },

    birth: function () {
      var t = now();
      // Lonceng bayi lembut: denting kecil tinggi + nada hangat menyambut.
      bell(1567.98, { at: t, vol: 0.07, dur: 1.6 });
      bell(2093.0, { at: t + 0.22, vol: 0.06, dur: 1.8 });
      pluck(659.25, { at: t + 0.1, vol: 0.09, dur: 1.8 });
      pluck(880.0, { at: t + 0.45, vol: 0.085, dur: 2.0 });
      tone(523.25, { at: t + 0.45, glideTo: 659.25, dur: 0.7, vol: 0.04, type: 'sine', echo: true });
    },

    death: function () {
      var t = now();
      // Gong pelan berkabung: satu dentang besar rendah, padam perlahan.
      bell(196.0, { at: t, vol: 0.16, dur: 4.5 });
      tone(98, { at: t, dur: 3.2, vol: 0.12, type: 'sine', attack: 0.01, echo: true });
      thump({ at: t, from: 75, to: 38, dur: 1.0, vol: 0.2 });
      noiseBurst({ at: t + 0.1, dur: 2.4, vol: 0.045, type: 'lowpass', freq: 500, freqTo: 110, attack: 0.4, echo: true });
      pluck(220.0, { at: t + 1.1, vol: 0.06, dur: 2.4 });
    },

    ascend: function () {
      var t = now();
      // Paduan naik surgawi: pad akor naik perlahan + lonceng langit + angin tinggi.
      var chord = [261.63, 329.63, 392.0, 523.25];
      for (var i = 0; i < chord.length; i++) {
        tone(chord[i], { at: t + i * 0.22, glideTo: chord[i] * 2, dur: 2.4, vol: 0.055, type: 'triangle', attack: 0.5, echo: true });
        tone(chord[i] * 2, { at: t + i * 0.22 + 0.4, dur: 1.8, vol: 0.025, type: 'sine', attack: 0.4, echo: true });
      }
      noiseBurst({ at: t, dur: 2.6, vol: 0.07, type: 'bandpass', freq: 500, freqTo: 3200, q: 1.8, attack: 0.9, echo: true });
      bell(1046.5, { at: t + 1.5, vol: 0.11, dur: 3.2 });
      bell(1567.98, { at: t + 1.85, vol: 0.08, dur: 3.0 });
      var notes = [523.25, 659.25, 784.0, 1046.5, 1318.5, 1567.98];
      for (var j = 0; j < notes.length; j++) {
        pluck(notes[j], { at: t + 1.2 + j * 0.14, vol: 0.1, dur: 2.0 });
      }
    },

    projection: function () {
      var t = now();
      // Whoosh jiwa: sapuan bandpass turun-naik + nada jiwa meluncur + dentang jauh.
      noiseBurst({ at: t, dur: 1.3, vol: 0.13, type: 'bandpass', freq: 3200, freqTo: 420, q: 2.6, attack: 0.12, echo: true });
      noiseBurst({ at: t + 0.55, dur: 0.9, vol: 0.08, type: 'bandpass', freq: 500, freqTo: 2400, q: 2.2, attack: 0.3, echo: true });
      tone(1174.66, { at: t, glideTo: 293.66, dur: 1.1, vol: 0.07, type: 'sine', attack: 0.05, echo: true });
      tone(587.33, { at: t + 0.5, glideTo: 1174.66, dur: 0.8, vol: 0.05, type: 'sine', attack: 0.15, echo: true });
      bell(880.0, { at: t + 1.15, vol: 0.08, dur: 2.4 });
      thump({ at: t + 1.15, from: 130, to: 55, dur: 0.5, vol: 0.16 });
    }
  };

  /* ---------- Ambient per scene ---------- */

  var AMBIENT = {
    heaven: {
      // Surga: angin tinggi sangat lembut, petikan jarang, lonceng jauh.
      noiseType: 'bandpass', noiseFreq: 900, noiseQ: 0.5, noiseVol: 0.035, rate: 0.7,
      pluckEvery: [2600, 5200], pluckVol: 0.075, scaleFrom: 4, bellChance: 0.3
    },
    meditation: {
      // Meditasi: air mengalir rendah + petikan pelan menenangkan.
      noiseType: 'lowpass', noiseFreq: 650, noiseQ: 0.4, noiseVol: 0.07, rate: 0.85,
      pluckEvery: [2200, 4200], pluckVol: 0.09, scaleFrom: 2, bellChance: 0.12
    },
    region: {
      // Wilayah: angin hutan + kicau sesekali.
      noiseType: 'bandpass', noiseFreq: 550, noiseQ: 0.6, noiseVol: 0.06, rate: 0.9,
      pluckEvery: [3000, 6000], pluckVol: 0.07, scaleFrom: 3, bellChance: 0.06, birds: true
    },
    market: {
      // Pasar: dengung keramaian hangat + petikan lebih hidup.
      noiseType: 'bandpass', noiseFreq: 800, noiseQ: 0.35, noiseVol: 0.045, rate: 1.1,
      pluckEvery: [1400, 3000], pluckVol: 0.085, scaleFrom: 3, bellChance: 0.1, coinChance: 0.12
    }
  };

  function stopAmbient(fadeSec) {
    if (!ambientNodes) return;
    var nodes = ambientNodes;
    ambientNodes = null;
    if (nodes.timer) clearTimeout(nodes.timer);
    var t = now();
    try {
      nodes.gain.gain.cancelScheduledValues(t);
      nodes.gain.gain.setValueAtTime(nodes.gain.gain.value, t);
      nodes.gain.gain.linearRampToValueAtTime(0.0001, t + fadeSec);
    } catch (e) { /* abaikan */ }
    setTimeout(function () {
      nodes.sources.forEach(function (s) { try { s.stop(); } catch (e) { /* sudah berhenti */ } });
      try { nodes.gain.disconnect(); } catch (e) { /* abaikan */ }
    }, fadeSec * 1000 + 120);
  }

  function startAmbient(scene) {
    var cfg = AMBIENT[scene];
    if (!cfg) return;
    var t = now();
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(1, t + 1.6); // masuk mulus
    gain.connect(ambientBus);

    var sources = [];

    // Lapisan angin/air: noise loop + filter + LFO napas lambat.
    var noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;
    noise.playbackRate.value = cfg.rate;
    var filter = ctx.createBiquadFilter();
    filter.type = cfg.noiseType;
    filter.frequency.value = cfg.noiseFreq;
    filter.Q.value = cfg.noiseQ;
    var noiseGain = ctx.createGain();
    noiseGain.gain.value = cfg.noiseVol;
    var lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07 + Math.random() * 0.05;
    var lfoGain = ctx.createGain();
    lfoGain.gain.value = cfg.noiseVol * 0.55;
    lfo.connect(lfoGain);
    lfoGain.connect(noiseGain.gain);
    var filterLfo = ctx.createOscillator();
    filterLfo.frequency.value = 0.045;
    var filterLfoGain = ctx.createGain();
    filterLfoGain.gain.value = cfg.noiseFreq * 0.35;
    filterLfo.connect(filterLfoGain);
    filterLfoGain.connect(filter.frequency);
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(gain);
    noise.start();
    lfo.start();
    filterLfo.start();
    sources.push(noise, lfo, filterLfo);

    var nodes = { gain: gain, sources: sources, timer: null };
    ambientNodes = nodes;

    // Penjadwal petikan guqin: frasa pendek pentatonik, jeda acak.
    function schedulePhrase() {
      if (ambientNodes !== nodes || !enabled) return;
      var base = cfg.scaleFrom + Math.floor(Math.random() * 4);
      var count = 1 + Math.floor(Math.random() * 3);
      var at = now() + 0.05;
      for (var i = 0; i < count; i++) {
        var idx = Math.min(SCALE.length - 1, Math.max(0, base + [0, 2, 4, 1, 3][Math.floor(Math.random() * 5)]));
        pluck(SCALE[idx], { at: at + i * (0.42 + Math.random() * 0.25), vol: cfg.pluckVol, dur: 2.2, bus: gain });
      }
      if (Math.random() < cfg.bellChance) {
        bell(SCALE[Math.min(SCALE.length - 1, base + 4)] * 2, { at: at + 0.3, vol: 0.035, dur: 3, bus: gain });
      }
      if (cfg.birds && Math.random() < 0.45) {
        for (var b = 0; b < 2 + Math.floor(Math.random() * 3); b++) {
          tone(2300 + Math.random() * 900, {
            at: at + 0.4 + b * 0.15, glideTo: 3000 + Math.random() * 700,
            dur: 0.08, vol: 0.018, bus: gain, echo: true
          });
        }
      }
      if (cfg.coinChance && Math.random() < cfg.coinChance) {
        tone(2400 + Math.random() * 600, { at: at + 0.5, vol: 0.02, dur: 0.3, bus: gain, echo: true });
      }
      var wait = cfg.pluckEvery[0] + Math.random() * (cfg.pluckEvery[1] - cfg.pluckEvery[0]);
      nodes.timer = setTimeout(schedulePhrase, wait);
    }
    nodes.timer = setTimeout(schedulePhrase, 500 + Math.random() * 900);
  }

  /* ---------- API publik ---------- */

  POE.Audio = {
    /* Panggil dari gestur pemain pertama (klik/ketuk). Aman dipanggil ulang. */
    init: function () {
      if (!ensureContext()) return false;
      if (ctx.state === 'suspended' && enabled) {
        var p = ctx.resume();
        if (p && p.then) {
          p.then(function () {
            if (enabled && ambientScene && !ambientNodes) startAmbient(ambientScene);
          });
        }
      } else if (enabled && ambientScene && !ambientNodes) {
        startAmbient(ambientScene);
      }
      return true;
    },

    play: function (name) {
      if (!enabled || !SOUNDS[name]) return false;
      var stamp = Date.now();
      if (lastPlayAt[name] && stamp - lastPlayAt[name] < 60) return false; // anti-spam klik
      lastPlayAt[name] = stamp;
      if (!ensureContext()) return false;
      if (ctx.state === 'suspended') ctx.resume();
      try {
        SOUNDS[name]();
        return true;
      } catch (e) {
        return false;
      }
    },

    /* scene: 'heaven' | 'meditation' | 'region' | 'market' | null/'off' */
    ambient: function (scene) {
      if (!scene || scene === 'off' || !AMBIENT[scene]) {
        ambientScene = null;
        stopAmbient(1.2);
        return false;
      }
      if (scene === ambientScene && ambientNodes) return true;
      ambientScene = scene;
      if (!enabled) return true; // diingat; mulai saat diaktifkan lagi
      if (!ctx) return true; // belum ada gestur; init() yang memulai
      if (ctx.state === 'suspended') {
        stopAmbient(0.3);
        var p = ctx.resume();
        if (p && p.then) {
          p.then(function () {
            if (enabled && ambientScene === scene && !ambientNodes) startAmbient(scene);
          });
        }
        return true;
      }
      stopAmbient(1.2);
      startAmbient(scene);
      return true;
    },

    setEnabled: function (bool) {
      enabled = !!bool;
      if (!ctx) return enabled;
      var t = now();
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(enabled ? MASTER_LEVEL : 0.0001, t + 0.35);
      if (!enabled) {
        stopAmbient(0.35);
      } else {
        if (ctx.state === 'suspended') ctx.resume();
        if (ambientScene && !ambientNodes) startAmbient(ambientScene);
      }
      return enabled;
    },

    isEnabled: function () { return enabled; },
    currentAmbient: function () { return ambientScene; },
    sounds: Object.keys(SOUNDS),
    ambientScenes: Object.keys(AMBIENT)
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = POE;
})();
