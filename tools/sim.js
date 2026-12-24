// Plays thousands of whole games at top speed to check nothing gets stuck and to tune the length.
// usage: node tools/sim.js [games] [players] [length] [real people, the rest are computers] [pace]
global.U = require('../js/util.js'); global.Rules = require('../js/rules.js'); const Engine = require('../js/engine.js'), Minis = require('../js/games/list.js');
const DICE = { baz: [0, 0, 4, 5, 6, 6], nana: [3, 3, 3, 4, 4, 4], chonk: [1, 1, 1, 6, 6, 6], derek: [1, 3, 3, 3, 5, 6], kev: [2, 2, 2, 2, 5, 8], pud: [0, 3, 3, 3, 5, 7], gordo: [2, 3, 3, 4, 4, 5], king: [0, 0, 0, 7, 7, 7] }, MOVE = { baz: 'roll', nana: 'waddle', chonk: 'belly', derek: 'bounce', kev: 'bounce', pud: 'roll', gordo: 'waddle', king: 'belly' }, ids = Object.keys(DICE);
Engine.diceOf = c => DICE[c]; Engine.moveOf = c => MOVE[c];
let qn = 0; const topics = Array.from({ length: 18 }, (_, i) => ({ id: 't' + i, subs: [{ id: 'a' }, { id: 'b' }] }));
const bank = { topics: () => topics, draw: o => ({ id: ++qn, t: 'x'.repeat(60), o: ['aaaaaaaa', 'bbbbbbbb', 'cccccccc', 'dddddddd'], c: o.r.int(0, 3), topic: o.t || 't1', sub: 'a', d: o.d }), pack: () => ({ l: [['x']], ids: [++qn] }), guess: r => ({ id: ++qn, t: 'How many?', a: r.int(10, 90), min: 0, max: 100, step: 1 }) };
async function play({ n = 3, len = 'meal', humans = 1, real = n, pace = 'tap', skill = 50, teams = null, size, seed, skills }) {
  const players = Array.from({ length: n }, (_, i) => ({ id: 'p' + i, name: 'P' + i, char: ids[(i + (seed || 0)) % 8], bot: true, skill: skills ? skills[i] : skill, team: teams ? teams[i] : i }));
  const E = new Engine({ players, settings: { mode: teams ? 'teams' : 'ffa', length: len, diff: 'mixed', topics: null, timer: 'normal', pace }, bank, minis: Minis, size, seed: seed ? seed * 7919 : undefined }); E.stepping = 1; const q0 = qn;
  // Real people take longer than computers. A screen of words stays until the slowest of them has read it and tapped.
  if (humans) {
    const r = E.rng, me = p => +p.id.slice(1) < real, think = E.think.bind(E), bt = E.botTime.bind(E), ask = E.ask.bind(E); E.think = p => me(p) ? r.range(3000, 7000) : think(p); E.botTime = (p, q) => me(p) ? r.range(4500, 12000) : Math.min(bt(p, q), 9000);
    E.ask = (w, s, o) => { if (o.think && s.k !== 'quiz' && s.k !== 'guess') { const t = o.think; o = Object.assign({}, o, { think: p => me(p) ? r.range(2800, 7000) : t(p) }); } if (s.k === 'guess') { const t = o.think; o = Object.assign({}, o, { think: p => me(p) ? r.range(6000, 15000) : t(p) }); } return ask(w, s, o); };
    E.read = n => { const auto = E.pace.read; let ms = 0; for (let i = 0; i < real; i++) ms = Math.max(ms, 800 + n * r.range(14, 50)); return E.sleep(auto ? Math.min(ms, Rules.reading(n) * auto) : ms); };
  }
  const jokes = {}, played = [], show = E.scene.bind(E); E.scene = x => { if (x.k === 'gag') { const k = x.kind || 'sign'; jokes[k] = (jokes[k] || 0) + 1; } if (x.k === 'mini') played.push(x.g); return show(x); };
  let done = false; E.run().then(() => done = true, e => { console.error('CRASH', e); process.exit(1); });
  let guard = 0; while (!done) { await null; await null; await null; for (let i = 0; i < 6; i++) await null; if (done) break; const t = E.nextAt(); if (t === Infinity) { await new Promise(r => setImmediate(r)); if (E.nextAt() === Infinity && !done) { console.error('STUCK in', JSON.stringify(E.S.scene).slice(0, 400)); process.exit(1); } continue; } E.tick(Math.max(0, t - E.now)); if (++guard > 400000) { console.error('ENDLESS', E.S.round, E.S.players.map(p => p.pos)); process.exit(1); } }
  return { mins: E.now / 60000, rounds: E.S.round, win: E.S.over.team, rank: E.S.over.rank, n: E.S.board.n, qs: qn - q0, S: E.S, jokes, played };
}
module.exports = { play };
if (require.main === module) (async () => {
  const [, , G = 300, P, L, H, S] = process.argv; const q = (a, p) => a.slice().sort((x, y) => x - y)[Math.floor(a.length * p)];
  for (const n of P ? [+P] : [2, 3, 4, 5, 6, 8]) for (const len of L ? [L] : ['snack', 'meal', 'feast']) { const r = []; for (let i = 0; i < +G; i++) r.push(await play({ n, len, seed: i + 1, real: H ? Math.min(+H, n) : n, pace: S || 'tap' })); const m = r.map(x => x.mins); console.log(`${n} players ${len.padEnd(5)} board ${r[0].n}: ${q(m, .5).toFixed(1)} min (10%..90%: ${q(m, .1).toFixed(1)}..${q(m, .9).toFixed(1)}), rounds ${q(r.map(x => x.rounds), .5)}, questions ${q(r.map(x => x.qs), .5)}, jokes per game: ${['shout', 'chant', 'stare', 'sign', 'face'].map(k => `${k} ${(r.reduce((a, x) => a + (x.jokes[k] || 0), 0) / r.length).toFixed(1)}`).join(', ')}, mini-games ${(r.reduce((a, x) => a + x.played.length, 0) / r.length).toFixed(1)}`); }
})();
