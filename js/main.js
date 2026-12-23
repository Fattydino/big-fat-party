/* Warm up the fryer, then open the doors. */
(() => {
  const $ = s => document.querySelector(s), tip = $('#load p'), bar = $('#load .belly i'), say = (n, t) => { bar.style.width = n + '%'; if (t) tip.textContent = t; }, EMO = [['fart', '💨'], ['burp', '😮‍💨'], ['laugh', '😂'], ['dance', '🕺'], ['cry', '😭'], ['eat', '🍔']];
  // Inside a Claude page there is no way to reach other people's devices, so only solo play is offered there.
  const boxed = (() => { try { if (window.claude) return true; if (/claudeusercontent\.com$|claude\.ai$/.test(location.hostname)) return true; } catch (e) { return true; } return false; })();
  function sorry(h, t) { $('#load').innerHTML = `<div style="max-width:330px;padding:0 20px"><h2 style="font-size:30px;margin-bottom:10px">${h}</h2><p>${t}</p></div>`; }
  async function go() {
    const lines = U.rand.shuffle(Lines.tips); say(10, lines[0] + '...'); try { await Promise.race([Promise.all(["20px Chango", "20px 'Titan One'", "600 20px Fredoka", "500 20px Fredoka", "700 20px Fredoka"].map(f => document.fonts.load(f))), U.wait(4000)]); } catch (e) { /* plain letters then */ }
    say(30, lines[1] + '...'); await U.wait(30); try { Stage.init($('#c')); } catch (e) { console.error(e); return sorry('No 3D here', 'This browser cannot draw the game. Try Safari, Chrome, Edge or Firefox, and make sure it is up to date.'); }
    const cs = Room.people(), icons = ['burger', 'toilet', 'pizza', 'trophy', 'forkknife', 'snackbox', 'gamepad', 'pie', ...Object.values(Rules.CARDS).map(c => c.pic)]; let n = 0; const all = cs.length + icons.length;
    // paint the little pictures a few at a time so the page never freezes
    for (const c of cs) { Sprites.faceUrl(c.id); say(35 + ++n / all * 60, n === 4 ? lines[2] + '...' : n === 9 ? lines[3] + '...' : ''); await U.wait(0); } for (const i of new Set(icons)) { Sprites.foodUrl(i); say(35 + ++n / all * 60); if (n % 3 === 0) await U.wait(0); }
    $('#emo').innerHTML = `<button class="round" data-do="emo" data-quiet="1" aria-label="Show off"><img alt="" src="${Sprites.foodUrl('fart')}"></button><div class="more">${EMO.map(([k, e]) => `<button data-do="em" data-v="${k}" data-quiet="1" aria-label="${k}">${e}</button>`).join('')}</div>`; for (const b of document.querySelectorAll('.menu-ico')) b.innerHTML = UI.ICON.menu;
    UI.start({ online: !boxed && typeof Peer !== 'undefined' }); say(100); $('#load').classList.add('bye'); setTimeout(() => $('#load').remove(), 500);
    // the rest can happen while people type their names
    setTimeout(async () => { for (const c of cs) for (const p of ['happy', 'shock', 'sad']) { Sprites.faceUrl(c.id, p); await U.wait(60); } }, 2500);
  }
  addEventListener('error', e => { if (/ResizeObserver/.test(e.message || '')) return; if ($('#load')) sorry('Oh dear', 'Something went wrong while loading. Refresh the page to try again.'); void e; }); go();
})();
