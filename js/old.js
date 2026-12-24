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
