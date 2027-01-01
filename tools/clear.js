/* Does anything sit on top of anything else? Every button and every line of writing that can be seen, against every other one.
   A window on top hides what is under it, so only the top one counts. This runs inside the page: clear() gives a list of [what kind, what and how much]. */
module.exports = () => {
  const TAP = 'button, a[href], input, select, [data-do], [role=button]', all = s => [...document.querySelectorAll(s)], box = e => e.getBoundingClientRect();
  const seen = e => { if (e.checkVisibility) return e.checkVisibility({ opacityProperty: true, visibilityProperty: true, checkOpacity: true, checkVisibilityCSS: true }); for (let n = e; n && n !== document; n = n.parentElement) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < .05) return false; } return true; };
  // Only the part that is not scrolled out of sight.
  const clip = (q, e) => {
    let l = Math.max(0, q.left), r = Math.min(innerWidth, q.right), t = Math.max(0, q.top), b = Math.min(innerHeight, q.bottom);
    for (let n = e; n && n !== document.body; n = n.parentElement) { const s = getComputedStyle(n); if (s.overflowX !== 'visible' || s.overflowY !== 'visible') { const c = box(n), low = [...n.children].find(x => getComputedStyle(x).position === 'sticky' && !x.contains(e)); if (low) b = Math.min(b, box(low).top); l = Math.max(l, c.left); r = Math.min(r, c.right); t = Math.max(t, c.top); b = Math.min(b, c.bottom); } }
    return { left: l, right: r, top: t, bottom: b };
  };
  const what = e => { const t = String(e.innerText || e.getAttribute('aria-label') || e.className || e.id || e.tagName).replace(/\s+/g, ' ').trim().slice(0, 28), h = e.closest('#hud, #emo, #dock, #ban, #tags, #mini, #pausebtn, #screen, #cover, #modal, #big, #sub'); return (h ? '#' + h.id + ' ' : '') + '"' + t + '"'; };

  return window.clear = () => {
    const top = document.querySelector('#modal.on') || document.querySelector('#cover.on'), mine = e => (!top || top.contains(e)) && !e.closest('#load, #toast, .logo, .mg-big'), list = [], out = [], big = q => q.right - q.left > 3 && q.bottom - q.top > 3;
    for (const e of all(TAP)) { if (!mine(e) || !seen(e) || e.parentElement.closest('button, a[href]') || getComputedStyle(e).pointerEvents === 'none') continue; const q = clip(box(e), e); if (big(q)) list.push({ e, q, tap: 1 }); }
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), range = document.createRange();
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      const e = n.parentElement; if (!e || !n.data.trim() || /^(SCRIPT|STYLE|NOSCRIPT|OPTION)$/.test(e.tagName) || !mine(e) || !seen(e)) continue; range.selectNodeContents(n);
      for (const r of range.getClientRects()) { const h = r.height * .2, q = clip({ left: r.left, right: r.right, top: r.top + h, bottom: r.bottom - h }, e); if (big(q)) list.push({ e, q, inside: e.closest('button, a[href], [data-do]') }); }
    }
    // Words that touch, or spill over, the line round their own box. There should be a hair of daylight at least.
    for (const o of list) if (!o.tap) for (let n = o.e, k = 0; n && n !== document.body && k < 5; n = n.parentElement, k++) {
      const c = getComputedStyle(n); if (c.display === 'inline') continue; const m = /0px 0px 0px ([\d.]+)px inset/.exec(c.boxShadow), w = side => Math.max(m ? +m[1] : 0, parseFloat(c['border' + side + 'Width']) || 0); const l = w('Left'), r = w('Right'), t = w('Top'), b = w('Bottom'); if (Math.max(l, r, t, b) < 2) continue; const x = box(n);
      const by = Math.max(l ? x.left + l - o.q.left : 0, r ? o.q.right - x.right + r : 0, t ? x.top + t - o.q.top : 0, b ? o.q.bottom - x.bottom + b : 0); if (by > -1.1) out.push(['words on the edge of their box', what(o.e) + ' in ' + String(n.className).slice(0, 20) + ', by ' + by.toFixed(1)]); break;
    }
    // A word cut in two halfway along ("Giusepp" and "e") looks like a mistake. A break after a dash is fine.
    for (const e of new Set(list.filter(o => !o.tap).map(o => o.e))) for (const n of e.childNodes) if (n.nodeType === 3) for (const w of n.data.matchAll(/[^\s\-\u2010-\u2015\/]{3,}/g)) { range.setStart(n, w.index); range.setEnd(n, w.index + w[0].length); const tops = [...range.getClientRects()].filter(r => r.width > 1).map(r => r.top); if (tops.length > 1 && Math.max(...tops) - Math.min(...tops) > 6) out.push(['word cut in two', what(e) + ': ' + w[0].slice(0, 30)]); }
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const A = list[i], B = list[j]; if (A.e.contains(B.e) || B.e.contains(A.e) || (A.inside && A.inside === B.inside)) continue; if ((A.tap && B.inside) || (B.tap && A.inside) || (A.e.closest('#tags') && B.e.closest('#tags'))) continue;   // the words on a button move with the button
      const x = Math.min(A.q.right, B.q.right) - Math.max(A.q.left, B.q.left), y = Math.min(A.q.bottom, B.q.bottom) - Math.max(A.q.top, B.q.top), k = A.tap || B.tap ? 2 : 4;
      if (x > k && y > k) out.push([A.tap && B.tap ? 'two buttons overlap' : A.tap || B.tap ? 'button over words' : 'words over words', what(A.e) + ' and ' + what(B.e) + ', ' + Math.round(x) + 'x' + Math.round(y)]);
    }
    // Then the other way round: is anything solid painted on top of these words, or this button? Look straight down through the page at each of them.
    const st = document.createElement('style'); st.textContent = '* { pointer-events: auto !important; }'; document.head.appendChild(st); const solid = new Map(), hides = e => { if (!solid.has(e) && e.closest('#yell, #big')) solid.set(e, /^path$/i.test(e.tagName)); /* a shout fills the screen, but only the bubble itself is in the way */ if (!solid.has(e)) { const c = getComputedStyle(e), m = /rgba?\(([^)]+)\)/.exec(c.backgroundColor), n = m && m[1].split(/[ ,\/]+/), a = !n ? 1 : n.length > 3 ? +n[3] : 1; solid.set(e, seen(e) && (/^(IMG|SVG|INPUT)$/i.test(e.tagName) || a > .35 || c.backgroundImage !== 'none')); } return solid.get(e); };
    for (const o of list) {
      if (o.tap && o.e.disabled) continue; const u = o.q, over = new Map(); let n = 0; for (const fx of [.12, .5, .88]) for (const fy of [.25, .75]) { n++; for (const e of document.elementsFromPoint(u.left + (u.right - u.left) * fx, u.top + (u.bottom - u.top) * fy)) { if (e === o.e || e.contains(o.e) || (o.inside && o.inside.contains(e))) break; if (o.e.contains(e) || e.closest('#load, #toast, .logo, .mg-big') || (o.e.closest('#tags') && e.closest('#tags'))) continue; if (hides(e)) { over.set(e, (over.get(e) || 0) + 1); break; } } }
      for (const [e, c] of over) if (c > (o.tap ? 1 : 0)) out.push([o.tap ? 'button covered' : 'words covered', what(o.e) + ' by ' + what(e) + ' ' + String(e.className).slice(0, 20) + ', ' + c + ' of ' + n]);
    }
    st.remove();
    if (!document.body.classList.contains('mini-over')) for (const e of all('.mg-mid')) { const q = box(e); if (q.height < innerHeight * .4) out.push(['mini-game squashed', Math.round(q.width) + 'x' + Math.round(q.height)]); }
    // The mini-games paint their own buttons, so nobody can look those up. The "Tap the answer" label just has to stay off the whole picture.
    for (const e of all('.mg-hint.on')) { const q = box(e); if (seen(e)) for (const o of all('.mg-try, .mg-frame, .mg-tapme, .mg-feet i, .mg-goes i, .mg-gauge, .mg-quiz.ask, .mg-chip')) { const c = box(o); if (!seen(o)) continue; const x = Math.min(q.right, c.right) - Math.max(q.left, c.left), y = Math.min(q.bottom, c.bottom) - Math.max(q.top, c.top); if (x > 2 && y > 2) out.push(['label over the game', what(e) + ' and ' + o.className + ', ' + Math.round(x) + 'x' + Math.round(y)]); } if (q.left < 0 || q.right > innerWidth || q.bottom > innerHeight) out.push(['label off the screen', what(e)]); }
    return out;
  };
};
