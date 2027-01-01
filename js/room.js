/* A room: who is in it, what the settings are, and the game being played.
   Host  = runs everything (also used for solo games, with nobody else connected).
   Guest = a window onto somebody else's room.
   Both give the screens the same things: L (lobby), S (game), me, answer(), clock() and events. */
const Room = (() => {
  const VER = 6, COL = ['#ff3b4e', '#22a8ff', '#ffb800', '#2fbf55', '#8b4dff', '#ff7a1f', '#ff5fae', '#10bfae'], TEAM = [{ name: 'Team Burger', color: '#ff3b4e', pic: 'burger' }, { name: 'Team Pizza', color: '#22a8ff', pic: 'pizza' }], LIMIT = Rules.MAX_PLAYERS, QUIET = 11000;
  const now = () => performance.now(), say = (pool, r) => Lines.say(pool, r), cleanName = s => String(s || '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 12);
  const people = () => People.LIST.filter(c => c.id !== 'santa' || Bank.season());
  const colorOf = (L, p) => L.set.mode === 'teams' ? TEAM[p.team] ? TEAM[p.team].color : '#888' : COL[Math.max(0, L.players.indexOf(p)) % COL.length];
  // Timers in a worker keep going when the host flicks to another tab.
  function ticker(ms, fn) { let w = null, i = 0; try { w = new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),${ms})`], { type: 'text/javascript' }))); w.onmessage = fn; w.onerror = () => { if (!i) i = setInterval(fn, ms); }; } catch (e) { i = setInterval(fn, ms); } return () => { if (w) w.terminate(); clearInterval(i); }; }
  const DEF = { mode: 'ffa', length: 'meal', diff: 'mixed', topics: null, timer: 'normal', pace: 'tap', minis: 'mix', skill: 45 };
  // A tab keeps the same ticket, so a refresh puts you back in your seat.
  const ticket = () => { let t = null; try { t = sessionStorage.getItem('bfp.ticket'); if (!t) sessionStorage.setItem('bfp.ticket', t = U.uid(18)); } catch (e) { t = t || U.uid(18); } return t; };

  // ==== the host ================================================================================
  class Host {
    constructor(o) {
      this.host = true; this.solo = !!o.solo; this.on = o.on || {}; this.S = null; this.E = null; this.links = new Map(); this.watchers = new Map(); this.keys = {}; this.mem = {}; this.net = null; this.roads = {}; this.dead = false; this.mix = {}; this.extra = 0; this.resumed = !!o.save; this.keepCode = !!o.keep;
      if (o.save) { this.L = o.save.L; this.keys = o.save.keys || {}; this.me = this.L.host; this.solo = !!this.L.solo; for (const p of this.L.players) p.online = p.bot || p.id === this.me; }
      else {
        this.me = 'p' + U.uid(5); const set = Object.assign({}, DEF, U.store.get('set', {})); if (!Array.isArray(set.topics)) set.topics = null;
        this.L = { v: 1, code: o.code || (this.solo ? '' : Net.newCode()), solo: this.solo, phase: 'lobby', host: this.me, players: [{ id: this.me, name: cleanName(o.name) || 'Me', char: o.char || 'baz', team: 0, bot: false, skill: 50, online: true }], set };
        if (this.solo) for (let i = 0; i < U.clamp(U.store.get('foes', 2), 1, 7); i++) this.addBot(true); this.teams();
      }
      this.keys[ticket()] = this.me; this.stopTick = ticker(45, () => this.beat()); this.last = now(); this.chat = now() + 5000; if (!this.solo) this.open();
    }
    // ---- going online
    open() {
      if (this.net) this.net.stop(); const self = this; this.roads = {};
      this.net = Net.host(this.L.code, { keep: !!this.S || this.resumed || this.keepCode, conn: c => self.arrive(c), state(road, how) { if (self.dead) return; if (how === 'taken') { self.L.code = Net.newCode(); self.open(); self.lobby(); return; } self.roads[road] = how; self.status(); } });
    }
    get online() { return this.solo ? 'solo' : Object.values(this.roads).includes('up') ? 'up' : this.roads.direct === 'fail' && this.roads.relay === 'fail' ? 'fail' : 'wait'; }
    status() { if (this.on.status) this.on.status(this.online); }
    arrive(c) {
      c.heard = now(); c.sent = {}; c.pid = null; c.onmsg = m => { c.heard = now(); try { this.hear(c, m); } catch (e) { console.error(e); } }; c.onclose = () => this.gone(c);
    }
    hear(c, m) {
      if (!m || typeof m !== 'object') return;
      switch (m.k) {
        case 'pi': c.send({ k: 'po', t: m.t }); return;
        case 'hello': return this.hello(c, m);
        case 'a': if (this.E && c.pid) this.E.answer(c.pid, m.s, m.a); return;
        case 'em': if (c.pid) this.emote(c.pid, m.e); return;
        case 'ch': if (c.pid) this.setChar(c.pid, m.c); return;
        case 'nm': if (c.pid) this.setName(c.pid, m.n); return;
        case 'tm': if (c.pid) this.setTeam(c.pid, m.t); return;
        case 'ps': if (c.pid) this.pause(c.pid, !!m.on); return;
        case 'sync': c.sent = {}; this.welcome(c); return;
        case 'bye': c.left = 1; c.close(); return;
      }
    }
    hello(c, m) {
      if (m.v !== VER) { c.send({ k: 'no', why: 'version' }); return; }
      let fresh = null; const L = this.L, name = cleanName(m.name) || 'Mystery Guest', tok = String(m.tok || '').slice(0, 40), low = s => s.toLowerCase(); let p = L.players.find(q => q.id === this.keys[tok] && q.id !== this.me) || null;
      if (!p) p = L.players.find(q => !q.bot && !q.online && q.id !== this.me && low(q.name) === low(name)) || null;
      if (m.mem) this.mem[tok] = m.mem;
      if (!p && L.phase === 'lobby') { if (L.players.length >= LIMIT) { const b = L.players.slice().reverse().find(q => q.bot); if (b) this.drop(b.id); } if (L.players.length < LIMIT) { p = { id: 'p' + U.uid(5), name: this.freeName(name), char: this.freeChar(m.char), team: 0, bot: false, skill: 50, online: true }; L.players.push(p); this.teams(); fresh = p; } }
      else if (!p) { const b = L.players.find(q => q.bot && !(this.S && this.S.phase === 'over')); if (b) { p = b; p.bot = false; p.name = this.freeName(name, p); p.skill = 50; if (this.E) this.E.replace(p.id, { name: p.name, bot: false, online: true, skill: 50 }); } }
      if (!p) { c.pid = null; this.watchers.set(c.id, c); return this.welcome(c); }
      this.keys[tok] = p.id; p.online = true; const old = this.links.get(p.id); this.links.set(p.id, c); c.pid = p.id; if (old && old !== c) { old.pid = null; old.send({ k: 'no', why: 'moved' }); old.close(); } if (this.E) this.E.setOnline(p.id, true); this.welcome(c); this.lobby(); if (fresh) this.pop(fresh);
    }
    welcome(c) { c.sent = {}; c.send({ k: 'W', you: c.pid, L: this.L, v: VER }); if (this.S) this.push(c); }
    gone(c) {
      this.watchers.delete(c.id); const id = c.pid; if (!id || this.links.get(id) !== c) return; this.links.delete(id); const p = this.L.players.find(q => q.id === id); if (!p) return; p.online = false;
      if (this.L.phase === 'lobby') { if (c.left) this.drop(id); else { p.lost = now(); this.lobby(); } } else { if (this.E) this.E.setOnline(id, false); this.lobby(); }
    }
    // ---- the guest list
    freeName(n, not) { const has = x => this.L.players.some(p => p !== not && p.name.toLowerCase() === x.toLowerCase()); if (!has(n)) return n; for (let i = 2; i < 20; i++) { const x = n.slice(0, 10) + ' ' + i; if (!has(x)) return x; } return n; }
    freeChar(want, not) { const used = this.L.players.filter(p => p !== not).map(p => p.char), l = people().map(c => c.id); if (want && l.includes(want)) { if (!used.includes(want)) return want; const b = this.L.players.find(p => p !== not && p.bot && p.char === want); if (b) { b.char = U.rand.pick(l.filter(c => !used.includes(c))) || b.char; if (b.char !== want) { this.rename(b); return want; } } } const f = l.filter(c => !used.includes(c)); return f.length ? U.rand.pick(f) : want || l[0]; }
    rename(b) { const n = People.byId[b.char].name; b.name = this.freeName(n, b); }
    addBot(quiet) { const L = this.L; if (L.players.length >= LIMIT || L.phase !== 'lobby') return; const p = { id: 'b' + U.uid(5), name: '', char: this.freeChar(), team: 0, bot: true, skill: 50, online: true }; L.players.push(p); this.rename(p); this.mix[p.id] = U.rand.int(-4, 4); this.skill(); this.teams(); if (!quiet) { this.lobby(); this.pop(p); } }
    drop(id) { const L = this.L, i = L.players.findIndex(p => p.id === id); if (i < 0 || id === this.me) return; const c = this.links.get(id); L.players.splice(i, 1); for (const t in this.keys) if (this.keys[t] === id) delete this.keys[t]; if (c) { this.links.delete(id); c.pid = null; if (!c.left) { c.send({ k: 'no', why: 'kicked' }); setTimeout(() => c.close(), 300); } } this.teams(); this.lobby(); }
    // Somebody was thrown out in the middle of a game: a computer takes over.
    swapForBot(id) { const p = this.L.players.find(q => q.id === id); if (!p || !this.E) return; for (const t in this.keys) if (this.keys[t] === id) delete this.keys[t]; const c = this.links.get(id); this.links.delete(id); if (c) { c.pid = null; c.send({ k: 'no', why: 'kicked' }); setTimeout(() => c.close(), 300); } p.bot = true; p.online = true; p.skill = this.L.set.skill; this.rename(p); this.E.replace(id, { name: p.name, bot: true, online: true, skill: p.skill }); this.E.nudge(this.E.P(id)); this.lobby(); }
    setChar(id, c) { const p = this.L.players.find(q => q.id === id); if (!p || this.L.phase !== 'lobby' || !People.byId[c] || c === p.char) return; if (this.L.players.some(q => q !== p && !q.bot && q.char === c)) return; const old = p.char, b = this.L.players.find(q => q !== p && q.char === c); if (b) { b.char = old; this.rename(b); } p.char = c; if (p.bot) this.rename(p); this.lobby(); this.pop(p); }
    setName(id, n) { const p = this.L.players.find(q => q.id === id); n = cleanName(n); if (!p || !n || this.L.phase !== 'lobby') return; p.name = this.freeName(n, p); this.lobby(); }
    setTeam(id, t) { const p = this.L.players.find(q => q.id === id); if (!p || this.L.phase !== 'lobby' || !(t in TEAM)) return; p.team = t; p.fixed = 1; this.lobby(); }
    // Share people out: 1 v 1, 1 v 2, 2 v 2...  Anyone who has picked a side stays there.
    teams() { const l = this.L.players, n = [0, 0]; for (const p of l) if (p.fixed) n[p.team]++; for (const p of l) if (!p.fixed) { p.team = n[0] <= n[1] ? 0 : 1; if (l.length === 3 && l.filter(q => q.fixed).length === 0) p.team = p === l[0] ? 0 : 1; n[p.team]++; } }
    set(o) { Object.assign(this.L.set, o); U.store.set('set', this.L.set); if (this.E) for (const k of ['pace', 'timer']) if (k in o) this.E.setPace({ [k]: o[k] });   // these two can change in the middle of a game
      if ('skill' in o) this.skill(); if (o.mode === 'teams') { for (const p of this.L.players) p.fixed = 0; this.teams(); } this.lobby(); }
    skill() { for (const p of this.L.players) if (p.bot) p.skill = U.clamp(Math.round(this.L.set.skill + (this.mix[p.id] || 0)), 1, 100); }
    foes(n) { const L = this.L; n = U.clamp(n, 1, LIMIT - 1); U.store.set('foes', n); while (L.players.length - 1 < n) this.addBot(true); while (L.players.length - 1 > n) this.L.players.pop(); this.teams(); this.lobby(); }
    lobby() { this.L.v++; for (const c of this.all()) c.send({ k: 'L', L: this.L }); if (this.on.lobby) this.on.lobby(this.L); }
    all() { return [...this.links.values(), ...this.watchers.values()]; }
    pop(p) { this.fx({ k: 'pop', p: p.id }); }
    // What is stopping us? Empty when we can start.
    get block() { const L = this.L; if (L.players.length < 2) return this.solo ? 'Add somebody to play against.' : 'Waiting for someone to join. Or add a computer player.'; if (L.set.mode === 'teams' && [0, 1].some(t => !L.players.some(p => p.team === t))) return 'Both teams need at least one player.'; return ''; }

    // ---- the game
    async start() {
      if (this.block || this.starting || this.L.phase !== 'lobby') return; this.starting = true; const L = this.L;
      try { await Bank.load(); } catch (e) { this.starting = false; throw e; } if (this.dead) return;
      for (const p of L.players.slice()) if (!p.bot && !p.online) this.drop(p.id); this.starting = false; if (this.block) return this.lobby();
      Bank.begin([Bank.memory(), ...Object.values(this.mem)]); if (!this.fresh) { this.fresh = 1; Bank.live(n => { this.extra = n; }).catch(() => {}); }
      const z = U.rand.shuffle(Object.keys(World.ZONES).filter(k => k !== 'xmas')), n = L.set.length === 'feast' ? 7 : L.set.length === 'meal' ? 6 : 5, zones = z.slice(0, Bank.season() ? n - 1 : n); if (Bank.season()) zones.splice(U.rand.int(0, zones.length), 0, 'xmas');
      const sky = U.rand.pick(['day', 'day', 'sunset', 'mint', 'night']);
      this.game({ players: L.players.map(p => ({ id: p.id, name: p.name, char: p.char, team: p.team, bot: p.bot, skill: p.skill, online: p.online })), settings: { mode: L.set.mode, length: L.set.length, diff: L.set.diff, topics: L.set.topics, timer: L.set.timer, pace: L.set.pace, minis: L.set.minis }, theme: { zones, sky }, code: L.code });
    }
    game(o) {
      Engine.moveOf = c => (People.byId[c] || {}).move || 'waddle'; Engine.diceOf = c => (People.byId[c] || {}).dice || Rules.NORMAL; Engine.favOf = c => (People.byId[c] || {}).fav || [];
      if (this.E) this.E.stop(); this.L.phase = 'game'; this.S = null; for (const c of this.all()) c.sent = {}; this.lobby();
      const E = this.E = new Engine(Object.assign(o, { bank: { topics: Bank.topics, draw: Bank.draw, guess: r => Bank.guessQ(r, this.E && this.E.S.settings.topics), pack: Bank.pack }, minis: MiniList, emit: (t, d) => { if (this.E === E) this.out(t, d); }, onSave: j => this.save(j) })); this.last = now(); this.chat = now() + 16000;
      E.run().catch(e => { console.error(e); if (this.on.crash) this.on.crash(e); });
    }
    save(j) { if (!j) return U.store.del('save'); U.store.set('save', { v: VER, at: Date.now(), code: this.L.code, L: this.L, keys: this.keys, mem: null, E: j }); }
    static saved() { const s = U.store.get('save'); return s && s.v >= 1 && s.v <= VER && s.E && Date.now() - s.at < 4 * 3600e3 ? s : null; }
    async resume(s) { await Bank.load(); if (this.dead) return; Bank.begin([Bank.memory()]); this.resumed = true; const d = JSON.parse(s.E); for (const p of d.S.players) p.online = p.bot || p.id === this.me; this.game({ save: d }); if (d.S.players.some(p => !p.bot && !p.online)) this.E.pause('back'); }
    out(t, d) {
      if (t === 's') { this.S = JSON.parse(JSON.stringify(d)); const parts = {}; for (const k in this.S) parts[k] = JSON.stringify(this.S[k]); for (const c of this.all()) this.push(c, parts); if (this.on.state) this.on.state(this.S); }
      else if (t === 'f') this.fx(d); else { const s = JSON.stringify({ k: 'p', d }); for (const c of this.all()) c.send(s); if (this.on.prog) this.on.prog(d); }
    }
    // Send only the parts of the state that have changed since last time.
    push(c, parts) { if (!parts) { parts = {}; for (const k in this.S) parts[k] = JSON.stringify(this.S[k]); } const d = []; for (const k in parts) if (c.sent[k] !== parts[k]) { c.sent[k] = parts[k]; d.push(`"${k}":${parts[k]}`); } if (d.length) c.send(`{"k":"s","d":{${d.join(',')}}}`); }
    fx(d) { const s = JSON.stringify({ k: 'f', d }); for (const c of this.all()) c.send(s); if (this.on.fx) this.on.fx(d); }
    beat() {
      if (this.dead) return; const t = now(), dt = Math.min(4000, t - this.last); this.last = t; if (this.E && this.S !== undefined && !this.hold) { this.E.tick(dt); this.at = t; }
      if (t > (this.scan || 0)) { this.scan = t + 1500; for (const c of this.all()) if (t - c.heard > QUIET) c.close(); if (this.L.phase === 'lobby') for (const p of this.L.players.slice()) if (p.lost && !p.online && t - p.lost > 45000) this.drop(p.id); }
      if (t > this.chat) { this.chat = t + U.rand.range(6500, 12500); this.chatter(); }
    }
    clock() { return this.E ? this.E.now + (this.E.S.paused || this.hold ? 0 : Math.min(120, now() - (this.at || now()))) : 0; }
    // Somebody always has something to say.
    chatter() {
      const L = this.L, S = this.S, all = L.players; if (!all.length || (S && S.paused)) return; const k = S && L.phase === 'game' ? (S.scene || {}).k : 'lobby'; if (!/^(lobby|turn|walk|topics|topic|aim|num|risk|wheel|wheelgot|bet|versus|quiz|guess|land|gotcard|played|minidone|over|result|event|intro)$/.test(k)) return; if (/^(quiz|guess)$/.test(k) && (S.scene.rev || S.scene.mode === 'boss' || U.rand.chance(.55))) return;   // in front of Anna, she does the talking
      const p = U.rand.pick(all), g = S && L.phase === 'game' ? S.players.find(q => q.id === p.id) : null; let pool = Lines.idle; if (this.used == null) this.used = []; const mates = all.filter(q => q !== p);
      if (k === 'quiz' || k === 'guess') pool = Lines.quiz; else if (g && g.fx.goo && U.rand.chance(.75)) pool = Lines.anna.mustard.after; else if (g && g.fx.loo) pool = Lines.loo; else if (g && !g.done && U.rand.chance(.25)) { const o = S.players.slice().sort((a, b) => b.pos - a.pos); if (o[0].id === p.id && S.round > 1) pool = Lines.first; else if (o[o.length - 1].id === p.id && S.round > 1) pool = Lines.last; } if (pool === Lines.idle && Bank.season() && U.rand.chance(.14)) pool = Lines.xmas;
      const jam = g && !g.done && g.pos > 0 ? S.players.filter(q => q !== g && !q.done && q.pos === g.pos) : [], rows = jam.length && U.rand.chance(.6) ? Lines.squash : null;   // stuck on the same space as somebody
      if (rows || (pool === Lines.idle && mates.length && U.rand.chance(.24))) { const q = U.rand.pick(rows ? jam : mates), l = rows || Lines.duets, d = U.rand.pick(l.filter(x => !this.used.includes(x[0]))) || l[0]; this.used.push(d[0]); const gap = 3300; this.chat += d.length * gap; d.forEach((t, i) => setTimeout(() => { if (!this.dead && this.S === S || (this.S && this.S.scene && this.S.scene.k !== 'gag' && this.S.scene.k !== 'mini')) this.fx({ k: 'say', p: i % 2 ? q.id : p.id, t }); }, i * gap)); }
      else { const fresh = pool.filter(x => !this.used.includes(x)), t = U.rand.pick(fresh.length ? fresh : pool); this.used.push(t); this.fx({ k: 'say', p: p.id, t }); } while (this.used.length > 50) this.used.shift();
    }
    // ---- what this device's own player does
    answer(s, a) { if (this.E) this.E.answer(this.me, s, a); }
    emote(id, e) { if (e == null) { e = id; id = this.me; } const t = now(), h = this.ems = this.ems || {}, l = (h[id] || []).filter(x => t - x < 2500); if (l.length > 4 || !/^(fart|burp|laugh|dance|cry|eat)$/.test(e)) return; l.push(t); h[id] = l; if (this.E && this.L.phase === 'game') this.E.emote(id, e); else this.fx({ k: 'emote', p: id, e }); }
    char(c) { this.setChar(this.me, c); } name(n) { this.setName(this.me, n); } team(t) { this.setTeam(this.me, t); }
    pause(id, on) { if (typeof id === 'boolean') { on = id; id = this.me; } if (this.E) this.E.pause(on ? id : null); }
    // Back to the lobby with the same people.
    again() { if (this.E) this.E.stop(); this.E = null; this.S = null; U.store.del('save'); this.L.phase = 'lobby'; for (const p of this.L.players) { p.lost = p.online ? 0 : now(); } this.lobby(); }
    leave() { if (this.dead) return; this.dead = true; if (this.E) this.E.stop(); this.stopTick(); for (const c of this.all()) { c.send({ k: 'no', why: 'closed' }); } setTimeout(() => { if (this.net) this.net.stop(); }, 350); }
  }

  // ==== a guest =================================================================================
  class Guest {
    constructor(o) { this.host = false; this.code = o.code; this.on = o.on || {}; this.nick = cleanName(o.name); this.want = o.char; this.me = null; this.L = null; this.S = null; this.c = null; this.off = null; this.dead = false; this.lag = 0; this.stopTick = ticker(1000, () => this.beat()); }
    get solo() { return false; } get online() { return this.c && this.c.open ? 'up' : 'wait'; }
    // Resolves once we are in the room.
    connect(onStep) {
      if (this.joining) return this.joining; return this.joining = Net.join(this.code, onStep).then(c => {
        if (this.dead) { c.close(); return; } this.c = c; c.heard = now(); return new Promise((ok, no) => { const hi = { k: 'hello', v: VER, tok: ticket(), name: this.nick, char: this.want }; let n = 0; const t = setInterval(() => { if (++n < 5) c.send(hi); else { clearInterval(t); no(new Error('silent')); c.close(); } }, 3000); this.ok = () => { clearInterval(t); ok(this); }; this.no = w => { clearInterval(t); no(new Error(w)); }; c.onmsg = m => { if (this.c !== c) return; c.heard = now(); try { this.hear(m); } catch (e) { console.error(e); } }; c.onclose = () => { if (this.c === c) { this.c = null; this.no('lost'); this.lost(); } }; c.gap = () => c.send({ k: 'sync' }); c.send(Object.assign({ mem: Bank.memory(6000) }, hi)); });
      }).finally(() => { this.joining = null; });
    }
    hear(m) {
      switch (m && m.k) {
        case 'W': this.me = m.you; this.L = m.L; if (m.L.phase === 'lobby') this.S = null; this.fail = 0; if (this.ok) { this.ok(); this.ok = null; } if (this.on.lobby) this.on.lobby(this.L); this.status('up'); return;
        case 'L': this.L = m.L; if (m.L.phase === 'lobby') this.S = null; if (this.on.lobby) this.on.lobby(this.L); return;
        case 's': this.S = Object.assign({}, this.S, m.d); this.sync(this.S.now, !!this.S.paused); if (this.S.scene === undefined || !this.S.players || !this.S.board) { this.c.send({ k: 'sync' }); return; } if (this.on.state) this.on.state(this.S); this.check(); return;
        case 'f': if (this.on.fx) this.on.fx(m.d); return;
        case 'p': this.sync(m.d.n); if (this.on.prog) this.on.prog(m.d); return;
        case 'po': this.lag = now() - m.t; return;
        case 'no': this.end = m.why; if (this.no) this.no(m.why); if (this.on.over) this.on.over(m.why); this.leave(true); return;
      }
    }
    // Work out the host's clock from the quickest messages.
    sync(n, paused) { if (typeof n !== 'number') return; const d = now() - n; this.stopAt = paused ? n : null; if (this.off == null || d < this.off || d > this.off + 450) this.off = d; else this.off += (d - this.off) * .02; }
    clock() { return this.stopAt != null ? this.stopAt : this.off == null ? 0 : now() - this.off; }
    status(s) { if (this.on.status) this.on.status(s); }
    beat() {
      if (this.dead) return; const c = this.c, t = now(); if (c && c.open) { c.send({ k: 'pi', t }); if (t - c.heard > 5000) this.status('slow'); else this.status('up'); if (t - c.heard > 12000) c.close(); } this.check();
      const G = this.gap || 0; this.gap = t; if (G && t - G > 6000 && c) { c.heard = Math.max(c.heard, t - 8500); c.send({ k: 'sync' }); }   // the phone has been asleep: make sure we are still connected
    }
    lost() { if (this.dead || this.end || !this.L) return; this.status('lost'); const again = () => { if (this.dead || this.end) return; this.connect().catch(() => { this.fail = (this.fail || 0) + 1; if (this.dead || this.end) return; this.status(this.fail > 12 ? 'gone' : 'lost'); setTimeout(again, 1500); }); }; setTimeout(again, 400); }
    // Taps can get lost on bad wifi, so keep sending until the host has seen it.
    answer(s, a) { const o = { k: 'a', s, a }; if (this.c) this.c.send(o); if (!('v' in a)) this.pend = { o, at: now(), n: 0 }; else if (a.fin) [500, 1300].forEach(ms => setTimeout(() => { if (this.c && this.S && this.S.scene && this.S.scene.id === s) this.c.send(o); }, ms)); }
    check() { const p = this.pend, sc = this.S && this.S.scene; if (!p) return; if (!sc || sc.id !== p.o.s || (p.o.a.skip ? !sc.wait || (sc.ok && sc.ok[this.me]) : sc.got && sc.got[this.me]) || p.n > 8) { this.pend = null; return; } if (now() - p.at > 1100 && this.c) { p.at = now(); p.n++; this.c.send(p.o); } }
    say(o) { if (this.c) this.c.send(o); } emote(e) { this.say({ k: 'em', e }); } char(c) { this.want = c; this.say({ k: 'ch', c }); } name(n) { this.nick = cleanName(n); this.say({ k: 'nm', n }); } team(t) { this.say({ k: 'tm', t }); } pause(on) { this.say({ k: 'ps', on }); }
    leave(quiet) { if (this.dead) return; this.dead = true; this.stopTick(); const c = this.c; this.c = null; if (c) { if (!quiet) c.send({ k: 'bye' }); setTimeout(() => c.close(), 250); } }
  }
  return { Host, Guest, COL, TEAM, colorOf, cleanName, people, ticker, VER, DEF };
})();
