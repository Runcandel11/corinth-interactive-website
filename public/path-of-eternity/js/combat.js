/* PATH OF ETERNITY — combat turn-based. Fungsi murni atas state + battle. */
(function () {
  'use strict';
  var POE = (typeof window !== 'undefined' ? (window.POE = window.POE || {}) : (globalThis.POE = globalThis.POE || {}));
  var _ = POE._;
  var byId = _.byId, arr = _.arr, clamp = _.clamp, isNum = _.isNum;
  var addItem = _.addItem, gain = _.gain, log = _.log;

  var BEATS = { fire: 'metal', metal: 'wood', wood: 'earth', earth: 'water', water: 'fire',
    lightning: 'water', ice: 'fire', wind: 'earth', yin: 'yang', yang: 'yin', chaos: 'yin' };
  function elementMult(atkEl, defEl) {
    if (!atkEl || !defEl) return 1;
    if (BEATS[atkEl] === defEl) return 1.3;
    if (BEATS[defEl] === atkEl) return 0.8;
    return 1;
  }
  POE.elementMult = elementMult;

  function enemyFromMonster(monster, state) {
    var s = monster.stats || {};
    return {
      id: monster.id, name: monster.name, tier: monster.tier || 'normal',
      level: monster.level || 1, element: monster.element || null,
      shape: monster.shape || 'wolf', color: monster.color || '#7a4a2b',
      maxHp: Math.max(10, Math.round(s.hp || 60)), hp: Math.max(10, Math.round(s.hp || 60)),
      atk: Math.max(1, Math.round(s.atk || 8)), def: Math.max(0, Math.round(s.def || 2)),
      speed: Math.round(s.speed || 10), crit: clamp(isNum(s.crit) ? (s.crit > 1 ? s.crit / 100 : s.crit) : 0.05, 0, 0.6),
      exp: monster.exp || 20, loot: monster.loot || []
    };
  }
  POE.arenaOpponent = function (state, tier, rng) {
    rng = rng || Math.random;
    tier = clamp(Math.floor(tier || 1), 1, 10);
    var st = POE.stats(state);
    var scale = 0.55 + tier * 0.22;
    var names = ['Kultivator Pengembara', 'Murid Pedang Langit', 'Pendeta Awan Hitam', 'Putri Sekte Teratai',
      'Tetua Muda Klan Naga', 'Pemburu Beast Liar', 'Alchemist Keliling', 'Penjaga Gerbang Surga'];
    var elements = ['fire', 'water', 'wood', 'metal', 'earth', 'lightning', 'ice', 'wind'];
    return {
      id: 'arena-' + tier, name: names[Math.floor(rng() * names.length)], tier: 'arena',
      level: state.realmIdx * 10 + state.sub, element: elements[Math.floor(rng() * elements.length)],
      shape: 'demon', color: '#5b3a8c',
      stats: { hp: Math.round(st.maxHp * scale), atk: Math.round(st.atk * scale * 0.72),
        def: Math.round(st.def * scale), speed: Math.round(st.speed * (0.8 + rng() * 0.4)), crit: 0.08 },
      exp: Math.round(30 * scale * (1 + state.realmIdx)), loot: [{ id: 'spiritStone', chance: 1, min: Math.round(30 * tier), max: Math.round(70 * tier) }]
    };
  };
  POE.worldBoss = function (state, rng) {
    rng = rng || Math.random;
    var bosses = arr('MONSTERS').filter(function (m) { return m.tier === 'worldBoss' || m.tier === 'boss'; });
    var week = Math.floor(Date.now() / (7 * 86400000));
    var base = bosses.length ? bosses[week % bosses.length] : null;
    var st = POE.stats(state);
    var scale = 2.6 + state.realmIdx * 0.35;
    return {
      id: 'world-boss-' + week, name: base ? base.name + ' (World Boss)' : 'Raja Beast Purba (World Boss)',
      tier: 'worldBoss', level: state.realmIdx * 10 + 10, element: base ? base.element : 'chaos',
      shape: base ? base.shape : 'dragon', color: base ? base.color : '#8c1d2f',
      stats: { hp: Math.round(st.maxHp * scale * 2.2), atk: Math.round(st.atk * 0.85),
        def: Math.round(st.def * 1.1), speed: Math.round(st.speed * 0.9), crit: 0.12 },
      exp: Math.round(500 * (1 + state.realmIdx)),
      loot: [{ id: 'spiritJade', chance: 1, min: 5, max: 15 }, { id: 'beastCore', chance: 1, min: 3, max: 8 },
        { id: 'spiritCrystal', chance: 0.8, min: 1, max: 4 }]
    };
  };

  POE.startBattle = function (state, monsterIdOrObj, nowMs) {
    nowMs = nowMs || Date.now();
    var monster = typeof monsterIdOrObj === 'string' ? byId('MONSTERS', monsterIdOrObj) : monsterIdOrObj;
    if (!monster) return { ok: false, msg: 'Monster tidak ditemukan.' };
    var st = POE.stats(state, nowMs);
    var enemy = enemyFromMonster(monster, state);
    var battle = {
      ok: true, enemy: enemy, turn: 1, over: false, won: false, fled: false,
      player: { hp: clamp(isNum(state.hp) ? state.hp : st.maxHp, 1, st.maxHp), maxHp: st.maxHp, energy: 50, maxEnergy: 100, shield: 0 },
      cooldowns: {}, defending: false, pillsLeft: 3, log: []
    };
    battle.log.push(enemy.name + ' menghadang jalanmu!');
    if (enemy.speed > st.speed * 1.6) battle.log.push(enemy.name + ' sangat cepat — waspadalah.');
    return battle;
  };

  function playerDamage(state, battle, mult, element, rng) {
    var st = POE.stats(state);
    var root = byId('ROOTS', state.root && state.root.id);
    var atkEl = element || (root && root.element);
    var raw = st.atk * mult * elementMult(atkEl, battle.enemy.element) * (0.88 + rng() * 0.28);
    var crit = rng() < st.crit;
    if (crit) raw *= st.critDmg;
    var dmg = Math.max(1, Math.round(raw - battle.enemy.def * 0.55));
    return { dmg: dmg, crit: crit };
  }
  function enemyTurn(state, battle, rng, lines) {
    if (battle.enemy.hp <= 0 || battle.over) return;
    var st = POE.stats(state);
    var raw = battle.enemy.atk * elementMult(battle.enemy.element, (byId('ROOTS', state.root && state.root.id) || {}).element) * (0.85 + rng() * 0.35);
    var crit = rng() < battle.enemy.crit;
    if (crit) raw *= 1.6;
    var dmg = Math.max(1, Math.round(raw - st.def * 0.55));
    if (battle.defending) { dmg = Math.max(1, Math.floor(dmg / 2)); battle.defending = false; }
    if (battle.player.shield > 0) {
      var absorbed = Math.min(battle.player.shield, dmg);
      battle.player.shield -= absorbed; dmg -= absorbed;
      if (absorbed) lines.push('Perisai qi menyerap ' + absorbed + ' damage.');
    }
    battle.player.hp -= dmg;
    lines.push(battle.enemy.name + ' menyerang' + (crit ? ' KRITIS' : '') + ': ' + dmg + ' damage.');
    if (battle.player.hp <= 0) {
      battle.player.hp = 1;
      battle.over = true; battle.won = false;
      state.hp = 1;
      state.injuryUntil = Math.max(state.injuryUntil || 0, Date.now() + 5 * 60 * 1000);
      lines.push('Kau tumbang dan ditarik mundur oleh qi pelindung. HP tersisa 1, cedera ringan 5 menit.');
      log(state, 'Kalah melawan ' + battle.enemy.name + '. Cedera ringan.', 'combat');
    }
  }
  function helpersTurn(state, battle, rng, lines) {
    if (battle.enemy.hp <= 0) return;
    var comp = POE.activeCompanion ? POE.activeCompanion(state) : null;
    if (comp && rng() < 0.65) {
      var cdmg = Math.max(1, Math.round(POE.stats(state).atk * 0.28 * (0.8 + rng() * 0.5)));
      battle.enemy.hp -= cdmg;
      lines.push(comp.name + ' membantu menyerang: ' + cdmg + ' damage.');
    }
    var beast = POE.activeBeast ? POE.activeBeast(state) : null;
    if (beast && battle.enemy.hp > 0 && rng() < 0.7) {
      var bdmg = Math.max(1, Math.round(POE.stats(state).beastAtk * 0.6 * (0.8 + rng() * 0.5)));
      battle.enemy.hp -= bdmg;
      var def = byId('BEASTS', beast.beastId);
      lines.push((def ? def.name : 'Beast') + ' mencakar musuh: ' + bdmg + ' damage.');
      beast.exp = (beast.exp || 0) + 3;
    }
  }
  function finishWin(state, battle, rng, lines) {
    battle.over = true; battle.won = true;
    state.hp = Math.max(1, battle.player.hp);
    state.stats.kills++;
    state.kills[battle.enemy.id] = (state.kills[battle.enemy.id] || 0) + 1;
    if (battle.enemy.tier === 'boss' || battle.enemy.tier === 'worldBoss') {
      state.bossKills[battle.enemy.id] = (state.bossKills[battle.enemy.id] || 0) + 1;
    }
    if (battle.enemy.tier === 'arena') state.stats.arenaWins = (state.stats.arenaWins || 0) + 1;
    var cbGain = Math.round(battle.enemy.exp * (1 + state.realmIdx * 0.4));
    state.cb += cbGain;
    var lootGot = {};
    (battle.enemy.loot || []).forEach(function (drop) {
      if (rng() <= (isNum(drop.chance) ? drop.chance : 0.5)) {
        var qty = Math.max(1, Math.round((drop.min || 1) + rng() * Math.max(0, (drop.max || drop.min || 1) - (drop.min || 1))));
        if (byId('ITEMS', drop.id)) addItem(state, drop.id, qty);
        else gain(state, (function () { var r = {}; r[drop.id] = qty; return r; })());
        lootGot[drop.id] = (lootGot[drop.id] || 0) + qty;
      }
    });
    if (!Object.keys(lootGot).length) {
      var stones = 8 + Math.floor(rng() * 20) * (1 + state.realmIdx);
      gain(state, { spiritStone: stones });
      lootGot.spiritStone = stones;
    }
    battle.loot = lootGot; battle.cbGain = cbGain;
    lines.push(battle.enemy.name + ' tumbang! +' + POE.fmt(cbGain) + ' CB dan rampasan masuk tas.');
    log(state, 'Menang melawan ' + battle.enemy.name + '. +' + POE.fmt(cbGain) + ' CB.', 'combat');
  }

  POE.battleAct = function (state, battle, action, rng) {
    rng = rng || Math.random;
    if (!battle || battle.over) return { ok: false, msg: 'Pertarungan sudah selesai.', battle: battle };
    var lines = [];
    var st = POE.stats(state);
    action = String(action || 'attack');
    // Cooldown turun tiap giliran pemain.
    Object.keys(battle.cooldowns).forEach(function (k) {
      battle.cooldowns[k] = Math.max(0, battle.cooldowns[k] - 1);
      if (!battle.cooldowns[k]) delete battle.cooldowns[k];
    });
    if (action === 'flee') {
      var fleeChance = clamp(0.45 + (st.speed - battle.enemy.speed) * 0.01, 0.15, 0.9);
      if (rng() < fleeChance) {
        battle.over = true; battle.fled = true; state.hp = Math.max(1, battle.player.hp);
        lines.push('Kau berhasil melarikan diri.');
        battle.log = battle.log.concat(lines);
        return { ok: true, msg: lines.join(' '), battle: battle, lines: lines };
      }
      lines.push('Gagal kabur! Musuh memotong jalanmu.');
    } else if (action === 'defend') {
      battle.defending = true;
      battle.player.energy = Math.min(battle.player.maxEnergy, battle.player.energy + 25);
      lines.push('Kau bertahan dan mengumpulkan qi. Energi +25.');
    } else if (action === 'pill') {
      if (battle.pillsLeft <= 0) return { ok: false, msg: 'Pil penyembuh di pertarungan ini habis.', battle: battle };
      var healItem = arr('ITEMS').filter(function (i) {
        return i.effect && isNum(i.effect.heal) && ((state.inventory || {})[i.id] || 0) > 0;
      })[0];
      if (healItem) { addItem(state, healItem.id, -1); lines.push('Menelan ' + healItem.name + '.'); }
      battle.pillsLeft--;
      var heal = Math.round(battle.player.maxHp * 0.35);
      battle.player.hp = Math.min(battle.player.maxHp, battle.player.hp + heal);
      lines.push('HP pulih ' + heal + '.');
    } else if (action.indexOf('skill:') === 0) {
      var skillId = action.slice(6);
      var sk = byId('SKILLS', skillId);
      if (!sk || !state.skills.learned[skillId]) return { ok: false, msg: 'Skill belum dipelajari.', battle: battle };
      if (battle.cooldowns[skillId]) return { ok: false, msg: sk.name + ' masih cooldown ' + battle.cooldowns[skillId] + ' giliran.', battle: battle };
      var energyCost = sk.type === 'ultimate' ? 60 : 30;
      if (battle.player.energy < energyCost) return { ok: false, msg: 'Energi qi tidak cukup untuk ' + sk.name + '.', battle: battle };
      battle.player.energy -= energyCost;
      battle.cooldowns[skillId] = Math.max(1, Math.round((sk.cooldownSec || 6) / 3));
      var lvl = state.skills.learned[skillId];
      if (isNum(sk.healMult) && sk.healMult > 0) {
        var h = Math.round(battle.player.maxHp * sk.healMult * (1 + lvl * 0.05));
        battle.player.hp = Math.min(battle.player.maxHp, battle.player.hp + h);
        lines.push(sk.name + ' memulihkan ' + h + ' HP.');
      }
      if (isNum(sk.shieldMult) && sk.shieldMult > 0) {
        var sh = Math.round(battle.player.maxHp * sk.shieldMult * (1 + lvl * 0.05));
        battle.player.shield += sh;
        lines.push(sk.name + ' membentuk perisai ' + sh + '.');
      }
      if (isNum(sk.damageMult) && sk.damageMult > 0) {
        var hit = playerDamage(state, battle, sk.damageMult * (1 + (lvl - 1) * 0.08), sk.element, rng);
        battle.enemy.hp -= hit.dmg;
        lines.push(sk.name + (hit.crit ? ' KRITIS' : '') + ' menghantam ' + battle.enemy.name + ': ' + hit.dmg + ' damage.');
      }
      if (!lines.length) lines.push(sk.name + ' digunakan.');
    } else { // attack
      var hit2 = playerDamage(state, battle, 1, null, rng);
      battle.enemy.hp -= hit2.dmg;
      battle.player.energy = Math.min(battle.player.maxEnergy, battle.player.energy + 12);
      lines.push('Seranganmu' + (hit2.crit ? ' KRITIS' : '') + ' mengenai ' + battle.enemy.name + ': ' + hit2.dmg + ' damage.');
    }
    if (battle.enemy.hp > 0) helpersTurn(state, battle, rng, lines);
    if (battle.enemy.hp <= 0) { battle.enemy.hp = 0; finishWin(state, battle, rng, lines); }
    else enemyTurn(state, battle, rng, lines);
    battle.turn++;
    battle.log = battle.log.concat(lines);
    if (battle.log.length > 60) battle.log = battle.log.slice(-60);
    return { ok: true, msg: lines.join(' '), battle: battle, lines: lines };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = POE;
})();