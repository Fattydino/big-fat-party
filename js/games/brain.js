/* The brainy mini-games. What they ask comes in a pack made by the host (js/brain.js): the same things in the same order for everybody.
   These are the flat ones, drawn on the 360 x 540 canvas. Quiz Derby is 3D, so it lives in arena.js. */
(() => {
  const { clamp, lerp, damp, TAU, ease } = U, { W, H, INK, food, body, face, rr, box, disc, text, put, sky, rays, inBox, slab } = Mini.K, G = Mini.games, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs;
  const TITAN = Mini.K.FONT, FRED = "'Fredoka','Trebuchet MS',sans-serif", EMO = "'Flags','Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";
  const COL = [['#ff4a5a', '#b81f35'], ['#2f9dff', '#1668b8'], ['#ffab1f', '#c97406'], ['#2fbf5a', '#1a8a3c']], GOOD = ['#35c759', '#1a8a3c'], DULL = ['#a9aebb', '#767c8c'], WRONG = ['#e8485a', '#a01f35'];
  const spec = c => People.byId[c] || {}, CREW = ['gordo', 'king', 'terry', 'bruce', 'roxy', 'kev', 'pud', 'nana'], castOf = (players, n) => [...new Set(players.map(p => p.char).concat(CREW))].slice(0, n);
  const flags = () => { try { document.fonts.load("40px 'Flags'", '🇫🇷'); } catch (e) { /* an old browser: it has its own flags */ } };

  // ---- words that wrap, as big as they will go in a box. It is asked 60 times a second, so it remembers the answer ----------------
  const memo = new Map();
  function fitted(g, s, w, h, max, min, font, wt, gap) {
    const key = [s, w, h, max, font].join('|'); let q = memo.get(key); if (q) return q; if (memo.size > 300) memo.clear();
    const ws = String(s).split(' '), at = (z, wide) => { g.font = `${wt} ${z}px ${font}`; const l = []; let c = '', ok = true; for (const x of ws) { const t = c ? c + ' ' + x : x; if (c && g.measureText(t).width > wide) { l.push(c); c = x; } else c = t; if (g.measureText(c).width > wide) ok = false; } l.push(c); return { l, ok }; };
    g.save(); let z = max, r; for (;;) { r = at(z, w); if (z <= min || (r.ok && r.l.length * z * gap <= h)) break; z--; }
    if (r.l.length > 1) { let lo = w * .4, hi = w; const n = r.l.length; for (let i = 0; i < 7; i++) { const mid = (lo + hi) / 2, t = at(z, mid); if (t.ok && t.l.length <= n) { hi = mid; r = t; } else lo = mid; } }   // lines of about the same length
    g.restore(); q = { z, l: r.l }; memo.set(key, q); return q;
  }
  function para(g, s, x, y, w, h, o = {}) {
    const font = o.font || FRED, wt = o.wt || (font === FRED ? 600 : 400), gap = o.gap || 1.1, q = fitted(g, s, w, h, o.max || 30, o.min || 11, font, wt, gap), n = q.l.length; g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); if (o.s) g.scale(o.s, o.s); if (o.a != null) g.globalAlpha *= o.a;
    g.font = `${wt} ${q.z}px ${font}`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; q.l.forEach((l, i) => { const yy = (i - (n - 1) / 2) * q.z * gap + q.z * .06; if (o.line) { g.lineWidth = o.line === 1 ? q.z * .2 : o.line; g.strokeStyle = o.ink || INK; g.strokeText(l, 0, yy, w); } g.fillStyle = o.c || INK; g.fillText(l, 0, yy, w); }); g.restore(); return q;
  }
  const pic = (g, s, x, y, z) => { g.save(); g.font = `${z}px ${EMO}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(s, x, y + z * .06); g.restore(); };

  // My own face in the corner with a speech bubble: a small line, then the thing that matters in big letters (or a picture).
  function ask(g, m, S, t, small, big, o = {}) {
    const x0 = 94, y = 12, w = 254, h = o.h || 98, k = t < 0 ? 1 : ease.outBack(clamp((S.t - S.born) / .2)), my = y + h * .72; put(g, face(m.me.char, S.mood || 'idle'), 45, y + h - 40, 90, { rot: sin(t * 3) * .05 });
    g.save(); g.translate(x0, my); g.scale(k, k); g.translate(-x0, -my); for (const p of [0, 1]) { g.beginPath(); g.moveTo(x0 + 12, my - 15); g.lineTo(x0 - 13, my + 5); g.lineTo(x0 + 12, my + 11); g.closePath(); if (p) { g.fillStyle = '#fff'; g.fill(); } else { g.lineWidth = 9; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke(); } rr(g, x0, y, w, h, 24); if (p) g.fill(); else g.stroke(); }
    if (small) para(g, small, x0 + w / 2, y + 20, w - 26, 18, { max: 15, min: 10, wt: 700, c: o.sc || '#c23a78' }); const top = small ? 32 : 10, hh = h - top - 10, cy = y + top + hh / 2; if (o.pic) pic(g, big, x0 + w / 2, cy, o.pic); else if (big) para(g, big, x0 + w / 2, cy, w - 30, hh, { max: o.max || 34, min: 13, font: o.font || TITAN, gap: 1.05, wt: o.wt }); g.restore();
  }
  // A number of things in a row right: worth more from the third one on.
  const run = (m, S, n, extra, x, y) => { S.run++; const p = n + (S.run > 2 ? extra : 0); m.add(p, S.run > 2 ? 180 : x, y, S.run > 2 ? `${S.run} in a row! +${p}` : '+' + p); if (S.run === 5) m.vox('yay'); };
  const tick = (g, x, y, z, c = '#fff') => { g.save(); g.lineCap = g.lineJoin = 'round'; for (const [w, k] of [[z * .5, INK], [z * .27, c]]) { g.lineWidth = w; g.strokeStyle = k; g.beginPath(); g.moveTo(x - z * .42, y); g.lineTo(x - z * .1, y + z * .34); g.lineTo(x + z * .48, y - z * .4); g.stroke(); } g.restore(); };
  const cross = (g, x, y, z, c = '#ff5a6a') => { g.save(); g.lineCap = 'round'; for (const [w, k] of [[z * .5, INK], [z * .27, c]]) { g.lineWidth = w; g.strokeStyle = k; g.beginPath(); g.moveTo(x - z * .36, y - z * .36); g.lineTo(x + z * .36, y + z * .36); g.moveTo(x + z * .36, y - z * .36); g.lineTo(x - z * .36, y + z * .36); g.stroke(); } g.restore(); };
  const whiff = (m, x, y, n = 9) => m.burst(x, y, { n, c: ['#a8d84a', '#c9ea7a', '#86b832'], v: 120, g: -60, s: 13, life: 1, grow: 1.6 });

  // ==== Fact or Fart? True or false, on the loo =====================================================================
  const FB = [{ x: 16, y: 420, w: 158, h: 96 }, { x: 186, y: 420, w: 158, h: 96 }], FC = [['#2fbf5a', '#1a8a3c'], ['#b0702f', '#74401a']];
  G.fact = {
    food: ['looroll'], bodies: ['idle', 'shock'],
    back(g) {
      sky(g, ['#c8f6f2', '#8adbe4'], 0, 400); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 3; g.beginPath(); for (let y = 18; y < 400; y += 42) { g.moveTo(-10, y); g.lineTo(370, y); for (let x = (y / 42 | 0) % 2 ? 0 : 30; x < 370; x += 60) { g.moveTo(x, y); g.lineTo(x, y + 42); } } g.stroke(); g.fillStyle = '#4b86cf'; g.fillRect(-10, 392, 380, 160); g.fillStyle = '#5f9ae0'; for (let i = 0; i < 30; i++) g.fillRect((i % 10) * 44 - 20 + (Math.floor(i / 10) % 2) * 22, 392 + Math.floor(i / 10) * 50, 22, 50); g.fillStyle = INK; g.fillRect(-10, 389, 380, 5); box(g, 296, 34, 62, 14, 6, '#d8dee8', INK, 3); put(g, food('looroll'), 326, 62, 58);
    },
    make(m) {
      const Q = m.q, S = { i: 0, t: 0, born: 0, st: 'ask', at: 0, run: 0, hit: -1, ht: 0, note: null, ok: 0, wob: 0 }, c = spec(m.me.char);
      const next = () => { const q = Q[S.i]; S.note = q && q[1] && q[2] ? q[2] : null; S.i++; if (S.i >= Q.length) return m.finish('All read!'); S.st = 'ask'; S.born = S.t; m.sfx('card', { v: .5 }); };
      const pick = v => {
        const q = Q[S.i]; if (S.st !== 'ask' || !q) return; const b = FB[v ? 0 : 1], x = b.x + b.w / 2; S.hit = v ? 0 : 1; S.ht = .2; S.at = S.t; S.ok = v === q[1]; S.st = 'said'; S.wob = 1; if (!v) { m.sfx('fart', { r: .8 + Math.random() * .5 }); whiff(m, 180, 372); }
        if (S.ok) { m.sfx(v ? 'right' : 'coin', { gap: 20 }); run(m, S, 2, 1, x, 400); if (v) m.burst(x, 440, { n: 12, c: ['#ffd21f', '#fff', '#7bff8a'] }); } else { S.run = 0; m.add(-2, x, 400); m.sfx('wrong'); m.vox('groan'); m.shake(9); }
      };
      return {
        S, pick, down(x, y) { const i = FB.findIndex(b => inBox(x, y, b, 7)); if (i >= 0) pick(i ? 0 : 1); }, key(k) { if (k === 'left' || k === '1' || k === 't') pick(1); else if (k === 'right' || k === '2' || k === 'f') pick(0); },
        tick(dt, t) { S.t = t; if (S.st === 'said' && t - S.at > (S.ok ? .62 : 2.1)) next(); }, anim(dt) { if ((S.ht -= dt) <= 0) S.hit = -1; S.wob = damp(S.wob, 0, 6, dt); },
        draw(g, t) {
          const q = Q[S.i] || ['', 1, ''], said = S.st === 'said', w = S.wob; const bad = said && !S.ok;
          // the throne, two short legs, and me
          g.lineWidth = 4; g.strokeStyle = INK; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(88, 356); g.quadraticCurveTo(96, 396, 134, 404); g.lineTo(140, 416); g.lineTo(220, 416); g.lineTo(226, 404); g.quadraticCurveTo(264, 396, 272, 356); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#dfe9f5'; g.beginPath(); g.moveTo(222, 401); g.quadraticCurveTo(256, 392, 266, 362); g.lineTo(248, 362); g.quadraticCurveTo(240, 386, 214, 400); g.closePath(); g.fill(); box(g, 76, 346, 208, 17, 9, '#ffe08a', INK, 4);
          put(g, body(m.me.char, bad ? 'shock' : 'idle'), 180, 150 + sin(t * 2.4) * 2 - w * 5, 296, { sx: 1 + w * .03, sy: 1 - w * .03 });
          for (const s of [-1, 1]) { const x = 180 + s * 46; box(g, x - 15, 340, 30, 52, 12, c.skin || '#ffc7a1', INK, 4); disc(g, x + s * 5, 403, 26, c.shoes || '#6b3a1c', INK, 4, 12); disc(g, x, 388, 28, c.pants || '#2f62b8', INK, 4, 11); }
          // the paper
          const k = t < 0 ? 1 : ease.outBack(clamp((S.t - S.born) / .24)); g.save(); g.translate(180, 230); g.rotate(-.022 + (1 - k) * .1 + sin(t * 1.7) * .008); g.scale(lerp(.8, 1, k), 1); box(g, -154, -116, 316, 240, 5, '#dccfb0', INK, 4); box(g, -160, -122, 316, 240, 5, '#fdf8ea', INK, 4);
          text(g, 'THE DAILY BLOAT', -2, -99, 25, INK, { line: 0, max: 290 }); g.fillStyle = INK; g.fillRect(-148, -83, 292, 2.5); g.fillRect(-148, -65, 292, 1.5); para(g, 'All the news that fits. Nothing else does.', -2, -74, 280, 13, { max: 11.5, wt: 600, c: '#7a6350' });
          if (t < 0 && t > -90) para(g, 'Ready to read?', -2, -2, 282, 104, { max: 34, wt: 700 }); else para(g, q[0], -2, -6, 286, 108, { max: 27, min: 14, wt: 700, a: bad ? .3 : 1 });
          g.fillStyle = 'rgba(58,16,48,.35)'; g.fillRect(-148, 54, 292, 1.5); if (bad) para(g, q[1] ? 'It is true!' + (q[2] ? ' ' + q[2] : '') : q[2] || 'Completely made up.', -2, 86, 288, 54, { max: 19, wt: 700, c: '#c01f38' }); else if (S.note) { para(g, 'About that last one:', -2, 66, 280, 13, { max: 11.5, c: '#a08a70' }); para(g, S.note, -2, 91, 288, 34, { max: 15, wt: 600, c: '#5a4335' }); } else { g.fillStyle = 'rgba(58,16,48,.13)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) g.fillRect(-148 + j * 100, 64 + i * 12, i === 3 ? 58 : 92, 5.5); }
          if (said) { const u = clamp((S.t - S.at) / .13), z = lerp(2.1, 1, u), f = q[1]; g.save(); g.translate(bad ? 0 : -2, bad ? -12 : -4); g.rotate(-.16); g.scale(z, z); g.globalAlpha = u; box(g, -92, -34, 184, 68, 12, 'rgba(255,255,255,.88)', f ? '#1f9a44' : '#8a4f1c', 7); text(g, f ? 'FACT!' : 'FART!', 0, 1, 50, f ? '#1f9a44' : '#8a4f1c', { line: 0 }); g.restore(); }
          for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { rr(g, s < 0 ? -174 : 142, -22 + i * 14, 30, 14, 7); g.fillStyle = c.skin || '#ffc7a1'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); } g.restore();
          FB.forEach((b, i) => { const off = said && S.hit !== i, dn = S.hit === i ? 7 : 0, cc = off ? DULL : FC[i]; slab(g, b, cc[0], cc[1], dn); const y = b.y + b.h / 2 + 5 + dn; text(g, i ? 'FART' : 'FACT', b.x + b.w / 2, y - 6, 39, '#fff'); if (m.keys) text(g, i ? '▶' : '◀', b.x + b.w / 2, y + 27, 14, 'rgba(255,255,255,.85)', { line: 0 }); else text(g, i ? 'rubbish' : 'true', b.x + b.w / 2, y + 26, 16, 'rgba(255,255,255,.92)', { line: 0, font: FRED }); });
        }
      };
    }
  };

  // ==== Weigh It Up: which is more? One number is on show, the other is not ===========================================
  G.higher = {
    faces: ['think', 'happy', 'sad'], food: ['burger'], load: players => castOf(players, 5).flatMap(c => [() => body(c, 'idle'), () => body(c, 'shock')]),
    back(g) { sky(g, ['#ffb26b', '#ff7f7a', '#e85a94'], 0, 470); rays(g, 180, 330, 'rgba(255,255,255,.13)', 18, .1); g.fillStyle = '#7a2a6a'; g.beginPath(); g.ellipse(180, 540, 300, 74, 0, 0, TAU); g.fill(); g.fillStyle = '#96387f'; g.beginPath(); g.ellipse(180, 548, 300, 74, 0, 0, TAU); g.fill(); },
    make(m) {
      const Q = m.q, cast = castOf(m.players, 5), S = { c: 0, i: 0, t: 0, born: 0, st: 'ask', at: 0, run: 0, mood: 'think', tilt: 0, tv: 0, aim: 0, n: 0, pick: -1, ok: 0, p: [null, null], off: [] };
      const drop = s => { S.p[s] = { c: cast[S.n++ % cast.length], y: -330 - s * 40, v: 0, land: 0, bump: 0 }; }, item = i => { const q = Q[S.c]; return q && { n: q[3][i], l: q[4][i], v: q[5][i], sub: q[6][i] }; }, side = i => i % 2; drop(0); drop(1);
      const next = () => {
        const q = Q[S.c], old = side(S.i); S.pick = -1; S.mood = 'think'; S.st = 'ask'; S.i++; if (S.i + 1 >= q[3].length) { S.c++; S.i = 0; if (S.c >= Q.length) return m.finish('All weighed!'); S.born = S.t; m.sfx('whoosh', { v: .6 }); for (const s of [0, 1]) if (S.p[s]) { throwOff(s, s === old ? S.win !== s : S.win !== s); drop(s); } S.i = 0; } else { throwOff(old, S.win !== old); drop(old); } S.aim = 0;
      };
      function throwOff(s, up) { const p = S.p[s]; if (!p || p.y < -200) return; S.off.push({ c: p.c, x: 180 + (s ? 1 : -1) * 112, y: 336, vx: (s ? 1 : -1) * (up ? 60 : 210), vy: up ? -900 : -160, a: 0, w: (s ? 1 : -1) * (up ? 7 : 9) }); m.sfx(up ? 'boing' : 'thud'); m.vox(up ? 'yell' : 'oof', { char: p.c }, { v: .7 }); }
      const pick = s => {
        if (S.st !== 'ask' || !Q[S.c]) return; const a = item(S.i), b = item(S.i + 1), dir = Q[S.c][2], w = dir * (b.v - a.v) > 0 ? side(S.i + 1) : side(S.i), x = s ? 268 : 92; S.win = w; S.pick = s; S.st = 'said'; S.at = S.t; S.ok = s === w; S.aim = w ? 1 : -1; m.sfx('tick'); setTimeout(() => m.sfx('thud', { v: .8 }), 120);
        if (S.ok) { run(m, S, 2, 1, x, 316); m.sfx('coin'); S.mood = 'happy'; m.burst(x, 170, { n: 12, c: ['#ffd21f', '#fff', '#7bff8a'] }); } else { S.run = 0; m.add(-2, x, 316); m.sfx('wrong'); m.shake(8); S.mood = 'sad'; }
      };
      return {
        S, pick, down(x, y) { if (y > 108) pick(x < 180 ? 0 : 1); }, key(k) { if (k === 'left' || k === '1') pick(0); else if (k === 'right' || k === '2') pick(1); },
        tick(dt, t) { S.t = t; if (S.st === 'said' && t - S.at > (S.ok ? .85 : 1.75)) next(); },
        anim(dt) {
          const f = S.aim * .2 + (S.st === 'ask' ? sin(S.t * 2.6) * .022 : 0); S.tv += ((f - S.tilt) * 190 - S.tv * 15) * dt; S.tilt = clamp(S.tilt + S.tv * dt, -.27, .27);
          S.p.forEach((p, s) => { if (!p) return; if (p.y < 0) { p.v += 2300 * dt; p.y += p.v * dt; if (p.y >= 0) { p.y = 0; p.bump = 1; S.tv += (s ? 1 : -1) * 1.4; if (S.t > 0) { m.sfx('bounce', { v: .6 }); m.vox('oof', { char: p.c }, { v: .45 }); } } } p.bump = damp(p.bump, 0, 7, dt); });
          for (let i = S.off.length - 1; i >= 0; i--) { const o = S.off[i]; o.vy += 1500 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.a += o.w * dt; if (o.y > 700 || o.y < -200) S.off.splice(i, 1); }
        },
        draw(g, t) {
          const q = Q[S.c]; if (!q) return; const a = S.tilt, ca = cos(a), sa = sin(a), px = 180, py = 424, said = S.st === 'said', known = side(S.i);
          put(g, food('burger'), 180, 474, 124); for (const o of S.off) if (o.y < 420 || o.vx) put(g, body(o.c, 'shock'), o.x, o.y, 118, { rot: o.a });
          g.save(); g.translate(px, py); g.rotate(a); box(g, -166, -8, 332, 20, 10, '#ffcf4a', INK, 4.5); g.fillStyle = 'rgba(255,255,255,.4)'; rr(g, -156, -4, 312, 5, 3); g.fill(); g.restore();
          S.p.forEach((p, s) => { if (!p) return; const d = (s ? 1 : -1) * 112, x = px + d * ca, y = py + d * sa - 58 + p.y, b = p.bump; put(g, body(p.c, said && S.win !== s ? 'shock' : 'idle'), x, y + b * 8, 128, { sx: 1 + b * .14, sy: 1 - b * .14, rot: a * .6 }); });
          // the two signs
          for (const s of [0, 1]) {
            const isK = s === known, i = isK ? S.i : S.i + 1, it = item(i); if (!it) continue; const x = 10 + s * 174, y = 122, w = 166, h = 158, won = said && S.win === s, col = !said ? COL[s ? 2 : 1] : won ? GOOD : DULL, k = t < 0 ? 1 : ease.outBack(clamp((S.t - (S.i || isK ? S.at + .85 : S.born)) / .2)); void k;
            slab(g, { x, y, w, h: h - 8 }, col[0], col[1], S.pick === s ? 5 : 0, 20); const dy = S.pick === s ? 5 : 0; box(g, x + 9, y + 20 + dy, w - 18, 70, 14, '#fff'); para(g, it.n, x + w / 2, y + (it.sub ? 47 : 55) + dy, w - 30, it.sub ? 40 : 60, { max: 23, min: 11, wt: 700 }); if (it.sub) para(g, it.sub, x + w / 2, y + 78 + dy, w - 30, 16, { max: 13, min: 9, c: '#8a6a80' });
            const vy = y + 117 + dy; if (t < 0 && t > -90) text(g, '?', x + w / 2, vy, 40); else if (isK || said) { const roll = said && !isK && S.t - S.at < .3, l = roll ? it.l.replace(/\d/g, () => String(Math.floor(Math.random() * 10))) : it.l; text(g, l, x + w / 2, q[1] && q[1] !== '°C' ? vy - 7 : vy + 1, 31, '#fff', { max: w - 24 }); if (q[1] && q[1] !== '°C') text(g, q[1], x + w / 2, vy + 17, 14, '#fff', { max: w - 20, font: FRED, line: 4 }); } else text(g, '?', x + w / 2, vy, 44 + sin(t * 5) * 3, '#fff');
          }
          ask(g, m, S, t, S.run > 2 ? `${S.run} in a row!` : 'Tap your answer', q[0], { max: 30 });
        }
      };
    }
  };

  // ==== Queue Jumpers: put them in order ==================================================================================
  G.order = {
    faces: ['think', 'happy', 'sad'], load: players => castOf(players, 5).map(c => () => face(c, 'idle')),
    back(g) { sky(g, ['#b59bff', '#8a63e8']); for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#ff5f8f' : '#fff6ea'; g.beginPath(); g.moveTo(i * 32 - 8, -10); g.lineTo(i * 32 + 24, -10); g.lineTo(i * 32 + 24, 4); g.arc(i * 32 + 8, 4, 16, 0, PI); g.closePath(); g.fill(); } g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 26; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(i * 60 - 80, 560); g.lineTo(i * 60 + 60, 110); g.stroke(); } },
    make(m) {
      const Q = m.q, cast = castOf(m.players, 5), S = { i: -1, t: 0, born: 0, st: 'ask', at: 0, run: 0, mood: 'think', rows: [], sel: [], ok: 0 };
      const deal = () => { S.i++; const q = Q[S.i]; if (!q) return m.finish('All served!'); const n = q[1].length; let l; do l = m.r.shuffle(U.range ? U.range(n) : q[1].map((_, i) => i)); while (l.every((v, i) => v === i)); S.rows = l.map((r, i) => ({ r, at: i, y: 0, c: cast[(S.i + i) % cast.length], pop: 0 })); S.rows.forEach(o => { o.y = 600 + o.at * 60; }); S.sel = []; S.st = 'ask'; S.born = S.t; S.mood = 'think'; if (S.i) m.sfx('whoosh', { v: .5 }); };
      const geo = () => { const n = S.rows.length || 3, h = n > 4 ? 71 : 88, gap = n > 4 ? 10 : 14; return { n, h, gap, y0: 124 + (404 - n * h - (n - 1) * gap) / 2 }; }, yOf = i => { const q = geo(); return q.y0 + i * (q.h + q.gap); }; deal();
      const pick = i => {
        if (S.st === 'show') { if (S.t - S.at > .8) deal(); return; } if (S.st !== 'ask') return; const o = S.rows[i]; if (!o) return; const k = S.sel.indexOf(o); if (k >= 0) { S.sel.splice(k); m.sfx('click'); return; } S.sel.push(o); o.pop = 1; m.sfx('pick', { r: .8 + S.sel.length * .13, exact: 1 }); m.vox('ooh', { char: o.c }, { v: .4 }); if (S.sel.length === S.rows.length) { S.st = 'wait'; S.at = S.t; }
      };
      const judge = () => { const n = S.rows.length, right = S.sel.filter((o, i) => o.r === i).length; S.sel.forEach((o, i) => { o.ok = o.r === i; o.at = o.r; }); S.st = 'show'; S.at = S.t; S.ok = right === n; if (S.ok) { S.run++; m.add(n + 3, 180, 330, `Perfect! +${n + 3}`); m.sfx('right'); m.vox('yay'); S.mood = 'happy'; m.burst(180, 330, { n: 22, c: ['#ffd21f', '#fff', '#7bff8a', '#ff7ac0'], v: 280 }); } else { S.run = 0; S.mood = 'sad'; const p = right * 2 >= n ? right : 0; m.sfx('wrong'); if (p) m.add(p, 180, 330, `${right} in the right place. +${p}`); else m.say('What a mess!', 180, 330, '#ff6b6b', 34); } };
      return {
        S, pick, down(x, y) { const q = geo(), i = S.rows.findIndex(o => y > o.y - q.gap / 2 && y < o.y + q.h + q.gap / 2); if (i >= 0 || S.st === 'show') pick(i); }, key(k) { if (k >= '1' && k <= '5') pick(S.rows.findIndex(o => o.at === +k - 1)); else if (S.st === 'show' && (k === 'tap' || k === 'enter')) pick(0); },
        tick(dt, t) { S.t = t; if (S.st === 'wait' && t - S.at > .4) judge(); else if (S.st === 'show' && t - S.at > (S.ok ? 1.7 : 2.8)) deal(); },
        anim(dt) { for (const o of S.rows) { o.y = damp(o.y, yOf(o.at), S.st === 'show' ? 6 : 13, dt); o.pop = damp(o.pop, 0, 8, dt); } },
        draw(g, t) {
          const q = Q[S.i] || Q[Q.length - 1]; if (!q) return; const { h } = geo(), show = S.st === 'show', hid = t < 0 && t > -90;
          for (const o of S.rows.slice().sort((a, b) => a.pop - b.pop)) {
            const n = S.sel.indexOf(o), on = n >= 0, y = o.y, x = 62 + o.pop * 7, w = 288, c = show ? (o.ok ? GOOD : WRONG) : on ? ['#ffcf3a', '#c98a06'] : ['#ffffff', '#c9b8e8']; slab(g, { x, y, w, h: h - 8 }, c[0], c[1], on && !show ? 4 : 0, 18); const dy = on && !show ? 4 : 0, cy = y + (h - 8) / 2 + dy + 3, ink = show ? '#fff' : INK, tail = show ? 92 : 14; put(g, face(o.c, 'idle'), 34, y + h / 2 - o.pop * 8, h > 80 ? 72 : 60);
            if (hid) { text(g, '?', x + w / 2, cy, 34, INK, { line: 0 }); continue; } const sub = q[4][o.r]; para(g, q[1][o.r], x + 16 + (w - 16 - tail) / 2, cy - (sub ? 9 : 0), w - 24 - tail, h - (sub ? 38 : 22), { max: 24, min: 12, wt: 700, c: ink }); if (sub) para(g, sub, x + 16 + (w - 16 - tail) / 2, y + h - 21 + dy, w - 24 - tail, 16, { max: 14, min: 9, c: show ? 'rgba(255,255,255,.9)' : '#8a6a80' });
            if (show) { text(g, q[2][o.r], x + w - 49, cy - (q[3] && q[3] !== '°C' ? 8 : 0), 25, '#fff', { max: 82 }); if (q[3] && q[3] !== '°C') text(g, q[3], x + w - 49, cy + 15, 13, '#fff', { max: 84, font: FRED, line: 4 }); } if (on) { disc(g, 60, y + 13, 17 + o.pop * 9, show ? (o.ok ? '#1f9a44' : '#c01f38') : '#ff3b4e', INK, 4); text(g, String(n + 1), 60, y + 12, 21, '#fff', { line: 0 }); } else if (m.keys && !show) text(g, String(o.at + 1), x + w - 14, y + 15, 14, '#b8a4d8', { line: 0 });
          }
          ask(g, m, S, t, show ? 'The right order:' : S.sel.length ? `${S.sel.length} of ${S.rows.length}. Tap again to undo` : 'Tap them in order', q[0], { max: 31 });
        }
      };
    }
  };

  // ==== All You Can Eat: eat everything that fits the menu ==============================================================
  const PLATES = Array.from({ length: 12 }, (_, i) => ({ x: 63 + (i % 3) * 117, y: 168 + Math.floor(i / 3) * 95 })), GIVE = { x: 118, y: 505, w: 124, h: 30 };
  G.lot = {
    faces: ['idle', 'eat', 'sad', 'happy'],
    back(g) { sky(g, ['#3fc97a', '#1f9a5a']); g.fillStyle = 'rgba(255,255,255,.13)'; for (let y = -1; y < 14; y++) for (let x = 0; x < 10; x++) if ((x + y) % 2) g.fillRect(x * 40 - 20, y * 40, 40, 40); },
    make(m) {
      const Q = m.q, S = { i: -1, t: 0, born: 0, st: 'eat', at: 0, mood: 'idle', mt: 0, lock: 0, left: 0, last: 0, l: [], run: 0 };
      const lay = () => { S.i++; const q = Q[S.i]; if (!q) return m.finish('Stuffed!'); S.l = m.r.shuffle(q[1].map(n => ({ n, y: 1 })).concat(q[2].map(n => ({ n, y: 0 })))).map((o, i) => Object.assign(o, { x: PLATES[i].x, y0: PLATES[i].y, st: 0, k: 0, d: i * .035 })); S.left = q[1].length; S.st = 'eat'; S.born = S.last = S.t; if (S.i) m.sfx('whoosh', { v: .5 }); }; lay();
      const clear = give => { S.st = 'done'; S.at = S.t; S.gave = give; if (!give) { m.add(2, 180, 330, 'Clean plates! +2'); m.sfx('burp'); m.vox('yum'); S.mood = 'happy'; S.mt = 1.2; m.burst(180, 330, { n: 22, c: ['#ffd21f', '#fff', '#7bff8a'], v: 280 }); } else { S.mood = 'sad'; S.mt = 1.6; m.sfx('aww', { v: .7 }); } };
      const pick = i => { const o = S.l[i]; if (!o || S.st !== 'eat' || o.st || S.t < S.lock) return; o.k = 1; if (o.y) { o.st = 1; S.left--; S.last = S.t; m.add(1, o.x, o.y0 - 24); m.sfx('munch', { gap: 20 }); S.mood = 'eat'; S.mt = .5; m.burst(o.x, o.y0, { n: 10, c: ['#ffcf86', '#e8a24c', '#fff'], v: 170 }); if (!S.left) clear(0); } else { o.st = 2; S.lock = S.t + .6; m.add(-1, o.x, o.y0 - 24); m.sfx('wrong', { v: .8 }); m.vox('groan'); m.shake(7); S.mood = 'sad'; S.mt = .8; } };
      const skip = () => { if (S.st === 'eat' && S.t - S.last > 5) clear(1); };
      return {
        S, pick, skip, down(x, y) { if (y > 492 && S.t - S.last > 5) return skip(); const i = S.l.findIndex(o => abs(x - o.x) < 58 && abs(y - o.y0) < 46); if (i >= 0) pick(i); }, key(k) { if (k === 'enter' || k === 'tap') skip(); },
        tick(dt, t) { S.t = t; S.mt -= dt; if (S.mt <= 0) S.mood = 'idle'; if (S.st === 'done' && t - S.at > (S.gave ? 1.9 : 1)) lay(); }, anim(dt) { for (const o of S.l) o.k = damp(o.k, 0, 9, dt); },
        draw(g, t) {
          const q = Q[S.i] || Q[Q.length - 1]; if (!q) return; const hid = t < 0 && t > -90, done = S.st === 'done';
          for (const o of S.l) {
            const u = t < 0 ? 1 : ease.outBack(clamp((S.t - S.born - o.d) / .22)); if (u <= 0) continue; const z = u * (1 + o.k * .1), x = o.x, y = o.y0; g.save(); g.translate(x, y); g.scale(z, z); disc(g, 0, 7, 55, 'rgba(10,60,30,.4)', null, 0, 40); disc(g, 0, 0, 55, o.st === 1 ? '#f4fbff' : '#ffffff', INK, 4, 39); disc(g, 0, 0, 46, null, o.st === 2 ? '#ffb3bd' : '#d3e2f2', 3, 31);
            if (o.st === 1) { g.fillStyle = '#c98a4a'; for (const [a, b, r] of [[-18, 5, 3], [9, -8, 2.4], [20, 9, 3.4], [-4, 14, 2.2], [2, 3, 2]]) { g.beginPath(); g.arc(a, b, r, 0, TAU); g.fill(); } tick(g, 0, -1, 30, '#35c759'); } else if (hid) text(g, '?', 0, 0, 28, INK, { line: 0 }); else { const miss = done && S.gave && o.y; if (miss) disc(g, 0, 0, 51, '#ffd84a', INK, 4, 35); para(g, o.n, 0, 0, 94, 50, { max: 19, min: 10, wt: 700, gap: 1.03, c: o.st === 2 ? '#c9a0aa' : INK }); if (o.st === 2) cross(g, 36, -24, 26); } g.restore();
          }
          if (!hid && !done && S.t - S.last > 5) { slab(g, GIVE, '#fff', '#b8d8c4', 0, 14); text(g, 'No idea. Next!', 180, 521, 15, INK, { line: 0 }); } ask(g, m, S, t, done ? (S.gave ? 'You missed these:' : 'Delicious!') : `Eat ${S.left} more`, q[0].charAt(0).toUpperCase() + q[0].slice(1), { max: 29 });
        }
      };
    }
  };

  // ==== Blurry Buffet: what is on the plate? =======================================================================================
  const BB = [0, 1, 2, 3].map(i => ({ x: 14 + (i % 2) * 169, y: 396 + Math.floor(i / 2) * 70, w: 163, h: 56 })), CLEAR = 7;
  G.blur = {
    faces: ['think', 'happy', 'sad'], food: ['cloche'], load() { flags(); },
    back(g) { sky(g, ['#e0475a', '#a11f3a'], 0, 400); for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? 'rgba(70,0,20,.22)' : 'rgba(255,255,255,.07)'; g.fillRect(i * 30 - 10, 0, 30, 330); } g.fillStyle = '#fff6ea'; g.beginPath(); g.ellipse(180, 372, 262, 78, 0, 0, TAU); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#fff6ea'; g.fillRect(-10, 372, 380, 180); g.fillStyle = 'rgba(224,71,90,.13)'; for (let i = 0; i < 10; i += 2) g.fillRect(i * 40 - 10, 372, 40, 180); },
    make(m) {
      const Q = m.q, S = { i: -1, t: 0, born: 0, st: 'ask', at: 0, run: 0, mood: 'think', pick: -1, ok: 0, mips: [] }, tiny = document.createElement('canvas');
      const serve = () => {
        S.i++; const q = Q[S.i]; if (!q) return m.finish('All gone!'); S.st = 'ask'; S.pick = -1; S.born = S.t; S.mood = 'think'; if (S.i) m.sfx('pop', { v: .7 });
        // the picture, and copies of it at half the size, a quarter... to make big blocks from
        S.mips = []; let c = document.createElement('canvas'); c.width = c.height = 256; let x = c.getContext('2d'); x.font = `196px ${EMO}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(q[0], 128, 140); S.mips.push(c); for (let z = 128; z > 3; z /= 2) { const d = document.createElement('canvas'); d.width = d.height = z; x = d.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, z, z); S.mips.push(d); c = d; }
      }; serve();
      const age = () => Math.max(0, S.t - S.born - .15), worth = () => Math.round(lerp(10, 3, clamp(age() / CLEAR)));
      const pick = i => {
        const q = Q[S.i]; if (S.st !== 'ask' || !q || q[1][i] == null) return; S.pick = i; S.st = 'said'; S.at = S.t; S.ok = i === q[2]; const b = BB[i], x = b.x + b.w / 2;
        if (S.ok) { const p = worth(); S.run++; m.add(p, 180, 190, p > 8 ? `WOW! +${p}` : '+' + p); m.sfx('right'); m.sfx('munch'); if (p > 8) m.vox('yum'); S.mood = 'happy'; m.burst(180, 236, { n: 18, c: ['#ffd21f', '#fff', '#ff7ac0', '#7bff8a'], v: 260 }); } else { S.run = 0; m.add(-4, x, b.y); m.sfx('wrong'); m.vox('groan'); m.shake(8); S.mood = 'sad'; }
      };
      return {
        S, pick, down(x, y) { const i = BB.findIndex(b => inBox(x, y, b, 6)); if (i >= 0) pick(i); }, key(k) { if (k >= '1' && k <= '4') pick(+k - 1); }, tick(dt, t) { S.t = t; if (S.st === 'said' && t - S.at > (S.ok ? .95 : 1.7)) serve(); }, anim() {},
        draw(g, t) {
          const q = Q[S.i] || Q[Q.length - 1]; if (!q) return; const said = S.st === 'said', hid = t < 0 && t > -90, cx = 180, cy = 242; disc(g, cx, cy + 90, 134, 'rgba(58,16,48,.28)', null, 0, 26); disc(g, cx, cy, 126, '#e9f1fb', INK, 5); disc(g, cx, cy, 104, '#ffffff', '#c8d8ea', 4); disc(g, cx, cy, 126, null, 'rgba(255,255,255,.0)', 0);
          if (hid) put(g, food('cloche'), cx, cy - 6, 226); else {
            const u = clamp(age() / CLEAR), n = said || u >= 1 ? 256 : Math.max(4, Math.round(4 * Math.pow(46 / 4, Math.pow(u, .86)))), z = 176; if (n === 256) g.drawImage(S.mips[0], cx - z / 2, cy - z / 2, z, z); else { const src = S.mips.find((c, i) => !S.mips[i + 1] || S.mips[i + 1].width < n) || S.mips[0]; tiny.width = tiny.height = n; const x = tiny.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, n, n); g.save(); g.beginPath(); g.arc(cx, cy, 101, 0, TAU); g.clip(); g.imageSmoothingEnabled = false; g.drawImage(tiny, cx - z / 2, cy - z / 2, z, z); g.restore(); }
            const lid = clamp((S.t - S.born) / .32); if (lid < 1) put(g, food('cloche'), cx + lid * 60, cy - 6 - lid * 330, 226, { rot: lid * .7 });
          }
          if (!said && !hid) { const p = worth(); g.save(); g.translate(306, 158); g.rotate(.1); disc(g, 0, 0, 31, '#ffd21f', INK, 4.5); text(g, String(p), 0, -3, 28, INK, { line: 0 }); text(g, 'points', 0, 17, 10.5, INK, { line: 0, font: FRED }); g.restore(); }
          BB.forEach((b, i) => { const right = said && i === q[2], bad = said && S.pick === i && !S.ok, c = right ? GOOD : bad ? WRONG : said ? DULL : COL[i], dn = S.pick === i ? 5 : 0; slab(g, b, c[0], c[1], dn, 18); if (!hid) para(g, q[1][i], b.x + b.w / 2, b.y + b.h / 2 + 4 + dn, b.w - 20, b.h - 14, { max: 24, min: 12, font: TITAN, c: '#fff', line: 1, gap: 1.02 }); if (m.keys && !hid) text(g, String(i + 1), b.x + 13, b.y + 13 + dn, 12, 'rgba(255,255,255,.9)', { line: 0 }); });
          ask(g, m, S, t, S.run > 2 ? `${S.run} in a row!` : 'Quick, before it is worth nothing', said && !S.ok ? `It's: ${q[1][q[2]]}` : 'What is on the plate?', { h: 90, max: 26 });
        }
      };
    }
  };

  // ==== Alphabet Soup: fish the answer out of the soup ==============================================================================
  const SKIP = { x: 262, y: 500, w: 90, h: 32 };
  G.soup = {
    faces: ['think', 'happy', 'sad', 'eat'],
    back(g) { sky(g, ['#ffd76a', '#ffb13f']); g.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 60; i++) { const x = (i % 8) * 50 + (Math.floor(i / 8) % 2) * 25, y = Math.floor(i / 8) * 74; disc(g, x, y, 13, 'rgba(255,255,255,.2)'); } disc(g, 180, 398, 172, 'rgba(120,50,0,.28)', null, 0, 146); disc(g, 180, 374, 172, '#4aa8ff', INK, 5, 152); disc(g, 180, 371, 160, '#eaf5ff', INK, 4, 140); disc(g, 180, 377, 149, '#e8551f', INK, 3, 129); disc(g, 180, 382, 143, '#ff7a2f', null, 0, 121); for (const [x, y, r] of [[96, 330, 9], [262, 342, 7], [130, 452, 8], [236, 446, 10], [180, 300, 6]]) disc(g, x, y, r, 'rgba(255,220,120,.55)', null, 0, r * .75); },
    make(m) {
      const Q = m.q, S = { i: -1, t: 0, born: 0, st: 'ask', at: 0, last: 0, mood: 'think', mt: 0, lock: 0, w: '', got: 0, l: [], fly: [], run: 0, hint: 0 };
      const SPOTS = [[0, -84], [88, -58], [118, 4], [84, 62], [0, 88], [-84, 62], [-118, 4], [-88, -58], [-44, -30], [44, -30], [-50, 28], [2, 30], [52, 26]];
      const ladle = () => {
        S.i++; const q = Q[S.i]; if (!q) return m.finish('All gone!'); S.w = q[1]; S.got = 0; S.st = 'ask'; S.born = S.last = S.t; S.mood = 'think'; S.hint = 0; const need = [...S.w], more = []; const extra = Math.min(13 - need.length, S.i < 3 ? 3 : S.i < 7 ? 4 : 5), pool = 'EEAIORNTSLCDUPMGHBKWFY'; while (more.length < extra) { const c = pool[m.r.int(0, pool.length - 1)]; if (!need.includes(c) && !more.includes(c)) more.push(c); }
        const pos = m.r.shuffle(SPOTS).slice(0, need.length + more.length); S.l = m.r.shuffle(need.concat(more)).map((c, i) => ({ c, x: 180 + pos[i][0] + m.r.range(-4, 4), y: 380 + pos[i][1] + m.r.range(-3, 3), p: m.r() * 6, on: 1, k: 0, a: m.r.range(-.25, .25) })); if (S.i) m.sfx('pour', { v: .5 });
      }; ladle();
      const slot = i => { const n = S.w.length, w = Math.min(38, 316 / n); return { x: 180 + (i - (n - 1) / 2) * w, y: 184, w }; };
      const pick = o => {
        if (S.st !== 'ask' || !o || !o.on || S.t < S.lock) return; const want = S.w[S.got]; if (o.c === want) { o.on = 0; S.fly.push({ c: o.c, x: o.x, y: o.y, i: S.got, u: 0 }); S.got++; S.last = S.t; S.hint = Math.max(0, S.hint); m.add(1, o.x, o.y - 26); m.sfx('pop', { r: .8 + S.got * .08, exact: 1 }); if (S.got === S.w.length) { S.st = 'yes'; S.at = S.t; const b = S.w.length > 7 ? 5 : 3; m.add(b, 180, 232, `Slurp! +${b}`); m.sfx('coin'); m.vox('yum'); S.mood = 'eat'; m.burst(180, 184, { n: 20, c: ['#ffd21f', '#fff', '#7bff8a', '#ff7ac0'], v: 260 }); } }
        else { o.k = 1; S.lock = S.t + .45; m.add(-1, o.x, o.y - 26); m.sfx('wrong', { v: .7 }); S.mood = 'sad'; S.mt = .7; m.shake(5); }
      };
      const skip = () => { if (S.st !== 'ask' || S.t - S.born < 3) return; S.st = 'no'; S.at = S.t; S.mood = 'sad'; m.sfx('aww', { v: .6 }); }, late = () => S.t - S.last > (S.hint ? 2.6 : 6);
      return {
        S, pick, skip, down(x, y) { if (inBox(x, y, SKIP, 6)) return skip(); let b = null, d = 34; for (const o of S.l) { const q = Math.hypot(o.x - x, o.y - y); if (o.on && q < d) { d = q; b = o; } } if (b) pick(b); },
        key(k) { if (/^[a-z]$/.test(k)) { const c = k.toUpperCase(), o = S.l.find(q => q.on && q.c === c); if (o) pick(o); else if (S.st === 'ask' && S.t >= S.lock) { S.lock = S.t + .3; m.sfx('wrong', { v: .5 }); } } else if (k === 'enter') skip(); },
        tick(dt, t) { S.t = t; S.mt -= dt; if (S.mt <= 0 && S.st === 'ask') S.mood = 'think'; if (S.st === 'ask' && late() && !S.glow) { S.glow = 1; S.hint = 1; } if (!late()) S.glow = 0; if (S.st === 'yes' && t - S.at > 1 || S.st === 'no' && t - S.at > 1.9) ladle(); },
        anim(dt) { for (const o of S.l) o.k = damp(o.k, 0, 7, dt); for (const f of S.fly) f.u = Math.min(1, f.u + dt * 5); if (S.st === 'ask' && !S.got) S.fly = S.fly.filter(f => f.u < 1 && S.t - S.born < .1); },
        draw(g, t) {
          const q = Q[S.i] || Q[Q.length - 1]; if (!q) return; const hid = t < 0 && t > -90, n = S.w.length, no = S.st === 'no'; const want = S.st === 'ask' && S.glow ? S.l.find(o => o.on && o.c === S.w[S.got]) : null;
          for (const o of S.l) { if (!o.on) { disc(g, o.x, o.y + 4, 15, 'rgba(190,60,10,.35)', null, 0, 9); continue; } const x = o.x + sin(t * 1.3 + o.p) * 3 + sin(t * 60) * o.k * 6, y = o.y + cos(t * 1.1 + o.p) * 3, z = o === want ? 1.16 + sin(t * 9) * .1 : 1; disc(g, x, y + 5, 23 * z, 'rgba(150,40,0,.35)', null, 0, 20 * z); disc(g, x, y, 23 * z, o === want ? '#fff27a' : o.k > .3 ? '#ffb3a8' : '#fff0b8', '#a8481a', 3.5); if (!hid) text(g, o.c, x, y + 1, 29 * z, '#8a3210', { line: 0, rot: o.a }); }
          for (let i = 0; i < n; i++) { const s = slot(i); box(g, s.x - s.w / 2 + 2, s.y - 22, s.w - 4, 44, 9, i < S.got ? '#c9f5c9' : '#fff', INK, 3.5); if (i < S.got) { const f = S.fly.find(q => q.i === i); if (!f || f.u >= 1) text(g, S.w[i], s.x, s.y + 1, Math.min(29, s.w * .8), '#1f8a3c', { line: 0 }); } else if (no) text(g, S.w[i], s.x, s.y + 1, Math.min(29, s.w * .8), '#d0304a', { line: 0 }); else if (i === S.got && Math.floor(t * 3) % 2 && !hid) { g.fillStyle = '#ffb31f'; g.fillRect(s.x - s.w * .28, s.y + 12, s.w * .56, 4); } }
          for (const f of S.fly) if (f.u < 1) { const s = slot(f.i), u = ease.outCubic(f.u); text(g, f.c, lerp(f.x, s.x, u), lerp(f.y, s.y, u) - sin(u * PI) * 30, 31, '#fff'); }
          if (S.st === 'ask' && t - S.born > 3 && !hid) { slab(g, SKIP, '#fff', '#e0b060', 0, 14); text(g, 'Skip', SKIP.x + SKIP.w / 2, SKIP.y + 17, 17, INK, { line: 0 }); }
          const em = q[2] ? q[2].replace(/^\w+:/, '') : ''; if (hid) ask(g, m, S, t, '', 'Soup is served!', { h: 128 }); else { ask(g, m, S, t, no ? 'It was:' : em ? q[0] : `${n} letters`, no ? S.w : em || q[0], em && !no ? { h: 128, pic: [...em].length > 7 ? 27 : 38 } : { h: 128, font: no ? TITAN : FRED, wt: no ? 400 : 700, max: 25 }); }
        }
      };
    }
  };

  // ==== Splat the Map: throw a pie at the right country ===============================================================================
  // js/content/map.js holds the shapes, packed small. It is only fetched when this game comes up.
  const MY = 118, MW = 360, MH = 422, merc = y => Math.log(Math.tan(PI / 4 + clamp(y, -84, 84) * PI / 360)) * 180 / PI, LAND = ['#ffd54a', '#ff8a5c', '#8fd14f', '#ff9fcf', '#b79bff', '#ffb84d'], HUSH = /^(IL|PS|TW|XK|EH|CY|SO|FK)$/;   // places people argue about: no name, no fuss
  let lands = null; const views = new Map();
  function unfold() {
    const A = window.Atlas; if (lands || !A) return lands; const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', ix = {}; [...AB].forEach((c, i) => { ix[c] = i; }); const s = A.arcs, arcs = []; let i = 0;
    const num = () => { let v = 0, sh = 0, d; do { d = ix[s[i++]]; v |= (d & 31) << sh; sh += 5; } while (d & 32); return v & 1 ? -(v + 1) / 2 : v / 2; };
    while (i < s.length) { const n = num(), a = []; let x = 0, y = 0; for (let k = 0; k < n; k++) { x += num(); y += num(); a.push([x / A.step - 180, y / A.step - 90]); } arcs.push(a); }
    return lands = A.lands.split('\n').map(l => {
      const [iso, name, c, v, p] = l.split('|'), rings = []; for (const poly of p.split(',')) for (const r of poly.split('/')) { const out = []; r.split(' ').forEach((k, j) => { k = +k; const a = k < 0 ? arcs[~k].slice().reverse() : arcs[k]; out.push(...(j ? a.slice(1) : a)); }); let o = 0, q = null, mean = 0; const l2 = out.map(([x, y]) => { if (q != null) { if (x - q > 180) o -= 360; else if (q - x > 180) o += 360; } q = x; mean += x + o; return [x + o, merc(y)]; }); mean /= l2.length; const sh = mean < -180 || iso === 'RU' && mean < 0 || iso === 'FJ' && mean < 0 ? 360 : 0; if (sh) for (const z of l2) z[0] += sh; rings.push(l2); }
      return { iso, name, c: +c, v: v === '' ? -1 : +v, rings };
    });
  }
  // One close-up: every country in it as a shape to draw and to hit
  function closeUp(n) {
    let q = views.get(n); if (q) return q; const v = window.Atlas.views[n], y0 = merc(v[2]), y1 = merc(v[3]), s = Math.min(MW / (v[1] - v[0]), MH / (y1 - y0)), X = x => MW / 2 + (x - (v[0] + v[1]) / 2) * s, Y = y => MY + MH / 2 - (y - (y0 + y1) / 2) * s, list = [], by = {};
    for (const l of lands) { const path = new Path2D(), pts = []; let any = 0, big = 0, cx = 0, cy = 0; for (const r of l.rings) { const p = r.map(z => [X(z[0]), Y(z[1])]); let x0 = 1e9, x1 = -1e9, ya = 1e9, yb = -1e9, a = 0, ax = 0, ay = 0; p.forEach((z, i) => { const w = p[(i + 1) % p.length], c = z[0] * w[1] - w[0] * z[1]; a += c; ax += (z[0] + w[0]) * c; ay += (z[1] + w[1]) * c; x0 = Math.min(x0, z[0]); x1 = Math.max(x1, z[0]); ya = Math.min(ya, z[1]); yb = Math.max(yb, z[1]); }); if (x1 < -20 || x0 > MW + 20 || yb < MY - 20 || ya > MY + MH + 20) continue; any = 1; p.forEach((z, i) => { if (i) path.lineTo(z[0], z[1]); else path.moveTo(z[0], z[1]); }); path.closePath(); pts.push(p); if (abs(a) > big) { big = abs(a); cx = ax / a / 3; cy = ay / a / 3; } } if (any) { const o = { iso: l.iso, name: l.name, c: l.c, path, pts, cx, cy, big: Math.sqrt(big / 2) }; list.push(o); by[l.iso] = o; } }
    q = { list, by, pic: null, k: 0 }; if (views.size > 5) views.clear(); views.set(n, q); return q;
  }
  function chart(q, k) {
    if (q.pic && q.k === k) return q.pic; const c = document.createElement('canvas'); c.width = Math.round(MW * k); c.height = Math.round(MH * k); const g = c.getContext('2d'); g.scale(k, k); g.translate(0, -MY); const w = g.createLinearGradient(0, MY, 0, MY + MH); w.addColorStop(0, '#5fd4f5'); w.addColorStop(1, '#2b9fe0'); g.fillStyle = w; g.fillRect(0, MY, MW, MH);
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2.5; g.lineCap = g.lineJoin = 'round'; for (let y = 0; y < 12; y++) for (let x = 0; x < 8; x++) { const a = x * 52 + (y % 2) * 26 - 10, b = MY + 14 + y * 37; g.beginPath(); g.arc(a, b, 7, PI * .15, PI * .85); g.arc(a + 13, b, 7, PI * .85, PI * .15, true); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 7; for (const l of q.list) g.stroke(l.path); g.strokeStyle = INK; g.lineWidth = 3.4; for (const l of q.list) g.stroke(l.path); for (const l of q.list) { g.fillStyle = LAND[l.c]; g.fill(l.path, 'evenodd'); g.lineWidth = 1.1; g.stroke(l.path); } q.pic = c; q.k = k; return c;
  }
  const hits = (g, l, x, y) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const r = g.isPointInPath(l.path, x, y, 'evenodd'); g.restore(); return r; };
  const edge = (l, x, y) => { let b = 1e9; for (const p of l.pts) for (let i = 0; i < p.length; i++) { const a = p[i], c = p[(i + 1) % p.length], dx = c[0] - a[0], dy = c[1] - a[1], u = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1)); b = Math.min(b, Math.hypot(a[0] + dx * u - x, a[1] + dy * u - y)); } return b; };
  const splodge = (g, x, y, r, s) => { const R = U.rng(s); g.save(); g.translate(x, y); for (const [w, c] of [[4.5, INK], [0, '#fffaf0']]) { g.fillStyle = c; g.beginPath(); const Q = U.rng(s); for (let i = 0; i < 11; i++) { const a = i / 11 * TAU, d = r * (.55 + Q() * .5), z = r * (.24 + Q() * .2) + w; g.moveTo(cos(a) * d + z, sin(a) * d); g.arc(cos(a) * d, sin(a) * d, z, 0, TAU); } g.moveTo(r * .72 + w, 0); g.arc(0, 0, r * .72 + w, 0, TAU); g.fill(); } for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#ff4a6a' : '#ffcf5a'; g.beginPath(); g.arc((R() - .5) * r * 1.2, (R() - .5) * r * 1.2, r * (.08 + R() * .08), 0, TAU); g.fill(); } g.restore(); };
  const CLUE = ['Throw a pie at', 'Whose flag is this?', 'Which country has this capital city?', 'Which country is this in?', 'Which country does this food come from?', 'Which country is this city in?'], HOORAY = ['BULLSEYE!', 'SPLAT!', 'Right in the face!', 'Delicious!'];
  G.map = {
    faces: ['think', 'happy', 'sad'], food: ['pie'], load() { flags(); if (!window.Atlas) { const s = document.createElement('script'); s.src = 'js/content/map.js' + Bank.V; s.onload = unfold; document.head.appendChild(s); } else unfold(); },
    back(g) { sky(g, ['#1a5fae', '#2478c8']); },
    make(m) {
      const Q = m.q, S = { i: 0, t: 0, born: 0, st: 'wait', at: 0, run: 0, mood: 'think', aim: null, pie: null, splat: null, got: '', hot: null, v: null, tag: '', in: 0 }, A = () => { if (!lands) G.map.load(); return unfold(); };
      const open = () => { const q = Q[S.i], l = q && lands && lands.find(o => o.iso === q[0]); if (!q || !l) { if (!q) m.finish('World tour over!'); return; } const v = closeUp(Math.max(0, l.v)); S.in = v === S.v ? 1 : 0; S.v = v; S.st = 'ask'; S.born = S.t; S.splat = S.pie = null; S.mood = 'think'; S.want = v.by[q[0]]; if (S.i && !S.in) m.sfx('whoosh', { v: .5 }); };
      const at = a => ({ x: clamp(a.x, 6, 354), y: clamp(a.y - 58 * a.up, MY + 6, 534) });
      const land = () => {
        const { x, y } = S.pie, w = S.want, g = m.g, hit = S.v.list.find(l => hits(g, l, x, y)), d = hit === w ? 0 : edge(w, x, y); S.pie = null; S.splat = { x, y, s: S.i * 7 + 3 }; S.at = S.t; S.st = 'said'; S.hot = null; S.ok = d === 0; m.sfx('splat'); m.burst(x, y, { n: 14, c: ['#fffaf0', '#ffe9c4', '#ff4a6a'], v: 240 }); m.shake(7);
        if (S.ok) { S.run++; const p = 10 + (S.run > 2 ? 2 : 0); m.add(p, 180, y < 230 ? y + 90 : y - 34, `${HOORAY[S.i % 4]} +${p}`); m.sfx('right'); S.mood = 'happy'; S.tag = ''; } else { S.run = 0; S.mood = 'sad'; S.tag = hit ? HUSH.test(hit.iso) ? 'Not there!' : `That's ${hit.name}!` : 'That is the sea!'; if (d < 13) m.add(5, x, y - 26, 'So close! +5'); else if (d < 42) m.add(2, x, y - 26, 'Nearly! +2'); else { m.add(-2, x, y - 26); m.sfx('wrong'); m.vox('groan', null, { v: .7 }); } }
      };
      const fling = (x, y) => { if (S.st !== 'ask') return; S.st = 'fly'; S.pie = { x, y, u: 0 }; m.sfx('whoosh', { r: 1.3 }); };
      return {
        S, fling, down(x, y, id, e) { if (S.st !== 'ask' || y < MY - 4) return; S.aim = { x, y, id, x0: x, y0: y, t: S.t, up: 0, far: 0, finger: !!e && e.pointerType !== 'mouse' }; }, move(x, y, id, e) { const a = S.aim; if (a && a.id === id) { a.x = x; a.y = y; if (Math.hypot(x - a.x0, y - a.y0) > 9) a.far = 1; } else if (!a && S.st === 'ask' && e && e.pointerType === 'mouse') S.over = { x, y }; }, up(x, y, id) { const a = S.aim; if (!a || a.id !== id) return; S.aim = null; const p = at(a); if (m.on) fling(p.x, p.y); },
        tick(dt, t) { S.t = t; if (S.st === 'wait') { if (A()) { S.i = 0; open(); } } else if (S.st === 'fly') { S.pie.u += dt / .36; if (S.pie.u >= 1) land(); } else if (S.st === 'said' && t - S.at > (S.ok ? 1.05 : 2)) { S.i++; open(); } },
        anim(dt) { const a = S.aim; if (a && a.finger && (a.far || S.t - a.t > .16)) a.up = damp(a.up, 1, 16, dt); if (S.st === 'ask') { const p = a ? at(a) : S.over; S.hot = p && p.y > MY ? S.v.list.find(l => hits(m.g, l, p.x, p.y)) || null : null; } },
        draw(g, t) {
          const q = Q[S.i] || Q[Q.length - 1], hid = t < 0; if (hid && A() && !S.v) { const l = lands.find(o => q && o.iso === q[0]); S.v = closeUp(Math.max(0, l ? l.v : 0)); }
          if (!S.v) { para(g, 'Unfolding the map…', 180, 320, 300, 80, { max: 34, font: TITAN, c: '#fff', line: 1 }); return ask(g, m, S, t, '', 'One moment!'); }
          const k = g.getTransform ? g.getTransform().a : 2, u = S.in || hid ? 1 : ease.outCubic(clamp((S.t - S.born) / .3)); g.save(); if (u < 1) { g.globalAlpha = u; g.translate(180, 330); g.scale(lerp(1.25, 1, u), lerp(1.25, 1, u)); g.translate(-180, -330); } g.drawImage(chart(S.v, k), 0, MY, MW, MH);
          const said = S.st === 'said', w = S.want; if (S.hot && !said) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fill(S.hot.path, 'evenodd'); g.strokeStyle = '#fff'; g.lineWidth = 2.6; g.lineJoin = 'round'; g.stroke(S.hot.path); }
          if (said && w) { const f = .5 + .5 * sin((S.t - S.at) * 13); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 6; g.stroke(w.path); g.fillStyle = S.ok ? '#3fe06a' : f > .5 ? '#ffe600' : '#ff3b4e'; g.fill(w.path, 'evenodd'); g.strokeStyle = '#fff'; g.lineWidth = 2.6; g.stroke(w.path); } g.restore();
          if (S.splat) splodge(g, S.splat.x, S.splat.y, 20, S.splat.s);
          if (said && w) { const q0 = fitted(g, w.name.replace(/^the /, 'The '), 230, 26, 23, 12, TITAN, 400, 1), tw = Math.max(70, 26 + (g.font = `400 ${q0.z}px ${TITAN}`, g.measureText(q0.l.join(' ')).width)), x = clamp(w.cx, tw / 2 + 6, 354 - tw / 2), small = w.big < 40, up = w.cy > 470 || S.splat && S.splat.y > w.cy && w.cy > MY + 70, y = clamp(w.cy + (small || S.splat && Math.hypot(S.splat.x - w.cx, S.splat.y - w.cy) < 44 ? (up ? -1 : 1) * (small ? 54 : 42) : 0), MY + 24, 516); if (!S.ok && small) { const z = 26 + sin((S.t - S.at) * 9) * 5; disc(g, w.cx, w.cy, z, null, INK, 8); disc(g, w.cx, w.cy, z, null, '#fff', 4); } box(g, x - tw / 2, y - 16, tw, 33, 12, S.ok ? '#1f9a44' : '#ffe14a', INK, 4); text(g, q0.l.join(' '), x, y + 1, q0.z, S.ok ? '#fff' : INK, { line: 0, max: tw - 14 }); }
          g.fillStyle = INK; g.fillRect(-10, MY - 4, 380, 5);
          if (S.aim || S.over && m.keys && S.st === 'ask') { const p = S.aim ? at(S.aim) : S.over; if (p.y > MY) { if (S.aim && S.aim.up > .05) { g.strokeStyle = 'rgba(58,16,48,.35)'; g.lineWidth = 3; g.setLineDash([4, 5]); g.beginPath(); g.moveTo(S.aim.x, S.aim.y); g.lineTo(p.x, p.y + 20); g.stroke(); g.setLineDash([]); } for (const [w2, c] of [[7, INK], [3.4, '#ff3b4e']]) { g.strokeStyle = c; g.lineWidth = w2; g.lineCap = 'round'; g.beginPath(); g.arc(p.x, p.y, 17, 0, TAU); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { g.moveTo(p.x + a * 9, p.y + b * 9); g.lineTo(p.x + a * 25, p.y + b * 25); } g.stroke(); } disc(g, p.x, p.y, 2.5, '#ff3b4e'); } }
          if (S.pie) { const z = S.pie.u, x = lerp(60, S.pie.x, z), y = lerp(560, S.pie.y, z) - sin(z * PI) * 60; put(g, food('pie'), x, y, lerp(130, 46, z), { rot: z * 9 }); }
          if (hid) return ask(g, m, S, t, '', 'Where in the world?'); if (said && !S.ok) return ask(g, m, S, t, '', S.tag, { max: 32 }); ask(g, m, S, t, CLUE[q[1]], q[1] === 0 ? q[2].charAt(0).toUpperCase() + q[2].slice(1) : q[2], q[1] === 1 ? { pic: 54 } : { max: 33 });
        }
      };
    }
  };
})();
