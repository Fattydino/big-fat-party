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
