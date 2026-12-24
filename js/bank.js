/* The question bank. Three kinds of source, one box:
   - lines:  hand-written questions
   - tables: rows of facts that can each be asked in several ways
   - sets:   "which of these is NOT a pasta?"
   Every question has an id made from its wording, and every device remembers the ids it has seen, so nothing comes round twice until the box is empty. */
const Bank = (() => {
  const TOPICS = [], byId = {}, items = [], guesses = [], idx = new Map(); let seen = new Map(), clock = 1, facts = new Set(), inited = false; const raw = { tables: {}, most: {}, sets: [], truths: [], pics: [] };   // the bare facts, for the mini-games in brain.js
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const norm = s => { const n = plain(s); return n || String(s).trim(); }, plain = s => String(s).replace(/(^|[^\p{L}\p{N}])-(?=\d)/gu, '$1minus').toLowerCase().replace(/^(the|a|an) /, '').replace(/[^\p{L}\p{N}]+/gu, '');

  // ---- topics ----------------------------------------------------------
  const topic = (id, name, pic, color, subs, o = {}) => { const t = Object.assign({ id, name, pic, color, subs: subs.map(([i, n]) => ({ id: i, name: n })) }, o); TOPICS.push(t); byId[id] = t; };
  topic('geo', 'Geography', '🌍', '#1fa8e0', [['cap', 'Capital Cities'], ['flag', 'Flags'], ['uk', 'Britain and Ireland'], ['place', 'Famous Places'], ['nature', 'Mountains, Rivers and Seas'], ['world', 'Around the World']]);
  topic('film', 'Films', '🎬', '#e3202f', [['star', 'Actors and Characters'], ['make', 'Behind the Camera'], ['when', 'Guess the Year'], ['mix', 'Film Mixed Bag']]);
  topic('disney', 'Disney and Pixar', '🏰', '#5a7dff', [['who', 'Which Film Are They From?'], ['mix', 'Cartoon Film Mixed Bag']]);
  topic('tv', 'TV', '📺', '#8a3ffc', [['who', 'Which Show Is It?'], ['toon', 'Cartoons'], ['act', 'Who Played Them?'], ['mix', 'TV Mixed Bag']]);
  topic('song', 'Songs', '🎤', '#ff4fa8', [['who', 'Who Sang It?'], ['band', 'Bands'], ['when', 'What Year Was It?'], ['mix', 'Music Mixed Bag']]);
  topic('hist', 'History', '👑', '#c07a2c', [['eng', 'English History'], ['crown', 'Kings and Queens'], ['war', 'Wars and Battles'], ['old', 'Ancient Times'], ['who', 'Famous People'], ['when', 'Dates'], ['world', 'World History']]);
  topic('marvel', 'Marvel', '🦸', '#d4142c', [['name', 'Secret Identities'], ['act', 'Who Played Them?'], ['mcu', 'Marvel Films'], ['bad', 'Marvel Villains'], ['mix', 'Marvel Mixed Bag']]);
  topic('hero', 'DC and Superheroes', '🦇', '#3457e0', [['name', 'Secret Identities'], ['bat', 'Batman'], ['act', 'Who Played Them?'], ['mix', 'Heroes Mixed Bag']]);
  topic('food', 'Food', '🍔', '#ff8a1f', [['dish', 'Dishes of the World'], ['fast', 'Fast Food and Brands'], ['what', 'What Is It Made Of?'], ['sweet', 'Sweets and Puddings'], ['mix', 'Food Mixed Bag']]);
  topic('foot', 'Football', '⚽', '#18b46a', [['club', 'Clubs and Grounds'], ['star', 'Players'], ['cup', 'World Cups'], ['mix', 'Football Mixed Bag']]);
  topic('sport', 'Other Sport', '🏅', '#0f9d8a', [['f1', 'Formula 1'], ['olym', 'Olympics'], ['star', 'Sports Stars'], ['mix', 'Sport Mixed Bag']]);
  topic('sci', 'Science', '🔬', '#4b6bff', [['chem', 'Chemistry'], ['inv', 'Inventions'], ['mix', 'Science Mixed Bag']]);
  topic('space', 'Space', '🚀', '#3a2a8c', [['planet', 'Planets'], ['mix', 'Space Mixed Bag']]);
  topic('body', 'The Human Body', '💪', '#ff7a6b', [['bone', 'Bones'], ['mix', 'Body Mixed Bag']]);
  topic('animal', 'Animals', '🐘', '#7ab51d', [['baby', 'Baby Animals'], ['group', 'Groups of Animals'], ['big', 'Bigger, Faster, Heavier'], ['mix', 'Animal Mixed Bag']]);
  topic('dino', 'Dinosaurs', '🦖', '#5d9c3b', [['mix', 'Dinosaur Mixed Bag']]);
  topic('game', 'Video Games', '🎮', '#00a896', [['who', 'Which Game Is It?'], ['make', 'Who Made It?'], ['mix', 'Gaming Mixed Bag']]);
  topic('brand', 'Brands and Business', '🛍️', '#2a6df4', [['from', 'Where Is It From?'], ['who', 'Who Started It?'], ['slogan', 'Slogans'], ['mix', 'Brands Mixed Bag']]);
  topic('web', 'Internet and Memes', '📱', '#ff2d78', [['mix', 'Internet Mixed Bag']]);
  topic('book', 'Books', '📚', '#a8562a', [['who', 'Who Wrote It?'], ['char', 'Which Book Is It?'], ['mix', 'Books Mixed Bag']]);
  topic('potter', 'Harry Potter', '⚡', '#7a1f2b', [['mix', 'Wizarding Mixed Bag'], ['spell', 'Spells'], ['who', 'Witches and Wizards']]);
  topic('myth', 'Myths and Legends', '🐉', '#7c5cff', [['god', 'Gods'], ['mix', 'Myths Mixed Bag']]);
  topic('word', 'Words', '🔤', '#f2a900', [['mean', 'What Does It Mean?'], ['spell', 'Spelling'], ['ana', 'Food Anagrams'], ['phob', 'Phobias'], ['mix', 'Words Mixed Bag']]);
  topic('lang', 'Languages', '💬', '#19b5c9', [['fr', 'French'], ['es', 'Spanish'], ['it', 'Italian'], ['de', 'German'], ['mix', 'Languages Mixed Bag']]);
  topic('emoji', 'Emoji Puzzles', '🤪', '#ffb01f', [['film', 'Emoji Films'], ['song', 'Emoji Songs'], ['mix', 'Emoji Mixed Bag']]);
  topic('brain', 'Brain Teasers', '🧠', '#e8509a', [['sum', 'Quick Maths'], ['odd', 'Odd One Out'], ['riddle', 'Riddles'], ['next', 'What Comes Next?']]);
  topic('gross', 'Gross and Weird', '💩', '#8a5a34', [['body', 'Bodily Functions'], ['law', 'Weird but True'], ['mix', 'Gross Mixed Bag']]);
  topic('car', 'Cars, Trains and Planes', '🏎️', '#e8442c', [['make', 'Car Makers'], ['mix', 'Transport Mixed Bag']]);
  topic('art', 'Art and Design', '🎨', '#c238b8', [['who', 'Who Painted It?'], ['mix', 'Art Mixed Bag']]);
  topic('celeb', 'Celebrities', '🌟', '#e0a100', [['real', 'Real Names'], ['job', 'What Are They Famous For?'], ['mix', 'Celebrity Mixed Bag']]);
  topic('toy', 'Toys and Childhood', '🧸', '#d2762e', [['mix', 'Childhood Mixed Bag'], ['board', 'Board Games']]);
  topic('true', 'True or False', '🤥', '#4a9c2d', [['mix', 'True or False']]);
  topic('xmas', 'Christmas', '🎄', '#12994a', [['mix', 'Christmas Mixed Bag'], ['song', 'Christmas Songs'], ['film', 'Christmas Films']], { season: 1 });
  topic('gk', 'Pot Luck', '🎲', '#6b7280', [['mix', 'A Bit of Everything']]);

  // ---- filling the box -----------------------------------------------------
  // h is what gets remembered as seen. Two questions about the same fact share it, and k keeps them apart.
  function put(it) { const k = it.k || it.h; if (idx.has(k)) return; idx.set(k, it); items.push(it); }
  /* lines(topic, sub, text): one per line:  difficulty|question|right|wrong|wrong|wrong|extra fact (optional) */
  function lines(t, s, text, o = {}) { for (const l of text.split('\n')) { const p = l.trim(); if (!p) continue; const [d, q, a, b, c, e, info] = p.split('|').map(x => x.trim()); const w = [b, c, e].filter(x => x !== undefined && x !== ''); if (!a || !w.length) continue; put({ h: hash(q + '=' + a), t, s, d: +d || 2, f: norm(a) + norm(q).slice(0, 12), make: () => ({ t: q, a, w, info: info || null, pic: o.pic }) }); } }

  /* truths(text): 1|statement|T or F|the real story. Two options only. */
  function truths(text) { for (const l of text.split('\n')) { const p = l.trim(); if (!p) continue; const [d, q, a, info] = p.split('|').map(x => x.trim()), yes = /^t/i.test(a); raw.truths.push({ h: hash('tf' + q), t: q, a: yes ? 1 : 0, d: +d || 2, info: info || '' }); put({ h: hash('tf' + q), t: 'true', s: 'mix', d: +d || 2, f: 'tf' + norm(q).slice(0, 24), make: () => ({ t: q, a: yes ? 'True' : 'False', w: [yes ? 'False' : 'True'], tf: 1, info: info || null }) }); } }

  /* table(name, columns, rows, forms). A form: { t, s, d, q: 'Text with {column}', a: 'answer column', k: 'column the wrong ones must not share', near: 'column to prefer when picking wrong ones', pic, info, year } */
  function table(name, cols, text, forms) {
    const C = cols.split(' '), rows = text.split('\n').map(l => l.trim()).filter(Boolean).map((l, i) => { const v = l.split('|').map(x => x.trim()), o = { _i: i }; C.forEach((c, j) => { o[c] = v[j] || ''; }); return o; });
    (raw.tables[name] = raw.tables[name] || []).push(...rows); const also = r => r.also ? r.also.split(';').map(norm) : [];   // other answers that are true as well, so never offered as wrong ones
    forms.forEach((f, fi) => {
      const pool = rows.filter(r => r[f.a] && (!f.need || r[f.need]) && (!f.k || r[f.k])); if (pool.length < 5 && !f.year && !f.opts) return;
      const vals = r => String(r[f.k] || '').split(';').map(norm), ans = v => f.first ? v.split(';')[0].trim() : v;
      pool.forEach(r => {
        const qs = Array.isArray(f.q) ? f.q : [f.q], key = name + fi + '/' + norm(r[C[0]]) + (f.k && f.k !== C[0] ? '/' + norm(r[f.k]) : ''), fill = s => s.replace(/\{(\w+)\}/g, (_, c, at) => { let v = ans(String(r[c])); if (at && THE.test(v)) v = 'the ' + v; if (f.lc && at && !f.lc.test(v)) v = v[0].toLowerCase() + v.slice(1); return f.low && at ? v.replace(/^The /, 'the ') : v; }).replace(/^\p{Ll}/u, x => x.toUpperCase()).replace(/(\S*)([?.!] )(\p{Ll})/gu, (m, w, p, c) => p === '. ' && SHORT.test(w) ? m : w + p + c.toUpperCase());
        const nz = f.big ? String : norm, aa = nz(ans(String(r[f.a]))), kk = f.k ? nz(ans(String(r[f.k]))) : ''; if (!f.year && !f.big && !f.loose && aa.length > 3 && (qs.some(q => norm(fill(q)).includes(aa)) || (kk.length > 3 && aa.includes(kk)))) return;   // the answer is in the question
        const same = f.year ? hash('y' + norm(r[C[0]]) + r[f.a]) : 0; if (f.year && +r[f.a] >= 1000) guesses.push(Object.assign({ h: same, t: fill(qs[0]), a: +r[f.a], unit: '', step: 1, info: f.info ? fill(f.info) : null, year: 1, auto: 1, topic: f.t, f: name + r._i }, era(+r[f.a])));
        put({ h: same || hash(key), k: hash(key), tab: name, form: f, row: r, t: f.t, s: f.s, d: f.d ? (typeof f.d === 'number' ? f.d : clampD(+r[f.d] + (f.dd || 0))) : 2, f: name + r._i, make: R => {
          const right = ans(String(r[f.a])), rn = nz(right), rk = norm(r[f.k] || ''), al = also(r), used = new Set([rn]), w = [], inside = (a, b) => a.length > 3 && b.length > 3 && (a.includes(b) || b.includes(a)), from = l => { for (const x of R.shuffle(l)) { if (w.length > 2) return; const v = ans(String(x[f.a])), n = nz(v); if (!n || used.has(n) || (!f.big && inside(n, rn)) || al.includes(n)) continue; if (f.k && x[f.k]) { const xk = norm(x[f.k]); if (also(x).includes(rk) || (!f.big && !f.opts && f.k !== C[0] && inside(xk, rk))) continue; }
            if (f.k) { const mine = vals(r); if (vals(x).some(z => mine.includes(z))) continue; } if (x.grp && x.grp === r.grp) continue; if (String(r[f.a]).split(';').map(nz).includes(n)) continue; used.add(n); w.push(v); } };
          if (f.year) return { t: fill(R.pick(qs)), a: right, w: years(+r[f.a], R, f.year), info: f.info ? fill(f.info) : null, sort: 1, pic: f.pic && fill(f.pic) };
          if (f.opts) { from(f.opts.map(v => ({ [f.a]: v, [f.k || '_']: '\u0000' + v }))); } else { if (f.near) from(pool.filter(x => x !== r && x[f.near] === r[f.near])); from(pool.filter(x => x !== r)); }
          return { t: fill(R.pick(qs)), a: right, w, info: f.info ? fill(f.info) : null, pic: f.pic ? fill(f.pic) : null, big: f.big };
        } });
      });
    });
    return rows;
  }
  const SHORT = /^(Inc|Jr|Sr|Mr|Mrs|Ms|Dr|St|vs|ft|feat|Vol|No|Co|Ltd|\W*\p{L}(\.\p{L})*)$/u;   // a full stop that does not end the sentence
  const era = y => { const [min, max] = y >= 1950 ? [1950, 2026] : y >= 1900 ? [1900, 2000] : y >= 1800 ? [1800, 1950] : y >= 1500 ? [1500, 1900] : [1000, 1600]; return { min, max }; };
  const THE = /^(Netherlands|United States|United Kingdom|Philippines|Czech Republic|Bahamas|Maldives|United Arab Emirates|Dominican Republic|Soviet Union|Gambia|Seychelles|Republic of Ireland|Ivory Coast|Solomon Islands|Democratic Republic of the Congo)$/;
  const cap = v => /^(i[A-Z]|e[A-Z]|a-ha|will\.i|fun\.|adidas|www)/.test(v) ? v : v.replace(/^\p{Ll}/u, x => x.toUpperCase());
  const clampD = d => Math.max(1, Math.min(3, d || 2));
  function years(y, R, step) { const now = 2026, s = new Set([y]), out = []; let g = 0; const k = R.int(0, 3); for (let i = 0; i < 4; i++) { if (i === k) continue; let v = y + (i - k) * step + R.int(-1, 1) * Math.floor(step / 4); while (s.has(v) || v > now) v -= Math.max(1, Math.floor(step / 2)) + (g++ > 20 ? 1 : 0); s.add(v); out.push(String(v)); } return out; }

  /* most(name, {topic..}, 'Question?', rows 'name|number'): pick the biggest (or smallest) of four. */
  function most(name, o, text) {
    const rows = text.split('\n').map(l => l.trim()).filter(Boolean).map(l => { const [n, v] = l.split('|'); return { n: n.trim(), v: parseFloat(v) }; }).sort((a, b) => a.v - b.v), gap = o.gap || 1.15; raw.most[name] = { o, rows }; if (o.only) return; if (o.ask) sizes(name, o, rows);
    (o.low ? ['q', 'low'] : ['q']).forEach(side => { const L = side === 'low' ? rows.slice().reverse() : rows; L.forEach((r, i) => { if (i < 5 || L.slice(0, i).filter(x => side === 'low' ? x.v >= r.v * gap : x.v * gap <= r.v).length < 3) return; put({ h: hash(name + side + norm(r.n)), t: o.t, s: o.s, d: o.d || 2, f: name + r.n, make: R => { const ok = L.slice(0, i).filter(x => side === 'low' ? x.v >= r.v * gap : x.v * gap <= r.v), w = []; for (const x of R.shuffle(ok.slice(-10))) { if (w.length > 2) break; w.push(x.n); } return w.length < 3 ? null : { t: o[side], a: r.n, w, info: o.unit ? `${r.n}: ${fmt(r.v)} ${o.unit}.` : null }; } }); }); });
  }
  // A tidy number near x, going up. The scale is picked from the name, so it never gives the answer away.
  const tidy = x => { const p = Math.pow(10, Math.floor(Math.log10(x))); return [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].map(k => k * p).find(v => v >= x); };
  function sizes(name, o, rows) { for (const r of rows) { if (r.v < (o.from || 2) || r.v > (o.to || 1e9)) continue; const max = tidy(r.v * (1.3 + hash(r.n + name) % 1000 / 1000 * 1.7)); guesses.push({ h: hash('gn' + name + norm(r.n)), t: `${o.ask}: ${r.n}`, a: r.v, min: 0, max, unit: o.per, step: Math.max(max <= 40 ? .5 : 1, tidy(max / 400)), info: null, year: 0, auto: 1, topic: o.t, f: name + r.n }); } }
  const fmt = n => n >= 10000 ? n.toLocaleString('en-GB') : String(n);

  /* set(topic, sub, difficulty, 'a type of pasta', 'members', 'impostors'). Start with ! for your own 'Which of these ...?', or give both questions with // between them. */
  function set(t, s, d, name, yes, no, info) {
    const Y = yes.split(',').map(x => x.trim()).filter(Boolean), N = no.split(',').map(x => x.trim()).filter(Boolean), two = name.split('//'); raw.sets.push({ t, s, d, name, Y, N }); const what = name.replace(/^!/, ''), is = two[1] ? two[0] : name[0] === '!' ? `Which of these ${what}?` : `Which of these is ${what}?`, not = two[1] ? two[1] : name[0] === '!' ? null : `Which of these is NOT ${what}?`;
    if (not) N.forEach(n => put({ h: hash('not' + what + norm(n)), t, s, d, f: 'set' + what + n, make: R => ({ t: not, a: n, w: R.shuffle(Y).slice(0, 3), info: info || null }) }));
    Y.forEach(y => put({ h: hash('is' + what + norm(y)), t, s, d, f: 'set' + what + y, make: R => ({ t: is, a: y, w: R.shuffle(N).slice(0, 3), info: info || null }) }));
  }
  /* gen(topic, sub, difficulty, name, how many, r => ({t, a, w})): made up on the spot, so never the same. */
  function gen(t, s, d, name, n, f) { for (let i = 0; i < n; i++) put({ h: hash(name + i), t, s, d, f: name + i, gen: name, make: R => f(R, d) }); }
  // guess lines:  question|answer|min|max|unit|step|extra fact
  function guess(text, year) { for (const l of text.split('\n')) { const p = l.trim(); if (!p) continue; const [t, a, lo, hi, unit, step, info] = p.split('|').map(x => x.trim()); guesses.push({ h: hash('g' + t), t, a: +a, hand: 1, min: +lo, max: +hi, unit: unit || '', step: +step || 1, info: info || null, year: year ? 1 : 0 }); } }

  // ---- drawing -----------------------------------------------------------------
  const age = h => seen.get(h) || 0;
  function use(h) { seen.set(h, ++clock); }
  /* The best unseen match for {topics, t, s, d}. Falls back a step at a time so there is always a question. */
  function draw({ topics, r = U.rand, t, s, d, exact }) {
    const on = topics && topics.length ? topics : TOPICS.filter(x => !x.season || season()).map(x => x.id), isNew = x => !seen.has(x.h) && !facts.has(x.f) && (!exact || d == null || x.d === d); let T = t;
    // Only go where there is something new left to ask.
    if (!T) { const has = new Set(); for (const x of items) if (!has.has(x.t) && isNew(x)) has.add(x.t); let w = on.filter(x => has.has(x)); if (!w.length) w = on.filter(x => count(x)); T = U.weighted(w.length ? w : TOPICS.map(x => x.id), x => (x === lastT ? .15 : 1) * (x === 'gk' ? .8 : 1) * (byId[x].season ? 1.4 : 1), r); lastT = T; }
    const unseen = x => !seen.has(x.h) && !facts.has(x.f); let pool = items.filter(x => x.t === T && (!s || x.s === s));
    if (pool.length < 4 || (s && !pool.some(unseen))) { const wide = items.filter(x => x.t === T); if (pool.length < 4 || wide.some(unseen)) pool = wide; } if (!pool.length) pool = items;   // a used-up sub-topic borrows from the rest of its topic
    // Mix the sub-topics evenly, or thousands of flags would drown out the good stuff.
    if (!s) { const by = {}, left = {}; for (const x of pool) { (by[x.s] = by[x.s] || []).push(x); if (isNew(x)) left[x.s] = (left[x.s] || 0) + 1; } const some = Object.keys(left), ks = some.length ? some : Object.keys(by); const k = U.weighted(ks, z => Math.min(6, Math.sqrt(some.length ? left[z] : by[z].length)) * (z === lastS ? .35 : 1), r); pool = by[k]; lastS = k; }
    for (let go = 0; go < 60; go++) {
      const lvl = pool.filter(x => d == null || x.d === d), near = lvl.length ? lvl : pool.filter(x => Math.abs(x.d - d) < 2), L = go > 40 || !near.length ? pool : near, fresh = L.filter(unseen), more = fresh.length ? fresh : (exact || go > 20 ? [] : pool.filter(unseen)), pickFrom = more.length ? more : oldest(exact ? L : pool), it = r.pick(pickFrom); if (!it) break;
      let q = null; try { q = it.make(r); } catch (e) { q = null; } if (!q || !q.w || !q.w.length || (q.w.length < 3 && !q.tf)) { use(it.h); continue; }
      use(it.h); facts.add(it.f); if (facts.size > 900) facts = new Set([...facts].slice(300)); let o = r.shuffle([q.a].concat(q.w.slice(0, 3))); if (q.sort) o = o.sort((a, b) => a - b); if (q.tf) o = ['True', 'False'];
      return { id: it.h, t: q.t, o: o.map(v => cap(String(v))), c: o.indexOf(q.a), topic: it.t, sub: it.s, d: it.d, pic: q.pic || null, big: q.big || 0, by: it.by || null, info: q.info || null };
    }
    return { id: 0, t: 'How many burgers are in a double cheeseburger meal for one?', o: ['1', '2', '3', '4'], c: 0, topic: 'food', sub: 'mix', d: 1, info: 'One burger. Two patties. Zero regrets.' };
  }
  // Nothing new left: the ones asked longest ago, and never one from this very game if that can be helped.
  const oldest = l => { const o = l.filter(x => !facts.has(x.f)); return (o.length ? o : l).slice().sort((a, b) => age(a.h) - age(b.h)).slice(0, Math.max(6, l.length >> 3)); };
  let lastT = null, lastS = null;
  function guessQ(r = U.rand, on) {
    if (!guesses.length) return null; const ok = guesses.filter(g => !g.auto || (on && on.length ? on.includes(g.topic) : !byId[g.topic].season || season())), fresh = ok.filter(g => !seen.has(g.h) && !facts.has(g.f)), own = fresh.filter(g => !g.auto), made = fresh.filter(g => g.auto);
    let l = made.length && (!own.length || r() < .42) ? made : own; if (l === made && l.length) { const T = r.pick([...new Set(l.map(g => g.topic + (g.year ? 'y' : 'n')))]); l = l.filter(g => g.topic + (g.year ? 'y' : 'n') === T); } if (!l.length) l = ok.slice().sort((a, b) => age(a.h) - age(b.h)).slice(0, 12);
    const g = r.pick(l); use(g.h); if (g.f) facts.add(g.f); return Object.assign({ id: g.h }, g); }
  const count = (t, s) => { let n = 0; for (const x of items) if (x.t === t && (!s || x.s === s)) n++; return n; };
  const season = () => { const m = new Date().getMonth(); return m === 11 || (m === 0 && new Date().getDate() < 7); };
  // Sub-topics (and topics) with fewer than three new questions left are not offered, unless that would leave too little to choose from.
  const topics = on => {
    const l = on && on.length ? on : TOPICS.filter(x => !x.season || season()).map(x => x.id), n = {}, all = {}; for (const x of items) { const k = x.t + '/' + x.s; all[k] = (all[k] || 0) + 1; all[x.t] = (all[x.t] || 0) + 1; if (!seen.has(x.h) && !facts.has(x.f)) { n[k] = (n[k] || 0) + 1; n[x.t] = (n[x.t] || 0) + 1; } }
    const have = TOPICS.filter(x => l.includes(x.id) && all[x.id]), left = have.filter(x => n[x.id] > 2); return (left.length > 3 || left.length === have.length ? left : have).map(t => ({ id: t.id, name: t.name, pic: t.pic, color: t.color, subs: t.subs.filter(s => all[t.id + '/' + s.id] >= 9 && n[t.id + '/' + s.id] > 2) }));
  };

  // ---- memory: what this device has already been asked ----------------------------------
  const b64 = { to(a) { let s = ''; const b = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); for (let i = 0; i < b.length; i += 4096) s += String.fromCharCode.apply(null, b.subarray(i, i + 4096)); return btoa(s); }, from(s) { const x = atob(s), n = x.length & ~3, b = new Uint8Array(n); for (let i = 0; i < n; i++) b[i] = x.charCodeAt(i); return new Uint32Array(b.buffer); } };
  function remember(ids) { if (!ids.length) return; let l = []; try { l = [...b64.from(U.store.get('seen', ''))]; } catch (e) { l = []; } const s = new Set(l); for (const i of ids) { s.delete(i); s.add(i); } l = [...s].slice(-14000); U.store.set('seen', b64.to(new Uint32Array(l))); }
  const memory = (max = 14000) => { try { const l = b64.from(U.store.get('seen', '')); return b64.to(l.slice(-max)); } catch (e) { return ''; } };
  // Forget nothing: add somebody else's history to ours for this game.
  function merge(s) { try { let k = 0; for (const h of b64.from(s)) { if (!seen.has(h)) { seen.set(h, ++k); } } if (k > clock) clock = k; } catch (e) { /* ignore a bad list */ } }
  function begin(lists = []) { seen = new Map(); clock = 1; facts = new Set(); for (const s of lists) if (s) merge(s); }

  // ---- fresh questions from the internet, when there is one -------------------------------------
  // Open Trivia DB (CC BY-SA 4.0) and The Trivia API (CC BY-NC 4.0). If they are down the game never notices.
  const OT = { 9: ['gk', 'mix'], 10: ['book', 'mix'], 11: ['film', 'mix'], 12: ['song', 'mix'], 14: ['tv', 'mix'], 15: ['game', 'mix'], 17: ['sci', 'mix'], 18: ['sci', 'mix'], 19: ['brain', 'sum'], 20: ['myth', 'mix'], 21: ['sport', 'mix'], 24: ['gk', 'mix'], 25: ['art', 'mix'], 26: ['celeb', 'mix'], 13: ['song', 'mix'], 16: ['toy', 'board'], 22: ['geo', 'world'], 23: ['hist', 'world'], 27: ['animal', 'mix'], 28: ['car', 'mix'], 29: ['hero', 'mix'], 30: ['gk', 'mix'], 32: ['tv', 'toon'] };
  const TA = { music: ['song', 'mix'], sport_and_leisure: ['sport', 'mix'], film_and_tv: ['film', 'mix'], arts_and_literature: ['book', 'mix'], history: ['hist', 'world'], society_and_culture: ['gk', 'mix'], science: ['sci', 'mix'], geography: ['geo', 'world'], food_and_drink: ['food', 'mix'], general_knowledge: ['gk', 'mix'] };
  const D = { easy: 1, medium: 2, hard: 3 }, okText = s => s && s.length < 170 && !/<|>/.test(s);
  function addLive(t, s, d, q, a, w, by) { if (!okText(q) || !a || !w || w.length < 3 || [a, ...w].some(x => !x || x.length > 60) || new Set([a, ...w].map(norm)).size < 4) return 0; const h = hash(q + '=' + a), old = idx.size; put({ h, t, s, d, f: norm(a) + norm(q).slice(0, 12), by, make: () => ({ t: q, a, w }) }); return idx.size - old; }
  async function live(onAdd) {
    if (typeof window !== 'undefined' && window.claude) return 0;   // Claude pages can't reach other websites
    const get = async u => { const c = new AbortController(), k = setTimeout(() => c.abort(), 9000); try { const r = await fetch(u, { signal: c.signal, credentials: 'omit', referrerPolicy: 'no-referrer' }); return r.ok ? await r.json() : null; } catch (e) { return null; } finally { clearTimeout(k); } }; let n = 0;
    const a = await get('https://the-trivia-api.com/v2/questions?limit=50&types=text_choice'); if (Array.isArray(a)) for (const q of a) { const m = TA[q.category] || ['gk', 'mix']; n += addLive(m[0], m[1], D[q.difficulty] || 2, q.question && q.question.text, q.correctAnswer, q.incorrectAnswers, 'The Trivia API'); }
    if (n && onAdd) onAdd(n); const dec = s => { try { return decodeURIComponent(s); } catch (e) { return ''; } };
    for (let i = 0; i < 4; i++) { if (i) await U.wait(5400); const b = await get('https://opentdb.com/api.php?amount=50&type=multiple&encode=url3986'); if (!b || !Array.isArray(b.results)) break; let k = 0; for (const q of b.results) { const c = dec(q.category), id = +Object.keys(OTN).find(x => OTN[x] === c) || 9, m = OT[id] || ['gk', 'mix']; k += addLive(m[0], m[1], D[dec(q.difficulty)] || 2, dec(q.question), dec(q.correct_answer), (q.incorrect_answers || []).map(dec), 'Open Trivia DB'); } n += k; if (k && onAdd) onAdd(n); }
    return n;
  }
  const OTN = { 9: 'General Knowledge', 10: 'Entertainment: Books', 11: 'Entertainment: Film', 12: 'Entertainment: Music', 14: 'Entertainment: Television', 15: 'Entertainment: Video Games', 17: 'Science & Nature', 18: 'Science: Computers', 13: 'Entertainment: Musicals & Theatres', 16: 'Entertainment: Board Games', 24: 'Politics', 25: 'Art', 26: 'Celebrities', 20: 'Mythology', 21: 'Sports', 22: 'Geography', 23: 'History', 27: 'Animals', 28: 'Vehicles', 29: 'Entertainment: Comics', 19: 'Science: Mathematics', 30: 'Science: Gadgets', 32: 'Entertainment: Cartoon & Animations' };

  const V = typeof document !== 'undefined' && document.currentScript ? (/\?.*$/.exec(document.currentScript.src) || [''])[0] : '';   // the version on this file, passed on to the ones it loads
  const FILES = ['world', 'screen', 'music', 'past', 'nature', 'plate', 'play', 'words', 'mixed', 'otdb', 'more', 'brainy'];
  // Only the host needs the questions, so they are fetched when somebody hosts or plays solo.
  function load(base = 'js/content/') { if (inited) return inited; return inited = Promise.all(FILES.map(f => new Promise(res => { const s = document.createElement('script'); s.src = base + f + '.js' + V; s.async = false; s.onload = () => res(1); s.onerror = () => res(0); document.head.appendChild(s); }))).then(a => { if (!items.length) { inited = false; throw new Error('no questions'); } return a; }); }

  return { TOPICS, byId, lines, truths, table, most, set, gen, guess, draw, guessQ, topics, count, load, live, begin, merge, memory, remember, season, FILES, V, get size() { return items.length; }, get guesses() { return guesses.length; }, _: { items, guesses, raw, hash, norm, use, cap, THE, addLive, isNew: x => !seen.has(x.h) && !facts.has(x.f), fact: f => facts.add(f), age, seen: () => seen } };
})();
if (typeof module !== 'undefined') module.exports = Bank;
