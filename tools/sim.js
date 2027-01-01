// Plays thousands of whole games at top speed to check nothing gets stuck and to tune the length.
// usage: node tools/sim.js [games] [players] [length] [real people, the rest are computers] [pace]
//        KNOW=.85,.62,.42 = how often a real person gets an easy, a medium and a hard question right (that is the normal setting)
//        node tools/sim.js teams [games] = who wins when the teams are not the same size
global.U = require('../js/util.js'); global.Rules = require('../js/rules.js'); const Engine = require('../js/engine.js'), Minis = require('../js/games/list.js');
const DICE = { baz: [0, 0, 4, 5, 6, 6], nana: [3, 3, 3, 4, 4, 4], chonk: [1, 1, 1, 6, 6, 6], derek: [1, 3, 3, 3, 5, 6], kev: [2, 2, 2, 2, 5, 8], pud: [0, 3, 3, 3, 5, 7], gordo: [2, 3, 3, 4, 4, 5], king: [0, 0, 0, 7, 7, 7] }, MOVE = { baz: 'roll', nana: 'waddle', chonk: 'belly', derek: 'bounce', kev: 'bounce', pud: 'roll', gordo: 'waddle', king: 'belly' }, ids = Object.keys(DICE);
Engine.diceOf = c => DICE[c]; Engine.moveOf = c => MOVE[c];
let qn = 0; const topics = Array.from({ length: 18 }, (_, i) => ({ id: 't' + i, subs: [{ id: 'a' }, { id: 'b' }] }));
const bank = { topics: () => topics, draw: o => ({ id: ++qn, t: 'x'.repeat(60), o: ['aaaaaaaa', 'bbbbbbbb', 'cccccccc', 'dddddddd'], c: o.r.int(0, 3), topic: o.t || 't1', sub: 'a', d: o.d }), pack: () => ({ l: [['x']], ids: [++qn] }), guess: r => ({ id: ++qn, t: 'How many?', a: r.int(10, 90), min: 0, max: 100, step: 1 }) };
const KNOW = (process.env.KNOW || '.85,.62,.42').split(',').map(Number);
async function play({ n = 3, len = 'meal', humans = 1, real = n, pace = 'tap', skill = 50, teams = null, size, seed, skills, know = KNOW, diff = 'mixed' }) {
  const players = Array.from({ length: n }, (_, i) => ({ id: 'p' + i, name: 'P' + i, char: ids[(i + (seed || 0)) % 8], bot: true, skill: skills ? skills[i] : skill, team: teams ? teams[i] : i }));
  const E = new Engine({ players, settings: { mode: teams ? 'teams' : 'ffa', length: len, diff, topics: null, timer: 'normal', pace }, bank, minis: Minis, size, seed: seed ? seed * 7919 : undefined }); E.stepping = 1; const q0 = qn;
  // Real people take longer than computers. A screen of words stays until the slowest of them has read it and tapped.
  if (humans) {
    const r = E.rng, me = p => +p.id.slice(1) < real, think = E.think.bind(E), bt = E.botTime.bind(E), ask = E.ask.bind(E); E.think = p => me(p) ? r.range(3000, 7000) : think(p); E.botTime = (p, q) => me(p) ? r.range(4500, 12000) : Math.min(bt(p, q), 9000);
    E.ask = (w, s, o) => { if (o.think && s.k !== 'quiz' && s.k !== 'guess') { const t = o.think; o = Object.assign({}, o, { think: p => me(p) ? r.range(2800, 7000) : t(p) }); } if (s.k === 'guess') { const t = o.think; o = Object.assign({}, o, { think: p => me(p) ? r.range(6000, 15000) : t(p) }); } return ask(w, s, o); };
    const bq = E.botQuiz.bind(E); E.botQuiz = (p, q, cut) => { if (!me(p)) return bq(p, q, cut); const k = know[q.d - 1], ok = cut && cut.length ? k + (1 - k) * .4 : k; return { i: r.chance(ok) ? q.c : (q.c + 1) % q.o.length }; };
    E.read = n => { const auto = E.pace.read; let ms = 0; for (let i = 0; i < real; i++) ms = Math.max(ms, 800 + n * r.range(14, 50)); return E.sleep(auto ? Math.min(ms, Rules.reading(n) * auto) : ms); };
  }
  const jokes = {}, played = [], show = E.scene.bind(E), boss = { visits: 0, asked: 0, first: 0 }; E.scene = x => { if (x.k === 'lair') { boss.visits++; if (!boss.first) boss.first = E.now / 60000; } if (x.k === 'quiz' && x.mode === 'boss') boss.asked++; if (x.k === 'gag') { const k = x.kind || 'sign'; jokes[k] = (jokes[k] || 0) + 1; } if (x.k === 'mini') played.push(x.g); return show(x); };
  let done = false; E.run().then(() => done = true, e => { console.error('CRASH', e); process.exit(1); });
  let guard = 0; while (!done) { await null; await null; await null; for (let i = 0; i < 6; i++) await null; if (done) break; const t = E.nextAt(); if (t === Infinity) { await new Promise(r => setImmediate(r)); if (E.nextAt() === Infinity && !done) { console.error('STUCK in', JSON.stringify(E.S.scene).slice(0, 400)); process.exit(1); } continue; } E.tick(Math.max(0, t - E.now)); if (++guard > 400000) { console.error('ENDLESS', E.S.round, E.S.players.map(p => p.pos)); process.exit(1); } }
  return { mins: E.now / 60000, rounds: E.S.round, win: E.S.over.team, rank: E.S.over.rank, n: E.S.board.n, qs: qn - q0, S: E.S, jokes, played, boss };
}
module.exports = { play };
if (require.main === module) (async () => {
  if (process.argv[2] === 'teams') {
    const G = +process.argv[3] || 600; for (const [what, teams] of [['1 v 2', [0, 1, 1]], ['1 v 3', [0, 1, 1, 1]], ['2 v 2', [0, 0, 1, 1]], ['2 v 3', [0, 0, 1, 1, 1]], ['1 v 1 v 2', [0, 1, 2, 2]], ['2 v 2 v 2', [0, 0, 1, 1, 2, 2]]]) { const r = [], w = {}; for (let i = 0; i < G; i++) { const x = await play({ n: teams.length, teams, seed: i + 1 }); r.push(x); w[x.win] = (w[x.win] || 0) + 1; } const m = r.map(x => x.mins).sort((a, b) => a - b); console.log(what.padEnd(10), 'wins', [...new Set(teams)].map(t => `team ${t}: ${((w[t] || 0) / G * 100).toFixed(0)}%`).join(', '), `| ${m[G >> 1].toFixed(0)} min (${m[Math.floor(G * .1)].toFixed(0)}..${m[Math.floor(G * .9)].toFixed(0)}), visits to Anna ${(r.reduce((a, x) => a + x.boss.visits, 0) / G).toFixed(1)}`); } return;
  }
  const [, , G = 300, P, L, H, S] = process.argv; const q = (a, p) => a.slice().sort((x, y) => x - y)[Math.floor(a.length * p)];
  for (const n of P ? [+P] : [2, 3, 4, 5, 6, 8]) for (const len of L ? [L] : ['snack', 'meal', 'feast']) { const r = []; for (let i = 0; i < +G; i++) r.push(await play({ n, len, seed: i + 1, real: H ? Math.min(+H, n) : n, pace: S || 'tap' })); const m = r.map(x => x.mins); console.log(`${n} players ${len.padEnd(5)} board ${r[0].n}: ${q(m, .5).toFixed(1)} min (10%..90%: ${q(m, .1).toFixed(1)}..${q(m, .9).toFixed(1)}), rounds ${q(r.map(x => x.rounds), .5)}, questions ${q(r.map(x => x.qs), .5)}, jokes per game: ${['shout', 'chant', 'stare', 'sign', 'face'].map(k => `${k} ${(r.reduce((a, x) => a + (x.jokes[k] || 0), 0) / r.length).toFixed(1)}`).join(', ')}, mini-games ${(r.reduce((a, x) => a + x.played.length, 0) / r.length).toFixed(1)}, visits to Anna ${(r.reduce((a, x) => a + x.boss.visits, 0) / r.length).toFixed(1)} (10%..90%: ${q(r.map(x => x.boss.visits), .1)}..${q(r.map(x => x.boss.visits), .9)}), from the first one to the end ${q(r.map(x => x.mins - x.boss.first), .5).toFixed(1)} min`); }
})();
