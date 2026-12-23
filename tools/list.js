// Prints every question in a topic, short form. usage: node tools/list.js <topic[/sub]> [...]
const B = require('./bank.js'), R = U.rng(3); for (const w of process.argv.slice(2)) { console.log('## ' + w); for (const it of B._.items) if (it.t === w || it.t + '/' + it.s === w) { const q = it.make(R); if (q) console.log(`${it.s} ${it.d} ${q.t} = ${q.a}`); } }
