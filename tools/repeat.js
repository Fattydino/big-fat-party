// Plays one evening after another on the same phone and counts questions that come up twice.
// usage: node tools/repeat.js [games] [players] [length] [mode for topics: all | few]
const mem = {}; const Bank = require('./bank.js'); U.store = { get: (k, d) => k in mem ? JSON.parse(JSON.stringify(mem[k])) : d, set: (k, v) => { mem[k] = v; }, del: k => { delete mem[k]; } };
global.Rules = require('../js/rules.js'); const Engine = require('../js/engine.js'), Minis = require('../js/games/list.js'); Engine.diceOf = () => [1, 2, 3, 4, 5, 6]; Engine.moveOf = () => 'roll';
const [, , G = 30, N = 3, LEN = 'meal', T = 'all'] = process.argv, topics = T === 'few' ? ['hero', 'geo', 'film'] : null;
async function play(seed) {
  Bank.begin([Bank.memory()]); const asked = [], ids = [], note = q => { if (q) { asked.push(q.t + (q.pic || '') + '=' + (q.o ? q.o[q.c] : q.a)); ids.push(q.id); } return q; };
  const bank = { topics: on => Bank.topics(on || topics), draw: o => note(Bank.draw(Object.assign({ topics }, o))), guess: r => note(Bank.guessQ(r)), pack: (g, o) => { const p = Bank.pack(g, Object.assign({ topics }, o)); ids.push(...p.ids); if (!o.short) for (const x of p.l) asked.push(g + JSON.stringify(g === 'higher' ? [x[0], x[3].slice().sort()] : x[1].join ? [x[0], x[1].slice().sort()] : x)); return p; } };
  const players = Array.from({ length: +N }, (_, i) => ({ id: 'p' + i, name: 'P' + i, char: 'baz', bot: true, skill: 50, team: i })), E = new Engine({ players, settings: { mode: 'ffa', length: LEN, diff: 'mixed', topics, timer: 'normal' }, bank, minis: Minis, seed });
  E.stepping = 1; let done = false; E.run().then(() => done = true, e => { console.error('CRASH', e); process.exit(1); }); while (!done) { for (let i = 0; i < 9; i++) await null; if (done) break; const t = E.nextAt(); if (t === Infinity) { await new Promise(r => setImmediate(r)); continue; } E.tick(Math.max(0, t - E.now)); }
  Bank.remember(ids); return asked;
}
(async () => {
  const seen = new Map(); let total = 0, again = 0, same = 0, first = 0; const per = [];
  for (let g = 1; g <= +G; g++) { const a = await play(g * 7919), here = new Set(); let r = 0; for (const q of a) { total++; if (here.has(q)) same++; else if (seen.has(q)) { again++; r++; if (process.env.SHOW) console.log('game', g, 'and', seen.get(q), '|', q); if (!first) first = g; } here.add(q); } for (const q of here) seen.set(q, g); per.push(r + '/' + a.length); }
  console.log(`${G} games, ${N} players, ${LEN}, topics ${T}: ${total} questions asked, ${same} twice in one game, ${again} seen in an earlier game${first ? ', first in game ' + first : ''}`); console.log('repeats in each game:', per.join(' '));
})();
