/* Runs a mini-game: countdown, clock, taps and keys, live scores, and the drawing kit shared by the flat games.
   A flat game draws on a 360 x 540 canvas. A 3D game (see arena.js) uses the big stage behind it. */
const Mini = (() => {
  const { clamp, lerp, damp, TAU, ease, esc } = U, W = 360, H = 540, INK = '#3a1030', FONT = "'Titan One','Arial Black',sans-serif", games = {}; let cur = null;

  // ---- pictures ---------------------------------------------------------------
  const stickers = new Map();
  // Give a picture a fat white edge, like a sticker, so it stands out on any background.
  function sticker(src, w = 9, color = '#ffffff') {
    const k = w + color; let m = stickers.get(src); if (!m) stickers.set(src, m = {}); if (m[k]) return m[k]; const s = src.width, c = document.createElement('canvas'), t = document.createElement('canvas'), S = s + w * 2 + 4; if (!s) return src; c.width = c.height = S; t.width = t.height = s;
    const a = t.getContext('2d'), g = c.getContext('2d'), o = w + 2; a.drawImage(src, 0, 0); a.globalCompositeOperation = 'source-in'; a.fillStyle = color; a.fillRect(0, 0, s, s); for (let i = 0; i < 20; i++) { const q = i / 20 * TAU; g.drawImage(t, o + Math.cos(q) * w, o + Math.sin(q) * w); } g.drawImage(src, o, o); c.pad = S / s; return m[k] = c;
  }
  const food = id => sticker(Sprites.food(id)), body = (c, pose = 'idle') => sticker(Sprites.person(c, pose, 'full'), 10), face = (c, pose = 'idle') => sticker(Sprites.person(c, pose, 'face'), 9);

  // ---- brushes ------------------------------------------------------------------
  const rr = (g, x, y, w, h, r) => { r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const box = (g, x, y, w, h, r, c, line, lw = 4) => { rr(g, x, y, w, h, r); if (c) { g.fillStyle = c; g.fill(); } if (line) { g.strokeStyle = line; g.lineWidth = lw; g.stroke(); } };
  const disc = (g, x, y, r, c, line, lw = 4, ry = r) => { g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, TAU); if (c) { g.fillStyle = c; g.fill(); } if (line) { g.strokeStyle = line; g.lineWidth = lw; g.stroke(); } };
  function text(g, s, x, y, size, c = '#fff', o = {}) { g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); if (o.s) g.scale(o.s, o.s); g.font = `${size}px ${o.font || FONT}`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; if (o.max) { const w = g.measureText(s).width; if (w > o.max) g.scale(o.max / w, o.max / w); } if (o.a != null) g.globalAlpha = o.a; const l = o.line == null ? size * .2 : o.line; if (l) { g.lineJoin = 'round'; g.lineWidth = l; g.strokeStyle = o.ink || INK; g.strokeText(s, 0, size * .06); } g.fillStyle = c; g.fillText(s, 0, 0); g.restore(); }
  // A picture w units wide, centred on x, y.
  function put(g, img, x, y, w, o = {}) { if (!img || !img.width) return; const p = img.pad || 1; w *= p; const h = w * img.height / img.width; if (!o.rot && !o.flip && o.sx == null && o.sy == null) { if (o.a != null) { g.save(); g.globalAlpha *= o.a; g.drawImage(img, x - w / 2, y - h / 2, w, h); g.restore(); } else g.drawImage(img, x - w / 2, y - h / 2, w, h); return; } g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); g.scale((o.flip ? -1 : 1) * (o.sx == null ? 1 : o.sx), o.sy == null ? 1 : o.sy); if (o.a != null) g.globalAlpha *= o.a; g.drawImage(img, -w / 2, -h / 2, w, h); g.restore(); }
  const sky = (g, stops, y0 = 0, y1 = H) => { const q = g.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => q.addColorStop(i / (stops.length - 1), c)); g.fillStyle = q; g.fillRect(-30, y0 - 30, W + 60, y1 - y0 + 60); };
  const rays = (g, x, y, c, n = 14, rot = 0, R = 760) => { g.fillStyle = c; for (let i = 0; i < n; i++) { const a = rot + i / n * TAU, b = a + TAU / n / 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); g.lineTo(x + Math.cos(b) * R, y + Math.sin(b) * R); g.fill(); } };
  const cloud = (g, x, y, s, c = '#ffffff') => { g.fillStyle = c; for (const [a, b, r] of [[-1.5, .1, .7], [-.6, -.35, 1], [.55, -.2, .85], [1.45, .15, .6], [0, .2, .9]]) { g.beginPath(); g.arc(x + a * s, y + b * s, r * s, 0, TAU); g.fill(); } g.fillRect(x - 1.6 * s, y + .15 * s, 3.1 * s, .6 * s); };
  const hill = (g, y, amp, c, seed = 1, step = 10) => { g.fillStyle = c; g.beginPath(); g.moveTo(-30, H + 40); for (let x = -30; x <= W + 30; x += step) g.lineTo(x, y + Math.sin(x * .013 + seed) * amp + Math.sin(x * .031 + seed * 2.3) * amp * .4); g.lineTo(W + 30, H + 40); g.fill(); };
  const K = { W, H, INK, FONT, sticker, food, body, face, rr, box, disc, text, put, sky, rays, cloud, hill };

  // ---- one game, from countdown to "Time!" ------------------------------------------
  /* o: {sc, me, players, clock(), send(msg), host, start, still, tags} */
  function play(o) {
    if (cur) cur.stop(); const sc = o.sc, id = sc.g, info = MiniList[id], def = games[id], flat = info.view !== '3d', secs = sc.secs, P = o.players, me = P.find(p => p.id === o.me) || null, inGame = !!me && sc.who.includes(o.me) && !me.bot, S = typeof Sound !== 'undefined' ? Sound : null;
    const rivals = P.filter(p => p !== me && sc.who.includes(p.id)), el = document.createElement('div'); el.className = 'mg ' + (flat ? 'mg-flat' : 'mg-3d') + ' mg-' + id;
    el.innerHTML = `<div class="mg-top"><div class="mg-score"><b>0</b><i>${esc(info.unit)}</i></div><div class="mg-time"><u></u><b>${secs}</b></div></div><div class="mg-mid">${flat ? '<div class="mg-frame"><canvas></canvas></div>' : ''}<div class="mg-big"></div></div><div class="mg-foot"><div class="mg-hint">${esc(o.touch ? info.touch : info.keys)}</div><div class="mg-riv"></div></div>`; o.host.appendChild(el);
    const $ = s => el.querySelector(s), big = $('.mg-big'), hint = $('.mg-hint'), num = $('.mg-score b'), bar = $('.mg-time u'), clk = $('.mg-time b'), riv = $('.mg-riv'), mid = $('.mg-mid'), cv = $('canvas'), g = cv && cv.getContext('2d'); if (!inGame) { $('.mg-score').style.visibility = 'hidden'; hint.textContent = 'Watching…'; }
    const chips = {}; for (const p of rivals) { const c = document.createElement('div'); c.className = 'mg-chip'; c.style.setProperty('--c', p.color); c.innerHTML = `<img alt="" src="${Sprites.faceUrl(p.char)}"><span>${esc(p.name)}</span><b>0</b>`; riv.appendChild(c); chips[p.id] = { el: c, n: c.lastChild, v: 0 }; }

    let t = -99, score = 0, sent = -1, sentAt = 0, state = 'count', shown = null, shake = 0, raf = 0, last = 0, dead = false, paused = false, k = 1, dpr = 1, rect = null, flash = null; const bits = [], words = [], vals = {};
    const m = Object.assign({
      id, info, secs, q: (sc.q && sc.q.l) || [], seed: sc.seed, r: U.rng(sc.seed), me: me || rivals[0], rivals, players: P, g, live: inGame, keys: !o.touch,
      get t() { return t; }, get left() { return secs - t; }, get score() { return score; }, get on() { return state === 'play' && inGame; }, get over() { return state === 'over'; },
      set(v) { score = v; num.textContent = info.unit === '%' ? Math.round(v) : Math.round(v * 10) / 10; },
      add(n, x, y, label) { if (state !== 'play' || !inGame) return; m.set(Math.max(0, score + n)); num.parentNode.classList.remove('mg-bump'); void num.offsetWidth; num.parentNode.classList.add('mg-bump'); if (x != null) m.say(label || (n > 0 ? '+' + n : '−' + -n), x, y, n > 0 ? '#ffe14a' : '#ff6b6b', n > 2 || label ? 34 : 28); },
      say(s, x, y, c = '#fff', size = 30, life = .9) { if (!flat) { if (el.querySelectorAll('.mg-word').length > 9) return; const d = document.createElement('span'); d.className = 'mg-word'; d.textContent = s; size = Math.min(size, innerWidth * 1.55 / Math.max(1, String(s).length)); d.style.cssText = `left:${x == null ? '50%' : x + 'px'};top:${y == null ? '30%' : y + 'px'};color:${c};font-size:${size}px;animation-duration:${life}s`; el.appendChild(d); setTimeout(() => d.remove(), life * 1000 + 60); return; } if (words.length > 14) words.shift(); words.push({ s: String(s), x: x == null ? W / 2 : x, y: y == null ? 200 : y, c, size, life, t: 0, r: (Math.random() - .5) * .2 }); },
      burst(x, y, b = {}) { const n = b.n || 10, C = b.c || ['#ffd21f', '#ffffff', '#ff7ac0']; for (let i = 0; i < n; i++) { const a = b.up ? -Math.PI / 2 + (Math.random() - .5) * 1.9 : Math.random() * TAU, v = (b.v || 190) * (.35 + Math.random() * .8); bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: b.g == null ? 520 : b.g, s: (b.s || 7) * (.6 + Math.random() * .8), c: C[Math.floor(Math.random() * C.length)], life: (b.life || .6) * (.7 + Math.random() * .6), t: 0, sh: b.sh || 'o', a: Math.random() * 6, w: (Math.random() - .5) * 14, grow: b.grow || 0 }); } if (bits.length > 260) bits.splice(0, bits.length - 260); },
      shake(v) { shake = Math.max(shake, v); }, flash(c, v = .35) { flash = { c, v, t: 0 }; }, above(pid, s, c, size = 30, life) { const h = Stage.headAt(pid, .9), w = Math.min(innerWidth / 2, String(s).length * size * .34 + 10); if (h && h.ok) m.say(s, clamp(h.x, w, innerWidth - w), Math.max(size + 46, h.y), c, size, life); }, sfx(n, q) { if (S && S.ready !== false) S.sfx(n, q); }, vox(kind, who, q) { if (S && S.ready !== false) S.vox(kind, (who || m.me).char, q); },
      finish(label) { if (state === 'play') over(label || 'Done!'); }, big(s, cls = '', ms = 0) { big.textContent = s; big.className = 'mg-big ' + cls; void big.offsetWidth; big.classList.add('mg-go'); if (ms) { const q = s; setTimeout(() => { if (big.textContent === q) big.className = 'mg-big'; }, ms); } }, hint(s) { hint.textContent = s; hint.classList.add('on'); }, val: pid => pid === o.me ? score : vals[pid] || 0, el, mid
    }, K);
    m.food = food; m.say = m.say.bind(m); let game = def.make(m), ready = false; if (inGame && o.start) m.set(o.start);

    // the flat games' canvas always shows the same 360 x 540 picture, whatever the screen
    function fit() { if (!cv) return; const b = mid.getBoundingClientRect(), pad = 8; k = Math.max(.2, Math.min((b.width - pad) / W, (b.height - pad) / H)); dpr = Math.min(window.devicePixelRatio || 1, 2.5); const w = Math.round(W * k), h = Math.round(H * k); cv.style.width = w + 'px'; cv.style.height = h + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); rect = cv.getBoundingClientRect(); back = null; if (ready) paint(); }
    let back = null;
    function paint() {
      const q = k * dpr; g.setTransform(q, 0, 0, q, 0, 0); if (def.back) { if (!back) { back = document.createElement('canvas'); back.width = cv.width; back.height = cv.height; const b = back.getContext('2d'); b.setTransform(q, 0, 0, q, 0, 0); def.back(b, m); } g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(back, 0, 0); g.setTransform(q, 0, 0, q, 0, 0); }
      g.save(); if (shake > .3) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake); game.draw(g, t);
      for (const b of bits) { const u = b.t / b.life, s = b.s * (b.grow ? 1 + b.grow * u : 1 - u * u); g.globalAlpha = b.grow ? 1 - u : 1; g.fillStyle = b.c; if (b.sh === 'o') { g.beginPath(); g.arc(b.x, b.y, Math.max(.1, s), 0, TAU); g.fill(); } else { g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.fillRect(-s, -s * .55, s * 2, s * 1.1); g.restore(); } } g.globalAlpha = 1;
      for (const w of words) { const u = w.t / w.life, half = Math.min(W / 2, w.s.length * w.size * .32 + 8); text(g, w.s, clamp(w.x, half, W - half), Math.max(w.size * .6, w.y - 46 * ease.outCubic(u)), w.size, w.c, { s: u < .15 ? ease.outBack(u / .15) : 1, a: u > .7 ? (1 - u) / .3 : 1, rot: w.r, max: 330 }); }
      if (flash) { g.globalAlpha = flash.v * (1 - flash.t / .3); g.fillStyle = flash.c; g.fillRect(-20, -20, W + 40, H + 40); g.globalAlpha = 1; } g.restore();
    }
    function effects(dt) { for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i]; b.t += dt; if (b.t >= b.life) { bits.splice(i, 1); continue; } b.vy += b.g * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt; } for (let i = words.length - 1; i >= 0; i--) { words[i].t += dt; if (words[i].t >= words[i].life) words.splice(i, 1); } shake = damp(shake, 0, 9, dt); if (flash && (flash.t += dt) > .3) flash = null; }

    function over(label) { if (state === 'over') return; state = 'over'; m.big(label, label === 'Done!' ? 'mg-done' : 'mg-time-up'); hint.classList.remove('on'); if (game.end) game.end(); report(true); }
    function report(fin) { if (!inGame) return; const v = Math.round(score * 100) / 100; if (!fin && (v === sent || performance.now() - sentAt < 190)) return; sent = v; sentAt = performance.now(); o.send(fin ? { v, fin: 1 } : { v }); }
    function count() { const n = Math.ceil(-t); if (n === shown || t < -3.05) return; shown = n; if (n > 0) { m.big(String(n), 'mg-n' + n); m.sfx('count', { i: 3 - n }); hint.classList.add('on'); } }
    const when = () => (o.clock() - sc.start) / 1000;
    function frame(dt) {
      if (dead) return; if (paused) { if (flat) paint(); return; } const want = sc.start ? when() : -99; if (Math.abs(want - t) > .4) t = want; else t += dt + clamp(want - t - dt, -.004, .004); dt = clamp(dt, .001, .25);
      if (t < 0) count(); else if (state === 'count') { state = 'play'; m.big('GO!', 'mg-gogo', 700); m.sfx('go'); if (game.start) game.start(); setTimeout(() => hint.classList.remove('on'), 2600); }
      if (state === 'play') { const n = Math.max(1, Math.ceil(dt / .02)); for (let i = 0; i < n && state === 'play'; i++) if (game.tick) game.tick(dt / n, t); const l = Math.ceil(secs - t); if (l !== shown && l >= 0) { shown = l; clk.textContent = l; if (l <= 5 && l > 0) { m.sfx('tick', { v: .7 }); clk.parentNode.classList.add('mg-hurry'); } } bar.style.transform = `scaleX(${clamp(1 - t / secs)})`; report(); if (t >= secs) { m.sfx('clang'); over('Time!'); } }
      else if (game.idle) game.idle(dt, t); if (game.anim) game.anim(dt, t); effects(dt); if (flat) paint();
    }
    // taps, drags and keys
    const pt = e => { if (!rect) return [e.clientX, e.clientY]; return [(e.clientX - rect.left) / k, (e.clientY - rect.top) / k]; }, KEYS = { ' ': 'tap', Spacebar: 'tap', Enter: 'enter', ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', Backspace: 'back' };
    const down = e => { if (e.button > 0) return; if (cv) rect = cv.getBoundingClientRect(); if (m.on && !paused && game.down) { const [x, y] = pt(e); game.down(x, y, e.pointerId, e); } }, move = e => { if (m.on && !paused && game.move) { const [x, y] = pt(e); game.move(x, y, e.pointerId, e); } }, up = e => { if (game.up && inGame && !paused) { const [x, y] = pt(e); game.up(x, y, e.pointerId, e); } };
    const kd = e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const q = KEYS[e.key] || (e.key.length === 1 ? e.key.toLowerCase() : ''); if (!q) return; if (/^(tap|up|down|left|right|back|enter)$/.test(q)) e.preventDefault(); if (e.repeat && q !== 'back') return; if (m.on && !paused && game.key) game.key(q); }, ku = e => { const q = KEYS[e.key] || (e.key.length === 1 ? e.key.toLowerCase() : ''); if (q && game.keyup && inGame) game.keyup(q); }, wh = e => { if (game.wheel) { e.preventDefault(); if (m.on && !paused) game.wheel(e.deltaY * (e.deltaMode === 1 ? 30 : 1)); } }, stopIt = e => { if (e.cancelable) e.preventDefault(); };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('touchstart', stopIt, { passive: false }); el.addEventListener('touchmove', stopIt, { passive: false }); el.addEventListener('contextmenu', stopIt); el.addEventListener('wheel', wh, { passive: false }); addEventListener('keydown', kd); addEventListener('keyup', ku); addEventListener('resize', fit);
    let due = 0; const obs = window.ResizeObserver ? new ResizeObserver(() => { if (!due) due = requestAnimationFrame(() => { due = 0; if (!dead) fit(); }); }) : null; if (obs) obs.observe(mid); fit(); ready = true;
    const st3 = dt => { if (dead) return false; frame(dt); }; if (!flat) Stage.tick.add(st3); else { Stage.run(false); if (!o.still) { last = performance.now(); const loop = now => { if (dead) return; raf = requestAnimationFrame(loop); const dt = (now - last) / 1000; last = now; frame(dt); }; raf = requestAnimationFrame(loop); } }

    return cur = {
      id, el, m, game, frame, get state() { return state; }, get t() { return t; }, pause(v) { paused = !!v; last = performance.now(); el.classList.toggle('mg-paused', paused); },
      // everyone's score so far
      scores(v) { let best = 0; for (const p of sc.who) best = Math.max(best, p === o.me ? score : v[p] || 0); for (const pid in v) { vals[pid] = v[pid]; const c = chips[pid]; if (!c) continue; if (v[pid] !== c.v) { c.v = v[pid]; c.n.textContent = info.unit === '%' ? Math.round(c.v) : Math.round(c.v * 10) / 10; c.el.classList.remove('mg-bump'); void c.el.offsetWidth; c.el.classList.add('mg-bump'); } c.el.classList.toggle('mg-lead', best > 0 && c.v >= best); } if (game.rivals) game.rivals(vals); },
      result(sc2) { return game.result ? game.result(sc2) || 0 : 0; },
      stop() { if (dead) return; dead = true; cancelAnimationFrame(raf); if (obs) obs.disconnect(); removeEventListener('keydown', kd); removeEventListener('keyup', ku); removeEventListener('resize', fit); if (game.leave) game.leave(); el.remove(); if (flat) Stage.run(true); if (cur === this) cur = null; }
    };
  }
  // Draw the pictures a game needs while people are still reading the rules, a few at a time so nothing stutters.
  let prep = 0;
  async function prepare(id, players) { const n = ++prep, def = games[id], list = []; if (!def) return; for (const f of def.food || []) list.push(() => food(f)); for (const p of players) { for (const q of def.faces || []) list.push(() => face(p.char, q)); for (const q of def.bodies || []) list.push(() => body(p.char, q)); } if (def.load) list.push(() => def.load(players)); for (const f of list) { if (n !== prep) return; const more = f(); if (Array.isArray(more)) for (const h of more) { if (n !== prep) return; h(); await U.wait(24); } await U.wait(24); } }

  return { games, play, prepare, K, get cur() { return cur; } };
})();
