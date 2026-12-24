/* Macs and iPhones that have not been updated for years (Safari 14 and before) can draw 3D, but only the old way. For them, and only for them,
   swap in the last 3D library that still speaks it. This has to happen before anything else looks at THREE. */
(function () {
  var c, g = null; try { c = document.createElement('canvas'); g = c.getContext('webgl2'); } catch (e) { g = null; }
  if (g) { var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return; }
  try { c = document.createElement('canvas'); g = c.getContext('webgl') || c.getContext('experimental-webgl'); } catch (e) { g = null; }
  if (!g) return; var y = g.getExtension('WEBGL_lose_context'); if (y) y.loseContext();
  window.OLD3D = true; var me = document.currentScript, v = me && me.src.indexOf('?') > 0 ? '?' + me.src.split('?')[1] : '';
  document.write('<script src="vendor/three-old.min.js' + v + '"><\/script>');
})();

/* Before Safari 13 there were no "pointer" events, and the mini-games listen to nothing else. Make them out of fingers and mice. */
if (!window.PointerEvent) (function () {
  var held = {}, last = 0, P = Element.prototype, opt = { capture: true, passive: false };
  if (!P.setPointerCapture) P.setPointerCapture = P.releasePointerCapture = function () {};
  function tell(type, to, e, at, id, kind) {
    var q = document.createEvent('Event'); q.initEvent(type, true, true); q.clientX = at.clientX; q.clientY = at.clientY; q.pageX = at.pageX; q.pageY = at.pageY;
    q.pointerId = id; q.pointerType = kind; q.isPrimary = id < 3; q.button = kind === 'mouse' ? e.button : 0; q.buttons = type === 'pointerup' ? 0 : 1; if (to && !to.dispatchEvent(q) && e.cancelable) e.preventDefault();
  }
  function touch(name, type) {
    document.addEventListener(name, function (e) {
      last = Date.now();
      for (var i = 0; i < e.changedTouches.length; i++) { var t = e.changedTouches[i], k = 't' + t.identifier; if (type === 'pointerdown') held[k] = t.target; tell(type, held[k] || t.target, e, t, 2 + i, 'touch'); if (type === 'pointerup' || type === 'pointercancel') held[k] = null; }
    }, opt);
  }
  // A finger also pretends to be a mouse a moment later. Once is enough.
  function mouse(name, type) { document.addEventListener(name, function (e) { if (Date.now() - last < 900) return; if (type === 'pointerdown') held.m = e.target; tell(type, held.m || e.target, e, e, 1, 'mouse'); if (type === 'pointerup') held.m = null; }, opt); }
  touch('touchstart', 'pointerdown'); touch('touchmove', 'pointermove'); touch('touchend', 'pointerup'); touch('touchcancel', 'pointercancel'); mouse('mousedown', 'pointerdown'); mouse('mousemove', 'pointermove'); mouse('mouseup', 'pointerup');
})();

/* Safari before 14.1 takes no notice of the gaps we ask for between things in a row, so every row would sit squashed together.
   There, and only there, read the gaps out of our own style sheets and write them again as margins. */
(function () {
  var root = document.documentElement, t = document.createElement('div'); t.style.cssText = 'position:absolute;display:flex;flex-direction:column;row-gap:9px'; t.innerHTML = '<i></i><i></i>'; root.appendChild(t); var fine = t.offsetHeight === 9; root.removeChild(t); if (fine) return;
  var rows = {}, out = '';
  function each(list, f) { for (var i = 0; i < list.length; i++) f(list[i]); }
  function names(r) { return r.selectorText.split(',').map(function (s) { return s.trim(); }); }
  // ".rows.duo .row" is still a ".row"
  function known(sel) { if (rows[sel]) return rows[sel]; var end = sel.split(/[\s>+~]+/).pop(); if (rows[end]) return rows[end]; var bits = end.match(/[.#]?[\w-]+/g) || [], i = bits.length; while (i--) if (rows[bits[i]]) return rows[bits[i]]; return null; }
  function learn(r) {
    if (r.media && r.cssRules) return each(r.cssRules, learn); if (!r.selectorText || !/flex/.test(r.style.display)) return;
    names(r).forEach(function (s) { rows[s] = { dir: r.style.flexDirection || 'row', wrap: r.style.flexWrap === 'wrap', y: r.style.rowGap || '0px', x: r.style.columnGap || '0px' }; });
  }
  function write(r) {
    if (r.media && r.cssRules) { out += '@media ' + r.media.mediaText + ' {\n'; each(r.cssRules, write); out += '}\n'; return; } if (!r.selectorText) return;
    var z = r.style, must = z.getPropertyPriority('column-gap') ? ' !important' : '';
    names(r).forEach(function (s) {
      var k = known(s); if (!k || /:(before|after)/.test(s)) return;
      if (/grid|block/.test(z.display)) { out += s + ' > * { margin: 0; }\n'; return; }
      if (!z.columnGap && !z.rowGap && !z.flexDirection && !z.flexWrap) return;
      var dir = z.flexDirection || k.dir, wrap = z.flexWrap ? z.flexWrap === 'wrap' : k.wrap, x = z.columnGap || k.x, y = z.rowGap || k.y, back = /reverse/.test(dir), tall = /column/.test(dir);
      if (wrap !== k.wrap) out += s + ' > * { margin: 0; }\n'; else if (tall !== /column/.test(k.dir)) out += s + ' > * + * { margin-' + (tall ? 'left' : 'top') + ': 0; margin-' + (tall ? 'right' : 'bottom') + ': 0; }\n';
      if (wrap) out += s + ' > * { margin: calc(' + y + ' / 2) calc(' + x + ' / 2)' + must + '; }\n'; else out += s + ' > * + * { margin-' + (tall ? back ? 'bottom' : 'top' : back ? 'right' : 'left') + ': ' + (tall ? y : x) + must + '; }\n';
    });
  }
  try { each(document.styleSheets, function (s) { each(s.cssRules, learn); }); each(document.styleSheets, function (s) { each(s.cssRules, write); }); t = document.createElement('style'); t.id = 'gaps'; t.textContent = out + '.opt b { margin: 0 6px; }'; document.head.appendChild(t); } catch (e) { /* squashed, but it still plays */ }
})();
