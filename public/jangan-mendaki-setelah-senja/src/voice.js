/* JANGAN MENDAKI SETELAH SENJA — dubbing dialog
   Corinth Interactive. Satu klip per baris dialog tokoh (assets/voice/),
   dipetakan di src/voice-map.js dengan kunci "scene:sumber:indeks"
   (sumber l = lines, rN = reply pilihan N, hN = hotspot N).
   Narasi orang pertama dan dialog pemain memang diam: tokoh utama adalah
   POV pemain, gendernya tidak diasumsikan (docs/SPEC.md).
   Klip tidak pernah tumpang tindih: baris baru selalu menghentikan yang
   lama, dan jeda kecil sebelum mulai membuat skip/ketuk-cepat tidak
   mengunduh puluhan klip yang tidak sempat didengar. */
(function () {
  'use strict';
  var el = null, timer = null, token = 0;
  var volume = 0.95, muted = false;
  var current = null;   // {key, file} yang sedang / terakhir diminta
  var lastError = null;

  function audio() {
    if (!el) {
      el = new Audio();
      el.preload = 'auto';
      el.addEventListener('error', function () {
        lastError = current ? current.file : 'audio';
      });
    }
    return el;
  }
  function stop() {
    token++;
    clearTimeout(timer); timer = null;
    if (el) { try { el.pause(); el.removeAttribute('src'); el.load(); } catch (e) {} }
    current = null;
  }
  function play(key) {
    var file = (window.JMSS_VOICE_CLIPS || {})[key];
    stop();
    if (!file || muted || volume <= 0) return false;
    var mine = token;
    current = { key: key, file: file };
    timer = setTimeout(function () {
      if (mine !== token) return;
      var a = audio();
      a.src = 'assets/voice/' + file;
      a.volume = Math.max(0, Math.min(1, volume));
      a.muted = muted;
      var p = a.play();
      if (p && p.catch) p.catch(function (e) {
        /* Autoplay ditolak sebelum sentuhan pertama / klip dibatalkan:
           teks tetap tampil, game tidak boleh ikut macet. */
        if (mine === token) lastError = String(e && e.name || e);
      });
    }, 70);
    return true;
  }
  function remainingMs() {
    if (!el || !current || el.paused || !isFinite(el.duration)) return 0;
    return Math.max(0, (el.duration - el.currentTime) * 1000);
  }
  window.JMSS_VOICE = {
    play: play, stop: stop, remainingMs: remainingMs,
    setVolume: function (v) {
      volume = Math.max(0, Math.min(1, Number(v) || 0));
      if (el) el.volume = volume;
      if (volume <= 0) stop();
    },
    setMuted: function (m) {
      muted = !!m;
      if (el) el.muted = muted;
      if (muted) stop();
    },
    /* Hook QA: keadaan nyata elemen audio, bukan janji. */
    state: function () {
      return {
        key: current && current.key, file: current && current.file,
        src: el ? el.currentSrc || el.src : '', paused: el ? el.paused : true,
        currentTime: el ? el.currentTime : 0,
        duration: el && isFinite(el.duration) ? el.duration : 0,
        volume: volume, muted: muted, error: lastError,
        clips: Object.keys(window.JMSS_VOICE_CLIPS || {}).length
      };
    }
  };
})();
