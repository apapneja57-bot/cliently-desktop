/* Cliently Vault — real end-to-end encryption in the browser (Web Crypto), plus a stand-in server.
   How it works, in short:
   - Your password never leaves the device. PBKDF2 (600,000 rounds) turns it into a master secret, split with HKDF into
     (a) an encryption key that locks your account key, and (b) a login proof the server stores only as a salted hash.
   - A random account key (AK) locks your private identity key. A recovery code can unlock AK too, if the password is lost.
   - Each business has random section keys (core / sales / billing / orders / owner). Data is stored only as AES-GCM ciphertext.
   - Section keys reach each member sealed to that member's public key (ECDH P-256), so the server never holds a usable key.
   - Messages that arrive from WhatsApp etc. are sealed by the server to the business public key the moment they arrive.
   The stand-in server (window.Cloud) keeps only what a real server would keep. In production it is replaced by Firebase
   Cloud Functions + Firestore with the same calls. Nothing here is a secret: the security comes from the keys you hold. */
(() => {
  const C = crypto.subtle, te = new TextEncoder(), td = new TextDecoder();
  const ITER = 600000;
  const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  const ub64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const code = (n, group) => { const r = rnd(n); let s = ''; for (let i = 0; i < n; i++) { s += ALPHA[r[i] & 31]; if (group && (i + 1) % group === 0 && i < n - 1) s += '-'; } return s; };
  const normCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/0/g, 'O').replace(/1/g, 'I');
  const sha256 = async s => b64(new Uint8Array(await C.digest('SHA-256', typeof s === 'string' ? te.encode(s) : s)));

  async function masterBits(secret, salt, iter) {
    const k = await C.importKey('raw', te.encode(String(secret).normalize('NFKC')), 'PBKDF2', false, ['deriveBits']);
    return new Uint8Array(await C.deriveBits({name:'PBKDF2', hash:'SHA-256', salt, iterations:iter || ITER}, k, 256));
  }
  async function hkdfBits(ikm, info) { const k = await C.importKey('raw', ikm, 'HKDF', false, ['deriveBits']); return new Uint8Array(await C.deriveBits({name:'HKDF', hash:'SHA-256', salt:new Uint8Array(32), info:te.encode(info)}, k, 256)); }
  const aes = (raw, ex) => C.importKey('raw', raw, 'AES-GCM', !!ex, ['encrypt', 'decrypt']);
  /* secret (password or recovery code) + salt → {kek: key that locks AK, auth: login proof sent to the server} */
  async function fromSecret(secret, saltB64, iter) {
    const m = await masterBits(secret, ub64(saltB64), iter);
    return {kek:await aes(await hkdfBits(m, 'cliently/v1/enc')), auth:b64(await hkdfBits(m, 'cliently/v1/auth'))};
  }
  async function enc(key, bytes, aad) { const iv = rnd(12); const ct = new Uint8Array(await C.encrypt({name:'AES-GCM', iv, additionalData:te.encode(aad || '')}, key, bytes)); return {iv:b64(iv), ct:b64(ct)}; }
  async function dec(key, box, aad) { return new Uint8Array(await C.decrypt({name:'AES-GCM', iv:ub64(box.iv), additionalData:te.encode(aad || '')}, key, ub64(box.ct))); }
  const encJSON = (key, obj, aad) => enc(key, te.encode(JSON.stringify(obj)), aad);
  const decJSON = async (key, box, aad) => JSON.parse(td.decode(await dec(key, box, aad)));
  /* identity key pairs (ECDH P-256) and sealing to a public key */
  const genPair = () => C.generateKey({name:'ECDH', namedCurve:'P-256'}, true, ['deriveBits']);
  const pubJwk = async kp => { const j = await C.exportKey('jwk', kp.publicKey); return {kty:j.kty, crv:j.crv, x:j.x, y:j.y}; };
  const importPub = jwk => C.importKey('jwk', jwk, {name:'ECDH', namedCurve:'P-256'}, true, []);
  const importPriv = bytes => C.importKey('pkcs8', bytes, {name:'ECDH', namedCurve:'P-256'}, false, ['deriveBits']);
  async function seal(pub, bytes, aad) {
    const eph = await genPair(), pk = await importPub(pub);
    const shared = new Uint8Array(await C.deriveBits({name:'ECDH', public:pk}, eph.privateKey, 256));
    const box = await enc(await aes(await hkdfBits(shared, 'cliently/v1/seal')), bytes, aad);
    return Object.assign({epk:await pubJwk(eph)}, box);
  }
  async function open(priv, sealed, aad) {
    const ek = await importPub(sealed.epk);
    const shared = new Uint8Array(await C.deriveBits({name:'ECDH', public:ek}, priv, 256));
    return dec(await aes(await hkdfBits(shared, 'cliently/v1/seal')), sealed, aad);
  }
  /* backup file: locked with a password on its own, so it opens years later without the server */
  async function backupLock(password, obj) { const salt = b64(rnd(16)); const k = await fromSecret(password, salt); return {app:'Cliently', kind:'locked-backup', v:1, made:new Date().toISOString(), kdf:{name:'PBKDF2-SHA256', iter:ITER, salt}, box:await encJSON(k.kek, obj, 'backup')}; }
  async function backupOpen(password, file) { const k = await fromSecret(password, file.kdf.salt, file.kdf.iter); return decJSON(k.kek, file.box, 'backup'); }

  window.Vault = {ITER, b64, ub64, rnd, code, normCode, sha256, fromSecret, aes, enc, dec, encJSON, decJSON, genPair, pubJwk, importPub, importPriv, seal, open, backupLock, backupOpen,
    newKey:() => rnd(32), exportPriv:async kp => new Uint8Array(await C.exportKey('pkcs8', kp.privateKey)), te, td};
})();

/* ---------- Stand-in server ----------
   Behaves like the real Cloud Functions: checks every call, limits tries, and stores only ciphertext.
   Kept in this browser's storage (one shared store = one "server") so you can sign up an owner and a worker here. */
(() => {
  const V = window.Vault, KEY = 'cliently.server.v1', PEPPER = 'server-side-pepper-lives-in-secret-manager';
  const ROLES = {owner:['core', 'settings', 'sales', 'billing', 'orders', 'owner'], sales:['core', 'settings', 'sales'], billing:['core', 'settings', 'billing'], dispatch:['core', 'settings', 'orders']};
  let mem = null;
  const load = () => { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { mem = null; } if (!mem) mem = {users:{}, otps:{}, sessions:{}, biz:{}, invites:{}, log:[], jail:{}}; return mem; };
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} };
  const now = () => Date.now();
  const err = (code, msg) => { const e = new Error(msg); e.code = code; throw e; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const log = (what, who) => { const db = load(); db.log.unshift({at:new Date().toISOString(), what, who:who || ''}); db.log = db.log.slice(0, 60); };
  const phoneOK = p => /^\+91[6-9]\d{9}$/.test(p);
  const pid = p => 'u_' + p.slice(-10);
  async function sess(token) { const db = load(), s = db.sessions[token]; if (!s || s.exp < now()) err('auth', 'Please log in again'); const u = Object.values(db.users).find(x => x.uid === s.uid); if (!u || (u.devices[s.dev] || {}).revoked) err('auth', 'This device was logged out'); s.exp = now() + 7 * 864e5; return {db, s, u}; }
  const member = (db, bizId, uid) => { const b = db.biz[bizId]; if (!b) err('nf', 'Business not found'); const m = b.members[uid]; if (!m || m.status !== 'active') err('perm', 'You don’t have access to this business'); return {b, m}; };
  const newSession = (db, u, dev) => { const t = V.b64(V.rnd(24)); db.sessions[t] = {uid:u.uid, dev, exp:now() + 7 * 864e5}; return t; };
  const bundle = u => ({uid:u.uid, phone:u.phone, name:u.nameBox, kind:u.kind, wrapPw:u.wrapPw, salt:u.salt, idPub:u.idPub, idPrivBox:u.idPrivBox, labels:u.labels, memberships:u.memberships});

  const Cloud = {
    ROLES,
    /* OTP: max 3 SMS per 10 minutes per number, 5 tries per code, codes live 5 minutes. demoSms is only for this prototype. */
    async sendOtp(phone) {
      await wait(350); const db = load(); if (!phoneOK(phone)) err('phone', 'Enter a 10-digit Indian mobile number');
      const o = db.otps[phone] || {sent:[]}; o.sent = (o.sent || []).filter(t => t > now() - 6e5); if (o.sent.length >= 3) err('rate', 'Too many codes. Try again in 10 minutes.');
      const otp = String(100000 + (V.rnd(4).reduce((a, b) => a * 256 + b, 0) % 900000));
      Object.assign(o, {hash:await V.sha256(otp + phone + PEPPER), exp:now() + 3e5, tries:0}); o.sent.push(now()); db.otps[phone] = o; log('OTP sent', phone.slice(0, 5) + '•••••' + phone.slice(-2)); persist();
      return {ok:true, demoSms:otp};   /* no “has an account” hint before the code is right */
    },
    async verifyOtp(phone, otp) {
      await wait(300); const db = load(), o = db.otps[phone]; if (!o || !o.hash || o.exp < now()) err('otp', 'This code has expired. Send a new one.');
      if (o.tries >= 5) err('rate', 'Too many wrong tries. Send a new code.');
      if (await V.sha256(String(otp) + phone + PEPPER) !== o.hash) { o.tries++; persist(); err('otp', `Wrong code. ${5 - o.tries} ${5 - o.tries === 1 ? 'try' : 'tries'} left.`); }
      o.hash = null; const t = V.b64(V.rnd(18)); o.ticket = {t, exp:now() + 6e5}; persist(); return {ticket:t, exists:!!db.users[phone]};
    },
    _ticket(phone, ticket) { const o = load().otps[phone]; if (!o || !o.ticket || o.ticket.t !== ticket || o.ticket.exp < now()) err('otp', 'Phone check expired. Start again.'); o.ticket = null; },
    /* account: the server keeps a salted hash of the login proof, never the password or any key */
    async signup(phone, ticket, a) {
      await wait(250); const db = load(); this._ticket(phone, ticket); if (db.users[phone]) err('exists', 'This number already has an account. Log in instead.');
      const u = {uid:pid(phone) + '_' + V.code(4), phone, kind:a.kind, created:new Date().toISOString(), salt:a.salt, authHash:await V.sha256(a.auth + PEPPER), wrapPw:a.wrapPw,
        recSalt:a.recSalt || null, recHash:a.recAuth ? await V.sha256(a.recAuth + PEPPER) : null, wrapRec:a.wrapRec || null,
        idPub:a.idPub, idPrivBox:a.idPrivBox, nameBox:a.nameBox, labels:{}, memberships:[], devices:{[a.dev]:{name:a.devName, added:now(), last:now()}}, fails:0, lockUntil:0};
      db.users[phone] = u; log('Account created', u.uid); const token = newSession(db, u, a.dev); persist(); return {token, user:bundle(u)};
    },
    /* the same answer shape for unknown numbers, so nobody can test which numbers have accounts */
    async loginStart(phone, dev) { await wait(200); const db = load(), u = db.users[phone]; return {salt:u ? u.salt : V.b64(new Uint8Array(await crypto.subtle.digest('SHA-256', V.te.encode(phone + PEPPER))).slice(0, 16)), newDevice:!u || !u.devices[dev] || !!u.devices[dev].revoked}; },
    async login(phone, auth, dev, devName, ticket) {
      await wait(300); const db = load(), u = db.users[phone];
      if (u && u.lockUntil > now()) err('locked', `Too many wrong passwords. Try again in ${Math.ceil((u.lockUntil - now()) / 6e4)} min, or use your recovery code.`);
      if (!u || await V.sha256(auth + PEPPER) !== u.authHash) { if (u) { u.fails++; if (u.fails >= 5) { u.lockUntil = now() + 15 * 6e4; u.fails = 0; log('Login locked for 15 min (5 wrong passwords)', u.uid); } persist(); } err('pw', 'Phone number or password is wrong'); }
      if (!u.devices[dev] || u.devices[dev].revoked) { if (!ticket) err('otp-needed', 'New device — confirm with the code we sent'); this._ticket(phone, ticket); u.devices[dev] = {name:devName, added:now(), last:now()}; log('New device added', u.uid); }
      u.fails = 0; u.devices[dev].last = now(); const token = newSession(db, u, dev); persist(); return {token, user:bundle(u)};
    },
    async recoverStart(phone, ticket) { await wait(200); const db = load(), u = db.users[phone]; this._ticket(phone, ticket); if (!u || !u.recSalt) err('norec', 'This account has no recovery code. Ask your business owner for a new invite key.'); const t = V.b64(V.rnd(18)); u.recTicket = {t, exp:now() + 6e5}; persist(); return {recSalt:u.recSalt, ticket:t}; },
    async recoverFinish(phone, ticket, recAuth, a) {
      await wait(250); const db = load(), u = db.users[phone]; if (!u || !u.recTicket || u.recTicket.t !== ticket || u.recTicket.exp < now()) err('otp', 'Start again');
      if (await V.sha256(recAuth + PEPPER) !== u.recHash) { u.recFails = (u.recFails || 0) + 1; if (u.recFails >= 5) u.recTicket = null; persist(); err('rec', 'That recovery code doesn’t match'); }
      if (!a) return {wrapRec:u.wrapRec};
      Object.assign(u, {salt:a.salt, authHash:await V.sha256(a.auth + PEPPER), wrapPw:a.wrapPw, recSalt:a.recSalt, recHash:await V.sha256(a.recAuth + PEPPER), wrapRec:a.wrapRec, fails:0, lockUntil:0, recTicket:null, recFails:0});
      Object.keys(db.sessions).forEach(k => { if (db.sessions[k].uid === u.uid) delete db.sessions[k]; });
      u.devices[a.dev] = Object.assign(u.devices[a.dev] || {added:now()}, {name:a.devName, last:now(), revoked:false}); log('Password reset with recovery code — all other devices logged out', u.uid);
      const token = newSession(db, u, a.dev); persist(); return {token, user:bundle(u)};
    },
    async deleteAccount(token, auth) { await wait(250); const {db, u} = await sess(token); if (await V.sha256(auth + PEPPER) !== u.authHash) err('pw', 'Password is wrong');
      Object.keys(db.biz).forEach(id => { const b = db.biz[id]; if (b.owner === u.uid) delete db.biz[id]; else if (b.members[u.uid]) delete b.members[u.uid]; });
      Object.keys(db.sessions).forEach(k => { if (db.sessions[k].uid === u.uid) delete db.sessions[k]; }); Object.keys(db.users).forEach(ph => { if (db.users[ph].uid === u.uid) { delete db.users[ph]; delete (db.otps || {})[ph]; } }); db.log = (db.log || []).filter(x => x.who !== u.uid); persist(); return {ok:true}; },
    async changePassword(token, oldAuth, a) { await wait(250); const {db, u, s} = await sess(token); if (await V.sha256(oldAuth + PEPPER) !== u.authHash) err('pw', 'Current password is wrong'); Object.assign(u, {salt:a.salt, authHash:await V.sha256(a.auth + PEPPER), wrapPw:a.wrapPw}); Object.keys(db.sessions).forEach(k => { if (db.sessions[k].uid === u.uid && k !== token) delete db.sessions[k]; }); log('Password changed — other devices logged out', u.uid); persist(); return {ok:true}; },
    async newRecovery(token, auth, a) { await wait(250); const {u} = await sess(token); if (await V.sha256(auth + PEPPER) !== u.authHash) err('pw', 'Password is wrong'); Object.assign(u, {recSalt:a.recSalt, recHash:await V.sha256(a.recAuth + PEPPER), wrapRec:a.wrapRec}); log('New recovery code made — old one stops working', u.uid); persist(); return {ok:true}; },
    async me(token) { const {u} = await sess(token); persist(); return bundle(u); },
    async setLabel(token, bizId, box) { const {u} = await sess(token); u.labels[bizId] = box; persist(); },
    async devices(token) { const {u, s} = await sess(token); return Object.entries(u.devices).filter(([, d]) => !d.revoked).map(([id, d]) => ({id, name:d.name, added:d.added, last:d.last, current:id === s.dev})); },
    async removeDevice(token, id) { const {db, u, s} = await sess(token); if (id === s.dev) err('self', 'Use Log out for this device'); if (u.devices[id]) u.devices[id].revoked = true; Object.keys(db.sessions).forEach(k => { if (db.sessions[k].dev === id && db.sessions[k].uid === u.uid) delete db.sessions[k]; }); log('Device logged out', u.uid); persist(); },
    async logoutAll(token) { const {db, u, s} = await sess(token); Object.keys(db.sessions).forEach(k => { if (db.sessions[k].uid === u.uid && k !== token) delete db.sessions[k]; }); Object.keys(u.devices).forEach(d => { if (d !== s.dev) u.devices[d].revoked = true; }); log('Logged out on all other devices', u.uid); persist(); },
    async logout(token) { const db = load(); delete db.sessions[token]; persist(); },
    /* businesses */
    async createBiz(token, a) {
      await wait(300); const {db, u} = await sess(token); if (u.memberships.length >= 10) err('limit', 'One account can be in up to 10 businesses');
      const id = 'b_' + V.code(10); db.biz[id] = {id, owner:u.uid, created:new Date().toISOString(), pub:a.pub, privBox:a.privBox, members:{[u.uid]:{role:'owner', status:'active', keys:a.keys, phone:u.phone, pub:u.idPub, joined:now()}}, blobs:{}, inbox:[]};
      Object.entries(a.blobs || {}).forEach(([k, box]) => db.biz[id].blobs[k] = Object.assign({v:1, at:now()}, box));
      u.memberships.push(id); u.labels[id] = a.label; log('Business created', u.uid); persist(); return {bizId:id};
    },
    async openBiz(token, bizId) { await wait(150); const {db, u} = await sess(token); const {b, m} = member(db, bizId, u.uid); const allow = ROLES[m.role]; const blobs = {}; allow.forEach(k => { if (b.blobs[k]) blobs[k] = b.blobs[k]; }); const ow = b.members[b.owner] || {}; return {role:m.role, keys:m.keys, pub:b.pub, privBox:allow.includes('sales') ? b.privBox : null, privBoxPrev:allow.includes('sales') ? b.privBoxPrev || null : null, blobs, owner:b.owner === u.uid, ownerUid:b.owner, ownerPub:ow.pub, aiOn:b.aiOn === true, aiName:b.aiName || null}; },
    async setAi(token, bizId, on, name) { const {db, u} = await sess(token); const {b} = member(db, bizId, u.uid); if (b.owner !== u.uid) throw Object.assign(new Error('Only the owner can do this'), {code:'perm'}); b.aiOn = !!on; if (name) b.aiName = name; persist(); return {ok:true}; },
    async acceptTerms() { return {ok:true}; },
    async pending(token, bizId) { const {db, u} = await sess(token); const b = db.biz[bizId]; if (!b || !b.members[u.uid]) err('nf', 'Not in this business'); return b.members[u.uid].status; },
    async putBlob(token, bizId, section, box, baseV) {
      const {db, u} = await sess(token); const {b, m} = member(db, bizId, u.uid); if (!ROLES[m.role].includes(section) || (section === 'settings' && m.role !== 'owner')) err('perm', 'Your role can’t change this part');
      const cur = b.blobs[section]; if (cur && baseV != null && cur.v !== baseV) err('conflict', 'Changed on another device');
      if (box.ct.length > 4e6) err('size', 'Too much data in one save'); b.blobs[section] = {v:(cur ? cur.v : 0) + 1, at:now(), iv:box.iv, ct:box.ct, by:u.uid}; persist(); return {v:b.blobs[section].v};
    },
    /* invites: the key is made on the owner's phone; the server stores only its hash, for one number, for 48 hours, once */
    async createInvite(token, bizId, keyHash, role, phone, nameBox) { const {db, u} = await sess(token); const {b, m} = member(db, bizId, u.uid); if (m.role !== 'owner') err('perm', 'Only the owner can invite'); if (!ROLES[role] || role === 'owner') err('role', 'Pick a role'); if (!/^\+91[6-9]\d{9}$/.test(phone)) err('phone', 'Enter the member’s 10-digit mobile number'); db.invites[keyHash] = {bizId, role, phone, exp:now() + 48 * 36e5, used:false, by:u.uid, nameBox}; log('Invite made for ' + role, u.uid); persist(); return {ok:true}; },
    async join(token, keyHash, nameBox) {
      await wait(250); const {db, u} = await sess(token); const j = db.jail[u.uid] || {n:0}; if (j.until > now()) err('rate', 'Too many wrong keys. Try again later.');
      const inv = db.invites[keyHash]; if (!inv || inv.used || inv.exp < now() || inv.phone !== u.phone) { j.n++; if (j.n >= 5) { j.until = now() + 36e5; j.n = 0; } db.jail[u.uid] = j; persist(); err('key', 'This key doesn’t work. Check it, or ask the owner for a new one — keys work once, for 48 hours, on the number the owner typed.'); }
      const b = db.biz[inv.bizId]; if (!b) err('nf', 'Business not found'); if (u.memberships.includes(inv.bizId) && b.members[u.uid]) err('dup', 'You’re already in this business');
      if (u.memberships.length >= 10) err('limit', 'One account can be in up to 10 businesses');
      inv.used = true; b.members[u.uid] = {role:inv.role, status:'pending', keys:{}, phone:u.phone, pub:u.idPub, nameBox, joined:now()}; u.memberships.push(inv.bizId); log('Join request — waiting for owner', u.uid); persist(); return {bizId:inv.bizId, role:inv.role};
    },
    async members(token, bizId) { const {db, u} = await sess(token); const {b, m} = member(db, bizId, u.uid); if (m.role !== 'owner') err('perm', 'Only the owner sees the team'); return Object.entries(b.members).map(([uid, x]) => ({uid, role:x.role, status:x.status, phone:x.phone, pub:x.pub, nameBox:x.nameBox, joined:x.joined, me:uid === u.uid})); },
    async approve(token, bizId, uid, keys) { const {db, u} = await sess(token); const {b, m} = member(db, bizId, u.uid); if (m.role !== 'owner') err('perm', 'Only the owner can approve'); const x = b.members[uid]; if (!x) err('nf', 'Request not found'); x.keys = keys; x.status = 'active'; log('Member approved', u.uid); persist(); },
    async decline(token, bizId, uid) { const {db, u} = await sess(token); const {b, m} = member(db, bizId, u.uid); if (m.role !== 'owner') err('perm', 'Only the owner can do this'); if (uid === u.uid) err('self', 'You can’t remove yourself'); delete b.members[uid]; const w = Object.values(db.users).find(x => x.uid === uid); if (w) { w.memberships = w.memberships.filter(z => z !== bizId); delete w.labels[bizId]; } log('Member removed', u.uid); persist(); },
    /* after removing someone the owner's phone makes new keys and re-locks everything, so old keys open nothing */
    async rotate(token, bizId, memberKeys, blobs, privBox, pub, vers, privBoxPrev) { const {db, u} = await sess(token); const {b, m} = member(db, bizId, u.uid); if (m.role !== 'owner') err('perm', 'Only the owner can do this'); if (vers && Object.keys(blobs).some(k => (b.blobs[k] ? b.blobs[k].v : 0) !== (vers[k] ?? 0))) err('conflict', 'Changed on another device — try again'); if (privBox) b.privBox = privBox; if (pub) { b.pub = pub; b.privBoxPrev = privBoxPrev || null; } Object.entries(memberKeys).forEach(([uid, k]) => { if (b.members[uid]) b.members[uid].keys = k; }); Object.entries(blobs).forEach(([k, box]) => { b.blobs[k] = {v:(b.blobs[k] ? b.blobs[k].v : 0) + 1, at:now(), iv:box.iv, ct:box.ct, by:u.uid}; }); log('Keys changed — removed member’s old key opens nothing now', u.uid); persist(); },
    /* daily work reports: sealed on the worker's phone to the OWNER's public key — only the owner can open them */
    async sendReport(token, bizId, day, sealed) { const {db, u} = await sess(token); const {b} = member(db, bizId, u.uid); b.reports = (b.reports || []).filter(r => !(r.uid === u.uid && r.day === day)); b.reports.push({uid:u.uid, day, at:now(), sealed}); b.reports = b.reports.slice(-400); log('Day report sent (sealed for the owner)', u.uid); persist(); return {ok:true}; },
    async reports(token, bizId) { const {db, u} = await sess(token); const {b, m} = member(db, bizId, u.uid); if (m.role !== 'owner') err('perm', 'Only the owner sees reports'); return (b.reports || []).slice(); },
    /* a member's own notes for the day, locked with their own account key */
    async putMine(token, bizId, box) { const {db, u} = await sess(token); member(db, bizId, u.uid); const b = db.biz[bizId]; b.mine = b.mine || {}; b.mine[u.uid] = Object.assign({at:now()}, box); persist(); },
    async getMine(token, bizId) { const {db, u} = await sess(token); member(db, bizId, u.uid); const b = db.biz[bizId]; return (b.mine || {})[u.uid] || null; },
    async rename(token, bizId, label) { const {u} = await sess(token); u.labels[bizId] = label; persist(); },
    /* incoming WhatsApp/Instagram/Gmail message: in production Meta calls our webhook; we seal it at once with the business public key */
    async webhook(bizId, msg) { const db = load(), b = db.biz[bizId]; if (!b) return; const sealed = await V.seal(b.pub, V.te.encode(JSON.stringify(msg)), 'inbox:' + bizId); b.inbox.push(Object.assign({at:now()}, sealed)); log('Message arrived and was sealed at once', 'webhook'); persist(); },
    async takeInbox(token, bizId) { const {db, u} = await sess(token); const {b, m} = member(db, bizId, u.uid); if (!ROLES[m.role].includes('sales')) return []; b.inbox = (b.inbox || []).map((x, i) => x.id ? x : Object.assign({id:'m' + Date.now().toString(36) + i}, x)); persist(); return b.inbox.slice(0, 200); },
    async ackInbox(token, bizId, ids) { const {db, u} = await sess(token); const {b, m} = member(db, bizId, u.uid); if (!ROLES[m.role].includes('sales')) return {ok:false}; b.inbox = (b.inbox || []).filter(x => !ids.includes(x.id)); persist(); return {ok:true}; },
    /* what the server holds about you — shown in the app so anyone can check */
    async serverView(token, bizId) {
      const {db, u} = await sess(token); const cut = s => typeof s === 'string' && s.length > 44 ? s.slice(0, 40) + '…' : s;
      const deep = o => Array.isArray(o) ? o.map(deep) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, deep(v)])) : cut(o);
      const b = bizId ? db.biz[bizId] : null, mine = b && b.members[u.uid];
      return {account:deep({phone:u.phone, created:u.created, salt:u.salt, authHash:u.authHash, wrappedAccountKey:u.wrapPw, recoveryHash:u.recHash, publicKey:u.idPub, lockedPrivateKey:u.idPrivBox, lockedName:u.nameBox, devices:Object.values(u.devices).map(d => ({name:d.name, revoked:!!d.revoked}))}),
        business:b ? deep({id:b.id, created:b.created, yourRole:mine ? mine.role : null, members:Object.values(b.members).map(x => ({phone:x.phone, role:x.role, status:x.status})), lockedData:Object.fromEntries(Object.entries(b.blobs).map(([k, v]) => [k, {version:v.v, size:Math.round(v.ct.length * .75 / 1024 * 10) / 10 + ' KB', ciphertext:v.ct}])), waitingMessages:b.inbox.length, sealedDayReports:(b.reports || []).length}) : null,
        recentServerLog:db.log.filter(x => x.who === u.uid || x.who === 'webhook').slice(0, 8)};
    },
    _reset() { mem = {users:{}, otps:{}, sessions:{}, biz:{}, invites:{}, log:[], jail:{}}; persist(); }
  };
  window.Cloud = Cloud;
})();
