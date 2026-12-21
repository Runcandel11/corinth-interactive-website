/* PATH OF ETERNITY — engine kultivasi & semua sistem. Fungsi murni atas state. */
(function () {
  'use strict';
  var POE = (typeof window !== 'undefined' ? (window.POE = window.POE || {}) : (globalThis.POE = globalThis.POE || {}));
  var _ = POE._;
  var byId = _.byId, arr = _.arr, clamp = _.clamp, isNum = _.isNum;
  var addRes = _.addRes, addItem = _.addItem, canAfford = _.canAfford, payCost = _.payCost, gain = _.gain, log = _.log;

  function ok(msg, extra) { var r = { ok: true, msg: msg || 'Berhasil.' }; if (extra) Object.keys(extra).forEach(function (k) { r[k] = extra[k]; }); return r; }
  function fail(msg) { return { ok: false, msg: msg }; }
  function realmOf(state) { return arr('REALMS')[state.realmIdx] || { id: 'mortal', name: 'Mortal', baseReq: 10, growth: 1.35 }; }
  POE.realmOf = realmOf;
  POE.subName = function (sub) { return sub >= 10 ? 'Great Perfection' : 'Level ' + sub; };
  POE.realmLabel = function (state) { return realmOf(state).name + ' ' + POE.subName(state.sub); };

  /* Kurva kebutuhan CB terkalibrasi simulasi idle murni (tests/balance.mjs):
     Foundation ~1,5 hari, Golden Core ~1 minggu, Dao Ancestor ~1 tahun tanpa sistem pendukung. */
  var BASE_REQ = [25, 1200, 100820, 344870, 421780, 757234, 1322487, 3246666, 7802552, 20093921, 50033864, 121860828, 292265117, 693142270, 1630059151, 4154694765];
  POE.realmReq = function (state) {
    var r = realmOf(state);
    var base = BASE_REQ[state.realmIdx] || 10;
    var growth = 1.45;
    return Math.max(1, Math.round(base * Math.pow(growth, state.sub - 1) * (1 + state.realmIdx * 0.35)));
  };
  POE.isMaxRealm = function (state) {
    var total = arr('REALMS').length || 16;
    return state.realmIdx >= total - 1 && state.sub >= 10;
  };

  function bonusOf(obj, key) {
    if (!obj) return 0;
    if (isNum(obj[key])) return obj[key];
    if (obj.bonus && isNum(obj.bonus[key])) return obj.bonus[key];
    return 0;
  }
  function rootBonus(state, key) {
    var root = byId('ROOTS', state.root && state.root.id);
    var q = byId('ROOT_QUALITIES', state.root && state.root.qualityId);
    var b = bonusOf(root, key);
    // bonus data bisa berupa pengali (1.2) atau persen (20); normalkan ke fraksi.
    if (b > 3) b = b / 100; else if (b >= 1) b = b - 1;
    var qm = q && isNum(q.mult) ? q.mult : 1;
    return b * qm;
  }
  function facilityLevel(state, keywords) {
    var total = 0;
    Object.keys(state.facilities || {}).forEach(function (id) {
      var f = byId('FACILITIES', id);
      var hay = (id + ' ' + (f ? f.name : '')).toLowerCase();
      for (var i = 0; i < keywords.length; i++) if (hay.indexOf(keywords[i]) >= 0) { total += state.facilities[id] || 0; break; }
    });
    return total;
  }
  function facilityBonus(state, key) {
    var total = 0;
    Object.keys(state.facilities || {}).forEach(function (id) {
      var f = byId('FACILITIES', id), lvl = state.facilities[id] || 0;
      if (!f || !lvl) return;
      var per = f.bonusPerLevel && isNum(f.bonusPerLevel[key]) ? f.bonusPerLevel[key] : 0;
      if (per > 3) per = per / 100;
      total += per * lvl;
    });
    return total;
  }
  function activeCompanion(state) {
    var best = null, bestAff = -1;
    Object.keys(state.companions || {}).forEach(function (id) {
      var c = state.companions[id];
      if (c && c.affinity > bestAff) { bestAff = c.affinity; best = byId('COMPANIONS', id); }
    });
    return bestAff > 0 ? best : null;
  }
  POE.activeCompanion = activeCompanion;
  function activeBeast(state) {
    var list = state.beasts || [];
    for (var i = 0; i < list.length; i++) if (list[i].active) return list[i];
    return list[0] || null;
  }
  POE.activeBeast = activeBeast;
  function equipStats(state) {
    var tot = { atk: 0, def: 0, hp: 0, crit: 0, critDmg: 0, cultEff: 0, resist: 0, speed: 0 };
    var eq = state.equipment || { owned: {}, equipped: {} };
    Object.keys(eq.equipped || {}).forEach(function (slot) {
      var id = eq.equipped[slot], item = byId('EQUIPMENT', id), own = (eq.owned || {})[id];
      if (!item || !own) return;
      var mult = 1 + (own.enhance || 0) * 0.08 + (own.refine || 0) * 0.12;
      Object.keys(tot).forEach(function (k) {
        var v = item.stats && isNum(item.stats[k]) ? item.stats[k] : 0;
        tot[k] += v * mult;
        if (own.enchantBonus && isNum(own.enchantBonus[k])) tot[k] += own.enchantBonus[k];
      });
    });
    // Set bonus
    arr('EQUIP_SETS').forEach(function (set) {
      if (!Array.isArray(set.pieces)) return;
      var worn = set.pieces.filter(function (pid) {
        return Object.keys(eq.equipped || {}).some(function (s) { return eq.equipped[s] === pid; });
      }).length;
      var b = worn >= 4 ? (set.bonus4 || set.bonus2) : (worn >= 2 ? set.bonus2 : null);
      if (b) Object.keys(tot).forEach(function (k) { if (isNum(b[k])) tot[k] += b[k] > 3 && k === 'cultEff' ? b[k] / 100 : b[k]; });
    });
    return tot;
  }
  POE.equipStats = equipStats;
  function buffMult(state, kind, nowMs) {
    var m = 1;
    (state.buffs || []).forEach(function (b) {
      if (b.kind === kind && (!b.until || b.until > nowMs)) m *= (isNum(b.mult) ? b.mult : 1);
    });
    return m;
  }
  function titleBonus(state, key) {
    var t = byId('TITLES', state.titleEquipped);
    var b = bonusOf(t, key);
    if (b > 3) b = b / 100; else if (b >= 1 && key === 'cult') b = b - 1;
    return b;
  }

  POE.cultRate = function (state, nowMs) {
    nowMs = nowMs || Date.now();
    var base = Math.pow(2.25, state.realmIdx) * (1 + (state.sub - 1) * 0.13);
    var q = byId('ROOT_QUALITIES', state.root && state.root.qualityId);
    var mult = (q && isNum(q.mult) ? q.mult : 1);
    mult *= 1 + rootBonus(state, 'cult');
    var tech = byId('TECHNIQUES', state.techniqueId);
    if (tech && isNum(tech.cultMult)) mult *= tech.cultMult;
    mult *= 1 + (state.formationLevel || 0) * 0.06;
    mult *= 1 + facilityBonus(state, 'cult') + facilityLevel(state, ['cultivation', 'meditation', 'kultivasi', 'meditasi']) * 0.02;
    var sect = byId('SECTS', state.sect && state.sect.id);
    mult *= 1 + Math.max(0, bonusOf(sect, 'cult') > 3 ? bonusOf(sect, 'cult') / 100 : bonusOf(sect, 'cult')) * (1 + (state.sect.rankIdx || 0) * 0.1);
    var clan = byId('CLANS', state.clan && state.clan.id);
    var cb2 = bonusOf(clan, 'cult'); if (cb2 > 3) cb2 = cb2 / 100;
    mult *= 1 + Math.max(0, cb2) * (1 + (state.clan.rankIdx || 0) * 0.1);
    var comp = activeCompanion(state);
    var compB = bonusOf(comp, 'cult'); if (compB > 3) compB = compB / 100;
    mult *= 1 + Math.max(0, compB);
    var es = equipStats(state);
    mult *= 1 + (es.cultEff > 3 ? es.cultEff / 100 : es.cultEff);
    mult *= 1 + titleBonus(state, 'cult');
    mult *= 1 + ((state.attrs && state.attrs.absorb) || 0) * 0.01;
    mult *= buffMult(state, 'cult', nowMs);
    mult *= isNum(state.permMult) && state.permMult > 0 ? state.permMult : 1;
    if (state.injuryUntil && state.injuryUntil > nowMs) mult *= 0.5;
    return base * mult;
  };
  POE.qiRate = function (state, nowMs) {
    return 0.4 * Math.pow(1.9, state.realmIdx) * (1 + (state.formationLevel || 0) * 0.25) *
      (1 + rootBonus(state, 'cult')) * buffMult(state, 'qi', nowMs || Date.now());
  };

  POE.stats = function (state, nowMs) {
    nowMs = nowMs || Date.now();
    var a = state.attrs || {};
    var realmPow = Math.pow(2.05, state.realmIdx) * (1 + (state.sub - 1) * 0.09);
    var es = equipStats(state);
    var sect = byId('SECTS', state.sect && state.sect.id);
    var clan = byId('CLANS', state.clan && state.clan.id);
    var comp = activeCompanion(state);
    var beast = activeBeast(state);
    var beastDef = beast ? byId('BEASTS', beast.beastId) : null;
    var beastAtk = beast ? ((beastDef && beastDef.baseStats && beastDef.baseStats.atk) || 5) * (1 + (beast.level - 1) * 0.15) * (1 + (beast.stage || 0) * 0.6) : 0;
    var skillAtk = 0;
    Object.keys((state.skills && state.skills.learned) || {}).forEach(function (id) {
      var sk = byId('SKILLS', id);
      if (sk && sk.type !== 'cultivation') skillAtk += state.skills.learned[id] * 0.6;
    });
    var atkMult = 1 + rootBonus(state, 'atk') + Math.max(0, bonusOf(sect, 'atk') > 3 ? bonusOf(sect, 'atk') / 100 : bonusOf(sect, 'atk')) +
      Math.max(0, bonusOf(clan, 'atk') > 3 ? bonusOf(clan, 'atk') / 100 : bonusOf(clan, 'atk')) + titleBonus(state, 'atk');
    var atk = ((10 + (a.str || 0) * 2.2 + skillAtk) * realmPow + es.atk + beastAtk * 0.35) * atkMult * buffMult(state, 'atk', nowMs);
    var def = (4 + (a.life || 0) * 1.1) * realmPow + es.def;
    var hp = Math.round((90 + (a.life || 0) * 14 + (a.vital || 0) * 8) * realmPow + es.hp);
    var speed = 10 + (a.dex || 0) * 1.4 + state.realmIdx * 2 + es.speed + rootBonus(state, 'speed') * 20;
    var crit = clamp(0.05 + (a.dex || 0) * 0.004 + (es.crit > 1 ? es.crit / 100 : es.crit), 0, 0.75);
    var critDmg = 1.5 + (es.critDmg > 3 ? es.critDmg / 100 : es.critDmg);
    var resist = clamp(0.03 + state.realmIdx * 0.012 + (es.resist > 1 ? es.resist / 100 : es.resist) + rootBonus(state, 'trib') * 0.4, 0, 0.8);
    var immortalForce = Math.round(atk * 2 + def * 1.6 + hp * 0.25 + speed * 3 + state.realmIdx * 500 + state.sub * 40);
    return { atk: Math.round(atk), def: Math.round(def), hp: hp, maxHp: hp, speed: Math.round(speed),
      crit: crit, critDmg: critDmg, resist: resist, immortalForce: immortalForce, beastAtk: Math.round(beastAtk) };
  };

  // ---------- Produksi & tick ----------
  var JOB_RES = { wood: 'wood', kayu: 'wood', iron: 'iron', besi: 'iron', food: 'food', makanan: 'food',
    herb: 'spiritHerb', kebun: 'spiritHerb', garden: 'spiritHerb', alchemy: 'spiritHerb', forge: 'iron',
    tempa: 'iron', guard: 'merit', jaga: 'merit', stone: 'spiritStone', batu: 'spiritStone', copper: 'copper', gold: 'goldOre' };
  function productionPerSec(state) {
    var out = {};
    var prodMult = 1 + facilityBonus(state, 'prod') + facilityBonus(state, 'production');
    var clan = byId('CLANS', state.clan && state.clan.id);
    var cp = bonusOf(clan, 'prod'); if (cp > 3) cp = cp / 100;
    prodMult *= 1 + Math.max(0, cp);
    (state.apprentices || []).forEach(function (ap) {
      var res = JOB_RES[String(ap.job || 'wood').toLowerCase()] || 'wood';
      var rate = 0.03 * (1 + (ap.level - 1) * 0.25) * (0.6 + (ap.potential || 5) * 0.12) *
        (0.5 + (ap.loyalty || 50) / 100) * (ap.promoted ? 1.8 : 1) * prodMult;
      out[res] = (out[res] || 0) + rate;
    });
    // Fasilitas menghasilkan sendiri perlahan.
    var garden = facilityLevel(state, ['garden', 'kebun']);
    if (garden) out.spiritHerb = (out.spiritHerb || 0) + garden * 0.008 * prodMult;
    var beastFac = facilityLevel(state, ['beast', 'sanctuary']);
    if (beastFac) out.beastCore = (out.beastCore || 0) + beastFac * 0.0015 * prodMult;
    var chamber = facilityLevel(state, ['cultivation', 'kultivasi']);
    if (chamber) out.spiritStone = (out.spiritStone || 0) + chamber * 0.004 * prodMult;
    return out;
  }
  POE.productionPerSec = productionPerSec;

  function rankUpSect(state, events) {
    var ranks = arr('SECT_RANKS');
    while (state.sect.rankIdx < ranks.length - 1) {
      var next = ranks[state.sect.rankIdx + 1];
      if ((state.sect.contrib || 0) >= (next.contrib || 0) && (state.sect.rep || 0) >= (next.rep || 0)) {
        state.sect.rankIdx++;
        events.push({ kind: 'sect', text: 'Naik jabatan sekte: ' + next.name + '!' });
        log(state, 'Naik jabatan sekte menjadi ' + next.name + '.', 'sect');
      } else break;
    }
  }
  function rankUpClan(state, events) {
    var ranks = arr('CLAN_RANKS');
    while (state.clan.rankIdx < ranks.length - 1) {
      var next = ranks[state.clan.rankIdx + 1];
      if ((state.clan.contrib || 0) >= (next.contrib || 0)) {
        state.clan.rankIdx++;
        events.push({ kind: 'clan', text: 'Naik pangkat klan: ' + next.name + '!' });
        log(state, 'Naik pangkat klan menjadi ' + next.name + '.', 'clan');
      } else break;
    }
  }
  var PILL_QUALITY = [
    { id: 'inferior', name: 'Inferior', qty: 1, chance: 0.18 },
    { id: 'normal', name: 'Normal', qty: 1, chance: 0.47 },
    { id: 'superior', name: 'Superior', qty: 2, chance: 0.22 },
    { id: 'perfect', name: 'Perfect', qty: 3, chance: 0.10 },
    { id: 'divine', name: 'Divine', qty: 5, chance: 0.03 }
  ];
  POE.PILL_QUALITY = PILL_QUALITY;

  function finishAlchemy(state, rng, events) {
    var q = state.alchemy.queue; if (!q) return;
    var recipe = byId('RECIPES', q.recipeId);
    state.alchemy.queue = null;
    if (!recipe) return;
    var successChance = clamp((isNum(recipe.success) ? recipe.success : 0.8) +
      (state.alchemy.level - 1) * 0.01 + rootBonus(state, 'alchemy') * 0.5 +
      facilityLevel(state, ['alchemy']) * 0.01, 0.05, 0.99);
    if (rng() > successChance) {
      events.push({ kind: 'alchemy', text: 'Tungku meledak kecil — ' + recipe.name + ' gagal dibuat.' });
      log(state, 'Alchemy gagal: ' + recipe.name + '.', 'alchemy');
      state.alchemy.exp += 4;
      return;
    }
    var roll = rng() - Math.min(0.15, (state.alchemy.level - 1) * 0.008 + (state.attrs.fortune || 0) * 0.004);
    var quality = PILL_QUALITY[1], acc = 0;
    for (var i = 0; i < PILL_QUALITY.length; i++) { acc += PILL_QUALITY[i].chance; if (roll <= acc) { quality = PILL_QUALITY[i]; break; } }
    var pillId = recipe.pillItemId || recipe.resultId || recipe.id;
    addItem(state, pillId, quality.qty);
    state.alchemy.exp += 12; state.stats.alchemyMade++;
    while (state.alchemy.exp >= state.alchemy.level * 100) { state.alchemy.exp -= state.alchemy.level * 100; state.alchemy.level++; }
    var pill = byId('ITEMS', pillId);
    events.push({ kind: 'alchemy', text: 'Pil jadi: ' + (pill ? pill.name : pillId) + ' kualitas ' + quality.name + ' x' + quality.qty + '.' });
    log(state, 'Alchemy berhasil: ' + (pill ? pill.name : pillId) + ' (' + quality.name + ') x' + quality.qty + '.', 'alchemy');
  }
  function finishCraft(state, events) {
    var q = state.blacksmith.queue; if (!q) return;
    var item = byId('EQUIPMENT', q.equipId);
    state.blacksmith.queue = null;
    if (!item) return;
    if (!state.equipment.owned[item.id]) state.equipment.owned[item.id] = { enhance: 0, refine: 0, enchant: 0 };
    if (state.equipment.collection.indexOf(item.id) < 0) state.equipment.collection.push(item.id);
    state.blacksmith.exp += 12; state.stats.crafted++;
    while (state.blacksmith.exp >= state.blacksmith.level * 100) { state.blacksmith.exp -= state.blacksmith.level * 100; state.blacksmith.level++; }
    events.push({ kind: 'forge', text: 'Tempaan selesai: ' + item.name + '.' });
    log(state, 'Blacksmith selesai: ' + item.name + '.', 'forge');
  }
  function finishExplore(state, rng, events) {
    var ex = state.exploration; if (!ex) return;
    var region = byId('REGIONS', ex.regionId);
    state.exploration = null;
    if (!region) return;
    var modeMult = ex.mode === 'deep' ? 3.2 : (ex.mode === 'normal' ? 1.8 : 1);
    var threat = isNum(region.threat) ? region.threat : (state.realmIdx + 1);
    var reward = { spiritStone: Math.round((18 + threat * 14) * modeMult * (0.7 + rng() * 0.8)) };
    (region.resources || []).forEach(function (resId) {
      reward[resId] = (reward[resId] || 0) + Math.max(1, Math.round((3 + threat * 2) * modeMult * (0.5 + rng())));
    });
    if (rng() < 0.3) reward.beastCore = (reward.beastCore || 0) + 1 + Math.floor(rng() * threat);
    if (rng() < 0.18) reward.spiritCrystal = (reward.spiritCrystal || 0) + 1;
    var got = gain(state, reward);
    state.cb += Math.round(POE.cultRate(state) * 20 * modeMult);
    state.stats.explores++;
    events.push({ kind: 'explore', text: 'Eksplorasi ' + region.name + ' selesai. Rampasan masuk tas.', reward: got });
    log(state, 'Eksplorasi ' + region.name + ' selesai.', 'explore');
    var evs = arr('EVENTS');
    if (evs.length && rng() < 0.55) {
      var ev = evs[Math.floor(rng() * evs.length)];
      state.pendingEvent = { id: ev.id, regionId: region.id };
      events.push({ kind: 'event', text: ev.name, eventId: ev.id });
    }
  }
  POE.resolveEvent = function (state, choiceIdx, rng) {
    rng = rng || Math.random;
    if (!state.pendingEvent) return fail('Tidak ada kejadian yang menunggu.');
    var ev = byId('EVENTS', state.pendingEvent.id);
    state.pendingEvent = null;
    if (!ev || !Array.isArray(ev.choices) || !ev.choices[choiceIdx]) return fail('Pilihan tidak valid.');
    var choice = ev.choices[choiceIdx];
    var eff = choice.effect || {};
    var got = gain(state, eff.resources || eff.reward || {});
    if (isNum(eff.cb)) state.cb = Math.max(0, state.cb + eff.cb);
    if (eff.itemId) addItem(state, eff.itemId, eff.qty || 1);
    if (eff.buff) POE.addBuff(state, eff.buff.kind || 'cult', eff.buff.mult || 1.5, eff.buff.durSec || 600, ev.name);
    if (isNum(eff.affinity)) {
      var comp = activeCompanion(state);
      if (comp && state.companions[comp.id]) state.companions[comp.id].affinity += eff.affinity;
    }
    log(state, ev.name + ' — ' + choice.label + '.', 'event');
    return ok(choice.result || 'Kejadian berlalu, pengalaman bertambah.', { reward: got });
  };
  POE.addBuff = function (state, kind, mult, durSec, label, nowMs) {
    nowMs = nowMs || Date.now();
    state.buffs = state.buffs || [];
    state.buffs.push({ kind: kind, mult: mult, until: durSec ? nowMs + durSec * 1000 : 0, label: label || kind });
    return state.buffs[state.buffs.length - 1];
  };

  POE.tick = function (state, dtSec, nowMs, rng) {
    rng = rng || Math.random;
    nowMs = nowMs || Date.now();
    dtSec = clamp(dtSec, 0, 7 * 86400);
    var events = [];
    if (dtSec <= 0) return events;
    state.playSec += dtSec;
    state.years = Math.floor(state.playSec / 3600);
    state.lastSeen = nowMs;
    if (state.cultivating) {
      state.cb += POE.cultRate(state, nowMs) * dtSec;
      state.stats.cultivateSec += dtSec;
    }
    state.qi += POE.qiRate(state, nowMs) * dtSec;
    var prod = productionPerSec(state);
    Object.keys(prod).forEach(function (resId) { addRes(state, resId, prod[resId] * dtSec); });
    // Murid: exp & loyalitas perlahan
    (state.apprentices || []).forEach(function (ap) {
      ap.exp = (ap.exp || 0) + dtSec * 0.02;
      while (ap.exp >= ap.level * 60) { ap.exp -= ap.level * 60; ap.level++; }
      ap.loyalty = clamp((ap.loyalty || 50) + dtSec * 0.0005, 0, 100);
    });
    // Misi sekte & klan
    if (state.sect.mission && state.sect.mission.endsAt <= nowMs) {
      var m = byId('SECT_MISSIONS', state.sect.mission.id);
      state.sect.mission = null;
      if (m) {
        gain(state, m.reward || {});
        state.stats.missions++;
        events.push({ kind: 'sect', text: 'Misi sekte selesai: ' + m.name + '.' });
        log(state, 'Misi sekte selesai: ' + m.name + '.', 'sect');
        rankUpSect(state, events);
      }
    }
    if (state.clan.mission && state.clan.mission.endsAt <= nowMs) {
      var cm = byId('CLAN_MISSIONS', state.clan.mission.id);
      state.clan.mission = null;
      if (cm) {
        var r = cm.reward || {};
        if (isNum(r.clanContrib)) state.clan.contrib += r.clanContrib;
        var rest = {}; Object.keys(r).forEach(function (k) { if (k !== 'clanContrib') rest[k] = r[k]; });
        gain(state, rest);
        state.stats.clanMissions = (state.stats.clanMissions || 0) + 1;
        events.push({ kind: 'clan', text: 'Misi klan selesai: ' + cm.name + '.' });
        log(state, 'Misi klan selesai: ' + cm.name + '.', 'clan');
        rankUpClan(state, events);
      }
    }
    if (state.alchemy.queue && state.alchemy.queue.endsAt <= nowMs) finishAlchemy(state, rng, events);
    if (state.blacksmith.queue && state.blacksmith.queue.endsAt <= nowMs) finishCraft(state, events);
    if (state.exploration && state.exploration.endsAt <= nowMs) finishExplore(state, rng, events);
    state.buffs = (state.buffs || []).filter(function (b) { return !b.until || b.until > nowMs; });
    var st = POE.stats(state, nowMs);
    state.maxHpCache = st.maxHp;
    if (!isNum(state.hp) || state.hp <= 0) state.hp = st.maxHp;
    state.hp = Math.min(st.maxHp, state.hp + st.maxHp * 0.002 * dtSec);
    return events;
  };

  POE.offline = function (state, nowMs, rng) {
    nowMs = nowMs || Date.now();
    var last = state.lastSeen || nowMs;
    var rawSec = Math.max(0, Math.floor((nowMs - last) / 1000));
    var capSec = Math.max(1, state.offlineCapHours || 24) * 3600;
    var sec = Math.min(rawSec, capSec);
    var beforeCb = state.cb, beforeRes = JSON.parse(JSON.stringify(state.resources || {}));
    var events = sec > 0 ? POE.tick(state, sec, nowMs, rng) : [];
    var resGain = {};
    Object.keys(state.resources || {}).forEach(function (k) {
      var d = Math.floor((state.resources[k] || 0) - (beforeRes[k] || 0));
      if (d > 0) resGain[k] = d;
    });
    state.lastSeen = nowMs;
    return { sec: sec, rawSec: rawSec, capped: rawSec > capSec, cb: Math.floor(state.cb - beforeCb),
      resources: resGain, events: events };
  };

  // ---------- Breakthrough & Tribulation ----------
  POE.breakthroughChance = function (state, nowMs) {
    nowMs = nowMs || Date.now();
    var chance = 0.95 - state.realmIdx * 0.04 - (state.sub - 1) * 0.012;
    if (state.sub >= 10) chance -= 0.08;
    chance += rootBonus(state, 'trib') * 0.3 + ((state.attrs && state.attrs.percep) || 0) * 0.004;
    var tech = byId('TECHNIQUES', state.techniqueId);
    if (tech && isNum(tech.breakBonus)) chance += tech.breakBonus;
    (state.buffs || []).forEach(function (b) {
      if (b.kind === 'breakthrough' && (!b.until || b.until > nowMs)) chance += isNum(b.mult) ? (b.mult > 1 ? b.mult - 1 : b.mult) : 0.1;
    });
    return clamp(chance, 0.05, 0.99);
  };
  POE.tribulation = function (state, rng, nowMs) {
    rng = rng || Math.random; nowMs = nowMs || Date.now();
    var types = arr('TRIBULATIONS');
    var type = types.length ? types[Math.floor(rng() * types.length)] : { id: 'lightning', name: 'Tribulasi Petir', powerMult: 1 };
    var waves = 3 + state.realmIdx;
    var st = POE.stats(state, nowMs);
    var power = (isNum(type.powerMult) ? type.powerMult : 1) * Math.pow(1.55, state.realmIdx);
    var defense = (st.def * 1.4 + st.hp * 0.08) * (1 + st.resist) * (1 + rootBonus(state, 'trib'));
    var shield = buffMult(state, 'tribulation', nowMs);
    var survived = 0;
    for (var w = 0; w < waves; w++) {
      var strike = power * (26 + w * 9) * (0.75 + rng() * 0.6);
      if (defense * shield * (0.8 + rng() * 0.5) >= strike) survived++;
      else break;
    }
    return { type: type.id, typeName: type.name, waves: waves, survived: survived, passed: survived >= waves };
  };
  POE.breakthrough = function (state, rng, nowMs) {
    rng = rng || Math.random; nowMs = nowMs || Date.now();
    if (POE.isMaxRealm(state)) return fail('Kau sudah di puncak Dao Ancestor Great Perfection.');
    var req = POE.realmReq(state);
    if (state.cb < req) return fail('Cultivation Base kurang: butuh ' + POE.fmt(req) + ', punya ' + POE.fmt(state.cb) + '.');
    var nextRealm = state.sub >= 10;
    var target = nextRealm ? arr('REALMS')[state.realmIdx + 1] : realmOf(state);
    var needsTrib = nextRealm && target && (target.tribulation || state.realmIdx >= 3);
    var trib = null;
    var chance = POE.breakthroughChance(state, nowMs);
    // Konsumsi buff breakthrough sekali pakai.
    state.buffs = (state.buffs || []).filter(function (b) { return b.kind !== 'breakthrough'; });
    if (needsTrib) {
      trib = POE.tribulation(state, rng, nowMs);
      state.buffs = (state.buffs || []).filter(function (b) { return b.kind !== 'tribulation'; });
      if (!trib.passed) chance *= 0.35;
    }
    if (rng() > chance) {
      var loss = Math.round(req * (0.15 + rng() * 0.15));
      state.cb = Math.max(0, state.cb - loss);
      state.injuryUntil = nowMs + 10 * 60 * 1000;
      state.hp = Math.max(1, Math.floor((state.hp || 100) * 0.6));
      log(state, 'Breakthrough gagal. Kehilangan ' + POE.fmt(loss) + ' CB dan cedera kultivasi 10 menit.', 'breakthrough');
      return { ok: true, success: false, tribulation: trib, loss: loss, chance: chance,
        msg: 'Breakthrough gagal! Kehilangan ' + POE.fmt(loss) + ' CB, efisiensi kultivasi separuh selama 10 menit. Progres realm aman.' };
    }
    state.cb -= req;
    if (nextRealm) { state.realmIdx++; state.sub = 1; } else state.sub++;
    state.stats.breakthroughs++;
    state.injuryUntil = 0;
    var st = POE.stats(state, nowMs);
    state.hp = st.maxHp; state.maxHpCache = st.maxHp;
    var reward = { spiritStone: Math.round(40 * Math.pow(2.1, state.realmIdx)) };
    gain(state, reward, true);
    arr('REGIONS').forEach(function (r) {
      if ((r.reqRealmIdx || 0) <= state.realmIdx && state.regionsUnlocked.indexOf(r.id) < 0) state.regionsUnlocked.push(r.id);
    });
    var label = POE.realmLabel(state);
    log(state, 'Breakthrough berhasil! Kini ' + label + '.', 'breakthrough');
    return { ok: true, success: true, tribulation: trib, chance: chance, reward: reward,
      msg: (trib ? trib.typeName + ' dilewati (' + trib.survived + '/' + trib.waves + ' gelombang). ' : '') +
        'Breakthrough berhasil! Kini ' + label + '.' };
  };

  // ---------- Sekte & Klan ----------
  function reqRealmOf(obj) {
    if (!obj) return 0;
    if (isNum(obj.reqRealmIdx)) return obj.reqRealmIdx;
    if (isNum(obj.reqRealm)) return obj.reqRealm;
    if (typeof obj.reqRealm === 'string') {
      var realms = arr('REALMS');
      for (var i = 0; i < realms.length; i++) if (realms[i].id === obj.reqRealm || realms[i].name === obj.reqRealm) return i;
    }
    return 0;
  }
  POE.joinSect = function (state, sectId) {
    var sect = byId('SECTS', sectId);
    if (!sect) return fail('Sekte tidak ditemukan.');
    if (state.sect.id === sectId) return fail('Kau sudah anggota sekte ini.');
    if (state.realmIdx < reqRealmOf(sect)) return fail('Realm belum cukup untuk ' + sect.name + '.');
    var switching = !!state.sect.id;
    state.sect = { id: sectId, rankIdx: 0, contrib: switching ? Math.floor((state.sect.contrib || 0) / 2) : 0,
      rep: state.sect.rep || 0, mission: null };
    log(state, 'Bergabung dengan ' + sect.name + '.', 'sect');
    return ok('Selamat datang di ' + sect.name + '.' + (switching ? ' Kontribusi lama terpangkas separuh.' : ''));
  };
  POE.leaveSect = function (state) {
    if (!state.sect.id) return fail('Kau belum punya sekte.');
    var sect = byId('SECTS', state.sect.id);
    state.sect = { id: null, rankIdx: 0, contrib: 0, rep: Math.floor((state.sect.rep || 0) / 2), mission: null };
    return ok('Kau meninggalkan ' + (sect ? sect.name : 'sekte') + '.');
  };
  POE.startSectMission = function (state, missionId, nowMs) {
    nowMs = nowMs || Date.now();
    if (!state.sect.id) return fail('Gabung sekte dulu.');
    if (state.sect.mission) return fail('Misi sekte lain masih berjalan.');
    var m = byId('SECT_MISSIONS', missionId);
    if (!m) return fail('Misi tidak ditemukan.');
    if ((state.sect.rankIdx || 0) < (m.reqRank || 0)) return fail('Jabatan sekte belum cukup untuk misi ini.');
    state.sect.mission = { id: missionId, startedAt: nowMs, endsAt: nowMs + (m.durSec || 300) * 1000 };
    return ok('Misi sekte dimulai: ' + m.name + ' (' + POE.fmtTime(m.durSec || 300) + ').');
  };
  POE.joinClan = function (state, clanId) {
    var clan = byId('CLANS', clanId);
    if (!clan) return fail('Klan tidak ditemukan.');
    if (state.clan.id === clanId) return fail('Kau sudah anggota klan ini.');
    if (state.realmIdx < reqRealmOf(clan)) return fail('Realm belum cukup untuk ' + clan.name + '.');
    state.clan = { id: clanId, rankIdx: 0, contrib: 0, mission: null, donations: 0 };
    log(state, 'Bergabung dengan klan ' + clan.name + '.', 'clan');
    return ok('Selamat datang di klan ' + clan.name + '.');
  };
  POE.leaveClan = function (state) {
    if (!state.clan.id) return fail('Kau belum punya klan.');
    var clan = byId('CLANS', state.clan.id);
    state.clan = { id: null, rankIdx: 0, contrib: 0, mission: null, donations: 0 };
    return ok('Kau meninggalkan klan ' + (clan ? clan.name : '') + '.');
  };
  POE.startClanMission = function (state, missionId, nowMs) {
    nowMs = nowMs || Date.now();
    if (!state.clan.id) return fail('Gabung klan dulu.');
    if (state.clan.mission) return fail('Misi klan lain masih berjalan.');
    var m = byId('CLAN_MISSIONS', missionId);
    if (!m) return fail('Misi klan tidak ditemukan.');
    state.clan.mission = { id: missionId, startedAt: nowMs, endsAt: nowMs + (m.durSec || 300) * 1000 };
    return ok('Misi klan dimulai: ' + m.name + ' (' + POE.fmtTime(m.durSec || 300) + ').');
  };
  POE.donateClan = function (state, amount) {
    if (!state.clan.id) return fail('Gabung klan dulu.');
    amount = Math.floor(amount || 0);
    if (amount <= 0) return fail('Jumlah donasi tidak valid.');
    if (!payCost(state, { spiritStone: amount })) return fail('Spirit Stone tidak cukup.');
    var contrib = Math.max(1, Math.floor(amount / 5));
    state.clan.contrib += contrib;
    state.clan.donations = (state.clan.donations || 0) + amount;
    addRes(state, 'merit', Math.floor(amount / 50));
    var events = []; rankUpClan(state, events);
    return ok('Donasi ' + POE.fmt(amount) + ' Spirit Stone diterima klan. +' + contrib + ' kontribusi klan.' +
      (events.length ? ' ' + events[0].text : ''));
  };

  // ---------- Kediaman & Murid ----------
  POE.facilityCost = function (state, facilityId) {
    var f = byId('FACILITIES', facilityId);
    if (!f) return null;
    var lvl = (state.facilities || {})[facilityId] || 0;
    var growth = isNum(f.growth) ? f.growth : 1.55;
    return _.scaleCost(f.baseCost || { spiritStone: 60, wood: 30 }, Math.pow(growth, lvl));
  };
  POE.upgradeFacility = function (state, facilityId) {
    var f = byId('FACILITIES', facilityId);
    if (!f) return fail('Fasilitas tidak ditemukan.');
    var lvl = (state.facilities || {})[facilityId] || 0;
    if (lvl >= 50) return fail(f.name + ' sudah level maksimum (50).');
    var cost = POE.facilityCost(state, facilityId);
    if (!payCost(state, cost)) return fail('Material tidak cukup untuk meningkatkan ' + f.name + '.');
    state.facilities[facilityId] = lvl + 1;
    log(state, f.name + ' naik ke level ' + (lvl + 1) + '.', 'dwelling');
    return ok(f.name + ' kini level ' + (lvl + 1) + '.');
  };
  POE.apprenticeCap = function (state) {
    return 3 + facilityLevel(state, ['apprentice', 'residence', 'murid']) * 2 + Math.floor(state.realmIdx / 2);
  };
  POE.recruitApprentice = function (state, rng) {
    rng = rng || Math.random;
    if ((state.apprentices || []).length >= POE.apprenticeCap(state)) {
      return fail('Kediaman murid penuh (' + POE.apprenticeCap(state) + '). Tingkatkan Apprentice Residence.');
    }
    var cost = { spiritStone: 50 + state.apprentices.length * 40, food: 20 };
    if (!payCost(state, cost)) return fail('Butuh ' + cost.spiritStone + ' Spirit Stone dan 20 makanan untuk merekrut murid.');
    var roots = arr('ROOTS');
    var jobs = ['wood', 'iron', 'food', 'herb', 'guard'];
    var ap = {
      id: 'ap' + Date.now().toString(36) + Math.floor(rng() * 1e6).toString(36),
      name: POE.randomName(rng), level: 1, potential: 3 + Math.floor(rng() * 8),
      rootId: roots.length ? roots[Math.floor(rng() * roots.length)].id : 'wood',
      skill: ['Rajin', 'Teliti', 'Kuat', 'Cekatan', 'Sabar'][Math.floor(rng() * 5)],
      job: jobs[Math.floor(rng() * jobs.length)], loyalty: 45 + Math.floor(rng() * 30), exp: 0, promoted: false
    };
    state.apprentices.push(ap);
    log(state, 'Murid baru bergabung: ' + ap.name + '.', 'dwelling');
    return ok(ap.name + ' bergabung sebagai murid (potensi ' + ap.potential + '/10).', { apprentice: ap });
  };
  function findApprentice(state, id) {
    var list = state.apprentices || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  POE.assignApprentice = function (state, apprenticeId, job) {
    var ap = findApprentice(state, apprenticeId);
    if (!ap) return fail('Murid tidak ditemukan.');
    if (!JOB_RES[String(job || '').toLowerCase()]) return fail('Tugas tidak dikenal.');
    ap.job = job;
    return ok(ap.name + ' kini bertugas: ' + job + '.');
  };
  POE.trainApprentice = function (state, apprenticeId) {
    var ap = findApprentice(state, apprenticeId);
    if (!ap) return fail('Murid tidak ditemukan.');
    var cost = { spiritStone: 20 + ap.level * 10, food: 10 };
    if (!payCost(state, cost)) return fail('Material latihan murid tidak cukup.');
    ap.exp = (ap.exp || 0) + 40 + ap.potential * 4;
    ap.loyalty = clamp((ap.loyalty || 50) + 3, 0, 100);
    while (ap.exp >= ap.level * 60) { ap.exp -= ap.level * 60; ap.level++; }
    return ok(ap.name + ' berlatih. Level ' + ap.level + ', loyalitas ' + Math.round(ap.loyalty) + '.');
  };
  POE.promoteApprentice = function (state, apprenticeId) {
    var ap = findApprentice(state, apprenticeId);
    if (!ap) return fail('Murid tidak ditemukan.');
    if (ap.promoted) return fail(ap.name + ' sudah murid inti.');
    if (ap.level < 10) return fail('Murid harus level 10 untuk promosi (kini ' + ap.level + ').');
    if ((ap.loyalty || 0) < 70) return fail('Loyalitas murid harus 70+ (kini ' + Math.round(ap.loyalty || 0) + ').');
    if (!payCost(state, { merit: 20, spiritStone: 200 })) return fail('Butuh 20 Merit dan 200 Spirit Stone untuk promosi.');
    ap.promoted = true;
    log(state, ap.name + ' dipromosikan menjadi murid inti.', 'dwelling');
    return ok(ap.name + ' kini murid inti. Produktivitas naik 80%.');
  };

  // ---------- Alchemy & Blacksmith ----------
  POE.startAlchemy = function (state, recipeId, nowMs) {
    nowMs = nowMs || Date.now();
    if (state.alchemy.queue) return fail('Tungku alchemy masih bekerja.');
    var recipe = byId('RECIPES', recipeId);
    if (!recipe) return fail('Resep tidak ditemukan.');
    if (state.realmIdx < (recipe.reqRealmIdx || 0)) return fail('Realm belum cukup untuk resep ini.');
    if (!payCost(state, recipe.ingredients || {})) return fail('Bahan alchemy tidak cukup.');
    var timeSec = Math.max(5, Math.round((recipe.timeSec || 60) / (1 + facilityLevel(state, ['alchemy']) * 0.08 + (state.alchemy.level - 1) * 0.03)));
    state.alchemy.queue = { recipeId: recipeId, startedAt: nowMs, endsAt: nowMs + timeSec * 1000 };
    return ok('Meracik ' + recipe.name + ' (' + POE.fmtTime(timeSec) + ').', { timeSec: timeSec });
  };
  POE.startCraft = function (state, equipId, nowMs) {
    nowMs = nowMs || Date.now();
    if (state.blacksmith.queue) return fail('Bengkel tempa masih bekerja.');
    var item = byId('EQUIPMENT', equipId);
    if (!item) return fail('Equipment tidak ditemukan.');
    if (state.realmIdx < (item.reqRealmIdx || 0)) return fail('Realm belum cukup untuk menempa ini.');
    var craft = item.craft || {};
    if (!payCost(state, craft.ingredients || { iron: 20, spiritStone: 50 })) return fail('Bahan tempa tidak cukup.');
    var timeSec = Math.max(5, Math.round((craft.timeSec || 90) / (1 + facilityLevel(state, ['blacksmith', 'forge', 'tempa']) * 0.08 + (state.blacksmith.level - 1) * 0.03)));
    state.blacksmith.queue = { equipId: equipId, startedAt: nowMs, endsAt: nowMs + timeSec * 1000 };
    return ok('Menempa ' + item.name + ' (' + POE.fmtTime(timeSec) + ').', { timeSec: timeSec });
  };
  function ownedEquip(state, equipId) {
    var item = byId('EQUIPMENT', equipId);
    if (!item) return { error: 'Equipment tidak ditemukan.' };
    var own = state.equipment.owned[equipId];
    if (!own) return { error: 'Kau belum memiliki equipment ini.' };
    return { item: item, own: own };
  }
  POE.enhanceEquip = function (state, equipId) {
    var r = ownedEquip(state, equipId); if (r.error) return fail(r.error);
    if ((r.own.enhance || 0) >= 15) return fail('Enhancement sudah +15 maksimum.');
    var cost = { iron: 8 + r.own.enhance * 6, spiritStone: 40 + r.own.enhance * 45 };
    if (!payCost(state, cost)) return fail('Material enhancement tidak cukup.');
    r.own.enhance = (r.own.enhance || 0) + 1;
    return ok(r.item.name + ' kini +' + r.own.enhance + '.');
  };
  POE.refineEquip = function (state, equipId) {
    var r = ownedEquip(state, equipId); if (r.error) return fail(r.error);
    if ((r.own.refine || 0) >= 10) return fail('Refinement sudah maksimum.');
    var cost = { spiritCrystal: 1 + r.own.refine, spiritStone: 120 + r.own.refine * 110 };
    if (!payCost(state, cost)) return fail('Material refinement tidak cukup.');
    r.own.refine = (r.own.refine || 0) + 1;
    return ok(r.item.name + ' refinement tingkat ' + r.own.refine + '.');
  };
  POE.enchantEquip = function (state, equipId, rng) {
    rng = rng || Math.random;
    var r = ownedEquip(state, equipId); if (r.error) return fail(r.error);
    var cost = { mysticEssence: 1 + (r.own.enchant || 0), spiritStone: 150 };
    if (!payCost(state, cost)) return fail('Material enchantment tidak cukup.');
    var keys = ['atk', 'def', 'hp', 'crit', 'cultEff'];
    var key = keys[Math.floor(rng() * keys.length)];
    r.own.enchant = (r.own.enchant || 0) + 1;
    r.own.enchantBonus = r.own.enchantBonus || {};
    var add = key === 'crit' ? 0.01 : (key === 'cultEff' ? 0.02 : 4 + Math.floor(rng() * 10) * (1 + state.realmIdx));
    r.own.enchantBonus[key] = (r.own.enchantBonus[key] || 0) + add;
    return ok(r.item.name + ' ter-enchant: +' + key + '.');
  };
  POE.equipItem = function (state, equipId) {
    var r = ownedEquip(state, equipId); if (r.error) return fail(r.error);
    if (state.realmIdx < (r.item.reqRealmIdx || 0)) return fail('Realm belum cukup memakai ini.');
    state.equipment.equipped[r.item.slot] = equipId;
    return ok(r.item.name + ' dipakai di slot ' + r.item.slot + '.');
  };
  POE.unequipItem = function (state, slot) {
    if (!state.equipment.equipped[slot]) return fail('Slot kosong.');
    delete state.equipment.equipped[slot];
    return ok('Equipment dilepas dari slot ' + slot + '.');
  };

  // ---------- Skill & Teknik ----------
  POE.learnSkill = function (state, skillId) {
    var sk = byId('SKILLS', skillId);
    if (!sk) return fail('Skill tidak ditemukan.');
    if (state.skills.learned[skillId]) return fail('Skill sudah dipelajari. Naikkan levelnya.');
    if (state.realmIdx < (sk.reqRealmIdx || 0)) return fail('Realm belum cukup untuk skill ini.');
    var cost = sk.learnCost && Object.keys(sk.learnCost).length ? sk.learnCost : { qi: 40 + (sk.reqRealmIdx || 0) * 120 };
    if (!payCost(state, cost)) return fail('Biaya belajar skill tidak cukup.');
    state.skills.learned[skillId] = 1;
    if (state.skills.equipped.length < 4 && sk.type !== 'cultivation' && sk.type !== 'passive') state.skills.equipped.push(skillId);
    return ok('Skill dipelajari: ' + sk.name + '.');
  };
  POE.upgradeSkill = function (state, skillId) {
    var sk = byId('SKILLS', skillId);
    if (!sk) return fail('Skill tidak ditemukan.');
    var lvl = state.skills.learned[skillId];
    if (!lvl) return fail('Pelajari skill ini dulu.');
    if (lvl >= 20) return fail('Skill sudah level maksimum.');
    var cost = { qi: Math.round(30 * Math.pow(1.7, lvl)) };
    if (!payCost(state, cost)) return fail('Qi tidak cukup (' + POE.fmt(cost.qi) + ').');
    state.skills.learned[skillId] = lvl + 1;
    return ok(sk.name + ' naik ke level ' + (lvl + 1) + '.');
  };
  POE.equipSkill = function (state, skillId, slotIdx) {
    if (!state.skills.learned[skillId]) return fail('Skill belum dipelajari.');
    var eq = state.skills.equipped;
    var existing = eq.indexOf(skillId);
    if (existing >= 0) eq.splice(existing, 1);
    if (isNum(slotIdx) && slotIdx >= 0 && slotIdx < 4) eq.splice(slotIdx, 0, skillId);
    else eq.push(skillId);
    state.skills.equipped = eq.slice(0, 4);
    return ok('Skill dipasang ke slot tempur.');
  };
  POE.learnTechnique = function (state, techniqueId) {
    var tech = byId('TECHNIQUES', techniqueId);
    if (!tech) return fail('Teknik tidak ditemukan.');
    state.techniquesLearned = state.techniquesLearned || [];
    if (state.techniquesLearned.indexOf(techniqueId) < 0) {
      if (state.realmIdx < (tech.reqRealmIdx || 0)) return fail('Realm belum cukup untuk teknik ini.');
      var cost = tech.learnCost && Object.keys(tech.learnCost).length ? tech.learnCost : { spiritStone: 100 };
      if (!payCost(state, cost)) return fail('Biaya mempelajari teknik tidak cukup.');
      state.techniquesLearned.push(techniqueId);
    }
    state.techniqueId = techniqueId;
    return ok('Teknik kultivasi aktif: ' + tech.name + '.');
  };
  POE.upgradeFormation = function (state) {
    var lvl = state.formationLevel || 0;
    if (lvl >= 30) return fail('Formasi pengumpul Qi sudah maksimum.');
    var cost = { spiritStone: Math.round(80 * Math.pow(1.6, lvl)), spiritCrystal: lvl >= 5 ? Math.floor(lvl / 3) : 0 };
    if (!cost.spiritCrystal) delete cost.spiritCrystal;
    if (!payCost(state, cost)) return fail('Material formasi tidak cukup.');
    state.formationLevel = lvl + 1;
    return ok('Formasi Pengumpul Qi tingkat ' + (lvl + 1) + '.');
  };
  POE.upgradeStorage = function (state) {
    var lvl = state.storageLevel || 1;
    if (lvl >= 20) return fail('Penyimpanan sudah maksimum.');
    var cost = { wood: Math.round(80 * Math.pow(1.7, lvl - 1)), spiritStone: Math.round(60 * Math.pow(1.7, lvl - 1)) };
    if (!payCost(state, cost)) return fail('Material perluasan gudang tidak cukup.');
    state.storageLevel = lvl + 1;
    return ok('Kapasitas gudang naik menjadi ' + POE.fmt(_.storageCap(state)) + ' per material.');
  };
  var EXCHANGE = {
    'spiritJade>spiritStone': 120, 'spiritStone>spiritJade': 1 / 180,
    'merit>spiritStone': 25, 'sectContrib>spiritStone': 8, 'clanContrib>spiritStone': 8,
    'spiritCrystal>spiritStone': 300, 'immortalStone>spiritJade': 40, 'mysticEssence>spiritStone': 500
  };
  POE.exchange = function (state, fromId, toId, amount) {
    amount = Math.floor(amount || 0);
    if (amount <= 0) return fail('Jumlah tukar tidak valid.');
    var rate = EXCHANGE[fromId + '>' + toId];
    if (!rate) return fail('Penukaran ini tidak tersedia di market.');
    if (!payCost(state, (function () { var c = {}; c[fromId] = amount; return c; })())) return fail('Saldo tidak cukup.');
    var got = Math.max(1, Math.floor(amount * rate));
    addRes(state, toId, got, true);
    return ok('Menukar ' + POE.fmt(amount) + ' ' + fromId + ' menjadi ' + POE.fmt(got) + ' ' + toId + '.', { got: got });
  };

  // ---------- Eksplorasi ----------
  var EXPLORE_MODES = { short: { sec: 60, food: 5, label: 'Singkat' }, normal: { sec: 300, food: 15, label: 'Normal' }, deep: { sec: 900, food: 40, label: 'Mendalam' } };
  POE.EXPLORE_MODES = EXPLORE_MODES;
  POE.startExplore = function (state, regionId, mode, nowMs) {
    nowMs = nowMs || Date.now();
    if (state.exploration) return fail('Eksplorasi lain masih berjalan.');
    var region = byId('REGIONS', regionId);
    if (!region) return fail('Wilayah tidak ditemukan.');
    if (state.realmIdx < (region.reqRealmIdx || 0)) return fail('Realm belum cukup menjelajahi ' + region.name + '.');
    var m = EXPLORE_MODES[mode] || EXPLORE_MODES.short;
    if (!payCost(state, { food: m.food })) return fail('Makanan tidak cukup untuk eksplorasi ' + m.label.toLowerCase() + ' (' + m.food + ').');
    if (state.regionsUnlocked.indexOf(regionId) < 0) state.regionsUnlocked.push(regionId);
    state.exploration = { regionId: regionId, mode: mode || 'short', startedAt: nowMs, endsAt: nowMs + m.sec * 1000 };
    return ok('Eksplorasi ' + m.label.toLowerCase() + ' ke ' + region.name + ' dimulai (' + POE.fmtTime(m.sec) + ').');
  };

  // ---------- Item ----------
  POE.useItem = function (state, itemId, rng, nowMs) {
    rng = rng || Math.random; nowMs = nowMs || Date.now();
    var item = byId('ITEMS', itemId);
    if (!item) return fail('Item tidak ditemukan.');
    if (((state.inventory || {})[itemId] || 0) < 1) return fail('Item tidak ada di tas.');
    var eff = item.effect || {};
    addItem(state, itemId, -1);
    var notes = [];
    if (isNum(eff.cb)) { state.cb += eff.cb; notes.push('+' + POE.fmt(eff.cb) + ' CB'); }
    if (isNum(eff.qi)) { state.qi += eff.qi; notes.push('+' + POE.fmt(eff.qi) + ' Qi'); }
    if (isNum(eff.heal)) {
      var st = POE.stats(state, nowMs);
      var heal = eff.heal <= 1 ? Math.round(st.maxHp * eff.heal) : eff.heal;
      state.hp = Math.min(st.maxHp, (state.hp || st.maxHp) + heal);
      notes.push('HP +' + POE.fmt(heal));
    }
    if (eff.buff) { POE.addBuff(state, eff.buff.kind || 'cult', eff.buff.mult || 1.5, eff.buff.durSec || 900, item.name, nowMs); notes.push('buff ' + (eff.buff.kind || 'cult')); }
    if (isNum(eff.breakthroughChance)) { POE.addBuff(state, 'breakthrough', 1 + eff.breakthroughChance, 3600, item.name, nowMs); notes.push('peluang breakthrough naik'); }
    if (isNum(eff.tribulationShield)) { POE.addBuff(state, 'tribulation', 1 + eff.tribulationShield, 3600, item.name, nowMs); notes.push('perlindungan tribulasi'); }
    if (eff.resources) gain(state, eff.resources, true);
    if (eff.attrs) Object.keys(eff.attrs).forEach(function (k) { if (isNum(state.attrs[k])) { state.attrs[k] += eff.attrs[k]; notes.push(k + ' +' + eff.attrs[k]); } });
    if (eff.skillId && byId('SKILLS', eff.skillId) && !state.skills.learned[eff.skillId]) {
      state.skills.learned[eff.skillId] = 1; notes.push('skill baru dipelajari');
    }
    if (item.type === 'egg' || eff.beastId) {
      var r = POE.hatchBeast(state, eff.beastId || null, rng, true);
      if (r.ok) notes.push(r.msg);
    }
    if (eff.titleId && state.titles.indexOf(eff.titleId) < 0) { state.titles.push(eff.titleId); notes.push('gelar baru'); }
    if (!notes.length) notes.push('efeknya terasa mengalir di meridian');
    return ok(item.name + ' digunakan: ' + notes.join(', ') + '.');
  };

  // ---------- Market ----------
  function refreshMarket(state, nowMs, rng) {
    var day = Math.floor(nowMs / 86400000);
    if (state.market.refreshAt === day && Object.keys(state.market.stock || {}).length) return;
    rng = rng || Math.random;
    state.market = { stock: {}, refreshAt: day };
    arr('ITEMS').forEach(function (item) {
      if (!isNum(item.buyPrice) || item.buyPrice <= 0) return;
      if ((item.reqRealmIdx || 0) > state.realmIdx + 1) return;
      state.market.stock[item.id] = 1 + Math.floor(rng() * 5);
    });
  }
  POE.marketStock = function (state, nowMs, rng) { refreshMarket(state, nowMs || Date.now(), rng); return state.market.stock; };
  POE.buyMarket = function (state, itemId, qty, nowMs, rng) {
    nowMs = nowMs || Date.now(); qty = Math.max(1, Math.floor(qty || 1));
    refreshMarket(state, nowMs, rng);
    var item = byId('ITEMS', itemId);
    if (!item || !isNum(item.buyPrice)) return fail('Item ini tidak dijual di market.');
    var stock = state.market.stock[itemId] || 0;
    if (stock < qty) return fail('Stok market hari ini tinggal ' + stock + '.');
    var cost = { spiritStone: item.buyPrice * qty };
    if (!payCost(state, cost)) return fail('Spirit Stone tidak cukup (' + POE.fmt(cost.spiritStone) + ').');
    state.market.stock[itemId] = stock - qty;
    addItem(state, itemId, qty);
    state.stats.buys += qty;
    return ok('Membeli ' + item.name + ' x' + qty + ' seharga ' + POE.fmt(cost.spiritStone) + ' Spirit Stone.');
  };
  POE.sellItem = function (state, itemId, qty) {
    qty = Math.max(1, Math.floor(qty || 1));
    var item = byId('ITEMS', itemId);
    if (!item) return fail('Item tidak ditemukan.');
    if (((state.inventory || {})[itemId] || 0) < qty) return fail('Item di tas tidak cukup.');
    addItem(state, itemId, -qty);
    var price = Math.max(1, Math.floor((item.sellPrice || Math.floor((item.buyPrice || 10) / 2)) * qty));
    addRes(state, 'spiritStone', price, true);
    state.stats.sells = (state.stats.sells || 0) + qty;
    return ok('Menjual ' + item.name + ' x' + qty + ' seharga ' + POE.fmt(price) + ' Spirit Stone.');
  };
  POE.sellResource = function (state, resId, qty) {
    qty = Math.floor(qty || 0);
    if (qty <= 0) return fail('Jumlah tidak valid.');
    var res = byId('RESOURCES', resId);
    if (!res || resId === 'spiritStone') return fail('Resource ini tidak bisa dijual.');
    if (!payCost(state, (function () { var c = {}; c[resId] = qty; return c; })())) return fail('Stok tidak cukup.');
    var price = Math.max(1, Math.floor((res.sellPrice || 1) * qty));
    addRes(state, 'spiritStone', price, true);
    state.stats.sells = (state.stats.sells || 0) + qty;
    return ok('Menjual ' + POE.fmt(qty) + ' ' + res.name + ' seharga ' + POE.fmt(price) + ' Spirit Stone.');
  };

  // ---------- Companion ----------
  var AFFINITY_STAGES = [0, 20, 60, 140, 300, 600];
  POE.AFFINITY_STAGES = ['Orang Asing', 'Kenalan', 'Teman', 'Teman Dekat', 'Companion Tepercaya', 'Soulbound'];
  function companionState(state, id) {
    state.companions = state.companions || {};
    if (!state.companions[id]) state.companions[id] = { affinity: 0, stage: 0, talks: 0, lastTalkDay: null };
    return state.companions[id];
  }
  function updateAffinityStage(cs) {
    var stage = 0;
    AFFINITY_STAGES.forEach(function (req, i) { if (cs.affinity >= req) stage = i; });
    var up = stage > (cs.stage || 0);
    cs.stage = stage;
    return up;
  }
  POE.talkCompanion = function (state, companionId, nowMs) {
    nowMs = nowMs || Date.now();
    var comp = byId('COMPANIONS', companionId);
    if (!comp) return fail('Companion tidak ditemukan.');
    var cs = companionState(state, companionId);
    var day = Math.floor(nowMs / 86400000);
    var firstToday = cs.lastTalkDay !== day;
    cs.lastTalkDay = day;
    cs.talks++; state.stats.talks++;
    cs.affinity += firstToday ? 6 : 1;
    var up = updateAffinityStage(cs);
    var story = Array.isArray(comp.story) ? comp.story[Math.min(cs.stage, comp.story.length - 1)] : null;
    return ok(comp.name + ' tersenyum. Kedekatan +' + (firstToday ? 6 : 1) + ' (' + POE.AFFINITY_STAGES[cs.stage] + ').' +
      (up && story ? ' Cerita baru terbuka.' : ''), { story: up ? story : null, affinity: cs.affinity, stage: cs.stage });
  };
  POE.giftCompanion = function (state, companionId, itemId) {
    var comp = byId('COMPANIONS', companionId);
    if (!comp) return fail('Companion tidak ditemukan.');
    var item = byId('ITEMS', itemId);
    if (!item) return fail('Item tidak ditemukan.');
    if (((state.inventory || {})[itemId] || 0) < 1) return fail('Item tidak ada di tas.');
    addItem(state, itemId, -1);
    var cs = companionState(state, companionId);
    var liked = Array.isArray(comp.giftLikes) && comp.giftLikes.indexOf(itemId) >= 0;
    var gainAff = liked ? 25 : 8;
    cs.affinity += gainAff;
    state.stats.gifts = (state.stats.gifts || 0) + 1;
    var up = updateAffinityStage(cs);
    return ok(comp.name + (liked ? ' sangat menyukai ' : ' menerima ') + item.name + '. Kedekatan +' + gainAff +
      ' (' + POE.AFFINITY_STAGES[cs.stage] + ').' + (up ? ' Hubungan naik tingkat!' : ''),
      { affinity: cs.affinity, stage: cs.stage });
  };

  // ---------- Spiritual Beast ----------
  POE.hatchBeast = function (state, beastId, rng, free) {
    rng = rng || Math.random;
    var beasts = arr('BEASTS');
    if (!beasts.length) return fail('Belum ada data beast.');
    var def = beastId ? byId('BEASTS', beastId) : beasts[Math.floor(rng() * beasts.length)];
    if (!def) return fail('Beast tidak ditemukan.');
    if (!free) {
      var egg = arr('ITEMS').filter(function (i) { return i.type === 'egg'; })[0];
      if (egg && ((state.inventory || {})[egg.id] || 0) > 0) addItem(state, egg.id, -1);
      else if (!payCost(state, { spiritStone: 300, beastCore: 2 })) return fail('Butuh telur beast, atau 300 Spirit Stone + 2 Beast Core.');
    }
    var beast = { id: 'bst' + Date.now().toString(36) + Math.floor(rng() * 1e6).toString(36),
      beastId: def.id, level: 1, exp: 0, loyalty: 50, stage: 0, active: !(state.beasts || []).length };
    state.beasts.push(beast);
    log(state, 'Spiritual beast menetas: ' + def.name + '.', 'beast');
    return ok(def.name + ' menetas dan mengikutimu!', { beast: beast });
  };
  function findBeast(state, id) {
    var list = state.beasts || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id || list[i].beastId === id) return list[i];
    return null;
  }
  function beastLevelUp(beast, exp) {
    beast.exp = (beast.exp || 0) + exp;
    while (beast.exp >= beast.level * 80) { beast.exp -= beast.level * 80; beast.level++; }
  }
  POE.feedBeast = function (state, beastId) {
    var beast = findBeast(state, beastId);
    if (!beast) return fail('Beast tidak ditemukan.');
    if (!payCost(state, { food: 10 })) return fail('Makanan tidak cukup (10).');
    beast.loyalty = clamp((beast.loyalty || 50) + 4, 0, 100);
    beastLevelUp(beast, 25);
    state.stats.feeds++;
    var def = byId('BEASTS', beast.beastId);
    return ok((def ? def.name : 'Beast') + ' makan lahap. Level ' + beast.level + ', loyalitas ' + Math.round(beast.loyalty) + '.');
  };
  POE.trainBeast = function (state, beastId) {
    var beast = findBeast(state, beastId);
    if (!beast) return fail('Beast tidak ditemukan.');
    if (!payCost(state, { spiritStone: 30 + beast.level * 8 })) return fail('Spirit Stone latihan beast tidak cukup.');
    beastLevelUp(beast, 55);
    beast.loyalty = clamp((beast.loyalty || 50) + 2, 0, 100);
    var def = byId('BEASTS', beast.beastId);
    return ok((def ? def.name : 'Beast') + ' berlatih keras. Level ' + beast.level + '.');
  };
  POE.evolveBeast = function (state, beastId) {
    var beast = findBeast(state, beastId);
    if (!beast) return fail('Beast tidak ditemukan.');
    var def = byId('BEASTS', beast.beastId);
    var maxStage = def && Array.isArray(def.evolutions) ? def.evolutions.length - 1 : 2;
    if ((beast.stage || 0) >= maxStage) return fail('Beast sudah evolusi tertinggi.');
    var needLevel = (beast.stage || 0) === 0 ? 10 : 25;
    if (beast.level < needLevel) return fail('Beast harus level ' + needLevel + ' untuk evolusi (kini ' + beast.level + ').');
    if (!payCost(state, { beastCore: 5 + (beast.stage || 0) * 10, spiritCrystal: 2 + (beast.stage || 0) * 3 })) {
      return fail('Material evolusi tidak cukup (Beast Core + Spirit Crystal).');
    }
    beast.stage = (beast.stage || 0) + 1;
    beast.loyalty = clamp((beast.loyalty || 50) + 10, 0, 100);
    var name = def && def.evolutions ? def.evolutions[beast.stage] : 'Bentuk baru';
    log(state, 'Beast berevolusi menjadi ' + name + '!', 'beast');
    return ok('Evolusi berhasil! Kini ' + name + '.');
  };
  POE.setActiveBeast = function (state, beastId) {
    var beast = findBeast(state, beastId);
    if (!beast) return fail('Beast tidak ditemukan.');
    (state.beasts || []).forEach(function (b) { b.active = b === beast; });
    var def = byId('BEASTS', beast.beastId);
    return ok((def ? def.name : 'Beast') + ' kini beast aktif.');
  };

  // ---------- Quest, Achievement, Daily ----------
  function objectiveValue(state, obj) {
    if (!obj) return 0;
    var s = state.stats || {};
    switch (obj.kind) {
      case 'cultivateSec': return Math.floor(s.cultivateSec || 0);
      case 'breakthrough': return s.breakthroughs || 0;
      case 'kill': return obj.target ? ((state.kills || {})[obj.target] || 0) : (s.kills || 0);
      case 'explore': return s.explores || 0;
      case 'alchemy': return s.alchemyMade || 0;
      case 'craft': return s.crafted || 0;
      case 'sectMission': return s.missions || 0;
      case 'clanMission': return s.clanMissions || 0;
      case 'companionTalk': return s.talks || 0;
      case 'beastFeed': return s.feeds || 0;
      case 'marketBuy': return s.buys || 0;
      case 'realmIdx': return state.realmIdx;
      case 'apprentice': return (state.apprentices || []).length;
      case 'facilityLevel': return Object.keys(state.facilities || {}).reduce(function (t, k) { return t + (state.facilities[k] || 0); }, 0);
      case 'donate': return (state.clan && state.clan.donations) || 0;
      default: return s[obj.kind] || 0;
    }
  }
  POE.questProgress = function (state, quest) {
    if (!quest || !quest.objective) return { cur: 0, need: 1, done: false };
    var need = quest.objective.qty || 1;
    var base = (state.questBase || {})[quest.id] || 0;
    var cur = Math.max(0, objectiveValue(state, quest.objective) - base);
    if (quest.objective.kind === 'realmIdx' || quest.objective.kind === 'apprentice' || quest.objective.kind === 'facilityLevel') {
      cur = objectiveValue(state, quest.objective);
    }
    return { cur: Math.min(cur, need), need: need, done: cur >= need };
  };
  POE.claimQuest = function (state, questId, nowMs) {
    nowMs = nowMs || Date.now();
    var quest = byId('QUESTS', questId);
    if (!quest) return fail('Quest tidak ditemukan.');
    if (state.realmIdx < (quest.reqRealmIdx || 0)) return fail('Realm belum cukup untuk quest ini.');
    var repeatable = quest.type === 'daily' || quest.type === 'weekly';
    if (!repeatable && state.quests.done[questId]) return fail('Quest sudah selesai.');
    if (repeatable) {
      var day = Math.floor(nowMs / 86400000);
      var period = quest.type === 'weekly' ? Math.floor(day / 7) : day;
      if (state.daily.questDone[questId] === period) return fail('Quest ' + quest.type + ' ini sudah diklaim periode ini.');
    }
    var prog = POE.questProgress(state, quest);
    if (!prog.done) return fail('Quest belum tuntas: ' + prog.cur + '/' + prog.need + '.');
    var got = gain(state, quest.reward || {}, true);
    if (repeatable) {
      var d2 = Math.floor(nowMs / 86400000);
      state.daily.questDone[questId] = quest.type === 'weekly' ? Math.floor(d2 / 7) : d2;
      state.questBase[questId] = objectiveValue(state, quest.objective);
    } else state.quests.done[questId] = true;
    log(state, 'Quest selesai: ' + quest.name + '.', 'quest');
    return ok('Quest selesai: ' + quest.name + '. Hadiah masuk tas.', { reward: got });
  };
  POE.checkAchievements = function (state) {
    var ready = [];
    arr('ACHIEVEMENTS').forEach(function (a) {
      if (state.achievements[a.id]) return;
      var prog = POE.questProgress(state, a);
      if (prog.done) ready.push(a.id);
    });
    return ready;
  };
  POE.claimAchievement = function (state, achievementId) {
    var a = byId('ACHIEVEMENTS', achievementId);
    if (!a) return fail('Achievement tidak ditemukan.');
    if (state.achievements[achievementId]) return fail('Achievement sudah diklaim.');
    var prog = POE.questProgress(state, a);
    if (!prog.done) return fail('Achievement belum tercapai: ' + prog.cur + '/' + prog.need + '.');
    state.achievements[achievementId] = true;
    var got = gain(state, a.reward || {}, true);
    log(state, 'Achievement: ' + a.name + '.', 'quest');
    return ok('Achievement tercapai: ' + a.name + '.', { reward: got });
  };
  POE.claimDailyLogin = function (state, nowMs) {
    nowMs = nowMs || Date.now();
    var day = Math.floor(nowMs / 86400000);
    if (!state.daily || typeof state.daily !== 'object') state.daily = { lastClaim: null, loginStreak: 0, questDone: {} };
    /* >= : save dari "masa depan" (jam perangkat miring) tidak mereset runtutan. */
    if (state.daily.lastClaim >= day) return fail('Hadiah login hari ini sudah diklaim.');
    state.daily.loginStreak = state.daily.lastClaim === day - 1 ? (state.daily.loginStreak || 0) + 1 : 1;
    state.daily.lastClaim = day;
    var table = arr('DAILY_LOGIN');
    var entry = table.length ? table[(state.daily.loginStreak - 1) % table.length] : null;
    var reward = entry ? (entry.reward || entry) : { spiritStone: 100 * state.daily.loginStreak };
    var got = gain(state, reward, true);
    return ok('Hadiah login hari ke-' + state.daily.loginStreak + ' diklaim.', { reward: got, streak: state.daily.loginStreak });
  };

  // ---------- Bundle Top Up / Admin ----------
  POE.applyBundle = function (state, bundleId, source, rng, nowMs) {
    rng = rng || Math.random; nowMs = nowMs || Date.now();
    var bundle = byId('BUNDLES', bundleId);
    if (!bundle) return fail('Bundle tidak ditemukan.');
    var c = bundle.contents || {};
    var summary = [];
    if (c.resources) { gain(state, c.resources, true); summary.push('resource'); }
    if (c.items) Object.keys(c.items).forEach(function (id) { addItem(state, id, c.items[id]); });
    if (c.items) summary.push('item');
    (c.buffs || []).forEach(function (b) { POE.addBuff(state, b.kind || 'cult', b.mult || 2, b.durSec || 86400, bundle.name, nowMs); });
    if ((c.buffs || []).length) summary.push('buff');
    (c.titles || []).forEach(function (tid) { if (state.titles.indexOf(tid) < 0) state.titles.push(tid); });
    if (isNum(c.permMult) && c.permMult > 1) { state.permMult = (state.permMult || 1) * c.permMult; summary.push('pengganda permanen x' + c.permMult); }
    if (isNum(c.offlineCapHours)) state.offlineCapHours = Math.max(state.offlineCapHours || 24, c.offlineCapHours);
    if (isNum(c.cb)) state.cb += c.cb;
    if (isNum(c.qi)) state.qi += c.qi;
    if (c.beastEgg) { var r = POE.hatchBeast(state, typeof c.beastEgg === 'string' ? c.beastEgg : null, rng, true); if (r.ok) summary.push('beast'); }
    if (c.companionGift) {
      var comp = activeCompanion(state) || arr('COMPANIONS')[0];
      if (comp) { var cs = companionState(state, comp.id); cs.affinity += isNum(c.companionGift) ? c.companionGift : 50; updateAffinityStage(cs); }
    }
    state.topupOwned[bundleId] = (state.topupOwned[bundleId] || 0) + 1;
    if (source === 'admin') {
      state.admin.grants = state.admin.grants || [];
      state.admin.grants.push({ bundleId: bundleId, at: nowMs });
    }
    log(state, 'Bundle diterima: ' + bundle.name + (source === 'admin' ? ' (admin)' : '') + '.', 'topup');
    return ok('Bundle ' + bundle.name + ' berhasil diberikan' + (summary.length ? ' (' + summary.join(', ') + ')' : '') + '.',
      { bundle: bundle });
  };
  POE.equipTitle = function (state, titleId) {
    if (titleId && state.titles.indexOf(titleId) < 0) return fail('Gelar belum dimiliki.');
    state.titleEquipped = titleId || null;
    var t = byId('TITLES', titleId);
    return ok(titleId ? 'Gelar dipakai: ' + (t ? t.name : titleId) + '.' : 'Gelar dilepas.');
  };

  POE.apprenticeRate = function (state, ap) {
    if (!ap) return 0;
    var prod = productionPerSec(state);
    var res = JOB_RES[String(ap.job || 'wood').toLowerCase()] || 'wood';
    var mine = 0.03 * (1 + (ap.level - 1) * 0.25) * (0.6 + (ap.potential || 5) * 0.12) *
      (0.5 + (ap.loyalty || 50) / 100) * (ap.promoted ? 1.8 : 1);
    return Math.round(mine * 3600 * 10) / 10;
  };
  POE.storageCap = function (state) { return _.storageCap(state); };

  if (typeof module !== 'undefined' && module.exports) module.exports = POE;
})();
