// Both functions here run inside the game page, never in node.

// Makes the whole page run k times faster.
const fast = k => {
  const pn = performance.now.bind(performance), dn = Date.now.bind(Date), p0 = pn(), d0 = dn();
  performance.now = () => p0 + (pn() - p0) * k; Date.now = () => Math.round(d0 + (dn() - d0) * k);
  const st = window.setTimeout.bind(window), si = window.setInterval.bind(window), raf = window.requestAnimationFrame.bind(window);
  window.setTimeout = (f, ms, ...a) => st(f, (ms || 0) / k, ...a);
  window.setInterval = (f, ms, ...a) => si(f, Math.max(4, (ms || 0) / k), ...a);
  window.requestAnimationFrame = f => raf(t => f(p0 + (t - p0) * k));
};

// Looks at the screen, taps something sensible, and checks that nothing overlaps or falls off.
const robot = () => {
  const R = window.ROBOT = { log: {}, bad: {}, clicks: {}, seen: [], min: 1e9 }, seen = new Set();
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const pickOne = a => a[Math.floor(Math.random() * a.length)], box = e => e.getBoundingClientRect();
  const bad = (what, info) => { const k = (Play.scene ? Play.scene.k : '-') + ': ' + what; (R.bad[k] = R.bad[k] || []).push(info || ''); };

  /* Two styles that were never meant to meet: one thing with two class names that both say how it is laid out.
     (Once, the winner's row in the results was called "win", and so was the yellow strip that says how to win.) FINE = the ones that are meant to. */
  const ONE = new Map(), FINE = ['nums + picks', 'picks + risk', 'panel + sheet', 'lob + panel'], LAY = /^(display|position|flex-direction|grid-template-columns|width|height|max-width|margin-top|margin-left|padding-top|padding-left|background-color|border-top-left-radius|font-size|color|text-align|white-space|justify-content|align-items|transform|animation-name|overflow-x|z-index|line-height|font-weight)$/;
  const read = l => { for (const r of l) { if (r.media) { if (matchMedia(r.media.mediaText).matches) read(r.cssRules); } else for (const q of (r.selectorText || '').split(',')) { const m = /^\.([\w-]+)$/.exec(q.trim()); if (m) { const o = ONE.get(m[1]) || {}; for (const p of r.style) if (LAY.test(p)) o[p] = r.style.getPropertyValue(p); ONE.set(m[1], o); } } } };
  R.clash = () => { if (!ONE.size) for (const s of document.styleSheets) read(s.cssRules); for (const e of $$('body [class*=" "]')) { const c = [...e.classList].filter(x => ONE.has(x)).sort(); for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) { const a = ONE.get(c[i]), b = ONE.get(c[j]), p = Object.keys(a).filter(p => p in b && a[p] !== b[p]); if (p.length && !FINE.includes(c[i] + ' + ' + c[j])) bad('two styles fighting', c[i] + ' + ' + c[j] + ' over ' + p.slice(0, 4).join(', ')); } } };

  R.audit = () => {
    if (window.clear) for (const [k, v] of window.clear()) bad(k, v);   // see tools/clear.js
    if (document.getAnimations) for (const a of document.getAnimations()) { const t = a.effect && a.effect.target; if (t && a.effect.getTiming().iterations !== Infinity && t.closest('#dock, #ban')) a.finish(); }   // measure where things end up, not where they slide in from
    const W = innerWidth, H = innerHeight, dock = $('#dock'), ban = $('#ban'), side = UI.side(), low = innerHeight <= 540;
    const all = [...dock.children].map(box).filter(x => x.height), d = all.length ? { left: Math.min(...all.map(x => x.left)), right: Math.max(...all.map(x => x.right)), top: Math.min(...all.map(x => x.top)), bottom: Math.max(...all.map(x => x.bottom)) } : null; if (d) { d.width = d.right - d.left; d.height = d.bottom - d.top; } const hb = box($('#hud')).bottom, b = ban.firstChild ? box(ban) : null;
    if (d && d.height > 8) {
      if (d.top < (side && low ? 3 : hb - 1)) bad('panel too tall', Math.round(d.top) + ' ' + dock.innerText.replace(/\s+/g, ' ').slice(0, 60));
      if (d.bottom > H + 1) bad('panel off the bottom', String(Math.round(d.bottom)));
      if (d.left < -1 || d.right > W + 1) bad('panel off the side', Math.round(d.left) + ' ' + Math.round(d.right));
      R.min = Math.min(R.min, Math.round(side ? d.left : d.top - hb));
    }
    if (b && d && d.height > 8 && !document.body.classList.contains('in-mini')) {
      const ox = Math.min(b.right, d.right) - Math.max(b.left, d.left), oy = Math.min(b.bottom, d.bottom) - Math.max(b.top, d.top);
      if (ox > 4 && oy > 6 && !ban.classList.contains('tuck')) bad('message over the panel', Math.round(ox) + 'x' + Math.round(oy) + ' ' + ban.innerText.slice(0, 50));
    }
    if (b) for (const e of $$('#ban .t, #ban .s')) { const x = b.left + e.offsetLeft; if (x < -2 || x + Math.max(e.offsetWidth, e.scrollWidth) > W + 2) bad('message off the side', e.innerText.slice(0, 40)); }
    for (const e of $$('#dock .an > span, #dock .pick > span, #dock .b, #dock .q-text, #dock h3, #dock .row .sc, #dock .card span')) if (e.clientWidth && e.scrollWidth > e.clientWidth + 2) bad('words cut off', e.innerText.slice(0, 40) + ' ' + e.scrollWidth + '>' + e.clientWidth);
    for (const e of $$('#dock button')) { const q = box(e); if (q.width && (q.right > W + 1 || q.left < -1)) bad('button off the side', e.innerText.slice(0, 30)); if (q.width && q.height < 36) bad('small button', e.innerText.slice(0, 20) + ' ' + Math.round(q.height)); }
    for (const e of $$('#dock img, #ban img, #hud img')) if (e.complete && !e.naturalWidth) bad('missing picture', e.src.slice(0, 80));
    const words = dock.innerText + ' / ' + ban.innerText; if (/undefined|NaN|\[object|\bnull\b/.test(words)) bad('odd words', words.slice(0, 160)); R.clash();
  };

  let last = '', at = 0, wait = 0;
  const press = e => { if (!e) return false; const n = e.dataset.do || e.className; R.clicks[n] = (R.clicks[n] || 0) + 1; e.click(); return true; };
  const go = s => { const l = $$(s).filter(e => !e.disabled && box(e).width); return l.length ? press(pickOne(l)) : false; };
  // Is everybody still in one piece? (Once, half of the set-up of the characters was skipped by mistake, and all the shirts vanished.)
  R.bodies = 0; R.flesh = () => { for (const a of Stage.actors()) { const p = a.person, r = p.root, v = { shirt: p.shirt.morphTargetInfluences[0], 'next tug': p.nextTug, x: r.position.x, y: r.position.y, z: r.position.z, turn: r.rotation.y, size: r.scale.y, belly: p.belly.scale.x, arm: p.armR.rotation.z }; R.bodies++; for (const k in v) if (!Number.isFinite(v[k])) bad('broken body', a.char + ' ' + k + ' ' + v[k]); if (!p.shirt.visible) bad('no shirt', a.char); } };
  function poke() {
    const quiz = $$('.mg-quiz button'), ask = MiniList[Mini.cur.id].ask; if (quiz.length && Math.random() < .5) { const b = pickOne(quiz), q = box(b); b.dispatchEvent(new PointerEvent('pointerdown', { clientX: q.left + 9, clientY: q.top + 9, pointerId: 1, isPrimary: true, bubbles: true, cancelable: true, pointerType: 'touch' })); return; }
    const x = innerWidth * (.25 + Math.random() * .5), y = innerHeight * (.35 + Math.random() * .4), t = document.elementFromPoint(x, y) || $('#mini');
    const o = { clientX: x, clientY: y, pointerId: 1, isPrimary: true, bubbles: true, cancelable: true, pointerType: 'touch' };
    t.dispatchEvent(new PointerEvent('pointerdown', o));
    t.dispatchEvent(new PointerEvent('pointermove', Object.assign({}, o, { clientX: x + 30 - Math.random() * 60, clientY: y - Math.random() * 90 })));
    setTimeout(() => t.dispatchEvent(new PointerEvent('pointerup', o)), 60 + Math.random() * 200);
    const key = pickOne(ask ? [...'12345etaoinsr', 'ArrowLeft', 'ArrowRight'] : [' ', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']);
    window.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true })); setTimeout(() => window.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true })), 80);
  }

  R.tick = () => {
    const sc = Play.scene; if (!sc || UI.view !== 'play') return; if (Math.random() < .12) R.flesh();
    const k = sc.id + (sc.rev ? 'r' : '') + (sc.st || '') + (sc.res != null ? 's' : ''), now = performance.now();
    if (k !== last) { last = k; at = now; wait = 500 + Math.random() * 1500; R.log[sc.k] = (R.log[sc.k] || 0) + 1; seen.add(sc.k + ':' + (sc.g || sc.c || sc.mode || sc.type || sc.w || '')); R.seen = [...seen]; }
    if (now - at > (sc.k === 'mini' ? 240000 : 90000) && sc.k !== 'over' && !R.stuck) R.stuck = sc.k + ' ' + JSON.stringify(sc).slice(0, 300);
    if (now - at > 700 && !R['a' + k]) { R['a' + k] = 1; const was = JSON.stringify(R.bad); try { R.audit(); } catch (e) { bad('audit crashed', e.message); } if (JSON.stringify(R.bad) !== was) { R.bad = JSON.parse(was); R.hold = 14; } }
    if (R.hold) { if (--R.hold) return; try { R.audit(); } catch (e) { bad('audit crashed', e.message); } }
    if (Mini.cur && document.body.classList.contains('in-mini') && !document.body.classList.contains('mini-over')) { if (document.body.classList.contains('trying')) { R.trying = (R.trying || 0) + 1; if (R.trying > 26) { R.trying = 0; R.log.practised = (R.log.practised || 0) + 1; return void press($('[data-do=stoptry]')); } } return poke(); }
    if (now - at < wait || sc.k === 'over') return;
    if ($('#dock [data-do=cardback]')) return void press(Math.random() < .85 && $('#dock [data-do=usecard]') || $('#dock [data-do=cardback]'));
    if (sc.k === 'turn' && Math.random() < .7 && go('#dock .pow [data-do=usecard]')) return; if (sc.k === 'mini' && Math.random() < .12 && go('#dock [data-do=tryit]')) return; if (sc.k === 'intro' && Math.random() < .1 && go('#dock [data-do=know]')) return;
    const s = sc.k === 'guess' && !sc.rev && $('[data-slide=guess]');
    if (s && !s.dataset.done) { s.dataset.done = 1; s.value = Math.round(Math.random() * 1000); s.dispatchEvent(new Event('input', { bubbles: true })); return; }
    go('#dock .an, #dock .pick, #dock .dice .b, #dock [data-do=spin], #dock [data-do=lock], #dock [data-do=ready], #dock .next:not(.done)');
  };
  setInterval(() => { try { R.tick(); } catch (e) { bad('robot ' + e.message, (e.stack || '').slice(0, 200)); } }, 260);
};

module.exports = { fast, robot };
