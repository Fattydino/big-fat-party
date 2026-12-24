/* The very first thing to run, written so that even an ancient browser can read it. Nobody should ever be left staring at the loading screen:
   if the game cannot start, say why and what to do about it. */
(function () {
  var done = false, told = false, ua = navigator.userAgent || '', touch = 'ontouchend' in document, mac = /Macintosh/.test(ua) && !touch, chrome = /Chrome\//.test(ua) && !/Edg\//.test(ua);
  function el() { return document.getElementById('load'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // One message at a time. "why" is the technical bit, in small letters, for whoever has to fix it.
  function sorry(title, text, why) {
    var b = el(); if (!b || done || told) return; told = true;   // the first thing that goes wrong is the one that matters
    b.innerHTML = '<div class="sorry"><h2>' + title + '</h2><p>' + text + '</p><button class="b yellow" type="button">Try again</button>' + (why ? '<small>' + esc(why).slice(0, 160) + '</small>' : '') + '</div>';
    b.getElementsByTagName('button')[0].onclick = function () { location.reload(); };
  }
  function no3d(why) {
    sorry('No 3D here', mac && chrome ? 'Chrome is not allowed to draw 3D at the moment. Open Chrome\'s Settings, then System, switch on "graphics acceleration", and restart Chrome. Or open this page in Safari.'
      : mac ? 'This browser cannot draw the game. Open this page in Chrome, or update your Mac (Apple menu, System Settings, Software Update).'
      : touch ? 'This browser cannot draw the game. Update your phone or tablet, or try another browser.' : 'This browser cannot draw the game. Update it, or try Chrome, Edge or Firefox.', why);
  }
  // A file that got lost on the way: try the whole page once more by itself before bothering anybody.
  function lost(file) {
    var k = 'bfp.again', n = 0; try { n = +sessionStorage.getItem(k) || 0; sessionStorage.setItem(k, n + 1); } catch (e) { n = 1; }
    if (!n) { told = true; setTimeout(function () { location.reload(); }, 1200); return; }
    sorry('Dropped the tray', 'Part of the game got lost on the way here. Check the internet, then try again.', 'missing: ' + file);
  }
  window.addEventListener('error', function (e) {
    if (done || told) return; var t = e.target;
    if (t && t !== window && t.tagName) { if (/^(SCRIPT|LINK)$/.test(t.tagName)) lost(String(t.src || t.href || '').split('/').slice(-1)[0].split('?')[0]); return; }
    if (/ResizeObserver/.test(e.message || '')) return;
    sorry('Too old for all this food', mac ? 'This browser could not read the game. Update your Mac, or open this page in Chrome.' : 'This browser could not read the game. Update it, or try another one.', (e.message || 'error') + ' ' + String(e.filename || '').split('/').slice(-1)[0].split('?')[0] + ':' + (e.lineno || ''));
  }, true);
  setTimeout(function () { var b = el(), p = b && b.getElementsByTagName('p')[0]; if (done || told || !p) return; p.innerHTML = 'Still warming up. The internet might be slow.<br><button class="b sm yellow" type="button" style="margin-top:14px">Try again</button>'; b.getElementsByTagName('button')[0].onclick = function () { location.reload(); }; window.Start.slow = true; }, 30000);
  window.Start = { slow: false, sorry: sorry, no3d: no3d, up: function () { done = true; try { sessionStorage.removeItem('bfp.again'); } catch (e) { /* no memory, no matter */ } } };
})();
