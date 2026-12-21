'use strict';
/* PATH OF ETERNITY — UI (Corinth Interactive). Semua layar terhubung ke engine. */
(function () {
  var POE = window.POE;
  var D = POE.DATA;
  var state = null;
  var page = 'home';
  var anim = null; var living = null;
  var battle = null;
  var sectFilter = { q: '', tier: 'all' };
  var clanFilter = { q: '', tier: 'all' }; var clanMemberLimit = 100;
  var bagFilter = 'all';
  var regionSel = null;
  var lastTick = Date.now();
  var saveTimer = 0;

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  POE.fmt = POE.fmt || function (n) {
    n = Number(n) || 0;
    var neg = n < 0; n = Math.abs(n);
    var units = [[1e15, 'Kuad'], [1e12, 'T'], [1e9, 'M'], [1e6, 'Jt'], [1e3, 'Rb']];
    for (var i = 0; i < units.length; i++) {
      if (n >= units[i][0]) return (neg ? '-' : '') + (n / units[i][0]).toFixed(n / units[i][0] >= 100 ? 0 : 2).replace(/\.?0+$/, '').replace('.', ',') + ' ' + units[i][1];
    }
    return (neg ? '-' : '') + Math.floor(n).toLocaleString('id-ID');
  };
  function fmt(n) { return POE.fmt(n); }
  function dur(sec) {
    sec = Math.max(0, Math.ceil(sec));
    if (sec < 60) return sec + ' dtk';
    if (sec < 3600) return Math.floor(sec / 60) + ' mnt ' + (sec % 60) + ' dtk';
    if (sec < 86400) return Math.floor(sec / 3600) + ' jam ' + Math.floor(sec % 3600 / 60) + ' mnt';
    return Math.floor(sec / 86400) + ' hari ' + Math.floor(sec % 86400 / 3600) + ' jam';
  }
  function byId(list, id) { return list.find(function (x) { return x.id === id; }); }
  function resName(id) { var r = byId(D.RESOURCES, id); return r ? r.name : id; }
  function itemName(id) { var i = byId(D.ITEMS, id); return i ? i.name : id; }
  function realmName() {
    var r = D.REALMS[state.realmIdx];
    var sub = state.sub >= 10 ? 'Great Perfection' : 'Level ' + state.sub;
    return r.name + ' ' + sub;
  }
  function costText(cost) {
    if (!cost) return 'Gratis';
    var parts = Object.keys(cost).map(function (k) {
      var have = state.resources[k] || 0;
      var cls = have >= cost[k] ? 'ok' : 'lack';
      return '<span class="' + cls + '">' + esc(resName(k)) + ' ' + fmt(cost[k]) + '</span>';
    });
    return parts.join(' · ') || 'Gratis';
  }
  function rewardText(rw) {
    if (!rw) return '';
    var parts = [];
    Object.keys(rw).forEach(function (k) {
      if (k === 'items') Object.keys(rw.items).forEach(function (id) { parts.push(itemName(id) + ' x' + rw.items[id]); });
      else if (typeof rw[k] === 'number') parts.push(resName(k) + ' +' + fmt(rw[k]));
    });
    return parts.join(' · ');
  }
  function toast(text, kind) {
    var box = $('#toasts'); if (!box) return;
    var el = document.createElement('div');
    el.className = 'toast ' + (kind || '');
    el.textContent = text;
    box.appendChild(el);
    setTimeout(function () { el.classList.add('show'); }, 10);
    setTimeout(function () { el.classList.remove('show'); setTimeout(function () { el.remove(); }, 350); }, 4200);
    while (box.children.length > 5) box.firstChild.remove();
  }
  function modal(html) {
    var root = $('#modal');
    root.innerHTML = '<div class="modal-backdrop" data-close="1"><div class="modal-card">' + html +
      '<button class="btn btn-ghost modal-close" data-close="1">Tutup</button></div></div>';
    root.classList.add('open');
    root.querySelectorAll('[data-close]').forEach(function (el) {
      el.addEventListener('click', function (e) { if (e.target === el) closeModal(); });
    });
  }
  function closeModal() { var m = $('#modal'); m.innerHTML = ''; m.classList.remove('open'); }
  function act(res, sound) {
    if (!res) return;
    toast(res.msg || (res.ok ? 'Berhasil.' : 'Tidak bisa.'), res.ok ? 'good' : 'bad');
    if (res.ok && POE.Audio) POE.Audio.play(sound || 'click');
    render();
    saveSoon();
  }
  function saveSoon() { POE.save(state); }

  function header() {
    var st = POE.stats(state);
    var sect = state.sect.id ? byId(D.SECTS, state.sect.id) : null;
    var clan = state.clan && state.clan.id ? byId(D.CLANS, state.clan.id) : null;
    $('#banner-name').textContent = state.name;
    $('#banner-sub').textContent = realmName() + (sect ? ' · ' + sect.name : '') + (clan ? ' · Klan ' + clan.name : '');
    $('#banner-sub').textContent += ' · ' + Math.floor(state.years) + ' tahun';
    $('#cur-power').textContent = fmt(st.immortalForce);
    $('#cur-stone').textContent = fmt(state.resources.spiritStone || 0);
    $('#cur-jade').textContent = fmt(state.resources.spiritJade || 0);
  }

  function mountAnim(scene, opts) {
    var c = $('.hero-canvas');
    if (!c || !POE.Anim) return;
    if (anim) anim.stop();
    anim = POE.Anim.mount(c, scene, Object.assign({ enabled: state.settings.anim !== false }, opts || {}));
    if (POE.Audio && state.settings.sound) POE.Audio.ambient(scene);
  }

  function bar(cur, max, cls) {
    var pct = max > 0 ? Math.min(100, cur / max * 100) : 0;
    return '<div class="bar ' + (cls || '') + '"><div class="bar-fill" style="width:' + pct + '%"></div></div>';
  }

  /* Berkah Fajar: hadiah login harian (engine POE.claimDailyLogin).
     Hari dihitung sama persis dengan engine agar label & status tombol
     tidak pernah beda dari keputusan klaim. */
  function dailyInfo() {
    var day = Math.floor(Date.now() / 86400000);
    var claimed = state.daily.lastClaim >= day;
    var streak = state.daily.loginStreak || 0;
    var nextStreak = claimed ? Math.max(1, streak)
      : (state.daily.lastClaim === day - 1 ? streak + 1 : 1);
    var table = D.DAILY_LOGIN || [];
    var entry = table.length ? table[(nextStreak - 1) % table.length] : null;
    return { claimed: claimed, streak: streak, nextStreak: nextStreak,
      cycleDay: table.length ? ((nextStreak - 1) % table.length) + 1 : 1,
      reward: entry ? (entry.reward || entry) : {} };
  }
  function dailyPanel() {
    var info = dailyInfo();
    var dots = (D.DAILY_LOGIN || []).map(function (e, i) {
      var cls = i + 1 < info.cycleDay || (info.claimed && i + 1 === info.cycleDay) ? 'done'
        : (i + 1 === info.cycleDay ? 'now' : '');
      return '<span class="daily-dot ' + cls + '" title="Hari ' + (i + 1) + '">' + (i + 1) + '</span>';
    }).join('');
    return '<section class="panel daily-panel"><div class="daily-head"><h2>Berkah Fajar</h2>' +
      '<span class="badge">' + (info.streak > 0 ? 'Runtutan ' + info.streak + ' hari' : 'Hadiah login harian') + '</span></div>' +
      '<p class="muted small">' + (info.claimed
        ? 'Berkah hari ini sudah kamu terima. Kembali besok untuk melanjutkan runtutanmu.'
        : 'Klaim hadiah hari ke-' + info.cycleDay + ': <strong>' + esc(rewardText(info.reward)) + '</strong>. ' +
          'Masuk tiap hari berturut-turut untuk hadiah yang makin besar sampai hari ke-7.') + '</p>' +
      '<div class="daily-dots" aria-hidden="true">' + dots + '</div>' +
      '<div class="btn-row"><button class="btn btn-gold" data-act="daily-login"' + (info.claimed ? ' disabled' : '') + '>' +
      (info.claimed ? 'Sudah Diklaim Hari Ini' : 'Klaim Berkah Hari ' + info.cycleDay) + '</button></div></section>';
  }

  /* ---------------- HOME ---------------- */
  function pageHome() {
    var req = POE.realmReq(state);
    var rate = POE.cultRate(state);
    var title = state.titleEquipped ? byId(D.TITLES, state.titleEquipped) : null;
    var root = byId(D.ROOTS, state.root.id);
    var qual = byId(D.ROOT_QUALITIES, state.root.qualityId);
    var injured = state.injuryUntil > Date.now();
    var story = D.STORY.filter(function (s) { return state.realmIdx >= s.reqRealmIdx; }).slice(-1)[0];
    var hourArt = ['home-night','home-night','home-night','home-night','home-dawn','home-dawn','home-dawn','home','home','home','home','home','home','home','home','home','home-dusk','home-dusk','home-dusk','home-night','home-night','home-night','home-night','home-night'][new Date().getHours()];
    var seasonArt = state.plane === 'surga' ? 'plane-heaven' : (Math.random() < 0.5 ? hourArt :  ({'Musim Semi Roh':'season-spring','Musim Panas Api':'season-summer','Musim Gugur Emas':'season-autumn','Musim Dingin Giok':'season-winter'}[state.world && state.world.season] || 'home'));
    return '<section class="hero panel" style="background-image:url(assets/art/' + seasonArt + '.jpg)">' +
      '<button class="scene-hotspot" style="left:4%;top:16%" data-goto="dwelling"><span class="hs-diamond"></span>Kediaman</button>' +
      '<button class="scene-hotspot" style="right:4%;top:20%" data-goto="sect"><span class="hs-diamond"></span>Sekte</button>' +
      '<button class="scene-hotspot" style="left:4%;top:38%" data-goto="companion"><span class="hs-diamond"></span>Companion</button>' +
      '<button class="scene-hotspot" style="right:4%;top:42%" data-goto="market"><span class="hs-diamond"></span>Market</button>' +
      '<button class="scene-hotspot" style="left:4%;bottom:34%" data-goto="explore"><span class="hs-diamond"></span>Encounter</button>' +
      '<button class="scene-hotspot" style="right:4%;bottom:34%" data-goto="beast"><span class="hs-diamond"></span>Beast</button>' +
      '<canvas class="hero-canvas" width="960" height="540" aria-label="Karakter bermeditasi di gerbang surga"></canvas>' +
      '<div class="hero-overlay">' +
      (title ? '<div class="hero-title-tag">' + esc(title.name) + '</div>' : '') +
      '<h1 class="page-title">' + esc(state.name) + '</h1>' +
      '<div class="hero-realm">' + esc(realmName()) + ' · ' + esc(root.name) + ' (' + esc(qual.name) + ')</div>' +
      '<div class="hero-cb">Cultivation Base <strong id="live-cb">' + fmt(state.cb) + '</strong> / ' + fmt(req) +
      ' · Efisiensi <strong>' + fmt(rate) + ' CB/dtk</strong></div>' + bar(state.cb, req, 'qi') +
      (injured ? '<div class="warn">Cedera kultivasi: efisiensi turun 50% selama ' + dur((state.injuryUntil - Date.now()) / 1000) + '.</div>' : '') +
      '<div class="btn-row">' +
      '<button class="btn" data-act="toggle-cult">' + (state.cultivating ? 'Berhenti Latihan' : 'Mulai Kultivasi') + '</button>' +
      '<button class="btn btn-gold" data-act="breakthrough" ' + (state.cb >= req ? '' : 'disabled') + '>Breakthrough</button>' +
      '<button class="btn btn-ghost" data-goto="explore">Jelajah Dunia</button></div>' +
      '</div></section>' + dailyPanel() +
      '<section class="grid">' +
      quickCard('Sekte', state.sect.id ? byId(D.SECTS, state.sect.id).name : 'Belum bergabung', 'sect', '200 sekte menanti') +
      quickCard('Klan', state.clan && state.clan.id ? byId(D.CLANS, state.clan.id).name : 'Belum bergabung', 'clan', '100 klan menanti') +
      quickCard('Kediaman', 'Formasi Lv.' + state.formationLevel, 'dwelling', state.apprentices.length + ' murid bekerja') +
      fameCard() +
      quickCard('Quest', Object.keys(state.quests.done).length + ' selesai', 'quest', 'Cerita & harian') +
      '</section>' + planePanel() +
      (story ? '<section class="panel"><h2>' + esc(story.title) + '</h2><p>' + esc(story.text) + '</p></section>' : '') +
      '<section class="panel"><h2>Catatan Perjalanan</h2>' +
      (state.log.slice(0, 8).map(function (l) { return '<div class="list-row"><span>' + esc(l.text) + '</span></div>'; }).join('') || '<p>Perjalanan baru dimulai.</p>') +
      '</section>';
  }
  function quickCard(title, main, gotoPage, sub) {
    return '<button class="card quick" data-goto="' + gotoPage + '"><span class="quick-title">' + title +
      '</span><strong>' + esc(main) + '</strong><span>' + esc(sub) + '</span></button>';
  }

  /* ---------------- CULTIVATION ---------------- */
  function pageCultivation() {
    var req = POE.realmReq(state);
    var rate = POE.cultRate(state);
    var tech = byId(D.TECHNIQUES, state.techniqueId);
    var realms = D.REALMS.map(function (r, i) {
      var cls = i < state.realmIdx ? 'done' : i === state.realmIdx ? 'now' : 'locked';
      return '<div class="list-row realm-row ' + cls + '"><span><strong>' + esc(r.name) + '</strong>' +
        (r.tribulation ? ' <span class="badge danger">Tribulation</span>' : '') +
        '<br><small>' + esc((r.unlock || []).join(' · ')) + '</small></span>' +
        '<span>' + (i === state.realmIdx ? 'Level ' + state.sub + '/10' : i < state.realmIdx ? 'Tercapai' : 'Terkunci') + '</span></div>';
    }).join('');
    var techs = D.TECHNIQUES.map(function (t) {
      var owned = state.techniqueId === t.id || (state.techniquesLearned || []).includes(t.id);
      var locked = state.realmIdx < t.reqRealmIdx;
      return '<div class="card"><h3>' + esc(t.name) + '</h3><p>' + esc(t.desc) + '</p>' +
        '<p>Pengganda kultivasi x' + t.cultMult + ' · Syarat ' + esc(D.REALMS[t.reqRealmIdx].name) + '</p>' +
        (state.techniqueId === t.id ? '<span class="badge">Aktif</span>' :
          owned ? '<button class="btn" data-act="use-tech" data-id="' + t.id + '">Pakai</button>' :
          '<button class="btn" data-act="learn-tech" data-id="' + t.id + '" ' + (locked ? 'disabled' : '') + '>Pelajari · ' + costText(t.learnCost) + '</button>') +
        '</div>';
    }).join('');
    return '<section class="hero panel"><canvas class="hero-canvas" width="960" height="420"></canvas>' +
      '<div class="hero-overlay"><h1 class="page-title">Kultivasi</h1>' +
      '<div class="hero-realm">' + esc(realmName()) + '</div>' +
      '<div class="hero-cb">CB <strong>' + fmt(state.cb) + '</strong> / ' + fmt(req) + ' · ' + fmt(rate) + ' CB/dtk · Qi ' + fmt(state.qi) + ' (+' + fmt(POE.qiRate(state)) + '/dtk)</div>' +
      bar(state.cb, req, 'qi') +
      '<div class="btn-row"><button class="btn" data-act="toggle-cult">' + (state.cultivating ? 'Berhenti' : 'Mulai') + ' Kultivasi</button>' +
      '<button class="btn btn-gold" data-act="breakthrough" ' + (state.cb >= req ? '' : 'disabled') + '>Breakthrough</button></div>' +
      '<p><small>Teknik aktif: ' + esc(tech ? tech.name : '-') + ' · Formasi Pengumpul Qi Lv.' + state.formationLevel + '</small></p>' +
      '<button class="btn btn-ghost" data-act="upgrade-formation">Naikkan Formasi</button></div></section>' +
      '<section class="panel"><h2>Jalan Realm</h2>' + realms + '</section>' +
      '<section class="panel"><h2>Teknik Kultivasi</h2><div class="grid">' + techs + '</div></section>';
  }

  /* ---------------- CHARACTER ---------------- */
  function pageCharacter() {
    var st = POE.stats(state);
    var root = byId(D.ROOTS, state.root.id);
    var qual = byId(D.ROOT_QUALITIES, state.root.qualityId);
    var origin = byId(D.ORIGINS, state.originId);
    var bgLine = state.background ? '<div class="list-row"><span>Latar belakang</span><strong>' + esc(state.background.name) + '</strong></div>' + (state.background.father ? '<div class="list-row"><span>Ayah</span><strong>' + esc(state.background.father.name) + ' · ' + esc(state.background.father.power.realm) + '</strong></div>' : '') + (state.background.mother ? '<div class="list-row"><span>Ibu</span><strong>' + esc(state.background.mother.name) + ' · ' + esc(state.background.mother.power.realm) + '</strong></div>' : '') : '';
    var attrs = [['str', 'Kekuatan'], ['dex', 'Kelincahan'], ['life', 'Esensi Hidup'], ['vital', 'Energi Vital'],
      ['fortune', 'Keberuntungan'], ['absorb', 'Penyerapan'], ['percep', 'Persepsi']].map(function (a) {
      return '<div class="list-row"><span>' + a[1] + '</span><strong>' + fmt(state.attrs[a[0]]) + '</strong>' +
        '<button class="btn btn-small" data-act="refine-attr" data-id="' + a[0] + '">Refine (CB)</button></div>';
    }).join('');
    var titles = D.TITLES.map(function (t) {
      var owned = state.titles.includes(t.id);
      return '<div class="list-row"><span><strong>' + esc(t.name) + '</strong><br><small>' + esc(t.desc) + ' · ' + esc(t.source) + '</small></span>' +
        (state.titleEquipped === t.id ? '<span class="badge">Dipakai</span>' :
          owned ? '<button class="btn btn-small" data-act="equip-title" data-id="' + t.id + '">Pakai</button>' : '<span class="badge muted">Belum punya</span>') + '</div>';
    }).join('');
    var skills = D.SKILLS.map(function (s) {
      var lv = state.skills.learned[s.id] || 0;
      var locked = state.realmIdx < s.reqRealmIdx;
      var equipped = state.skills.equipped.includes(s.id);
      return '<div class="card"><h3>' + esc(s.name) + ' ' + (lv ? '<span class="badge">Lv.' + lv + '</span>' : '') + '</h3>' +
        '<p>' + esc(s.desc) + '</p><p><small>' + esc(s.type) + ' · ' + esc(s.element) + ' · Syarat ' + esc(D.REALMS[s.reqRealmIdx].name) +
        (s.damageMult ? ' · Damage x' + s.damageMult : '') + (s.cooldownSec ? ' · CD ' + s.cooldownSec + ' dtk' : '') + '</small></p>' +
        (lv === 0 ? '<button class="btn" data-act="learn-skill" data-id="' + s.id + '" ' + (locked ? 'disabled' : '') + '>Pelajari · ' + costText(s.learnCost) + '</button>'
          : '<div class="btn-row"><button class="btn" data-act="upgrade-skill" data-id="' + s.id + '">Naikkan</button>' +
            (s.type !== 'cultivation' && s.type !== 'passive'
              ? '<button class="btn btn-ghost" data-act="equip-skill" data-id="' + s.id + '">' + (equipped ? 'Lepas dari Slot' : 'Pasang Slot Tempur') + '</button>' : '') + '</div>') +
        '</div>';
    }).join('');
    var realmArt = ['realm-mortal','realm-qi','realm-foundation','realm-golden-core','realm-nascent','realm-soul-transform','realm-void','realm-body','realm-mahayana','realm-tribulation-trans','power-ascension','realm-true-immortal','realm-golden-immortal','realm-monarch','realm-emperor2','realm-dao-ancestor'][state.realmIdx] || 'home';
    var rootArt = 'root-' + state.root.id;
    return '<section class="panel"><img class="portrait" alt="" src="assets/art/' + realmArt + '.jpg"><h1 class="page-title">' + esc(state.name) + '</h1>' +
      '<img class="portrait" alt="" src="assets/art/' + rootArt + '.jpg" onerror="this.style.display=\'none\'"><p>' + esc(realmName()) + ' · Asal: ' + esc(origin ? origin.name : '-') + ' · ' + Math.floor(state.years) + ' tahun kultivasi · Umur maks ' + (80 + (state.realmIdx * 10 + (state.sub || 1)) * 10) + ' tahun (1 basis kultivasi = +10 tahun umur)</p>' + bgLine +
      '<p><strong>' + esc(root.name) + '</strong> kualitas ' + esc(qual.name) + ' — ' + esc(root.desc) + '</p>' +
      '<div class="stat-grid">' +
      statBox('Immortal Force', fmt(st.immortalForce)) + statBox('Attack', fmt(st.atk)) + statBox('Defense', fmt(st.def)) +
      statBox('HP', fmt(st.hp)) + statBox('Speed', fmt(st.speed)) + statBox('Critical', (st.crit * 100).toFixed(1) + '%') +
      statBox('Crit Damage', (st.critDmg * 100).toFixed(0) + '%') + statBox('Resistansi', (st.resist * 100).toFixed(1) + '%') +
      '</div></section>' +
      '<section class="panel"><h2>Atribut Tubuh & Jiwa</h2>' + attrs + '<p><small>Refine memakai Cultivation Base, seperti Body/Soul Refine.</small></p></section>' +
      '<section class="panel"><h2>Gelar</h2>' + titles + '</section>' +
      '<section class="panel"><h2>Skill (' + D.SKILLS.length + ')</h2><div class="grid">' + skills + '</div></section>' +
      settingsPanel();
  }
  function statBox(label, val) { return '<div class="stat-box"><span>' + label + '</span><strong>' + val + '</strong></div>'; }
  function settingsPanel() {
    return '<section class="panel"><h2>Pengaturan & Save</h2><div class="btn-row">' +
      '<button class="btn" data-act="toggle-sound">Suara: ' + (state.settings.sound ? 'Nyala' : 'Mati') + '</button>' +
      '<button class="btn" data-act="toggle-anim">Animasi: ' + (state.settings.anim ? 'Nyala' : 'Mati') + '</button>' +
      '<button class="btn" data-act="manual-save">Simpan Manual</button>' +
      '<button class="btn" data-act="export-save">Export Save</button>' +
      '<button class="btn" data-act="import-save">Import Save</button>' +
      '<button class="btn btn-danger" data-act="reset-save">Mulai Ulang</button></div>' +
      '<p><small>Save otomatis ke IndexedDB. Offline progression dibatasi ' + state.offlineCapHours + ' jam.</small></p></section>';
  }

  /* ---------------- KETURUNAN & PENGEMBANGAN KLAN ---------------- */
  function seeded(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function hashStr(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  var TRAIT_CORE = ['Mesum','Setia','Ambisius','Penakut','Dermawan','Licik','Rajin','Pemarah','Romantis','Pemalas','Berani','Sombong','Rendah Hati','Kikir','Penyendiri','Tukang Gosip','Beruntung','Sial Terus','Berbakti','Pemberontak','Cerdas','Polos','Dingin','Hangat','Suka Tidur','Pecinta Makanan','Penggila Pedang','Obsesif Latihan','Mudah Menangis','Keras Kepala','Penurut','Pembangkang','Pendiam','Bawel','Pemalu','Percaya Diri','Iri Hati','Sabar','Tidak Sabaran','Setia Kawan'];
  var TRAIT_MOD = ['',' tapi setia',' tapi rajin',' tapi penakut',' tapi dermawan',' tapi licik',' tapi berbakti',' tapi sombong',' tapi polos',' tapi berani',' kalau lapar',' kalau lihat perempuan cantik',' kalau lihat laki-laki tampan',' kalau pegang pedang',' kalau minum teh',' kalau hujan',' kalau malam',' di depan tetua',' di belakang tetua',' saat latihan',' saat bertarung',' soal uang',' soal makanan',' soal cinta',' soal keluarga',' soal sekte',' soal klan',' setengah mati',' luar biasa',' diam-diam',' terang-terangan'];
  var TRAIT_HABIT = ['Suka mengintip pemandian','Suka mencuri buah roh','Suka tidur di atap','Suka bicara dengan beast','Suka mengoleksi batu aneh','Suka menulis puisi cinta','Suka menantang orang lebih kuat','Suka berjudi batu roh','Suka merawat herba','Suka memasak untuk klan','Suka berlatih tengah malam','Suka menyamar jadi pedagang','Suka mendengar gosip','Suka memelihara kucing roh','Suka membaca kitab kuno','Suka meniru tetua','Suka kabur dari latihan','Suka membantu anak desa','Suka mengasah pedang','Suka meditasi di air terjun'];
  function genTrait(rnd) {
    if (rnd() < 0.35) return TRAIT_HABIT[Math.floor(rnd() * TRAIT_HABIT.length)];
    return TRAIT_CORE[Math.floor(rnd() * TRAIT_CORE.length)] + TRAIT_MOD[Math.floor(rnd() * TRAIT_MOD.length)];
  }
  var PHYSIQUES = ['Tubuh Petir Surgawi','Tubuh Api Phoenix','Tubuh Es Abadi','Tubuh Naga Sejati','Tubuh Yin Murni','Tubuh Yang Murni','Tubuh Chaos','Tubuh Bintang','Tubuh Teratai Suci','Tubuh Pedang Alami','Tubuh Racun Sepuluh Ribu','Tubuh Kehidupan Abadi'];
  function talentLabel(talent, rnd) {
    if (talent < 0.03) return 'SAMPAH — akar roh rusak, hampir mustahil kultivasi';
    if (talent < 0.10) return 'Sampah — akar roh sangat lemah';
    if (talent < 0.25) return 'Bakat Rendah — kultivasi lambat';
    if (talent < 0.45) return 'Bakat Biasa';
    if (talent < 0.65) return 'Bakat Bagus';
    if (talent < 0.80) return 'Bakat Unggul';
    if (talent < 0.92) return 'Jenius Kultivasi';
    if (talent < 0.98) return 'Jenius Langka Seratus Tahun';
    return 'JENIUS MONSTER — ' + PHYSIQUES[Math.floor(rnd() * PHYSIQUES.length)];
  }

  function lifespanOf(realmIdx, sub) { return 80 + (realmIdx * 10 + (sub || 1)) * 10; }
  function clanDevScore() {
    var b = state.clanBuildings || {};
    return Object.keys(b).reduce(function (s, k) { return s + b[k]; }, 0);
  }
  function assignRoles(members) {
    var sorted = members.slice().sort(function (a, b) { return b.realmIdx - a.realmIdx || b.loyalty - a.loyalty; });
    members.forEach(function (m) { m.role = m.talent < 10 ? 'Pelayan Klan' : 'Anggota Klan'; });
    var roles = ['Wakil Patriark','Tetua Agung','Tetua Pertama','Tetua Kedua','Tetua Ketiga','Tetua Keempat','Tetua Kelima','Tetua Keenam','Tetua Ketujuh','Tetua Kedelapan'];
    sorted.slice(0, roles.length).forEach(function (m, i) { m.role = roles[i]; });
    sorted.slice(roles.length, roles.length + 12).forEach(function (m) { m.role = 'Penjaga Klan'; });
    var rest = sorted.slice(roles.length + 12);
    ['Guru Latihan','Kepala Alchemy','Kepala Perpustakaan','Pengurus Ladang Roh','Kepala Penempaan','Pengurus Gudang'].forEach(function (r, i) { if (rest[i]) rest[i].role = r; });
    var young = members.filter(function (m) { return m.age < 30; }).sort(function (a, b) { return b.talent - a.talent; })[0];
    if (young && young.role === 'Anggota Klan') young.role = 'Jenius Muda Klan';
  }
  function ensureClanMembers(clan) {
    if (state.clanMembers && state.clanMembers.clanId === clan.id && state.clanMembers.v === 4) return state.clanMembers.list;
    var rnd = seeded(hashStr(clan.id + state.name));
    var first = ['Wei','Fang','Lian','Hao','Mei','Jun','Xiu','Tao','Lan','Kai','Ying','Bo','Shan','Rui','Qing','Dong','Hua','Jian','Min','Xue','Lei','Feng','Yun','Hai','Lin','Zhen','An','Ping','Chao','Yue','Long','Hu','Yan','Song','Bai','He','Guo','Ma','Luo','Tan','Su','Pan','Ye','Jiang','Cai','Deng','Xu','Sun','Hu','Zhu','Gao','Lin','He','Guo','Ma','Luo'];
    var count = 240 + (clan.tier || 1) * 40;
    var surname = (state.family && state.family.clanName) || clan.name.replace(/^Klan\s+/i, '').split(' ')[0];
    var list = [];
    for (var i = 0; i < count; i++) {
      var devBonus = Math.min(0.35, clanDevScore() * 0.012);
      var talent = Math.min(0.999, Math.pow(rnd(), 1.55) + devBonus * rnd());
      var realmIdx = Math.min(talent < 0.10 ? 1 : talent < 0.25 ? 3 : 15, Math.floor(talent * 10 + rnd() * 2));
      var traits = [];
      var ntr = 1 + Math.floor(rnd() * 3);
      for (var j = 0; j < ntr; j++) { var tr = genTrait(rnd); if (traits.indexOf(tr) < 0) traits.push(tr); }
      if (talent < 0.04) traits[0] = 'Dianggap sampah oleh klan';
      if (talent > 0.85) traits[0] = 'Dianggap jenius oleh klan';
      list.push({ id: 'cm' + i, name: surname + ' ' + first[Math.floor(rnd() * first.length)] + (rnd() < 0.4 ? ' ' + first[Math.floor(rnd() * first.length)] : ''),
        gen: 1 + Math.floor(rnd() * 12), age: 8 + Math.floor(rnd() * 220), realmIdx: realmIdx, sub: 1 + Math.floor(rnd() * 10),
        talent: Math.round(talent * 100), talentLabel: talentLabel(talent, rnd), root: D.ROOTS[Math.floor(rnd() * D.ROOTS.length)].name,
        quality: D.ROOT_QUALITIES[Math.min(5, Math.floor(talent * 6))].name, traits: traits,
        loyalty: Math.round(20 + rnd() * 80), contrib: Math.round(rnd() * rnd() * 5000) });
    }
    list.sort(function (a, b) { return b.realmIdx - a.realmIdx || b.talent - a.talent; }); assignRoles(list);
    state.clanMembers = { clanId: clan.id, v: 4, list: list };
    return list;
  }
  function clanBuildingsCatalog() {
    var core = [
      { id: 'menara-ujian', name: 'Menara Ujian', desc: 'Keturunan menguji diri, bakat tersembunyi terungkap.', effect: 'Pertumbuhan anggota +10%/level' },
      { id: 'patung-kultivasi', name: 'Patung Peningkat Kultivasi', desc: 'Patung leluhur memancarkan qi ke seluruh klan.', effect: 'Laju kultivasimu +5%/level' },
      { id: 'aula-leluhur', name: 'Aula Leluhur', desc: 'Tempat pemujaan leluhur, loyalitas naik.', effect: 'Loyalitas anggota +5/level' },
      { id: 'perpustakaan-klan', name: 'Perpustakaan Klan', desc: 'Teknik klan untuk semua keturunan.', effect: 'Bakat anggota +2/level' },
      { id: 'ladang-roh', name: 'Ladang Roh Klan', desc: 'Herba roh untuk pil klan.', effect: 'Pendapatan Batu Roh klan' },
      { id: 'formasi-pelindung', name: 'Formasi Pelindung Klan', desc: 'Kubah qi melindungi keluarga dari gangguan.', effect: 'Keluarga lebih aman' }
    ];
    var kinds = ['Menara','Paviliun','Patung','Aula','Taman','Kolam','Jembatan','Gerbang','Kuil','Panggung','Sumur','Pohon','Batu','Lonceng','Cermin','Tungku','Bengkel','Kandang','Perpustakaan','Observatorium'];
    var themes = ['Ujian','Kultivasi','Petir','Teratai','Naga','Phoenix','Bintang','Bulan','Pedang','Api','Es','Angin','Bumi','Air','Kayu','Emas','Giok','Roh','Leluhur','Kehidupan','Kematian','Waktu','Ruang','Mimpi','Darah','Jiwa','Langit','Awan','Hujan','Salju'];
    var rnd = seeded(hashStr(new Date().toDateString() + (state.clan.id || '')));
    for (var i = 0; i < 18; i++) {
      var nm = kinds[Math.floor(rnd() * kinds.length)] + ' ' + themes[Math.floor(rnd() * themes.length)];
      core.push({ id: 'gen-' + hashStr(nm + i).toString(36), name: nm, desc: 'Bangunan klan hasil rancangan para tetua (' + themes[Math.floor(rnd() * themes.length)].toLowerCase() + ').', effect: 'Kekuatan klan +' + (3 + Math.floor(rnd() * 12)) + '/level' });
    }
    return core;
  }
  function clanDevPanel(clan) {
    var members = ensureClanMembers(clan);
    var power = members.reduce(function (s, m) { return s + (m.realmIdx + 1) * (m.talent + 10); }, 0);
    var buildings = state.clanBuildings || {};
    var catalog = clanBuildingsCatalog();
    var bhtml = catalog.map(function (b) {
      var lv = buildings[b.id] || 0;
      var cost = 1000 * Math.pow(3, lv);
      return '<div class="card"><h3>' + esc(b.name) + ' <small>Lv.' + lv + '</small></h3><p>' + esc(b.desc) + '</p><p><small>' + esc(b.effect) + '</small></p>' +
        '<button class="btn btn-small" data-act="clan-build" data-id="' + b.id + '" data-name="' + esc(b.name) + '">' + (lv ? 'Tingkatkan' : 'Bangun') + ' (' + fmt(cost) + ' Batu Roh)</button></div>';
    }).join('');
    var shown = members.slice(0, clanMemberLimit);
    var mhtml = shown.map(function (m) {
      return '<div class="list-row"><span><strong>' + esc(m.name) + '</strong> · Generasi ' + m.gen + ' · ' + m.age + ' th<br><small>' +
        esc(m.role || 'Anggota Klan') + ' · ' + esc(D.REALMS[m.realmIdx].name) + ' Lv.' + m.sub + ' · Umur maks ' + lifespanOf(m.realmIdx, m.sub) + ' th · Bakat: ' + esc(m.talentLabel || '-') + ' · Root ' + esc(m.root) + ' (' + esc(m.quality) + ') · Loyalitas ' + m.loyalty + '<br>Sifat: ' + esc(m.traits.join(', ')) + '</small></span>' +
        '<button class="btn btn-small" data-act="gift-member" data-id="' + m.id + '">Beri 500 Batu Roh</button></div>';
    }).join('');
    return '<section class="panel"><img class="portrait" alt="" src="assets/art/clan-descendants.jpg"><h2>Keturunan & Anggota Klan (' + members.length + ' orang)</h2>' +
      '<p>Patriark: <strong>' + esc(state.name) + '</strong> (kamu) · Pengembangan klan Lv.' + clanDevScore() + ' — makin bagus pengembangan, makin bagus bakat keturunan baru.</p><p>Kekuatan klan: <strong>' + fmt(power) + '</strong> · Menampilkan ' + shown.length + ' dari ' + members.length + ' (terkuat dulu). Setiap orang punya bakat, root, dan sifat sendiri — ada jenius, ada sampah kultivasi, ada yang mesum.</p>' +
      mhtml +
      (clanMemberLimit < members.length ? '<button class="btn" data-act="more-members">Tampilkan 100 Lagi</button>' : '') +
      '</section><section class="panel"><h2>Pengembangan Klan</h2><p>Bangun dan tingkatkan fasilitas klan. Katalog berganti tiap hari dari ribuan rancangan tetua.</p><div class="grid">' + bhtml + '</div></section>';
  }

  /* ---------------- SECT & CLAN ---------------- */

  function familyPanel() {
    state.family = state.family || { spouseId: null, children: [], clanFounded: false, clanName: null };
    var f = state.family;
    var spouse = f.spouseId ? byId(D.COMPANIONS, f.spouseId) : null;
    var html = '<section class="hero panel"><div class="hero-overlay"><h1 class="page-title">Keluarga & Klan</h1><p>Awalnya kamu tidak punya klan. Menikahlah, miliki anak, lalu dirikan klanmu sendiri sebagai Patriark.</p></div></section>';
    html += '<section class="panel"><img class="portrait" alt="" src="assets/art/clan-wedding.jpg"><h2>Langkah Mendirikan Klan</h2>';
    if (!spouse) {
      html += '<p>1. <strong>Menikah</strong> — pilih companion dengan hubungan minimal 100 (naikkan lewat Berbicara & Beri Hadiah di menu Companion).</p><div class="grid">' +
        D.COMPANIONS.map(function (c) {
          var rel = state.companions[c.id] || { affinity: 0 };
          var ok = rel.affinity >= 100;
          return '<div class="card"><img class="portrait" alt="" src="assets/art/comp-' + c.id.replace('companion-', '') + '.jpg"><h3>' + esc(c.name) + '</h3><p>Hubungan ' + rel.affinity + (ok ? '' : ' / 100') + '</p>' +
            '<button class="btn" data-act="marry" data-id="' + c.id + '"' + (ok ? '' : ' disabled') + '>Menikah</button></div>';
        }).join('') + '</div>';
    } else {
      html += '<p>Pasangan: <strong>' + esc(spouse.name) + '</strong></p>';
      if (!f.children.length) {
        html += '<p>2. <strong>Miliki anak</strong> — keturunan pertama klanmu.</p><button class="btn btn-gold" data-act="have-child">Miliki Anak</button>';
      } else {
        html += '<p>Anak: <strong>' + f.children.map(function (c) { return esc(c.name); }).join(', ') + '</strong></p>' +
          '<button class="btn" data-act="have-child">Miliki Anak Lagi</button> ' +
          '<p>3. <strong>Dirikan klan</strong> — kamu jadi Patriark, keturunanmu jadi anggota klan.</p>' +
          '<div class="filter-row"><input id="clan-name" type="text" placeholder="Nama marga pinyin, mis. Lin" value="' + esc((state.name || 'Lin').split(' ')[0]) + '">' +
          '<button class="btn btn-gold" data-act="found-clan">Dirikan Klan</button></div>';
      }
    }
    return html + '</section>';
  }

  function sectStanding() {
    var qualIdx = D.ROOT_QUALITIES.findIndex(function (q) { return q.id === state.root.qualityId; });
    var score = qualIdx * 15 + state.realmIdx * 10 + (state.sect.rankIdx || 0) * 12 + Math.min(40, (state.sect.contrib || 0) / 25) + (state.fame ? Math.min(30, state.fame.points / 20) : 0);
    var label = score < 20 ? 'Diremehkan — dianggap sampah sekte' : score < 45 ? 'Diremehkan sebagian murid' : score < 75 ? 'Biasa saja di mata sekte' : score < 110 ? 'Dihormati murid sekte' : score < 160 ? 'Dikagumi sekte' : 'DIPUJA sekte — legenda hidup';
    return { score: Math.round(score), label: label };
  }

  function sectDiscipleCount() {
    var sect = byId(D.SECTS, state.sect.id) || {};
    var tier = sect.tier || 1;
    var rnd = seeded(hashStr('disc-' + state.sect.id + '-' + sect.name));
    var lo = Math.round(150 * Math.pow(1.85, tier - 1));
    var hi = Math.round(950 * Math.pow(1.72, tier - 1));
    var r1 = rnd(), r2 = rnd(), r3 = rnd();
    var skew = (r1 + r2 + r3) / 3;
    return Math.round(lo + skew * (hi - lo) + rnd() * 37);
  }
  function sectLifePanel() {
    var st = sectStanding();
    var surnames = ['Lin','Wang','Li','Zhang','Liu','Chen','Yang','Huang','Zhou','Wu','Xu','Sun','Hu','Zhu','Gao','He','Guo','Ma','Luo','Liang'];
    var given = ['Wei','Fang','Lian','Hao','Mei','Jun','Xiu','Tao','Lan','Kai','Ying','Shan','Rui','Qing','Hua','Jian','Min','Xue','Lei','Feng'];
    var rnd = Math.random;
    var attitudes = st.score < 45 ? ['mengejekmu','meremehkanmu','menertawakan root-mu','mengabaikanmu','menantangmu duel'] : st.score < 110 ? ['menyapamu hormat','minta tips latihan','mengajakmu misi','menghormatimu'] : ['memujamu','minta tanda tangan qi','menganggapmu legenda','berebut jadi pengikutmu'];
    var fellows = '';
    for (var i = 0; i < 8; i++) {
      var nm = surnames[Math.floor(rnd() * surnames.length)] + ' ' + given[Math.floor(rnd() * given.length)];
      fellows += '<div class="list-row"><span><strong>' + nm + '</strong> · ' + esc(D.REALMS[Math.min(15, Math.floor(rnd() * 6))].name) + '<br><small>' + attitudes[Math.floor(rnd() * attitudes.length)] + '</small></span></div>';
    }
    return '<section class="panel"><img class="portrait" alt="" src="assets/art/festival-sword.jpg"><h2>Kehidupan Sekte</h2>' +
      '<p>Kedudukanmu: <strong>' + esc(st.label) + '</strong> (skor ' + st.score + '). Naik jabatan, kontribusi, realm, dan ketenaran mengubah cara sekte memandangmu — dari diremehkan sampai dipuja.</p>' +
      '<p>Total murid sekte ini: <strong>' + fmt(sectDiscipleCount()) + ' orang</strong> (sekte kecil ratusan, sekte besar puluhan ribu). Di bawah ini sebagian murid yang kamu temui:</p>' +
      fellows +
      '<div class="btn-row"><button class="btn btn-gold" data-act="sect-tournament">Ikut Lomba Sekte</button>' +
      '<button class="btn" data-act="sect-random-mission">Ambil Misi Acak Sekte</button>' +
      '<button class="btn" data-act="sect-duel">Tantang Murid Sekte</button></div></section>';
  }
  function orgPage(kind) {
    var isSect = kind === 'sect';
    var list = isSect ? D.SECTS : D.CLANS;
    var ranks = isSect ? D.SECT_RANKS : D.CLAN_RANKS;
    var missions = isSect ? D.SECT_MISSIONS : D.CLAN_MISSIONS;
    var mine = isSect ? state.sect : state.clan;
    var filter = isSect ? sectFilter : clanFilter;
    if (!isSect && !(state.family && state.family.clanFounded)) return familyPanel();
    var current = !isSect ? { id: 'own-clan', name: 'Klan ' + state.family.clanName, desc: 'Klan yang kamu dirikan sendiri. Kamu Patriarknya.', tier: 1 } : (mine.id ? byId(list, mine.id) : null);
    var html = '<section class="hero panel"><canvas class="hero-canvas" width="960" height="360"></canvas>' +
      '<div class="hero-overlay"><h1 class="page-title">' + (isSect ? 'Sekte' : 'Klan') + '</h1>' +
      '<p>' + list.length + ' ' + (isSect ? 'sekte' : 'klan') + ' di dunia kultivasi. ' +
      (isSect ? 'Naik jabatan lewat kontribusi dan reputasi.' : 'Klan adalah keluarga kultivasi; bonusnya menumpuk dengan sekte.') + '</p></div></section>';
    if (current) {
      var rank = ranks[mine.rankIdx || 0] || ranks[0];
      var next = ranks[(mine.rankIdx || 0) + 1];
      html += '<section class="panel"><h2>' + esc(current.name) + '</h2><p>' + esc(current.desc || current.philosophy || '') + '</p>' +
        '<p>Jabatan: <strong>' + esc(rank.name) + '</strong> · Kontribusi ' + fmt(mine.contrib) +
        (isSect ? ' · Reputasi ' + fmt(mine.rep) : ' · Donasi ' + fmt(mine.donations || 0)) +
        (next ? ' · Berikutnya ' + esc(next.name) + ' (' + fmt(next.contrib) + ' kontribusi)' : ' · Jabatan tertinggi') + '</p>';
      if (mine.mission) {
        var m = byId(missions, mine.mission.id);
        html += '<p>Misi berjalan: <strong>' + esc(m ? m.name : '') + '</strong> selesai dalam ' +
          dur((mine.mission.endsAt - Date.now()) / 1000) + '.</p>';
      } else {
        html += '<div class="grid">' + missions.map(function (m) {
          return '<div class="card"><h3>' + esc(m.name) + '</h3><p>' + esc(m.desc) + '</p>' +
            '<p><small>' + dur(m.durSec) + ' · Hadiah: ' + rewardText(m.reward) + '</small></p>' +
            '<button class="btn" data-act="org-mission" data-kind="' + kind + '" data-id="' + m.id + '">Ambil Misi</button></div>';
        }).join('') + '</div>';
      }
      if (isSect) html += sectLifePanel();
      if (!isSect) html += '<div class="btn-row"><button class="btn" data-act="donate-clan">Donasi 100 Batu Roh</button></div>' + clanDevPanel(current);
      html += '<div class="btn-row"><button class="btn btn-ghost" data-act="leave-org" data-kind="' + kind + '">Keluar ' + (isSect ? 'Sekte' : 'Klan') + '</button></div></section>';
    }
    var shown = isSect ? list.filter(function (o) {
      var tier = o.tier || Math.min(10, (o.reqRealmIdx || 0) + 1);
      return (filter.tier === 'all' || tier === Number(filter.tier)) &&
        (!filter.q || o.name.toLowerCase().includes(filter.q.toLowerCase()));
    }).slice(0, 60) : [];
    if (isSect) html += '<section class="panel"><h2>Daftar ' + (isSect ? 'Sekte' : 'Klan') + ' (' + list.length + ')</h2>' +
      '<div class="filter-row"><input id="org-q" type="search" placeholder="Cari nama..." value="' + esc(filter.q) + '">' +
      '<select id="org-tier"><option value="all">Semua tier</option>' +
      [1,2,3,4,5,6,7,8,9,10].map(function (t) {
        return '<option value="' + t + '"' + (String(filter.tier) === String(t) ? ' selected' : '') + '>Tier ' + t + '</option>';
      }).join('') + '</select></div>' +
      '<p><small>Menampilkan ' + shown.length + ' hasil. Pakai pencarian untuk mempersempit.</small></p><div class="grid">' +
      shown.map(function (o) {
        var locked = state.realmIdx < (o.reqRealmIdx || 0);
        return '<div class="card org-card" style="--accent:' + esc(o.color || '#c9a227') + '"><h3>' + esc(o.name) + '</h3>' +
          '<p>' + esc(o.desc || o.philosophy || '') + '</p>' +
          '<p><small>' + esc(isSect ? ('Pemimpin: ' + o.leader) : ('Patriark: ' + o.patriarch + ' · ' + fmt(o.members) + ' anggota')) +
          ' · Spesialisasi: ' + esc(o.specialty) + '<br>Syarat: ' + esc(D.REALMS[o.reqRealmIdx || 0].name) + '</small></p>' +
          (mine.id === o.id ? '<span class="badge">Organisasimu</span>' :
            '<button class="btn" data-act="join-org" data-kind="' + kind + '" data-id="' + o.id + '" ' + (locked ? 'disabled' : '') + '>Bergabung</button>') +
          '</div>';
      }).join('') + '</div></section>';
    return html;
  }

  /* ---------------- DWELLING ---------------- */
  function pageDwelling() {
    var facs = D.FACILITIES.map(function (f) {
      var lv = state.facilities[f.id] || 0;
      var cost = {};
      Object.keys(f.baseCost || {}).forEach(function (k) { cost[k] = Math.ceil(f.baseCost[k] * Math.pow(f.growth || 1.6, lv)); });
      var fart = ({'cultivation-chamber':'facility-chamber','alchemy-room':'alchemy','blacksmith-workshop':'forge','spiritual-garden':'facility-garden','library':'facility-library','beast-sanctuary':'facility-beast','meditation-pavilion':'facility-meditation','storage':'facility-storage','formation-hall':'facility-formation','apprentice-residence':'facility-apprentice'}[f.id] || 'dwelling');
      return '<div class="card"><img class="portrait" loading="lazy" alt="" src="assets/art/' + fart + '.jpg" onerror="this.style.display=&quot;none&quot;"><h3>' + esc(f.name) + ' <span class="badge">Lv.' + lv + '</span></h3><p>' + esc(f.desc) + '</p>' +
        '<button class="btn" data-act="upgrade-facility" data-id="' + f.id + '">' + (lv ? 'Naikkan' : 'Bangun') + ' · ' + costText(cost) + '</button></div>';
    }).join('');
    var jobs = [['wood', 'Kayu'], ['iron', 'Besi'], ['food', 'Makanan'], ['spiritHerb', 'Kebun Roh'],
      ['alchemy', 'Bantu Alchemy'], ['forge', 'Bantu Tempa'], ['guard', 'Jaga Kediaman'], ['spiritStone', 'Batu Roh']];
    var apps = state.apprentices.map(function (a) {
      var root = byId(D.ROOTS, a.rootId);
      return '<div class="card"><h3>' + esc(a.name) + ' <span class="badge">Lv.' + a.level + (a.promoted ? ' · Murid Inti' : '') + '</span></h3>' +
        '<p><small>Potensi ' + a.potential + ' · ' + esc(root ? root.name : '') + ' · Skill ' + esc(a.skill) +
        ' · Loyalitas ' + a.loyalty + '% · Produktivitas ' + fmt(POE.apprenticeRate ? POE.apprenticeRate(state, a) : a.level) + '/jam</small></p>' +
        '<div class="filter-row"><select data-job-for="' + a.id + '">' +
        jobs.map(function (j) { return '<option value="' + j[0] + '"' + (a.job === j[0] ? ' selected' : '') + '>' + j[1] + '</option>'; }).join('') +
        '</select></div><div class="btn-row">' +
        '<button class="btn btn-small" data-act="train-apprentice" data-id="' + a.id + '">Latih</button>' +
        (a.promoted ? '' : '<button class="btn btn-small btn-gold" data-act="promote-apprentice" data-id="' + a.id + '">Promosi Murid Inti</button>') +
        '</div></div>';
    }).join('');
    var resRows = D.RESOURCES.map(function (r) {
      return '<div class="list-row"><span><strong>' + esc(r.name) + '</strong><br><small>' + esc(r.desc) + '</small></span><strong>' + fmt(state.resources[r.id] || 0) + '</strong></div>';
    }).join('');
    return '<section class="hero panel"><canvas class="hero-canvas" width="960" height="360"></canvas>' +
      '<div class="hero-overlay"><h1 class="page-title">Kediaman</h1><p>Gunung rohmu sendiri: fasilitas, murid, dan produksi yang berjalan bahkan saat kamu offline.</p></div></section>' +
      '<section class="panel"><h2>Fasilitas</h2><div class="grid">' + facs + '</div></section>' +
      '<section class="panel"><h2>Murid (' + state.apprentices.length + ')</h2>' +
      '<div class="btn-row"><button class="btn btn-gold" data-act="recruit-apprentice">Rekrut Murid</button></div>' +
      '<div class="grid">' + (apps || '<p>Belum ada murid. Rekrut murid pertama untuk mulai produksi otomatis.</p>') + '</div></section>' +
      '<section class="panel"><h2>Sumber Daya</h2>' + resRows +
      '<div class="btn-row"><button class="btn" data-act="upgrade-storage">Perbesar Penyimpanan (Lv.' + state.storageLevel + ')</button>' +
      '<button class="btn btn-ghost" data-act="exchange">Tukar Mata Uang</button></div></section>';
  }

  /* ---------------- INVENTORY & EQUIPMENT ---------------- */
  function pageInventory() {
    var types = [['all', 'Semua'], ['pill', 'Pil'], ['material', 'Material'], ['consumable', 'Konsumsi'],
      ['book', 'Buku'], ['treasure', 'Harta'], ['egg', 'Telur'], ['token', 'Token']];
    var owned = D.ITEMS.filter(function (i) { return (state.inventory[i.id] || 0) > 0 && (bagFilter === 'all' || i.type === bagFilter); });
    var items = owned.map(function (i) {
      var icon = ({pill:'icon-pill',material:'icon-herb',consumable:'icon-pill',book:'icon-book',treasure:'icon-chest',egg:'icon-egg',token:'icon-ring'}[i.type] || 'icon-chest');
      return '<div class="card rarity-' + i.rarity + '"><img class="item-icon" loading="lazy" alt="" src="assets/art/' + icon + '.jpg" onerror="this.style.display=&quot;none&quot;"><h3>' + esc(i.name) + ' <span class="badge">x' + state.inventory[i.id] + '</span></h3>' +
        '<p>' + esc(i.desc) + '</p><p><small>' + esc(i.type) + ' · ' + esc(i.rarity) + ' · Jual ' + fmt(i.sellPrice || 0) + ' Batu Roh</small></p>' +
        '<div class="btn-row">' +
        (i.effect && Object.keys(i.effect).length ? '<button class="btn btn-small" data-act="use-item" data-id="' + i.id + '">Pakai</button>' : '') +
        '<button class="btn btn-small btn-ghost" data-act="sell-item" data-id="' + i.id + '">Jual 1</button></div></div>';
    }).join('');
    var slots = ['sword', 'spear', 'saber', 'staff', 'armor', 'helmet', 'boots', 'ring', 'necklace', 'bracelet', 'artifact'];
    var equipHtml = slots.map(function (slot) {
      var id = state.equipment.equipped[slot];
      var e = id ? byId(D.EQUIPMENT, id) : null;
      var own = e ? state.equipment.owned[id] : null;
      return '<div class="list-row"><span><strong>' + slot + '</strong>: ' + (e ? esc(e.name) + ' +' + (own.enhance || 0) : '<em>kosong</em>') + '</span></div>';
    }).join('');
    var ownedEquip = D.EQUIPMENT.filter(function (e) { return state.equipment.owned[e.id]; }).map(function (e) {
      var own = state.equipment.owned[e.id];
      var equipped = state.equipment.equipped[e.slot] === e.id;
      var eicon = ({sword:'icon-sword',spear:'icon-sword',saber:'icon-sword',staff:'icon-book',armor:'icon-armor',helmet:'icon-armor',boots:'icon-armor',ring:'icon-ring',necklace:'icon-ring',bracelet:'icon-ring',artifact:'icon-chest'}[e.slot] || 'icon-sword');
      return '<div class="card rarity-' + e.rarity + '"><img class="item-icon" loading="lazy" alt="" src="assets/art/' + eicon + '.jpg" onerror="this.style.display=&quot;none&quot;"><h3>' + esc(e.name) + ' +' + (own.enhance || 0) + '</h3><p>' + esc(e.desc) + '</p>' +
        '<p><small>' + Object.keys(e.stats).map(function (k) { return k + ' ' + e.stats[k]; }).join(' · ') +
        ' · Refine ' + (own.refine || 0) + ' · Enchant ' + (own.enchant || 0) + '</small></p>' +
        '<div class="btn-row">' +
        (equipped ? '<span class="badge">Dipakai</span>' : '<button class="btn btn-small" data-act="equip-item" data-id="' + e.id + '">Pakai</button>') +
        '<button class="btn btn-small" data-act="enhance" data-id="' + e.id + '">Enhance</button>' +
        '<button class="btn btn-small" data-act="refine" data-id="' + e.id + '">Refine</button>' +
        '<button class="btn btn-small" data-act="enchant" data-id="' + e.id + '">Enchant</button></div></div>';
    }).join('');
    var sets = (D.EQUIP_SETS || []).map(function (s) {
      var have = s.pieces.filter(function (id) { return state.equipment.owned[id]; }).length;
      return '<div class="list-row"><span><strong>' + esc(s.name) + '</strong> (' + have + '/' + s.pieces.length + ')</span><span>' + esc(s.desc || '') + '</span></div>';
    }).join('');
    return '<section class="hero panel" style="background-image:url(assets/art/inventory.jpg);background-position:center 30%"><div class="hero-overlay"><h1 class="page-title">Tas & Perlengkapan</h1></div></section><section class="panel">' +
      '<p>' + D.ITEMS.length + ' jenis item di dunia · kamu memiliki ' + owned.length + ' jenis saat ini.</p>' +
      '<div class="tabs">' + types.map(function (t) {
        return '<button class="btn btn-small' + (bagFilter === t[0] ? ' btn-gold' : '') + '" data-bag="' + t[0] + '">' + t[1] + '</button>';
      }).join('') + '</div><div class="grid">' + (items || '<p>Tas kosong di kategori ini. Jelajah, buat pil, atau beli di market.</p>') + '</div></section>' +
      '<section class="panel"><h2>Terpasang</h2>' + equipHtml + '</section>' +
      '<section class="panel"><h2>Koleksi Equipment</h2><div class="grid">' + (ownedEquip || '<p>Belum punya equipment. Tempa di Blacksmith.</p>') + '</div>' +
      '<h3>Set Equipment</h3>' + sets + '</section>';
  }

  /* ---------------- ALCHEMY & BLACKSMITH ---------------- */
  function queueText(q, list, key) {
    if (!q) return '<p>Tungku kosong. Pilih resep di bawah.</p>';
    var r = byId(list, q[key]);
    return '<p>Sedang membuat <strong>' + esc(r ? r.name : '') + '</strong> — selesai dalam ' +
      dur((q.endsAt - Date.now()) / 1000) + '.</p>' + bar(1 - (q.endsAt - Date.now()) / ((r.timeSec || 60) * 1000), 1, 'fire');
  }
  function pageAlchemy() {
    var recipes = D.RECIPES.map(function (r) {
      var locked = state.realmIdx < r.reqRealmIdx;
      var ing = Object.keys(r.ingredients).map(function (k) {
        return '<span class="' + ((state.resources[k] || 0) >= r.ingredients[k] ? 'ok' : 'lack') + '">' +
          esc(resName(k)) + ' ' + fmt(r.ingredients[k]) + '</span>';
      }).join(' · ');
      return '<div class="card"><h3>' + esc(r.name) + '</h3><p>' + esc(r.desc) + '</p>' +
        '<p><small>Bahan: ' + ing + '<br>' + dur(r.timeSec) + ' · Sukses ' + Math.round(r.success * 100) +
        '% · Syarat ' + esc(D.REALMS[r.reqRealmIdx].name) + ' · Punya pil: ' + (state.inventory[r.pillItemId] || 0) + '</small></p>' +
        '<button class="btn" data-act="start-alchemy" data-id="' + r.id + '" ' + (locked || state.alchemy.queue ? 'disabled' : '') + '>Racik Pil</button></div>';
    }).join('');
    return '<section class="hero panel"><canvas class="hero-canvas" width="960" height="360"></canvas>' +
      '<div class="hero-overlay"><h1 class="page-title">Alchemy</h1><p>Level alchemy ' + state.alchemy.level +
      ' · Kualitas pil: Inferior, Normal, Superior, Perfect, Divine.</p>' + queueText(state.alchemy.queue, D.RECIPES, 'recipeId') + '</div></section>' +
      '<section class="panel"><h2>Resep Pil (' + D.RECIPES.length + ')</h2><div class="grid">' + recipes + '</div></section>';
  }
  function pageBlacksmith() {
    var list = D.EQUIPMENT.map(function (e) {
      var locked = state.realmIdx < e.reqRealmIdx;
      var ing = e.craft && e.craft.ingredients ? Object.keys(e.craft.ingredients).map(function (k) {
        return '<span class="' + ((state.resources[k] || 0) >= e.craft.ingredients[k] ? 'ok' : 'lack') + '">' +
          esc(resName(k)) + ' ' + fmt(e.craft.ingredients[k]) + '</span>';
      }).join(' · ') : '';
      var eicon = ({sword:'icon-sword',spear:'icon-sword',saber:'icon-sword',staff:'icon-book',armor:'icon-armor',helmet:'icon-armor',boots:'icon-armor',ring:'icon-ring',necklace:'icon-ring',bracelet:'icon-ring',artifact:'icon-chest'}[e.slot] || 'icon-sword');
      return '<div class="card rarity-' + e.rarity + '"><img class="item-icon" loading="lazy" alt="" src="assets/art/' + eicon + '.jpg" onerror="this.style.display=&quot;none&quot;"><h3>' + esc(e.name) + '</h3><p>' + esc(e.desc) + '</p>' +
        '<p><small>' + esc(e.slot) + ' · ' + esc(e.rarity) + ' · ' +
        Object.keys(e.stats).map(function (k) { return k + ' ' + e.stats[k]; }).join(' · ') +
        '<br>Bahan: ' + ing + ' · ' + dur(e.craft ? e.craft.timeSec : 60) + ' · Syarat ' + esc(D.REALMS[e.reqRealmIdx].name) + '</small></p>' +
        '<button class="btn" data-act="start-craft" data-id="' + e.id + '" ' + (locked || state.blacksmith.queue ? 'disabled' : '') + '>Tempa</button></div>';
    }).join('');
    return '<section class="hero panel"><canvas class="hero-canvas" width="960" height="360"></canvas>' +
      '<div class="hero-overlay"><h1 class="page-title">Blacksmith</h1><p>Level tempa ' + state.blacksmith.level +
      ' · Craft, enhance, refine, enchant, dan kumpulkan set.</p>' + queueText(state.blacksmith.queue, D.EQUIPMENT, 'equipId') + '</div></section>' +
      '<section class="panel"><h2>Blueprint (' + D.EQUIPMENT.length + ')</h2><div class="grid">' + list + '</div></section>';
  }

  /* ---------------- EXPLORE & COMBAT ---------------- */

  var pendingJourney = null;
  function journeyPanel() {
    return '<section class="panel"><img class="portrait" alt="" src="assets/art/journey-caravan.jpg"><h2>Perjalanan & Percakapan</h2>' +
      '<p>Ribuan kejadian perjalanan, percakapan, dan peristiwa dunia menanti — hampir tidak pernah sama.</p>' +
      '<div class="btn-row"><button class="btn btn-gold" data-act="journey">Mulai Perjalanan Acak</button>' +
      '<button class="btn" data-act="converse">Ngobrol dengan Seseorang</button>' +
      '<button class="btn" data-act="world-event">Peristiwa Dunia</button></div></section>';
  }
  function showJourneyEvent(ev) {
    pendingJourney = ev;
    modal('<h2>' + esc(ev.title) + '</h2><p>' + esc(ev.text) + '</p><div class="btn-row">' +
      ev.choices.map(function (c, i) { return '<button class="btn" data-act="journey-choice" data-id="' + i + '">' + esc(c.label) + '</button>'; }).join('') + '</div>');
  }
  function pageExplore() {
    if (battle && !battle.over) return battleHtml();
    var sel = regionSel ? byId(D.REGIONS, regionSel) : D.REGIONS[Math.min(state.realmIdx, D.REGIONS.length - 1)];
    var cards = D.REGIONS.map(function (r) {
      var locked = state.realmIdx < r.reqRealmIdx;
      return '<button class="card region-card' + (sel.id === r.id ? ' selected' : '') + '" data-region="' + r.id + '" title="' + (locked ? 'Terkunci: syarat ' + esc(D.REALMS[r.reqRealmIdx].name) : 'Klik untuk memilih ' + esc(r.name)) + '" aria-pressed="' + (sel.id === r.id) + '" style="cursor:' + (locked ? 'not-allowed' : 'pointer') + '" ' + (locked ? 'disabled' : '') + '>' +
        '<img class="region-thumb" loading="lazy" alt="" src="assets/art/' + ({salju:'region-frozen',gurun:'region-desert',padang:'region-padang','lembah-merah':'region-abyss',jurang:'region-abyss',surga:'home','surga-tinggi':'tribulation',desa:'region-desa',gunung:'region-gunung',reruntuhan:'region-reruntuhan',danau:'region-danau',rawa:'region-rawa',pulau:'region-pulau',lembah:'region-lembah'}[r.biome] || 'region-forest') + '.jpg">' +
        '<strong>' + esc(r.name) + '</strong><span><small>' + (locked ? 'Syarat ' + esc(D.REALMS[r.reqRealmIdx].name) : 'Ancaman ' + r.threat) + '</small></span></button>';
    }).join('');
    var monsters = (sel.monsters || []).map(function (id) { return byId(D.MONSTERS, id); }).filter(Boolean);
    var exp = state.exploration;
    var art = ({salju:'region-frozen',gurun:'region-desert',padang:'region-padang','lembah-merah':'region-abyss',jurang:'region-abyss',surga:'home','surga-tinggi':'tribulation',desa:'region-desa',gunung:'region-gunung',reruntuhan:'region-reruntuhan',danau:'region-danau',rawa:'region-rawa',pulau:'region-pulau',lembah:'region-lembah'}[sel.biome] || 'region-forest');
    return '<section class="hero panel" style="background-image:url(assets/art/' + art + '.jpg)"><canvas class="hero-canvas" width="960" height="420"></canvas>' +
      '<div class="hero-overlay"><h1 class="page-title">' + esc(sel.name) + '</h1><p>' + esc(sel.desc) + '</p>' +
      '<p><small>Ancaman ' + sel.threat + ' · Sumber: ' + (sel.resources || []).map(resName).join(', ') +
      (sel.secret ? ' · Ada area rahasia' : '') + '</small></p>' +
      (exp ? '<p>Eksplorasi berjalan, selesai dalam ' + dur((exp.endsAt - Date.now()) / 1000) + '.</p>' :
        '<div class="btn-row">' +
        '<button class="btn" data-act="explore" data-mode="short">Singkat (2 mnt)</button>' +
        '<button class="btn" data-act="explore" data-mode="normal">Normal (10 mnt)</button>' +
        '<button class="btn btn-gold" data-act="explore" data-mode="deep">Mendalam (30 mnt)</button></div>') +
      '</div></section>' +
      '<section class="panel"><h2>Monster di ' + esc(sel.name) + '</h2><div class="grid">' +
      monsters.map(function (m) {
        return '<div class="card"><h3>' + esc(m.name) + ' <span class="badge">' + esc(m.tier) + '</span></h3><p>' + esc(m.desc) + '</p>' +
          '<p><small>HP ' + fmt(m.stats.hp) + ' · ATK ' + fmt(m.stats.atk) + ' · DEF ' + fmt(m.stats.def) + ' · Kalah ' + (state.kills[m.id] || 0) + 'x</small></p>' +
          '<button class="btn" data-act="fight" data-id="' + m.id + '">Lawan</button></div>';
      }).join('') + '</div>' +
      '<div class="btn-row"><button class="btn btn-gold" data-act="arena">Arena Kultivator</button>' +
      '<button class="btn btn-danger" data-act="world-boss">World Boss</button></div></section>' +
      journeyPanel() + '<section class="panel"><h2>50 Wilayah Dunia</h2><div class="grid region-grid">' + cards + '</div></section>';
  }
  function battleHtml() {
    var p = battle.player, e = battle.enemy;
    var skills = state.skills.equipped.map(function (id) {
      var s = byId(D.SKILLS, id); if (!s) return '';
      var cd = battle.cooldowns[id] || 0;
      return '<button class="btn" data-act="battle" data-id="skill:' + id + '" ' + (cd > 0 ? 'disabled' : '') + '>' +
        esc(s.name) + (cd > 0 ? ' (' + cd + ')' : '') + '</button>';
    }).join('');
    var eart = e.tier === 'worldBoss' || e.tier === 'boss' ? 'boss-kaisar' : (/ular|naga/i.test(e.name) ? 'monster-ular-petir' : (/golem|kristal|batu/i.test(e.name) ? 'monster-golem-kristal' : (/serigala|rubah/i.test(e.name) ? 'monster-serigala-bulan' : 'arena')));
    var hitCls = battle.justHit ? ' enemy-hit' : ' enemy-idle';
    var dmgHtml = battle.lastDmg > 0
      ? '<div class="dmg-float' + (battle.lastCrit ? ' crit' : '') + '" style="left:52%;top:26%">-' + fmt(battle.lastDmg) + (battle.lastCrit ? ' KRITIS!' : '') + '</div>'
      : '';
    return '<section class="hero panel' + hitCls + '" style="background-image:url(assets/art/' + eart + '.jpg)"><canvas class="hero-canvas" width="960" height="420"></canvas>' + dmgHtml +
      '<div class="hero-overlay"><h1 class="page-title">' + esc(e.name) + '</h1>' +
      '<p>Musuh HP <strong>' + fmt(Math.max(0, e.hp)) + '</strong> / ' + fmt(e.maxHp) + '</p>' + bar(e.hp, e.maxHp, 'hp') +
      '<p>' + esc(state.name) + ' HP <strong>' + fmt(Math.max(0, p.hp)) + '</strong> / ' + fmt(p.maxHp) + ' · Energi ' + fmt(p.energy) + '</p>' + bar(p.hp, p.maxHp, 'qi') +
      '<div class="btn-row"><button class="btn btn-gold" data-act="battle" data-id="attack">Serang</button>' + skills +
      '<button class="btn" data-act="battle" data-id="defend">Bertahan</button>' +
      '<button class="btn" data-act="battle" data-id="pill">Minum Pil</button>' +
      '<button class="btn btn-ghost" data-act="battle" data-id="flee">Kabur</button></div></div></section>' +
      '<section class="panel"><h2>Catatan Pertarungan</h2>' +
      battle.log.slice(-12).reverse().map(function (l) { return '<div class="list-row"><span>' + esc(l) + '</span></div>'; }).join('') + '</section>';
  }

  /* ---------------- COMPANION & BEAST ---------------- */
  var AFFINITY = ['Stranger', 'Acquaintance', 'Friend', 'Close Friend', 'Trusted Companion', 'Soulbound'];
  function pageCompanion() {
    var cards = D.COMPANIONS.map(function (c) {
      var rel = state.companions[c.id] || { affinity: 0, stage: 0, talks: 0 };
      var stage = Math.min(AFFINITY.length - 1, Math.floor(rel.affinity / 100));
      var locked = state.realmIdx < (c.reqRealmIdx != null ? c.reqRealmIdx : (c.realmIdx || 0));
      return '<div class="card companion-card"><img class="portrait" loading="lazy" alt="' + esc(c.name) + '" title="' + (locked ? 'Belum bisa ditemui' : 'Klik untuk berbicara dengan ' + esc(c.name)) + '"' + (locked ? '' : ' data-act="talk" data-id="' + c.id + '" style="cursor:pointer"') + ' src="assets/art/comp-' + c.id.replace('companion-','') + '.jpg" onerror="this.onerror=null;this.src=&quot;assets/art/companion.jpg&quot;">' +
        '<h3>' + esc(c.name) + '</h3><p><em>' + esc(c.title) + '</em></p><p>' + esc(c.personality) + '</p>' +
        '<p><small>' + esc(c.background) + '</small></p>' +
        '<p>Hubungan: <strong>' + AFFINITY[stage] + '</strong> (' + rel.affinity + ')</p>' + bar(rel.affinity % 100, 100, 'love') +
        (locked ? '<p><small>Bertemu mulai ' + esc(D.REALMS[c.reqRealmIdx != null ? c.reqRealmIdx : (c.realmIdx || 0)].name) + '.</small></p>' :
          '<div class="btn-row"><button class="btn btn-small" data-act="talk" data-id="' + c.id + '">Berbicara</button>' +
          '<button class="btn btn-small btn-gold" data-act="gift" data-id="' + c.id + '">Beri Hadiah</button></div>') +
        '</div>';
    }).join('');
    var npcList = POE.World && POE.World.livingNpcs ? POE.World.livingNpcs(state) : D.NPCS;
    var npcs = npcList.map(function (n) {
      return '<div class="list-row"><img class="npc-thumb" loading="lazy" alt="" src="assets/art/' + ({'npc-wang-weiye':'npc-pak-wiryo','npc-liu-suyin':'npc-healer','npc-lao-xuanji':'npc-hermit','npc-liang-shangren':'npc-pedagang-liang','npc-jian-wuji':'npc-tetua-sekte','npc-mei-yaolan':'npc-nenek-sari','npc-lie-shanhu':'origin-hunter','npc-feng-danqing':'npc-alkemis-feng','npc-tie-huoyan':'npc-pandai-besi-bara','npc-tian-menjiang':'heaven-general','npc-xue-yuehou':'npc-demon-queen','npc-lian-seng':'npc-biksu-teratai','npc-xing-yunzi':'npc-peramal-bintang','npc-ma-xingyun':'npc-merchant2','npc-zhen-fashi':'facility-formation','npc-shou-yelan':'beast-train2','npc-yun-xiaoxian':'heaven-fairy','npc-shu-wenlan':'icon-book','npc-cha-guilan':'talk-tea','npc-qi-tianyou':'npc-wandering-swordsman','npc-alkemis-tua-feng':'npc-alkemis-feng','npc-tetua-sekte-pedang':'npc-tetua-sekte','npc-ratu-bulan-darah':'npc-blood-queen','npc-kakek-tua-misterius':'npc-hermit'}[n.id] || 'npc-hermit') + '.jpg" onerror="this.onerror=null;this.src=&quot;assets/art/npc-hermit.jpg&quot;"><span><strong>' + esc(n.name) + '</strong> · ' + esc(n.role) + (n.gen && n.gen > 1 ? ' <span class="badge">gen-' + n.gen + '</span>' : '') + '<br><small>' + esc(n.desc || n.background || '') + '</small></span>' +
        '<button class="btn btn-small btn-ghost" data-act="npc" data-id="' + n.id + '">Sapa</button></div>';
    }).join('');
    return '<section class="panel"><h1 class="page-title">Companion</h1><p>Berbicara, beri hadiah kesukaan, dan buka cerita mereka sampai Soulbound.</p>' +
      '<div class="grid">' + cards + '</div></section>' +
      '<section class="panel"><h2>Orang-orang Dunia</h2>' + npcs + '</section>';
  }
  function pageBeast() {
    var mine = state.beasts.map(function (b, idx) {
      var def = byId(D.BEASTS, b.beastId);
      return '<div class="card"><img class="portrait" loading="lazy" alt="' + esc(def.name) + '" title="Klik untuk melatih ' + esc(def.name) + '" data-act="train-beast" data-id="' + def.id + '" style="cursor:pointer" src="assets/art/beast-' + ({'phoenix-vermilion':'phoenix'}[def.id] || def.id) + '.jpg" onerror="this.onerror=null;this.src=&quot;assets/art/beast.jpg&quot;">' +
        '<h3>' + esc(def.evolutions[Math.min(b.stage, def.evolutions.length - 1)]) + ' <span class="badge">Lv.' + b.level + '</span></h3>' +
        '<p>' + esc(def.desc) + '</p><p><small>' + esc(def.grade) + ' · ' + esc(def.element) + ' · Loyalitas ' + b.loyalty +
        '% · Skill: ' + def.skills.join(', ') + (b.active ? ' · AKTIF membantu tempur & jelajah' : '') + '</small></p>' +
        '<div class="btn-row"><button class="btn btn-small" data-act="feed-beast" data-id="' + def.id + '">Beri Makan</button>' +
        '<button class="btn btn-small" data-act="train-beast" data-id="' + def.id + '">Latih</button>' +
        '<button class="btn btn-small" data-act="evolve-beast" data-id="' + def.id + '">Evolusi</button>' +
        (b.active ? '' : '<button class="btn btn-small btn-gold" data-act="active-beast" data-id="' + def.id + '">Jadikan Aktif</button>') +
        '</div></div>';
    }).join('');
    var eggs = D.ITEMS.filter(function (i) { return i.type === 'egg' && (state.inventory[i.id] || 0) > 0; }).map(function (i) {
      return '<div class="list-row"><span><strong>' + esc(i.name) + '</strong> x' + state.inventory[i.id] + '</span>' +
        '<button class="btn btn-small" data-act="hatch" data-id="' + i.id + '">Tetaskan</button></div>';
    }).join('');
    var catalog = D.BEASTS.map(function (b) {
      return '<div class="card"><img class="portrait" loading="lazy" alt="" src="assets/art/beast-' + b.id + '.jpg" onerror="this.onerror=null;this.src=&quot;assets/art/beast.jpg&quot;"><h3>' + esc(b.name) + '</h3><p>' + esc(b.desc) + '</p><p><small>' + esc(b.grade) + ' · ' + esc(b.element) +
        ' · Evolusi: ' + b.evolutions.join(' → ') + '</small></p></div>';
    }).join('');
    return '<section class="hero panel"><canvas class="hero-canvas" width="960" height="340"></canvas>' +
      '<div class="hero-overlay"><h1 class="page-title">Spiritual Beast</h1><p>Beast aktif membantumu bertarung dan menjelajah.</p></div></section>' +
      '<section class="panel"><h2>Beast Milikmu (' + state.beasts.length + ')</h2><div class="grid">' +
      (mine || '<p>Belum punya beast. Tetaskan telur dari eksplorasi atau top up.</p>') + '</div>' +
      (eggs ? '<h3>Telur di Tas</h3>' + eggs : '') + '</section>' +
      '<section class="panel"><h2>Katalog Beast</h2><div class="grid">' + catalog + '</div></section>';
  }

  /* ---------------- MARKET ---------------- */
  function pageMarket() {
    var today = new Date().toDateString();
    var stock = POE.marketStock ? POE.marketStock(state) : {};
    var goods = D.ITEMS.filter(function (i) { return i.buyPrice; }).slice(0, 120).map(function (i) {
      var left = stock[i.id] == null ? 5 : stock[i.id];
      var icon = ({pill:'icon-pill',material:'icon-herb',consumable:'icon-pill',book:'icon-book',treasure:'icon-chest',egg:'icon-egg',token:'icon-ring'}[i.type] || 'icon-chest');
      return '<div class="card rarity-' + i.rarity + '"><img class="item-icon" loading="lazy" alt="" src="assets/art/' + icon + '.jpg" onerror="this.style.display=&quot;none&quot;"><h3>' + esc(i.name) + '</h3><p>' + esc(i.desc) + '</p>' +
        '<p><small>Harga ' + fmt(i.buyPrice) + ' Batu Roh · Stok hari ini ' + left + ' · Punya ' + (state.inventory[i.id] || 0) + '</small></p>' +
        '<div class="btn-row"><button class="btn btn-small" data-act="buy-item" data-id="' + i.id + '" ' + (left <= 0 ? 'disabled' : '') + '>Beli</button>' +
        '<button class="btn btn-small btn-ghost" data-act="sell-item" data-id="' + i.id + '">Jual (' + fmt(i.sellPrice || 0) + ')</button></div></div>';
    }).join('');
    return '<section class="hero panel"><canvas class="hero-canvas" width="960" height="340"></canvas>' +
      '<div class="hero-overlay"><h1 class="page-title">Market</h1><p>Lentera pasar kultivator. Stok terbatas dan berganti tiap hari; harga mengikuti kelangkaan.</p></div></section>' +
      '<section class="panel"><h2>Dagangan Hari Ini</h2><div class="grid">' + goods + '</div></section>';
  }

  /* ---------------- QUEST ---------------- */
  function questRow(q) {
    var done = state.quests.done[q.id];
    var prog = POE.questProgress ? POE.questProgress(state, q) : 0;
    var target = q.objective && q.objective.count ? q.objective.count : 1;
    var ready = !done && prog >= target;
    return '<div class="list-row"><span><strong>' + esc(q.name) + '</strong> <span class="badge">' + esc(q.type) + '</span><br>' +
      '<small>' + esc(q.desc) + '<br>Progres ' + fmt(Math.min(prog, target)) + '/' + fmt(target) + ' · Hadiah: ' + rewardText(q.reward) + '</small></span>' +
      (done ? '<span class="badge">Selesai</span>' :
        '<button class="btn btn-small" data-act="claim-quest" data-id="' + q.id + '" ' + (ready ? '' : 'disabled') + '>Klaim</button>') + '</div>';
  }
  function pageQuest() {
    var story = D.STORY.map(function (s) {
      var open = state.realmIdx >= s.reqRealmIdx;
      return '<div class="list-row"><span><strong>' + esc(s.title) + '</strong><br><small>' +
        (open ? esc(s.text) : 'Terbuka di realm ' + esc(D.REALMS[s.reqRealmIdx].name) + '.') + '</small></span></div>';
    }).join('');
    var ach = D.ACHIEVEMENTS.map(function (a) {
      var got = state.achievements[a.id];
      return '<div class="list-row"><span><strong>' + esc(a.name) + '</strong><br><small>' + esc(a.desc) + '</small></span>' +
        '<span class="badge' + (got ? '' : ' muted') + '">' + (got ? 'Terbuka' : 'Terkunci') + '</span></div>';
    }).join('');
    return '<section class="panel"><h1 class="page-title">Quest & Cerita</h1></section>' + dailyPanel() +
      '<section class="panel">' +
      '<h2>Cerita Utama</h2>' + story + '</section>' +
      '<section class="panel"><h2>Quest (' + D.QUESTS.length + ')</h2>' + D.QUESTS.map(questRow).join('') + '</section>' +
      '<section class="panel"><h2>Pencapaian (' + Object.keys(state.achievements).length + '/' + D.ACHIEVEMENTS.length + ')</h2>' + ach + '</section>';
  }

  /* ---------------- TOP UP & ADMIN ---------------- */
  function bundleContents(b) {
    var parts = [];
    var c = b.contents || {};
    if (c.resources) Object.keys(c.resources).forEach(function (k) { if (c.resources[k] > 0) parts.push(resName(k) + ' ' + fmt(c.resources[k])); });
    if (c.items) Object.keys(c.items).forEach(function (k) { if (c.items[k] > 0) parts.push(itemName(k) + ' x' + c.items[k]); });
    if (c.buffs) c.buffs.forEach(function (b) { parts.push('Buff ' + b.kind + ' x' + b.mult + ' selama ' + Math.round(b.durSec / 3600) + ' jam'); });
    if (c.titles) c.titles.forEach(function (tid) { var tt = byId(D.TITLES, tid); if (tt) parts.push('Gelar ' + tt.name); });
    if (c.permMult) parts.push('Pengganda permanen x' + c.permMult);
    if (c.offlineCapHours) parts.push('Batas offline ' + c.offlineCapHours + ' jam');
    if (c.mult) Object.keys(c.mult).forEach(function (k) { parts.push('Pengganda ' + k + ' +' + Math.round(c.mult[k] * 100) + '% permanen'); });
    if (c.titleId) { var t = byId(D.TITLES, c.titleId); if (t) parts.push('Gelar ' + t.name); }
    if (c.offlineHours) parts.push('Batas offline +' + c.offlineHours + ' jam');
    if (c.timeSkipHours) parts.push('Percepatan waktu ' + c.timeSkipHours + ' jam');
    return parts.join(' · ');
  }
  function pageTopup() {
    var cards = D.BUNDLES.map(function (b) {
      var owned = !!((state.topupOwned && state.topupOwned[b.id]) || (state.bundlesOwned || []).includes(b.id));
      return '<div class="card bundle-card' + (b.highlight ? ' highlight' : '') + '"><h3>' + esc(b.name) + '</h3>' +
        '<div class="bundle-price">Rp' + Number(b.priceIDR).toLocaleString('id-ID') + '</div>' +
        '<p>' + esc(b.desc) + '</p><p><small>' + esc(bundleContents(b)) + '</small></p>' +
        (owned && b.once ? '<span class="badge">Sudah dimiliki</span>' :
          '<a class="btn btn-gold" target="_blank" rel="noopener" href="' + POE.topupWhatsAppLink(state, b) + '">Beli via WhatsApp</a>') +
        (state.admin.unlocked ? '<button class="btn btn-small" data-act="admin-grant" data-id="' + b.id + '">Admin: Berikan</button>' : '') +
        '</div>';
    }).join('');
    var admin = state.admin.unlocked
      ? '<section class="panel"><h2>Menu Admin</h2><p>Login sebagai ' + esc(POE.ADMIN_EMAIL) + '. Berikan bundle sesudah pembayaran terkonfirmasi.</p>' +
        '<div class="filter-row"><select id="adm-res">' + D.RESOURCES.map(function (r) { return '<option value="' + r.id + '">' + esc(r.name) + '</option>'; }).join('') + '</select>' +
        '<input id="adm-res-qty" type="number" value="1000"><button class="btn" data-act="admin-resource">Berikan Resource</button></div>' +
        '<div class="filter-row"><input id="adm-item-q" type="search" placeholder="Cari item..."><select id="adm-item"></select>' +
        '<input id="adm-item-qty" type="number" value="1"><button class="btn" data-act="admin-item">Berikan Item</button></div>' +
        '<h3>Riwayat Pemberian (' + state.admin.grants.length + ')</h3>' +
        state.admin.grants.slice(-10).reverse().map(function (g) {
          return '<div class="list-row"><span>' + new Date(g.t).toLocaleString('id-ID') + ' — ' +
            esc(g.bundleId || g.resourceId || g.itemId || '') + (g.qty ? ' x' + g.qty : '') + '</span></div>';
        }).join('') +
        '<div class="btn-row"><button class="btn btn-ghost" data-act="admin-logout">Keluar Admin</button></div></section>'
      : '<section class="panel"><h2>Login Admin</h2><p>Khusus pengelola Corinth Interactive untuk memberikan bundle top up.</p>' +
        '<div class="filter-row"><input id="adm-email" type="email" placeholder="Email admin" autocomplete="username">' +
        '<input id="adm-pass" type="password" placeholder="Kata sandi" autocomplete="current-password">' +
        '<button class="btn" data-act="admin-login">Masuk</button></div></section>';
    return '<section class="hero panel"><canvas class="hero-canvas" width="960" height="340"></canvas>' +
      '<div class="hero-overlay"><h1 class="page-title">Top Up</h1><p>' + D.BUNDLES.length +
      ' bundle. Pembayaran manual lewat WhatsApp resmi Corinth Interactive; bundle diberikan admin sesudah pembayaran terkonfirmasi.</p></div></section>' +
      '<section class="panel"><div class="grid">' + cards + '</div></section>' + admin;
  }

  /* ---------------- KETENARAN & DUNIA ---------------- */
  function fameCard() {
    if (!POE.Fame) return '';
    var t = POE.Fame.tier(state);
    var kc = POE.Fame.knownCount(state);
    return '<button class="card quick" data-goto="character"><span class="quick-title">Nama Besar</span><strong>' +
      esc(t.name) + '</strong><span>Dikenal ' + kc.clans + ' klan · ' + kc.sects + ' sekte</span></button>';
  }
  function famePanel() {
    if (!POE.Fame) return '';
    POE.Fame.ensure(state);
    var t = POE.Fame.tier(state);
    var gossip = state.fame.gossip.slice(-6).reverse().map(function (g) {
      return '<div class="list-row"><span>' + esc(g.text) + '</span></div>';
    }).join('');
    var deeds = state.fame.deeds.slice(-6).reverse().map(function (d) {
      return '<div class="list-row"><span>' + esc(d.detail && d.detail.text ? d.detail.text : d.type) + '</span><strong>+' + d.points + '</strong></div>';
    }).join('');
    var inv = state.fame.invitations.slice(-5).map(function (iv) {
      var org = iv.orgKind === 'clan' ? byId(D.CLANS, iv.orgId) : byId(D.SECTS, iv.orgId);
      return org ? '<div class="list-row"><span>Undangan ' + (iv.orgKind === 'clan' ? 'klan' : 'sekte') + ' <strong>' + esc(org.name) + '</strong></span>' +
        '<button class="btn btn-small" data-goto="' + iv.orgKind + '">Lihat</button></div>' : '';
    }).join('');
    return '<section class="panel"><h2>Nama Besar & Gosip Dunia</h2>' +
      '<p>Tingkat: <strong>' + esc(t.name) + '</strong> · ' + fmt(state.fame.points) + ' poin ketenaran' +
      (t.next ? ' · Berikutnya ' + esc(t.next.name) + ' (' + fmt(t.next.points) + ')' : '') + '</p>' +
      (inv ? '<h3>Undangan Organisasi</h3>' + inv : '') +
      (deeds ? '<h3>Aksi Besar Terakhir</h3>' + deeds : '<p>Lakukan sesuatu yang besar — breakthrough, kalahkan boss, lewati tribulation — dan dunia akan membicarakan namamu.</p>') +
      (gossip ? '<h3>Gosip yang Beredar</h3>' + gossip : '') + '</section>';
  }
  function worldPanel() {
    if (!POE.World) return '';
    POE.World.ensure(state);
    var w = state.world;
    var ev = (w.events || []).slice(-6).reverse().map(function (e) {
      return '<div class="list-row"><span>' + esc(e.text) + '</span></div>';
    }).join('');
    var chron = (w.chronicle || []).slice(-4).reverse().map(function (e) {
      return '<div class="list-row"><span>' + esc(e.text) + '</span></div>';
    }).join('');
    return '<section class="panel"><h2>Dunia yang Hidup</h2><p>Hari ke-' + (w.dayCount || 1) + ' · Musim ' + esc(w.season || '-') +
      ' · Cuaca ' + esc(w.weather || '-') + '</p>' +
      (ev ? '<h3>Berita Dunia</h3>' + ev : '') +
      (chron ? '<h3>Kronik</h3>' + chron : '') + '</section>';
  }

  /* ---------------- DUNIA BUMI & SURGA ---------------- */
  function planeOf() { return state.plane === 'surga' ? 'surga' : 'bumi'; }
  function planePanel() {
    var plane = planeOf();
    var canAscend = state.realmIdx >= 10;
    var fam = state.familyEvent;
    var html = '<section class="panel"><img class="portrait" alt="" src="assets/art/' + (fam ? 'soul-projection' : plane === 'surga' ? 'plane-heaven' : 'plane-earth') + '.jpg"><h2>Dunia: ' + (plane === 'surga' ? 'Surga' : 'Bumi') + '</h2>';
    if (!canAscend) {
      html += '<p>Naik ke <strong>Immortal Ascension</strong> untuk membuka jalan antara Bumi dan Surga. Sekarang: ' + esc(D.REALMS[state.realmIdx].name) + '.</p>';
    } else if (plane === 'bumi') {
      html += '<p>Kau di Bumi. Gerbang langit terbuka bagimu — naik ke Surga untuk kultivasi qi surgawi (bonus laju), tapi <strong>turun kembali ke Bumi itu sulit</strong>: butuh Batu Roh besar dan menahan tekanan langit.</p>' +
        '<button class="btn btn-gold" data-act="ascend-plane">Naik ke Surga</button>';
    } else {
      var cost = 50000 * Math.pow(3, state.realmIdx - 10);
      html += '<p>Kau di <strong>Surga</strong> — qi surgawi mempercepat kultivasimu. Keluarga dan klanmu tetap di Bumi. Turun ke Bumi butuh <strong>' + fmt(cost) + ' Spirit Stone</strong> dan berisiko cedera tekanan langit.</p>' +
        '<button class="btn" data-act="descend-plane">Turun ke Bumi (' + fmt(cost) + ' Spirit Stone)</button>';
    }
    if (fam) {
      html += '<div class="list-row"><span><strong>Keluargamu di Bumi diganggu!</strong><br><small>' + esc(fam.text) + '</small></span></div>' +
        '<button class="btn btn-gold" data-act="soul-projection">Kirim Proyeksi Jiwa ke Bumi</button>';
    } else if (plane === 'surga') {
      html += '<p><small>Keluarga di Bumi aman. Bila mereka diganggu, kau bisa mengirim proyeksi jiwa tanpa turun dari Surga.</small></p>';
    }
    return html + '</section>';
  }

  function galleryPanel() {
    var arts = ['home','plane-heaven','soul-projection','sect','clan','dwelling-night','market-auction','alchemy-divine','forge-divine','beast-evolved-dragon','companion-festival','tribulation-lightning','heaven-palace','story-secret-realm','war-demon-invasion','dao-yin-yang','season-spring','region-sky-islands','topup-dragon-treasure','realm-emperor','journey-caravan','talk-tea','event-treasure-cave','rel-confess','power-domain','clan-wedding','heaven-garden','dao-creation','festival-sword','boss-sky-whale','season-winter','war-beast-tide','extra-a01','extra-a02','extra-a03','extra-a04','extra-a05','extra-a06','extra-a07','extra-a08','extra-b01','extra-b02','extra-b03','extra-b04','extra-b05','extra-b06','extra-b07','extra-b08','long-a01','long-a02','long-a03','long-a04','long-a05','long-a06','long-a07','long-a08','long-a09','long-a10','long-a11','long-a12','long-a13','long-a14','long-a15','long-a16','long-a17','long-a18','long-a19','long-a20','long-a21','long-a22','long-a23','long-a24','long-b01','long-b02','long-b03','long-b04','long-b05','long-b06','long-b07','long-b08','long-b09','long-b10','long-b11','long-b12','long-b13','long-b14','long-b15','long-b16','long-b17','long-b18','long-b19','long-b20','long-b21','long-b22','long-b23','long-b24','long-c01','long-c02','long-c03','long-c04','long-c05','long-c06','long-c07','long-c08','long-c09','long-c10','long-c11','long-c12','long-c13','long-c14','long-c15','long-c16','long-c17','long-c18','long-c19','long-c20','long-c21','long-c22','long-c23','long-c24','long-d01','long-d02','long-d03','long-d04','long-d05','long-d06','long-d07','long-d08','long-d09','long-d10','long-d11','long-d12','long-d13','long-d14','long-d15','long-d16','long-d17','long-d18','long-d19','long-d20','long-d21','long-d22','long-d23','long-d24','extra-c01','extra-c02','extra-c03','extra-c04','extra-c05','extra-c06','extra-c07','extra-c08','extra-d01','extra-d02','extra-d03','extra-d04','extra-d05','extra-d06','extra-d07','extra-d08','extra-e01','extra-e02','extra-e03','extra-e04','extra-e05','extra-e06','extra-e07','extra-e08','extra-f01','extra-f02','extra-f03','extra-f04','extra-f05','extra-f06','extra-f07','extra-f08','extra-g01','extra-g02','extra-g03','extra-g04','extra-g05','extra-g06','extra-g07','extra-g08','extra-h01','extra-h02','extra-h03','extra-h04','extra-h05','extra-h06','extra-h07','extra-h08','extra-i01','extra-i02','extra-i03','extra-i04','extra-i05','extra-i06','extra-i07','extra-i08','extra-j01','extra-j02','extra-j03','extra-j04','extra-j05','extra-j06','extra-j07','extra-j08','extra-k01','extra-k02','extra-k03','extra-k04','extra-k05','extra-k06','extra-k07','extra-k08','extra-l01','extra-l02','extra-l03','extra-l04','extra-l05','extra-l06','extra-l07','extra-l08','extra-m01','extra-m02','extra-m03','extra-m04','extra-m05','extra-m06','extra-m07','extra-m08','extra-n01','extra-n02','extra-n03','extra-n04','extra-n05','extra-n06','extra-n07','extra-n08','extra-o01','extra-o02','extra-o03','extra-o04','extra-o05','extra-o06','extra-o07','extra-o08','extra-p01','extra-p02','extra-p03','extra-p04','extra-p05','extra-p06','extra-p07','extra-p08','extra-q01','extra-q02','extra-q03','extra-q04','extra-q05','extra-q06','extra-q07','extra-q08','extra-r01','extra-r02','extra-r03','extra-r04','extra-r05','extra-r06','extra-r07','extra-r08','extra-s01','extra-s02','extra-s03','extra-s04','extra-s05','extra-s06','extra-s07','extra-s08','extra-t01','extra-t02','extra-t03','extra-t04','extra-t05','extra-t06','extra-t07','extra-t08','extra-u01','extra-u02','extra-u03','extra-u04','extra-u05','extra-u06','extra-u07','extra-u08','extra-v01','extra-v02','extra-v03','extra-v04','extra-v05','extra-v06','extra-v07','extra-v08','extra-w01','extra-w02','extra-w03','extra-w04','extra-w05','extra-w06','extra-w07','extra-w08','extra-x01','extra-x02','extra-x03','extra-x04','extra-x05','extra-x06','extra-x07','extra-x08','extra-y01','extra-y02','extra-y03','extra-y04','extra-y05','extra-y06','extra-y07','extra-y08','extra-z01','extra-z02','extra-z03','extra-z04','extra-z05','extra-z06','extra-z07','extra-z08','extra2-a01','extra2-a02','extra2-a03','extra2-a04','extra2-a05','extra2-a06','extra2-a07','extra2-a08','extra2-b01','extra2-b02','extra2-b03','extra2-b04','extra2-b05','extra2-b06','extra2-b07','extra2-b08','extra2-c01','extra2-c02','extra2-c03','extra2-c04','extra2-c05','extra2-c06','extra2-c07','extra2-c08','extra2-d01','extra2-d02','extra2-d03','extra2-d04','extra2-d05','extra2-d06','extra2-d07','extra2-d08','extra2-e01','extra2-e02','extra2-e03','extra2-e04','extra2-e05','extra2-e06','extra2-e07','extra2-e08','extra2-f01','extra2-f02','extra2-f03','extra2-f04','extra2-f05','extra2-f06','extra2-f07','extra2-f08','extra2-g01','extra2-g02','extra2-g03','extra2-g04','extra2-g05','extra2-g06','extra2-g07','extra2-g08','extra2-h01','extra2-h02','extra2-h03','extra2-h04','extra2-h05','extra2-h06','extra2-h07','extra2-h08','extra2-i01','extra2-i02','extra2-i03','extra2-i04','extra2-i05','extra2-i06','extra2-i07','extra2-i08','extra2-j01','extra2-j02','extra2-j03','extra2-j04','extra2-j05','extra2-j06','extra2-j07','extra2-j08','extra2-k01','extra2-k02','extra2-k03','extra2-k04','extra2-k05','extra2-k06','extra2-k07','extra2-k08','extra2-l01','extra2-l02','extra2-l03','extra2-l04','extra2-l05','extra2-l06','extra2-l07','extra2-l08','extra2-m01','extra2-m02','extra2-m03','extra2-m04','extra2-m05','extra2-m06','extra2-m07','extra2-m08','extra2-n01','extra2-n02','extra2-n03','extra2-n04','extra2-n05','extra2-n06','extra2-n07','extra2-n08','extra2-o01','extra2-o02','extra2-o03','extra2-o04','extra2-o05','extra2-o06','extra2-o07','extra2-o08','extra2-p01','extra2-p02','extra2-p03','extra2-p04','extra2-p05','extra2-p06','extra2-p07','extra2-p08','extra2-q01','extra2-q02','extra2-q03','extra2-q04','extra2-q05','extra2-q06','extra2-q07','extra2-q08','extra2-r01','extra2-r02','extra2-r03','extra2-r04','extra2-r05','extra2-r06','extra2-r07','extra2-r08','extra2-s01','extra2-s02','extra2-s03','extra2-s04','extra2-s05','extra2-s06','extra2-s07','extra2-s08','extra2-t01','extra2-t02','extra2-t03','extra2-t04','extra2-t05','extra2-t06','extra2-t07','extra2-t08','extra2-u01','extra2-u02','extra2-u03','extra2-u04','extra2-u05','extra2-u06','extra2-u07','extra2-u08','extra2-v01','extra2-v02','extra2-v03','extra2-v04','extra2-v05','extra2-v06','extra2-v07','extra2-v08','extra2-w01','extra2-w02','extra2-w03','extra2-w04','extra2-w05','extra2-w06','extra2-w07','extra2-w08','extra2-x01','extra2-x02','extra2-x03','extra2-x04','extra2-x05','extra2-x06','extra2-x07','extra2-x08','extra2-y01','extra2-y02','extra2-y03','extra2-y04','extra2-y05','extra2-y06','extra2-y07','extra2-y08','extra2-z01','extra2-z02','extra2-z03','extra2-z04','extra2-z05','extra2-z06','extra2-z07','extra2-z08','extra3-a01','extra3-a02','extra3-a03','extra3-a04','extra3-a05','extra3-a06','extra3-a07','extra3-a08','extra3-b01','extra3-b02','extra3-b03','extra3-b04','extra3-b05','extra3-b06','extra3-b07','extra3-b08','extra3-c01','extra3-c02','extra3-c03','extra3-c04','extra3-c05','extra3-c06','extra3-c07','extra3-c08','extra3-d01','extra3-d02','extra3-d03','extra3-d04','extra3-d05','extra3-d06','extra3-d07','extra3-d08','extra3-e01','extra3-e02','extra3-e03','extra3-e04','extra3-e05','extra3-e06','extra3-e07','extra3-e08','extra3-f01','extra3-f02','extra3-f03','extra3-f04','extra3-f05','extra3-f06','extra3-f07','extra3-f08','extra3-g01','extra3-g02','extra3-g03','extra3-g04','extra3-g05','extra3-g06','extra3-g07','extra3-g08','extra3-h01','extra3-h02','extra3-h03','extra3-h04','extra3-h05','extra3-h06','extra3-h07','extra3-h08'];
    return '<section class="panel"><h2>Galeri Dunia</h2><p>Ketuk gambar untuk melihat besar.</p><div class="grid">' +
      arts.map(function (a) { return '<button class="card" data-act="gallery" data-id="' + a + '"><img class="portrait" alt="" loading="lazy" src="assets/art/' + a + '.jpg"></button>'; }).join('') + '</div></section>';
  }
  function recordDeed(type, detail) {
    var news = [];
    if (POE.Fame) {
      var r = POE.Fame.record(state, type, detail);
      news = r.news || [];
    }
    if (POE.World && POE.World.recordDeed) POE.World.recordDeed(state, type, detail);
    news.forEach(function (n) { toast(n, 'fame'); });
    return news;
  }
  function maybeGenesis(context) {
    if (!POE.Genesis || !POE.Genesis.maybeDiscover) return;
    var found = POE.Genesis.maybeDiscover(state, context);
    if (found) {
      toast(found.news || ('Dunia menciptakan sesuatu yang baru: ' + (found.obj && found.obj.name)), 'fame');
      if (POE.Audio) POE.Audio.play('quest');
    }
  }


  /* ---------------- GOSIP & PERBINCANGAN ---------------- */
  var chatContactId = null;
  function pageGossip() {
    if (!POE.Social) return '<section class="panel"><h2>Gosip Dunia</h2><p>Belum tersedia.</p></section>';
    POE.Social.ensure(state);
    var items = state.social.gossip.slice().reverse().map(function (g) {
      return '<div class="list-row"><span><strong>' + esc(g.from || 'Seseorang') + '</strong>' +
        (g.place ? ' <small>· ' + esc(g.place) + '</small>' : '') + '<br>' + esc(g.text) + '</span>' +
        '<span class="badge">panas ' + Math.round(g.heat || 50) + '</span></div>';
    }).join('');
    return '<section class="hero panel" style="background-image:url(assets/art/talk-tea.jpg)"><canvas class="hero-canvas" width="960" height="540"></canvas>' +
      '<div class="hero-overlay"><h1 class="page-title">Gosip Dunia</h1><p>Kabar yang beredar di kedai teh, pasar, sekte, dan klan. Namamu bisa ikut dibicarakan.</p>' +
      '<div class="btn-row"><button class="btn btn-gold" data-act="gossip-refresh">Dengar Kabar Terbaru</button>' +
      '<button class="btn" data-goto="chat">Ngobrol Langsung</button></div></div></section>' +
      '<section class="panel"><h2>Kabar yang Beredar (' + state.social.gossip.length + ')</h2>' + (items || '<p>Belum ada kabar.</p>') + '</section>';
  }
  function pageChat() {
    if (!POE.Social) return '<section class="panel"><h2>Perbincangan</h2><p>Belum tersedia.</p></section>';
    POE.Social.ensure(state);
    var contacts = POE.Social.contacts(state);
    if (!chatContactId || !contacts.some(function (c) { return c.id === chatContactId; })) chatContactId = contacts[0] && contacts[0].id;
    var cur = contacts.filter(function (c) { return c.id === chatContactId; })[0];
    var list = contacts.map(function (c) {
      var aff = state.social.affinity[c.id] || 0;
      return '<button class="card origin-card' + (c.id === chatContactId ? ' selected' : '') + '" data-chat-contact="' + esc(c.id) + '">' +
        '<strong>' + esc(c.name) + '</strong><span>' + esc(c.role) + ' · ' + esc(c.personality) + '</span><span>Keakraban ' + aff + '/100</span></button>';
    }).join('');
    var msgs = (state.social.chats[chatContactId] || []).map(function (m) {
      var mine = m.from === 'player' || m.from === 'me';
      return '<div style="display:flex;justify-content:' + (mine ? 'flex-end' : 'flex-start') + ';margin:6px 0">' +
        '<div style="max-width:82%;padding:9px 12px;border-radius:14px;background:' + (mine ? 'linear-gradient(135deg,#0f6b4f,#0a4a38)' : 'rgba(20,40,48,.92)') + ';border:1px solid rgba(242,207,107,.35)">' +
        '<small>' + esc(mine ? state.name : cur.name) + '</small><br>' + esc(m.text) + '</div></div>';
    }).join('');
    return '<section class="panel"><h1 class="page-title">Perbincangan</h1>' +
      '<p>Sapa siapa pun dan ketik bebas. Mereka membalas dengan algoritma matematika: memahami maksudmu, sifatnya, keakraban, dan topik terakhir kalian.</p>' +
      '<div class="origin-grid">' + list + '</div></section>' +
      '<section class="panel"><h2>' + esc(cur ? cur.name : '') + '</h2><p class="muted">' + esc(cur ? cur.role + ' · sifat ' + cur.personality : '') + '</p>' +
      '<div id="chat-log">' + (msgs || '<p class="muted">Belum ada perbincangan. Sapa dia dulu, misalnya: Halo, apa kabar?</p>') + '</div>' +
      '<div class="btn-row" style="align-items:stretch"><input id="chat-input" type="text" aria-label="Pesan perbincangan" maxlength="300" placeholder="Ketik pesanmu untuk ' + esc(cur ? cur.name : '') + '…" style="flex:1;min-width:180px">' +
      '<button class="btn btn-gold" data-act="chat-send">Kirim</button></div></section>';
  }
  function sendChat() {
    var input = $('#chat-input'); if (!input) return;
    var text = (input.value || '').trim(); if (!text) return;
    POE.Social.ensure(state);
    var contacts = POE.Social.contacts(state);
    var cur = contacts.filter(function (c) { return c.id === chatContactId; })[0]; if (!cur) return;
    if (!state.social.chats[cur.id]) state.social.chats[cur.id] = [];
    var rep = POE.Social.reply(state, cur, text);
    if (state.social.chats[cur.id].length > 80) state.social.chats[cur.id] = state.social.chats[cur.id].slice(-80);
    POE.save(state); render();
    var ni = $('#chat-input'); if (ni) ni.focus();
    if (POE.Audio && state.settings.sound) POE.Audio.play('converse');
  }

  /* ---------------- RENDER ---------------- */
  var PAGES = {
    home: [pageHome, 'heaven'], cultivation: [pageCultivation, 'meditation'], character: [function () {
      return pageCharacter() + planePanel() + galleryPanel() + famePanel() + worldPanel();
    }, null],
    sect: [function () { return orgPage('sect'); }, 'sect'], clan: [function () { return orgPage('clan'); }, 'sect'],
    dwelling: [pageDwelling, 'dwelling'], inventory: [pageInventory, null], alchemy: [pageAlchemy, 'alchemy'],
    blacksmith: [pageBlacksmith, 'forge'], explore: [pageExplore, 'region'], companion: [pageCompanion, null],
    beast: [pageBeast, 'beast'], market: [pageMarket, 'market'], quest: [pageQuest, null], gossip: [pageGossip, null], chat: [pageChat, null], topup: [pageTopup, 'heaven']
  };
  var lastNavPage = null;
  function render() {
    if (!state) return;
    header();
    document.querySelectorAll('#nav [data-page]').forEach(function (b) {
      var on = b.dataset.page === page;
      b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    /* Nav bawah HP bisa digeser: pastikan menu aktif selalu terlihat,
       terutama saat pindah lewat hotspot/shortcut ke menu jauh (Top Up dll). */
    if (page !== lastNavPage) {
      lastNavPage = page;
      var activeBtn = document.querySelector('#nav [data-page].active');
      if (activeBtn && activeBtn.scrollIntoView) {
        activeBtn.scrollIntoView({ block: 'nearest', inline: 'center' });
      }
    }
    document.body.dataset.page = page;
    var entry = PAGES[page] || PAGES.home;
    $('#app').innerHTML = entry[0]();
    if (page === 'explore' && battle && !battle.over) mountAnim('combat', { monster: battle.enemy });
    else if (entry[1]) {
      var opts = {};
      if (entry[1] === 'region') {
        var sel = regionSel ? byId(D.REGIONS, regionSel) : D.REGIONS[Math.min(state.realmIdx, D.REGIONS.length - 1)];
        opts.region = sel;
      }
      mountAnim(entry[1], opts);
    } else if (anim) { anim.stop(); anim = null; }
    if (living) { living.destroy(); living = null; }
    var heroEl = document.querySelector('.hero');
    if (heroEl && POE.Living && state.settings.anim !== false) {
      living = POE.Living.mount(heroEl, {
        scene: page,
        onOrb: function () {
          var gain = Math.max(1, Math.round(POE.cultRate(state) * 20));
          state.cb += gain; state.qi = Math.min(POE.qiCap ? POE.qiCap(state) : 9999, (state.qi || 0) + 2);
          toast('Orb qi terkumpul! +' + fmt(gain) + ' CB', 'good'); header();
        },
        onHotspot: function (id) {
          var lines = { crane: 'Bangau roh melintas, membawa kabar dari sekte jauh.', tree: 'Pohon roh kuno berdesir, qi di sekitarmu menebal.', falls: 'Air terjun langit bergemuruh, hatimu jadi jernih.' };
          toast(lines[id] || 'Dunia terasa hidup.', 'good');
          if (POE.Audio && state.settings.sound) POE.Audio.play('explore');
        },
        onTap: function () { if (POE.Audio && state.settings.sound) POE.Audio.play('click'); }
      });
    }
    document.querySelectorAll('.region-thumb').forEach(function (c) {
      var r = byId(D.REGIONS, c.dataset.thumb);
      if (r && POE.Anim) POE.Anim.mount(c, 'region', { region: r, enabled: false, thumb: true });
    });
    document.querySelectorAll('[data-portrait]').forEach(function (c) {
      var comp = byId(D.COMPANIONS, c.dataset.portrait);
      if (comp && POE.Anim) POE.Anim.mount(c, 'companion', { companion: comp, enabled: state.settings.anim !== false });
    });
    document.querySelectorAll('[data-beast]').forEach(function (c) {
      var b = byId(D.BEASTS, c.dataset.beast);
      if (b && POE.Anim) POE.Anim.mount(c, 'beast', { beast: b, enabled: state.settings.anim !== false });
    });
    bindOrgFilters();
    fillAdminItems('');
    checkPendingEvent();
  }
  function bindOrgFilters() {
    var q = $('#org-q'), tier = $('#org-tier');
    if (q) q.addEventListener('input', function () {
      (page === 'sect' ? sectFilter : clanFilter).q = q.value;
      var pos = q.selectionStart; render();
      var nq = $('#org-q'); if (nq) { nq.focus(); nq.setSelectionRange(pos, pos); }
    });
    if (tier) tier.addEventListener('change', function () {
      (page === 'sect' ? sectFilter : clanFilter).tier = tier.value; render();
    });
    var ai = $('#adm-item-q');
    if (ai) ai.addEventListener('input', function () { fillAdminItems(ai.value); });
  }
  function fillAdminItems(q) {
    var sel = $('#adm-item'); if (!sel) return;
    sel.innerHTML = D.ITEMS.filter(function (i) { return !q || i.name.toLowerCase().includes(q.toLowerCase()); })
      .slice(0, 80).map(function (i) { return '<option value="' + i.id + '">' + esc(i.name) + '</option>'; }).join('');
  }
  var eventShown = false;
  function checkPendingEvent() {
    if (eventShown) return;
    if (state.pendingNarrative) { showNarrativeEvent(state.pendingNarrative); return; }
    if (state.pendingEvent) {
      var ev = byId(D.EVENTS, state.pendingEvent.id);
      if (!ev) { state.pendingEvent = null; return; }
      eventShown = true;
      modal('<h2>' + esc(ev.name) + '</h2><p>' + esc(ev.text) + '</p><div class="btn-row">' +
        ev.choices.map(function (c, i) {
          return '<button class="btn" data-act="resolve-event" data-id="' + i + '">' + esc(c.label) + '</button>';
        }).join('') + '</div>');
    }
  }
  function showNarrativeEvent(ev) {
    eventShown = true;
    modal('<h2>' + esc(ev.title) + '</h2><p>' + esc(ev.text) + '</p><div class="btn-row">' +
      ev.choices.map(function (c, i) {
        return '<button class="btn" data-act="resolve-narrative" data-id="' + i + '">' + esc(c.label) +
          (c.hint ? '<br><small>' + esc(c.hint) + '</small>' : '') + '</button>';
      }).join('') + '</div>');
  }

  /* ---------------- ACTIONS ---------------- */
  function onAction(actName, id, el) {
    var res;
    switch (actName) {
      case 'toggle-cult':
        state.cultivating = !state.cultivating;
        toast(state.cultivating ? 'Kultivasi dimulai. Qi mengalir masuk.' : 'Kultivasi berhenti.');
        render(); saveSoon(); break;
      case 'breakthrough': {
        var beforeRealm = state.realmIdx;
        res = POE.breakthrough(state);
        if (res.ok && POE.Narrative) toast(POE.Narrative.breakthroughLine(state, true));
        if (res.ok && state.realmIdx > beforeRealm) {
          recordDeed('breakthroughRealm', 'menembus realm ' + D.REALMS[state.realmIdx].name);
          maybeGenesis('breakthrough');
        }
        act(res, 'breakthrough'); break;
      }

      case 'ascend-plane': {
        if (state.realmIdx < 10) { toast('Butuh realm Immortal Ascension.', 'bad'); break; }
        state.plane = 'surga';
        if (POE.Audio && state.settings.sound) POE.Audio.play('ascend'); toast('Kau naik ke Surga! Qi surgawi menyelimutimu.', 'good');
        recordDeed('breakthroughRealm', 'naik ke Surga');
        render(); saveSoon(); break;
      }
      case 'descend-plane': {
        var dcost = 50000 * Math.pow(3, state.realmIdx - 10);
        if ((state.resources.spiritStone || 0) < dcost) { toast('Spirit Stone tidak cukup untuk menahan tekanan langit (' + fmt(dcost) + ').', 'bad'); break; }
        state.resources.spiritStone -= dcost;
        state.plane = 'bumi';
        if (Math.random() < 0.35) { state.injuredUntil = Date.now() + 3600000; toast('Turun ke Bumi berhasil, tapi tekanan langit melukaimu. Kultivasi melambat 1 jam.', 'bad'); }
        else toast('Kau turun kembali ke Bumi.', 'good');
        render(); saveSoon(); break;
      }
      case 'soul-projection': {
        if (!state.familyEvent) { toast('Keluarga aman, tidak perlu proyeksi jiwa.', 'bad'); break; }
        var pcost = Math.round(POE.realmReq(state) * 0.1);
        if (state.cb < pcost) { toast('CB tidak cukup untuk proyeksi jiwa (' + fmt(pcost) + ').', 'bad'); break; }
        state.cb -= pcost;
        var foe = state.familyEvent.foe;
        state.familyEvent = null;
        state.resources.reputation = (state.resources.reputation || 0) + 50;
        if (POE.Audio && state.settings.sound) POE.Audio.play('projection'); toast('Proyeksi jiwamu turun ke Bumi dan mengusir ' + foe + '! Keluarga selamat, namamu diagungkan. +50 Reputasi', 'good');
        recordDeed('worldBoss', 'proyeksi jiwa menyelamatkan keluarga dari ' + foe);
        render(); saveSoon(); break;
      }
      case 'gallery': modal('<img alt="" style="width:100%;border-radius:12px" src="assets/art/' + id + '.jpg">'); break;
      case 'upgrade-formation': act(POE.upgradeFormation(state)); break;
      case 'learn-tech': act(POE.learnTechnique(state, id)); break;
      case 'use-tech': state.techniqueId = id; toast('Teknik diganti.'); render(); saveSoon(); break;
      case 'refine-attr': {
        var cost = Math.round(POE.realmReq(state) * 0.25);
        if (state.cb < cost) { toast('CB tidak cukup (' + fmt(cost) + ').', 'bad'); break; }
        state.cb -= cost; state.attrs[id] += 1;
        toast('Atribut naik. Tubuh dan jiwa ditempa.'); render(); saveSoon(); break;
      }
      case 'equip-title': act(POE.equipTitle(state, id)); break;
      case 'learn-skill': act(POE.learnSkill(state, id)); break;
      case 'upgrade-skill': act(POE.upgradeSkill(state, id)); break;
      case 'equip-skill': act(POE.equipSkill(state, id)); break;
      case 'join-org':
        res = el.dataset.kind === 'sect' ? POE.joinSect(state, id) : POE.joinClan(state, id);
        act(res, 'quest'); break;
      case 'leave-org':
        act(el.dataset.kind === 'sect' ? POE.leaveSect(state) : POE.leaveClan(state)); break;
      case 'org-mission':
        act(el.dataset.kind === 'sect' ? POE.startSectMission(state, id) : POE.startClanMission(state, id)); break;


      case 'marry': {
        var compM = byId(D.COMPANIONS, id);
        state.family = state.family || { spouseId: null, children: [], clanFounded: false };
        state.family.spouseId = id;
        if (POE.Audio && state.settings.sound) POE.Audio.play('marry'); toast('Kamu menikah dengan ' + compM.name + '! Sekarang miliki anak untuk mendirikan klan.', 'good');
        recordDeed('soulbound', 'menikah dengan ' + compM.name);
        render(); saveSoon(); break;
      }
      case 'have-child': {
        state.family = state.family || { spouseId: null, children: [], clanFounded: false };
        var given = ['Wei','Fang','Lian','Hao','Mei','Jun','Xiu','Tao','Lan','Kai','Ying','Shan','Rui','Qing','Hua','Jian','Min','Xue','Lei','Feng','Yun','Hai','Zhen','An','Ping','Yue','Long','Yan','Bai','He'];
        var surname = (state.family.clanName || (state.name || 'Lin').split(' ')[0]);
        var childName = surname + ' ' + given[Math.floor(Math.random() * given.length)];
        state.family.children.push({ name: childName, bornAt: Date.now() });
        if (POE.Audio && state.settings.sound) POE.Audio.play('birth'); toast('Anakmu lahir: ' + childName + '!', 'good');
        render(); saveSoon(); break;
      }
      case 'found-clan': {
        var nameInput = document.querySelector('#clan-name');
        state.family.clanName = (nameInput && nameInput.value.trim()) || 'Lin';
        state.family.clanFounded = true;
        state.clanMembers = null;
        toast('Klan ' + state.family.clanName + ' berdiri! Kamu Patriarknya.', 'good');
        recordDeed('sectRank', 'mendirikan Klan ' + state.family.clanName);
        render(); saveSoon(); break;
      }

      case 'journey': if (POE.Audio && state.settings.sound) POE.Audio.play('journey'); if (POE.Events2) showJourneyEvent(POE.Events2.journey(state)); break;
      case 'world-event': {
        if (!POE.Events2) break;
        var kinds = ['clanEvent','heavenEvent','familyEvent','sectEvent','marketEvent'];
        var kind = state.plane === 'surga' ? 'heavenEvent' : kinds[Math.floor(Math.random() * kinds.length)];
        showJourneyEvent(POE.Events2[kind](state)); break;
      }
      case 'converse': { if (POE.Audio && state.settings.sound) POE.Audio.play('converse'); 
        if (!POE.Events2) break;
        var who = D.NPCS[Math.floor(Math.random() * D.NPCS.length)];
        var conv = POE.Events2.conversation(state, who.name);
        modal('<h2>' + esc(conv.speaker || who.name) + '</h2><p><em>“' + esc(conv.line) + '”</em></p><p>' + esc(conv.reply || '') + '</p>');
        if (Math.random() < 0.5) { var compC = D.COMPANIONS[Math.floor(Math.random() * D.COMPANIONS.length)]; state.companions[compC.id] = state.companions[compC.id] || { affinity: 0 }; state.companions[compC.id].affinity += 2; }
        break;
      }
      case 'journey-choice': {
        if (!pendingJourney) break;
        var choice = pendingJourney.choices[Number(id)];
        var evTitle = pendingJourney.title;
        pendingJourney = null; closeModal();
        if (choice) {
          var st2 = POE.stats(state);
          var power = state.realmIdx * 12 + Math.log10(Math.max(10, st2.immortalForce)) * 8 + (state.fame ? Math.min(20, state.fame.points / 50) : 0) + clanDevScore() * 0.5;
          var risky = /lawan|serang|rebut|paksa|terobos|tantang|ambil|masuk|kejar/i.test(choice.label) ? 18 : /negosiasi|bicara|tawar|minta|ajak/i.test(choice.label) ? 6 : 0;
          var chance = Math.max(8, Math.min(96, 45 + power - risky + (Math.random() * 30 - 15)));
          var roll = Math.random() * 100;
          var rw = choice.reward || {};
          var mult = roll < chance * 0.25 ? 3 : roll < chance ? 1 : roll < chance + 25 ? 0.4 : 0;
          if (mult > 0) {
            if (rw.spiritStone) state.resources.spiritStone = (state.resources.spiritStone || 0) + Math.round(rw.spiritStone * mult);
            if (rw.cb) state.cb += Math.round(rw.cb * mult);
            if (rw.reputation) state.resources.reputation = (state.resources.reputation || 0) + Math.round(rw.reputation * mult);
            if (rw.qi) state.qi = (state.qi || 0) + Math.round(rw.qi * mult);
            if (POE.Audio && state.settings.sound) POE.Audio.play('event-good');
            toast((mult === 3 ? 'KEBERUNTUNGAN BESAR! ' : mult < 1 ? 'Berhasil sebagian. ' : '') + choice.outcome + ' (peluang ' + Math.round(chance) + '% dari kekuatanmu)', 'good');
            if (mult === 3) recordDeed('worldBoss', 'keberuntungan besar dalam ' + evTitle);
          } else {
            if (POE.Audio && state.settings.sound) POE.Audio.play('event-bad');
            var loss = Math.min(state.resources.spiritStone || 0, Math.round(50 * Math.pow(2, state.realmIdx)));
            state.resources.spiritStone -= loss;
            if (Math.random() < 0.4) state.injuryUntil = Date.now() + 1800000;
            toast('Gagal! Kekuatanmu belum cukup (peluang ' + Math.round(chance) + '%). Kehilangan ' + fmt(loss) + ' Batu Roh' + (state.injuryUntil > Date.now() ? ' dan cedera 30 menit.' : '.'), 'bad');
          }
          // peluang relationship acak jutaan kombinasi
          if (Math.random() < 0.35) {
            var compR = D.COMPANIONS[Math.floor(Math.random() * D.COMPANIONS.length)];
            state.companions[compR.id] = state.companions[compR.id] || { affinity: 0, stage: 0, talks: 0 };
            var gainA = 1 + Math.floor(Math.random() * 12);
            state.companions[compR.id].affinity += gainA;
            setTimeout(function () { toast(compR.name + ' mendengar perbuatanmu. Hubungan +' + gainA + ' (sekarang ' + state.companions[compR.id].affinity + ')', 'good'); }, 600);
          }
          if (Math.random() < 0.25 && state.clanMembers && state.clanMembers.list.length) {
            var memR = state.clanMembers.list[Math.floor(Math.random() * state.clanMembers.list.length)];
            memR.loyalty = Math.max(0, Math.min(100, memR.loyalty + (Math.random() < 0.7 ? 3 : -5)));
            setTimeout(function () { toast(memR.name + ' (' + (memR.role || 'Anggota Klan') + ') loyalitasnya kini ' + memR.loyalty + '.', 'good'); }, 1200);
          }
        }
        render(); saveSoon(); break;
      }

      case 'sect-tournament': {
        var rounds = 3 + Math.floor(Math.random() * 3);
        var wins = 0;
        var powerT = state.realmIdx * 12 + Math.log10(Math.max(10, POE.stats(state).immortalForce)) * 8;
        for (var ri = 0; ri < rounds; ri++) { if (Math.random() * 100 < 40 + powerT - ri * 8) wins++; else break; }
        var prize = Math.round(200 * Math.pow(2, wins) * Math.pow(1.8, state.realmIdx));
        state.resources.spiritStone = (state.resources.spiritStone || 0) + prize;
        state.sect.contrib = (state.sect.contrib || 0) + wins * 30;
        toast(wins === rounds ? 'JUARA LOMBA SEKTE! Menang ' + wins + '/' + rounds + ' ronde, hadiah ' + fmt(prize) + ' Batu Roh, sekte memujamu!' : 'Lomba sekte: menang ' + wins + '/' + rounds + ' ronde, hadiah ' + fmt(prize) + ' Batu Roh.', wins ? 'good' : 'bad');
        if (wins === rounds) recordDeed('arena', 'juara lomba sekte');
        render(); saveSoon(); break;
      }
      case 'sect-duel': {
        var foeRealm = Math.max(0, state.realmIdx + Math.floor(Math.random() * 3) - 1);
        var winD = Math.random() * 100 < 50 + (state.realmIdx - foeRealm) * 15;
        if (winD) { state.sect.contrib = (state.sect.contrib || 0) + 20; toast('Kamu menang duel melawan murid ' + D.REALMS[foeRealm].name + '! Kontribusi sekte +20.', 'good'); }
        else toast('Kamu kalah duel dari murid ' + D.REALMS[foeRealm].name + '. Murid lain mengejekmu... latih lagi!', 'bad');
        render(); saveSoon(); break;
      }
      case 'sect-random-mission': {
        if (POE.Events2) showJourneyEvent(POE.Events2.sectEvent(state));
        state.sect.contrib = (state.sect.contrib || 0) + 10;
        break;
      }

      case 'daily-meditate': state.cb += POE.cultRate(state) * 120; toast('Meditasi fajar selesai. CB +' + fmt(POE.cultRate(state) * 120), 'good'); render(); saveSoon(); break;
      case 'daily-train': state.cb += POE.cultRate(state) * 60; state.qi = (state.qi || 0) + 10; toast('Latihan pedang selesai. CB naik, qi +10.', 'good'); render(); saveSoon(); break;
      case 'daily-study': state.resources.reputation = (state.resources.reputation || 0) + 5; toast('Belajar kitab selesai. Reputasi +5.', 'good'); render(); saveSoon(); break;
      case 'daily-rest': state.injuryUntil = 0; toast('Istirahat teh menyegarkan. Cedera pulih.', 'good'); render(); saveSoon(); break;
      case 'more-members': clanMemberLimit += 100; render(); break;
      case 'gift-member': {
        if ((state.resources.spiritStone || 0) < 500) { toast('Batu Roh tidak cukup.', 'bad'); break; }
        var mem = (state.clanMembers.list || []).filter(function (m) { return m.id === id; })[0];
        if (!mem) break;
        state.resources.spiritStone -= 500;
        mem.loyalty = Math.min(100, mem.loyalty + 8);
        mem.contrib += 100;
        if (Math.random() < 0.3 + mem.talent / 200) { mem.sub += 1; if (mem.sub > 10) { mem.sub = 1; mem.realmIdx = Math.min(15, mem.realmIdx + 1); } toast(mem.name + ' breakthrough berkat pemberianmu! Sekarang ' + D.REALMS[mem.realmIdx].name + ' Lv.' + mem.sub, 'good'); }
        else toast(mem.name + ' berterima kasih. Loyalitas naik jadi ' + mem.loyalty + '.', 'good');
        render(); saveSoon(); break;
      }
      case 'clan-build': {
        state.clanBuildings = state.clanBuildings || {};
        var blv = state.clanBuildings[id] || 0;
        var bcost = 1000 * Math.pow(3, blv);
        if ((state.resources.spiritStone || 0) < bcost) { toast('Batu Roh tidak cukup (' + fmt(bcost) + ').', 'bad'); break; }
        state.resources.spiritStone -= bcost;
        state.clanBuildings[id] = blv + 1;
        toast(el.dataset.name + ' kini Lv.' + (blv + 1) + '! Klan makin kuat.', 'good');
        recordDeed('sectRank', 'membangun ' + el.dataset.name + ' untuk klan');
        render(); saveSoon(); break;
      }
      case 'donate-clan': act(POE.donateClan(state, 100), 'coin'); break;
      case 'upgrade-facility': act(POE.upgradeFacility(state, id), 'forge'); break;
      case 'recruit-apprentice': act(POE.recruitApprentice(state), 'quest'); break;
      case 'train-apprentice': act(POE.trainApprentice(state, id)); break;
      case 'promote-apprentice':
        res = POE.promoteApprentice(state, id);
        if (res.ok) recordDeed('rankUp', 'mempromosikan murid menjadi murid inti');
        act(res, 'levelup'); break;
      case 'upgrade-storage': act(POE.upgradeStorage(state)); break;
      case 'exchange':
        modal('<h2>Tukar Mata Uang</h2><p>10 Batu Roh = 1 Giok Roh. 1 Giok Roh = 8 Batu Roh.</p><div class="btn-row">' +
          '<button class="btn" data-act="exchange-do" data-id="stone-jade">100 Batu → 10 Giok</button>' +
          '<button class="btn" data-act="exchange-do" data-id="jade-stone">10 Giok → 80 Batu</button></div>');
        break;
      case 'exchange-do':
        closeModal();
        act(id === 'stone-jade' ? POE.exchange(state, 'spiritStone', 'spiritJade', 100)
          : POE.exchange(state, 'spiritJade', 'spiritStone', 10), 'coin');
        break;
      case 'use-item': act(POE.useItem(state, id), 'pill'); break;
      case 'sell-item': act(POE.sellItem(state, id, 1), 'coin'); break;
      case 'buy-item': act(POE.buyMarket(state, id, 1), 'coin'); break;
      case 'equip-item': act(POE.equipItem(state, id)); break;
      case 'enhance': act(POE.enhanceEquip(state, id), 'forge'); break;
      case 'refine': act(POE.refineEquip(state, id), 'forge'); break;
      case 'enchant': act(POE.enchantEquip(state, id), 'forge'); break;
      case 'start-alchemy': act(POE.startAlchemy(state, id), 'pill'); break;
      case 'start-craft': act(POE.startCraft(state, id), 'forge'); break;
      case 'explore': {
        var sel = regionSel || D.REGIONS[Math.min(state.realmIdx, D.REGIONS.length - 1)].id;
        act(POE.startExplore(state, sel, el.dataset.mode), 'explore'); break;
      }
      case 'fight': battle = POE.startBattle(state, id); page = 'explore'; render(); break;
      case 'arena': battle = POE.startBattle(state, POE.arenaOpponent(state)); page = 'explore'; render(); break;
      case 'world-boss': battle = POE.startBattle(state, POE.worldBoss(state)); page = 'explore'; render(); break;
      case 'battle': {
        var wasBoss = battle && (battle.enemy.tier === 'boss' || battle.enemy.tier === 'worldBoss');
        var enemyName = battle ? battle.enemy.name : '';
        var hpBefore = battle ? battle.enemy.hp : 0;
        var logBefore = battle ? battle.log.length : 0;
        var isAttack = id === 'attack' || String(id).indexOf('skill:') === 0;
        res = POE.battleAct(state, battle, id);
        if (battle && isAttack) {
          battle.lastDmg = Math.max(0, hpBefore - battle.enemy.hp);
          battle.lastCrit = battle.log.slice(logBefore).some(function (l) {
            return l.indexOf('KRITIS') >= 0 && l.indexOf(enemyName + ' menyerang') !== 0;
          });
          battle.justHit = battle.lastDmg > 0;
          if (battle.justHit) {
            var hitBattle = battle;
            setTimeout(function () {
              hitBattle.justHit = false; hitBattle.lastDmg = 0; hitBattle.lastCrit = false;
              var heroEl = document.querySelector('.hero.enemy-hit');
              if (heroEl) { heroEl.classList.remove('enemy-hit'); heroEl.classList.add('enemy-idle'); }
              var dmgEl = document.querySelector('.dmg-float');
              if (dmgEl) dmgEl.remove();
            }, 500);
          }
        } else if (battle) { battle.justHit = false; battle.lastDmg = 0; battle.lastCrit = false; }
        if (battle && battle.over) {
          if (battle.won && wasBoss) recordDeed(battle.enemy.tier === 'worldBoss' ? 'worldBoss' : 'bossKill',
            'mengalahkan ' + enemyName);
          if (battle.won) maybeGenesis('explore');
          toast(battle.fled ? 'Berhasil kabur. Jalan Dao berlanjut.' : battle.won ? 'Menang! Rampasan masuk tas.' : 'Kalah, tapi jalan Dao belum berakhir.', battle.won ? 'good' : 'bad');
          if (POE.Audio) POE.Audio.play(battle.won ? 'combatWin' : 'tribulation');
          battle = null;
        }
        render(); saveSoon(); break;
      }
      case 'resolve-event':
        eventShown = false; closeModal();
        act(POE.resolveEvent(state, Number(id)), 'quest'); break;
      case 'resolve-narrative': {
        eventShown = false; closeModal();
        var ev = state.pendingNarrative; state.pendingNarrative = null;
        res = POE.Narrative.applyChoice(state, ev, Number(id));
        maybeGenesis('explore');
        act(res, 'quest'); break;
      }
      case 'talk': {
        res = POE.talkCompanion(state, id);
        var comp = byId(D.COMPANIONS, id);
        var rel = state.companions[id] || { affinity: 0 };
        var stage = Math.min(5, Math.floor(rel.affinity / 100));
        var line = POE.Narrative ? POE.Narrative.companionLine(state, comp, stage) : (res && res.msg);
        modal('<h2>' + esc(comp.name) + '</h2><p>' + esc(line) + '</p>' +
          (stage >= 2 && comp.story ? '<p><em>' + esc(comp.story[Math.min(comp.story.length - 1, stage - 2)]) + '</em></p>' : ''));
        render(); saveSoon(); break;
      }
      case 'gift': {
        var comp2 = byId(D.COMPANIONS, id);
        var giftId = (comp2.giftLikes || []).find(function (g) { return (state.inventory[g] || 0) > 0; }) ||
          Object.keys(state.inventory).find(function (g) { return state.inventory[g] > 0; });
        if (!giftId) { toast('Tas kosong, tidak ada hadiah.', 'bad'); break; }
        res = POE.giftCompanion(state, id, giftId);
        var rel2 = state.companions[id] || {};
        if (res.ok && rel2.affinity >= 500) recordDeed('soulbound', 'menjalin ikatan jiwa dengan ' + comp2.name);
        act(res, 'quest'); break;
      }
      case 'npc': {
        var npc = (POE.World && POE.World.livingNpcs ? POE.World.livingNpcs(state) : D.NPCS)
          .find(function (n) { return n.id === id; }) || byId(D.NPCS, id);
        var nline = POE.World && POE.World.npcLine ? POE.World.npcLine(state, npc)
          : POE.Narrative ? POE.Narrative.npcLine(state, npc) : (npc.lines || ['...'])[0];
        var status = POE.World && POE.World.npcStatus ? POE.World.npcStatus(state, npc) : null;
        modal('<h2>' + esc(npc.name) + '</h2><p><em>' + esc(npc.role) + '</em></p><p>' + esc(nline) + '</p>' +
          (status ? '<p><small>Opini: ' + esc(status.opinionLabel || '-') + ' · Mood: ' + esc(status.mood || '-') +
            ' · Tujuan: ' + esc(status.goal || '-') + ' · Ingatan tentangmu: ' + (status.memoriesCount || 0) + '</small></p>' : ''));
        saveSoon(); break;
      }
      case 'hatch': {
        var egg = byId(D.ITEMS, id);
        var beastId = egg && egg.effect && egg.effect.hatch;
        var def = D.BEASTS.find(function (b) { return b.id === beastId || b.id.includes(beastId || ''); });
        if (!def) { toast('Telur ini belum menemukan beast-nya.', 'bad'); break; }
        state.inventory[id]--;
        act(POE.hatchBeast(state, def.id, Math.random, true), 'beast'); break;
      }
      case 'feed-beast': act(POE.feedBeast(state, id)); break;
      case 'train-beast': act(POE.trainBeast(state, id)); break;
      case 'evolve-beast':
        res = POE.evolveBeast(state, id);
        if (res.ok) recordDeed('beastEvolve', 'mengevolusikan spiritual beast');
        act(res, 'beast'); break;
      case 'active-beast': act(POE.setActiveBeast(state, id)); break;
      case 'claim-quest':
        res = POE.claimQuest(state, id);
        if (res.ok) recordDeed('storyQuest', 'menyelesaikan quest penting');
        act(res, 'quest'); break;
      case 'daily-login': act(POE.claimDailyLogin(state), 'coin'); break;
      case 'toggle-sound':
        state.settings.sound = !state.settings.sound;
        if (POE.Audio) { POE.Audio.init(); POE.Audio.setEnabled(state.settings.sound); }
        render(); saveSoon(); break;
      case 'toggle-anim':
        state.settings.anim = !state.settings.anim; render(); saveSoon(); break;
      case 'manual-save': POE.save(state); toast('Save tersimpan.', 'good'); break;
      case 'export-save': {
        var code = POE.exportSave(state);
        modal('<h2>Export Save</h2><p>Salin kode ini dan simpan baik-baik.</p>' +
          '<textarea id="save-code" rows="6" style="width:100%" aria-label="Kode save">' + esc(code) + '</textarea>');
        break;
      }
      case 'import-save':
        modal('<h2>Import Save</h2><textarea id="save-code" rows="6" style="width:100%" aria-label="Kode save" placeholder="Tempel kode save"></textarea>' +
          '<div class="btn-row"><button class="btn btn-gold" data-act="import-do">Import</button></div>');
        break;
      case 'import-do': {
        try {
          var imported = POE.importSave($('#save-code').value.trim());
          state = imported; afterLoad(); closeModal(); toast('Save berhasil diimpor.', 'good'); render(); POE.save(state);
        } catch (e) { toast('Kode save tidak valid.', 'bad'); }
        break;
      }
      case 'gossip-refresh': POE.Social.ensure(state); POE.Social.refreshGossip(state, 5); POE.save(state); render(); toast('Kabar terbaru dari kedai teh sudah masuk.', 'good'); break;
      case 'chat-send': sendChat(); break;
      case 'reset-save':
        modal('<h2>Mulai Ulang?</h2><p>Seluruh progres akan hilang.</p><div class="btn-row">' +
          '<button class="btn btn-danger" data-act="reset-do">Ya, Hapus & Mulai Ulang</button></div>');
        break;
      case 'reset-do':
        closeModal();
        POE.wipeSave().then(function () { location.reload(); });
        break;
      case 'admin-login': {
        var email = $('#adm-email').value, pass = $('#adm-pass').value;
        POE.adminLogin(state, email, pass).then(function (r) { act(r, 'quest'); });
        break;
      }
      case 'admin-logout': act(POE.adminLogout(state)); break;
      case 'admin-grant': act(POE.adminGrantBundle(state, id), 'coin'); break;
      case 'admin-resource':
        act(POE.adminGrantResource(state, $('#adm-res').value, $('#adm-res-qty').value), 'coin'); break;
      case 'admin-item':
        act(POE.adminGrantItem(state, $('#adm-item').value, $('#adm-item-qty').value), 'coin'); break;
    }
  }

  /* ---------------- LOOP & BOOT ---------------- */
  function loop() {
    if (!state) return;
    var now = Date.now();
    var dt = Math.min(60, (now - lastTick) / 1000);
    lastTick = now;
    if (dt > 0) {
      var events = POE.tick(state, dt, now) || [];
      var liveCb = document.querySelector('#live-cb');
      if (liveCb) { liveCb.textContent = fmt(state.cb); var btBtn = document.querySelector('[data-act="breakthrough"]'); if (btBtn) btBtn.disabled = state.cb < POE.realmReq(state); }
      if (state.plane === 'surga' && state.cultivating) state.cb += POE.cultRate(state) * dt * 0.5;
      if (POE.Events2 && Math.random() < dt / 600 && !pendingJourney) {
        var autoKinds = ['clanEvent','sectEvent','marketEvent','familyEvent'];
        showJourneyEvent(POE.Events2[state.plane === 'surga' ? 'heavenEvent' : autoKinds[Math.floor(Math.random() * autoKinds.length)]](state));
      }

      if (state.clanMembers && state.family && state.family.clanFounded && state.world && state.clanLastDay !== state.world.dayCount) {
        state.clanLastDay = state.world.dayCount;
        var members = state.clanMembers.list;
        var died = [];
        members.forEach(function (m) { m.age += 1; if (m.age > lifespanOf(m.realmIdx, m.sub)) died.push(m); });
        if (died.length) {
          state.clanMembers.list = members.filter(function (m) { return died.indexOf(m) < 0; });
          died.slice(0, 3).forEach(function (m) { toast(m.name + ' (' + (m.role || 'Anggota Klan') + ') wafat di usia ' + m.age + ' tahun. Klan berkabung.', 'bad'); });
          if (POE.World && POE.World.recordDeed) POE.World.recordDeed(state, 'clanDeath', died.length + ' anggota Klan ' + state.family.clanName + ' wafat');
        }
        var fertile = state.clanMembers.list.filter(function (m) { return m.age >= 18 && m.age <= 120; }).length;
        var births = 0;
        for (var bi = 0; bi < fertile; bi++) if (Math.random() < 0.004) births++;
        var givenNames = ['Wei','Fang','Lian','Hao','Mei','Jun','Xiu','Tao','Lan','Kai','Ying','Shan','Rui','Qing','Hua','Jian','Min','Xue','Lei','Feng','Yun','Hai','Zhen','An','Ping','Yue','Long','Yan','Bai','He'];
        for (var bj = 0; bj < births; bj++) {
          var rndB = Math.random;
          var devBonusB = Math.min(0.35, clanDevScore() * 0.012);
          var talentB = Math.min(0.999, Math.pow(rndB(), 1.55) + devBonusB * rndB());
          var baby = { id: 'cm' + Date.now() + '-' + bj, name: state.family.clanName + ' ' + givenNames[Math.floor(rndB() * givenNames.length)],
            gen: 2 + Math.floor(rndB() * 4), age: 0, realmIdx: 0, sub: 1, talent: Math.round(talentB * 100),
            talentLabel: talentLabel(talentB, rndB), root: D.ROOTS[Math.floor(rndB() * D.ROOTS.length)].name,
            quality: D.ROOT_QUALITIES[Math.min(5, Math.floor(talentB * 6))].name,
            traits: [genTrait(rndB)], loyalty: 70 + Math.round(rndB() * 30), contrib: 0, role: 'Anggota Klan' };
          state.clanMembers.list.push(baby);
          toast('Keturunan baru lahir di Klan ' + state.family.clanName + ': ' + baby.name + ' — ' + baby.talentLabel, 'good');
        }
        if (births || died.length) { assignRoles(state.clanMembers.list); if (page === 'clan') render(); saveSoon(); }
      }
      if (state.plane === 'surga' && !state.familyEvent && Math.random() < dt / 900) {
        var foes = ['Klan Bayangan Hitam','sekte iblis darah','perampok kultivator','beast raksasa liar','tuan muda klan rival'];
        var foe = foes[Math.floor(Math.random() * foes.length)];
        state.familyEvent = { foe: foe, text: foe + ' mengancam keluargamu di Bumi dan menuntut harta warisanmu!', at: now };
        toast('Keluargamu di Bumi diganggu ' + foe + '! Kirim proyeksi jiwa dari panel Dunia.', 'bad');
        if (page === 'home' || page === 'character') render();
      }
      events.forEach(function (e) {
        toast(e.text, 'good');
        if (e.kind === 'explore' && POE.Narrative && !state.pendingNarrative && Math.random() < 0.8) {
          var region = byId(D.REGIONS, regionSel) || D.REGIONS[Math.min(state.realmIdx, D.REGIONS.length - 1)];
          state.pendingNarrative = POE.Narrative.exploreEvent(state, region);
        }
        if (e.kind === 'alchemy' && /Divine/i.test(e.text)) recordDeed('divinePill', 'meracik pil kualitas Divine');
        if (e.kind === 'rank') recordDeed('rankUp', e.text);
      });
      if (POE.World && POE.World.tick) {
        (POE.World.tick(state, dt) || []).forEach(function (n) { toast(n, 'world'); });
      }
      if (POE.Fame) POE.Fame.decay(state, dt);
      if (events.length || state.pendingNarrative || state.pendingEvent) render();
      else header();
      saveTimer += dt;
      if (saveTimer > 15) { saveTimer = 0; POE.save(state); }
    }
  }
  function afterLoad() {
    if (POE.Genesis && POE.Genesis.restore) POE.Genesis.restore(state);
    if (POE.Fame) POE.Fame.ensure(state);
    if (POE.World) POE.World.ensure(state);
    var off = POE.offline(state);
    if (off && off.seconds > 120) {
      modal('<h2>Selamat Kembali, ' + esc(state.name) + '</h2><p>Kamu pergi selama ' + dur(off.seconds) +
        (off.capped ? ' (dihitung maks ' + state.offlineCapHours + ' jam)' : '') + '.</p>' +
        '<p>Cultivation Base bertambah <strong>' + fmt(off.cb || 0) + '</strong>.</p>' +
        (off.events && off.events.length ? off.events.map(function (e) { return '<div class="list-row"><span>' + esc(e.text) + '</span></div>'; }).join('') : ''));
    }
  }
  function rollBackground() {
    var types = [
      { id: 'miskin', name: 'Orang Miskin', w: 18, origin: 'rakyat', stone: 0, jade: 0, rep: 0, desc: 'Lahir dari keluarga miskin. Tidak ada warisan, hanya tekad.' },
      { id: 'rakyat', name: 'Rakyat Biasa', w: 20, origin: 'rakyat', stone: 120, jade: 0, rep: 0, desc: 'Keluarga desa biasa yang hidup sederhana.' },
      { id: 'petani', name: 'Anak Petani', w: 12, origin: 'petani', stone: 80, jade: 0, rep: 0, desc: 'Tumbuh di sawah, tubuh kuat sejak kecil.' },
      { id: 'yatim', name: 'Anak Yatim', w: 8, origin: 'yatim', stone: 20, jade: 0, rep: 0, desc: 'Tidak mengenal orang tua, dibesarkan jalanan.' },
      { id: 'pemburu', name: 'Anak Pemburu', w: 8, origin: 'pemburu', stone: 150, jade: 0, rep: 5, desc: 'Orang tua pemburu beast di hutan perbatasan.' },
      { id: 'pelajar', name: 'Anak Pelajar Miskin', w: 8, origin: 'pelajar', stone: 60, jade: 0, rep: 5, desc: 'Keluarga miskin yang mencintai kitab kuno.' },
      { id: 'pedagang', name: 'Anak Pedagang Kaya', w: 8, origin: 'rakyat', stone: 3000, jade: 5, rep: 20, desc: 'Keluarga pedagang besar antar-kota.' },
      { id: 'pemilik-klan', name: 'Anak Pemilik Klan', w: 6, origin: 'rakyat', stone: 8000, jade: 20, rep: 80, desc: 'Pewaris klan kultivator yang disegani wilayahmu.' },
      { id: 'pemilik-sekte', name: 'Anak Pemilik Sekte', w: 5, origin: 'pelajar', stone: 12000, jade: 35, rep: 120, desc: 'Anak master sekte. Murid-murid memanggilmu tuan muda/nona muda.' },
      { id: 'kaisar', name: 'Anak Kaisar', w: 4, origin: 'rakyat', stone: 30000, jade: 100, rep: 300, desc: 'Darah kekaisaran mengalir di nadimu. Istana menaruh harapan besar.' },
      { id: 'dewa-jatuh', name: 'Keturunan Dewa Jatuh', w: 3, origin: 'yatim', stone: 500, jade: 10, rep: 0, desc: 'Keluargamu dulu dewa di Surga, kini jatuh ke Bumi dan bersembunyi.' }
    ];
    var total = types.reduce(function (a, x) { return a + x.w; }, 0), r = Math.random() * total, bg = types[0];
    for (var i = 0; i < types.length; i++) { r -= types[i].w; if (r <= 0) { bg = types[i]; break; } }
    var surnames = ['Lin','Wang','Liu','Zhang','Chen','Yang','Huang','Zhou','Wu','Xu','Sun','Hu','Zhu','Gao','He','Guo','Ma','Luo','Liang','Song','Zheng','Xie','Han','Tang','Feng','Yu','Dong','Xiao','Cheng','Cao'];
    var givenM = ['Wei','Qiang','Lei','Jun','Tao','Chao','Feng','Bo','Kai','Hao','Long','Jian','Peng','Gang','Ming'];
    var givenF = ['Mei','Xiu','Lan','Fang','Jing','Ying','Hua','Li','Na','Qing','Yue','Xue','Ling','Yan','Rou'];
    function pname(given) { return surnames[Math.floor(Math.random() * surnames.length)] + ' ' + given[Math.floor(Math.random() * given.length)]; }
    function parentPower() {
      var cap = ({miskin:2,rakyat:3,petani:2,yatim:0,pemburu:4,pelajar:3,pedagang:6,'pemilik-klan':10,'pemilik-sekte':12,kaisar:13,'dewa-jatuh':15}[bg.id] || 5);
      var x = Math.pow(Math.random(), 1.6);
      var idx = Math.min(cap, Math.floor(x * (cap + 1)));
      var sub = 1 + Math.floor(Math.random() * 10);
      return { realmIdx: idx, sub: sub, realm: D.REALMS[idx].name + ' Level ' + sub };
    }
    var father = bg.id === 'yatim' ? null : { name: pname(givenM), power: parentPower() };
    var mother = bg.id === 'yatim' ? null : { name: pname(givenF), power: parentPower() };
    if (bg.id === 'kaisar' || bg.id === 'pemilik-sekte' || bg.id === 'pemilik-klan') {
      [father, mother].forEach(function (par) { if (par && par.power.realmIdx < 3) { par.power.realmIdx = 3 + Math.floor(Math.random() * 6); par.power.realm = D.REALMS[par.power.realmIdx].name + ' Level ' + par.power.sub; } });
    }
    return { id: bg.id, name: bg.name, desc: bg.desc, origin: bg.origin, stone: bg.stone, jade: bg.jade, rep: bg.rep, father: father, mother: mother };
  }
  function showCreate() {
    var screen = $('#create-screen');
    screen.style.display = 'flex';
    var FATE_KEY = 'poe-fate-v1';
    function loadFate() {
      try {
        var f = JSON.parse(localStorage.getItem(FATE_KEY) || 'null');
        var bg = f && f.background;
        var parentOk = function (par) { return !par || (typeof par.name === 'string' && par.power && typeof par.power.realm === 'string'); };
        if (bg && typeof bg.name === 'string' && typeof bg.desc === 'string' && typeof bg.origin === 'string' &&
            typeof f.rerollsLeft === 'number' && parentOk(bg.father) && parentOk(bg.mother) &&
            f.rolled && byId(D.ROOTS, f.rolled.id || f.rolled.rootId) && byId(D.ROOT_QUALITIES, f.rolled.qualityId)) return f;
      } catch (e) {}
      return null;
    }
    function saveFate() {
      try { localStorage.setItem(FATE_KEY, JSON.stringify({ background: background, rolled: rolled, rerollsLeft: rerollsLeft })); } catch (e) {}
    }
    var savedFate = loadFate();
    var rolled = savedFate ? savedFate.rolled : (POE.rollRoot ? POE.rollRoot() : null);
    var background = savedFate ? savedFate.background : rollBackground();
    var rerollsLeft = savedFate ? Math.max(0, Math.min(1, savedFate.rerollsLeft)) : 1;
    if (!savedFate) saveFate();
    function drawBackground() {
      var f = background.father, m = background.mother;
      $('#origin-grid').innerHTML = '<div class="card origin-card selected" style="grid-column:1/-1">' +
        '<strong>' + esc(background.name) + '</strong><span>' + esc(background.desc) + '</span>' +
        (f ? '<span>Ayah: <strong>' + esc(f.name) + '</strong> — kekuatan ' + esc(f.power.realm) + '</span>' : '<span>Ayah: tidak diketahui</span>') +
        (m ? '<span>Ibu: <strong>' + esc(m.name) + '</strong> — kekuatan ' + esc(m.power.realm) + '</span>' : '<span>Ibu: tidak diketahui</span>') +
        '<span>Warisan awal: ' + fmt(background.stone) + ' Spirit Stone' + (background.jade ? ' · ' + background.jade + ' Spirit Jade' : '') + (background.rep ? ' · ' + background.rep + ' Reputasi' : '') + '</span></div>';
    }
    function drawRoot() {
      if (!rolled) return;
      var root = byId(D.ROOTS, rolled.id || rolled.rootId);
      var qual = byId(D.ROOT_QUALITIES, rolled.qualityId);
      $('#root-reveal').innerHTML = '<strong>' + esc(root ? root.name : '') + '</strong> · Kualitas ' +
        esc(qual ? qual.name : '') + '<br><small>' + esc(root ? root.desc : '') + '</small>';
    }
    drawBackground(); drawRoot();
    var rerollBtn0 = $('#btn-reroll');
    rerollBtn0.textContent = 'Acak Ulang Takdir (sisa ' + rerollsLeft + '×)';
    rerollBtn0.disabled = rerollsLeft <= 0;
    if (POE.Anim) POE.Anim.mount($('#create-canvas'), 'heaven', {});
    $('#btn-reroll').addEventListener('click', function () {
      if (rerollsLeft <= 0) { toast('Kesempatan acak ulang sudah habis. Takdir ini yang harus kamu jalani.', 'bad'); return; }
      rerollsLeft -= 1;
      background = rollBackground();
      rolled = POE.rollRoot ? POE.rollRoot() : rolled;
      saveFate();
      drawBackground(); drawRoot();
      var b = $('#btn-reroll'); b.textContent = 'Acak Ulang Takdir (sisa ' + rerollsLeft + '×)'; b.disabled = rerollsLeft <= 0;
      toast('Takdir diacak ulang. Sisa kesempatan: ' + rerollsLeft + '×.', 'good');
    });
    $('#btn-start').addEventListener('click', function () {
      var name = ($('#create-name').value || '').trim();
      if (!name) { toast('Tulis dulu nama karaktermu. Nama tidak dibuat acak.', 'bad'); $('#create-name').focus(); return; }
      try { localStorage.removeItem(FATE_KEY); } catch (e) {}
      state = POE.newState(name, background.origin);
      state.background = background;
      if (background.stone) state.resources.spiritStone = (state.resources.spiritStone || 0) + background.stone;
      if (background.jade) state.resources.spiritJade = (state.resources.spiritJade || 0) + background.jade;
      if (background.rep) state.resources.reputation = (state.resources.reputation || 0) + background.rep;
      if (rolled) state.root = { id: rolled.id || rolled.rootId, qualityId: rolled.qualityId };
      screen.style.display = 'none';
      afterLoad();
      if (POE.Audio) { POE.Audio.init(); POE.Audio.setEnabled(state.settings.sound); }
      render(); POE.save(state);
      toast('Jalan menuju keabadian dimulai, ' + name + ' (' + background.name + ').', 'good');
    });
  }
  function boot() {
    document.addEventListener('click', function (e) {
      var goto = e.target.closest('[data-goto]');
      if (goto) { page = goto.dataset.goto; battle = page === 'explore' ? battle : battle; render(); window.scrollTo(0, 0); return; }
      var nav = e.target.closest('#nav [data-page]');
      if (nav) { page = nav.dataset.page; render(); window.scrollTo(0, 0); return; }
      var bag = e.target.closest('[data-bag]');
      if (bag) { bagFilter = bag.dataset.bag; render(); return; }
      var region = e.target.closest('[data-region]');
      if (region) { regionSel = region.dataset.region; render(); return; }
      var cc = e.target.closest('[data-chat-contact]');
      if (cc) { chatContactId = cc.dataset.chatContact; render(); return; }
      var actEl = e.target.closest('[data-act]');
      if (actEl && !actEl.disabled) {
        if (POE.Audio && state && state.settings.sound) { POE.Audio.init(); }
        onAction(actEl.dataset.act, actEl.dataset.id, actEl);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target && e.target.id === 'chat-input') { e.preventDefault(); sendChat(); }
      if (e.key === 'Escape' && $('#modal').classList.contains('open')) closeModal();
    });
    /* Simpan saat tab disembunyikan/ditutup (HP) — localStorage sinkron di POE.save. */
    document.addEventListener('visibilitychange', function () { if (document.hidden && state) POE.save(state); });
    window.addEventListener('pagehide', function () { if (state) POE.save(state); });
    document.addEventListener('change', function (e) {
      var job = e.target.closest('[data-job-for]');
      if (job) act(POE.assignApprentice(state, job.dataset.jobFor, job.value));
    });
    POE.load().then(function (loaded) {
      if (loaded && loaded.name) {
        state = loaded;
        $('#create-screen').style.display = 'none';
        afterLoad(); render();
      } else showCreate();
      lastTick = Date.now();
      setInterval(loop, 1000);
    }).catch(function () { showCreate(); setInterval(loop, 1000); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
