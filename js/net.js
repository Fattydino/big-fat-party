/* Getting messages from one device to another. Two roads, tried in this order, with the same controls:
   1. straight from browser to browser (PeerJS / WebRTC): fastest
   2. through a public message relay (MQTT), scrambled with the room code, for networks that block the first road
   The host listens on both. A guest uses whichever answers first. */
const Net = (() => {
  const APP = 'bigfatparty-v1-', ABC = 'BCDFGHJKLMNPQRSTVWXZ', PART = 14000;
  const cfg = { peer: null, relays: ['wss://mqtt.eclipseprojects.io/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'], relayAfter: 3500, giveUp: 14000, most: 45000 };
  const newCode = () => { let s = ''; for (let i = 0; i < 4; i++) s += ABC[Math.floor(Math.random() * ABC.length)]; return s; };
  // Whatever somebody typed or pasted (even the whole link), dig the code out.
  const clean = s => { s = String(s || '').toUpperCase(); const m = /#\/?([A-Z]{4})\b/.exec(s); return (m ? m[1] : s.replace(/[^A-Z]/g, '')).slice(0, 4); };
  const goodCode = c => c.length === 4 && [...c].every(x => ABC.includes(x));

  // Long messages are cut into pieces: some phones refuse big ones.
  const cut = s => { if (s.length <= PART) return ['0' + s]; const out = []; for (let i = 0; i < s.length; i += PART) out.push((i + PART >= s.length ? '2' : '1') + s.slice(i, i + PART)); return out; };
  function joiner(fn) { let buf = ''; return d => { if (typeof d !== 'string' || !d) return; const k = d[0], b = d.slice(1); if (k === '1') { buf += b; if (buf.length > 3e6) buf = ''; return; } const s = k === '2' ? buf + b : b; buf = ''; let m; try { m = JSON.parse(s); } catch (e) { return; } fn(m); }; }

  // ---- road 1: PeerJS ------------------------------------------------------------------
  const ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }, { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' }], sdpSemantics: 'unified-plan' };
  const peerOpts = () => Object.assign({ debug: 0, config: ICE }, cfg.peer || {}), hasRTC = () => typeof RTCPeerConnection !== 'undefined' && typeof Peer !== 'undefined';
  function wrap(dc) {
    const c = { kind: 'direct', id: 'd' + U.uid(8), open: false, onmsg: null, onclose: null, send(o) { if (!dc.open) return false; try { for (const p of cut(typeof o === 'string' ? o : JSON.stringify(o))) dc.send(p); return true; } catch (e) { return false; } }, close() { shut(); try { dc.close(); } catch (e) { /* already gone */ } } };
    let dead = false; const shut = () => { if (dead) return; dead = true; c.open = false; if (c.onclose) c.onclose(); };
    dc.on('data', joiner(m => { if (!dead && c.onmsg) c.onmsg(m); })); dc.on('close', shut); dc.on('error', shut);
    const watch = () => { const p = dc.peerConnection; if (p) p.addEventListener('iceconnectionstatechange', () => { if (p.iceConnectionState === 'failed' || p.iceConnectionState === 'closed') shut(); }); }; watch(); return c;
  }
  function peerHost(code, on) {
    let peer = null, stop = false, tries = 0, up = false; const olds = [];
    const make = () => {
      if (stop) return; let p; try { p = new Peer(APP + code, peerOpts()); } catch (e) { on.state('direct', 'fail'); return; } peer = p;
      p.on('open', () => { up = true; tries = 0; on.state('direct', 'up'); });
      p.on('connection', dc => { const c = wrap(dc), ready = () => { c.open = true; on.conn(c); }; if (dc.open) ready(); else dc.on('open', ready); });
      p.on('disconnected', () => { if (stop || p !== peer) return; on.state('direct', 'down'); setTimeout(() => { if (!stop && p === peer && !p.destroyed) { try { p.reconnect(); } catch (e) { again(); } } }, 1500); });
      p.on('error', e => {
        if (stop || p !== peer) return; const t = e && e.type;
        if (t === 'unavailable-id') { if (!up && !on.keep) { on.state('direct', 'taken'); return; } again(2500); }
        else if (t === 'network' || t === 'server-error' || t === 'socket-error' || t === 'socket-closed') { on.state('direct', 'down'); again(3000); }
        else if (t === 'browser-incompatible' || t === 'ssl-unavailable') on.state('direct', 'fail');
      });
    };
    // Start afresh for new arrivals without hanging up on people already here.
    const again = (ms = 2000) => { if (stop) return; tries++; const p = peer; peer = null; if (p) { if (Object.keys(p.connections || {}).some(k => (p.connections[k] || []).some(d => d.open))) { olds.push(p); try { p.disconnect(); } catch (e) { /* fine */ } } else try { p.destroy(); } catch (e) { /* fine */ } } setTimeout(make, Math.min(20000, ms * Math.max(1, tries / 5))); };
    make(); return { stop() { stop = true; for (const p of [peer, ...olds]) try { if (p) p.destroy(); } catch (e) { /* fine */ } } };
  }
  function peerJoin(code, on) {
    let peer, dead = false, conn = null; try { peer = new Peer(peerOpts()); } catch (e) { on.fail('no-rtc'); return { stop() {} }; }
    peer.on('open', () => {
      if (dead || conn) return; on.sign(1); const dc = peer.connect(APP + code, { reliable: true, serialization: 'raw' }); if (!dc) return on.fail('no-rtc'); conn = wrap(dc);
      const p = dc.peerConnection; if (p) p.addEventListener('signalingstatechange', () => { if (!dead && p.signalingState === 'stable') on.sign(2); });   // the host has answered
      dc.on('open', () => { if (dead) return; conn.open = true; on.conn(conn); }); dc.on('error', () => { if (!dead && !conn.open) on.fail('blocked'); });
    });
    peer.on('error', e => { if (dead) return; const t = e && e.type; if (t === 'peer-unavailable') on.fail('nobody'); else if (t !== 'disconnected') on.fail(t || 'error'); });
    // Once connected we do not need the matchmaking server any more, but losing it must not hang up the call.
    return { stop() { dead = true; try { peer.destroy(); } catch (e) { /* fine */ } }, keep() { const c = conn, old = c.close; c.close = () => { old(); try { peer.destroy(); } catch (e) { /* fine */ } }; } };
  }

  // ---- road 2: a tiny MQTT client ----------------------------------------------------------
  const te = new TextEncoder(), td = new TextDecoder();
  function mqtt(url, topics, on) {
    let ws, timer, dead = false; const str = s => { const b = te.encode(s); return [b.length >> 8, b.length & 255, ...b]; }, len = n => { const o = []; do { let b = n % 128; n = Math.floor(n / 128); if (n) b |= 128; o.push(b); } while (n); return o; };
    const pack = (type, head, body) => { const l = len(head.length + (body ? body.length : 0)), out = new Uint8Array(1 + l.length + head.length + (body ? body.length : 0)); out[0] = type; out.set(l, 1); out.set(head, 1 + l.length); if (body) out.set(body, 1 + l.length + head.length); return out; };
    const die = () => { if (dead) return; dead = true; clearInterval(timer); try { ws.close(); } catch (e) { /* fine */ } on.down(); };
    try { ws = new WebSocket(url, 'mqtt'); } catch (e) { setTimeout(die, 0); return { send() {}, close: die }; } ws.binaryType = 'arraybuffer'; const slow = setTimeout(() => { if (!up) die(); }, 9000); let up = false, box = new Uint8Array(0);
    ws.onopen = () => ws.send(pack(0x10, [...str('MQTT'), 4, 2, 0, 45, ...str('bfp' + U.uid(14))])); ws.onerror = die; ws.onclose = die;
    ws.onmessage = e => {
      const add = new Uint8Array(e.data); if (box.length) { const b = new Uint8Array(box.length + add.length); b.set(box); b.set(add, box.length); box = b; } else box = add;
      for (;;) {
        if (box.length < 2) return; let n = 0, m = 1, i = 1, b; do { if (i >= box.length) return; b = box[i++]; n += (b & 127) * m; m *= 128; } while (b & 128 && i < 6); if (box.length < i + n) return; const type = box[0] >> 4, d = box.subarray(i, i + n); box = box.slice(i + n);
        if (type === 2) { if (d[1] !== 0) return die(); ws.send(pack(0x82, [0, 1, ...topics.flatMap(t => [...str(t), 0])])); }
        else if (type === 9) { up = true; clearTimeout(slow); timer = setInterval(() => { if (ws.readyState === 1) ws.send(pack(0xC0, [])); }, 25000); on.up(); }
        else if (type === 3) { const tl = d[0] << 8 | d[1]; on.msg(td.decode(d.subarray(2, 2 + tl)), d.slice(2 + tl)); }
      }
    };
    return { send(topic, bytes) { if (dead || ws.readyState !== 1) return false; ws.send(pack(0x30, str(topic), bytes)); return true; }, close() { on.down = () => {}; die(); }, get up() { return up && !dead; } };
  }
  // Scramble with a key made from the room code, so strangers on the public relay see nonsense.
  const canRelay = () => typeof WebSocket !== 'undefined' && typeof crypto !== 'undefined' && !!crypto.subtle && cfg.relays.length > 0;
  async function locker(code) {
    const h = new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode(APP + 'key/' + code))), room = [...new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode(APP + 'room/' + code)))].slice(0, 9).map(b => b.toString(16).padStart(2, '0')).join(''), key = await crypto.subtle.importKey('raw', h, 'AES-GCM', false, ['encrypt', 'decrypt']);
    return { room, async lock(s) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, te.encode(s))), o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); return o; }, async open(b) { return td.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12))); } };
  }
  // Locking and unlocking take a moment, so queue them to keep messages in order.
  const line = () => { let q = Promise.resolve(); return f => { q = q.then(f, f); return q; }; };
  function relayHost(code, on) {
    let stop = false, L = null; const links = cfg.relays.map(() => null), conns = new Map();
    const dial = async (url, i, wait = 1500) => {
      if (stop) return; const inQ = line();
      const M = links[i] = mqtt(url, ['bfp1/' + L.room + '/h'], { up() { wait = 1500; on.state('relay', 'up'); }, down() { if (stop) return; setTimeout(() => dial(url, i, Math.min(30000, wait * 2)), wait); }, msg(_, b) { inQ(async () => { let o; try { o = JSON.parse(await L.open(b)); } catch (e) { return; } if (!o || !o.c || !/^\w{6,20}$/.test(o.c)) return; const id = i + o.c; let c = conns.get(id); if (o.x) { if (c) c.shut(); return; } if (!c) { const outQ = line(); let n = 0; c = { kind: 'relay', id: 'r' + id, open: true, onmsg: null, onclose: null, seen: 0, send(m) { const s = JSON.stringify({ n: ++n, m: typeof m === 'string' ? JSON.parse(m) : m }); outQ(async () => links[i] && links[i].send('bfp1/' + L.room + '/c/' + o.c, await L.lock(s))); return true; }, close() { outQ(async () => links[i] && links[i].send('bfp1/' + L.room + '/c/' + o.c, await L.lock('{"x":1}'))); c.shut(); }, shut() { if (!c.open) return; c.open = false; conns.delete(id); if (c.onclose) c.onclose(); } }; conns.set(id, c); on.conn(c); } if (o.n && o.n <= c.seen) return; c.seen = o.n || c.seen; if (c.onmsg) c.onmsg(o.m); }); } });
    };
    locker(code).then(l => { L = l; if (!stop) cfg.relays.forEach((u, i) => dial(u, i)); }).catch(() => on.state('relay', 'fail'));
    return { stop() { stop = true; for (const c of conns.values()) c.close(); setTimeout(() => links.forEach(l => l && l.close()), 400); } };
  }
  function relayJoin(code, on) {
    let dead = false; const links = [];
    locker(code).then(L => { if (dead) return; cfg.relays.forEach(url => {
      const me = U.uid(12), inQ = line(), outQ = line(); let n = 0, last = 0, open = false; const c = { kind: 'relay', id: me, open: false, onmsg: null, onclose: null, gap: null, send(m) { const s = JSON.stringify({ c: me, n: ++n, m: typeof m === 'string' ? JSON.parse(m) : m }); outQ(async () => M.send('bfp1/' + L.room + '/h', await L.lock(s))); return true; }, close() { const s = JSON.stringify({ c: me, x: 1 }); outQ(async () => { M.send('bfp1/' + L.room + '/h', await L.lock(s)); setTimeout(() => M.close(), 200); }); shut(); } }, shut = () => { if (!open) return; open = false; c.open = false; if (c.onclose) c.onclose(); };
      const M = mqtt(url, ['bfp1/' + L.room + '/c/' + me], { up() { if (dead) return M.close(); open = c.open = true; on.conn(c); }, down() { shut(); }, msg(_, b) { inQ(async () => { let o; try { o = JSON.parse(await L.open(b)); } catch (e) { return; } if (o.x) return shut(); if (o.n <= last) return; if (last && o.n > last + 1 && c.gap) c.gap(); last = o.n; if (c.onmsg) c.onmsg(o.m); }); } }); links.push([M, c]);
    }); }).catch(() => on.fail('no-relay'));
    return { stop(but) { dead = true; for (const [M, c] of links) if (c !== but) M.close(); } };
  }

  // ---- the two ends ----------------------------------------------------------------------------------
  /* host(code, {conn(c), state(road, how), keep}): conn is called once a guest has said hello at the door. */
  function host(code, on) {
    const parts = [], H = { conn(c) { c.onmsg = m => { if (m && m.k === 'knock') { c.send({ k: 'knock' }); c.onmsg = null; on.conn(c); } }; }, state: on.state || (() => {}), keep: on.keep };
    if (hasRTC()) parts.push(peerHost(code, H)); else H.state('direct', 'fail'); if (canRelay()) parts.push(relayHost(code, H)); else H.state('relay', 'fail');
    return { stop() { parts.forEach(p => p.stop()); } };
  }
  /* join(code): promise of one working connection. The clock only ticks while the page is awake, so a slow phone that is busy drawing gets longer,
     and every sign of life adds time: 1 = reached a meeting point, 2 = the host itself answered. */
  function join(code, onStep) {
    return new Promise((ok, no) => {
      let done = false, direct = null, relay = null, why = '', seen = 0, spent = 0, left = cfg.giveUp; const step = onStep || (() => {}), T = 250;
      const sign = (n, ms) => { seen = Math.max(seen, n); left = Math.max(left, ms || (n > 1 ? 14000 : 10000)); };
      const win = (c, from) => { if (done) return c.close(); done = true; clearInterval(tick); c.onmsg = null; if (from === 'direct') { direct.keep(); if (relay) relay.stop(); } else { if (direct) direct.stop(); relay.stop(c); } ok(c); };
      const conn = from => c => { if (done) return c.close(); sign(from === 'direct' ? 2 : 1, 6500); let n = 0; const knock = () => { if (done || !c.open || ++n > 12) return; c.send({ k: 'knock' }); setTimeout(knock, 1600); }; c.onmsg = m => { if (m && m.k === 'knock') win(c, from); }; knock(); };
      const useRelay = () => { if (relay || done || !canRelay()) return; step('relay'); relay = relayJoin(code, { conn: conn('relay'), fail() { why = why || 'relay'; } }); };
      const lose = () => { if (done) return; done = true; clearInterval(tick); if (direct) direct.stop(); if (relay) relay.stop(); no(new Error(seen > 1 ? 'blocked' : why === 'nobody' || seen ? 'nobody' : why || 'offline')); };
      const tick = setInterval(() => { spent += T; left -= T; if (spent >= cfg.relayAfter) useRelay(); if (left <= 0 || spent >= cfg.most) lose(); }, T);
      // The matchmaker knows of no such room: give the relay a few seconds, then say so.
      if (hasRTC()) direct = peerJoin(code, { sign, conn: conn('direct'), fail(w) { if (done) return; why = w; useRelay(); if (w === 'nobody') left = Math.min(left, 6500); else if (w === 'blocked') sign(2, 8000); } }); else useRelay();
    });
  }

  return { host, join, newCode, clean, goodCode, cfg, ABC, hasRTC, canRelay, _: { mqtt, locker } };
})();
if (typeof module !== 'undefined') module.exports = Net;
