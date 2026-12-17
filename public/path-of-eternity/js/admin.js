'use strict';
/* PATH OF ETERNITY — Admin & Top Up (Corinth Interactive)
   Login admin diverifikasi dengan hash SHA-256; kata sandi tidak pernah
   disimpan atau ditulis di berkas mana pun. Bundle diberikan admin sesudah
   pembayaran manual terkonfirmasi. */
(function () {
  var POE = (typeof window !== 'undefined' ? (window.POE = window.POE || {}) : (globalThis.POE = globalThis.POE || {}));
  var ADMIN_EMAIL = 'koboijuniorkhalid@gmail.com';
  var ADMIN_HASH = '808bba729a8cf964bc4d6831bdb9da195e76a5314f93fc36c2299f18827a8017';
  var SALT = 'poe-admin-v1:';
  var WA_NUMBER = '6285220743283';

  function sha256Hex(text) {
    if (typeof crypto !== 'undefined' && crypto.subtle && crypto.subtle.digest) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return ('0' + b.toString(16)).slice(-2);
        }).join('');
      });
    }
    return Promise.reject(new Error('Web Crypto tidak tersedia di browser ini.'));
  }

  POE.adminLogin = function (state, email, password) {
    var em = String(email || '').trim().toLowerCase();
    if (em !== ADMIN_EMAIL) return Promise.resolve({ ok: false, msg: 'Email admin tidak dikenali.' });
    return sha256Hex(SALT + em + ':' + String(password || '')).then(function (hex) {
      if (hex === ADMIN_HASH) {
        state.admin.unlocked = true;
        return { ok: true, msg: 'Menu admin terbuka. Selamat datang, bos.' };
      }
      return { ok: false, msg: 'Kata sandi salah.' };
    }).catch(function (e) { return { ok: false, msg: e.message }; });
  };

  POE.adminLogout = function (state) {
    state.admin.unlocked = false;
    return { ok: true, msg: 'Admin keluar.' };
  };

  POE.adminGrantBundle = function (state, bundleId, note) {
    if (!state.admin.unlocked) return { ok: false, msg: 'Login admin dulu.' };
    var res = POE.applyBundle(state, bundleId, 'admin');
    if (res.ok) {
      state.admin.grants.push({ t: Date.now(), bundleId: bundleId, note: String(note || '') });
    }
    return res;
  };

  POE.adminGrantResource = function (state, resourceId, qty) {
    if (!state.admin.unlocked) return { ok: false, msg: 'Login admin dulu.' };
    qty = Math.floor(Number(qty) || 0);
    if (!POE.DATA.RESOURCES.some(function (r) { return r.id === resourceId; })) {
      return { ok: false, msg: 'Resource tidak dikenal.' };
    }
    state.resources[resourceId] = Math.max(0, (state.resources[resourceId] || 0) + qty);
    state.admin.grants.push({ t: Date.now(), resourceId: resourceId, qty: qty });
    return { ok: true, msg: 'Resource diberikan.' };
  };

  POE.adminGrantItem = function (state, itemId, qty) {
    if (!state.admin.unlocked) return { ok: false, msg: 'Login admin dulu.' };
    qty = Math.max(1, Math.floor(Number(qty) || 1));
    if (!POE.DATA.ITEMS.some(function (i) { return i.id === itemId; })) {
      return { ok: false, msg: 'Item tidak dikenal.' };
    }
    state.inventory[itemId] = (state.inventory[itemId] || 0) + qty;
    state.admin.grants.push({ t: Date.now(), itemId: itemId, qty: qty });
    return { ok: true, msg: 'Item diberikan.' };
  };

  POE.topupWhatsAppLink = function (state, bundle) {
    var price = 'Rp' + Number(bundle.priceIDR).toLocaleString('id-ID');
    var text = 'Halo Corinth Interactive, saya mau top up PATH OF ETERNITY.\n' +
      'Bundle: ' + bundle.name + ' (' + price + ')\n' +
      'Nama karakter: ' + (state.name || '-') + '\n' +
      'Mohon info cara bayarnya. Terima kasih.';
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  };

  POE.ADMIN_EMAIL = ADMIN_EMAIL;
  if (typeof module !== 'undefined' && module.exports) module.exports = POE;
})();
