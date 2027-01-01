/* The game on screen: turns what the host says is happening into camera moves, panels, banners and noises. */
const Play = (() => {
  const { esc, clamp, lerp, ease, plural } = U, { el, $, $$, setHTML, face, pic, sfx, vox } = UI, C = Rules.CARDS, { SP, spot, kind } = Guide;
  let room = null, S = null, sc = null, on = false, timers = [], gone = 0, skipped = '', said = '', card = null, menuT = null, picked = null, movers = [], moverAt = 0, big = false, tick5 = -1, wheel = null, G = null, prog = null, late = false, nagged = 0, revd = '', seen = '', seenAt = 0, sentAt = 0;
  let knows = 0;   // the game (its seed) in which you said that you know the rules

  // ---- who is who ------------------------------------------------------------------------------
  const P = id => S.players.find(p => p.id === id), mine = id => !!id && id === room.me, clk = () => room.clock(), color = p => !p ? '#3a1030' : S.teams ? (Room.TEAM[p.team] || Room.TEAM[0]).color : Room.COL[Math.max(0, S.players.indexOf(p)) % Room.COL.length];
  const nm = id => { const p = P(id); return p ? esc(p.name) : '?'; }, You = id => mine(id) ? 'You' : nm(id), poss = id => mine(id) ? 'Your' : esc(UI.possess(P(id).name)), verb = (id, a, b) => You(id) + ' ' + (mine(id) ? a : b);
  const mug = (p, pose) => `<img alt="" src="${face(p.char, pose)}" style="--c:${color(p)}">`, topicOf = t => Bank.byId[t] || { name: 'Mystery', pic: '❓', color: '#8b4dff', subs: [] }, subOf = (t, s) => { const x = s && topicOf(t).subs.find(q => q.id === s); return x ? x.name : ''; };
  const names = l => U.listNames(l.map(nm)), touch = () => matchMedia('(pointer: coarse)').matches, sum = o => Object.values(o).reduce((a, b) => a + b, 0), seedOf = n => U.rng((S.board.seed || 1) + n * 977);

  // ---- panels ------------------------------------------------------------------------------------
  function ban(o) { big = !!(o && o.big); const low = Stage.name === 'quiz'; if (el.ban.classList.contains('low') !== low) el.ban.classList.toggle('low', low); if (el.ban.classList.contains('big') !== big) el.ban.classList.toggle('big', big); el.ban.classList.toggle('withcard', !!(o && o.x)); setHTML(el.ban, o ? (o.pic ? `<img class="pic" alt="" src="${o.pic}">` : '') + (o.n != null ? `<div class="num big-t">${o.n}</div>` : '') + (o.icon || '') + (o.tag ? `<em class="who" style="--c:${o.c || '#ff8a1f'}">${esc(o.tag)}</em>` : '') + (o.t ? `<div class="t big-t">${o.t}</div>` : '') + (o.x || '') + (o.s ? `<div class="s">${o.s}</div>` : '') : ''); }
  const dock = h => { setHTML(el.dock, h || ''); if (h && h.includes('class="pick')) UI.fitWords(el.dock, '.pick > span'); };
  // Four answers go next to each other in twos. But if one of them is a word so long that they would all have to go tiny, they go underneath each other instead.
  const wordy = a => { if (!a || a.classList.contains('bigs')) return; if (a.dataset.tall) { a.classList.remove('list'); a.dataset.tall = ''; } if (UI.fitWords(a, '.an > span') < 13.5 && !a.classList.contains('list')) { a.classList.add('list'); a.dataset.tall = 1; UI.fitWords(a, '.an > span'); } };
  const refit = () => { wordy($('.ans', el.dock)); if ($('.pick', el.dock)) UI.fitWords(el.dock, '.pick > span'); };   // somebody turned their phone round
  const later = (ms, fn) => { const id = sc.id, r = room; timers.push(setTimeout(() => { if (on && room === r && sc && sc.id === id && gone !== id) fn(); }, Math.max(0, ms - Math.max(0, clk() - sc.t0)))); };
  const clockBar = () => sc.end ? `<div class="clock ${sc.calm ? 'calm' : ''}"><u></u></div>` : '';
  const key = () => sc.id + (sc.rev ? 'r' : '');
  /* Nothing with words on it goes away until you have tapped. This is the button for that. Once you have tapped,
     it says who everybody is waiting for. It looks after itself: whatever a screen puts in the panel, it goes underneath. */
  function nextBar() {
    const old = $('.next', el.dock), up = sc && S && sc.wait && gone !== sc.id && sc.k !== 'mini' && (sc.k !== 'minidone' || document.body.classList.contains('mini-over')) && (sc.k !== 'lair' || ruled === sc.id); if (!up) { if (old) old.remove(); return; }
    const k = key(), ok = sc.ok || {}, I = room.me && P(room.me), pals = S.players.filter(p => !p.bot && p.online && !mine(p.id)), left = pals.filter(p => !ok[p.id]), in_ = pals.filter(p => ok[p.id]), t = performance.now(); if (seen !== k) { seen = k; seenAt = t; }
    const sent = !I || ok[I.id] || (skipped === k && t - sentAt < 2600), faces = l => l.length ? `<em>${l.slice(0, 4).map(p => mug(p)).join('')}</em>` : '', word = sc.k === 'intro' && sc.pg === 4 ? "Let's go!" : /^(topic|versus|lair)$/.test(sc.k) || (sc.k === 'land' && sc.type === 'quiz') ? "I'm ready!" : 'Next';
    const h = sent ? left.length ? `<div class="next done">${faces(left)}<span>Waiting for ${names(left.map(p => p.id).slice(0, 3))}${left.length > 3 ? ' and more' : ''}<span class="dots"></span></span></div>` : `<button class="b green next" disabled><span>${word}</span></button>` : `<button class="b green next${in_.length && left.length === 0 ? ' throb' : ''}${sc.k === 'minidone' ? ' late' : ''}" data-do="skip" data-main><span>${word}</span>${faces(in_)}</button>`;
    if (old && old._h === h) return; const box = document.createElement('div'); box.innerHTML = h; const b = box.firstChild; b._h = h; if (old) { b.classList.add('still'); old.replaceWith(b); } else el.dock.appendChild(b);
  }
  const waitbar = (id, text, more = '') => { const p = P(id); return `${myCards()}<div class="waitbar up">${mug(p)}<span>${text}<span class="dots"></span></span></div>${more}`; };
  // On somebody else's turn: what you are holding. Tap one to read what it does.
  function myCards() { const p = room.me && P(room.me); return p && p.cards.length ? `<div class="myhand up"><small>Your powers</small><div class="mycards">${p.cards.map(c => `<button data-do="read" data-v="${c}" class="${kind(c)}"><img alt="" src="${pic(C[c].pic)}"><span>${esc(C[c].name)}</span></button>`).join('')}</div></div>` : ''; }
  const cardHTML = (c, cls = '') => `<div class="card ${kind(c)} ${cls}">${Guide.chip(c)}<img alt="" src="${pic(C[c].pic)}"><span>${esc(C[c].name)}</span><small>${esc(C[c].text)}</small></div>`;
  // Everything about a space, told to whoever is looking: "You pick a topic" or "Kev picks a topic".
  const tell = (type, id) => Rules.tell(type, { name: mine(id) ? '' : P(id).name, n: S.players.length, special: S.special, teams: S.teams });
  // Who are we still waiting for? Only names real people, the computers never keep anyone waiting long.
  function waiting() { const l = sc.who.filter(id => !sc.got[id] && !mine(id)), h = l.filter(id => !P(id).bot && P(id).online); return h.length ? `Waiting for ${names(h.slice(0, 3))}${h.length > 3 ? ' and more' : ''}` : l.length ? 'The others are thinking' : 'All in'; }
  const panels = () => { ban(null); dock(''); };

  // ---- where the camera goes, and what is playing ----------------------------------------------------------
  const cams = () => Stage.cams; function board(cam) { Stage.show('board'); if (cam) Stage.look(cam); }
  // Several people on the move at once: fit them all in, unless they are miles apart.
  function watchMovers() { const l = movers.map(P).filter(Boolean), at = l.map(p => p.pos); if (l.length < 2) return Stage.look(cams().follow(movers[0])); if (Math.max(...at) - Math.min(...at) > 13) return Stage.look(cams().follow(movers.includes(room.me) ? room.me : l.sort((a, b) => b.pos - a.pos)[0].id)); Stage.look(cams().group(movers.slice())); }
  const everyone = () => { const l = S.players.slice().sort((a, b) => b.pos - a.pos), lead = l[0].pos; return l.filter(p => lead - p.pos < 13).map(p => p.id); };
  function zoneTune() { const z = S.board.zones, i = S.round - 1, l = Sound.Tunes.sets.zone[z[i % z.length]] || ['waddle']; UI.music(l[Math.floor(i / z.length) % l.length], 1); }
  function quizTune() { const l = Sound.Tunes.sets.quiz; if (sc.mode === 'boss') return UI.music('mars', [1, 1, 1.05, 1.1, 1.2][sc.n - 1] || 1); UI.music(sc.mode === 'duel' || sc.k === 'bet' || sc.k === 'versus' ? 'duel' : l[S.round % l.length], 1); }
  const studio = (title, col, duo, focus) => { Stage.show('quiz'); const s = Stage.set; s.title(title, col); if (String(s.duo || '') !== String(duo || '')) s.set(duo); s.focus = focus || null; };

  function cast() { Stage.cast(S.players.map(p => ({ id: p.id, char: p.char, name: p.name, color: color(p) }))); }
  // The evil lair of 2018 Anna. Only the one she grabbed is there.
  const LAIR = /^(lair|beaten|thrown)$/, inLair = () => !!sc && (LAIR.test(sc.k) || (sc.k === 'quiz' && sc.mode === 'boss')); function den() { Stage.show('lair'); if (Lair.set.who !== sc.p) { Lair.set.who = sc.p; Stage.seats(true); } UI.veil(false); }
  /* She takes a moment to make, so that starts as soon as somebody is past halfway: a little bit at a time, whenever nothing else is going on. */
  let baking = 0; function bake() {
    if (baking || !S || !S.board || !S.players.some(p => p.pos > S.board.n * .5)) return; baking = 1; const more = () => { baking = 0; if (!on) return; const busy = Mini.cur || Stage.gagging || document.hidden || Guide.trying || (Stage.actors && Stage.actors().some(a => a.job)); if (!busy && Lair.step()) { baking = 2; return; } baking = 1; setTimeout(more, busy ? 700 : 90); }; Sound.annaIn(); setTimeout(more, 1200);
  }

  // ---- the race along the top ----------------------------------------------------------------------------------
  function track() {
    const n = S.board.n, now = S.turn; let h = `<i></i><img class="goal" alt="" src="${pic('burger')}">`; const at = {}; for (const p of S.players) (at[p.pos] = at[p.pos] || []).push(p.id);
    if (el.track._n !== S.players.map(p => p.id + p.char + color(p)).join()) { el.track._n = S.players.map(p => p.id + p.char + color(p)).join(); el.track.innerHTML = h + S.players.map(p => `<b class="pin" data-p="${p.id}" style="--c:${color(p)};background-image:url(${face(p.char)})"></b>`).join(''); }
    for (const e of $$('.pin', el.track)) { const p = P(e.dataset.p), l = at[p.pos], k = l.indexOf(p.id) - (l.length - 1) / 2, f = p.done ? 1 : p.pos / n; e.style.left = `calc(24px + (100% - 68px) * ${f.toFixed(4)} + ${k * 13}px)`; e.style.zIndex = p.id === room.me ? 5 : 2; e.classList.toggle('now', p.id === now); e.classList.toggle('gone', !p.online && !p.bot); e.classList.toggle('home', !!p.done); }
  }
  UI.acts.scores = () => { if (!S || !S.players) return; const sp = Rules.SPECIALS[S.special], l = S.players.slice().sort((a, b) => (b.done ? 1e6 - b.done : b.pos) - (a.done ? 1e6 - a.done : a.pos)); UI.sheet(`Round ${S.round}`, `<div class="rows">${l.map((p, i) => `<div class="row ${mine(p.id) ? 'me' : ''}" style="--c:${color(p)}"><span class="pl">${i + 1}</span>${mug(p)}<span class="nm">${esc(p.name)}</span><span class="minis">${p.cards.map(c => `<img alt="${esc(C[c].name)}" src="${pic(C[c].pic)}">`).join('')}</span><span class="sc">${p.done ? 'Home!' : S.board.n - p.pos + ' to go'}</span></div>`).join('')}</div><div class="how"><div><img alt="" src="${pic(sp.pic)}"><p><b>Today's Special: ${esc(sp.name)}</b>${esc(sp.text)}</p></div></div>`); };

  // ---- name tags -------------------------------------------------------------------------------------------------
  function tags(a) {
    if (!S || !on) return null; const p = P(a.id); if (!p) return null; let html = esc(p.name), cls = p.online || p.bot ? '' : 'zz', top = mine(p.id) ? 1 : 0; const TICK = '<span class="tick">✓</span>';
    if (sc && gone !== sc.id) { if (/^(quiz|guess|bet)$/.test(sc.k) && sc.who.includes(p.id)) { if (sc.tally && sc.of && p.id in sc.tally) html += ` <b>${sc.tally[p.id]}</b>`; if (sc.k === 'quiz' && sc.rev) { const ok = sc.rev.pick[p.id] === sc.rev.a; cls += ok ? ' right' : ' wrong'; if (ok) html += TICK; } else if (!sc.rev && sc.got[p.id]) html += TICK; } if (p.id === sc.p || p.id === sc.m) top = 2; }
    return { html, color: color(p), cls, top, up: Stage.name === 'quiz' && a.to.p.z < -3 };
  }

  // Why a power is no use right now.
  const cannot = c => C[c].auto ? 'Works by itself' : c === 'steal' ? 'Nobody has a power to steal' : c === 'swap' || c === 'fart' ? 'Nobody is close enough' : c === 'lasso' ? 'Nobody is in front of you' : c === 'skin' ? (P(sc.m).pos ? 'There is one here already' : 'Not on the start') : 'Nobody to use it on';

  // ==== scenes ========================================================================================================
  const V = {
    intro(fresh) {
      const pg = sc.pg || 0, from = sc.from || sc.t0; if (fresh) { board(); zoneTune(); } const L = Stage.L, n = L.n, len = 9500; if (fresh) Stage.look(() => { const t = clamp((clk() - from) / len); if (t >= 1) return cams().group(S.players.map(p => p.id))(); const s = (1 - ease.inOut(t)) * n, i = Math.min(n - 1, Math.floor(s)), f = s - i, a = L.pts[i], b = L.pts[i + 1], x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f), z = lerp(a[2], b[2], f), k = Stage.narrow(), v = Stage.view; v.f = lerp(44, 60, k); v.p.set(x * lerp(.6, .85, k), y + 6.4 + Math.sin(t * Math.PI) * 2.4, z + lerp(11, 11.5, k)); v.l.set(x * .8, y + 1, z - 3); v.k = 7; }, !pg);
      const sp = Rules.SPECIALS[S.special], me = room.me && P(room.me), left = me && !(sc.ok || {})[me.id];
      if (pg < 3 && left && sc.wait && knows === S.board.seed) { if (fresh) { const id = sc.id; timers.push(setTimeout(() => { if (sc && sc.id === id) { skipped = key(); sentAt = performance.now(); room.answer(id, { skip: 1 }); } }, 250)); } }
      const know = pg < 3 && left && knows !== S.board.seed ? '<button class="b sm white" data-do="know">Skip the rules</button>' : '', page = (h, x) => dock(`<div class="panel up rules"><div class="t-head"><h3>${h}</h3>${know}</div>${x}</div>`);
      if (pg === 0) {
        ban({ t: 'First to the feast wins!', s: 'Get to the end before anybody else, beat 2018 Anna, and all this junk food is yours.' }); if (fresh) vox('ooh', S.players[0].char, { v: .6 });
        page('On your turn', `<div class="steps">${[[`<img alt="" src="${pic('snackbox')}">`, 'Play a power', 'If you have one, and only if you want to.'], [`<b class="die">5</b>`, 'Roll the dice', 'Then waddle along the path, puffing and panting.'], [spot('quiz'), 'Do what your space says', 'Questions, mini-games, food fights, farts...']].map(([i, t, x], n) => `<div><u>${n + 1}</u>${i}<p><b>${t}</b>${x}</p></div>`).join('')}</div>`);
      } else if (pg === 1) {
        ban(null); if (fresh) sfx('ping'); page('What the spaces do', `<div class="spgrid">${Guide.ORDER.map(t => `<button data-do="space" data-v="${t}">${spot(t)}<p><b>${esc(Rules.SPACES[t].name)}</b>${esc(Rules.SPACES[t].brief)}</p></button>`).join('')}</div><p class="small ctr foot">After every round you all play a <b>mini-game</b> or a <b>quiz</b> together.</p>`);
      } else if (pg === 2) {
        ban(null); if (fresh) sfx('card'); const who = me || S.players[0], W = UI.who(who.char); page(`${me ? 'Your' : 'Their'} powers`, `<p class="sub">You start with ${who.cards.length === 1 ? 'this one' : 'these'}. Play it on your turn, <b>before</b> you roll.</p><div class="pows">${who.cards.map(c => Guide.power(c)).join('')}</div><div class="more">${spot('card')}<p>Land on a <b>Snack Box</b> to get more. You can hold three.</p></div><div class="own" style="--c:${W.color}"><p><b>Your own dice: ${esc(W.diceName)}</b>${esc(W.diceTip)}. Use them instead of the normal dice whenever you like.</p>${UI.faces(W.dice)}</div>`);
      } else if (pg === 3) { dock(''); ban({ big: 1, pic: pic(sp.pic), tag: 'Only in this game', t: "Today's Special", s: `<b>${esc(sp.name)}:</b> ${esc(sp.text)}` }); if (fresh) sfx('ping'); }
      else { dock(''); ban({ t: 'Rolling first', x: `<div class="order">${S.order.map((id, i) => `<span style="animation-delay:${i * .14}s">${mug(P(id))}<b>${nm(id)}</b></span>`).join('')}</div>` }); if (fresh) sfx('cheer', { v: .6 }); }
    },
    msg(fresh) { if (!fresh) return; board(cams().group(everyone())); zoneTune(); dock(''); ban({ t: esc(sc.big), s: esc(sc.text) }); },

    turn(fresh) {
      const p = P(sc.p), I = mine(sc.p), m = P(sc.m), spec = UI.who(p.char); if (fresh) { zoneTune(); board(cams().follow(sc.m)); const two = sc.twice ? 2 : 1; if (!sc.exact) Stage.dieFor(sc.m, sc.loo ? Rules.LOO : Rules.NORMAL, '#ffffff', two); else Stage.clearDice(); card = null; if (I && !sc.played) { sfx('ping'); UI.buzz(60); } }
      const extra = [sc.twice ? 'Two dice!' : '', sc.plus ? `+${sc.plus}` : '', sc.x2 ? 'Doubled!' : ''].filter(Boolean).join(' '), other = sc.m !== sc.p ? `Rolling for ${nm(sc.m)}` : '';
      if (!I) { ban(sc.played ? null : { t: `${poss(sc.p)} turn` }); return dock(waitbar(sc.p, !p.online && !p.bot ? `<b>${nm(sc.p)}</b> has wandered off. The computer is playing for them` : `<b>${nm(sc.p)}</b> is choosing`)); }
      ban(sc.played ? null : { t: 'Your turn!', s: other });
      const can = c => sc.use.includes(c), at = P(sc.m).pos;
      if (card) { const ok = can(card), c = C[card]; return dock(`<div class="panel pop"><div class="oneof"><img alt="" src="${pic(c.pic)}"><p><b>${esc(c.name)}</b>${Guide.chip(card)}<span>${esc(c.text)}</span>${ok ? '' : `<span class="wins">${cannot(card)}</span>`}</p></div><div class="two"><button class="b white" data-do="cardback">Back</button>${ok ? '<button class="b green" data-do="usecard" data-main>Use it!</button>' : ''}</div></div>`); }
      // your powers, each with what it does; then what is waiting on the next six spaces; then the dice
      const hand = sc.played ? '' : p.cards.length ? `<div class="pows n${p.cards.length}">${p.cards.map(c => Guide.power(c, can(c) ? `<button class="b sm green" data-do="usecard" data-v="${c}">Use</button>` : C[c].auto ? '' : `<small>${cannot(c)}</small>`, { do: 'card', cls: can(c) ? '' : 'off' })).join('')}</div>` : `<p class="nopow">${spot('card')}<span>You have no powers. Land on a <b>Snack Box</b> to get one.</span></p>`;
      const next = sc.exact ? '' : `<div class="ahead"><small>If you<br>roll</small>${[1, 2, 3, 4, 5, 6].filter(n => at + n <= S.board.n).map(n => { const t = S.board.types[at + n]; return `<button data-do="space" data-v="${t}" aria-label="${n}: ${esc(Guide.spaceName(t))}"><b>${n}</b>${spot(t)}</button>`; }).join('')}</div>`;
      const F = UI.faces, d = sc.exact ? `<button class="b big green throb" data-do="roll" data-v="n" data-main>Move ${sc.exact}${sc.plus ? ' + ' + sc.plus : ''}</button>` : sc.loo ? `<button class="b blue" data-do="roll" data-v="n" data-main><span>Toilet dice</span>${F(Rules.LOO)}<small>Only 1 to 3 this time</small></button>` : `<button class="b green" data-do="roll" data-v="n" data-main><span>Normal dice</span>${F(Rules.NORMAL)}<small>Anything from 1 to 6</small></button><button class="b" data-do="roll" data-v="own" style="--c:${spec.color}"><span>${esc(spec.diceName)}</span>${F(sc.own)}<small>${esc(spec.diceTip)}</small></button>`;
      dock(`<div class="panel up turn"><div class="t-head"><h3>${extra || (hand && p.cards.length ? 'Use a power, or just roll' : sc.loo ? 'Toilet trouble' : 'Pick your dice')}</h3>${clockBar()}</div>${hand}${next}<div class="dice ${sc.exact || sc.loo ? 'one' : ''}">${d}</div></div>`);
    },
    roll(fresh) {
      if (!fresh) return; const p = P(sc.p), own = sc.kind === 'own'; board(cams().follow(sc.m, 4)); zoneTune(); ban(null); dock(''); const two = sc.res.length > 1 ? 300 : 0;
      if (sc.kind === 'pick') { Stage.clearDice(); later(500, () => { ban({ n: sc.res[0] }); sfx('pop'); }); } else { if (clk() - sc.t0 < 1500) Stage.rollDice(sc.m, sc.faces, own ? UI.who(p.char).color : '#ffffff', sc.res); later(600, () => sfx('drum', { v: .5 })); }
      const parts = [sc.res.join(' + ')]; if (sc.plus) parts.push('+ ' + sc.plus); const line = parts.join(' '), fancy = sc.plus || sc.mult > 1 || two; later(1800 + two, () => { Stage.popDice(); sfx('pop'); ban(fancy ? { n: line.length > 7 ? `<span style="font-size:.6em">${line}</span>` : line } : { n: sc.total }); if (!fancy) cheer(); }); if (fancy) later(2900 + two, () => { ban({ n: sc.total, x: sc.mult > 1 ? '<div class="t big-t">Doubled!</div>' : '' }); sfx('coin'); cheer(); });
      function cheer() { const c = P(sc.m).char; if (sc.total >= 6) { vox('yay', c); if (sc.total > 8) sfx('cheer', { v: .6 }); } else if (sc.total < 2) { vox('groan', c); Stage.mood(sc.m, 'sad', 1); } }
    },
    walk(fresh) { if (!fresh) return; board(cams().follow(sc.p, 3.4)); zoneTune(); dock(''); Stage.clearDice(); ban({ n: sc.n }); },

    aim(fresh) {
      const duel = sc.c === 'duel', p = P(sc.p); if (fresh) { zoneTune(); board(sc.opts.length < 4 ? cams().group([sc.p, ...sc.opts].filter(id => Math.abs(P(id).pos - p.pos) < 13)) : cams().follow(sc.p)); }
      if (!mine(sc.p)) { ban(null); return dock(waitbar(sc.p, `<b>${nm(sc.p)}</b> is picking ${duel ? 'a fight' : 'a victim'}`)); }
      const far = q => { const d = q.pos - p.pos; return d ? `${Math.abs(d)} ${d > 0 ? 'ahead' : 'behind'}` : 'right next to you'; }; const lots = sc.opts.length > 4, ask = duel ? 'Pick a rival' : 'Who gets it?'; ban(lots ? null : { t: ask });
      dock(`<div class="panel up"><div class="t-head"><h3>${lots ? ask : duel ? 'Food Fight' : esc(C[sc.c].name)}</h3>${clockBar()}</div><p class="sub">${duel ? 'You pick the topic next. Three questions each.' : esc(C[sc.c].text)}</p><div class="picks ${sc.opts.length === 4 ? 'four' : sc.opts.length > 4 ? 'many' : ''}">${sc.opts.map((id, i) => `<button class="pick face" data-do="ans" data-k="to" data-v="${id}" style="--c:${color(P(id))}" ${i ? '' : 'data-main'}>${mug(P(id), 'shock')}<span>${nm(id)}</span><small>${far(P(id))}</small></button>`).join('')}</div></div>`);
    },
    num(fresh) {
      if (fresh) { board(cams().follow(sc.m)); Stage.clearDice(); } if (!mine(sc.p)) { ban(null); return dock(waitbar(sc.p, `<b>${nm(sc.p)}</b> is picking a number`)); } const at = P(sc.m).pos, T = S.board.types; ban({ t: 'Pick a number' });
      dock(`<div class="panel up"><div class="t-head"><h3>What will you land on?</h3>${clockBar()}</div><div class="picks nums">${[1, 2, 3, 4, 5, 6].map(n => `<button class="pick" data-do="ans" data-k="n" data-v="${n}" data-num="1">${n}${spot(T[Math.min(S.board.n, at + n)])}</button>`).join('')}</div></div>`);
    },
    played(fresh) {
      if (!fresh) return; dock(''); zoneTune(); const c = C[sc.c], to = sc.to ? P(sc.to) : null; board(to && Math.abs(to.pos - P(sc.p).pos) < 13 ? cams().group([sc.p, sc.to]) : cams().follow(sc.to || sc.p)); Stage.clearDice(); sfx('card'); setTimeout(() => sfx('whoosh', { v: .6 }), 120); if (c.bad) later(500, () => { vox('laugh', P(sc.p).char, { v: .8 }); if (to) { vox('oof', to.char); Stage.mood(sc.to, 'shock', 1.6); } }); if (mine(sc.to)) UI.buzz([40, 60, 90]);
      ban({ big: 1, x: cardHTML(sc.c, 'xl'), s: to ? `<b>${You(sc.p)}</b> ${mine(sc.p) ? 'use' : 'uses'} it on <b>${mine(sc.to) ? 'you' : nm(sc.to)}</b>!` : `<b>${You(sc.p)}</b> ${mine(sc.p) ? 'use' : 'uses'} a power` });
    },
    land(fresh) { if (!fresh) return; const t = Rules.SPACES[sc.type], s = SP[sc.type], a = tell(sc.type, sc.p); board(cams().close(sc.p)); zoneTune(); dock(''); ban({ big: 1, pic: s[1] ? pic(s[1]) : null, icon: s[1] ? '' : spot(sc.type), tag: a.tag, c: s[0], t: esc(t.name), s: esc(a.text) + (a.win ? `<span class="wins">${esc(a.win)}</span>` : '') }); sfx({ boost: 'rumble', slip: 'boing', loo: 'rumble', card: 'coin', mini: 'fanfare', wheel: 'coin' }[sc.type] || 'pop'); },
    gotcard(fresh) {
      if (!fresh) return; const p = P(sc.p), keep = c => mine(sc.p) ? `<span class="wins">${C[c].auto ? 'Just keep it. It works by itself.' : 'Use it on your next turn, before you roll.'}</span>` : ''; board(cams().close(sc.p)); dock(''); if (sc.full) { ban({ big: 1, pic: pic('snackbox'), t: 'Hands full!', s: `${verb(sc.p, 'have', 'has')} three powers already, so ${mine(sc.p) ? 'you' : 'they'} shuffle forward 1 instead.` }); return sfx('boing'); }
      sfx('card'); later(250, () => { sfx('coin', { v: .7 }); vox('yum', p.char, { v: .8 }); Stage.mood(sc.p, 'happy', 1.4); }); ban({ big: 1, x: cardHTML(sc.c, 'xl'), s: sc.from ? `<b>${You(sc.p)}</b> pinched it from <b>${mine(sc.from) ? 'you' : nm(sc.from)}</b>!` : sc.why ? `<b>${esc(sc.why)}:</b> a power for <b>${mine(sc.p) ? 'you' : nm(sc.p)}</b>${keep(sc.c)}` : `<b>${You(sc.p)}</b> got a power${keep(sc.c)}` });
    },

    topics(fresh) {
      const I = mine(sc.p), all = sc.all; if (fresh) { menuT = null; if (Stage.name !== 'board') board(cams().close(sc.p)); else Stage.look(cams().close(sc.p)); if (I) { sfx('ping'); UI.buzz(40); } }
      const why = { duel: sc.foe ? `to beat <b>${mine(sc.foe) ? 'you' : nm(sc.foe)}</b> at` : '', last: 'for everyone, because last place picks', menu: 'for everyone', feast: 'for everyone' }[sc.why] || '';
      const btn = (o, i) => { const t = topicOf(o.t), s = subOf(o.t, o.s); return `<button class="pick" data-do="topic" data-v="${o.t}" data-s="${o.s || ''}" style="--c:${t.color}" ${I ? '' : 'disabled'} ${i ? '' : 'data-main'}><u>${t.pic}</u><span>${esc(s || t.name)}</span>${s ? `<small>${esc(t.name)}</small>` : ''}</button>`; };
      ban({ t: I ? 'Pick a topic' : `${nm(sc.p)} picks`, s: why ? (I ? 'Pick one ' : 'Choosing a topic ') + why : '' });
      if (all && I) { const t = menuT && topicOf(menuT); return dock(`<div class="panel up"><div class="t-head"><h3>${t ? esc(t.name) : 'The Secret Menu'}</h3>${clockBar()}${t ? '<button class="b sm white" data-do="menuback">Back</button>' : ''}</div><div class="menu-all">${t ? `<button class="pick" data-do="sub" data-v="" style="--c:${t.color}" data-main><u>${t.pic}</u><span>Anything</span></button>` + t.subs.filter(s => ((sc.opts.find(o => o.t === menuT) || {}).subs || []).includes(s.id)).map(s => `<button class="pick" data-do="sub" data-v="${s.id}" style="--c:${t.color}"><span>${esc(s.name)}</span></button>`).join('') : sc.opts.map(o => { const q = topicOf(o.t); return `<button class="pick" data-do="menut" data-v="${o.t}" style="--c:${q.color}"><u>${q.pic}</u><span>${esc(q.name)}</span></button>`; }).join('')}</div></div>`); }
      if (all) return dock(waitbar(sc.p, `<b>${nm(sc.p)}</b> is reading the Secret Menu`)); dock(`<div class="panel up"><div class="t-head"><h3>${I ? 'What are you good at?' : 'Which one will it be?'}</h3>${clockBar()}</div><div class="picks four">${sc.opts.map(btn).join('')}</div></div>`);
    },
    topic(fresh) { if (!fresh) return; const t = topicOf(sc.t), s = subOf(sc.t, sc.s); studio(t.name, t.color, null); quizTune(); sfx('fanfare', { v: .7 }); ban(null); dock(`<div class="panel up"><div class="about big"><u>${t.pic}</u><p><b>${esc(s || t.name)}</b>${sc.why === 'risk' ? 'One question. No pressure.' : 'Three questions for everyone. One space for each right answer.'}</p></div></div>`); },

    bet(fresh) {
      const t = topicOf(sc.t), sub = subOf(sc.t, sc.s), about = `<div class="about"><u>${t.pic}</u><p><b>${esc(sub || t.name)}</b>Three questions each. All three right means double spaces!</p></div>`; if (fresh) { studio(`${P(sc.a).name} v ${P(sc.b).name}`, t.color, [sc.a, sc.b]); quizTune(); sfx('drum', { v: .6 }); } const I = sc.who.includes(room.me), done = I && (sc.got[room.me] || (picked && picked.id === sc.id)); ban(null);
      if (!I) return dock(`<div class="panel up">${about}<p class="q-wait">The crowd is placing bets<span class="dots"></span></p></div>`);
      dock(`<div class="panel up">${about}<div class="t-head"><h3>Who wins? Guess right for +1</h3>${clockBar()}</div><div class="picks">${[sc.a, sc.b].map((id, i) => `<button class="pick face ${done && picked && picked.v !== id ? 'dim2' : ''}" data-do="ans" data-k="on" data-v="${id}" style="--c:${color(P(id))}" ${done ? 'disabled' : ''} ${i ? '' : 'data-main'}>${mug(P(id))}<span>${nm(id)}</span></button>`).join('')}</div>${done ? `<p class="q-wait">${waiting()}<span class="dots"></span></p>` : ''}</div>`);
    },
    versus(fresh) { if (!fresh) return; const t = topicOf(sc.t), sub = subOf(sc.t, sc.s); studio(`${P(sc.a).name} v ${P(sc.b).name}`, t.color, [sc.a, sc.b]); quizTune(); sfx('drum', { v: .6 }); later(500, () => { sfx('clang'); vox('yell', P(sc.a).char, { v: .7 }); }); ban(null); dock(`<div class="panel up"><div class="about"><u>${t.pic}</u><p><b>${esc(sub || t.name)}</b>Three questions each. All three right means double spaces!</p></div></div>`); },

    quiz(fresh) {
      const q = sc.q, t = topicOf(q.topic), I = sc.who.includes(room.me), rev = sc.rev, my = picked && picked.id === sc.id ? picked.v : rev && I ? rev.pick[room.me] : null, locked = !!rev || (I && (sc.got[room.me] || my != null));
      if (fresh) { if (sc.mode === 'boss') { den(); Lair.question(sc, sc.say); UI.foe(sc.of - sc.n + 1, sc.of); } else studio(t.name, t.color, sc.mode === 'duel' ? [sc.a, sc.b] : null, sc.mode === 'risk' ? sc.p : null); quizTune(); tick5 = -1; revd = ''; Bank.remember([q.id]); if (!rev) { sfx('whoosh', { v: .5 }); for (const id of sc.who) Stage.mood(id, 'think', 0); } }
      const tf = q.o.length === 2, long = Math.max(...q.o.map(o => o.length)), cls = tf ? 'tf' : q.big ? 'bigs' : long > 34 ? 'list' : '', cut = (sc.cut && sc.cut[room.me]) || [], L = q.t.length + (q.pic ? 20 : 0), pk = q.pic ? (q.pic.replace(/^\w+:/, '')) : '', many = [...pk].length > 2 && !/^[\u{1F1E6}-\u{1F1FF}]{2}$/u.test(pk) && !/^\u{1F3F4}/u.test(pk);
      const btn = (o, i) => { const who = rev ? sc.who.filter(id => rev.pick[id] === i) : []; return `<button class="an ${long > 22 ? 'tiny' : ''} ${cut.includes(i) ? sc.eat ? 'cut ate' : 'cut' : ''} ${my === i ? 'mine' : ''} ${rev ? i === rev.a ? 'good' : my === i ? 'bad' : '' : ''}" data-do="pick" data-quiet="1" data-v="${i}" ${locked || !I || cut.includes(i) ? 'disabled' : ''}>${tf || q.big ? '' : `<b>${'ABCD'[i]}</b>`}<span>${sc.eat && cut.includes(i) ? 'Anna ate it' : esc(o)}</span>${who.length ? `<em>${who.map(id => mug(P(id))).join('')}</em>` : ''}</button>`; };
      const head = sc.of ? `${sc.n} of ${sc.of}` : sc.mode === 'risk' ? `Win ${sc.win}, lose ${-sc.lose}` : '', sub = subOf(q.topic, q.sub);
      const foot = rev ? '' : !I ? `<p class="q-wait">${sc.mode === 'risk' ? nm(sc.p) + ' is on their own here' : 'You are just watching this one'}</p>${lonely() ? '<button class="b sm blue wide" data-do="peek" data-main style="margin-top:10px">Show the answer</button>' : ''}` : locked ? `<p class="q-wait">${waiting()}<span class="dots"></span></p>` : '';
      dock(`<div class="panel ${fresh ? 'up' : ''} qcard"><div class="q-top"><span class="q-topic" style="--c:${t.color}">${t.pic} ${esc(sub && sub.length < 22 && !/Mixed/.test(sub) ? sub : t.name)}</span><span class="q-n">${head}</span>${rev ? '' : clockBar()}</div>${q.pic ? `<div class="q-pic ${many ? 'many' : ''}">${esc(pk)}</div>` : ''}<div class="q-text ${L > 125 ? 'vlong' : L > 74 ? 'long' : ''}">${esc(q.t)}</div><div class="ans ${cls} ${locked ? 'locked' : ''}">${q.o.map(btn).join('')}</div>${rev && rev.info ? `<div class="q-info">${esc(rev.info)}</div>` : ''}${foot}</div>`); wordy($('.ans', el.dock));
      if (!rev) return ban(null); if (revd === key()) return; revd = key(); reveal(q, rev, I);
    },
    result(fresh) {
      const duel = sc.why === 'duel', pips = id => `<span class="pips">${Array.from({ length: sc.of }, (_, i) => `<i class="${i < sc.tally[id] ? 'y' : ''}"></i>`).join('')}</span>`, ids = duel ? [sc.a, sc.b, ...Object.keys(sc.bets || {})] : Object.keys(sc.tally).sort((a, b) => sc.pts[b] - sc.pts[a]);
      if (fresh) { if (Stage.name !== 'quiz') studio('Results', '#8b4dff', duel ? [sc.a, sc.b] : null); quizTune(); const top = Math.max(...ids.map(i => sc.pts[i] || 0)), W = duel ? [sc.win] : ids.filter(i => sc.pts[i] === top && top > 0); for (const id of W) if (id) { Stage.mood(id, 'dance', 4); const a = Stage.actor(id); if (a) Stage.FX.confetti(a.pos.x, a.pos.y + 2.4, a.pos.z, 26); } sfx(W.includes(room.me) ? 'fanfare' : 'coin'); if (duel && sc.win) vox('yay', P(sc.win).char); }
      const t = duel ? sc.dbl ? 'All three right!' : sc.win ? `${verb(sc.win, 'win', 'wins')}!` : "It's a draw!" : sc.x2 ? 'Secret Menu results' : 'Feast results', s = duel ? sc.dbl ? sc.card ? `${poss(sc.a)} next roll is doubled!` : `Double move for ${mine(sc.a) ? 'you' : nm(sc.a)}!` : sc.win ? '' : 'One space each. How polite.' : '';
      ban({ t, s }); dock(`<div class="panel up"><div class="rows ${ids.length > 4 ? 'wide2' : ''} scroll">${ids.map((id, i) => row(id, { i, mid: sc.tally[id] != null ? pips(id) : `<span class="sc bt">bet on ${nm(sc.bets[id])}</span>`, pt: sc.pts[id] || 0 })).join('')}</div></div>`);
    },
    risk(fresh) {
      if (fresh) { board(cams().close(sc.p)); zoneTune(); } if (!mine(sc.p)) { ban({ t: 'Risk it?' }); return dock(waitbar(sc.p, `<b>${nm(sc.p)}</b> is feeling brave`)); } ban({ t: 'How brave are you?' });
      dock(`<div class="panel up"><div class="t-head"><h3>One question, just for you</h3>${clockBar()}</div><div class="picks risk">${[['Easy', 1, 1, '#2fc25a', 1], ['Medium', 3, 2, '#ff8a1f', 2], ['Hard', 5, 3, '#ff3b4e', 3]].map(([n, w, l, c, d], i) => `<button class="pick" data-do="ans" data-k="d" data-v="${d}" data-num="1" style="--c:${c}" ${i ? '' : 'data-main'}><span>${n}</span><b>+${w}</b><small>wrong: back ${l}</small></button>`).join('')}</div></div>`);
    },

    guess(fresh) {
      const q = sc.q, I = sc.who.includes(room.me), rev = sc.rev, done = I && (sc.got[room.me] || (picked && picked.id === sc.id)); if (fresh) { studio('Closest Wins!', '#ff8a1f', null); quizTune(); tick5 = -1; revd = ''; Bank.remember([q.id]); G = { id: sc.id, n: snap(q, (q.min + q.max) / 2), hold: 0 }; for (const id of sc.who) Stage.mood(id, 'think', 0); }
      const fmt = n => num(q, n), unit = q.unit ? ` <small>${esc(q.unit)}</small>` : ''; if (!rev) {
        ban(null); return dock(`<div class="panel ${fresh ? 'up' : ''}"><div class="q-top"><span class="q-topic" style="--c:#ff8a1f">🎯 Closest guess wins</span>${clockBar()}</div><div class="q-text ${q.t.length > 74 ? 'long' : ''}">${esc(q.t)}</div><div class="guess-n" id="gn">${fmt(picked && picked.id === sc.id ? picked.v : G.n)}${unit}</div>${I && !done ? `<div class="slide"><button class="b white" data-do="nudge" data-v="-1" data-quiet="1" aria-label="Less">−</button><input type="range" data-slide="guess" min="0" max="1000" value="${Math.round((G.n - q.min) / (q.max - q.min) * 1000)}" style="--f:${(G.n - q.min) / (q.max - q.min) * 100}%;--sc:#ff8a1f;--thumb:url(${face(P(room.me).char)})" aria-label="Your guess"><button class="b white" data-do="nudge" data-v="1" data-quiet="1" aria-label="More">+</button></div><button class="b green wide" data-do="lock" data-main>Lock it in</button>` : `<p class="q-wait">${I ? waiting() : 'Watching'}<span class="dots"></span></p>`}</div>`);
      }
      const v = Object.values(rev.pick).concat(rev.a), lo = Math.min(...v), hi = Math.max(...v), pad = (hi - lo) * .06 || 1, X = n => (n - lo + pad) / (hi - lo + pad * 2) * 100; ban({ t: rev.rank.length ? `${verb(rev.rank[0], 'win', 'wins')}!` : 'Nobody guessed!' });
      dock(`<div class="panel qcard"><div class="q-text ${q.t.length > 74 ? 'long' : ''}">${esc(q.t)}</div><div class="ruler">${rev.rank.slice().reverse().map(id => `<div style="left:${X(rev.pick[id])}%;z-index:${mine(id) ? 2 : 1}">${mug(P(id))}</div>`).join('')}<div class="true" style="left:${X(rev.a)}%"><b>${fmt(rev.a)}</b></div></div><div class="rows ${rev.rank.length > 3 ? 'duo' : ''} scroll">${rev.rank.map((id, i) => row(id, { i, pl: i + 1, mid: `<span class="sc">${fmt(rev.pick[id])}</span>`, pt: (sc.pts || {})[id] || 0 })).join('')}</div>${rev.info ? `<div class="q-info">${esc(rev.info)}</div>` : ''}</div>`);
      if (revd !== key()) { revd = key(); sfx('drum', { v: .5 }); setTimeout(() => { if (sc && sc.rev === rev) { sfx(rev.rank[0] === room.me ? 'fanfare' : 'coin'); } }, 550); rev.rank.forEach((id, i) => { if ((sc.pts || {})[id]) { Stage.mood(id, i ? 'happy' : 'dance', 4); if (!i) Stage.feed(id); } else Stage.mood(id, 'sad', 2.4); }); }
    },

    wheel(fresh) {
      const I = mine(sc.p); if (fresh) { zoneTune(); board(cams().close(sc.p, .5)); wheel = null; if (I) { sfx('ping'); UI.buzz(40); } ban({ t: 'Wheel of Misfortune' }); }
      dock(`<div class="panel up"><div class="wheel-box"${I && sc.res == null ? ' data-do="spin" data-quiet="1"' : ''}><canvas width="680" height="680"></canvas>${I && sc.res == null ? '<button class="b" data-do="spin" data-main>Spin!</button>' : ''}</div><p class="ctr">${sc.res != null ? 'Round and round it goes...' : I ? 'Give it a good spin' : `<b>${nm(sc.p)}</b> is about to spin<span class="dots"></span>`}</p></div>`);
      const cv = $('canvas', el.dock); if (!wheel || wheel.cv !== cv) { const old = wheel; wheel = { cv, a: old ? old.a : U.rand() * 6, last: 0, img: drawWheel(sc.opts) }; paintWheel(); } if (sc.res != null && wheel.to == null) { const seg = U.TAU / 8, want = -Math.PI / 2 - (sc.res + .5) * seg + (seedOf(sc.id)() - .5) * seg * .7, from = wheel.a % U.TAU; let d = (want - from) % U.TAU; if (d < 0) d += U.TAU; wheel.from = from; wheel.to = from + d + U.TAU * 6; vox('ooh', P(sc.p).char, { v: .6 }); }
    },
    wheelgot(fresh) { if (!fresh) return; const w = Rules.WHEEL[sc.w]; board(cams().close(sc.p)); dock(''); sfx({ burp: 'rumble', poison: 'sad', queue: 'flush', party: 'fanfare' }[sc.w] || 'coin'); ban({ big: 1, pic: pic(w.pic), t: esc(w.name), s: told(w, sc.p) }); },

    event(fresh) { if (!fresh) return; zoneTune(); board(cams().group(everyone())); dock(''); sfx('fanfare'); const o = { mini: ['gamepad', 'Mini-game!', 'Everybody plays at the same time.', Rules.prizes(S.players.length, S.special, S.teams)], guess: ['star', 'Closest Wins!', 'The answer is a number, and nobody knows it. Everybody guesses.', S.players.length > 2 ? 'Nearest moves 3, second nearest 1.' : 'Nearest moves 2.'], feast: ['cloche', 'Quiz Feast!', sc.p ? `Three questions for everyone. ${verb(sc.p, 'are', 'is')} last, so ${mine(sc.p) ? 'you pick' : nm(sc.p) + ' picks'} the topic.` : '', 'Move 1 space for every right answer.'] }[sc.ev]; ban({ big: 1, pic: pic(o[0]), tag: `End of round ${sc.round}: everybody plays`, c: '#18c48f', t: o[1], s: `${o[2]}<span class="wins">${o[3]}</span>` }); },

    mini(fresh) {
      const g = MiniList[sc.g], I = sc.who.includes(room.me); if (fresh) { Mini.prepare(sc.g, S.players); late = sc.st === 'go'; prog = null; }
      if (sc.st === 'how') {
        if (Guide.trying) return panels();
        if (fresh) { zoneTune(); sfx('fanfare', { v: .7 }); board(cams().group(everyone())); Stage.clearDice(); } ban(null); const me = room.me && P(room.me), foe = S.players.find(p => p !== me) || me;
        return dock(`<div class="panel up howcard"><div class="go-n">${esc(g.name)}</div><div class="demo"><span class="pics">${Guide.pics(sc.g, (me || foe).char, foe.char)}</span>${Guide.show(sc.g)}</div><p class="hw">${esc(g.how)}</p><p class="ky">${Guide.howTo(sc.g)}</p>${g.twist ? `<p class="tw">${esc(g.twist)}</p>` : ''}${g.view === '3d' ? '' : '<p class="tall">Turn your phone upright for this one: it gets a lot bigger.</p>'}<p class="facts"><b>${esc(g.goal)}</b> ${sc.secs} seconds. ${esc(Rules.prizes(S.players.length, S.special, S.teams))}</p><div class="ready">${sc.who.map(id => `<img class="${sc.got[id] ? 'y' : ''}" alt="${nm(id)}" src="${face(P(id).char)}" style="--c:${color(P(id))}">`).join('')}</div>${!I ? '' : sc.got[room.me] || (picked && picked.id === sc.id) ? `<p class="q-wait">${waiting()}<span class="dots"></span></p>` : `<div class="two"><button class="b white" data-do="tryit">${tried === sc.id ? 'Another go' : 'Practise'}</button><button class="b green throb" data-do="ready" data-main>Ready!</button></div>`}</div>`);
      }
      if (Guide.trying) Guide.stop(); panels(); if (Mini.cur && Mini.cur.sid === sc.id) return; if (sc.q) Bank.remember(sc.q.ids); document.body.classList.add('in-mini'); el.pausebtn.classList.remove('hide'); UI.closeSheet(); UI.noBubbles(); Stage.clearDice(); const id = sc.id, l = Sound.Tunes.sets; UI.music(l.game[sc.g] || seedOf(sc.id).pick(l.mini), 1, true);
      Mini.play({ sc, me: room.me, players: S.players.map(p => ({ id: p.id, name: p.name, char: p.char, color: color(p), bot: p.bot })), clock: clk, send: a => { if (room) room.answer(id, a); }, host: el.mini, touch: touch() }).sid = id; UI.layout();
    },
    minidone(fresh) {
      const g = MiniList[sc.g], show = () => { if (g.view !== '3d' || !Mini.cur) { if (Mini.cur) Mini.cur.stop(); document.body.classList.remove('in-mini'); el.pausebtn.classList.add('hide'); studio(g.name, '#18a878', null); for (const id of sc.rank) Stage.mood(id, sc.place[id] === 1 ? 'dance' : 'tired', 6); } document.body.classList.add('mini-over'); const top = sc.rank.filter(id => sc.place[id] === 1); sfx(top.includes(room.me) ? 'fanfare' : 'cheer', { v: .8 }); if (top[0]) vox('yay', P(top[0]).char, { v: .8 }); panel(); };
      const panel = () => { const top = sc.rank.filter(id => sc.place[id] === 1), u = g.unit; ban(null); dock(`<div class="panel up"><h2 class="won">${top.length > 1 ? "It's a tie!" : `${verb(top[0], 'win', 'wins')}!`}</h2><div class="rows ${sc.rank.length > 4 ? 'wide2' : ''} scroll">${sc.rank.map((id, i) => row(id, { i, pl: sc.place[id], mid: `<span class="sc">${Math.round(sc.score[id] * 10) / 10}${u === '%' ? '%' : ' ' + esc(u)}</span>`, pt: sc.pts[id] || 0 })).join('')}</div></div>`); nextBar(); };
      if (!fresh) { if (document.body.classList.contains('mini-over')) panel(); return; } let d = 0; dock(''); if (Mini.cur && Mini.cur.sid) { Mini.cur.scores(sc.score); d = Mini.cur.result(sc); } UI.music('lobby', 1.05); if (d) { const id = sc.id; timers.push(setTimeout(() => { if (sc && sc.id === id && gone !== id) show(); }, d)); } else show();
    },

    // ---- 2018 Anna ----
    grab(fresh) { if (!fresh) return; endMini(); panels(); UI.noBubbles(); Stage.clearDice(); if (clk() - sc.t0 > 1500) return UI.veil(true); board(); Lair.grab(sc.p, sc.again); },
    lair(fresh) {
      const I = mine(sc.p), them = I ? 'you' : nm(sc.p), again = sc.say > 1, show = () => { ruled = sc.id; rules(); nextBar(); };
      const rules = () => { ban(null); dock(`<div class="panel up evil"><h2>The evil lair of 2018 Anna</h2><div class="steps">${[['<b class="die">5</b>', 'Five questions', `All five right and ${I ? 'you have' : them + ' has'} beaten her.${sc.eat ? ' She is so hungry now that she even eats two of the wrong answers.' : again && sc.full ? ' They are easier this time, because she is full of planets.' : ''}`], [`<b class="die bad">-${Rules.BOSS.back}</b>`, 'One wrong answer', `She puts mustard on ${them} and throws ${I ? 'you' : 'them'} back ${Rules.BOSS.back} spaces.`], [`<b class="die ok">+1</b>`, I || !room.me ? 'The others play too' : 'You play too', S.players.length > 2 || I ? 'Everybody else gets 1 space for each right answer.' : 'You get 1 space for each right answer.']].map(([i, t, x]) => `<div>${i}<p><b>${t}</b>${x}</p></div>`).join('')}</div></div>`); };
      if (!fresh) { if (ruled === sc.id) rules(); return; } den(); ban(null); dock(''); const fight = () => { UI.music('mars', 1); UI.foe(sc.of, sc.of); }; if (clk() - sc.t0 > 4000) { Lair.calm(); fight(); return show(); } UI.foe(); if (Sound.ready) Sound.stop(.6);
      Lair.arrive(again); if (!again) later(700, () => sfx('crickets', { v: .5 })); later(again ? 1900 : 3150, fight); later(again ? 2700 : 4300, show);
    },
    beaten(fresh) { if (!fresh) return; den(); ban(null); dock(''); UI.foe(0, Rules.BOSS.of); if (clk() - sc.t0 > 4000) return; Lair.beaten(); later(6200, () => ban({ t: `${verb(sc.p, 'beat', 'beat')} 2018 Anna!`, s: `All ${Rules.BOSS.of} right! She did not see that coming.` })); },
    thrown(fresh) { if (!fresh) return; den(); ban(null); dock(''); if (clk() - sc.t0 < 2500) Lair.thrown(sc.again, sc.say); },
    in(fresh) { if (!fresh) return; board(cams().follow(sc.p)); zoneTune(); dock(''); sfx('cheer'); vox('yay', P(sc.p).char); ban({ t: `${verb(sc.p, 'are', 'is')} at the feast!`, s: S.teams ? `The rest of the team only ${S.players.filter(p => p.team === P(sc.p).team && !p.done).length > 1 ? 'have' : 'has'} to get there. No more Anna!` : '' }); },
    gag(fresh) { if (!fresh) return; if (clk() - sc.t0 > 1500) return; if (Mini.cur) endMini(); panels(); UI.noBubbles(); Stage.clearDice(); const who = sc.p ? P(sc.p).name : '', line = sc.line == null ? who : Lines.gag[sc.line % Lines.gag.length].replace('{N}', who); if (sc.kind && Stage.name !== 'board') Stage.show('board'); Stage.gag({ p: sc.p, kind: sc.kind, sh: sc.sh, who: sc.who, look: sc.look }, line); },

    over(fresh) {
      const O = S.over, W = S.players.filter(p => p.team === O.team), won = W.some(p => mine(p.id)); if (fresh) { endMini(); el.hud.classList.add('off-top'); Stage.show('feast'); Stage.set.win = W.map(p => p.id); Stage.seats(true); for (const p of S.players) Stage.mood(p.id, W.includes(p) ? 'dance' : 'sad', W.includes(p) ? 999 : 5); dock(''); UI.music(won || !room.me || !S.players.find(p => mine(p.id)) ? 'victory' : 'lose', 1, true); sfx('fanfare'); setTimeout(() => sfx('cheer'), 700); if (Sound.ready) vox('yay', W[0].char); }
      const who = S.teams ? (won ? 'You win!' : `${Room.TEAM[O.team].name} wins!`) : `${verb(O.rank[0], 'win', 'wins')}!`; ban({ t: who, s: S.teams ? `A mountain of junk food for ${won ? 'you lot' : names(W.map(p => p.id))}` : won ? 'All that junk food is yours. Eat it before it gets cold.' : `${nm(O.rank[0])} gets all the junk food. You get the wrapper.` });
      const show = () => dock(`<div class="panel up"><div class="rows scroll">${O.rank.map((id, i) => { const p = P(id), a = O.awards[id]; return `<div class="row ${W.includes(p) ? 'win' : mine(id) ? 'me' : ''}" style="--c:${color(p)};animation-delay:${i * .1}s"><span class="pl">${i + 1}</span>${mug(p, W.includes(p) ? 'happy' : 'sad')}<span class="nm">${esc(p.name)}<span class="award"><b>${esc(a.n)}</b> ${esc(a.t)}${a.v ? ` (${a.v})` : ''}</span></span><span class="sc">${p.done ? 'Home!' : S.board.n - p.pos + ' to go'}</span></div>`; }).join('')}</div><div style="padding:14px 4px 0">${room.host ? '<button class="b big green wide throb" data-do="again" data-main>Play again</button>' : `<p class="ctr">Waiting for <b>${esc((room.L.players.find(p => p.id === room.L.host) || {}).name || 'the host')}</b> to go again<span class="dots"></span></p>`}</div></div>`); if (fresh) later(3800, show); else if (el.dock.firstChild) show();
    }
  };
  let ruled = 0;
  const told = (t, id) => mine(id) || !t.them ? esc(t.text) : esc(t.them).replace('{N}', nm(id)).replace('{S}', esc(UI.possess(P(id).name)));   // "You pick the topic" or "Kev picks the topic"
  const lonely = () => !!room.me && !S.players.some(p => !p.bot && p.online && !mine(p.id));   // just me and the computers
  const row = (id, o) => { const p = P(id), n = o.pt; return `<div class="row ${mine(id) ? 'me' : ''}" style="--c:${color(p)};animation-delay:${(o.i || 0) * .08}s">${o.pl ? `<span class="pl">${o.pl}</span>` : ''}${mug(p, n > 0 ? 'happy' : n < 0 ? 'sad' : 'idle')}<span class="nm">${esc(p.name)}</span>${o.mid || ''}<span class="pt ${n < 0 ? 'neg' : n ? '' : 'zero'}">${n > 0 ? '+' + n : n < 0 ? '−' + -n : '0'}</span></div>`; };

  // ---- the answer is... ------------------------------------------------------------------------------------------------
  const YES = ['Correct!', 'Spot on!', 'Get in!', 'Tasty!', 'Bang on!'], NO = ['Nope!', 'Wrong!', 'Oh dear!', 'Not today!', 'Bad luck!'];
  function reveal(q, rev, I) {
    const r = seedOf(sc.id), ok = I && rev.pick[room.me] === rev.a, pts = sc.pts || {}, my = pts[room.me] || 0; for (const id of sc.who) { const y = rev.pick[id] === rev.a, a = Stage.actor(id); if (!a) continue; if (y) { Stage.mood(id, 'happy', 2.4); setTimeout(() => { if (on && Stage.name === 'quiz') Stage.feed(id); }, 150 + r() * 350); } else if (sc.who.length < 5 && r.chance(sc.mode === 'risk' ? 1 : .45)) setTimeout(() => { if (on && Stage.name === 'quiz') Stage.pie(id); }, 250 + r() * 400); else Stage.mood(id, 'sad', 2.4); }
    if (I) { sfx(ok ? 'right' : 'wrong'); UI.buzz(ok ? 30 : [60, 50, 60]); } else sfx(sc.who.some(id => rev.pick[id] === rev.a) ? 'right' : 'wrong', { v: .7 }); const none = I && rev.pick[room.me] < 0;
    if (sc.mode === 'boss') { const y = rev.pick[sc.p] === rev.a, left = sc.of - sc.n + (y ? 0 : 1), me = mine(sc.p); UI.foe(left, sc.of); Lair.answer(y, left); ban({ t: y ? (left ? 'Right!' : 'All five!') : 'Wrong!', s: [me ? '' : I ? (ok ? `You got it ${y ? 'too' : 'right'}: +1 space for you` : none ? 'You were too slow' : 'You got it wrong') : '', y ? (left ? `${left} more to go` : '') : `${verb(sc.p, 'are', 'is')} in trouble now`].filter(Boolean).join('. ') }); return; }
    if (sc.mode === 'risk') { const n = pts[sc.p] || 0; ban({ t: n > 0 ? 'It paid off!' : 'Oh dear!', s: `${verb(sc.p, 'go', 'goes')} ${n > 0 ? 'forward' : 'back'} ${plural(Math.abs(n), 'space')}` }); if (n) setTimeout(() => UI.plus(sc && sc.p, n), 300); return; }
    if (!I) return ban({ t: rev.pick[sc.a] === rev.a ? (rev.pick[sc.b] === rev.a ? 'Both right!' : `${nm(sc.a)} scores!`) : rev.pick[sc.b] === rev.a ? `${nm(sc.b)} scores!` : 'Both wrong!' }); ban({ t: ok ? r.pick(YES) : none ? 'Too slow!' : r.pick(NO), s: my ? `You move ${plural(my, 'space')}` : ok && rev.first === room.me && sc.who.length > 2 ? 'And you were the quickest' : '' });
    if (sc.mode === 'bite') setTimeout(() => { if (sc && sc.rev === rev) for (const id in pts) UI.plus(id, pts[id]); }, 500);
  }

  // ---- the wheel ----------------------------------------------------------------------------------------------------------
  function drawWheel(opts) {
    const c = document.createElement('canvas'); c.width = c.height = 680; const g = c.getContext('2d'), R = 322, s = U.TAU / 8; g.translate(340, 340); opts.forEach((id, i) => { const w = Rules.WHEEL[id]; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R, i * s, (i + 1) * s); g.closePath(); g.fillStyle = w.c; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 7; g.stroke(); g.save(); g.rotate((i + .5) * s); const im = Sprites.food(w.pic); g.save(); g.translate(R * .8, 0); g.rotate(Math.PI / 2); g.drawImage(im, -46, -46, 92, 92); g.restore(); g.textAlign = 'right'; g.textBaseline = 'middle'; let z = 30; const ws = w.name.split(' '), h = Math.ceil(ws.length / 2), ls = w.name.length > 11 && ws.length > 1 ? [ws.slice(0, h).join(' '), ws.slice(h).join(' ')] : [w.name]; do { g.font = `${z}px 'Titan One','Arial Black',sans-serif`; z -= 1; } while (z > 14 && Math.max(...ls.map(l => g.measureText(l).width)) > 130); g.lineJoin = 'round'; g.lineWidth = 7; g.strokeStyle = 'rgba(58,16,48,.55)'; g.fillStyle = '#fff'; ls.forEach((l, k) => { const y = (k - (ls.length - 1) / 2) * (z + 5); g.strokeText(l, R * .665, y + 1); g.fillText(l, R * .665, y); }); g.restore(); }); return c;
  }
  function paintWheel() { const w = wheel, g = w.cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 680, 680); g.translate(340, 340); g.beginPath(); g.arc(0, 0, 336, 0, U.TAU); g.fillStyle = '#3a1030'; g.fill(); g.rotate(w.a); g.drawImage(w.img, -340, -340); g.rotate(-w.a); for (let i = 0; i < 16; i++) { const a = i / 16 * U.TAU; g.beginPath(); g.arc(Math.cos(a) * 327, Math.sin(a) * 327, 8, 0, U.TAU); g.fillStyle = (i + Math.floor(performance.now() / 260)) % 2 ? '#ffe14a' : '#fff'; g.fill(); } g.beginPath(); g.arc(0, 0, 50, 0, U.TAU); g.fillStyle = '#fff'; g.fill(); g.beginPath(); g.arc(0, 0, 38, 0, U.TAU); g.fillStyle = '#ff3b4e'; g.fill(); }
  function spin() { const w = wheel; if (!w || !w.cv.isConnected) return; if (w.to != null) { const t = clamp((clk() - sc.spun) / 4000), a = lerp(w.from, w.to, 1 - Math.pow(1 - t, 3.4)), s = Math.floor(a / (U.TAU / 8)); if (s !== w.last && t < 1) { if (performance.now() - (w.tk || 0) > 45) { sfx('tick', { v: .6 }); w.tk = performance.now(); } w.last = s; } w.a = a; if (t >= 1 && !w.done) { w.done = 1; sfx('clang'); } } else w.a += .003; paintWheel(); }

  // ---- closest guess ----------------------------------------------------------------------------------------------------------
  const snap = (q, n) => { const s = q.step || 1, d = String(s).includes('.') ? String(s).split('.')[1].length : 0; return clamp(+(Math.round(n / s) * s).toFixed(d), q.min, q.max); }, num = (q, n) => q.year ? String(n) : Number(n).toLocaleString('en-GB', { maximumFractionDigits: 2 });
  function setGuess(n) { const q = sc.q, e = $('#gn', el.dock), i = $('[data-slide]', el.dock); G.n = snap(q, n); if (e) e.innerHTML = num(q, G.n) + (q.unit ? ` <small>${esc(q.unit)}</small>` : ''); if (i) { const f = (G.n - q.min) / (q.max - q.min); i.style.setProperty('--f', f * 100 + '%'); if (document.activeElement !== i || G.hold) i.value = Math.round(f * 1000); } }
  const slide = (i, v) => { if (sc && sc.k === 'guess' && G) { G.hold = 0; const q = sc.q; setGuess(q.min + v / 1000 * (q.max - q.min)); } };

  // ==== taps ====================================================================================================================
  const A = UI.acts, send = (a, v) => { if (!sc || !room.me) return; picked = { id: sc.id, v }; room.answer(sc.id, a); redraw(); };
  A.roll = v => { if (sc.k !== 'turn' || (picked && picked.id === sc.id)) return; send({ roll: v }, v); dock(''); Stage.actor(sc.m) && Stage.actor(sc.m).person.bump(1.4); }; A.card = c => { card = c; redraw(); }; A.cardback = () => { card = null; redraw(); }; A.usecard = (v, b, e) => { if (e) e.stopPropagation(); const c = v || card; if (!c || !sc || sc.k !== 'turn' || !sc.use.includes(c) || (picked && picked.id === sc.id)) return; card = null; send({ card: c }, c); dock(''); };
  A.ans = (v, b) => { const k = b.dataset.k; send({ [k]: b.dataset.num ? +v : v }, v); if (sc.k !== 'bet') dock(''); }; A.topic = (v, b) => { send({ t: v, s: b.dataset.s || undefined }, v); dock(''); }; A.menut = v => { menuT = v; redraw(); }; A.menuback = () => { menuT = null; redraw(); }; A.sub = v => { send({ t: menuT, s: v || undefined }, menuT); dock(''); };
  A.pick = v => { if (!sc || sc.k !== 'quiz' || sc.rev || (picked && picked.id === sc.id) || !sc.who.includes(room.me)) return; sfx('pick'); UI.buzz(15); send({ i: +v }, +v); };
  A.nudge = v => { G.hold = 1; const q = sc.q, big = (q.max - q.min) / (q.step || 1) > 400 ? 1 : 1; setGuess(G.n + v * (q.step || 1) * big); sfx('tick', { v: .5 }); }; A.lock = () => { sfx('pick'); send({ n: G.n }, G.n); }; A.spin = () => { sfx('whoosh'); send({ pow: Math.random() }, 1); };
  A.ready = () => { if (sc.k !== 'mini' || (seen === key() && performance.now() - seenAt < 450)) return; sfx('pop'); picked = { id: sc.id, v: 1 }; room.answer(sc.id, { ready: 1 }); redraw(); }; A.again = () => room.again();
  A.know = () => { if (!sc || sc.k !== 'intro' || !room.me) return; knows = S.board.seed; skipped = key(); sentAt = performance.now(); room.answer(sc.id, { skip: 1 }); redraw(); };
  // A practice go, while everybody is still reading. Only you can see it, and nothing counts.
  let tried = 0; A.tryit = () => {
    if (!sc || sc.k !== 'mini' || sc.st !== 'how' || !room.me || Guide.trying) return; const id = tried = sc.id, l = Sound.Tunes.sets; panels(); UI.closeSheet(); Stage.clearDice(); UI.music(l.game[sc.g] || seedOf(id).pick(l.mini), 1, true);
    if (sc.tq) Bank.remember(sc.tq.ids); Guide.practise(sc.g, { me: room.me, q: sc.tq, key: id, players: S.players.map(p => ({ id: p.id, name: p.name, char: p.char, color: color(p) })), done() { if (!on || !sc || sc.id !== id || sc.st !== 'how') return; board(cams().group(everyone())); zoneTune(); draw(false); } }); UI.layout();
  };
  A.emo = () => el.emo.classList.toggle('open'); A.em = v => { room.emote(v); }; A.go = () => room.pause(false);
  // Not in the first moment: a tap meant for the last screen should not wipe away the next one before anybody has seen it.
  const canSkip = (ms = 450) => !!(sc && S && room && room.me && !S.paused && $('button.next', el.dock) && seen === key() && performance.now() - seenAt > (sc.k === 'minidone' ? Math.max(ms, 1300) : ms));
  A.skip = () => { if (!canSkip()) return; const k = skipped = key(); sentAt = performance.now(); room.answer(sc.id, { skip: 1 }); nextBar(); setTimeout(() => { if (on && sc && key() === k) nextBar(); }, 2700); };
  // A tap anywhere that is not a button does the same.
  const tap = () => { if (!canSkip(900)) return; sfx('click', { v: .8 }); A.skip(); };
  A.peek = () => { if (sc && sc.k === 'quiz' && !sc.rev) room.answer(sc.id, { skip: 1 }); };
  const EM = { f: 'fart', b: 'burp', l: 'laugh', d: 'dance', c: 'cry', e: 'eat' };
  function keys(e) {
    if (!on || e.ctrlKey || e.metaKey || e.altKey || el.modal.classList.contains('on') || el.cover.classList.contains('on') || /INPUT|TEXTAREA/.test((e.target || {}).tagName) && e.target.type !== 'range') return; if (Mini.cur && Mini.cur.state !== 'over') return; const k = e.key.toLowerCase();
    if (sc && sc.k === 'quiz' && !sc.rev && sc.who.includes(room.me) && !(picked && picked.id === sc.id)) { const i = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k), b = i >= 0 && $$('.an', el.dock)[i]; if (b && !b.disabled) { e.preventDefault(); b.click(); return; } }
    if (/^[1-8]$/.test(k)) { const b = $$('.pick:not(:disabled), .dice .b', el.dock)[+k - 1]; if (b) { b.click(); return; } } if (k === ' ' || k === 'enter') { if (e.repeat) return e.preventDefault(); const b = $('[data-main]:not(:disabled)', el.dock); if (e.target && e.target.tagName === 'BUTTON' && e.target !== document.body && el.dock.contains(e.target)) return; e.preventDefault(); if (b) b.click(); else A.skip(); return; } if (EM[k] && !e.repeat) room.emote(EM[k]);
  }

  // ==== the state arrives ================================================================================================================
  function begin(r) {
    end(); room = r; on = true; sc = null; gone = 0; skipped = ''; picked = null; revd = ''; UI.cover(''); el.hud.classList.remove('off-top'); el.track._n = ''; el.emo.classList.remove('hide'); el.pausebtn.classList.add('hide'); UI.tagsFrom(tags); UI.frames.add(frame); addEventListener('keydown', keys); Stage.me = r.me;
  }
  function endMini() { Guide.stop(); if (Mini.cur) Mini.cur.stop(); document.body.classList.remove('in-mini', 'mini-over'); el.pausebtn.classList.add('hide'); el.mini.innerHTML = ''; }
  function end() { on = false; UI.frames.delete(frame); removeEventListener('keydown', keys); timers.forEach(clearTimeout); timers = []; if (el.mini) endMini(); if (Stage.gagging) Stage.endGag(); if (el.foe) { UI.foe(); UI.veil(false); } UI.tagsFrom(null); sc = null; S = null; if (el.cover) UI.cover(''); }
  function state(s) {
    S = s; const x = s.scene, fresh = !!x && (!sc || sc.id !== x.id); if (fresh) { timers.forEach(clearTimeout); timers = []; el.ban._h = null; el.dock._h = null; gone = 0; if (sc && Mini.cur && x.k !== 'minidone' && !(x.k === 'mini' && Mini.cur.sid === x.id)) endMini(); if (x.k !== 'minidone') document.body.classList.remove('mini-over'); if (x.k !== 'gag' && Stage.gagging) Stage.endGag(); } sc = x; if (fresh && !inLair()) { UI.foe(); if (x.k !== 'grab') UI.veil(false); }
    Stage.me = room.me; Stage.board(s.board); cast(); Stage.sync(s.players); if (Stage.world) Stage.setTraps(s.traps); bake(); track(); pause(); if (!sc) return; el.hud.classList.toggle('off-top', sc.k === 'over'); if (gone === sc.id) return; draw(fresh);
  }
  function draw(fresh) { const f = V[sc.k]; if (sc.k === 'mini' && fresh) { seen = key(); seenAt = performance.now(); } try { if (f) f(!!fresh); nextBar(); } catch (e) { console.error(e); } }
  const redraw = () => { if (sc && gone !== sc.id) draw(false); };
  // Somebody needs the toilet.
  function pause() {
    const p = S.paused; if (Mini.cur) Mini.cur.pause(!!(p || room.hold)); if (!p) { if (el.cover.dataset.p) { el.cover.dataset.p = ''; UI.cover(''); } return; } el.cover.dataset.p = 1; const off = S.players.filter(q => !q.bot && !q.online);
    UI.cover(p === 'back' ? `<img alt="" src="${pic('burger')}"><h2>Welcome back!</h2><p>${off.length ? `Waiting for ${names(off.map(q => q.id))} to come back${room.L.code ? ` with code <b>${esc(room.L.code)}</b>` : ''}.` : 'Everybody is here.'}</p><button class="b green wide" data-do="go">${off.length ? 'Start without them' : 'Carry on'}</button>` : `<img alt="" src="${pic('toilet')}"><h2>Toilet break</h2><p>${mine(p) ? 'Take your time. Wash your hands.' : `<b>${nm(p)}</b> needs a minute.`}</p><button class="b green wide" data-do="go">Carry on</button>`);
  }

  // ---- one-off effects ------------------------------------------------------------------------------------------------------------------------
  function clear() { if (!sc || gone === sc.id) return; gone = sc.id; panels(); nextBar(); if (Mini.cur) endMini(); document.body.classList.remove('mini-over'); }
  function fx(f) {
    if (!S || !on) return; switch (f.k) {
      case 'move': { const t = performance.now(), n = f.to - f.from, w = sc && sc.k === 'walk'; if (!w || f.how !== 'walk') clear(); if (t - moverAt > 260) movers = []; moverAt = t; movers.push(f.p); const p = P(f.p); if (p) p.pos = f.to; zoneTune(); Stage.play(f); if (!w || f.p !== sc.p) watchMovers(); if (!w && f.how === 'walk') setTimeout(() => UI.plus(f.p, n), 90); else if (n < 0) setTimeout(() => UI.plus(f.p, n), f.how === 'drop' ? 1300 : 90); if (f.how === 'drop') { UI.foe(); ban({ t: 'Thrown out!', s: `${verb(f.p, 'fall', 'falls')} back ${plural(-n, 'space')}` }); } return; }
      case 'swap': clear(); board(); Stage.play(f); { const a = P(f.a), b = P(f.b); if (a && b) { a.pos = f.pa; b.pos = f.pb; } } return;
      case 'trap': ban({ big: 1, pic: pic('bananaSkin'), t: 'Splat!', s: `${verb(f.p, 'found', 'found')} ${mine(f.by) ? 'your' : esc(UI.possess(P(f.by).name))} banana skin` }); Stage.play(f); return;
      case 'shield': board(cams().close(f.p)); ban({ big: 1, pic: pic('shield'), t: 'Blubber Shield!', s: `It bounced right off ${mine(f.p) ? 'your' : esc(UI.possess(P(f.p).name))} belly` }); Stage.play(f); return;
      case 'blast': clear(); board(f.self ? cams().follow(f.p) : cams().group(everyone().includes(f.p) ? everyone() : [f.p])); Stage.play(f); return;
      case 'loo': if (!f.quiet) ban({ big: 1, pic: pic('toilet'), t: 'Uh oh...', s: `${poss(f.p)} next roll can only be 1 to 3` }); Stage.play(f); return;
      case 'refill': dock(''); board(cams().group(everyone())); ban({ big: 1, pic: pic('snackbox'), t: 'Powers for all!', s: 'Already got three? Then move 1 instead.' }); S.players.forEach((p, i) => setTimeout(() => sfx('card', { v: .7 }), i * 130)); return;
      case 'snatch': ban({ big: 1, pic: pic('hand'), t: f.n ? 'Yoink!' : 'Nothing to steal!', s: f.n ? `${verb(f.p, 'pinched', 'pinched')} ${plural(f.n, 'power')}` : '' }); sfx(f.n ? 'card' : 'aww'); return;
      case 'say': UI.bubble(f.p, f.t || Lines.anna.mustard.after[f.goo % Lines.anna.mustard.after.length], f.goo == null ? undefined : 2.4); return;
      default: Stage.play(f);
    }
  }
  // Counting down the spaces while someone waddles.
  function step(a, i) { if (on && sc && sc.k === 'walk' && a.id === sc.p && gone !== sc.id) { const n = sc.n - i; el.ban._h = null; ban({ n: Math.max(1, n) }); } }
  function onProg(p) { if (!sc || !Mini.cur || Mini.cur.sid !== p.s) return; if (late && room.me && p.v[room.me] > 0 && Mini.cur.m.score === 0 && Mini.cur.t < 90) { late = false; Mini.cur.m.set(p.v[room.me]); } prog = p; Mini.cur.scores(p.v); if (Mini.cur.m.left < 6 && !prog.fast) Sound.speed(1.14); }

  // ---- every frame ---------------------------------------------------------------------------------------------------------------------------------
  function frame() {
    if (!on || !sc) return; if (sc.k === 'wheel') spin(); const u = $('.clock u', el.dock); if (!u || !sc.end) return; const left = sc.end - clk(), k = clamp(left / sc.dur), hot = left < 5000; if (sc.calm) u.parentNode.classList.toggle('calm', left > sc.dur); u.style.transform = `scaleX(${k.toFixed(3)})`; u.parentNode.classList.toggle('hot', hot);
    const me = room.me && sc.who.includes(room.me) && !sc.got[room.me] && !(picked && picked.id === sc.id); if (hot && me && left > 0 && !S.paused) { const s = Math.ceil(left / 1000); if (s !== tick5) { tick5 = s; sfx(s % 2 ? 'tick' : 'tock', { v: .8 }); } } else if (!hot) tick5 = -1; if (me && sc.k === 'turn' && clk() - sc.t0 > 22000 && nagged !== sc.id) { nagged = sc.id; sfx('ping'); UI.buzz(80); const b = $('[data-main]', el.dock); if (b) b.classList.add('throb'); }
  }
  return { begin, end, state, fx, step, slide, tap, refit, prog: onProg, wait() { UI.cover(`<img alt="" src="${pic('burger')}"><h2>Laying the table<span class="dots"></span></h2>`); }, inset: () => !el.ban.firstChild ? null : Stage.name === 'lair' ? { t: el.ban.offsetHeight + 2 } : el.ban.classList.contains('low') ? { b: el.ban.offsetHeight + (UI.side() ? 30 : 4) } : UI.short() ? big && el.ban.classList.contains('full') ? { l: innerWidth * .46 } : null : big ? { t: Math.max(0, el.ban.offsetHeight - 10) } : null, get scene() { return sc; }, get S() { return S; } };
})();
