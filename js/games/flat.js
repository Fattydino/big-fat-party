/* The flat mini-games, part one: rain, rocket, stack, whack, pie, roll. Drawing is on a 360 x 540 canvas. */
(() => {
  const { clamp, lerp, damp, TAU, ease } = U, { W, H, INK, food, body, face, rr, box, disc, text, put, sky, rays, cloud, hill } = Mini.K, G = Mini.games, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const JUNK = ['burger', 'fries', 'pizza', 'hotdog', 'donut', 'nugget', 'icecream', 'drumstick', 'cupcake', 'taco'], VEG = ['broccoli', 'carrot', 'sprout', 'celery'], GREEN = ['#b8e34a', '#9ccf2f', '#d3ee7a'], CRUMB = ['#e0a050', '#c98a3a', '#f7c97a', '#7bd04a', '#e0301e'];
  // Deal kinds from a shuffled pack, so that every seed is worth about the same.
  const dealer = (r, pack) => { let q = []; return () => { if (!q.length) q = r.shuffle(pack.flatMap(([k, n]) => Array(n).fill(k))); return q.pop(); }; };
  const glow = (g, x, y, r, c = 'rgba(255,230,90,.75)') => { const q = g.createRadialGradient(x, y, r * .2, x, y, r); q.addColorStop(0, c); q.addColorStop(1, 'rgba(255,230,90,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };

  // ---- It's Raining Food --------------------------------------------------------------
  G.rain = {
    food: [...JUNK, ...VEG, 'star'], bodies: ['idle', 'eat', 'sad'],
    back(g) { sky(g, ['#38b6ff', '#8fe0ff', '#fff3c9']); rays(g, 180, 560, 'rgba(255,255,255,.13)', 16, .1); cloud(g, 60, 70, 26, 'rgba(255,255,255,.95)'); cloud(g, 292, 46, 32, 'rgba(255,255,255,.95)'); cloud(g, 206, 128, 17, 'rgba(255,255,255,.7)'); hill(g, 420, 16, '#9be36a', 1); hill(g, 446, 12, '#6fce4b', 3); g.fillStyle = '#58b93b'; g.fillRect(-10, 488, 380, 80); g.fillStyle = '#4aa830'; for (let i = 0; i < 20; i++) { g.beginPath(); g.moveTo(i * 20 - 8, 490); g.lineTo(i * 20, 478); g.lineTo(i * 20 + 8, 490); g.fill(); } },
    make(m) {
      const L = [], r = m.r, soft = dealer(r, [['gold', 1], ['veg', 5], ['junk', 13]]), hard = dealer(r, [['gold', 1], ['veg', 8], ['junk', 12]]), MEGA = [.42, .8]; let t = .25, n2 = 0; while (t < m.secs - .9) { const k = t / m.secs, one = q => { const kind = (k > .5 ? hard : soft)(); L.push({ t: q, x: 36 + r() * (W - 72), kind, id: kind === 'veg' ? r.pick(VEG) : kind === 'gold' ? 'burger' : r.pick(JUNK), v: (205 + 205 * k) * r.range(.85, 1.2), rot: r.range(-.5, .5), sp: r.range(-1.6, 1.6), sw: r() * 6 }); }; one(t); if (k > .35 && ++n2 % 3 === 0) one(t + .12); t += lerp(.64, .38, k) * r.range(.8, 1.2); } for (const k of MEGA) L.push({ t: k * m.secs, x: r.range(110, W - 110), kind: 'mega', id: 'burger', v: 165, rot: 0, sp: 0, sw: r() * 6 });
      const S = { x: 180, to: 180, dir: 0, fat: 1, mood: 'idle', mt: 0, sq: 0, list: L, vx: 0 }; let step = 0; const line = 414;
      return {
        S, down(x) { S.to = clamp(x, 26, W - 26); S.dir = 0; }, move(x) { S.to = clamp(x, 26, W - 26); S.dir = 0; }, key(k) { if (k === 'left' || k === 'a') S.dir = -1; if (k === 'right' || k === 'd') S.dir = 1; }, keyup(k) { if (((k === 'left' || k === 'a') && S.dir < 0) || ((k === 'right' || k === 'd') && S.dir > 0)) { S.dir = 0; S.to = S.x; } },
        tick(dt, t) {
          if (S.dir) S.to = clamp(S.x + S.dir * 90, 26, W - 26); const d = clamp(S.to - S.x, -540 * dt, 540 * dt); S.x += Math.abs(S.to - S.x) < 2 ? 0 : d; S.vx = damp(S.vx, d / dt, 14, dt); step += Math.abs(d) * .06; S.mt -= dt; if (S.mt <= 0) S.mood = 'idle'; S.sq = damp(S.sq, 0, 8, dt);
          for (const o of L) {
            if (o.done || t < o.t) continue; o.y = -40 + (t - o.t) * o.v; o.a = o.rot + (t - o.t) * o.sp; o.px = o.x + (o.kind === 'mega' ? sin(t * 2.6 + o.sw) * 84 : sin(t * 2 + o.sw) * 8); if (o.kind === 'mega' && !o.told) { o.told = 1; m.say('MEGA BURGER!', 180, 210, '#ffe14a', 40, 1.3); m.sfx('whoosh'); m.sfx('fanfare', { v: .5 }); }
            if (!o.past && o.y > line - 30 && o.y < line + 34 && Math.abs(o.px - S.x) < (o.kind === 'mega' ? 68 : 47)) {
              o.done = 1; S.sq = 1; const y = line - 20;
              if (o.kind === 'veg') { m.add(-2, o.px, y, 'YUCK! −2'); S.mood = 'sad'; S.mt = .6; m.sfx('bad'); m.vox('oof'); m.shake(9); m.burst(o.px, y, { c: ['#6cc24a', '#3f9a2e'], n: 8 }); }
              else if (o.kind === 'mega') { m.add(5, o.px, y, 'WHAT A MOUTHFUL! +5'); S.mood = 'eat'; S.mt = .9; S.fat = Math.min(1.46, S.fat + .08); m.sfx('munch'); m.sfx('coin'); m.vox('yum'); m.shake(12); m.burst(o.px, y, { c: ['#ffd21f', '#e0a050', '#c98a3a', '#7bd04a', '#e0301e'], n: 34, v: 330 }); }
              else { m.add(o.kind === 'gold' ? 3 : 1, o.px, y); S.mood = 'eat'; S.mt = .32; S.fat = Math.min(1.4, S.fat + .007); m.sfx(o.kind === 'gold' ? 'coin' : 'munch', { gap: 30 }); m.burst(o.px, y, { c: o.kind === 'gold' ? ['#ffd21f', '#fff3a0'] : CRUMB, n: o.kind === 'gold' ? 16 : 8, s: 5 }); }
            } else if (o.y > line + 34) o.past = 1; if (o.y > 500) { o.done = 1; m.burst(o.px, 498, { c: o.kind === 'veg' ? ['#6cc24a'] : CRUMB, n: 5, s: 5, v: 120 }); if (o.kind !== 'veg') m.sfx('splat', { v: .35, gap: 120 }); }
          }
        },
        draw(g, t) {
          disc(g, S.x, 497, 58 * S.fat, 'rgba(20,70,10,.28)', null, 0, 12); const s = 148 * S.fat; put(g, body(m.me.char, S.mood), S.x, 497 - s * .445 + S.sq * 5, s, { rot: clamp(S.vx / 1900, -.22, .22) + sin(step) * .05 * Math.min(1, Math.abs(S.vx) / 90), sx: 1 + S.sq * .07, sy: 1 - S.sq * .07 + sin(t * 5) * .008 });
          for (const o of L) if (!o.done && t >= o.t) { if (o.kind === 'mega') { glow(g, o.px, o.y, 92); put(g, food('burger'), o.px, o.y, 122, { rot: sin(t * 2.6 + o.sw) * .22 }); } else if (o.kind === 'gold') { glow(g, o.px, o.y, 46); put(g, food('burger'), o.px, o.y, 56, { rot: o.a }); put(g, food('star'), o.px + 18, o.y - 18, 22, { rot: -o.a }); } else put(g, food(o.id), o.px, o.y, 54, { rot: o.a }); }
        }
      };
    }
  };

  // ---- Fart Rocket --------------------------------------------------------------------------
  G.rocket = {
    food: ['burger', 'donut', 'donutBlue'], bodies: ['roll', 'shock', 'happy'],
    back(g) { sky(g, ['#3a1a8a', '#8a3ad0', '#ff7ab0', '#ffd08a']); g.fillStyle = 'rgba(255,255,255,.8)'; const r = U.rng(4); for (let i = 0; i < 46; i++) { g.globalAlpha = .3 + r() * .7; disc(g, r() * W, r() * 250, .7 + r() * 1.5, '#fff'); } g.globalAlpha = 1; disc(g, 286, 86, 34, '#fff3c9'); disc(g, 276, 78, 7, '#f3dfa6'); disc(g, 296, 98, 5, '#f3dfa6'); disc(g, 293, 74, 4, '#f3dfa6'); },
    make(m) {
      const r = m.r, gates = [], food1 = []; let x = 430, cy = 250; for (let i = 0; i < 48; i++) { const mv = i < 13 ? 0 : lerp(14, 52, Math.min(1, (i - 13) / 16)); cy = clamp(cy + r.range(-130, 130), 122 + mv, H - 142 - mv); const gap = lerp(172, 138, Math.min(1, i / 22)); gates.push({ x, cy, y0: cy, mv, ph: r() * 6, gap, c: i % 3 }); if (r.chance(.62)) food1.push({ x: x + 98, y: clamp(cy + r.range(-70, 70), 80, H - 100) }); x += 196; }
      const S = { y: 230, v: 0, off: 0, stun: 0, safe: 0, rot: 0, gates, food: food1, X: 98, flap: 0 }; const R = 23, puff = () => { m.burst(S.X - 16, S.y + 18, { c: GREEN, n: 6, v: 70, g: -30, s: 8, life: .55, grow: 1.6 }); };
      const flap = () => { if (S.stun > 0) return; S.v = -365; S.flap = 1; m.sfx('fart', { gap: 60, v: .8 }); puff(); };
      return {
        S, down: flap, key(k) { if (k === 'tap' || k === 'up' || k === 'enter') flap(); }, start() { S.v = -200; },
        tick(dt, t) {
          const spd = lerp(158, 206, t / m.secs) * (S.stun > 0 ? .3 : 1); for (const q of gates) if (q.mv) q.cy = q.y0 + sin(t * 1.7 + q.ph) * q.mv; S.off += spd * dt; S.stun -= dt; S.safe -= dt; S.flap = damp(S.flap, 0, 7, dt);
          if (S.stun > 0) { const n = gates.find(q => q.x - S.off > S.X - 30); S.y = damp(S.y, n ? n.cy : 240, 4, dt); S.v = 0; S.rot += dt * 11; } else { S.v += 1180 * dt; S.y += S.v * dt; S.rot = damp(S.rot % TAU, clamp(S.v / 900, -.5, .7), 10, dt); }
          if (S.y < 26) { S.y = 26; S.v = Math.max(S.v, 0); } if (S.y > H - 62) { S.y = H - 62; S.v = -400; m.sfx('boing'); m.vox('oof', null, { v: .7 }); puff(); }
          for (const q of gates) { const gx = q.x - S.off; if (gx < -60 || gx > 440) continue; if (!q.hit && !q.ok && S.safe <= 0 && Math.abs(gx - S.X) < 29 + R * .8 && Math.abs(S.y - q.cy) > q.gap / 2 - R * .72) { q.hit = 1; q.fall = 0; S.stun = .85; S.safe = 1.35; m.sfx('splat'); m.vox('yell'); m.shake(16); m.flash('#ff3b4e'); m.burst(S.X + 14, S.y, { c: ['#ff7ac0', '#ffffff', '#ffd21f'], n: 18, sh: 'r', v: 260 }); m.say('SPLAT!', S.X + 40, S.y - 20, '#ff6b6b', 32); } if (q.hit) q.fall += dt; if (!q.ok && !q.hit && gx < S.X - 32) { q.ok = 1; m.add(1, S.X + 20, S.y - 26); m.sfx('pick', { gap: 20 }); } }
          for (const f of food1) { const fx = f.x - S.off; if (!f.got && Math.hypot(fx - S.X, f.y - S.y) < 40) { f.got = 1; m.add(1, S.X + 26, S.y - 26, '+1 YUM'); m.sfx('munch'); m.burst(fx, f.y, { c: CRUMB, n: 8, s: 5 }); } }
        },
        anim(dt, t) { if (t < 0) S.y = 230 + sin(t * 3) * 10; },
        draw(g, t) {
          for (let l = 0; l < 2; l++) { const f = [.16, .34][l], c = ['#6a2aa8', '#4d1c86'][l], base = [430, 470][l], st = [88, 74][l], o = (S.off * f) % st, n0 = Math.floor(S.off * f / st); for (let i = -1; i < 7; i++) { const u = U.rng((n0 + i) * 77 + l * 999 + 5000), h = 46 + u() * 70, x = i * st - o + 20, k = Math.floor(u() * 3); g.fillStyle = c; if (k === 0) { rr(g, x, base - h, st * .62, h + 90, 14); g.fill(); g.beginPath(); g.ellipse(x + st * .31, base - h, st * .4, 20, 0, 0, TAU); g.fill(); } else if (k === 1) { g.beginPath(); g.moveTo(x, base + 90); g.lineTo(x + 8, base - h); g.lineTo(x + st * .5, base - h); g.lineTo(x + st * .58, base + 90); g.fill(); g.fillRect(x + st * .24, base - h - 26, 6, 30); } else { g.beginPath(); g.arc(x + st * .36, base - h * .4, h * .55, PI, 0); g.fill(); g.fillRect(x + st * .36 - h * .55, base - h * .4, h * 1.1, 140); } g.fillStyle = 'rgba(255,226,120,.75)'; for (let q = 0; q < 3; q++) if (u() < .75) g.fillRect(x + 11 + q * 13, base - h * .35 + 12, 6, 8); } }
          const pipe = (x, y, h, up, c) => { if (h <= 0) return; const cols = [['#ff4f8f', '#ffd6e6'], ['#27b4ff', '#d4f1ff'], ['#ffae1a', '#fff0c4']][c]; g.save(); rr(g, x - 26, y, 52, h, 10); g.fillStyle = cols[1]; g.fill(); g.clip(); g.fillStyle = cols[0]; for (let i = -2; i < h / 34 + 3; i++) { const q = y + i * 34 + (up ? h % 34 : 0); g.beginPath(); g.moveTo(x - 30, q + 26); g.lineTo(x + 30, q); g.lineTo(x + 30, q + 17); g.lineTo(x - 30, q + 43); g.fill(); } g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x - 20, y, 7, h); g.fillStyle = 'rgba(60,10,60,.18)'; g.fillRect(x + 14, y, 14, h); g.restore(); rr(g, x - 26, y, 52, h, 10); g.lineWidth = 3.5; g.strokeStyle = INK; g.stroke(); const cy = up ? y + h - 11 : y - 11; box(g, x - 34, cy, 68, 22, 9, cols[0], INK, 3.5); g.fillStyle = 'rgba(255,255,255,.4)'; rr(g, x - 27, cy + 4, 40, 5, 2.5); g.fill(); };
          for (const q of gates) { const x = q.x - S.off; if (x < -50 || x > 420) continue; const f = q.hit ? q.fall * q.fall * 620 : 0; pipe(x, -20 - f, q.cy - q.gap / 2 + 20, 1, q.c); pipe(x, q.cy + q.gap / 2 + f, H - q.cy - q.gap / 2 + 20, 0, q.c); }
          g.fillStyle = '#3a1466'; g.fillRect(-20, H - 34, 400, 60); g.fillStyle = '#52208a'; for (let i = -1; i < 15; i++) { const x = i * 28 - S.off % 28; g.beginPath(); g.arc(x + 14, H - 34, 14, PI, 0); g.fill(); }
          for (const f of food1) { const x = f.x - S.off; if (f.got || x < -40 || x > 400) continue; glow(g, x, f.y, 34, 'rgba(255,240,140,.5)'); put(g, food('burger'), x, f.y + sin(t * 4 + f.x) * 4, 40); }
          const blink = S.safe > 0 && S.stun <= 0 && Math.floor(t * 14) % 2; if (!blink) put(g, body(m.me.char, S.stun > 0 ? 'shock' : 'roll'), S.X, S.y, 74, { rot: S.rot, sx: 1 + S.flap * .14, sy: 1 - S.flap * .12 });
        }
      };
    }
  };

  // ---- Burger Tower ------------------------------------------------------------------------------
  const LAYERS = [['patty', 24], ['cheese', 13], ['lettuce', 16], ['tomato', 15], ['patty', 24], ['bacon', 13], ['onion', 13], ['egg', 17], ['patty', 24], ['pickle', 13]];
  function layer(g, k, x, y, w, h) {   // x = middle, y = top
    const L = x - w / 2; g.lineWidth = 3; g.strokeStyle = INK; g.lineJoin = 'round'; const grad = (a, b) => { const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, a); q.addColorStop(1, b); return q; }, wavy = (c, amp, n) => { g.beginPath(); g.moveTo(L, y + 2); g.lineTo(L + w, y + 2); const s = Math.max(2, Math.round(w / n)); g.lineTo(L + w, y + h * .55); for (let i = s; i > 0; i--) g.quadraticCurveTo(L + w * (i - .5) / s, y + h + amp + 5, L + w * (i - 1) / s, y + h * .55); g.closePath(); g.fillStyle = c; g.fill(); g.stroke(); };
    if (k === 'bottom') { rr(g, L, y, w, h, 13); g.fillStyle = grad('#ffd691', '#e2963e'); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.35)'; rr(g, L + 8, y + 5, w - 16, 6, 3); g.fill(); }
    else if (k === 'top') { g.beginPath(); g.moveTo(L, y + h); g.lineTo(L + w, y + h); g.bezierCurveTo(L + w + 4, y - h * .28, L - 4, y - h * .28, L, y + h); g.closePath(); g.fillStyle = grad('#ffc772', '#dd8a34'); g.fill(); g.stroke(); g.fillStyle = '#fff6dc'; const n = Math.max(2, Math.floor(w / 26)); for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const u = (i + .5 + (j ? .5 : 0)) / (n + .5); if (u > .95) continue; g.beginPath(); g.ellipse(L + w * lerp(.14, .86, u), y + h * (.34 + j * .28 + Math.abs(u - .5) * .4), 4.6, 2.6, (u - .5) * 1.4, 0, TAU); g.fill(); } }
    else if (k === 'patty') { rr(g, L, y, w, h, 11); g.fillStyle = grad('#8d5230', '#5a2f18'); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,190,130,.28)'; for (let i = 0; i < w / 17; i++) disc(g, L + 9 + i * 17, y + 7 + (i % 3) * 4, 2.4, 'rgba(255,200,150,.4)'); }
    else if (k === 'cheese') { g.beginPath(); g.moveTo(L, y); g.lineTo(L + w, y); const n = Math.max(1, Math.round(w / 46)); for (let i = n; i > 0; i--) { const a = L + w * i / n, b = L + w * (i - 1) / n; g.lineTo(a, y + h * .5); g.lineTo((a + b) / 2, y + h + 7); g.lineTo(b, y + h * .5); } g.closePath(); g.fillStyle = grad('#ffdf4a', '#ffb31f'); g.fill(); g.stroke(); }
    else if (k === 'lettuce') wavy(grad('#a6ea55', '#4fb92e'), 7, 19); else if (k === 'bacon') { wavy(grad('#ff7a6a', '#c93a34'), 4, 26); g.strokeStyle = '#ffd9c9'; g.lineWidth = 2.4; g.beginPath(); for (let i = 0; i <= 14; i++) g.lineTo(L + 4 + (w - 8) * i / 14, y + 6 + (i % 2) * 2.6); g.stroke(); }
    else if (k === 'tomato') { rr(g, L, y, w, h, 7); g.fillStyle = grad('#ff6a55', '#df2a24'); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,220,180,.65)'; for (let i = 0; i < w / 24; i++) { rr(g, L + 7 + i * 24, y + 5, 11, 4, 2); g.fill(); } }
    else if (k === 'onion') { rr(g, L, y, w, h, 6); g.fillStyle = grad('#ffffff', '#e2c4ff'); g.fill(); g.stroke(); g.strokeStyle = '#b06ae0'; g.lineWidth = 2; g.beginPath(); g.moveTo(L + 6, y + h * .55); g.lineTo(L + w - 6, y + h * .55); g.stroke(); }
    else if (k === 'egg') { wavy('#ffffff', 5, 34); disc(g, x, y + 3, Math.min(17, w * .3), '#ffb31f', INK, 2.6, 7); }
    else if (k === 'pickle') { const n = Math.max(1, Math.round(w / 34)); for (let i = 0; i < n; i++) { rr(g, L + w * i / n + 1, y, w / n - 2, h, 6); g.fillStyle = grad('#9ad14a', '#5d9a2a'); g.fill(); g.stroke(); } }
  }
  G.stack = {
    faces: ['eat', 'shock', 'idle'],
    back(g) { sky(g, ['#ff8a5c', '#ffb35c', '#ffe39a']); rays(g, 180, 300, 'rgba(255,255,255,.16)', 18, .08); },
    make(m) {
      const S = { base: 0, n: 0, t: 0, st: [], w: 188, x: 180, dir: 1, drop: null, wait: .1, cam: 0, streak: 0, dead: [], mv: 180, h: 0, ph: 0 }; const BASE = H - 74, bot = { k: 'bottom', x: 180, w: 188, h: 30, y: 0 };
      const reset = () => { S.st = [Object.assign({}, bot)]; S.h = 30; S.w = 188; S.x = 180; S.n = 0; S.streak = 0; S.ph = 0; }; reset(); const speed = () => Math.min(470, 205 + S.n * 12), swing = u => { const k = S.n < 9 ? 0 : S.n % 3; return k === 1 ? (1 - cos(u * PI)) / 2 : k === 2 ? u + sin(u * TAU * 2) * .055 : u; };
      const drop = () => { if (S.drop || S.wait > 0) return; const [k, h] = LAYERS[S.n % LAYERS.length]; S.drop = { k, h, x: S.mv, w: S.w, t: 0 }; m.sfx('whoosh', { v: .4 }); };
      const land = () => {
        const d = S.drop, dx = d.x - S.x, off = Math.abs(dx), left = d.w - off, y = -S.h; S.drop = null; S.wait = .1; const sy = BASE + S.cam - S.h - d.h;
        if (left < 12) { S.dead.push({ k: d.k, x: d.x, w: d.w, h: d.h, y: -S.h - d.h, vy: 40, vx: Math.sign(dx) * 60, a: 0, va: Math.sign(dx) * 2 }); for (const q of S.st) S.dead.push({ k: q.k, x: q.x, w: q.w, h: q.h, y: -q.y - q.h, vy: -60 - Math.random() * 220, vx: (Math.random() - .5) * 320, a: 0, va: (Math.random() - .5) * 6 }); m.say('TIMBER!', 180, 250, '#ff6b6b', 46, 1.2); m.sfx('thud'); m.sfx('bad'); m.vox('yell'); m.shake(20); reset(); S.wait = 1.05; return; }
        if (off < 7) { S.streak++; S.w = Math.min(188, S.w + (S.streak > 2 ? 9 : 3)); S.st.push({ k: d.k, x: S.x, w: d.w, h: d.h, y: S.h, sq: 1 }); S.st[S.st.length - 1].w = S.w; m.add(2, S.x + 60, sy, S.streak > 1 ? 'PERFECT x' + S.streak : 'PERFECT!'); m.sfx('ping', { r: Math.min(2, 1 + S.streak * .09), exact: 1 }); m.burst(S.x, sy + d.h, { c: ['#fff', '#ffe14a'], n: 14, v: 230 }); }
        else { S.streak = 0; const nx = S.x + dx / 2, cut = Math.sign(dx); S.dead.push({ k: d.k, x: d.x + cut * (d.w - off) / 2 + 0, w: off, h: d.h, y: -S.h - d.h, vy: 0, vx: cut * 90, a: 0, va: cut * 4 }); S.w = left; S.x = nx; S.st.push({ k: d.k, x: nx, w: left, h: d.h, y: S.h, sq: 1 }); m.add(1, nx + 50, sy); m.sfx('thud', { v: .6 }); m.sfx('munch', { v: .5 }); }
        S.h += d.h - 2; S.n++; void y;
      };
      return {
        S, down: drop, key(k) { if (k === 'tap' || k === 'enter' || k === 'down') drop(); },
        tick(dt) { S.wait -= dt; if (!S.drop) { S.ph += speed() * dt; const span = 290, q = S.ph % (span * 2); S.mv = 180 - span / 2 + swing((q < span ? q : span * 2 - q) / span) * span; } else { S.drop.t += dt; if (S.drop.t > .13) land(); } },
        anim(dt) { S.cam = damp(S.cam, Math.max(0, S.h - 150), 5, dt); for (const q of S.st) if (q.sq > 0) q.sq = Math.max(0, q.sq - dt * 5); for (let i = S.dead.length - 1; i >= 0; i--) { const d = S.dead[i]; d.vy += 1100 * dt; d.y += d.vy * dt; d.x += d.vx * dt; d.a += d.va * dt; if (d.y > 700) S.dead.splice(i, 1); } },
        end() { S.top = 1; m.sfx('fanfare', { v: .6 }); },
        draw(g, t) {
          const c = S.cam; for (let i = 0; i < 7; i++) { const y = ((i * 170 + c * .4) % 1190) - 90; cloud(g, (i * 137) % 340 + 10, y, 14 + (i % 3) * 5, 'rgba(255,255,255,.55)'); }
          const by = BASE + c; g.fillStyle = '#c94a3a'; g.fillRect(-20, by + 30, 400, 400); g.fillStyle = '#e8604c'; for (let i = 0; i < 10; i++) if (i % 2) g.fillRect(i * 40 - 20, by + 30, 40, 400); g.fillStyle = '#fff'; g.fillRect(-20, by + 24, 400, 9); disc(g, 180, by + 28, 140, '#ffffff', INK, 3.5, 15); disc(g, 180, by + 24, 110, '#dfe8f5', null, 0, 9);
          for (const q of S.st) { const sq = q.sq || 0; layer(g, q.k, q.x, by + 26 - q.y - q.h * (1 - sq * .25), q.w * (1 + sq * .05), q.h * (1 - sq * .25)); }
          if (S.top) layer(g, 'top', S.x, by + 26 - S.h - 40, Math.max(60, S.w), 42);
          else if (!S.top && t > -9) { const [k, h] = LAYERS[S.n % LAYERS.length], y0 = by + 26 - S.h - h, hang = y0 - 74; if (S.drop) layer(g, S.drop.k, S.drop.x, lerp(hang, y0, ease.inQuad(clamp(S.drop.t / .13))), S.drop.w, S.drop.h); else if (S.wait <= 0 || t < 0) { g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(S.mv, -20); g.lineTo(S.mv, hang - 14); g.stroke(); disc(g, S.mv, hang - 9, 8, '#ffd21f', INK, 3); g.globalAlpha = .14; g.fillStyle = INK; g.fillRect(S.mv - S.w / 2, hang + h, S.w, y0 - hang); g.globalAlpha = 1; layer(g, k, S.mv, hang, S.w, h); } }
          for (const d of S.dead) { g.save(); g.translate(d.x, by + 26 + d.y + d.h / 2); g.rotate(d.a); layer(g, d.k, 0, -d.h / 2, Math.max(8, d.w), d.h); g.restore(); }
          const near = S.wait > .5 ? 'shock' : 'eat'; put(g, face(m.me.char, near), 46, by + 4 > H + 60 ? H - 44 : Math.min(H - 44, by - 20), 78, { rot: sin(t * 3) * .06 });
        }
      };
    }
  };

  // ---- shared by the two "pop up" games: a 3 x 3 grid -----------------------------------------------------
  const CX = [70, 180, 290];
  function popper(m, ys, pick, o) {
    const L = [], r = m.r, busy = Array(9).fill(0); let t = .35, two = 0; while (t < m.secs - .7) { const k = t / m.secs, one = q => { const free = busy.map((b, i) => b < q ? i : -1).filter(i => i >= 0); if (!free.length) return; const i = r.pick(free), life = lerp(o.life[0], o.life[1], k) * r.range(.88, 1.15); busy[i] = q + life + .35; const w = pick(k); busy[i] += w.more || 0; L.push(Object.assign({ t: q, i, x: CX[i % 3], y: ys[Math.floor(i / 3)] }, w, { life: life + (w.more || 0) })); }; one(t); if (k > .22 && ++two % (k > .6 ? 2 : 4) === 0) one(t + r.range(.05, .2)); t += lerp(o.gap[0], o.gap[1], k) * r.range(.8, 1.2); }
    return L;
  }
  const rise = (o, t) => { const u = t - o.t; if (o.hit != null) return Math.max(0, 1 - (t - o.hit) / .3); return u < 0 ? 0 : u < .12 ? ease.outBack(u / .12) : u < o.life - .13 ? 1 : Math.max(0, (o.life - u) / .13); };

  // ---- Whack-a-Veg ------------------------------------------------------------------------------------------
  const WY = [152, 302, 452];
  // A saucepan, upside down, worn as a hat. x, y = the middle of its rim.
  const saucepan = (g, x, y, a) => { g.save(); g.translate(x, y); g.rotate(a); g.lineJoin = 'round'; box(g, 24, -14, 36, 10, 5, '#4a4458', INK, 3); g.beginPath(); g.moveTo(-31, 2); g.lineTo(-28, -27); g.quadraticCurveTo(0, -38, 28, -27); g.lineTo(31, 2); g.quadraticCurveTo(0, 10, -31, 2); g.closePath(); const q = g.createLinearGradient(-30, 0, 30, 0); q.addColorStop(0, '#93a0b8'); q.addColorStop(.3, '#f4f8ff'); q.addColorStop(.6, '#c3cde0'); q.addColorStop(1, '#7f8ba4'); g.fillStyle = q; g.fill(); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-19, -21); g.lineTo(-21, -5); g.stroke(); g.restore(); };
  G.whack = {
    food: [...VEG, 'burger', 'donut', 'cupcake', 'icecream', 'drumstick'],
    back(g) {
      sky(g, ['#8be04e', '#5fc437', '#4bb12c']); const r = U.rng(3); for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.09)' : 'rgba(20,90,10,.07)'; g.fillRect(-10, i * 60, 380, 60); } for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * H; g.strokeStyle = 'rgba(30,110,20,.45)'; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 4, y - 7); g.lineTo(x, y); g.lineTo(x + 4, y - 7); g.stroke(); } for (let i = 0; i < 16; i++) { const x = r() * W, y = r() * H, c = r.pick(['#fff', '#ffd9ec', '#fff3a0']); for (let k = 0; k < 5; k++) disc(g, x + cos(k * 1.257) * 4.4, y + sin(k * 1.257) * 4.4, 3.2, c); disc(g, x, y, 2.6, '#ffb31f'); }
      for (const y of WY) for (const x of CX) { disc(g, x, y + 3, 52, '#7a4a26', INK, 4, 24); disc(g, x, y, 45, '#3d2113', null, 0, 18); }
    },
    make(m) {
      const r = m.r, deal = dealer(r, [['gold', 1], ['junk', 3], ['veg', 11]]), L = popper(m, WY, k => { const kind = deal(), pan = kind === 'veg' && k > .34 && r.chance(.36); return { kind, pan, more: pan ? .5 : 0, id: kind === 'gold' ? 'sprout' : r.pick(kind === 'junk' ? ['burger', 'donut', 'cupcake', 'icecream', 'drumstick'] : VEG) }; }, { life: [1.35, .8], gap: [.74, .44] }), S = { L, sw: null, t: 0, pans: [] };
      const hit = (i, x, y) => {
        S.sw = { x: CX[i % 3], y: WY[Math.floor(i / 3)] - 26, t: 0 }; const o = L.find(q => q.i === i && q.hit == null && S.t > q.t + .03 && S.t < q.t + q.life + .04); if (!o) { m.sfx('thud', { v: .5 }); m.burst(S.sw.x, S.sw.y + 26, { c: ['#7a4a26', '#a06a3a'], n: 5, v: 130 }); return; } if (o.pan) { o.pan = 0; o.had = 1; S.pans.push({ x: o.x, y: o.y - 62, vx: r.pick([-1, 1]) * 190, vy: -430, a: 0, t: 0 }); m.sfx('clang', { v: .8 }); m.shake(6); m.say('CLANG!', o.x, o.y - 70, '#d6e2f5', 28); m.burst(o.x, o.y - 60, { c: ['#fff', '#cfd8ea', '#ffe14a'], n: 9, v: 220 }); return; } o.hit = S.t; void x; void y;
        if (o.kind === 'junk') { m.add(-2, o.x, o.y - 40, 'NOT THE ' + (o.id === 'drumstick' ? 'CHICKEN' : o.id === 'icecream' ? 'ICE CREAM' : o.id.toUpperCase()) + '!'); m.sfx('bad'); m.vox('yell'); m.shake(12); m.flash('#ff3b4e', .3); } else { m.add(o.kind === 'gold' ? 3 : o.had ? 2 : 1, o.x, o.y - 40); m.sfx('splat', { gap: 20 }); if (o.kind === 'gold') m.sfx('coin'); m.burst(o.x, o.y - 26, { c: o.kind === 'gold' ? ['#ffd21f', '#fff3a0'] : ['#7ccf4a', '#4ea52e', '#c9f29a'], n: 13, v: 240 }); m.shake(4); }
      };
      return {
        S, down(x, y) { let b = -1, d = 78; for (let i = 0; i < 9; i++) { const q = Math.hypot(CX[i % 3] - x, (WY[Math.floor(i / 3)] - 34 - y) * .9); if (q < d) { d = q; b = i; } } if (b >= 0) hit(b, x, y); }, key(k) { if (k >= '1' && k <= '9') { const n = +k - 1; hit((2 - Math.floor(n / 3)) * 3 + n % 3); } },
        tick(dt, t) { S.t = t; for (const o of L) if (!o.up && t > o.t) { o.up = 1; m.sfx('pop', { v: .35, gap: 60 }); } }, anim(dt) { if (S.sw && (S.sw.t += dt) > .26) S.sw = null; for (let i = S.pans.length - 1; i >= 0; i--) { const p = S.pans[i]; p.t += dt; p.vy += 1150 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.vx * .05 * dt; if (p.t > 1.6) S.pans.splice(i, 1); } },
        draw(g, t) {
          for (let row = 0; row < 3; row++) { for (const o of L) { if (Math.floor(o.i / 3) !== row || t < o.t || t > o.t + o.life + .5) continue; const u = rise(o, t); if (u <= 0) continue; g.save(); g.beginPath(); g.rect(o.x - 66, o.y - 170, 132, 171); g.ellipse(o.x, o.y, 45, 18, 0, 0, PI); g.clip(); const flat = o.hit != null ? .45 : 1, y = o.y + 46 - 78 * u; if (o.kind === 'gold') glow(g, o.x, y, 60); put(g, food(o.id), o.x, y + (1 - flat) * 26, 78, { sy: flat, sx: 1 + (1 - flat) * .5, rot: o.hit == null ? sin(t * 9 + o.i) * .07 : 0 }); if (o.kind !== 'junk' && o.hit == null) { const ey = y - 2; for (const s of [-1, 1]) { disc(g, o.x + s * 10, ey, 7.5, '#fff', INK, 2); disc(g, o.x + s * 10 + sin(t * 5) * 2, ey + 1, 3.2, INK); } g.strokeStyle = INK; g.lineWidth = 3; g.lineCap = 'round'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(o.x + s * 17, ey - 13); g.lineTo(o.x + s * 5, ey - 8); g.stroke(); } } if (o.pan) saucepan(g, o.x, y - 21, sin(t * 9 + o.i) * .07); g.restore(); } for (const x of CX) { const y = WY[row]; g.strokeStyle = '#8a5a30'; g.lineWidth = 8; g.beginPath(); g.ellipse(x, y + 2, 48.5, 21, 0, .12, PI - .12); g.stroke(); } }
          for (const p of S.pans) saucepan(g, p.x, p.y, p.a);
          const s = S.sw; if (s) { const u = clamp(s.t / .08), a = lerp(-1.35, .15, ease.inQuad(u)); g.save(); g.globalAlpha = s.t > .18 ? 1 - (s.t - .18) / .08 : 1; g.translate(s.x + 46, s.y + 34); g.rotate(a); put(g, food('drumstick'), -40, -30, 104, { flip: 1 }); g.restore(); }
        }
      };
    }
  };

  // ---- Pie Face --------------------------------------------------------------------------------------------------
  const PY = [112, 268, 424];
  // The worst disguise in the world: joke glasses with a nose and a moustache.
  const disguise = (g, x, y, a) => { g.save(); g.translate(x, y); g.rotate(a); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = '#1c1020'; g.lineWidth = 6; g.beginPath(); g.moveTo(-4, -4); g.lineTo(4, -4); g.moveTo(-26, -5); g.lineTo(-38, -9); g.moveTo(26, -5); g.lineTo(38, -9); g.stroke(); for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 15, -3, 12, 0, TAU); g.fillStyle = 'rgba(255,255,255,.28)'; g.fill(); g.stroke(); g.beginPath(); g.moveTo(s * 5, -21); g.quadraticCurveTo(s * 16, -29, s * 27, -19); g.stroke(); } g.beginPath(); g.ellipse(0, 9, 9, 11, 0, 0, TAU); g.fillStyle = '#ffb0a0'; g.fill(); g.lineWidth = 3; g.stroke(); g.beginPath(); g.moveTo(0, 16); g.bezierCurveTo(10, 10, 24, 12, 31, 24); g.bezierCurveTo(20, 32, 6, 30, 0, 23); g.bezierCurveTo(-6, 30, -20, 32, -31, 24); g.bezierCurveTo(-24, 12, -10, 10, 0, 16); g.fillStyle = '#2a1424'; g.fill(); g.restore(); };
  G.pie = {
    food: ['pie', 'crown'], faces: ['idle', 'shock', 'happy'],
    back(g) {
      g.fillStyle = '#e8765a'; g.fillRect(-10, -10, 380, 560); g.fillStyle = 'rgba(150,40,30,.26)'; for (let y = 0; y < 34; y++) for (let x = -1; x < 12; x++) { rr(g, x * 36 + (y % 2) * 18 + 1.5, y * 16.5 + 1.5, 33, 13.5, 3); if ((x * 7 + y * 13) % 5 < 2) g.fill(); } g.strokeStyle = 'rgba(255,220,190,.35)'; g.lineWidth = 1.6; for (let y = 0; y < 34; y++) { g.beginPath(); g.moveTo(0, y * 16.5); g.lineTo(W, y * 16.5); g.stroke(); }
      for (const y of PY) for (const x of CX) { box(g, x - 52, y - 60, 104, 114, 14, '#fff6e4', INK, 4); box(g, x - 43, y - 51, 86, 98, 9, '#3a2a6a'); const q = g.createLinearGradient(0, y - 50, 0, y + 48); q.addColorStop(0, '#ffd98a'); q.addColorStop(1, '#ff9a5a'); g.fillStyle = q; rr(g, x - 43, y - 51, 86, 98, 9); g.fill(); }
    },
    make(m) {
      const r = m.r, R = m.rivals.length ? m.rivals : [m.me], deal = dealer(r, [['gold', 1], ['self', 3], ['foe', 11]]), L = popper(m, PY, k => { const kind = deal(); return { kind, w: r.int(0, 999), spy: kind !== 'gold' && k > .36 && r.chance(.5) }; }, { life: [1.5, .88], gap: [.8, .47] }), S = { L, pies: [], t: 0, combo: 0, hands: 0 };
      for (const o of L) { o.p = o.kind === 'self' ? m.me : R[o.w % R.length]; o.from = r.pick(['up', 'up', 'left', 'right']); }
      const throwAt = i => { if (S.pies.length > 3) return; S.pies.push({ i, t: 0 }); S.hands = 1; m.sfx('whoosh', { v: .5, gap: 30 }); };
      const land = i => {
        const x = CX[i % 3], y = PY[Math.floor(i / 3)], o = L.find(q => q.i === i && q.hit == null && S.t > q.t - .02 && S.t < q.t + q.life + .06); m.sfx('splat', { gap: 20 }); m.burst(x, y, { c: ['#fffdf2', '#ffffff', '#ffd0e2'], n: 14, v: 220, s: 8 });
        if (!o) { S.combo = 0; S.smear = { x, y, t: 0 }; return; } o.hit = S.t; if (o.kind === 'self') { S.combo = 0; m.add(-2, x, y - 30, o.spy ? 'THAT WAS YOU!' : "THAT'S YOU!"); m.sfx('bad'); m.vox('yell'); m.shake(12); m.flash('#ff3b4e', .3); } else { S.combo++; const c = S.combo % 5 === 0; m.add((o.kind === 'gold' ? 3 : 1) + (c ? 2 : 0), x, y - 30, c ? S.combo + ' IN A ROW!' : null); m.vox('oof', o.p, { v: .8 }); m.shake(4); if (o.kind === 'gold' || c) m.sfx('coin'); }
      };
      return {
        S, down(x, y) { let b = -1, d = 90; for (let i = 0; i < 9; i++) { const q = Math.hypot(CX[i % 3] - x, PY[Math.floor(i / 3)] - y); if (q < d) { d = q; b = i; } } if (b >= 0) throwAt(b); }, key(k) { if (k >= '1' && k <= '9') { const n = +k - 1; throwAt((2 - Math.floor(n / 3)) * 3 + n % 3); } },
        tick(dt, t) { S.t = t; for (let i = S.pies.length - 1; i >= 0; i--) { const p = S.pies[i]; p.t += dt; if (p.t > .15) { S.pies.splice(i, 1); land(p.i); } } for (const o of L) if (!o.up && t > o.t) { o.up = 1; m.sfx('pop', { v: .3, gap: 60 }); } }, anim(dt) { S.hands = damp(S.hands, 0, 9, dt); if (S.smear && (S.smear.t += dt) > 1.1) S.smear = null; },
        draw(g, t) {
          for (const o of L) { if (t < o.t || t > o.t + o.life + .8) continue; const dead = o.hit != null, u = dead ? 1 - ease.inQuad(clamp((t - o.hit - .35) / .4)) : rise(o, t); if (u <= 0) continue; g.save(); rr(g, o.x - 43, o.y - 51, 86, 98, 9); g.clip(); const dx = !dead && o.from !== 'up' ? (o.from === 'left' ? -1 : 1) * (1 - u) * 84 : 0, dy = dead || o.from === 'up' ? (1 - u) * 100 : 0; if (o.kind === 'gold') glow(g, o.x, o.y, 64); put(g, face(o.p.char, dead ? 'shock' : o.kind === 'gold' ? 'happy' : 'idle'), o.x + dx, o.y + 10 + dy, 82, { rot: dead ? 0 : sin(t * 6 + o.i) * .06 }); if (o.kind === 'gold' && !dead) put(g, food('crown'), o.x + dx, o.y - 30 + dy, 40); if (o.spy && !dead) disguise(g, o.x + dx, o.y + 9 + dy, sin(t * 6 + o.i) * .06); if (dead) { const q = Math.min(1, (t - o.hit) / .08), sl = clamp((t - o.hit - .12) / .5) * 16; g.fillStyle = '#fffdf2'; g.strokeStyle = '#ffd0e2'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU, z = (31 + 6 * sin(a * 5 + o.i)) * q; g.lineTo(o.x + cos(a) * z, o.y + 12 + dy + sin(a) * z * (1 + sl * .02) + Math.max(0, sin(a)) * sl); } g.fill(); g.stroke(); for (const s of [-1, 1]) { disc(g, o.x + s * 11, o.y + 4 + dy, 4.4, INK); } } g.restore(); }
          if (S.smear) { g.globalAlpha = clamp((1.1 - S.smear.t) / .4); g.fillStyle = '#fffdf2'; g.beginPath(); for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU, z = 25 + 6 * sin(a * 6); g.lineTo(S.smear.x + cos(a) * z, S.smear.y + sin(a) * z + Math.max(0, sin(a)) * S.smear.t * 26); } g.fill(); g.globalAlpha = 1; }
          PY.forEach((y, row) => CX.forEach((x, c) => { box(g, x - 58, y + 44, 116, 15, 5, '#ffffff', INK, 3.4); const q = '#' + ['ff5f9e', '27b4ff', 'ffb31f'][(row + c) % 3]; g.fillStyle = q; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x + s * 47, y - 54); g.quadraticCurveTo(x + s * 22, y - 40, x + s * 38, y + 10); g.lineTo(x + s * 47, y + 44); g.closePath(); g.fill(); } g.strokeStyle = 'rgba(60,20,50,.35)'; g.lineWidth = 2; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x + s * 47, y - 54); g.quadraticCurveTo(x + s * 22, y - 40, x + s * 38, y + 10); g.stroke(); } }));
          for (const p of S.pies) { const u = p.t / .15, x = lerp(180, CX[p.i % 3], u), y = lerp(H + 30, PY[Math.floor(p.i / 3)], u) - sin(u * PI) * 40; put(g, food('pie'), x, y, lerp(150, 62, u), { rot: u * 5 }); }
          put(g, food('pie'), 180, H - 4 + S.hands * 60, 88);
        }
      };
    }
  };

  // ---- Loo Roll Rampage ------------------------------------------------------------------------------------------------
  const PAPER = [['#ffffff', '#ffe3ee'], ['#ffd9ea', '#ff9ac4'], ['#d4f1ff', '#8ad6ff'], ['#fff3c4', '#ffd45a'], ['#ddffd6', '#93e07a']];
  G.roll = {
    bodies: ['strain', 'happy'], food: ['poop', 'looroll'],
    back(g) { g.fillStyle = '#7fd8e8'; g.fillRect(-10, -10, 380, 560); for (let y = 0; y < 14; y++) for (let x = 0; x < 9; x++) { g.fillStyle = (x + y) % 2 ? '#8fe4f2' : '#74d0e2'; rr(g, x * 40 + 1.5, y * 40 + 1.5, 37, 37, 5); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; rr(g, x * 40 + 6, y * 40 + 5, 16, 5, 2.5); g.fill(); } g.fillStyle = '#ffd98a'; g.fillRect(-10, 486, 380, 70); g.fillStyle = '#f0bf62'; for (let i = 0; i < 6; i++) g.fillRect(i * 66 - 10, 486, 3, 70); g.fillStyle = '#ffffff'; g.fillRect(-10, 479, 380, 9); },
    make(m) {
      const S = { d: 0, v: 0, last: {}, fresh: 0, bud: 0, panic: 0 }, PX = 190, FULL = 25; const push = px => { S.bud += px; };
      return {
        S, down(x, y, id) { S.last[id] = y; }, move(x, y, id) { const p = S.last[id]; if (p == null) return; const d = y - p; S.last[id] = y; if (d > 0) push(d); }, up(x, y, id) { delete S.last[id]; }, key(k) { if (k === 'down' || k === 'tap' || k === 's') { push(142); m.sfx('whip', { v: .35, gap: 70 }); } }, wheel(d) { if (d > 0) push(Math.min(120, d) * .8); },
        tick(dt) { S.bud = Math.min(S.bud, 330); const take = Math.min(S.bud, 1230 * dt, Math.max(120 * dt, S.bud * (1 - Math.exp(-22 * dt)))); S.bud -= take; S.v = damp(S.v, take / dt, 12, dt); const d0 = S.d; if (!S.panic && m.left < 5) { S.panic = 1; m.say('IT IS COMING! DOUBLE!', 180, 300, '#ffe14a', 30, 1.6); m.vox('strain'); m.sfx('rumble'); m.shake(14); } S.d += take / PX * (S.panic ? 2 : 1); m.set(Math.floor(S.d * 10) / 10); if (Math.floor(d0 / FULL) !== Math.floor(S.d / FULL)) { S.fresh = 1; m.say('NEW ROLL!', 180, 200, '#fff', 40, 1.1); m.sfx('fanfare', { v: .5 }); m.burst(180, 110, { n: 26, v: 330, sh: 'r', c: ['#fff', '#ffd21f', '#ff7ac0', '#27b4ff'] }); } if (Math.floor(d0 / 2) !== Math.floor(S.d / 2)) m.sfx('rip', { v: .3, gap: 90 }); if (Math.floor(d0 / 10) !== Math.floor(S.d / 10)) m.vox('strain', null, { v: .6 }); },
        end() { m.sfx('flush'); }, anim(dt) { S.fresh = damp(S.fresh, 0, 4, dt); S.v = m.on ? S.v : damp(S.v, 0, 6, dt); },
        draw(g, t) {
          const no = Math.max(0, Math.floor(S.d / FULL)), left = 1 - (S.d % FULL) / FULL, c = PAPER[no % PAPER.length], R = 34 + 46 * Math.sqrt(left), wob = Math.min(1, S.v / 900), y0 = 116 + sin(t * 60) * wob * 3, hw = 88; const shp = S.d * PX;
          box(g, 48, 40, 264, 16, 8, '#c9ccd8', INK, 4); for (const x of [58, 302]) { box(g, x - 9, 48, 18, y0 - 44, 7, '#e4e7ef', INK, 4); disc(g, x, y0, 17, '#f5f7fb', INK, 4); }
          // the strip of paper
          g.save(); g.beginPath(); g.moveTo(180 - hw, y0); g.lineTo(180 + hw, y0); const sway = sin(t * 5) * 5 * (1 - wob); g.lineTo(180 + hw + sway, 506); g.lineTo(180 - hw + sway, 506); g.closePath(); g.fillStyle = c[0]; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.clip(); const off = shp % 95; for (let i = -1; i < 6; i++) { const y = y0 + i * 95 + off; g.strokeStyle = c[1]; g.lineWidth = 3; g.setLineDash([7, 6]); g.beginPath(); g.moveTo(180 - hw, y); g.lineTo(180 + hw + 6, y); g.stroke(); g.setLineDash([]); const sheet = Math.floor(shp / 95) - i, me = sheet * .5; if (sheet >= 0) { if (sheet % 20 === 0 && sheet) text(g, me + ' m', 180, y + 48, 34, '#ff4f8f', { ink: '#ffffff', line: 5 }); else for (const k of [-1, 0, 1]) { g.fillStyle = c[1]; g.beginPath(); g.arc(180 + k * 52, y + 48 + (k ? 12 : -10), 8, 0, TAU); g.fill(); } } } const q = g.createLinearGradient(0, y0, 0, y0 + 120); q.addColorStop(0, 'rgba(60,30,80,.4)'); q.addColorStop(1, 'rgba(60,30,80,0)'); g.fillStyle = q; g.fillRect(60, y0, 240, 120); g.restore();
          // the roll itself
          const RR = R * (1 + S.fresh * .25); g.save(); rr(g, 180 - hw - 3, y0 - RR, hw * 2 + 6, RR * 2, 20); const k = g.createLinearGradient(0, y0 - RR, 0, y0 + RR); k.addColorStop(0, c[1]); k.addColorStop(.28, '#ffffff'); k.addColorStop(.6, c[0]); k.addColorStop(1, c[1]); g.fillStyle = k; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.clip(); g.strokeStyle = c[1]; g.lineWidth = 2.6; for (let i = 0; i < 5; i++) { const a = ((shp / RR + i * TAU / 5) % TAU), y = -cos(a) * RR; if (sin(a) > 0) { g.setLineDash([7, 6]); g.beginPath(); g.moveTo(80, y0 + y); g.lineTo(280, y0 + y); g.stroke(); g.setLineDash([]); } } g.restore();
          // the pile on the floor
          const n = Math.min(30, 3 + Math.floor(S.d / 1.6)); for (let i = 0; i < n; i++) { const a = U.rng(i * 31 + 7), x = 180 + (a() - .5) * (170 + n * 5), h = a() * Math.min(110, n * 3.6); g.save(); g.translate(x, 512 - h * (1 - Math.abs(x - 180) / 190)); g.rotate((a() - .5) * 1.4); box(g, -34, -13, 68, 26, 12, c[0], INK, 3); g.strokeStyle = c[1]; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-20, 2); g.quadraticCurveTo(0, -8, 20, 2); g.stroke(); g.restore(); }
          put(g, body(m.me.char, m.over ? 'happy' : 'strain'), 306, 452, 108, { rot: sin(t * 40) * .02 * (1 + wob * 3) }); if (S.d < 1.5) { const u = (t * 1.3 + 10) % 1; g.globalAlpha = .9 * sin(u * PI); text(g, '↓', 180, 250 + u * 130, 92, '#ff4f8f'); g.globalAlpha = 1; }
        }
      };
    }
  };
})();
