// Checks that nobody is ever rushed: screens with words on them wait for a tap, but one person who has wandered off cannot stop the party.
// usage: node tools/pace.js
global.U = require('../js/util.js'); global.Rules = require('../js/rules.js'); const Engine = require('../js/engine.js'), Minis = require('../js/games/list.js');
let qn = 0; const topics = Array.from({ length: 12 }, (_, i) => ({ id: 't' + i, subs: [{ id: 'a' }, { id: 'b' }] }));
const bank = { topics: () => topics, draw: o => ({ id: ++qn, t: 'x'.repeat(60), o: ['aaaaaaaa', 'bbbbbbbb', 'cccccccc', 'dddddddd'], c: o.r.int(0, 3), topic: o.t || 't1', sub: 'a', d: o.d, info: 'y'.repeat(50) }), pack: () => ({ l: [['x']], ids: [++qn] }), guess: r => ({ id: ++qn, t: 'How many?', a: r.int(10, 90), min: 0, max: 100, step: 1 }) };
const quiet = async () => { for (let i = 0; i < 40; i++) await null; };
let bad = 0, seed = 1; const ok = (c, what) => { if (!c) bad++; console.log((c ? '  ok    ' : '  WRONG ') + what); };

// people: how many are real. The rest are computers.
function game(real, total, set = {}) {
  const players = Array.from({ length: total }, (_, i) => ({ id: 'p' + i, name: 'P' + i, char: 'baz', bot: i >= real, skill: 50, team: i }));
  const E = new Engine({ players, settings: Object.assign({ mode: 'ffa', length: 'snack', diff: 'mixed', topics: null, timer: 'normal', pace: 'tap' }, set), bank, minis: Minis, seed: seed++ * 101 }); E.stepping = 1; E.over = false; E.run().then(() => { E.over = true; }); return E;
}
// Let the game's clock run for so long, or until something is true.
async function run(E, ms, until) { const end = E.now + ms; await quiet(); for (let i = 0; i < 2e5; i++) { if (E.over || (until && until())) return true; const t = E.nextAt(); if (t > end) { E.now = end; return !until; } E.tick(Math.max(0, t - E.now)); await quiet(); } throw new Error('endless'); }
const sc = E => E.S.scene, waiting = E => !!(E.reader && sc(E).wait), tap = (E, i) => E.answer('p' + i, sc(E).id, sc(E).k === 'mini' ? { ready: 1 } : { skip: 1 });
// Real people who answer everything sensibly, and tap when told to.
function person(E, i, o = {}) {
  const id = 'p' + i, s = sc(E), p = E.P(id); if (!s) return; if (waiting(E)) { if (!o.notap && !s.ok[id]) tap(E, i); return; }
  const c = E.cur; if (c && c.who.includes(id) && !(id in c.ans)) E.answer(id, s.id, c.brain(p)); if (E.miniCur && s.k === 'mini' && s.st === 'go' && !E.miniCur.fin[id] && E.now > s.start) E.answer(id, s.id, { v: 1, fin: 1 });
}
async function play(E, who, until, o) { for (let i = 0; i < 16000; i++) { await quiet(); if (E.over || until()) return !E.over || until(); for (const w of who) person(E, w, o); await run(E, 250); } return false; }

(async () => {
  console.log('Playing alone against computers');
  let E = game(1, 3); await run(E, 100); ok(sc(E).k === 'intro' && waiting(E), 'the first screen waits'); await run(E, 20 * 60000); ok(sc(E).k === 'intro' && sc(E).pg === 0, 'and is still there twenty minutes later');
  tap(E, 0); await quiet(); ok(sc(E).pg === 1, 'one tap brings the next one straight away'); await run(E, 60000); for (const n of [2, 3, 4]) { tap(E, 0); await quiet(); if (sc(E).pg !== n) break; } ok(sc(E).pg === 4, 'five screens at the start, one at a time'); tap(E, 0); await run(E, 50); ok(sc(E).k !== 'intro', 'and then the game starts');
  let kinds = new Set(), clocks = new Set(), early = [], n = 0, lastId = 0, t = 0;
  const done = await play(E, [0], () => { const s = sc(E); if (s.id !== lastId) { lastId = s.id; n++; } if (waiting(E)) kinds.add(s.k + (s.k === 'quiz' ? '-answer' : '')); if (E.cur && E.cur.who.includes('p0')) (s.end ? clocks : kinds).add(s.end ? s.k : s.k + ' (no clock)'); return E.over; }); ok(E.over, `a whole game gets to the end (${n} screens)`);
  ok(![...clocks].some(k => !/^(quiz|guess)$/.test(k)), 'only questions have a clock: ' + [...clocks].join(', ')); console.log('        waited for a tap on: ' + [...kinds].join(', '));
  for (let k = 0; k < 6; k++) { E = game(1, 2 + k % 3); await play(E, [0], () => { const s = sc(E); for (const x of ['land', 'gotcard', 'played', 'topic', 'versus', 'result', 'wheelgot', 'minidone', 'event', 'gate', 'in', 'out']) if (s.k === x && !waiting(E) && !(s.k === 'played' && s.p === 'p0') && !(s.k === 'versus' && s.a !== 'p0' && s.b !== 'p0') && !s.ok) early.push(x); return E.over; }); } ok(!early.length, 'every screen with words on it waits (unless you have only just read it: your own card, or a duel you have bet on)' + (early.length ? ': not ' + [...new Set(early)].join(', ') : ''));

  console.log('Three friends');
  E = game(3, 3); await run(E, 100); await run(E, 10 * 60000); ok(sc(E).pg === 0 && waiting(E), 'nobody taps: nothing happens, for as long as it takes');
  tap(E, 0); await quiet(); ok(sc(E).pg === 0 && sc(E).ok.p0 && !sc(E).ok.p1, 'one has tapped: it waits for the other two, and the screen knows who'); await run(E, 15000); ok(sc(E).pg === 0, 'still waiting 15 seconds later'); tap(E, 1); tap(E, 2); await quiet(); ok(sc(E).pg === 1, 'all three have tapped: on we go at once');
  tap(E, 0); tap(E, 0); tap(E, 0); await quiet(); ok(sc(E).pg === 1, 'one person tapping three times does not count as three people');
  t = E.now; await run(E, 60000, () => sc(E).pg === 2); ok(sc(E).pg === 2 && Math.abs(E.now - t - 30000) < 50, `two of them have wandered off: the game carries on after ${Math.round((E.now - t) / 1000)} seconds`);
  tap(E, 0); t = E.now; await run(E, 60000, () => sc(E).k !== 'intro'); ok(E.now - t > 25000, 'they get a second chance'); await play(E, [0], () => waiting(E) && !!sc(E).ok.p0); t = E.now; { const id = sc(E).id; await run(E, 60000, () => sc(E).id !== id || !waiting(E)); } ok(E.now - t < 16000, `after that nobody waits half a minute for them any more (${((E.now - t) / 1000).toFixed(1)} s)`);
  await play(E, [0], () => waiting(E)); tap(E, 1); await quiet(); ok(!E.away(E.P('p1')) && E.away(E.P('p2')), 'one tap and they are back in the game'); ok(await play(E, [0], () => E.over), 'and the one who stayed can finish the game');

  console.log('Dropping out and coming back');
  E = game(3, 3); await run(E, 100); tap(E, 0); tap(E, 1); await quiet(); ok(sc(E).pg === 0, 'waiting for the third'); E.setOnline('p2', false); await quiet(); ok(sc(E).pg === 1, 'their phone dies: straight on without them'); E.setOnline('p2', true); tap(E, 0); tap(E, 1); await run(E, 5000); ok(sc(E).pg === 1, 'they come back: we wait for them again'); tap(E, 2); await quiet(); ok(sc(E).pg === 2, 'and they can tap');
  tap(E, 0); tap(E, 2); await quiet(); E.replace('p1', { bot: true, name: 'Kev' }); await quiet(); ok(sc(E).k !== 'intro' || sc(E).pg !== 2, 'swapped for a computer: it does not wait for a computer');
  E = game(2, 2); await run(E, 100); tap(E, 0); E.pause('p1'); tap(E, 1); await quiet(); ok(sc(E).pg === 0, 'a tap during a toilet break does nothing'); E.pause(null); tap(E, 1); await quiet(); ok(sc(E).pg === 1, 'and works again afterwards');

  console.log('When the game is set to move on by itself');
  for (const [pace, lo, hi] of [['slow', 5000, 14000], ['quick', 2000, 8000]]) { E = game(3, 3, { pace }); await run(E, 100); t = E.now; await run(E, 60000, () => sc(E).pg === 1); ok(E.now - t > lo && E.now - t < hi, `${pace}: the first screen stays for ${((E.now - t) / 1000).toFixed(1)} s`); tap(E, 0); tap(E, 1); tap(E, 2); await quiet(); ok(sc(E).pg === 2, `${pace}: tapping still works`); }
  E = game(3, 3); await run(E, 100); tap(E, 0); await run(E, 20000); E.setPace({ pace: 'quick' }); await quiet(); ok(sc(E).pg === 1, 'changing it in the middle of a screen works at once'); E.setPace({ pace: 'tap' }); await run(E, 60000); ok(sc(E).pg === 1, 'and so does changing it back');

  console.log('Questions');
  const ask = async (E, who, o) => { let r = null; await run(E, 50); E.reader = null; E.quiz(bank.draw({ r: E.rng }), who, Object.assign({ mode: 'bite', p: who[0] }, o)).then(x => { r = x; }); await quiet(); return () => r; };
  E = game(1, 2); let r = await ask(E, ['p0', 'p1']), s = sc(E); ok(s.end - E.now >= 20000 && s.dur === 15000, `${Math.round((s.end - E.now) / 1000)} seconds to answer, and the clock stands still for the first ${((s.end - s.dur - E.now) / 1000).toFixed(1)}`);
  await run(E, 200); t = E.now; E.answer('p0', s.id, { i: 0 }); await run(E, 30000, () => r()); ok(E.now - t < 2100, `once you have answered, the computers do not keep you waiting (${((E.now - t) / 1000).toFixed(1)} s)`);
  E = game(1, 3); r = await ask(E, ['p1', 'p2']); t = E.now; await run(E, 60000, () => r()); ok(E.now - t > 5000, `only computers answering: you still get ${((E.now - t) / 1000).toFixed(1)} s to read the question`); r = await ask(E, ['p1', 'p2']); t = E.now; await run(E, 1500); E.answer('p0', sc(E).id, { skip: 1 }); await run(E, 60000, () => r()); ok(E.now - t < 2200, 'or tap to see the answer now');
  E = game(2, 4); r = await ask(E, ['p2', 'p3']); t = E.now; await run(E, 1500); E.answer('p0', sc(E).id, { skip: 1 }); await run(E, 60000, () => r()); ok(E.now - t > 4000, 'with friends looking on, one of them cannot take it away from the others');
  E = game(1, 2, { timer: 'off' }); r = await ask(E, ['p0', 'p1']); await run(E, 30 * 60000); ok(!r() && !sc(E).end, 'no clock, alone: take all day'); E = game(2, 2, { timer: 'off' }); r = await ask(E, ['p0', 'p1']); ok(sc(E).calm && sc(E).end - E.now === 120000, 'no clock, with friends: two minutes at most'); await run(E, 130000); ok(r(), 'and then it moves on'); E = game(1, 2, { timer: 'slow' }); await ask(E, ['p0', 'p1']); ok(sc(E).end - E.now > 32000, `plenty: ${Math.round((sc(E).end - E.now) / 1000)} seconds`);
  E = game(3, 3); await run(E, 100); E.miss.p2 = 2; r = await ask(E, ['p0', 'p1', 'p2']); t = E.now; E.answer('p0', sc(E).id, { i: 0 }); E.answer('p1', sc(E).id, { i: 0 }); await run(E, 60000, () => r()); ok(E.now - t < 6000, `somebody on the loo does not hold up every question (${((E.now - t) / 1000).toFixed(1)} s)`);

  console.log(bad ? `\n${bad} WRONG` : '\nALL GOOD'); process.exit(bad ? 1 : 0);
})().catch(e => { console.error('CRASH', e); process.exit(1); });
