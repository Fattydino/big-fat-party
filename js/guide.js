/* Explains everything: what each space does, what each power does and how each mini-game works.
   Used by the How to play window, by the pages at the start of a game, and by the game itself, so they always say the same. */
const Guide = (() => {
  const { esc } = U, { $, $$, el, pic, face } = UI, C = Rules.CARDS, K = Rules.KINDS;

  // ---- spaces ------------------------------------------------------------------------------------
  const SP = { quiz: ['#2f9dff'], feast: ['#9b4dff', 'cloche'], duel: ['#ff3347', 'forkknife'], mini: ['#18c48f', 'gamepad'], boost: ['#8fc91a', 'fart'], slip: ['#8a5a34', 'bananaSkin'], card: ['#ffb800', 'snackbox'], wheel: ['#ff6fc3', 'wheel'], loo: ['#5cc4f5', 'toilet'], risk: ['#ff8a1f', 'cookie'], finish: ['#ffb800', 'burger'] };
  const ORDER = ['quiz', 'feast', 'duel', 'mini', 'card', 'risk', 'wheel', 'boost', 'slip', 'loo'];
  const color = t => (SP[t] || SP.quiz)[0], spaceName = t => t === 'finish' ? 'The feast' : Rules.SPACES[t].name;
  const spot = t => { const s = SP[t] || SP.quiz; return `<i class="sp" style="--c:${s[0]}">${s[1] ? `<img alt="" src="${pic(s[1])}">` : '?'}</i>`; };
  // What is going on right now decides the small print: how many are playing, and today's special.
  const game = () => { const S = UI.view === 'play' && Play.S, L = UI.room && UI.room.L; return S ? { n: S.players.length, special: S.special, teams: S.teams } : L ? { n: L.players.length, teams: L.set.mode === 'teams' } : {}; };
  const about = t => { const a = Rules.tell(t, game()); return `<em class="who" style="--c:${color(t)}">${esc(a.tag)}</em><span>${esc(a.text)}</span>${a.win ? `<span class="wins">${esc(a.win)}</span>` : ''}`; };
  const got = '<button class="b wide" data-do="close">Got it</button>';
  UI.acts.space = t => UI.sheet(spaceName(t), `<div class="oneof">${spot(t)}<p>${about(t)}</p></div>`, { foot: got });

  // ---- powers ------------------------------------------------------------------------------------
  const kind = c => C[c].kind, chip = c => `<em class="who" style="--c:${K[kind(c)].c}">${K[kind(c)].name}</em>`;
  // One power on one line: picture, name, what it does. end = whatever goes on the right.
  const power = (c, end = '', o = {}) => `<div class="pow ${kind(c)} ${o.cls || ''}" ${o.do ? `data-do="${o.do}" data-v="${c}" role="button" tabindex="0"` : ''}><img alt="" src="${pic(C[c].pic)}"><p><b>${esc(C[c].name)}</b>${esc(C[c].text)}</p>${end}</div>`;
  UI.acts.read = c => UI.sheet(C[c].name, `<div class="oneof"><img alt="" src="${pic(C[c].pic)}"><p>${chip(c)}<span>${esc(C[c].text)}</span><span class="wins">${C[c].auto ? 'Just keep it. It works when somebody attacks you.' : 'Play it on your turn, before you roll.'}</span></p></div>`, { foot: got });

  // ---- mini-games --------------------------------------------------------------------------------
  const MP = { fridge: ['pizza', 'cake', 'drumstick'], race: ['trophy'], bounce: ['pancakes'], pop: ['burger', 'donut', 'pie'], rain: ['burger', 'broccoli', 'donut'], rocket: ['fart', 'burger'], stack: ['burger', 'cheese', 'tomato'], whack: ['broccoli', 'carrot', 'sprout'], pie: ['pie', 'pie'], roll: ['looroll', 'toilet'], memory: ['fries', 'burger', 'soda'], grab: ['kebab', 'salad'], pour: ['mustard', 'pie'], hold: ['toilet'], words: ['menu', 'cookie'], sums: ['menu', 'pizza'], odd: ['donut', 'donutBlue', 'donut'], derby: ['trophy', 'fart'], fact: ['toilet', 'looroll'], higher: ['burger', 'carrot'], order: ['hotdog', 'fries', 'soda'], soup: ['curry', 'forkknife'], map: ['pie', 'pie'], lot: ['menu', 'pizza', 'nugget'], blur: ['cloche'] };
  const touch = () => matchMedia('(pointer: coarse)').matches;
  // A hand that shows you what to do: hammer away, one well-timed tap, hold and let go, drag, swipe down, tap the right thing, or type.
  const HAND = '<svg viewBox="0 0 64 78" aria-hidden="true"><g stroke="#3a1030" stroke-width="4" stroke-linejoin="round"><rect x="20" y="58" width="32" height="17" rx="5" fill="#2f9dff"/><path d="M24 36V11a6.500 6.500 0 0 1 13 0v16c2-4 10-4 10.500 1 3-3 9-1.500 9 4v14c0 9-6 15-15 15H33c-6 0-9-2-12-7L10.500 39c-3-5 4-9.500 8-5.500z" fill="#ffd9b8"/></g></svg>';
  const cap = (t, c = '') => `<kbd class="${c}">${t}</kbd>`;
  function show(id) {
    const g = MiniList[id].move, t = touch(), hand = `<b>${HAND}</b>`, dots = '<u></u>'.repeat(3);
    if (g === 'type') return `<span class="show g-type">${['A', 'B', 'C'].map((x, i) => cap(x, 'k' + i)).join('')}</span>`;
    if (!t && (g === 'mash' || g === 'tap' || g === 'hold')) return `<span class="show g-key g-${g}">${cap('space bar', 'wide')}</span>`;
    if (!t && (g === 'sides' || g === 'drag')) return `<span class="show g-key g-sides">${cap('◀', 'k0')}${cap('▶', 'k1')}</span>`; if (!t && g === 'swipe') return `<span class="show g-key g-mash">${cap('▼')}</span>`;
    if (g === 'sides') return `<span class="show g-sides"><i></i><i></i>${hand}</span>`; if (g === 'pick') return `<span class="show g-pick">${dots}${hand}</span>`; return `<span class="show g-${g}"><i></i>${hand}</span>`;
  }
  const pics = (id, a, b) => (MP[id] ? MP[id].map(f => pic(f)) : [Sprites.fullUrl(a, 'shock'), Sprites.fullUrl(b, 'shock')]).map(u => `<img alt="" src="${u}">`).join('');
  const howTo = id => esc(touch() ? MiniList[id].touch : MiniList[id].keys);

  // ---- the window --------------------------------------------------------------------------------
  const BASICS = [['trophy', 'First to the feast wins', 'It is a race along the path. Whoever gets to the end first wins a ridiculous amount of junk food.'],
    ['burger', 'On your turn', '1. Play a power, if you fancy it.<br>2. Roll. Use the normal dice, or your own special dice.<br>3. Do whatever your space says.'],
    ['cloche', 'Everybody answers', 'When a question comes up you all answer it, even when it is not your turn. Right answers move you forward.'],
    ['gamepad', 'After every round', 'When everybody has had a turn you all play something together: a mini-game, a Quiz Feast, or Closest Wins, where the nearest guess gets the spaces.'],
    ['snackbox', 'Powers', 'You start with one. Land on a Snack Box to get more. You can hold three.'],
    ['anna', 'Beat 2018 Anna', 'At the very end 2018 Anna grabs you and drags you off to her evil lair. She asks five questions. All five right and the feast is yours. One wrong and she squirts mustard on your head and throws you back 5 spaces.'],
    ['pancakes', 'Is somebody on your space?', 'Then you sit on them. It does nothing. It is just funny.'],
    ['toilet', 'Take your time', 'Nothing moves on until everybody has tapped Next. Need a break? Menu, then Toilet break.']];
  const CREDITS = '<p class="dim small" style="margin-top:14px">Some questions come from <a href="https://opentdb.com" target="_blank" rel="noopener">Open Trivia DB</a> (CC BY-SA 4.0) and <a href="https://the-trivia-api.com" target="_blank" rel="noopener">The Trivia API</a> (CC BY-NC 4.0). Flags by <a href="https://github.com/twitter/twemoji" target="_blank" rel="noopener">Twemoji</a> (CC BY 4.0). <a href="CREDITS.txt" target="_blank" rel="noopener">All the credits</a></p>';
  const TABS = {
    basics: ['Basics', () => `<div class="how">${BASICS.map(([i, t, x]) => `<div><img alt="" src="${i === 'anna' ? 'anna.png' + Bank.V : pic(i)}"><p><b>${t}</b>${x}</p></div>`).join('')}</div>${CREDITS}`],
    spaces: ['Spaces', () => `<p class="lead">Every space on the path does something.</p><div class="how sps">${ORDER.map(t => `<div>${spot(t)}<p><b>${esc(spaceName(t))}</b>${about(t)}</p></div>`).join('')}</div>`],
    powers: ['Powers', () => { const me = UI.view === 'play' && Play.S && Play.S.players.find(p => p.id === UI.room.me), mine = me ? me.cards : []; const group = (h, l) => l.length ? `<h3 class="grp">${h}</h3><div class="pows">${l.map(c => power(c)).join('')}</div>` : '', of = k => Object.keys(C).filter(c => kind(c) === k);
      return `<p class="lead">Get powers from Snack Boxes and hold up to three. Play one on your turn, <b>before</b> you roll.</p>${group('Yours right now', mine)}${group('Boosts help you', of('nice'))}${group('Attacks hurt somebody else', of('nasty'))}${group('Quiz powers', of('brainy'))}${group('Protection', of('safe'))}`; }],
    games: ['Mini-games', () => { const g = game(), me = UI.view === 'home' ? UI.char : 'kev', now = UI.view === 'play' && Play.scene && Play.scene.g; const l = Object.keys(MiniList); if (now) l.sort((a, b) => (b === now) - (a === now));
      return `<p class="lead">Everybody plays at the same time. ${esc(Rules.prizes(g.n || 3, g.special, g.teams))}</p><div class="how mgs">${l.map(id => `<div><span class="pics">${pics(id, me, 'baz')}</span><p><b>${esc(MiniList[id].name)}</b>${esc(MiniList[id].how)} ${esc(MiniList[id].twist || '')} <span class="wins">${esc(MiniList[id].goal)}</span>${UI.view !== 'play' && Mini.games[id] ? `<button class="b sm green" data-do="tryout" data-v="${id}">Have a go</button>` : ''}</p></div>`).join('')}</div>`; }]
  };
  // In the middle of a game it opens on whatever is on the screen.
  const here = () => { const k = UI.view === 'play' && Play.scene && Play.scene.k; return /^(turn|aim|num|played|gotcard)$/.test(k) ? 'powers' : /^mini/.test(k) ? 'games' : /^(land|risk|wheel|wheelgot|quiz|topics)$/.test(k) ? 'spaces' : 'basics'; };
  function open(tab) {
    tab = TABS[tab] ? tab : here(); const s = UI.sheet('How to play', '<div class="guide"></div>'); s.classList.add('tall'); $('header', s).insertAdjacentHTML('afterend', `<nav class="tabs">${Object.keys(TABS).map(k => `<button data-do="tab" data-v="${k}">${TABS[k][0]}</button>`).join('')}</nav>`); fill(tab);
  }
  function fill(tab) { const g = $('.guide', el.modal); if (!g) return; g.innerHTML = TABS[tab][1](); g.parentNode.scrollTop = 0; for (const b of $$('.tabs button', el.modal)) b.classList.toggle('on', b.dataset.v === tab); }
  UI.acts.how = v => open(v); UI.acts.tab = fill;

  // ---- a practice go -----------------------------------------------------------------------------
  /* The real mini-game, but shorter, on your own screen only, and nothing counts. It runs on its own clock.
     o: {me, players: [{id, name, char, color}], q: things to ask, key: another go with the same key starts further down the list, done()} */
  const SHORT = { memory: 18, words: 20, pop: 15, fridge: 16, pour: 13, grab: 13, derby: 22, fact: 18, higher: 18, order: 24, soup: 24, map: 22, lot: 22, blur: 18 }; let cur = null, goes = { key: null, n: 0 };
  function practise(id, o) {
    stop(); const G = MiniList[id], secs = Math.min(G.secs, SHORT[id] || 11), seed = U.newSeed(), r = U.rng(seed), all = o.players.map(p => p.id); if (goes.key !== o.key || !o.key) goes = { key: o.key, n: 0 }; else goes.n++; const Q = o.q && o.q.l, at = Q ? Math.ceil(Q.length * .45) * goes.n % Q.length : 0, q = Q ? { l: Q.slice(at).concat(Q.slice(0, at)) } : undefined; let gone = 0, last = performance.now(), held = false;
    const clock = () => { const t = performance.now(); if (!held) gone += t - last; last = t; return gone; };
    const bots = all.filter(p => p !== o.me).map(p => { const b = G.bot(r, r.range(.2, .45), seed), s = typeof b === 'number' ? { score: b } : b; return { p, score: s.score, curve: s.curve || (k => k) }; });
    const run = Mini.play({ sc: { id: 'try', g: id, who: all, seed, secs, start: 2200, q }, me: o.me, players: o.players.map(p => Object.assign({}, p, { bot: p.id !== o.me })), clock, send() {}, host: el.mini, touch: touch() }); run.sid = 'try';
    const pause = run.pause; run.pause = v => { clock(); held = !!v; pause(v); }; const flag = document.createElement('div'); flag.className = 'mg-try'; flag.textContent = 'Just practising'; run.el.appendChild(flag);
    document.body.classList.add('in-mini', 'trying'); el.pausebtn.classList.remove('hide'); UI.noBubbles(); const me = cur = { run, o, over: 0 };
    me.beat = setInterval(() => {
      if (cur !== me) return clearInterval(me.beat); if (Mini.cur !== run) return end(); const k = U.clamp(run.t / secs); if (k > 0 && bots.length) run.scores(Object.fromEntries(bots.map(b => [b.p, Math.round(b.score * k * secs / G.secs / Math.max(.01, k) * b.curve(k) * 10) / 10])));
      if (run.state === 'over' && !me.over) me.over = clock() + 1500; if (me.over && clock() > me.over) end();
    }, 200);
  }
  function stop() { if (!cur) return null; const c = cur; cur = null; clearInterval(c.beat); if (Mini.cur === c.run) Mini.cur.stop(); document.body.classList.remove('in-mini', 'trying'); el.pausebtn.classList.add('hide'); return c; }
  function end() { const c = stop(); if (c && c.o.done) c.o.done(); }
  UI.acts.stoptry = end;

  return { SP, ORDER, color, spot, spaceName, kind, chip, power, pics, show, howTo, open, practise, stop, get trying() { return !!cur; } };
})();
