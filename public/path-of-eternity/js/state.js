/* PATH OF ETERNITY — state, save/load, util bersama. Orisinal Corinth Interactive. */
(function () {
  'use strict';
  var POE = (typeof window !== 'undefined' ? (window.POE = window.POE || {}) : (globalThis.POE = globalThis.POE || {}));

  function D() { return POE.DATA || {}; }
  function arr(k) { var v = D()[k]; return Array.isArray(v) ? v : []; }
  function byId(k, id) { var a = arr(k); for (var i = 0; i < a.length; i++) if (a[i] && a[i].id === id) return a[i]; return null; }
  function clamp(n, lo, hi) { n = +n || 0; return n < lo ? lo : (n > hi ? hi : n); }
  function isNum(n) { return typeof n === 'number' && isFinite(n); }

  POE.fmt = function (n) {
    n = +n || 0;
    var neg = n < 0; n = Math.abs(n);
    var units = [[1e15, 'Kuad'], [1e12, 'T'], [1e9, 'M'], [1e6, 'Jt'], [1e3, 'Rb']];
    var out;
    if (n >= 1e18) out = n.toExponential(2).replace('.', ',');
    else {
      out = null;
      for (var i = 0; i < units.length; i++) {
        if (n >= units[i][0]) {
          var v = n / units[i][0];
          out = (v >= 100 ? Math.round(v) : Math.round(v * 10) / 10).toString().replace('.', ',') + ' ' + units[i][1];
          break;
        }
      }
      if (!out) out = Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }
    return (neg ? '-' : '') + out;
  };
  POE.fmtTime = function (sec) {
    sec = Math.max(0, Math.round(sec || 0));
    if (sec < 60) return sec + ' dtk';
    if (sec < 3600) return Math.floor(sec / 60) + ' mnt ' + (sec % 60) + ' dtk';
    if (sec < 86400) return Math.floor(sec / 3600) + ' jam ' + Math.floor((sec % 3600) / 60) + ' mnt';
    return Math.floor(sec / 86400) + ' hari ' + Math.floor((sec % 86400) / 3600) + ' jam';
  };

  var MATERIAL = { wood: 1, iron: 1, copper: 1, goldOre: 1, spiritCrystal: 1, beastCore: 1, spiritHerb: 1, mysticEssence: 1, immortalStone: 1, food: 1 };
  function storageCap(state) {
    var fac = (state.facilities && (state.facilities.storage || state.facilities.gudang)) || 0;
    return Math.floor(600 * Math.pow(2, Math.max(0, (state.storageLevel || 1) - 1)) + fac * 400);
  }
  function addRes(state, id, qty, bypassCap) {
    if (!id || !isNum(qty) || qty === 0) return 0;
    state.resources = state.resources || {};
    var cur = state.resources[id] || 0;
    var next = cur + qty;
    if (qty > 0 && MATERIAL[id] && !bypassCap) next = Math.min(next, Math.max(cur, storageCap(state)));
    next = Math.max(0, next);
    state.resources[id] = next;
    return next - cur;
  }
  function addItem(state, id, qty) {
    if (!id || !isNum(qty)) return 0;
    state.inventory = state.inventory || {};
    state.inventory[id] = Math.max(0, (state.inventory[id] || 0) + qty);
    if (state.inventory[id] === 0) delete state.inventory[id];
    return qty;
  }
  function costEntries(cost) {
    var out = [];
    if (!cost) return out;
    Object.keys(cost).forEach(function (k) { if (isNum(cost[k]) && cost[k] > 0) out.push([k, cost[k]]); });
    return out;
  }
  // Biaya bisa resource, item inventory, qi, atau cb. Kunci khusus: qi, cb.
  function canAfford(state, cost) {
    var e = costEntries(cost);
    for (var i = 0; i < e.length; i++) {
      var k = e[i][0], q = e[i][1];
      if (k === 'qi') { if ((state.qi || 0) < q) return false; }
      else if (k === 'cb') { if ((state.cb || 0) < q) return false; }
      else if (state.resources && isNum(state.resources[k])) { if (state.resources[k] < q) return false; }
      else if (byId('RESOURCES', k) || MATERIAL[k] || ['spiritStone','spiritJade','sectContrib','clanContrib','reputation','merit'].indexOf(k) >= 0) {
        if (((state.resources || {})[k] || 0) < q) return false;
      } else if (((state.inventory || {})[k] || 0) < q) return false;
    }
    return true;
  }
  function payCost(state, cost) {
    if (!canAfford(state, cost)) return false;
    costEntries(cost).forEach(function (pair) {
      var k = pair[0], q = pair[1];
      if (k === 'qi') state.qi = Math.max(0, state.qi - q);
      else if (k === 'cb') state.cb = Math.max(0, state.cb - q);
      else if (state.resources && isNum(state.resources[k])) state.resources[k] = Math.max(0, state.resources[k] - q);
      else if (byId('RESOURCES', k) || MATERIAL[k] || ['spiritStone','spiritJade','sectContrib','clanContrib','reputation','merit'].indexOf(k) >= 0) addRes(state, k, -q);
      else addItem(state, k, -q);
    });
    return true;
  }
  function gain(state, reward, bypassCap) {
    var got = {};
    if (!reward) return got;
    Object.keys(reward).forEach(function (k) {
      var q = reward[k];
      if (!isNum(q) || q === 0) return;
      if (k === 'cb') { state.cb = Math.max(0, (state.cb || 0) + q); got.cb = q; }
      else if (k === 'qi') { state.qi = Math.max(0, (state.qi || 0) + q); got.qi = q; }
      else if (k === 'contrib') { state.sect.contrib = Math.max(0, (state.sect.contrib || 0) + q); got.contrib = q; }
      else if (k === 'rep' || k === 'sectRep') { state.sect.rep = Math.max(0, (state.sect.rep || 0) + q); got.rep = q; }
      else if (byId('ITEMS', k)) { addItem(state, k, q); got[k] = q; }
      else { var real = addRes(state, k, q, bypassCap); if (real) got[k] = real; }
    });
    return got;
  }
  function log(state, text, kind) {
    state.log = state.log || [];
    state.log.unshift({ t: Date.now(), text: String(text), kind: kind || 'info' });
    if (state.log.length > 80) state.log.length = 80;
  }
  function scaleCost(cost, mult) {
    var out = {};
    costEntries(cost).forEach(function (p) { out[p[0]] = Math.max(1, Math.ceil(p[1] * mult)); });
    return out;
  }

  POE._ = { D: D, arr: arr, byId: byId, clamp: clamp, isNum: isNum, addRes: addRes, addItem: addItem,
    canAfford: canAfford, payCost: payCost, gain: gain, log: log, scaleCost: scaleCost,
    storageCap: storageCap, MATERIAL: MATERIAL, costEntries: costEntries };

  var FIRST_NAMES = ['Banyu', 'Kirana', 'Arjuna', 'Sinta', 'Bayu', 'Ratna', 'Galih', 'Dewi', 'Raka', 'Laras',
    'Fajar', 'Intan', 'Bagas', 'Ayu', 'Dimas', 'Putri', 'Yoga', 'Sari', 'Eko', 'Nadia'];
  var LAST_NAMES = ['Pratama', 'Wijaya', 'Saputra', 'Nugraha', 'Hartono', 'Lestari', 'Pramudya', 'Anggraini', 'Firmansyah', 'Maharani'];
  POE.randomName = function (rng) {
    rng = rng || Math.random;
    return FIRST_NAMES[Math.floor(rng() * FIRST_NAMES.length)] + ' ' + LAST_NAMES[Math.floor(rng() * LAST_NAMES.length)];
  };

  POE.rollRoot = function (rng) {
    rng = rng || Math.random;
    var roots = arr('ROOTS'), quals = arr('ROOT_QUALITIES');
    var root = roots.length ? roots[Math.floor(rng() * roots.length)] : { id: 'wood' };
    var quality = quals.length ? quals[0] : { id: 'common' };
    if (quals.length) {
      var total = 0; quals.forEach(function (q) { total += (q.weight || 1); });
      var roll = rng() * total;
      for (var i = 0; i < quals.length; i++) { roll -= (quals[i].weight || 1); if (roll <= 0) { quality = quals[i]; break; } }
    }
    return { id: root.id, qualityId: quality.id };
  };

  function baseResources() {
    return { spiritStone: 120, spiritJade: 0, sectContrib: 0, clanContrib: 0, reputation: 0, merit: 0,
      wood: 40, iron: 20, copper: 0, goldOre: 0, spiritCrystal: 0, beastCore: 0, spiritHerb: 15,
      mysticEssence: 0, immortalStone: 0, food: 60 };
  }

  POE.newState = function (name, originId, rng) {
    rng = rng || Math.random;
    var origin = byId('ORIGINS', originId) || arr('ORIGINS')[0] || null;
    var attrs = { str: 5, dex: 5, life: 5, vital: 5, fortune: 5, absorb: 5, percep: 5 };
    if (origin && origin.stats) Object.keys(attrs).forEach(function (k) { if (isNum(origin.stats[k])) attrs[k] = origin.stats[k]; });
    var tech = arr('TECHNIQUES')[0];
    var facilities = {};
    arr('FACILITIES').forEach(function (f) { facilities[f.id] = 0; });
    var now = Date.now();
    var s = {
      v: 1, name: (name && String(name).trim()) || 'Kultivator Tanpa Nama',
      originId: origin ? origin.id : (originId || 'civilian'),
      createdAt: now, lastSeen: now, playSec: 0, years: 0,
      root: POE.rollRoot(rng), realmIdx: 0, sub: 1, cb: 0, qi: 0, hp: 120, maxHpCache: 120,
      attrs: attrs, resources: baseResources(), inventory: {}, storageLevel: 1,
      cultivating: true, techniqueId: tech ? tech.id : null, techniquesLearned: tech ? [tech.id] : [],
      formationLevel: 0, injuryUntil: 0, buffs: [],
      sect: { id: null, rankIdx: 0, contrib: 0, rep: 0, mission: null },
      clan: { id: null, rankIdx: 0, contrib: 0, mission: null, donations: 0 },
      facilities: facilities, apprentices: [],
      alchemy: { level: 1, exp: 0, queue: null }, blacksmith: { level: 1, exp: 0, queue: null },
      equipment: { owned: {}, equipped: {}, collection: [] },
      skills: { learned: {}, equipped: [] },
      exploration: null, regionsUnlocked: arr('REGIONS').length ? [arr('REGIONS')[0].id] : [],
      kills: {}, bossKills: {}, companions: {}, beasts: [],
      quests: { active: {}, done: {} }, questBase: {}, achievements: {},
      daily: { lastClaim: null, loginStreak: 0, questDate: null, questDone: {} },
      market: { stock: {}, refreshAt: 0 }, titles: [], titleEquipped: null,
      permMult: 1, offlineCapHours: 24,
      stats: { breakthroughs: 0, kills: 0, explores: 0, alchemyMade: 0, crafted: 0, missions: 0,
        clanMissions: 0, talks: 0, feeds: 0, buys: 0, sells: 0, cultivateSec: 0, gifts: 0, arenaWins: 0 },
      log: [], settings: { sound: true, anim: true },
      admin: { unlocked: false, grants: [] }, topupOwned: {}, pendingEvent: null, storySeen: []
    };
    log(s, 'Warisan kultivator kuno membangunkamu. Jalan menuju keabadian dimulai.', 'story');
    return s;
  };
  POE.defaultState = function () { return POE.newState('Tamu', null, function () { return 0.42; }); };

  function deepFill(target, defaults) {
    Object.keys(defaults).forEach(function (k) {
      var dv = defaults[k];
      var dvObj = dv && typeof dv === 'object' && !Array.isArray(dv);
      var tvObj = target[k] && typeof target[k] === 'object' && !Array.isArray(target[k]);
      if (dvObj) {
        /* Save lama/rusak bisa berisi null atau tipe salah (mis. daily: null,
           sect: "x") — ganti dengan default, jangan biarkan crash di UI/engine. */
        if (!tvObj) target[k] = JSON.parse(JSON.stringify(dv));
        else deepFill(target[k], dv);
      } else if (Array.isArray(dv)) {
        if (!Array.isArray(target[k])) target[k] = JSON.parse(JSON.stringify(dv));
      } else if (target[k] === undefined) {
        target[k] = dv;
      }
    });
    return target;
  }
  POE.migrate = function (state) {
    if (!state || typeof state !== 'object' || Array.isArray(state)) return POE.defaultState();
    var d = POE.defaultState();
    deepFill(state, d);
    if (typeof state.name !== 'string' || !state.name.trim()) state.name = d.name;
    state.name = state.name.trim().slice(0, 40);
    // Jaga angka tidak negatif / tidak NaN.
    ['cb', 'qi', 'playSec', 'years', 'realmIdx', 'sub', 'storageLevel', 'formationLevel',
     'permMult', 'offlineCapHours', 'hp', 'injuryUntil', 'createdAt', 'lastSeen'].forEach(function (k) {
      if (!isNum(state[k])) state[k] = d[k];
    });
    state.realmIdx = clamp(Math.floor(state.realmIdx), 0, Math.max(0, arr('REALMS').length - 1 || 15));
    state.sub = clamp(Math.floor(state.sub), 1, 10);
    state.cb = Math.max(0, state.cb); state.qi = Math.max(0, state.qi);
    state.hp = Math.max(1, state.hp); state.injuryUntil = Math.max(0, state.injuryUntil);
    state.storageLevel = Math.max(1, Math.floor(state.storageLevel));
    state.formationLevel = Math.max(0, Math.floor(state.formationLevel));
    Object.keys(state.resources).forEach(function (k) {
      if (!isNum(state.resources[k]) || state.resources[k] < 0) state.resources[k] = 0;
    });
    Object.keys(state.inventory).forEach(function (k) {
      if (!isNum(state.inventory[k]) || state.inventory[k] <= 0) delete state.inventory[k];
    });
    Object.keys(d.attrs).forEach(function (k) {
      if (!isNum(state.attrs[k])) state.attrs[k] = d.attrs[k];
    });
    // ID yang tidak dikenal lagi (save sangat lama / data berubah) -> default aman.
    if (!byId('ROOTS', state.root.id)) state.root.id = d.root.id;
    if (!byId('ROOT_QUALITIES', state.root.qualityId)) state.root.qualityId = d.root.qualityId;
    if (!byId('ORIGINS', state.originId)) state.originId = d.originId;
    if (!byId('TECHNIQUES', state.techniqueId)) state.techniqueId = d.techniqueId;
    ['sect', 'clan'].forEach(function (k) {
      var coll = k === 'sect' ? 'SECTS' : 'CLANS';
      if (state[k].id && !byId(coll, state[k].id)) state[k].id = null;
      state[k].rankIdx = isNum(state[k].rankIdx) ? clamp(Math.floor(state[k].rankIdx), 0, 20) : 0;
      state[k].contrib = isNum(state[k].contrib) ? Math.max(0, state[k].contrib) : 0;
      if (k === 'sect') state[k].rep = isNum(state[k].rep) ? Math.max(0, state[k].rep) : 0;
    });
    if (state.titleEquipped && !byId('TITLES', state.titleEquipped)) state.titleEquipped = null;
    state.regionsUnlocked = state.regionsUnlocked.filter(function (id) { return !!byId('REGIONS', id); });
    if (!state.regionsUnlocked.length) state.regionsUnlocked = d.regionsUnlocked.slice();
    // Berkah Fajar: sanitasi agar klaim dari save lama tidak pernah crash.
    state.daily.lastClaim = isNum(state.daily.lastClaim) ? Math.floor(state.daily.lastClaim) : null;
    state.daily.loginStreak = isNum(state.daily.loginStreak)
      ? clamp(Math.floor(state.daily.loginStreak), 0, 3650) : 0;
    if (!state.daily.questDone || typeof state.daily.questDone !== 'object' || Array.isArray(state.daily.questDone)) {
      state.daily.questDone = {};
    }
    if (typeof state.settings.sound !== 'boolean') state.settings.sound = true;
    if (typeof state.settings.anim !== 'boolean') state.settings.anim = true;
    ['buffs', 'apprentices', 'beasts'].forEach(function (k) {
      state[k] = state[k].filter(function (x) { return x && typeof x === 'object'; });
    });
    state.beasts = state.beasts.filter(function (b) {
      if (!b.beastId && byId('BEASTS', b.id)) b.beastId = b.id;
      if (!byId('BEASTS', b.beastId)) return false;
      b.level = isNum(b.level) ? Math.max(1, Math.floor(b.level)) : 1;
      b.loyalty = isNum(b.loyalty) ? clamp(b.loyalty, 0, 100) : 50;
      b.stage = isNum(b.stage) ? clamp(Math.floor(b.stage), 0, 2) : 0;
      return true;
    });
    state.log = state.log.filter(function (l) { return l && typeof l.text === 'string'; });
    if (state.log.length > 80) state.log.length = 80;
    state.v = 1;
    return state;
  };

  // ---------- Save / Load: IndexedDB + fallback localStorage ----------
  var LS_KEY = 'path-of-eternity-save-v1';
  function lsSave(state) {
    try {
      if (typeof localStorage !== 'undefined') { localStorage.setItem(LS_KEY, JSON.stringify(state)); return true; }
    } catch (e) { /* abaikan */ }
    return false;
  }
  function lsLoad() {
    try {
      if (typeof localStorage !== 'undefined') {
        var raw = localStorage.getItem(LS_KEY);
        if (raw) return POE.migrate(JSON.parse(raw));
      }
    } catch (e) { /* abaikan */ }
    return null;
  }
  function idb() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === 'undefined') return reject(new Error('no-idb'));
      var req = indexedDB.open('path-of-eternity', 1);
      req.onupgradeneeded = function () { req.result.createObjectStore('save'); };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }
  POE.save = function (state) {
    state.lastSeen = Date.now();
    var snapshot = JSON.parse(JSON.stringify(state));
    lsSave(snapshot);
    return idb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction('save', 'readwrite');
        tx.objectStore('save').put(snapshot, 'main');
        tx.oncomplete = function () { db.close(); resolve(true); };
        tx.onerror = function () { db.close(); resolve(false); };
      });
    }).catch(function () { return false; });
  };
  POE.load = function () {
    return idb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction('save', 'readonly');
        var req = tx.objectStore('save').get('main');
        req.onsuccess = function () { db.close(); resolve(req.result ? POE.migrate(req.result) : lsLoad()); };
        req.onerror = function () { db.close(); resolve(lsLoad()); };
      });
    }).catch(function () { return lsLoad(); });
  };
  POE.wipeSave = function () {
    try { if (typeof localStorage !== 'undefined') localStorage.removeItem(LS_KEY); } catch (e) {}
    return idb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction('save', 'readwrite');
        tx.objectStore('save').delete('main');
        tx.oncomplete = function () { db.close(); resolve(true); };
        tx.onerror = function () { db.close(); resolve(false); };
      });
    }).catch(function () { return false; });
  };

  POE.exportSave = function (state) {
    var json = JSON.stringify(state);
    if (typeof Buffer !== 'undefined') return Buffer.from(json, 'utf8').toString('base64');
    return btoa(unescape(encodeURIComponent(json)));
  };
  POE.importSave = function (str) {
    if (!str || typeof str !== 'string') throw new Error('Save kosong.');
    var json;
    try {
      if (typeof Buffer !== 'undefined') json = Buffer.from(str.trim(), 'base64').toString('utf8');
      else json = decodeURIComponent(escape(atob(str.trim())));
    } catch (e) { throw new Error('Format save tidak valid.'); }
    var parsed;
    try { parsed = JSON.parse(json); } catch (e) { throw new Error('Isi save rusak.'); }
    if (!parsed || typeof parsed !== 'object' || typeof parsed.name !== 'string' || !isNum(parsed.realmIdx)) {
      throw new Error('Save bukan milik Path of Eternity.');
    }
    return POE.migrate(parsed);
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = POE;
})();
