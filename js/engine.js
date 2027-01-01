/* The game itself. One device (the host) runs this; everybody else just sees its state and sends taps back.
   It runs on its own clock (tick), so it can be paused, tested at 1000x speed and resumed after a refresh. */
const Engine = (() => {
  const { clamp } = U, C = Rules.CARDS;

  /* emit(type, data): 's' = new state to show, 'f' = effects to play. */
  class Engine {
    constructor(o) {
      this.bank = o.bank; this.minis = o.minis; this.emit = o.emit || (() => {}); this.onSave = o.onSave || null;
      this.now = 0; this.timers = []; this.cur = null; this.dirty = false; this.dead = false; this.tid = 0; this.live = {}; this.lastGag = 0; this.sceneId = 0; this.miss = {}; this.reader = null;
      if (o.save) {
        const d = o.save; this.S = d.S; this.S.scene = null; this.S.paused = null; this.X = d.X; this.rng = U.rng(U.newSeed()); this.now = this.S.now || 0; this.resumed = true; this.sceneId = d.sid || 1000; this.lastGag = this.now;
      } else {
        this.rng = U.rng(o.seed || U.newSeed());
        const r = this.rng, st = o.settings, special = r.pick(Object.keys(Rules.SPECIALS)), n = o.size || Rules.boardSize(o.players.length, st.length), th = o.theme || { zones: ['meadow', 'beach', 'candy', 'volcano', 'ice'], sky: 'day' };
        this.S = {
          v: 0, now: 0, code: o.code || '', phase: 'playing', settings: st, special, round: 1, ti: 0, turn: null, traps: [], scene: null, paused: null, teams: st.mode === 'teams',
          board: { n, seed: r.int(1, 1e9), zones: th.zones, sky: th.sky, types: makeBoard(n, r, special) },
          players: o.players.map((p, i) => ({ id: p.id, name: p.name, char: p.char, team: st.mode === 'teams' ? p.team : i, bot: !!p.bot, skill: p.skill || 50, online: p.online !== false, pos: 0, cards: [], fx: {}, done: 0, last: 0, st: { right: 0, asked: 0, ms: 0, minis: 0, back: 0, cards: 0, loo: 0, hits: 0, farts: 0, gag: 0, duels: 0 } })),
          order: r.shuffle(o.players.map(p => p.id))
        };
        this.X = { games: [], topics: [], ev: 0, gags: 0 };
        for (const p of this.S.players) for (let i = 0; i < (special === 'bogof' ? 2 : 1); i++) this.giveCard(p);
        this.headStart();
      }
    }
    // Lopsided teams: the lonely side gets a small head start or the crowd does, whichever makes it a fair fight.
    headStart() {
      const S = this.S; if (!S.teams) return; const by = {}; for (const p of S.players) (by[p.team] = by[p.team] || []).push(p);
      const sizes = Object.values(by).map(a => a.length), min = Math.min(...sizes); for (const t in by) { const extra = by[t].length - min; if (extra > 0) by[t].forEach(p => { p.pos = Math.round(S.board.n * Engine.HANDICAP * extra); }); }
    }

    // ---- clock -------------------------------------------------------
    tick(dt) {
      if (this.dead || this.S.paused) return; const end = this.now + dt;
      for (;;) { let b = null; for (const t of this.timers) if (t.at <= end && (!b || t.at < b.at || (t.at === b.at && t.id < b.id))) b = t; if (!b) break; this.timers.splice(this.timers.indexOf(b), 1); this.now = Math.max(this.now, b.at); b.fn(); if (this.dead) return; if (this.stepping) { break; } }
      if (!this.stepping) this.now = end; if (this.dirty) this.flush();
    }
    nextAt() { let m = Infinity; for (const t of this.timers) if (t.at < m) m = t.at; return m; }
    after(ms, fn) { const t = { at: this.now + ms, fn, id: ++this.tid }; this.timers.push(t); return t; }
    drop(t) { const i = this.timers.indexOf(t); if (i >= 0) this.timers.splice(i, 1); }
    sleep(ms) { return new Promise(r => this.after(ms, r)); }
    // ---- time to read --------------------------------------------------
    get awake() { return this.S.players.filter(p => !p.bot && p.online); }       // the real people in front of a screen
    get alone() { return this.awake.length < 2; }                                 // one person and some computers: nobody else is kept waiting
    get pace() { return Rules.PACE[this.S.settings.pace] || Rules.PACE.tap; }
    away(p) { return (this.miss[p.id] || 0) > 1; }                                // let two things in a row go by: probably on the loo
    pass(ms) { return this.sleep(ms * this.pace.pass); }                          // a short message that goes away by itself
    /* A screen with something to read. It stays until every real person has tapped "Next", however long that takes.
       With friends, once somebody has tapped the others get half a minute, so one person who wandered off cannot hold up the party.
       letters = roughly how much there is to read, for when the game is set to move on by itself.
       o.knows = people who do not need to read it (they have just chosen it), o.into = where to keep the ticks. */
    read(letters, o = {}) {
      const sc = this.S.scene, t0 = this.now, ok = o.into || {}; let first = null, due = null;
      for (const id of o.knows || []) if (!this.auto(this.P(id))) ok[id] = 1;
      if (o.knows && this.awake.length && this.awake.every(p => ok[p.id])) return this.pass(2100);   // nobody else to read it: a quick look will do
      sc.wait = 1; sc.ok = ok; this.push();
      return new Promise(res => {
        const R = this.reader = { sc, look: () => {
          if (this.reader !== R) return;
          const all = this.awake, left = all.filter(p => !ok[p.id]), t = this.now - t0, auto = this.pace.read, ms = Rules.reading(letters) * (auto || 1);
          if (first === null && left.length < all.length) first = t;   // somebody is here
          let end = null;                                                // when to carry on regardless. Nobody has tapped yet? Then we just wait.
          if (auto || !all.length) end = ms; else if (first !== null) end = left.every(p => this.away(p)) ? Math.max(ms, first) : first + Rules.PATIENCE;
          if ((left.length || !all.length) && (end === null || t < end - 1)) { this.drop(due); due = end === null ? null : this.after(end - t, R.look); return; }
          if (!auto) for (const p of left) this.missed(p);
          this.drop(due); this.reader = null; sc.wait = 0; this.push(); res();
        } };
        R.look();
      });
    }
    missed(p) { this.miss[p.id] = (this.miss[p.id] || 0) + 1; }
    // Somebody tapped "Next" (or "Ready", or "Show the answer" while computers are thinking).
    tap(pid, sid) {
      const R = this.reader, c = this.cur; if (this.S.paused) return; this.miss[pid] = 0;
      if (R && R.sc.id === sid) { if (!R.sc.ok[pid]) { R.sc.ok[pid] = 1; this.push(); R.look(); } } else if (c && c.sc.id === sid && this.alone) this.hurry(c, 0);
    }
    // Only computers left to answer, or people who have wandered off? Then there is no point in making everybody wait for them.
    hurry(c, ms) {
      const left = () => c.who.filter(id => !(id in c.ans)), idle = () => left().every(id => this.auto(this.P(id)) || this.away(this.P(id))); if (!idle()) return;
      for (const id of left()) if (this.auto(this.P(id)) && !this.hang(id, c.sc)) this.after(1 + ms * this.rng.range(.3, 1), () => { if (this.cur === c && !(id in c.ans)) this.answer(id, c.sc.id, c.brain(this.P(id))); });
      if (left().some(id => !this.auto(this.P(id)))) this.after(5000, () => { if (this.cur === c && idle()) c.finish(); });
    }
    setPace(o) { Object.assign(this.S.settings, o); this.push(); if (this.reader) this.reader.look(); if (this.S.paused) this.flush(); }
    push() { this.dirty = true; }
    flush() { this.dirty = false; this.S.v++; this.S.now = Math.round(this.now); this.emit('s', this.S); }
    fx(k, d) { if (this.dirty) this.flush(); this.emit('f', Object.assign({ k }, d)); }
    scene(s) { s.id = ++this.sceneId; s.t0 = Math.round(this.now); this.S.scene = s; this.push(); return s; }
    stop() { this.dead = true; this.timers = []; }

    // ---- people --------------------------------------------------------
    P(id) { return this.S.players.find(p => p.id === id); }
    get playing() { return this.S.players.filter(p => !p.done); }
    get crew() { return this.S.players.map(p => p.id); }   // everyone joins in with quizzes and games, even those already home
    foes(p) { return this.S.players.filter(q => q.team !== p.team && !q.done); }
    mates(p) { return this.S.players.filter(q => q.team === p.team && q !== p); }
    ahead() { return this.playing.slice().sort((a, b) => b.pos - a.pos); }
    auto(p) { return p.bot || !p.online; }
    setOnline(id, on) { const p = this.P(id); if (!p || p.online === on) return; p.online = on; this.push(); if (!on) this.nudge(p); if (this.dirty && this.S.paused) this.flush(); }
    // Someone vanished while we were waiting for them: play for them.
    nudge(p) { const c = this.cur; if (c && c.who.includes(p.id) && !(p.id in c.ans)) this.after(this.hang(p.id, c.sc) || 2500, () => { if (this.cur === c && !(p.id in c.ans) && this.auto(p)) this.answer(p.id, c.sc.id, c.brain(p)); }); if (this.miniCur && this.miniCur.who.includes(p.id) && !this.miniCur.bots[p.id]) this.miniBot(p, .45); if (this.reader) this.reader.look(); }
    // But whoever is standing in front of 2018 Anna gets a while to come back. A phone that drops out for a moment would be a silly way to lose.
    hang(id, sc) { return sc.mode === 'boss' && sc.p === id && !this.P(id).bot ? 20000 : 0; }
    pause(by) { if (this.dead || this.S.phase !== 'playing') return; this.S.paused = by || null; this.flush(); }
    replace(id, d) { const p = this.P(id); if (!p) return; Object.assign(p, d); this.miss[id] = 0; this.push(); if (this.reader) this.reader.look(); if (this.S.paused) this.flush(); }

    // ---- asking for input ------------------------------------------------
    /* ask([ids], scene, {ms, dur, clock, brain(p), check(p, a)}): waits for everyone or the clock. Returns {id: answer}.
       ms = the most it can take, dur = the last part of that, when the clock on the screen actually moves.
       clock = the clock is part of the fun (a question). Any other choice has no clock at all when nobody else is waiting. */
    ask(who, scene, o) {
      const real = who.map(id => this.P(id)).filter(p => !this.auto(p)), free = !o.clock && this.alone, ms = real.length && real.every(p => this.away(p)) ? Math.min(o.ms, 12000) : o.ms;
      const sc = this.scene(Object.assign(scene, { who, got: {}, end: free ? 0 : Math.round(this.now + ms), dur: Math.min(o.dur || ms, ms) }));
      return new Promise(res => {
        const c = this.cur = { sc, who, ans: {}, t0: this.now, brain: o.brain, check: o.check || (() => true), at: {} };
        c.finish = () => { if (this.cur !== c) return; this.cur = null; this.drop(c.timer); res(c); };
        c.timer = free ? null : this.after(ms + 350, () => { for (const p of real) if (!(p.id in c.ans)) this.missed(p); c.finish(); });
        for (const id of who) { const p = this.P(id); if (this.auto(p)) this.after(this.hang(id, sc) || (o.think ? o.think(p) : this.think(p)), () => { if (this.cur === c && !(id in c.ans) && this.auto(p)) this.answer(id, sc.id, o.brain(p)); }); }
        if (!who.length) this.after(1, c.finish);
      });
    }
    think(p) { return this.rng.range(1500, 2500) + (100 - p.skill) * 6; }
    // A tap arriving from a player.
    answer(pid, sid, a) {
      const c = this.cur, p = this.P(pid); if (!p || this.dead) return false;
      if (a && (a.skip || a.ready)) { this.tap(pid, sid); return true; }
      if (this.miniCur && this.miniCur.sc.id === sid) return this.miniMsg(p, a);
      if (!c || c.sc.id !== sid || !c.who.includes(pid) || pid in c.ans) return false;
      try { if (!c.check(p, a)) return false; } catch (e) { return false; }
      c.ans[pid] = a; c.at[pid] = this.now - c.t0; c.sc.got[pid] = 1; this.push(); this.miss[pid] = 0;
      if (c.who.every(id => id in c.ans)) { this.drop(c.timer); this.after(c.sc.k === 'quiz' || c.sc.k === 'guess' ? 450 : 30, c.finish); } else if (!this.auto(p)) this.hurry(c, 1300);
      return true;
    }
    emote(pid, e) { const p = this.P(pid); if (!p) return; if (e === 'fart') p.st.farts++; this.fx('emote', { p: pid, e }); }

    // ---- running the game ---------------------------------------------------
    async run() {
      const S = this.S; if (!this.resumed) await this.intro(); else { this.scene({ k: 'msg', big: 'Where were we?', text: 'The game carries on from the last turn.' }); await this.read(55); }
      while (S.phase === 'playing') {
        for (; S.ti < S.order.length; S.ti++) { const p = this.P(S.order[S.ti]); this.save(); await this.turn(p); if (p.fx.goo) p.fx.goo--; if (S.phase !== 'playing') break; await this.gag(); }
        if (S.phase !== 'playing') break;
        await this.roundEnd(); if (S.phase !== 'playing') break;
        S.ti = 0; S.round++;
      }
    }
    save() { if (this.onSave) this.onSave(JSON.stringify({ S: Object.assign({}, this.S, { scene: null, now: Math.round(this.now) }), X: this.X, sid: this.sceneId + 50 })); }
    // How to win, what the spaces do, what you are holding, today's special, and who goes first.
    async intro() { const S = this.S, from = Math.round(this.now), n = [150, 300, 210, 30 + Rules.SPECIALS[S.special].text.length, 20 + S.players.length * 12]; for (let pg = 0; pg < n.length; pg++) { this.scene({ k: 'intro', pg, from }); await this.read(n[pg]); } }
    /* The running jokes. Everybody shouting I HATE SHANE is the first one and the most common one. The rest are about somebody who is playing: the name and YOU'RE SO FAT,
       a sign, a very sad film, or a tiny HOINOI. The same one never comes twice running (unless it is the shouting), and everybody gets their turn at being so fat. */
    async gag(force) {
      const S = this.S, X = this.X, R = this.rng, gap = this.now - this.lastGag; if (!force && (gap < 38000 || !R.chance(gap > 110000 ? 1 : X.gags ? .55 : .75))) return;
      const W = { shout: .36, chant: .22, stare: .17, sign: .13, face: .16 }, kind = typeof force === 'string' ? force : !X.gags ? 'shout' : X.gags === 1 ? 'chant' : U.weighted(Object.keys(W), k => k === X.gag ? (k === 'shout' ? .12 : 0) : W[k], R); this.lastGag = this.now; X.gags++; X.gag = kind;
      const one = (n, bot) => { n = X[n] = X[n] || {}; const p = U.weighted(S.players, q => (q.bot ? bot : 1.5) * (q.id === X.butt && S.players.length > 1 ? .12 : 1) / Math.pow(1 + (n[q.id] || 0), 2.4), R); n[p.id] = (n[p.id] || 0) + 1; return p; };
      if (kind === 'shout') { const sh = S.players.find(p => /^\s*shane\b/i.test(p.name)), who = sh ? sh.id : X.gags === 1 || R.chance(.6) ? R.pick(S.players).id : null; this.scene({ k: 'gag', kind, sh: sh ? 1 : 0, who }); return this.sleep(sh ? 6550 : who ? 6150 : 4700); }
      if (kind === 'face') { this.scene({ k: 'gag', kind, p: one('faces', .7).id }); return this.sleep(5200); }
      const p = one('fat', .75), sc = { k: 'gag', p: p.id }; X.butt = p.id; p.st.gag++; if (kind === 'chant') { this.scene(Object.assign(sc, { kind })); return this.sleep(6750); }
      // Mostly just "is so fat". Otherwise one we have not had yet.
      const n = typeof Lines === 'undefined' ? 40 : Lines.gag.length; X.lines = X.lines && X.lines.length < n - 1 ? X.lines : []; let line = 0; X.said = (X.said || 0) + 1; if (X.said > 1 && !R.chance(.4)) { do line = R.int(1, n - 1); while (X.lines.includes(line)); X.lines.push(line); }
      if (kind === 'stare') { this.scene(Object.assign(sc, { kind, line })); return this.sleep(5100); }
      this.scene(Object.assign(sc, { line, look: R.pick([-1, 1]) })); await this.sleep(6500);
    }

    // ---- moving about ----------------------------------------------------------
    /* Move several people at once: list of [player, spaces, how]. Traps, slips and the finish line are dealt with after. */
    async move(list, o = {}) {
      const S = this.S, N = S.board.n, slips = [], home = [], sum = new Map(), go = [];
      for (let [p, n, how = n < 0 ? 'slip' : 'walk'] of list) { if (!p || !n) continue; if (p.done) { p = this.mates(p).filter(q => !q.done).sort((a, b) => a.pos - b.pos)[0]; if (!p) continue; } const e = sum.get(p); if (e) e[0] += n; else sum.set(p, [n, how]); }   // spaces won by someone already home go to a team-mate
      for (const [p, [n0, how]] of sum) {
        if (!n0) continue; const from = p.pos; let to = clamp(from + n0, 0, N);
        if (to > from) { const t = S.traps.filter(q => q.at > from && q.at <= to && this.P(q.by).team !== p.team).sort((a, b) => a.at - b.at)[0]; if (t && how !== 'fly') { to = t.at; S.traps.splice(S.traps.indexOf(t), 1); slips.push([p, t]); } }
        if (to === from) continue; if (to < from) p.st.back += from - to;
        go.push({ p, from, to, how, ms: Rules.travel(how, Engine.moveOf(p.char), Math.abs(to - from)) }); if (to >= N) home.push([p, from + n0]);
      }
      this.seatings(go); for (const m of go) { this.fx('move', { p: m.p.id, from: m.from, to: m.to, how: m.how, on: m.on }); m.p.pos = m.to; }
      if (go.length) { this.push(); await this.sleep(Math.max(...go.map(m => m.ms)) + 300); }
      for (const [p, t] of slips) { this.fx('trap', { p: p.id, at: t.at, by: t.by }); await this.pass(2600); if (await this.hit(p, this.P(t.by))) await this.move([[p, -3, 'slip']]); }
      home.sort((a, b) => b[1] - a[1]); for (const [p] of home) { if (S.phase !== 'playing') return; if (!p.done && p.pos >= N) await (S.beat && S.beat[p.team] ? this.home(p) : this.boss(p)); }
    }
    // Who lands on top of whom: whoever gets to a space first is about to be sat on by the next one (once each, or we would be here all day).
    seatings(go) {
      const N = this.S.board.n, sat = new Set(); for (const m of go.slice().sort((a, b) => a.ms - b.ms)) {
        if (m.to <= 0 || m.to >= N) continue; const was = this.S.players.find(q => !q.done && q.pos === m.to && !go.some(x => x.p === q)), came = go.find(x => x !== m && x.to === m.to && !x.on && x.ms <= m.ms - 240), q = was || (came && came.p); if (!q || sat.has(q.id) || sat.has(m.p.id)) continue; m.on = q.id; sat.add(q.id); m.ms += Rules.SIT;
      }
    }
    // Something nasty is about to happen to p. A Blubber Shield soaks it up.
    async hit(p, by) { if (by && by !== p) by.st.hits++; const i = p.cards.indexOf('shield'); if (i < 0) return true; p.cards.splice(i, 1); this.push(); this.fx('shield', { p: p.id }); await this.pass(3000); return false; }
    giveCard(p) {
      const last = this.S.players.length > 1 && this.ahead().slice(-1)[0] === p, first = this.ahead()[0] === p;
      const c = U.weighted(Object.keys(C), k => C[k].w * (p.cards.includes(k) ? .25 : 1) * (last && ['lasso', 'rocket', 'swap', 'double', 'menu'].includes(k) ? 2 : 1) * (first && ['lasso', 'swap'].includes(k) ? .15 : 1), this.rng); p.cards.push(c); return c;
    }
    async draw(p, n = 1, why = '') {
      for (let i = 0; i < n; i++) {
        if (p.cards.length >= Rules.HAND) { this.scene({ k: 'gotcard', p: p.id, c: null, full: 1, why }); await this.read(80); await this.move([[p, 1]]); return; }
        const c = this.giveCard(p); this.scene({ k: 'gotcard', p: p.id, c, why }); await this.read(C[c].text.length + 45);
      }
    }

    // ---- a turn --------------------------------------------------------------------
    can(p, c) {
      const S = this.S, foes = this.foes(p);
      switch (c) {
        case 'shield': return false;
        case 'ketchup': case 'curry': case 'fight': return foes.length > 0;
        case 'steal': return foes.some(q => q.cards.length);
        case 'swap': return foes.some(q => q.pos !== p.pos && Math.abs(q.pos - p.pos) <= 10 && q.pos < S.board.n);
        case 'fart': return foes.some(q => Math.abs(q.pos - p.pos) <= 5 && q.pos > 0);
        case 'lasso': return this.playing.some(q => q !== p && q.pos > p.pos);
        case 'skin': return p.pos > 0 && !S.traps.some(t => t.at === p.pos);
        default: return true;
      }
    }
    targets(p, c) { return this.foes(p).filter(q => c === 'steal' ? q.cards.length : c === 'swap' ? q.pos !== p.pos && Math.abs(q.pos - p.pos) <= 10 : true); }
    async turn(me) {
      const S = this.S; let p = me;
      if (p.done) { const m = this.mates(p).filter(q => !q.done).sort((a, b) => a.pos - b.pos)[0]; if (!m) return; p = m; }   // home already: roll for a team-mate
      S.turn = me.id; const T = this.T = { me, p, dice: 1, plus: 0, mult: 1, exact: 0 }; let played = false;
      for (;;) {
        const use = played ? [] : me.cards.filter(c => this.can(p, c)), faces = this.S.players.length && Engine.diceOf(me.char);
        const c = await this.ask([me.id], { k: 'turn', p: me.id, m: p.id, use, played, loo: !!p.fx.loo, own: faces, twice: T.dice > 1, plus: T.plus, x2: T.mult > 1, exact: T.exact }, {
          ms: 60000, dur: 30000, brain: q => this.botTurn(q, p, use), think: q => (use.length ? 2000 : 1600) + this.rng.range(0, 700) + (100 - q.skill) * 3, check: (q, a) => (a.roll === 'n' || a.roll === 'own') || (use.includes(a.card))
        });
        const a = c.ans[me.id] || { roll: 'n' };
        if (a.card) { played = true; me.cards.splice(me.cards.indexOf(a.card), 1); me.st.cards++; this.push(); await this.play(me, p, a.card, T); if (S.phase !== 'playing' || p.done) return; if (T.skipRoll) return; continue; }
        await this.roll(me, p, a.roll, T); return;
      }
    }
    async roll(me, p, kind, T) {
      const S = this.S, r = this.rng, loo = p.fx.loo && !T.exact; const faces = T.exact ? null : loo ? Rules.LOO : kind === 'own' ? Engine.diceOf(me.char) : Rules.NORMAL;
      const res = T.exact ? [T.exact] : Array.from({ length: T.dice }, () => r.pick(faces)); let total = (res.reduce((a, b) => a + b, 0) + T.plus) * T.mult; if (p.fx.loo) p.fx.loo = 0; p.last = Math.max(1, total);
      this.scene({ k: 'roll', p: me.id, m: p.id, kind: T.exact ? 'pick' : loo ? 'loo' : kind, faces, res, plus: T.plus, mult: T.mult, total }); await this.sleep(3000 + (res.length > 1 ? 350 : 0) + (T.plus || T.mult > 1 || res.length > 1 ? 1000 : 0));
      if (!total) { this.fx('say', { p: p.id, t: r.pick(['Zero?! I blame the gravy.', "I'm too full to move.", 'Nought. Nil. Nowt.']) }); await this.pass(3200); return this.land(p); }
      this.scene({ k: 'walk', p: p.id, n: total }); await this.move([[p, total]]); if (S.phase !== 'playing' || p.done) return;
      if (p.pos < S.board.n) await this.land(p);
    }

    // ---- power cards ------------------------------------------------------------------
    async aim(me, p, c) {
      const t = this.targets(p, c); if (t.length === 1) return t[0];
      const r = await this.ask([me.id], { k: 'aim', p: me.id, c, opts: t.map(q => q.id) }, { ms: 40000, dur: 20000, brain: () => ({ to: this.botAim(p, c, t).id }), check: (q, a) => t.some(x => x.id === a.to) });
      return this.P((r.ans[me.id] || { to: this.botAim(p, c, t).id }).to);
    }
    async play(me, p, c, T) {
      const S = this.S, show = async (to, extra) => { this.scene(Object.assign({ k: 'played', p: me.id, c, to: to ? to.id : null }, extra)); await this.read(C[c].text.length + 45, { knows: [me.id] }); };
      if (c === 'pick') {
        const best = this.bestRoll(p), r = await this.ask([me.id], { k: 'num', p: me.id, m: p.id }, { ms: 40000, dur: 20000, brain: () => ({ n: best }), check: (q, a) => a.n >= 1 && a.n <= 6 && a.n === Math.floor(a.n) }); T.exact = (r.ans[me.id] || { n: best }).n; return;
      }
      if (c === 'double') { T.dice = 2; return show(); }
      if (c === 'kebab') { T.plus += 3; return show(); }
      if (c === 'half') { me.fx.half = 3; this.push(); return show(); }
      if (c === 'free') { await show(); return this.draw(me, 2); }
      if (c === 'skin') { S.traps.push({ at: p.pos, by: me.id }); await show(); this.push(); return; }
      if (c === 'rocket') { await show(); p.fx.loo = 1; await this.move([[p, 6, 'fly']]); return; }
      if (c === 'lasso') { const q = this.playing.filter(x => x !== p && x.pos > p.pos).sort((a, b) => a.pos - b.pos)[0]; await show(q); return this.move([[p, Math.min(8, q.pos - p.pos), 'lasso']]); }
      if (c === 'fart') { await show(); this.fx('blast', { p: p.id }); await this.sleep(700); const l = []; for (const q of this.foes(p)) if (Math.abs(q.pos - p.pos) <= 5 && q.pos > 0 && await this.hit(q, me)) l.push([q, -3, 'fly']); return this.move(l); }
      if (c === 'menu') { await show(); const t = await this.topics(me, { why: 'menu', all: 1 }); return this.feast(me, t, { x2: me.id }); }
      const q = await this.aim(me, p, c); if (!q) return; await show(q);
      if (c === 'fight') return this.duel(me, p, q, T);
      if (!(await this.hit(q, me))) return;
      if (c === 'ketchup') return this.move([[q, -2, 'slip']]);
      if (c === 'curry') { q.fx.loo = 1; q.st.loo++; this.push(); this.fx('loo', { p: q.id }); return this.pass(3000); }
      if (c === 'steal') { const i = this.rng.int(0, q.cards.length - 1), got = q.cards.splice(i, 1)[0]; if (got) me.cards.push(got); this.push(); this.scene({ k: 'gotcard', p: me.id, c: got, from: q.id }); return got ? this.read(C[got].text.length + 45) : null; }
      if (c === 'swap') { const a = p.pos, b = q.pos; const go = [{ p, to: b, ms: 0 }, { p: q, to: a, ms: 0 }]; this.seatings(go); this.fx('swap', { a: p.id, b: q.id, pa: b, pb: a, oa: go[0].on, ob: go[1].on }); p.pos = b; q.pos = a; if (a < b) q.st.back += b - a; this.push(); return this.sleep(Rules.travel('swap') + Math.max(go[0].ms, go[1].ms)); }
    }

    // ---- landing on a space -----------------------------------------------------------------
    async land(p) {
      const S = this.S, ty = S.board.types[p.pos], sp = S.special; if (ty === 'start' || ty === 'finish') return;
      if (ty === 'card') return this.draw(p, 1, Rules.SPACES.card.name);   // the card says it all
      this.scene({ k: 'land', p: p.id, type: ty }); if (ty === 'loo') { p.fx.loo = 1; p.st.loo++; this.fx('loo', { p: p.id, quiet: 1 }); }
      await this.read(25 + Rules.told(Rules.tell(ty, { n: S.players.length, special: sp, teams: S.teams })));
      switch (ty) {
        case 'boost': this.fx('blast', { p: p.id, self: 1 }); return this.move([[p, sp === 'windy' ? 5 : 3, 'fly']]);
        case 'slip': return this.move([[p, sp === 'greasy' ? -3 : -2, 'slip']]);
        case 'quiz': return this.bite(p);
        case 'feast': { const t = await this.topics(p, { why: 'feast' }); return this.feast(p, t); }
        case 'duel': return this.fight(p);
        case 'mini': return this.mini(S.players, { by: p.id });
        case 'risk': return this.risk(p);
        case 'wheel': return this.wheel(p);
      }
    }

    // ---- questions --------------------------------------------------------------------------------
    level(k) { const d = this.S.settings.diff, r = this.rng, a = d === 'easy' ? [1, 1, 2] : d === 'hard' ? [2, 3, 3] : [1, 2, 3]; return k == null ? r.pick(d === 'mixed' ? [1, 1, 2, 2, 2, 3] : a) : a[clamp(k, 0, 2)]; }
    draw1(o) { const q = this.bank.draw(Object.assign({ topics: this.S.settings.topics, r: this.rng }, o)); return q; }
    // Ask one question. Returns {id: {ok, ms, pick}}.
    async quiz(q, who, o) {
      const T = this.timing(q.t.length + q.o.join('').length + (q.pic ? 15 : 0), Rules.THINK), cut = {}, crowd = who.every(id => this.auto(this.P(id))) && this.awake.length;   // real people looking on get time to read it too
      const ate = o.eat && q.o.length === 4 ? this.rng.shuffle([0, 1, 2, 3].filter(i => i !== q.c)).slice(0, o.eat) : null;
      for (const id of who) { const p = this.P(id); if (ate) cut[id] = ate.slice(); else if (p.fx.half > 0 && q.o.length === 4) { p.fx.half--; cut[id] = this.rng.shuffle([0, 1, 2, 3].filter(i => i !== q.c)).slice(0, 2); } }
      const c = await this.ask(who, Object.assign({ k: 'quiz', q: { id: q.id, t: q.t, o: q.o, topic: q.topic, sub: q.sub, d: q.d, pic: q.pic || null, big: q.big || 0, by: q.by || null }, cut, rev: null, calm: T.calm }, o), Object.assign({ check: (p, a) => a.i >= 0 && a.i < q.o.length, brain: p => this.botQuiz(p, q, cut[p.id]), think: p => Math.max(this.botTime(p, q), crowd ? T.look * this.rng.range(.85, 1.15) : 0) }, T));
      const out = {}, rev = { a: q.c, pick: {}, ms: {} }; let first = null;
      for (const id of who) { const a = c.ans[id], ok = !!a && a.i === q.c, p = this.P(id); out[id] = { ok, ms: c.at[id] || T.ms }; rev.pick[id] = a ? a.i : -1; rev.ms[id] = Math.round(c.at[id] || 0); p.st.asked++; if (ok) { p.st.right++; p.st.ms += c.at[id]; if (!first || c.at[id] < c.at[first]) first = id; } }
      rev.first = first; c.sc.rev = rev; if (q.info) rev.info = q.info; this.push(); return out;
    }
    // How long people get: a while to read it with the clock standing still, then time to think. With no clock, two minutes is plenty when others are waiting.
    timing(len, think) { const t = this.S.settings.timer, k = t === 'slow' ? Rules.SLOW : 1, look = Rules.reading(len); return t === 'off' ? { ms: 120000, dur: 20000, calm: 1, look } : { ms: Math.round((look + think) * k), dur: Math.round(think * k), calm: 0, clock: 1, look }; }
    async bite(p) {
      const S = this.S, who = this.crew, q = this.draw1({ d: this.level() }), x = S.special === 'brain' ? 1 : 0, r = await this.quiz(q, who, { mode: 'bite', p: p.id }), pts = {};
      for (const id of who) if (r[id].ok) pts[id] = (id === p.id ? 2 : 1) + x;
      S.scene.pts = pts; await this.read(this.said(q)); return this.move(Object.keys(pts).map(id => [this.P(id), pts[id]]));
    }
    async topics(p, o = {}) {
      const all = this.bank.topics(this.S.settings.topics); let opts;
      if (o.all) opts = all.map(t => ({ t: t.id, subs: (t.subs || []).map(s => s.id) }));
      else {
        const fresh = all.filter(t => !this.X.topics.includes(t.id)), pool = this.rng.shuffle(fresh.length >= 4 ? fresh : all).slice(0, 4); this.X.topics = this.X.topics.concat(pool.map(t => t.id)).slice(-Math.max(0, Math.min(8, all.length - 5)));
        opts = pool.map((t, i) => (i === 3 && t.subs && t.subs.length > 1) ? { t: t.id, s: this.rng.pick(t.subs).id } : { t: t.id });
      }
      const rnd = () => { const x = this.rng.pick(opts); if (!o.all) return x; const t = all.find(q => q.id === x.t); return { t: x.t, s: t.subs && t.subs.length ? this.rng.pick(t.subs).id : undefined }; };
      const c = await this.ask([p.id], Object.assign({ k: 'topics', p: p.id, opts }, o), { ms: o.all ? 75000 : 45000, dur: o.all ? 40000 : 25000, think: () => this.rng.range(2600, 3700), brain: rnd, check: (q, a) => o.all ? all.some(t => t.id === a.t && (!a.s || (t.subs || []).some(s => s.id === a.s))) : opts.some(x => x.t === a.t && (x.s || null) === (a.s || null)) });
      const t = c.ans[p.id] || rnd(); if (o.why !== 'duel') { this.scene({ k: 'topic', p: p.id, t: t.t, s: t.s || null, why: o.why }); await this.read(85); } return t;
    }
    said(q) { return 45 + q.o[q.c].length + (q.info ? q.info.length : 0); }   // how much there is to read once the answer is out
    // Three questions for everyone.
    async feast(p, t, o = {}) {
      const S = this.S, who = this.crew, tally = Object.fromEntries(who.map(id => [id, 0]));
      for (let i = 0; i < 3; i++) { const q = this.draw1({ t: t.t, s: t.s, d: this.level(i) }), r = await this.quiz(q, who, { mode: 'feast', p: p.id, n: i + 1, of: 3, tally: Object.assign({}, tally), t: t.t, s: t.s || null }); for (const id of who) if (r[id].ok) tally[id]++; S.scene.tally = Object.assign({}, tally); await this.read(this.said(q)); }
      const pts = {}; for (const id of who) { pts[id] = tally[id] * (o.x2 === id ? 2 : 1); }
      this.scene({ k: 'result', why: 'feast', p: p.id, tally, of: 3, pts, x2: o.x2 || null }); await this.read(20 + who.length * 14); return this.move(who.map(id => [this.P(id), pts[id]]));
    }
    async fight(p) { const t = this.foes(p); if (!t.length) return this.bite(p); const c = t.length === 1 ? t[0] : this.P(((await this.ask([p.id], { k: 'aim', p: p.id, c: 'duel', opts: t.map(q => q.id) }, { ms: 40000, dur: 20000, brain: () => ({ to: this.botAim(p, 'duel', t).id }), check: (q, a) => t.some(x => x.id === a.to) })).ans[p.id] || { to: this.rng.pick(t).id }).to); return this.duel(p, p, c, null); }
    /* A duel. T is set when it came from the Food Fight card (all right = this roll doubled). */
    async duel(me, p, foe, T) {
      const S = this.S, t = await this.topics(me, { why: 'duel', foe: foe.id }), two = [me.id, foe.id], crowd = this.crew.filter(id => !two.includes(id)), score = { [me.id]: 0, [foe.id]: 0 }; let bets = {};
      const coin = () => ({ on: this.rng.chance(.5) ? me.id : foe.id }), folk = crowd.some(id => !this.auto(this.P(id)));   // computers place their bets on the quiet
      if (folk) { const c = await this.ask(crowd, { k: 'bet', a: me.id, b: foe.id, t: t.t, s: t.s || null }, { ms: 30000, dur: 15000, brain: coin, check: (q, a) => two.includes(a.on) }); bets = c.ans; } else for (const id of crowd) bets[id] = coin();
      this.scene({ k: 'versus', a: me.id, b: foe.id, t: t.t, s: t.s || null }); await this.read(90, { knows: folk ? crowd : [] });
      for (let i = 0; i < 3; i++) { const q = this.draw1({ t: t.t, s: t.s, d: this.level(i) }), r = await this.quiz(q, two, { mode: 'duel', a: me.id, b: foe.id, n: i + 1, of: 3, tally: Object.assign({}, score), t: t.t, s: t.s || null }); for (const id of two) if (r[id].ok) score[id]++; S.scene.tally = Object.assign({}, score); await this.read(this.said(q)); }
      const a = score[me.id], b = score[foe.id], pts = {}, win = a > b ? me : b > a ? foe : null; if (win) win.st.duels++; let dbl = 0;
      if (T) { if (a === 3) T.mult = 2, dbl = 1; if (win === foe) pts[foe.id] = 2; else if (!dbl && win === me) pts[p.id] = 1; }
      else if (a === 3) { dbl = 1; pts[p.id] = Math.min(10, Math.max(3, p.last * 2)); if (b < 3) pts[foe.id] = -2; }
      else if (win) { pts[win === me ? p.id : foe.id] = 3; pts[win === me ? foe.id : p.id] = -2; } else { pts[p.id] = 1; pts[foe.id] = 1; }
      for (const id of crowd) if (win && bets[id] && bets[id].on === win.id) pts[id] = (pts[id] || 0) + 1;
      this.scene({ k: 'result', why: 'duel', a: me.id, b: foe.id, tally: score, of: 3, pts, win: win ? win.id : null, dbl, card: !!T, bets: Object.fromEntries(Object.entries(bets).map(([k, v]) => [k, v.on])) }); await this.read(50 + crowd.length * 20);
      const l = []; for (const id in pts) { const q = this.P(id); if (pts[id] < 0 && !(await this.hit(q, null))) continue; l.push([q, pts[id]]); } return this.move(l);
    }
    async risk(p) {
      const c = await this.ask([p.id], { k: 'risk', p: p.id }, { ms: 40000, dur: 20000, brain: q => ({ d: q.skill > 75 ? 3 : q.skill > 40 ? this.rng.pick([2, 2, 3]) : this.rng.pick([1, 2]) }), check: (q, a) => [1, 2, 3].includes(a.d) }), d = (c.ans[p.id] || { d: 1 }).d, win = [0, 1, 3, 5][d], lose = [0, -1, -2, -3][d];
      const q = this.draw1({ d, exact: 1 }), r = await this.quiz(q, [p.id], { mode: 'risk', p: p.id, win, lose }), n = r[p.id].ok ? win : lose; this.S.scene.pts = { [p.id]: n }; await this.read(this.said(q)); return this.move([[p, n]]);
    }
    async guess() {
      const q = this.bank.guess(this.rng), who = this.crew, S = this.S; if (!q) return this.mini(S.players, { end: 1 }); const T = this.timing(q.t.length, 25000);
      const c = await this.ask(who, { k: 'guess', q: { id: q.id, t: q.t, min: q.min, max: q.max, unit: q.unit || '', step: q.step || 1, year: q.year || 0 }, rev: null, calm: T.calm }, Object.assign({ brain: p => ({ n: this.botGuess(p, q) }), think: p => 3500 + this.rng.range(0, 4500), check: (p, a) => typeof a.n === 'number' && isFinite(a.n) }, T));
      const off = {}, pick = {}; for (const id of who) { const a = c.ans[id]; if (a) { pick[id] = clamp(a.n, q.min, q.max); off[id] = Math.abs(pick[id] - q.a); } }
      const rank = Object.keys(off).sort((a, b) => off[a] - off[b]), pts = {}; let place = 0, prev = null; rank.forEach((id, i) => { if (prev === null || off[id] !== prev) place = i; prev = off[id]; if (place === 0) pts[id] = (who.length > 2 ? 3 : 2) + (off[id] === 0 ? 1 : 0); else if (place === 1 && who.length > 2) pts[id] = 1; });
      c.sc.rev = { a: q.a, pick, rank, info: q.info || null }; c.sc.pts = pts; await this.read(40 + who.length * 14 + (q.info ? q.info.length : 0)); return this.move(Object.keys(pts).map(id => [this.P(id), pts[id]]));
    }

    // ---- the wheel --------------------------------------------------------------------------------------
    async wheel(p) {
      const W = Rules.WHEEL, opts = this.rng.shuffle(Object.keys(W)).slice(0, 8), res = this.rng.int(0, 7); const c = await this.ask([p.id], { k: 'wheel', p: p.id, opts, res: null }, { ms: 30000, dur: 15000, brain: () => ({ pow: this.rng() }) }); void c;
      const id = opts[res]; c.sc.res = res; c.sc.spun = Math.round(this.now); this.push(); await this.sleep(4600); this.fx('wheel', { id }); this.scene({ k: 'wheelgot', p: p.id, w: id }); await this.read(W[id].name.length + W[id].text.length); const ps = this.playing, ord = this.ahead(), rest = ps.filter(q => q !== p);
      switch (id) {
        case 'burp': { const q = ord[0]; if (await this.hit(q, null)) return this.move([[q, -4, 'fly']]); return; }
        case 'meals': return this.move([[ord[ord.length - 1], 5]]);
        case 'refill': { const full = []; for (const q of ps) { if (q.cards.length < Rules.HAND) this.giveCard(q); else full.push([q, 1]); } this.push(); this.fx('refill', {}); await this.pass(3200); return this.move(full); }
        case 'eat': return this.move([[p, 4]]);
        case 'poison': return this.move([[p, -3, 'slip']]);
        case 'happy': return this.move(ps.map(q => [q, 2]));
        case 'party': return this.mini(this.S.players, { by: p.id });
        case 'queue': { for (const q of rest) if (await this.hit(q, p)) { q.fx.loo = 1; q.st.loo++; this.fx('loo', { p: q.id, quiet: 1 }); } this.push(); return this.pass(1800); }
        case 'nugget': { const T = { me: p, p, dice: 1, plus: 0, mult: 1, exact: 0 }; return this.roll(p, p, 'n', T); }
        case 'snatch': { let n = 0; for (const q of rest.filter(x => x.team !== p.team)) if (q.cards.length && p.cards.length < Rules.HAND) { p.cards.push(q.cards.splice(this.rng.int(0, q.cards.length - 1), 1)[0]); n++; } this.push(); this.fx('snatch', { p: p.id, n }); return this.pass(3000); }
      }
    }

    // ---- mini-games ----------------------------------------------------------------------------------------
    // A silly one, then one that needs a brain, then a silly one... Nothing comes back until its own bag is empty.
    nextGame(n) {
      const X = this.X, M = this.minis, want = this.S.settings.minis || 'mix', all = Object.keys(M).filter(k => (M[k].min || 1) <= n), turn = want !== 'mix' ? want : X.kind ? (X.kind === 'brainy' ? 'silly' : 'brainy') : this.rng.pick(['silly', 'brainy']); X.kind = turn; X.bags = X.bags || {};
      const mine = all.filter(k => /^(brain|type|memory)$/.test(M[k].kind) === (turn === 'brainy')), ok = mine.length ? mine : all; let bag = (X.bags[turn] || []).filter(g => ok.includes(g)); if (!bag.length) { bag = this.rng.shuffle(ok); if (bag[0] === X.lastGame && bag.length > 1) bag.push(bag.shift()); } const g = bag[0]; X.bags[turn] = bag.slice(1); return X.lastGame = g;
    }
    async mini(ps, o = {}) {
      const S = this.S, who = ps.map(p => p.id), g = o.game || this.nextGame(who.length), G = this.minis[g], seed = this.rng.int(1, 1e9), secs = G.secs, pack = short => this.bank.pack(g, { topics: S.settings.topics, r: this.rng, short });   // the brainy ones need things to ask: tq = for a practice go, q = the real ones
      const sc = this.scene(Object.assign({ k: 'mini', g, st: 'how', who, seed, secs, got: {}, by: o.by || null }, G.ask ? { tq: pack(1) } : {}));
      const M = this.miniCur = { sc, who, prog: {}, fin: {}, bots: {} };
      for (const id of who) if (this.auto(this.P(id))) this.after(this.rng.range(900, 2400), () => { if (sc.st === 'how') { sc.got[id] = 1; this.push(); } });
      await this.read(G.how.length + 45, { into: sc.got }); await this.sleep(350);   // nobody starts until everybody knows what to do
      if (G.ask) { delete sc.tq; sc.q = pack(); } sc.st = 'go'; sc.start = Math.round(this.now + 3400); sc.end = sc.start + secs * 1000; sc.dur = secs * 1000; this.push(); for (const id of who) { M.prog[id] = 0; const p = this.P(id); if (this.auto(p)) this.miniBot(p); }
      let on = true; const beat = () => { if (!on) return; this.after(200, beat); if (this.now < sc.start) return; const k = clamp((this.now - sc.start) / (secs * 1000)); for (const id in M.bots) { const b = M.bots[id]; M.prog[id] = Math.max(M.prog[id], Math.round(b.score * Math.min(1, b.curve(k)) * 100) / 100); if (k >= b.stop) M.fin[id] = 1; } this.emit('p', { s: sc.id, n: Math.round(this.now), v: Object.assign({}, M.prog) }); }; beat();
      await new Promise(res => { let grace = null; const check = () => { if (who.every(id => M.fin[id]) && this.now > sc.start + 1500) { this.drop(t); if (grace) this.drop(grace); M.check = null; this.after(500, res); } }; M.check = check; const t = this.after(sc.end - this.now, () => { grace = this.after(2600, () => { M.check = null; res(); }); check(); }); });
      on = false; this.miniCur = null; for (const id in M.bots) M.prog[id] = M.bots[id].score;
      const rank = who.slice().sort((a, b) => M.prog[b] - M.prog[a]), pts = {}, place = {}; let pl = 0; rank.forEach((id, i) => { if (i && M.prog[id] !== M.prog[rank[i - 1]]) pl = i; place[id] = pl + 1; });
      const x = S.special === 'spicy' ? 1 : 0; if (S.teams) { const tm = {}; for (const id of who) { const t = this.P(id).team; (tm[t] = tm[t] || []).push(place[id]); } const avg = t => tm[t].reduce((a, b) => a + b, 0) / tm[t].length, best = Object.keys(tm).sort((a, b) => avg(a) - avg(b)), tie = best.length > 1 && avg(best[0]) === avg(best[1]); for (const id of who) if (tie) pts[id] = 1; else if (String(this.P(id).team) === best[0]) pts[id] = 2 + x; }
      else { const pod = Rules.podium(who.length, S.special); for (const id of rank) if (pod[place[id] - 1]) pts[id] = pod[place[id] - 1]; }
      for (const id of who) if (place[id] === 1) this.P(id).st.minis++;
      this.scene({ k: 'minidone', g, rank, place, score: M.prog, pts, seed }); await this.read(75 + who.length * 16); return this.move(Object.keys(pts).map(id => [this.P(id), pts[id]]));
    }
    miniBot(p, late = 0) { const M = this.miniCur; if (!M) return; const G = this.minis[M.sc.g], b = G.bot(this.rng, clamp(p.skill / 100, .01, 1), M.sc.seed); const s = typeof b === 'number' ? { score: b } : b; if (late) s.score = Math.max(M.prog[p.id] || 0, s.score * .8); s.curve = s.curve || (k => k); s.stop = s.stop == null ? 1 : s.stop; M.bots[p.id] = s; }
    miniMsg(p, a) { const M = this.miniCur; if (!M.who.includes(p.id)) return false; if (typeof a.v === 'number' && isFinite(a.v) && !M.bots[p.id] && !M.fin[p.id]) { M.prog[p.id] = a.v; if (a.fin) { M.fin[p.id] = 1; if (M.check) M.check(); } return true; } return false; }

    // ---- end of a round, end of the game ---------------------------------------------------------------------
    async roundEnd() {
      const S = this.S, X = this.X, two = Rules.events(S.players.length, S.settings.length) > 1; S.turn = null;
      if (S.special === 'breakfast' && S.players.length > 1) { const l = this.ahead().slice(-1)[0]; if (l.cards.length < Rules.HAND) await this.draw(l, 1, 'All-Day Breakfast'); }
      for (let i = 0; i < (two ? 2 : 1) && S.phase === 'playing'; i++) {
        X.ev++; const brainy = two ? i === 0 : X.ev % 2 === 0; if (brainy) X.brainy = (X.brainy || 0) + 1; const ev = !brainy ? 'mini' : X.brainy % 2 ? 'guess' : 'feast', last = this.ahead().slice(-1)[0];
        this.scene({ k: 'event', ev, p: ev === 'feast' ? last.id : null, round: S.round }); await this.read(85);
        if (ev === 'mini') await this.mini(S.players, { end: 1 }); else if (ev === 'guess') await this.guess(); else { const t = await this.topics(last, { why: 'last' }); await this.feast(last, t); }
      }
      if (S.phase === 'playing') await this.gag();
    }
    /* The end of the road. 2018 Anna grabs whoever gets there and drags them off to her evil lair. Five questions, every single time, about five different things,
       and all five have to be right. One wrong answer and she throws them five spaces back. Everybody else answers along, for a space each. */
    async boss(p) {
      const S = this.S, X = this.X, B = Rules.BOSS, who = this.crew, pts = {}; p.fx.goo = 0; p.tries = (p.tries || 0) + 1; X.visits = (X.visits || 0) + 1; X.rude = X.rude || 0;
      const again = X.visits > 1 ? 1 : 0, eat = X.visits >= B.hungry ? 2 : 0; this.scene({ k: 'grab', p: p.id, again, say: X.visits }); await this.sleep(B.grab[again]);
      this.scene({ k: 'lair', p: p.id, of: B.of, tries: p.tries, full: this.full(p), eat, say: X.visits }); await this.read(150);
      const all = this.bank.topics(S.settings.topics), four = all.filter(t => t.id !== 'true'), T = this.rng.shuffle(four.length ? four : all); let ok = 0, y = true;   // true or false would be far too easy
      while (y && ok < B.of) {
        const q = this.draw1({ t: T[ok % T.length].id, d: this.bossLevel(ok, p) }), r = await this.quiz(q, who, { mode: 'boss', p: p.id, n: ok + 1, of: B.of, tally: { [p.id]: ok }, eat, say: ++X.rude }); y = r[p.id].ok; if (y) ok++;
        for (const id of who) if (id !== p.id && r[id].ok) pts[id] = (pts[id] || 0) + 1; S.scene.tally = { [p.id]: ok }; S.scene.pts = Object.assign({}, pts); await this.read(this.said(q));
      }
      if (y) { this.scene({ k: 'beaten', p: p.id }); await this.sleep(B.beaten); return this.home(p, pts); }
      const to = Math.max(0, p.pos - B.back); p.st.back += p.pos - to; p.st.thrown = (p.st.thrown || 0) + 1; const more = p.st.thrown > 1 ? 1 : 0; this.scene({ k: 'thrown', p: p.id, say: X.rude, again: more }); await this.sleep(B.thrown[more]);
      const m = { p, from: p.pos, to, ms: Rules.travel('drop') }; this.seatings([m]); this.fx('move', { p: p.id, from: m.from, to, how: 'drop', on: m.on }); p.pos = to; p.fx.goo = 2; this.push(); await this.sleep(m.ms);   // the mustard stays on until the end of their next turn
      this.fx('say', { p: p.id, goo: X.rude + p.tries }); await this.pass(2300);
      return this.move(Object.keys(pts).map(id => [this.P(id), pts[id]]));
    }
    /* How hard each of her questions is. They get harder as you go. But every visit is another few planets eaten, and the fuller she gets the less she can be bothered,
       so nobody is stuck in front of her for ever. full = how far gone she is. */
    full(p) { return Math.min(Rules.BOSS.level.length - 1, Math.max(p.tries - 1, (this.X.visits - 1) >> 1)); }
    bossLevel(i, p) { const d = this.S.settings.diff, l = Rules.BOSS.level[this.full(p)][i]; return clamp(l + (d === 'hard' ? i % 2 : 0), 1, d === 'easy' ? 2 : 3); }
    // Past her at last. In a team one win is enough for everybody: the others only have to get there.
    async home(p, pts = {}) {
      const S = this.S; (S.beat = S.beat || {})[p.team] = 1; p.done = 1 + S.players.filter(q => q.done).length; this.push(); this.fx('home', { p: p.id }); if (S.players.every(q => q.team !== p.team || q.done)) return this.win(p.team);
      this.scene({ k: 'in', p: p.id }); await this.read(70); return this.move(Object.keys(pts).map(id => [this.P(id), pts[id]]));
    }
    win(team) {
      const S = this.S, sc = {}; S.players.forEach(p => { sc[p.id] = p.team === team ? 1e6 - p.done : p.done ? 1e5 : p.pos; }); const rank = S.players.slice().sort((a, b) => sc[b.id] - sc[a.id]).map(p => p.id);
      S.turn = null; S.phase = 'over'; S.over = { team, rank, awards: awards(S, this.rng), mins: Math.round(this.now / 60000), rounds: S.round }; this.scene({ k: 'over' }); this.flush(); this.done = true; if (this.onSave) this.onSave(null);
    }

    // ---- computer players --------------------------------------------------------------------------------------------
    botQuiz(p, q, cut) { const s = p.skill / 100, opts = q.o.map((_, i) => i).filter(i => !cut || !cut.includes(i)), base = 1 / opts.length, fav = Engine.favOf(p.char).includes(q.topic) ? .12 : 0, k = clamp(.12 + .85 * Math.pow(s, .8) - (q.d - 1) * .14 * (1.25 - s) + fav * (1 - s * .6), .02, .985); return { i: this.rng.chance(k + (1 - k) * base * .7) ? q.c : this.rng.pick(opts.filter(i => i !== q.c)) }; }
    botTime(p, q) { const s = p.skill / 100; return 1300 + q.t.length * 14 + (1 - s) * 4200 + this.rng.range(0, 2600 - 1400 * s); }
    botGuess(p, q) { const s = p.skill / 100, g = (this.rng() + this.rng() + this.rng() - 1.5) / 1.5, span = q.year ? (q.max - q.min) * .5 : Math.max(Math.abs(q.a), (q.max - q.min) * .12), n = q.a + g * span * (.04 + .75 * Math.pow(1 - s, 1.3)), st = q.step || 1; return clamp(Math.round(n / st) * st, q.min, q.max); }
    // What is each distance worth from here? Used to choose dice and exact numbers.
    worth(p, n) { const S = this.S, at = p.pos + n; if (at >= S.board.n) return n + 9; const v = { quiz: 1.3, card: 1.4, feast: 1.6, duel: 1.2, mini: 1.4, boost: 3, slip: -2, risk: .8, wheel: .8, loo: -1.8 }[S.board.types[at]] || 0, trap = S.traps.some(t => t.at > p.pos && t.at <= at && this.P(t.by).team !== p.team) ? -3 : 0; return n + v + trap; }
    bestRoll(p) { let b = 6, w = -99; for (let i = 1; i <= 6; i++) { const x = this.worth(p, i); if (x >= w) { w = x; b = i; } } return b; }
    botTurn(me, p, use) {
      const s = me.skill / 100, r = this.rng; if (use.length && r.chance(.3 + .55 * s)) {
        const lead = this.ahead()[0], me1st = lead === p, near = this.foes(p).filter(q => Math.abs(q.pos - p.pos) <= 5 && q.pos > 0).length;
        const val = c => ({ ketchup: 2, curry: me1st ? 1.6 : 2.4, fight: 1.5 + 2.5 * s, steal: 1.6, swap: Math.max(0, ...this.targets(p, 'swap').map(q => q.pos - p.pos)) * 1.2 - 1, fart: near * 1.9, lasso: Math.min(8, Math.min(...this.playing.filter(q => q.pos > p.pos).map(q => q.pos - p.pos), 99)) % 99, skin: near ? 2 : 1, double: 3, kebab: 3, pick: Math.max(1, ...[1, 2, 3, 4, 5, 6].map(i => this.worth(p, i))) - 3.6, menu: 2.4, free: 2.2, half: 1.4, rocket: 4, shield: 0 })[c] + (1 - s) * r.range(0, 5);
        const b = use.map(c => [c, val(c)]).sort((a, z) => z[1] - a[1])[0]; if (b[1] > 1.2) return { card: b[0] };
      }
      const own = Engine.diceOf(me.char), ev = f => f.reduce((a, n) => a + this.worth(p, n), 0) / f.length; return { roll: p.fx.loo ? 'n' : r.chance(s) ? (ev(own) > ev(Rules.NORMAL) ? 'own' : 'n') : r.pick(['n', 'own']) };
    }
    botAim(p, c, t) { const s = p.skill / 100; if (c === 'swap') { const up = t.filter(q => q.pos > p.pos); return this.rng.chance(.4 + s * .6) && up.length ? up.sort((a, b) => b.pos - a.pos)[0] : this.rng.pick(t); } return this.rng.chance(.35 + s * .5) ? t.slice().sort((a, b) => b.pos - a.pos)[0] : this.rng.pick(t); }
  }

  /* Lay out the spaces: weighted, no two the same in a row, nothing horrid on your very first steps. */
  function makeBoard(n, r, special) {
    const W = Rules.SPACES, w = {}; for (const k in W) w[k] = W[k].w; const more = { chaos: 'wheel', boxes: 'card', fights: 'duel', arcade: 'mini' }[special]; if (more) w[more] *= 2.3;
    const out = ['start'], keys = Object.keys(W); for (let i = 1; i < n; i++) { const ban = [out[i - 1]]; if (i < 3) ban.push('slip', 'loo', 'duel'); if (i > 1 && ['slip', 'loo', 'boost', 'wheel'].includes(out[i - 2])) ban.push(out[i - 2]); if (out[i - 3] === 'boost' || out[i - 5] === 'boost') ban.push('slip'); if (i > n - 4) ban.push('boost'); out.push(U.weighted(keys.filter(k => !ban.includes(k)), k => w[k], r)); }
    out.push('finish'); return out;
  }
  // One daft prize for each player.
  function awards(S, r) {
    const list = [
      ['Brainiac', 'Most questions right', p => p.st.right, 1], ['Gassiest', 'Most farts on demand', p => p.st.farts, 1], ['Button Basher', 'Won the most mini-games', p => p.st.minis, 1], ['Toilet Champion', 'Spent the longest on the loo', p => p.st.loo, 1],
      ['Slipperiest', 'Slid back the most spaces', p => p.st.back, 1], ['Biggest Bully', 'Did the most nasty things', p => p.st.hits, 1], ['Power Crazy', 'Used the most powers', p => p.st.cards, 1], ['Food Fighter', 'Won the most duels', p => p.st.duels, 1],
      ['Fastest Fingers', 'Quickest right answers', p => p.st.right > 2 ? 1e5 / (p.st.ms / p.st.right) : 0, 0], ['Officially Quite Fat', 'Gossiped about the most', p => p.st.gag, 1], ['Anna\'s Punchbag', 'Thrown out of the evil lair', p => p.st.thrown || 0, 1]
    ];
    const out = {}, left = new Set(S.players.map(p => p.id)); for (const [n, t, f, show] of r.shuffle(list).sort((a, b) => 0)) { if (!left.size) break; const c = S.players.map(p => [p, f(p)]).sort((a, b) => b[1] - a[1]); if (c[0][1] > 0 && (c.length < 2 || c[0][1] > c[1][1]) && left.has(c[0][0].id)) { out[c[0][0].id] = { n, t, v: show ? c[0][1] : null }; left.delete(c[0][0].id); } }
    const rest = r.shuffle([['Nice Try', 'Turned up. Ate everything.'], ['Best Belly', 'As voted by the belly'], ['Snack Inspector', 'Tested every surface for crumbs'], ['Gravy Enthusiast', 'Smells faintly of beef'], ['Human Sofa', 'Very comfy to sit on'], ['Chief Muncher', 'Never stopped chewing'], ['Most Breathless', 'Heard from three streets away'], ['Shirt of the Year', 'It fitted once']]); for (const id of left) { const [n, t] = rest.pop() || ['Good Egg', 'Fried, probably']; out[id] = { n, t, v: null }; } return out;
  }

  // Filled in by whoever knows about the characters (people.js in the browser, a table in the tests).
  Engine.moveOf = () => 'waddle'; Engine.diceOf = () => Rules.NORMAL; Engine.favOf = () => []; Engine.HANDICAP = 0; Engine.makeBoard = makeBoard;
  return Engine;
})();
if (typeof module !== 'undefined') module.exports = Engine;
