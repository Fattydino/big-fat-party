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
    const top = document.querySelector('#modal.on') || document.querySelector('#cover.on'), mine = e => (!top || top.contains(e)) && !e.closest('#load, #toast, .logo'), list = [], out = [], big = q => q.right - q.left > 3 && q.bottom - q.top > 3;
    for (const e of all(TAP)) { if (!mine(e) || !seen(e) || e.parentElement.closest('button, a[href]') || getComputedStyle(e).pointerEvents === 'none') continue; const q = clip(box(e), e); if (big(q)) list.push({ e, q, tap: 1 }); }
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), range = document.createRange();
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      const e = n.parentElement; if (!e || !n.data.trim() || /^(SCRIPT|STYLE|NOSCRIPT|OPTION)$/.test(e.tagName) || !mine(e) || !seen(e)) continue; range.selectNodeContents(n);
      for (const r of range.getClientRects()) { const h = r.height * .2, q = clip({ left: r.left, right: r.right, top: r.top + h, bottom: r.bottom - h }, e); if (big(q)) list.push({ e, q, inside: e.closest('button, a[href], [data-do]') }); }
    }
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const A = list[i], B = list[j]; if (A.e.contains(B.e) || B.e.contains(A.e) || (A.inside && A.inside === B.inside)) continue; if ((A.tap && B.inside) || (B.tap && A.inside) || (A.e.closest('#tags') && B.e.closest('#tags'))) continue;   // the words on a button move with the button
      const x = Math.min(A.q.right, B.q.right) - Math.max(A.q.left, B.q.left), y = Math.min(A.q.bottom, B.q.bottom) - Math.max(A.q.top, B.q.top), k = A.tap || B.tap ? 2 : 4;
      if (x > k && y > k) out.push([A.tap && B.tap ? 'two buttons overlap' : A.tap || B.tap ? 'button over words' : 'words over words', what(A.e) + ' and ' + what(B.e) + ', ' + Math.round(x) + 'x' + Math.round(y)]);
    }
    return out;
  };
};
