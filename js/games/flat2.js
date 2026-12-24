/* The flat mini-games, part two: memory, grab, pour, hold, words, sums, odd. Drawing is on a 360 x 540 canvas. */
(() => {
  const { clamp, lerp, damp, TAU, ease } = U, { W, H, INK, food, body, face, rr, box, disc, text, put, sky, rays, cloud, hill } = Mini.K, G = Mini.games, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const inBox = (x, y, b, pad = 0) => x > b.x - pad && x < b.x + b.w + pad && y > b.y - pad && y < b.y + b.h + pad;
  // A chunky toy button.
  const slab = (g, b, c, dark, down = 0, r = 22) => { rr(g, b.x, b.y + 8, b.w, b.h, r); g.fillStyle = dark; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); rr(g, b.x, b.y + down, b.w, b.h, r); g.fillStyle = c; g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.32)'; rr(g, b.x + 12, b.y + down + 8, b.w - 24, 9, 5); g.fill(); };
  const speech = (g, x, y, w, h, tx, ty) => { g.lineWidth = 4; g.strokeStyle = INK; g.fillStyle = '#fff'; rr(g, x, y, w, h, 26); g.fill(); g.stroke(); g.beginPath(); g.moveTo(tx - 14, y + h - 3); g.lineTo(tx - 4, ty); g.lineTo(tx + 14, y + h - 3); g.closePath(); g.fill(); g.beginPath(); g.moveTo(tx - 14, y + h - 2); g.lineTo(tx - 4, ty); g.lineTo(tx + 14, y + h - 2); g.stroke(); };

  Object.assign(Mini.K, { inBox, slab });

  // ---- Takeaway Order -------------------------------------------------------------------
  const ORDER = ['burger', 'fries', 'sodaBlue', 'donut'], OC = [['#ff4a5a', '#b81f35'], ['#ffc81f', '#c98a06'], ['#2fb6ff', '#1478c2'], ['#ff7ac0', '#c43f86']], OB = [0, 1, 2, 3].map(i => ({ x: 18 + (i % 2) * 166, y: 288 + Math.floor(i / 2) * 122, w: 158, h: 106 }));
  const SHOP = ['gordo', 'king', 'terry', 'bruce', 'roxy', 'kev', 'pud', 'nana'];
  G.memory = {
    food: ORDER, faces: ['idle'],
    load() { for (const c of SHOP.slice(0, 3)) face(c, 'idle'); },
    back(g) {
      sky(g, ['#ffce5c', '#ff9f4a']); for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#ff4f6a' : '#fff6ea'; g.beginPath(); g.moveTo(i * 40, -10); g.lineTo(i * 40 + 40, -10); g.lineTo(i * 40 + 40, 34); g.arc(i * 40 + 20, 34, 20, 0, PI); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
      g.fillStyle = '#8a3f1e'; g.fillRect(-10, 254, 380, 300); g.fillStyle = '#a5522a'; for (let i = 0; i < 5; i++) g.fillRect(-10, 276 + i * 56, 380, 48); box(g, -10, 246, 380, 24, 6, '#ffd89a', INK, 4);
    },
    make(m) {
      const r = m.r, S = { seq: [], i: 0, mode: 'show', t: -.4, len: 3, lit: -1, lt: 0, cust: 0, hop: 0, bad: 0, rev: 0 }, tone = i => [.8, 1, 1.26, 1.6][i], at = i => S.rev ? S.seq.length - 1 - i : i;
      const next = () => { const q = []; for (let i = 0; i < S.len; i++) { let k; do k = r.int(0, 3); while (i > 1 && q[i - 1] === k && q[i - 2] === k); q.push(k); } S.rev = S.len > 4 && r.chance(.42) ? 1 : 0; S.seq = q; S.mode = 'show'; S.i = -1; S.t = S.rev ? -.95 : -.35; if (S.rev) m.sfx('stretch', { v: .6 }); S.cust = r.int(0, SHOP.length - 1); S.hop = 1; }; next();
      const on = () => Math.max(.3, .46 - S.len * .02), press = k => {
        if (S.mode !== 'in') return; S.lit = k; S.lt = .18; const b = OB[k], x = b.x + b.w / 2, y = b.y + 30; if (k === S.seq[at(S.i)]) { m.add(S.rev ? 2 : 1, x, y); m.sfx('pick', { r: tone(k), exact: 1 }); m.burst(x, y + 20, { n: 7, c: ['#fff', OC[k][0]] }); S.i++; if (S.i >= S.seq.length) { S.mode = 'yes'; S.t = 0; S.len++; m.sfx('coin'); m.say(S.len > 6 ? 'GENIUS!' : 'ORDER UP!', 180, 150, '#7bff5a', 40); S.hop = 1; } }
        else { S.mode = 'no'; S.t = 0; S.bad = S.seq[at(S.i)]; m.sfx('wrong'); m.vox('groan', { char: SHOP[S.cust] }); m.shake(12); m.flash('#ff3b4e', .3); m.say('WRONG ORDER!', 180, 150, '#ff6b6b', 38); }
      };
      return {
        S, press, down(x, y) { const k = OB.findIndex(b => inBox(x, y, b, 6)); if (k >= 0) press(k); }, key(k) { if (k >= '1' && k <= '4') press(+k - 1); },
        tick(dt) { S.t += dt; if (S.mode === 'show') { const d = on(), i = Math.floor(S.t / (d + .1)); if (S.t > 0 && i !== S.i) { S.i = i; if (i >= S.seq.length) { S.mode = 'in'; S.i = 0; m.sfx('pop'); } else m.sfx('pick', { r: tone(S.seq[i]), exact: 1 }); } S.now = S.t > 0 && i < S.seq.length && S.t - i * (d + .1) < d ? S.seq[i] : -1; } else S.now = -1; if (S.mode === 'yes' && S.t > .5 || S.mode === 'no' && S.t > 1.15) next(); },
        anim(dt) { S.lt -= dt; if (S.lt <= 0) S.lit = -1; S.hop = damp(S.hop, 0, 5, dt); },
        draw(g, t) {
          const c = SHOP[S.cust]; put(g, face(c, 'idle'), 84, 190 - S.hop * 16 + sin(t * 3) * 2, 132, { rot: S.mode === 'no' ? sin(t * 40) * .05 : 0 }); g.fillStyle = '#ffd89a'; g.fillRect(-10, 250, 380, 16); g.fillStyle = INK; g.fillRect(-10, 245, 380, 4);
          speech(g, 152, 56, 190, 132, 176, 214); if (S.mode === 'show') { if (S.rev && S.now < 0 && S.t < 0) text(g, 'BACKWARDS!', 247, 122, 27, '#ff4f8f', { ink: '#fff', line: 0, rot: sin(t * 14) * .05 }); if (S.now >= 0) { const a = (S.t % (on() + .1)) / on(); put(g, food(ORDER[S.now]), 247, S.rev ? 114 : 121, 96 * (a < .2 ? ease.outBack(a / .2) : 1)); if (S.rev) text(g, 'BACKWARDS!', 247, 173, 15, '#ff4f8f', { ink: '#fff', line: 0 }); } } else if (S.mode === 'in') { const n = S.seq.length, w = Math.min(24, 160 / n); for (let i = 0; i < n; i++) { const q = at(i), x = 247 + (q - (n - 1) / 2) * w; if (i < S.i) put(g, food(ORDER[S.seq[q]]), x, 134, w * 1.12); else disc(g, x, 134, w * .3, i === S.i ? '#ffc81f' : '#e8dce4', INK, 2.4); } text(g, S.rev ? 'BACKWARDS!' : 'YOUR TURN!', 247, 92, 23, '#ff4f8f', { ink: '#fff', line: 0 }); } else if (S.mode === 'no') put(g, food(ORDER[S.bad]), 247, 121, 92); else text(g, 'YUM!', 247, 122, 48, '#35c759');
          OB.forEach((b, i) => { const lit = S.lit === i || S.now === i || (S.mode === 'no' && S.bad === i && Math.floor(S.t * 8) % 2 === 0), dn = S.lit === i ? 6 : 0; slab(g, b, lit ? '#ffffff' : OC[i][0], OC[i][1], dn); put(g, food(ORDER[i]), b.x + b.w / 2, b.y + b.h / 2 + 2 + dn, lit ? 92 : 80); if (m.keys) text(g, i + 1, b.x + 20, b.y + 26 + dn, 20, '#fff'); });
        }
      };
    }
  };

  // ---- Grab the Kebab ---------------------------------------------------------------------------
  const FAKE = [['salad', "THAT'S SALAD!"], ['broccoli', 'BROCCOLI? EW!'], ['celery', 'CELERY? NO!'], ['sprout', 'SPROUTS? YUCK!'], ['hotdog', "THAT'S A HOT DOG!"], ['taco', "THAT'S A TACO!"], ['carrot', "THAT'S A CARROT!"], ['looroll', "THAT'S LOO ROLL!"], ['poop', "THAT'S A POO!!"]];
  G.grab = {
    food: ['kebab', 'salad', 'broccoli', 'celery', 'sprout', 'hotdog', 'taco', 'carrot', 'looroll', 'poop', 'hand', 'forkknife'],
    back(g) { sky(g, ['#ffb347', '#ff7a5c']); rays(g, 180, 300, 'rgba(255,255,255,.16)', 18); for (let y = 0; y < 8; y++) for (let x = 0; x < 9; x++) { g.fillStyle = (x + y) % 2 ? '#e8303f' : '#fff4ea'; const p = k => 300 + (k * k * 5 + k * 12), q = k => .62 + k * .1; g.beginPath(); g.moveTo(180 + (x - 4.5) * 56 * q(y), p(y)); g.lineTo(180 + (x - 3.5) * 56 * q(y), p(y)); g.lineTo(180 + (x - 3.5) * 56 * q(y + 1), p(y + 1)); g.lineTo(180 + (x - 4.5) * 56 * q(y + 1), p(y + 1)); g.fill(); } g.fillStyle = INK; g.fillRect(-10, 297, 380, 4); },
    make(m) {
      const r = m.r, kinds = [...r.shuffle(['k', 'k', 'k', 'f', 'f']), ...r.shuffle(['k', 'k', 'k', 'k', 'f', 'f'])]; let t = .3; const E = kinds.map((k, n) => { const w = r.chance(.25) ? r.range(.8, 1.2) : r.range(1.25, 2.45), o = { a: t, t: t + w, k, id: k === 'k' ? 'kebab' : null, f: n < 5 ? r.int(0, 3) : r.int(4, 8), rat: r.chance(.45) ? t + w * r.range(.35, .75) : 0 }; o.end = o.t + (k === 'k' ? lerp(1.15, .85, n / 10) : .95); t = o.end + .42; return o; });
      const S = { E, cur: null, hand: 9, ang: 0, wait: 0, t: 0, open: 0, note: '' };
      const slap = () => {
        const now = S.t; if (S.wait > now) return; S.hand = 0; S.wait = now + .28; const o = S.cur; m.sfx('slap', { gap: 30 }); m.shake(9);
        if (o && now >= o.t && now < o.end && !o.done) {
          o.done = 1; if (o.k === 'k') { const ms = Math.round((now - o.t) * 1000), p = Math.round(clamp(118 - ms * .11, 10, 100)); m.add(p, 180, 210, '+' + p); m.say((ms / 1000).toFixed(2) + 's  ' + (ms < 250 ? 'LIGHTNING!' : ms < 360 ? 'FAST!' : ms < 520 ? 'NOT BAD' : 'WAKEY WAKEY'), 180, 120, ms < 360 ? '#7bff5a' : '#ffffff', 27, 1.3); m.sfx('right'); m.vox('yum'); m.burst(180, 285, { n: 22, v: 300, c: ['#ffd21f', '#e0301e', '#7bd04a', '#f7c97a'] }); o.eat = now; o.end = Math.min(o.end, now + .55); }
          else { m.add(-40, 180, 210, FAKE[o.f][1]); m.sfx('bad'); m.vox('yell'); m.flash('#ff3b4e'); m.burst(180, 285, { n: 14, c: ['#6cc24a', '#c9f29a'] }); }
        } else { m.add(-25, 180, 210, 'TOO SOON!'); m.sfx('clang', { v: .7 }); S.wait = now + .6; }
      };
      return {
        S, down: slap, key(k) { if (k === 'tap' || k === 'enter') slap(); },
        tick(dt, t) { S.t = t; const o = E.find(q => t < q.end + .42) || null; if (o !== S.cur) S.cur = o; if (!o) { if (t > E[E.length - 1].end + .5) m.finish(); return; } if (!o.up && t >= o.t) { o.up = 1; m.sfx('whoosh', { v: .6 }); m.sfx('ping', { v: .5 }); } if (o.rat && !o.ratd && t > o.rat && t < o.t) { o.ratd = t; m.sfx('clang', { v: .25 }); } if (o.k === 'k' && !o.done && t > o.end - .02 && !o.miss) { o.miss = 1; m.say('MISSED IT!', 180, 170, '#ff6b6b', 34); m.sfx('sad', { v: .6 }); } },
        anim(dt) { S.hand += dt; const o = S.cur; S.open = damp(S.open, o && S.t >= o.t && S.t < o.end ? 1 : 0, 26, dt); },
        draw(g, t) {
          const o = S.cur, cy = 330; disc(g, 180, cy + 34, 134, 'rgba(60,10,30,.25)', null, 0, 26); disc(g, 180, cy + 22, 128, '#eef2fa', INK, 4, 27); disc(g, 180, cy + 18, 100, '#d3dbea', null, 0, 18);
          if (S.open > .03 && o) { const id = o.k === 'k' ? 'kebab' : FAKE[o.f][0], e = o.eat ? clamp((t - o.eat) / .35) : 0; if (o.k === 'k' && !e) { g.save(); g.globalAlpha = .5; rays(g, 180, cy - 40, '#fff6a8', 12, t * 1.5, 190); g.restore(); } if (e < 1) put(g, food(id), 180, cy - 36 - ease.outBack(Math.min(1, S.open)) * 8 + e * 160, 150 * (1 - e * .7), { rot: sin(t * 20) * .02 }); }
          const rat = o && o.ratd && t - o.ratd < .4 ? sin((t - o.ratd) * 60) * 6 * (1 - (t - o.ratd) / .4) : 0, lift = S.open, sus = o && t < o.t ? sin(t * 30) * .5 : 0; g.save(); g.translate(180 + rat + sus + lift * 120, cy + 12 - lift * 260); g.rotate(rat * .012 + lift * .9); g.beginPath(); g.moveTo(-108, 0); g.bezierCurveTo(-108, -148, 108, -148, 108, 0); g.closePath(); const q = g.createLinearGradient(-108, 0, 108, 0); q.addColorStop(0, '#aeb8cc'); q.addColorStop(.3, '#ffffff'); q.addColorStop(.55, '#d5dcea'); q.addColorStop(1, '#8b96ae'); g.fillStyle = q; g.fill(); g.lineWidth = 4.5; g.strokeStyle = INK; g.stroke(); box(g, -118, -8, 236, 17, 8, '#e4eaf5', INK, 4); disc(g, 0, -120, 13, '#ffd21f', INK, 4); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.arc(-10, -10, 76, PI * 1.08, PI * 1.32); g.stroke(); g.restore();
          if (o && t >= 0 && t < o.t && S.open < .2) text(g, 'WAIT…', 180, 110, 40, '#fff', { a: .55 + .45 * sin(t * 6) });
          const h = S.hand, u = h < .07 ? h / .07 : h < .2 ? 1 : Math.max(0, 1 - (h - .2) / .22), hy = lerp(500, cy - 6, ease.outQuad(u)); put(g, food('hand'), 188, hy, 190, { rot: -.12 + u * .1, sy: h > .05 && h < .14 ? .8 : 1 });
        }
      };
    }
  };

  // ---- Gravy Boat -------------------------------------------------------------------------------------
  const POTS = {
    glass: { n: 'PINT GLASS', w: 74, h: 210, f: h => .72 + .28 * h, c: '#d4f1ff' }, bowl: { n: 'SALAD BOWL', w: 122, h: 140, f: h => .4 + .6 * Math.pow(h, .5), c: '#ffd9ea' }, cone: { n: 'FANCY GLASS', w: 112, h: 176, f: h => .14 + .86 * h, c: '#e6dcff' },
    vase: { n: "NAN'S VASE", w: 96, h: 218, f: h => .56 + .36 * sin(h * 5.4 + .5), c: '#ffe4bd' }, flask: { n: 'SCIENCE FLASK', w: 112, h: 210, f: h => h < .62 ? lerp(1, .26, Math.pow(h / .62, 1.4)) : .26, c: '#d9ffe0' }, bath: { n: 'BATH TUB', w: 146, h: 128, f: h => .84 + .16 * h, c: '#ffffff' }, boot: { n: 'WELLY', w: 88, h: 214, f: h => h < .34 ? 1 : .66, c: '#d6ffb0', off: h => h < .34 ? .22 : -.1 }
  };
  G.pour = {
    bodies: ['eat', 'happy', 'sad'],
    back(g) { sky(g, ['#ffe08a', '#ffb84a', '#ff9a3c']); for (let i = 0; i < 40; i++) { const x = (i % 8) * 50 + (Math.floor(i / 8) % 2) * 25, y = Math.floor(i / 8) * 62 + 20; g.fillStyle = 'rgba(255,255,255,.2)'; disc(g, x, y, 7, 'rgba(255,255,255,.22)'); } g.fillStyle = '#b5652c'; g.fillRect(-10, 430, 380, 130); g.fillStyle = '#c97a3c'; for (let i = 0; i < 4; i++) g.fillRect(-10, 444 + i * 28, 380, 20); box(g, -10, 420, 380, 20, 6, '#ffdca6', INK, 4); },
    make(m) {
      const r = m.r, L = r.shuffle(Object.keys(POTS)).map((k, i) => ({ p: POTS[k], goal: r.range(.5, .87), blind: i > 3 })), S = { L, i: 0, lv: 0, flow: 0, held: 0, t: -.2, mode: 'in', spill: 0, tilt: 0, face: 'eat', used: 0, seen: 1 }, FL = 420, now = () => L[S.i];
      const press = () => { if (S.mode === 'in' || S.mode === 'wait') { S.mode = 'pour'; S.t = 0; } if (S.mode === 'pour' && !S.used) S.held = 1; }, off = () => { if (S.held) { S.held = 0; S.used = 1; } };
      const judge = () => { const o = now(), d = (S.lv - o.goal) * o.p.h, e = Math.abs(d), p = S.lv > 1 ? 0 : e < 2.6 ? 100 : Math.max(0, Math.round(100 - e * 2.3)); S.mode = 'mark'; S.t = 0; if (S.lv > 1) { m.say('WHAT A MESS!', 180, 200, '#ff6b6b', 40, 1.2); m.sfx('bad'); m.vox('groan'); S.face = 'sad'; } else { m.add(p, 180, 210, p === 100 ? 'PERFECT! +100' : '+' + p); m.say(p === 100 ? '' : p > 84 ? 'So close!' : d < 0 ? 'Too stingy' : 'Too greedy', 180, 256, '#fff', 26, 1.1); m.sfx(p === 100 ? 'fanfare' : p > 55 ? 'right' : 'aww', { v: .8 }); S.face = p > 55 ? 'happy' : 'sad'; if (p > 84) m.burst(180, 330, { n: 18, v: 260 }); } };
      return {
        S, press, off, down: press, up: off, key(k) { if (k === 'tap' || k === 'enter' || k === 'down') press(); }, keyup(k) { if (k === 'tap' || k === 'enter' || k === 'down') off(); },
        tick(dt) {
          S.t += dt; const o = now(); if (!o) return; if (S.mode === 'in' && S.t > .3) { S.mode = 'wait'; S.t = 0; if (o.blind) { m.say('FROM MEMORY!', 180, 210, '#ffe14a', 34, 1.3); m.sfx('stretch', { v: .5 }); } } S.seen = o.blind && S.mode === 'pour' ? Math.max(0, S.seen - dt * 3) : 1; if (S.mode === 'wait' && S.t > 3.6) { S.mode = 'pour'; S.used = 1; S.t = 0; }
          S.flow = damp(S.flow, S.held ? 1 : 0, S.held ? 7 : 11, dt); if (S.mode === 'pour') { const w = o.p.f(clamp(S.lv)) * o.p.w * 2, v = S.flow * 21500 / w / o.p.h; S.lv += v * dt; if (S.held) m.sfx('pour', { v: .5, gap: 240 }); if (S.lv > 1.03) { S.held = 0; S.used = 1; S.spill = 1; } if (S.used && S.flow < .015) judge(); if (S.t > 5.2) off(); }
          if (S.mode === 'mark' && S.t > 1) { S.i++; S.lv = 0; S.flow = 0; S.used = 0; S.held = 0; S.spill = 0; S.t = 0; S.face = 'eat'; S.mode = 'in'; if (S.i >= L.length) { S.mode = 'end'; m.finish(); } else m.sfx('whoosh', { v: .4 }); }
        },
        anim(dt) { S.tilt = damp(S.tilt, S.held ? 1 : 0, 14, dt); },
        draw(g, t) {
          put(g, body(m.me.char, S.face), 306, 372, 116, { rot: sin(t * 3) * .03 }); const o = now() || L[L.length - 1], p = o.p, X = 150, slide = S.mode === 'in' ? (1 - ease.outBack(clamp((S.t + .2) / .5))) * -330 : S.mode === 'mark' && S.t > .8 ? ease.inQuad((S.t - .8) / .2) * -330 : 0, x0 = X + slide, side = (h, s) => x0 + (p.off ? p.off(h) * p.w : 0) + s * p.f(h) * p.w, top = FL - p.h;
          disc(g, x0, FL + 4, p.w * 1.05, 'rgba(60,20,10,.25)', null, 0, 12); const path = lv => { g.beginPath(); for (let i = 0; i <= 26; i++) { const h = i / 26 * lv; g.lineTo(side(h, -1), FL - 6 - h * (p.h - 6)); } for (let i = 26; i >= 0; i--) { const h = i / 26 * lv; g.lineTo(side(h, 1), FL - 6 - h * (p.h - 6)); } g.closePath(); };
          path(1); g.fillStyle = p.c; g.globalAlpha = .55; g.fill(); g.globalAlpha = 1; const lv = Math.min(1, S.lv); if (lv > .002) { path(lv); const q = g.createLinearGradient(0, FL - p.h, 0, FL); q.addColorStop(0, '#a8602a'); q.addColorStop(1, '#6b3414'); g.fillStyle = q; g.fill(); const ly = FL - 6 - lv * (p.h - 6); g.fillStyle = '#c98246'; g.beginPath(); const a = side(lv, -1), b = side(lv, 1); g.moveTo(a, ly); for (let i = 0; i <= 12; i++) g.lineTo(lerp(a, b, i / 12), ly - 2 + sin(i * 1.4 + t * 9) * (1.2 + S.flow * 2.2)); g.lineTo(b, ly + 5); g.lineTo(a, ly + 5); g.fill(); }
          path(1); g.lineWidth = 5; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); for (let i = 5; i <= 20; i++) { const h = i / 26; g.lineTo(side(h, -1) + 13, FL - 6 - h * p.h); } g.stroke();
          const gy = FL - 6 - o.goal * (p.h - 6), a = side(o.goal, -1), b = side(o.goal, 1); g.globalAlpha = S.seen; g.setLineDash([9, 6]); g.lineWidth = 4.5; g.strokeStyle = '#ff2f5f'; g.beginPath(); g.moveTo(a - 16, gy); g.lineTo(b + 16, gy); g.stroke(); g.setLineDash([]); g.fillStyle = '#ff2f5f'; for (const [x, s] of [[a - 18, 1], [b + 18, -1]]) { g.beginPath(); g.moveTo(x, gy); g.lineTo(x - s * 15, gy - 10); g.lineTo(x - s * 15, gy + 10); g.closePath(); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); } g.globalAlpha = 1;
          if (S.flow > .03 && S.mode !== 'in') { const ly = FL - 6 - lv * (p.h - 6), w = 4 + S.flow * 9; g.fillStyle = '#8a4a20'; g.beginPath(); g.moveTo(X - w, 104); g.lineTo(X + w, 104); g.lineTo(X + w * .8 + sin(t * 30), ly); g.lineTo(X - w * .8 + sin(t * 31), ly); g.fill(); } if (S.spill) for (const s of [-1, 1]) { g.fillStyle = '#8a4a20'; const q = clamp(S.t * .6); g.beginPath(); g.ellipse(side(1, s) + s * 5, top + p.h * q * .5, 10, p.h * q * .55, 0, 0, TAU); g.fill(); }
          // the boat
          g.save(); g.translate(X + 78, 70); g.rotate(-.12 - S.tilt * .36); g.translate(-78, 0); g.beginPath(); g.moveTo(2, 26); g.quadraticCurveTo(-8, 12, 6, 8); g.lineTo(140, 2); g.bezierCurveTo(150, 62, 92, 78, 70, 74); g.bezierCurveTo(34, 72, 22, 50, 2, 26); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 4.5; g.strokeStyle = INK; g.stroke(); g.strokeStyle = '#27b4ff'; g.lineWidth = 5; g.beginPath(); g.moveTo(24, 34); g.quadraticCurveTo(80, 44, 134, 26); g.stroke(); g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.arc(148, 30, 18, -1.4, 1.5); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.stroke(); g.restore();
          text(g, p.n, 180, 486, 24, '#fff'); for (let i = 0; i < L.length; i++) disc(g, 180 + (i - (L.length - 1) / 2) * 24, 516, 7, i < S.i ? '#7bff5a' : i === S.i ? '#ffe14a' : '#ffffff66', INK, 3);
        }
      };
    }
  };

  // ---- Hold It In! --------------------------------------------------------------------------------------------
  G.hold = {
    bodies: ['strain', 'shock', 'sad', 'happy'], food: ['toilet', 'curry'],
    back(g) { sky(g, ['#7a5cff', '#a88aff', '#e2d4ff']); g.fillStyle = '#f7e6d0'; g.fillRect(-10, 400, 380, 160); g.fillStyle = '#ecd2b0'; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(180 + (i - 3) * 60, 400); g.lineTo(180 + (i - 2.6) * 60, 400); g.lineTo(180 + (i - 2.3) * 150, 560); g.lineTo(180 + (i - 3) * 150, 560); g.fill(); } g.fillStyle = '#5a3ad0'; g.fillRect(-10, 392, 380, 10); },
    make(m) {
      const r = m.r, S = { x: .5, v: 0, c: .5, hw: .17, good: 0, tot: 0, t: 0, in: 1, R: [] }; let q = 2.2; while (q < m.secs - 1) { const k = q / m.secs; S.R.push({ t: q, v: r.range(.34, .6) * lerp(1, 1.3, k) * (r.chance(.62) ? -1 : 1) }); q += r.range(1.5, 2.8) * lerp(1.05, .7, k); } const p1 = r() * 6, p2 = r() * 6; const tap = () => { S.v += .46; S.tap = 1; m.sfx('squeak', { gap: 50, v: .5 }); };
      return {
        S, down: tap, key(k) { if (k === 'tap' || k === 'up' || k === 'enter') tap(); },
        tick(dt, t) {
          S.t = t; const k = t / m.secs; S.hw = lerp(.17, .1, k); S.c = .5 + (.1 + .17 * k) * sin(t * (.75 + k * .4) + p1) + .06 * sin(t * 1.9 + p2); S.v += -1.15 * dt; S.v *= Math.exp(-1.25 * dt); for (const o of S.R) if (!o.done && t > o.t) { o.done = 1; S.v += o.v; S.rum = 1; m.sfx('rumble', { v: .8 }); m.say('RUMBLE!', 180, 330, '#d6ff7a', 26); m.shake(8); }
          S.x += S.v * dt; if (S.x < 0) { S.x = 0; S.v = Math.max(0, S.v); } if (S.x > 1) { S.x = 1; S.v = Math.min(0, S.v); } const ok = Math.abs(S.x - S.c) < S.hw; S.tot += dt; if (ok) S.good += dt; else if (S.in) { if (S.x < S.c) { m.sfx('fart', { gap: 260, v: .8 }); m.burst(150, 480, { c: ['#b8e34a', '#9ccf2f', '#d3ee7a'], n: 10, g: -40, s: 10, v: 90, grow: 1.5, life: .8 }); } else m.vox('strain', null, { v: .9 }); } S.in = ok; m.set(Math.round(S.good / m.secs * 1000) / 10);
        },
        anim(dt) { S.tap = damp(S.tap || 0, 0, 10, dt); S.rum = damp(S.rum || 0, 0, 3, dt); }, end() { const s = S.good / m.secs; if (s > .5) m.sfx('flush'); else m.sfx('megafart'); },
        draw(g, t) {
          const X = 180, Y = 216, R = 138, A = v => PI + v * PI; g.lineCap = 'butt'; g.beginPath(); g.arc(X, Y, R + 25, PI - .04, .04); g.lineTo(X + R - 40, Y + 6); g.arc(X, Y, R - 40, .06, PI - .06, true); g.closePath(); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); const q = g.createLinearGradient(X - R, 0, X + R, 0); q.addColorStop(0, '#ff3b4e'); q.addColorStop(.5, '#ffd21f'); q.addColorStop(1, '#ff3b4e'); g.strokeStyle = q; g.lineWidth = 42; g.beginPath(); g.arc(X, Y, R - 7, PI, 0); g.stroke(); g.strokeStyle = '#35d04f'; g.beginPath(); g.arc(X, Y, R - 7, A(clamp(S.c - S.hw)), A(clamp(S.c + S.hw))); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 7; g.beginPath(); g.arc(X, Y, R + 6, PI, 0); g.stroke();
          const a = A(S.x); g.save(); g.translate(X, Y); g.rotate(a + PI / 2); g.beginPath(); g.moveTo(-9, 6); g.lineTo(0, -R - 6); g.lineTo(9, 6); g.closePath(); g.fillStyle = S.in ? '#3a1030' : '#ff2f3f'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#fff'; g.stroke(); g.restore(); disc(g, X, Y, 17, '#ffd21f', INK, 4); text(g, 'LEAK!', 40, 238, 19, '#ff8f8f'); text(g, 'BURST!', 318, 238, 19, '#ff8f8f');
          put(g, food('toilet'), 312, 396 - m.score * .0, 58); const bad = !S.in && t > 0, w = sin(t * 34) * (bad ? 4 : 1.2) + sin(t * 50) * S.rum * 5, sq = 1 + S.tap * .07; put(g, body(m.me.char, m.over ? (S.good / m.secs > .5 ? 'happy' : 'sad') : bad ? 'shock' : 'strain'), 170 + w, 420, 232, { sx: 1 / sq, sy: sq }); if (bad && S.x > S.c) { for (let i = 0; i < 3; i++) { const u = (t * 1.6 + i * .33) % 1; g.globalAlpha = 1 - u; disc(g, 110 + i * 60, 318 - u * 50, 8 + u * 12, '#fff'); } g.globalAlpha = 1; }
        }
      };
    }
  };

  // ---- Eat Your Words ---------------------------------------------------------------------------------------------
  const ROWS = ['qwertyuiop', 'asdfghjkl', '<zxcvbnm>'], KEYS = []; ROWS.forEach((row, j) => { const n = row.length, w = 33.6; [...row].forEach((c, i) => { let x = 180 + (i - (n - 1) / 2) * 35.4 - w / 2, ww = w; if (j === 2) { x = 180 + (i - 4) * 35.4 - w / 2; if (c === '<') { x -= 17; ww = w + 15; } if (c === '>') { ww = w + 15; } } KEYS.push({ c, x, y: 356 + j * 58, w: ww, h: 50 }); }); });
  G.words = {
    food: ['forkknife', 'sweets', 'cookie'], faces: ['idle', 'eat', 'sad'],
    load() { if (!window.Dict) { const s = document.createElement('script'); s.src = 'js/content/dict.js' + Bank.V; s.onload = () => Dict.words(); document.head.appendChild(s); } else Dict.words(); },
    back(g) { sky(g, ['#ffd98a', '#ffb45c', '#ff8f4a']); rays(g, 180, 120, 'rgba(255,255,255,.17)', 18, .1); g.fillStyle = '#7a3a1e'; g.fillRect(-10, 340, 380, 220); g.fillStyle = '#8f4826'; for (let i = 0; i < 5; i++) g.fillRect(-10, 350 + i * 40, 380, 30); g.fillStyle = INK; g.fillRect(-10, 337, 380, 5); },
    make(m) {
      const r = m.r, D = window.Dict, S = { w: '', n: 0, used: new Set(), frag: '', shake: 0, mood: 'idle', mt: 0, press: {}, last: '', born: 0, t: 0, frags: [] }; if (D) { const a = r.shuffle(D.easy), b = r.shuffle(D.mid); for (let i = 0; i < 60; i++) S.frags.push((i % 3 === 2 || i > 8 ? b : a)[i % Math.min(a.length, b.length)]); } else S.frags = ['ing', 'er', 'st', 'an', 'ea', 'ch', 'in', 'at', 'on', 're', 'le', 'ar', 'th', 'or', 'it'];
      const next = () => { S.frag = S.frags[S.n % S.frags.length]; S.n++; S.w = ''; S.born = S.t; }; next(); const no = why => { S.shake = 1; m.sfx('wrong', { v: .7 }); m.say(why, 180, 214, '#ff6b6b', 28); S.w = ''; S.mood = 'sad'; S.mt = .6; };
      const enter = () => { const w = S.w; if (!w) return; if (w.length < 3) return no('Too short!'); if (!w.includes(S.frag)) return no('Needs ' + S.frag.toUpperCase() + '!'); if (S.used.has(w)) return no('Used it!'); if (D ? !D.has(w) : w.length < 4) return no('Not a word!'); S.used.add(w); const p = w.length + (w.length > 8 ? 4 : w.length > 6 ? 2 : 0); m.add(p, 180, 216, (w.length > 8 ? 'WOW! ' : w.length > 6 ? 'TASTY! ' : '') + '+' + p); m.sfx('munch'); m.sfx('right'); if (w.length > 6) m.vox('yum'); m.burst(180, 270, { n: 16, c: ['#ffd21f', '#fff', '#ff7ac0', '#7bd04a'], v: 240 }); S.last = w; S.mood = 'eat'; S.mt = .7; next(); };
      const skip = () => { if (S.t - S.born < 2.5) return; m.sfx('whoosh', { v: .5 }); m.say('Skipped', 180, 214, '#fff', 24); next(); }, type = c => { if (c === '<') S.w = S.w.slice(0, -1); else if (c === '>') return enter(); else if (S.w.length < 16) S.w += c; S.press[c] = .12; m.sfx('click', { gap: 10, v: .6 }); };
      return {
        S, type, down(x, y) { const k = KEYS.find(q => inBox(x, y, { x: q.x - 1, y: q.y - 4, w: q.w + 2, h: q.h + 8 })); if (k) type(k.c); else if (y < 210) skip(); }, key(k) { if (/^[a-z]$/.test(k)) type(k); else if (k === 'back') type('<'); else if (k === 'enter') type('>'); else if (k === 'tap') skip(); },
        tick(dt, t) { S.t = t; S.mt -= dt; if (S.mt <= 0) S.mood = 'idle'; }, anim(dt) { S.shake = damp(S.shake, 0, 7, dt); for (const k in S.press) if ((S.press[k] -= dt) <= 0) delete S.press[k]; },
        draw(g, t) {
          const pop = clamp((S.t - S.born) / .18), px = 196; put(g, food('forkknife'), px, 108, 236); disc(g, px, 124, 92, 'rgba(60,20,10,.22)', null, 0, 88); disc(g, px, 114, 90, '#ffffff', INK, 4.5); disc(g, px, 114, 67, '#eef4ff', '#cfdcf2', 3); text(g, S.frag.toUpperCase(), px, 112, S.frag.length > 2 ? 58 : 70, '#ff3b4e', { s: t < 0 ? 1 : ease.outBack(pop), ink: '#fff', line: 9 }); put(g, face(m.me.char, S.mood), 44, 176, 92, { rot: sin(t * 3) * .05 });
          text(g, 'Any word with these letters in a row', 180, 20, 16, '#fff', { font: "'Fredoka','Titan One',sans-serif", line: 4 });
          const sx = sin(t * 70) * S.shake * 9; box(g, 22 + sx, 238, 316, 54, 18, '#ffffff', INK, 4.5); if (S.w) { const i = S.w.indexOf(S.frag), sz = Math.min(32, 460 / Math.max(8, S.w.length)); g.font = `${sz}px ${Mini.K.FONT}`; g.textBaseline = 'middle'; g.textAlign = 'left'; const u = S.w.toUpperCase(), w = g.measureText(u).width; let x = 180 - w / 2 + sx; for (let k = 0; k < u.length; k++) { g.fillStyle = i >= 0 && k >= i && k < i + S.frag.length ? '#ff3b4e' : INK; g.fillText(u[k], x, 267); x += g.measureText(u[k]).width; } if (Math.floor(t * 3) % 2) { g.fillStyle = INK; g.fillRect(x + 2, 250, 3, 30); } } else text(g, 'type a word…', 180 + sx, 266, 22, '#c3aebc', { line: 0 });
          if (S.last) text(g, 'Eaten: ' + [...S.used].slice(-3).join(', '), 180, 314, 16, '#fff', { max: 320, line: 4 }); else if (S.t - S.born > 4 && t > 4) text(g, 'Stuck? Tap the plate to skip', 180, 314, 16, '#fff', { line: 4 });
          for (const k of KEYS) { const dn = S.press[k.c] ? 4 : 0, sp = k.c === '<' || k.c === '>'; rr(g, k.x, k.y + 5, k.w, k.h, 9); g.fillStyle = '#3a1030'; g.fill(); rr(g, k.x, k.y + dn, k.w, k.h - 2, 9); g.fillStyle = k.c === '>' ? '#35c759' : k.c === '<' ? '#ff6b6b' : dn ? '#ffe9a8' : '#fffaf0'; g.fill(); if (k.c === '>') text(g, 'OK', k.x + k.w / 2, k.y + 25 + dn, 19, '#fff', { line: 0 }); else if (k.c === '<') { g.strokeStyle = '#fff'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); const x = k.x + k.w / 2, y = k.y + 24 + dn; g.moveTo(x + 11, y); g.lineTo(x - 10, y); g.moveTo(x - 3, y - 8); g.lineTo(x - 11, y); g.lineTo(x - 3, y + 8); g.stroke(); } else text(g, k.c.toUpperCase(), k.x + k.w / 2, k.y + 25 + dn, 24, INK, { line: 0 }); void sp; }
        }
      };
    }
  };

  // ---- Split the Bill ----------------------------------------------------------------------------------------------------
  const SC = [['#ff4a5a', '#b81f35'], ['#2fb6ff', '#1478c2'], ['#ffc81f', '#c98a06'], ['#3ccf5a', '#1f8f3a']], SB = [0, 1, 2, 3].map(i => ({ x: 18 + (i % 2) * 166, y: 318 + Math.floor(i / 2) * 108, w: 158, h: 92 }));
  function sum(r, k) {   // k: 0 easy .. 1 hard .. 1.5 horrid
    const f = k >= 1 && r.chance(.7) ? r.pick(['gap', 'tip', 'xx', 'off']) : r.pick(k < .25 ? ['+', '-', 'x'] : k < .6 ? ['+', '-', 'x', '/', 'half', '3+'] : ['+', '-', 'x', '/', 'half', '3+', '%', 'x+']); let a, b, c, t, v, e = '= £ ?'; const big = k < .3 ? 1 : k < .65 ? 2 : 3;
    if (f === '+') { a = r.int(3, [14, 40, 80][big - 1]); b = r.int(3, [12, 38, 75][big - 1]); t = `£${a} + £${b}`; v = a + b; } else if (f === 'gap') { v = r.int(8, 60); b = r.int(12, 60); t = `£ ? + £${b} = £${v + b}`; e = 'What is missing?'; } else if (f === 'tip') { a = r.int(3, 18) * 10; t = `£${a} + 10% tip`; v = a * 1.1; } else if (f === 'xx') { a = r.int(12, 25); b = r.int(3, 7); t = `${a} × £${b}`; v = a * b; } else if (f === 'off') { [a, c] = r.pick([[25, 4], [50, 2], [20, 5], [10, 10]]); b = r.int(3, 16) * c; t = `£${b} with ${a}% off`; v = b - b / c; } else if (f === '-') { a = r.int([9, 24, 50][big - 1], [20, 60, 100][big - 1]); b = r.int(2, a - 2); t = `£${a} − £${b}`; v = a - b; } else if (f === 'x') { a = r.int(2, [5, 9, 12][big - 1]); b = r.int(2, [6, 9, 12][big - 1]); t = `${a} × £${b}`; v = a * b; } else if (f === '/') { b = r.int(2, big + 5); v = r.int(2, 6 + big * 2); t = `£${b * v} ÷ ${b}`; } else if (f === 'half') { v = r.int(6, 20 * big); t = `Half of £${v * 2}`; } else if (f === '3+') { a = r.int(2, 9 * big); b = r.int(2, 9 * big); c = r.int(2, 9); t = `£${a} + £${b} + £${c}`; v = a + b + c; } else if (f === '%') { const [p, d] = r.pick([[10, 10], [50, 2], [25, 4], [20, 5]]); v = r.int(2, 12); t = `${p}% of £${v * d}`; } else { a = r.int(2, 9); b = r.int(3, 9); c = r.int(2, 15); t = `${a} × £${b} + £${c}`; v = a * b + c; }
    v = Math.round(v); const o = new Set([v]), near = r.shuffle([1, -1, 2, -2, 10, -10, 3, -3, 5]); for (const d of near) { if (o.size > 3) break; if (v + d > 0) o.add(v + d); } return { t, v, e, o: r.shuffle([...o]) };
  }
  G.sums = {
    faces: ['think', 'happy', 'sad'], food: ['burger', 'fries', 'pizza', 'soda'],
    back(g) { sky(g, ['#19c39a', '#0f9f8a']); for (let i = 0; i < 60; i++) { const x = (i % 10) * 40 + (Math.floor(i / 10) % 2) * 20, y = Math.floor(i / 10) * 96; g.fillStyle = 'rgba(255,255,255,.08)'; rr(g, x, y, 26, 26, 8); g.fill(); } g.fillStyle = 'rgba(0,60,50,.25)'; g.fillRect(-10, 296, 380, 260); },
    make(m) {
      const r = m.r, S = { n: 0, q: null, lock: 0, hit: -1, ht: 0, born: 0, t: 0, mood: 'think', mt: 0 }, next = () => { S.q = sum(r, Math.min(1.5, S.n / 13)); S.n++; S.born = S.t; }; next();
      const pick = i => { if (S.lock > S.t) return; const b = SB[i], x = b.x + b.w / 2, y = b.y + 10; S.hit = i; S.ht = .16; if (S.q.o[i] === S.q.v) { m.add(1, x, y); m.sfx('coin', { gap: 20 }); m.burst(x, y + 30, { n: 12, c: ['#ffd21f', '#fff3a0', '#ffb31f'] }); S.mood = 'happy'; S.mt = .5; next(); } else { S.lock = S.t + 1; S.badI = i; m.sfx('wrong'); m.shake(9); m.say('NOPE!', x, y, '#ff6b6b', 34); S.mood = 'sad'; S.mt = 1; } };
      return {
        S, pick, down(x, y) { const i = SB.findIndex(b => inBox(x, y, b, 5)); if (i >= 0) pick(i); }, key(k) { if (k >= '1' && k <= '4') pick(+k - 1); }, tick(dt, t) { S.t = t; S.mt -= dt; if (S.mt <= 0) S.mood = 'think'; }, anim(dt) { if ((S.ht -= dt) <= 0) S.hit = -1; },
        draw(g, t) {
          const u = clamp((S.t - S.born) / .16), y0 = 30 + (1 - ease.outBack(u)) * (t < 0 ? 0 : 46); g.save(); g.translate(196, y0); g.rotate(-.03); g.beginPath(); g.moveTo(-132, 0); for (let i = 0; i < 22; i++) g.lineTo(-132 + (i + 1) * 12, i % 2 ? 0 : -9); g.lineTo(132, 236); for (let i = 22; i > 0; i--) g.lineTo(-132 + (i - 1) * 12, i % 2 ? 236 : 245); g.closePath(); g.fillStyle = '#fffdf6'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); text(g, 'THE GREASY SPOON', 0, 26, 17, '#c94a5a', { line: 0 }); g.setLineDash([6, 5]); g.lineWidth = 2.5; g.strokeStyle = '#d9cfc0'; g.beginPath(); g.moveTo(-112, 48); g.lineTo(112, 48); g.moveTo(-112, 190); g.lineTo(112, 190); g.stroke(); g.setLineDash([]); if (t >= 0 || t < -90) text(g, S.q.t, 0, 114, S.q.t.length > 13 ? 31 : 41, INK, { line: 0, max: 240 }); else text(g, '?', 0, 114, 70, INK, { line: 0 }); text(g, S.q.e, 0, 158, S.q.e.length > 6 ? 21 : 27, '#ff4f8f', { line: 0 }); text(g, 'Thank you, come again', 0, 212, 13, '#b8a898', { line: 0 }); g.restore();
          put(g, face(m.me.char, S.mood), 44, 238, 98, { rot: sin(t * 3) * .05 }); const lock = S.lock > S.t; SB.forEach((b, i) => { const dn = S.hit === i ? 6 : 0, bad = lock && S.badI === i; slab(g, b, lock ? (bad ? '#8a8f9c' : '#b9c0cc') : SC[i][0], lock ? '#747a88' : SC[i][1], dn); if (t >= 0) text(g, '£' + S.q.o[i], b.x + b.w / 2, b.y + b.h / 2 + 5 + dn, 38, '#fff'); });
        }
      };
    }
  };

  // ---- Odd Bun Out -----------------------------------------------------------------------------------------------------------
  const PAIRS = [['donut', 'donutBlue'], ['donut', 'donutChoc'], ['soda', 'sodaBlue'], ['ketchup', 'mustard'], ['ketchup', 'hotsauce'], ['cookie', 'macaron'], ['burger', 'cheese'], ['carrot', 'chilli'], ['icecream', 'cupcake'], ['pizza', 'cheese'], ['nugget', 'cookie'], ['pancakes', 'burger'], ['candycane', 'lollipop'], ['broccoli', 'sprout']], ONE = ['burger', 'fries', 'hotdog', 'drumstick', 'cupcake', 'pizza', 'icecream', 'soda', 'taco', 'donut'];
  G.odd = {
    food: ['burger', 'donut', 'donutBlue', 'donutChoc', 'soda', 'sodaBlue', 'ketchup', 'mustard', 'cookie', 'fries', 'hotdog', 'pizza', 'cupcake', 'icecream', 'drumstick', 'taco'], faces: ['idle', 'happy', 'sad'],
    back(g) { sky(g, ['#ff9ed4', '#ff6fb5', '#e84f9c']); for (let i = 0; i < 48; i++) disc(g, (i % 6) * 72 + (Math.floor(i / 6) % 2) * 36, Math.floor(i / 6) * 72, 13, 'rgba(255,255,255,.14)'); },
    make(m) {
      const r = m.r, S = { n: 0, q: null, t: 0, born: 0, lock: 0, out: null }, make = () => {
        const n = S.n, size = n < 3 ? 2 : n < 7 ? 3 : n < 14 ? 4 : n < 24 ? 5 : 6, hard = n > 5, u = r(), q = { size, k: r.int(0, size * size - 1), dance: n > 9 && r.chance(.4) }; if (n < 4 || u < .3) { const p = r.shuffle(r.pick(PAIRS)); q.a = p[0]; q.b = p[1]; } else { q.a = q.b = r.pick(ONE); if (u < .48) q.rot = r.pick([-1, 1]) * (hard ? .42 : .8); else if (u < .64) q.sc = hard ? .76 : .62; else if (u < .84) q.bite = r() * TAU; else { q.flip = 1; q.a = q.b = r.pick(['fries', 'hotdog', 'drumstick', 'pizza', 'soda', 'taco', 'icecream']); } } return q; };
      const next = () => { S.out = S.q && { q: S.q, t: 0 }; S.q = make(); S.n++; S.born = S.t; }; next(); const B = { x: 24, y: 108, w: 312 }, cell = q => B.w / q.size, spot = (q, i) => { const c = cell(q); return [B.x + (i % q.size + .5) * c, B.y + (Math.floor(i / q.size) + .5) * c]; };
      const bites = {}; const bitten = (id, a) => { const k = id + a.toFixed(2); if (bites[k]) return bites[k]; const s = Sprites.food(id), c = document.createElement('canvas'); c.width = c.height = s.width; const g = c.getContext('2d'); g.drawImage(s, 0, 0); g.globalCompositeOperation = 'destination-out'; const R = s.width * .3; for (let i = -1; i < 2; i++) { g.beginPath(); g.arc(s.width / 2 + cos(a + i * .42) * R, s.width / 2 + sin(a + i * .42) * R, s.width * .115, 0, TAU); g.fill(); } return bites[k] = Mini.K.sticker(c); };
      const pick = i => { if (S.lock > S.t || i < 0 || i >= S.q.size ** 2) return; const [x, y] = spot(S.q, i); if (i === S.q.k) { m.add(1, x, y - 10); m.sfx('munch', { gap: 20 }); m.sfx('pick'); m.burst(x, y, { n: 12, c: ['#e0a050', '#c98a3a', '#f7c97a', '#fff'] }); next(); } else { S.lock = S.t + .8; S.bad = i; m.sfx('wrong'); m.shake(8); m.say('NOPE!', x, y - 10, '#ff6b6b', 30); } };
      const tray = (g, q, dx, t, live) => { const c = cell(q); g.save(); g.translate(dx, 0); box(g, 10, 96, 340, 338, 34, 'rgba(60,10,40,.3)'); box(g, 10, 88, 340, 338, 34, '#d9e2f2', INK, 5); box(g, 22, 100, 316, 314, 26, '#f4f8ff', '#b9c6dd', 4); for (let i = 0; i < q.size * q.size; i++) { const [x, y0] = spot(q, i), y = y0 + (q.dance ? sin(t * 5 + i * 1.7) * c * .09 : 0), odd = i === q.k, id = odd ? q.b : q.a, w = c * .74 * (odd && q.sc ? q.sc : 1), img = odd && q.bite != null ? bitten(id, q.bite) : food(id), bad = live && S.lock > S.t && S.bad === i; put(g, img, x, y, w, { rot: (odd && q.rot ? q.rot : 0) + (q.dance ? cos(t * 5 + i * 1.7) * .12 : 0) + (bad ? sin(t * 50) * .1 : 0), flip: odd && q.flip }); } g.restore(); };
      return {
        S, spot, pick, down(x, y) { const q = S.q, c = cell(q), i = Math.floor((x - B.x) / c), j = Math.floor((y - B.y) / c); if (i >= 0 && j >= 0 && i < q.size && j < q.size) pick(j * q.size + i); }, key(k) { const q = S.q, n = q.size; if (n < 4 && k >= '1' && k <= '9') { const d = +k - 1, row = 2 - Math.floor(d / 3), col = d % 3; if (n === 3) pick(row * 3 + col); else if (d < 4) pick(d); } },
        tick(dt, t) { S.t = t; }, anim(dt) { if (S.out && (S.out.t += dt) > .24) S.out = null; },
        draw(g, t) { text(g, 'Which one is odd?', 180, 44, 32, '#fff'); if (S.out) tray(g, S.out.q, -ease.inQuad(S.out.t / .24) * 400, t); const u = t < 0 ? 1 : clamp((S.t - S.born) / .2); if (t >= -.05) tray(g, S.q, (1 - ease.outQuad(u)) * 380, t, 1); else { box(g, 10, 88, 340, 338, 34, '#d9e2f2', INK, 5); box(g, 22, 100, 316, 314, 26, '#f4f8ff', '#b9c6dd', 4); text(g, '?', 180, 262, 150, '#ff6fb5', { rot: sin(t * 4) * .1 }); } put(g, face(m.me.char, S.lock > S.t ? 'sad' : 'idle'), 180, 494, 104, { rot: sin(t * 3) * .05 }); }
      };
    }
  };
})();
