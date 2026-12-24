// Several people on several devices join one room and play. Needs a matchmaking server and a relay on this machine.
// usage: NODE_PATH=<folder with peer, aedes, ws> node tools/party.js <tag> <direct|relay|both|real> <test> [speed]
// real uses the public matchmaking server, just like the finished website.
// SITE=https://... plays on a website that is already online instead of the files in this folder (use it with real).
const path = require('path'), http = require('http'), { open, serve } = require('./play.js'), { fast, robot } = require('./robot.js');
const [, , tag = 'pt', road = 'direct', test = 'basic', K = 1] = process.argv, SHOTS = process.env.SHOTS;
const { chromium } = require('playwright');

async function servers() {
  const pp = 20000 + Math.floor(Math.random() * 9000), mp = pp + 10000;
  if (road === 'direct' || road === 'both') { const { PeerServer } = require('peer'); PeerServer({ port: pp, host: '127.0.0.1', path: '/' }); }
  if (road === 'relay' || road === 'both') {
    const aedes = require('aedes')(), h = http.createServer(), ws = require('websocket-stream');
    ws.createServer({ server: h }, aedes.handle); h.listen(mp, '127.0.0.1');
  }
  return { pp, mp };
}

(async () => {
  const S = await serve(), P = await servers(), problems = [], t0 = Date.now(); const said = s => console.log(`[${tag} ${((Date.now() - t0) / 1000).toFixed(1)}s] ${s}`);
  const browser = await chromium.launch({ proxy: road === 'real' && process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-features=WebRtcHideLocalIpsWithMdns', '--autoplay-policy=no-user-gesture-required'] });
  const cfg = road === 'real' ? '' : `const NC = setInterval(() => { if (typeof Net === 'undefined') return; clearInterval(NC); Net.cfg.peer = ${road === 'relay' ? "{ host: '127.0.0.1', port: 1, path: '/', secure: false }" : `{ host: '127.0.0.1', port: ${P.pp}, path: '/', secure: false, config: { iceServers: [] } }`}; Net.cfg.relays = ${road === 'direct' ? '[]' : `['ws://127.0.0.1:${P.mp}']`}; }, 1);`;
  // QUICK=1 leaves out the little portraits, which are slow to paint without a graphics card
  const quick = process.env.QUICK ? `const QI = setInterval(() => { if (typeof Sprites === 'undefined') return; clearInterval(QI); Sprites.faceUrl = Sprites.foodUrl = () => 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='; }, 1);` : '';
  const init = quick + cfg + (+K > 1 ? `(${fast})(${K});` : '');
  const device = async (name, w, h, touch, hash = '') => {
    const g = await open({ w, h, touch, tag: name, lite: .5, init, server: S, browser, hash }); await g.until(() => typeof UI !== 'undefined' && UI.view !== '' && document.querySelector('.home, .lob')); await g.ev(() => { Stage.blind = true; }); g.name = name; return g;
  };
  const check = (ok, what) => { if (!ok) { problems.push(what); console.log(`  !! [${tag}] ${what}`); } else console.log(`  ok [${tag}] ${what}`); return ok; };
  const type = async (g, sel, text) => { await g.tap(sel); await g.page.fill(sel, text); };
  const hostUp = async (g, name) => { await type(g, '#name', name); await g.tap('[data-do=host]'); await g.until(() => UI.view === 'lobby' && UI.room.online === 'up', 25000); return g.ev(() => UI.room.L.code); };
  const joinUp = async (g, name, code) => { if (name) await type(g, '#name', name); if (code) await type(g, '#code', code); await g.tap('[data-do=join]'); await g.until(() => UI.view === 'lobby' || UI.view === 'play', 25000); };
  const state = g => g.ev(() => { const S = JSON.parse(JSON.stringify(Play.S || null)); if (S) { delete S.now; delete S.v; } return JSON.stringify(S); });
  const same = async (l, what) => { let a; for (let i = 0; i < 12; i++) { a = await Promise.all(l.map(state)); if (a.every(x => x === a[0])) return check(true, what); await l[0].wait(500); } const A = JSON.parse(a[0]); for (let i = 1; i < a.length; i++) { const B = JSON.parse(a[i]); for (const k in A) if (JSON.stringify(A[k]) !== JSON.stringify(B && B[k])) console.log('     differs', l[i].name, k, JSON.stringify(A[k]).slice(0, 200), '<>', JSON.stringify(B && B[k]).slice(0, 200)); } return check(false, what); };
  const shot = (g, n) => SHOTS ? (async () => { await g.ev(() => { Stage.blind = false; }); await g.wait(1200); await g.shot(path.join(SHOTS, `${tag}-${n}.png`)); await g.ev(() => { Stage.blind = true; }); })() : null;
  const kinds = g => g.ev(() => Object.keys(ROBOT.log).length);
  const pauseAll = async (h, on) => { await h.ev(o => UI.room.pause(o), on); await h.wait(700); };

  const h = await device('host', 1280, 800, 0), code = await hostUp(h, 'Pat'); said('room ' + code + ' is up'); check(/^[A-Z]{4}$/.test(code), 'the room has a four letter code');
  const a = await device('ana', 390, 844, 1), b = await device('ben', 820, 1180, 1);
  const T1 = Date.now(); await joinUp(a, 'Sam', code.toLowerCase()); said('first guest in after ' + (Date.now() - T1) + ' ms'); await joinUp(b, 'Lee', code);
  await h.until(() => UI.room.L.players.length === 3, 15000); const names = await Promise.all([h, a, b].map(g => g.ev(() => UI.room.L.players.map(p => p.name).join())));
  check(names.every(n => n === 'Pat,Sam,Lee'), 'everyone sees the same three names: ' + names.join(' / ')); check((await a.ev(() => UI.room.c.kind)) === (road === 'relay' ? 'relay' : 'direct'), 'the guest came in by the ' + road + ' road');
  await shot(h, 'lobby-host'); await shot(a, 'lobby-guest');
  await a.ev(() => { UI.room.char('king'); }); await h.wait(600); check((await h.ev(() => UI.room.L.players[1].char)) === 'king' || (await h.ev(() => UI.room.L.players.some(p => p.char === 'king'))), 'a guest can change character');

  if (test === 'lobby') {
    // kicked out, too many people, changing your name, leaving, and closing the room
    await h.ev(() => { const p = UI.room.L.players.find(q => q.name === 'Lee'); UI.room.drop(p.id); }); await b.until(() => UI.view === 'home', 8000); check(await b.ev(() => /removed/i.test(document.querySelector('#modal').innerText)), 'somebody removed is told so');
    const more = []; for (let i = 0; i < 6; i++) more.push(await device('m' + i, 390, 844, 1)); await Promise.all(more.map((g, i) => joinUp(g, 'Sam', code))); await h.until(() => UI.room.L.players.length === 8, 15000); const nm = await h.ev(() => UI.room.L.players.map(p => p.name)); check(new Set(nm.map(x => x.toLowerCase())).size === 8, 'eight people, no two names the same: ' + nm.join()); const ch = await h.ev(() => UI.room.L.players.map(p => p.char)); check(new Set(ch).size === 8, 'no two people share a character: ' + ch.join()); await shot(h, 'full-host'); await shot(a, 'full-guest');
    await more[5].ev(() => { UI.room.leave(); }); await h.until(() => UI.room.L.players.length === 7, 8000); check(true, 'leaving frees the place');
    const x = await device('typo', 390, 844, 1); await type(x, '#name', 'Lost'); await type(x, '#code', 'ZZZZ'); await x.tap('[data-do=join]'); await x.until(() => document.querySelector('#modal.on, #toast.on, .err'), 25000).catch(() => {}); check(await x.ev(() => UI.view === 'home'), 'a wrong code stays on the front page: ' + (await x.ev(() => (document.querySelector('#modal').innerText || document.querySelector('#toast').innerText || '').slice(0, 120)))); await shot(x, 'typo');
    await h.page.reload(); await h.until(() => typeof UI !== 'undefined' && UI.view === 'lobby', 30000); check((await h.ev(() => UI.room.L.code)) === code, 'refreshing the host in the lobby keeps the room code'); await a.until(() => UI.room && UI.room.c && UI.room.c.open, 30000); check(true, 'and the guests come back in'); await h.wait(1500); said('names now ' + await h.ev(() => UI.room.L.players.map(p => p.name).join()));
    await h.ev(() => UI.room.leave()); await a.until(() => UI.view === 'home', 15000); check(true, 'guests go back to the front page when the host leaves');
  } else if (test === 'wait' || test === 'speed') {
    // Nobody is rushed: a screen stays until all three have tapped, and says who it is waiting for. (Clocks here run at the speed given.)
    const at = g => g.ev(() => { const s = Play.scene, b = document.querySelector('#dock .next'); return { k: s && s.k, pg: s && s.pg, id: s && s.id, txt: b ? b.innerText.replace(/\s+/g, ' ').trim() : '', go: !!b && b.tagName === 'BUTTON' && !b.disabled, faces: b ? b.querySelectorAll('img').length : 0 }; }), all = () => Promise.all([h, a, b].map(at)), game = ms => h.wait(ms / K), page = (g, n) => g.until(x => Play.scene && (Play.scene.k !== 'intro' || Play.scene.pg >= x), 15000, n);
    await h.tap('[data-do=start]'); await Promise.all([h, a, b].map(g => g.until(() => UI.view === 'play' && document.querySelector('#dock button.next'), 20000))); let v = await all();
    if (test === 'speed') {
      // The host changes the speed in the middle of a game.
      await h.tap('[data-do=menu]'); await h.wait(300); check(await h.ev(() => [...document.querySelectorAll('#modal h3')].map(x => x.innerText).join() === 'Moving on,Time to answer'), 'the host can change the speed in the menu'); await shot(h, 'menu'); await h.tap('#modal [data-k=pace][data-v=quick]'); await h.wait(300); check(await h.ev(() => document.querySelector('#modal [data-v=quick]').classList.contains('on') && UI.room.E.S.settings.pace === 'quick'), 'and it works at once'); await h.tap('#modal [data-do=close]');
      await a.tap('[data-do=menu]'); await a.wait(300); check(await a.ev(() => !document.querySelector('#modal [data-k=pace]')), 'guests do not have that button'); await a.ev(() => UI.closeSheet()); const s0 = await h.ev(() => Play.scene.id); await game(90000); const s1 = await h.ev(() => Play.scene.id); check(s1 > s0 + 4, `with that on, the game keeps going by itself (${s1 - s0} screens)`); await pauseAll(h, true); await same([h, a, b], 'all three screens agree'); await pauseAll(h, false);
      said(problems.length ? 'PROBLEMS: ' + problems.join('; ') : 'ALL GOOD'); await browser.close(); process.exit(problems.length ? 1 : 0);
    }
    check(v.every(x => x.k === 'intro' && x.pg === 0 && x.go), 'all three have a button: ' + v.map(x => x.txt).join(' / '));     await game(60000); v = await all(); check(v.every(x => x.pg === 0 && x.go), 'a minute later nobody has tapped and nothing has moved');
    await h.tap('#dock button.next'); await h.wait(500); v = await all(); check(v[0].txt.startsWith('Waiting for Sam and Lee') && !v[0].go, 'the one who tapped sees: ' + v[0].txt); check(v[1].go && v[1].faces === 1 && v[2].faces === 1, 'the others see who is ready'); await Promise.all([shot(h, 'one-tapped-host'), shot(a, 'one-tapped-guest')]);
    if (process.env.FEEL) await a.ev(() => { window.CL = []; for (const t of ['touchstart', 'touchend', 'pointerdown', 'click']) addEventListener(t, e => CL.push(t + ':' + e.target.tagName + '#' + e.target.id + '.' + String(e.target.className).slice(0, 20) + (e.defaultPrevented ? ' PREVENTED' : '')), { capture: true }); });
    await a.page.touchscreen.tap(200, 420); await a.wait(500); if (process.env.FEEL) said(await a.ev(() => CL.join(' | ') + ' // ' + [document.elementFromPoint(200, 420).outerHTML.slice(0, 200), Play.scene.id, document.querySelector('#cover').className, document.querySelector('#modal').className].join(' / '))); v = await all(); check(!v[1].go && v[1].txt.startsWith('Waiting for Lee'), 'tapping anywhere on the picture counts too: ' + v[1].txt); check(v.every(x => x.pg === 0), 'still waiting for the third'); check(await b.ev(() => document.querySelector('#dock .next').classList.contains('throb')), 'the last one gets a wobbling button'); await shot(b, 'last-one');
    await b.tap('#dock button.next'); await Promise.all([h, a, b].map(g => page(g, 1))); check(true, 'all three have tapped: next screen');
    await b.ev(() => { const c = UI.room.c, send = c.send.bind(c); let n = 0; c.send = o => { if (o && o.a && o.a.skip && n++ < 2) return; send(o); }; }); await h.wait(500); for (const g of [h, a, b]) await g.tap('#dock button.next'); await Promise.all([h, a, b].map(g => page(g, 2))); check(true, 'a tap that gets lost on the way is sent again');
    await h.wait(400); await h.tap('#dock button.next'); await game(20000); v = await all(); check(v.every(x => x.pg === 2), 'twenty seconds: still waiting'); const id = v[0].id; await game(14000); v = await all(); check(v[0].id !== id, 'half a minute: the rest carry on without them');
  } else {
    await Promise.all([h, a, b].map(g => g.ev(robot))); if (test === 'teams') { await h.ev(() => { UI.room.set({ mode: 'teams' }); }); await h.wait(500); const t = await h.ev(() => UI.room.L.players.map(p => p.name + p.team).join()); said('teams ' + t); await shot(h, 'teams'); }
    await h.tap('[data-do=start]'); await Promise.all([h, a, b].map(g => g.until(() => UI.view === 'play', 20000))); check(true, 'the game opens on all three screens'); await h.wait(test === 'whole' ? 1000 : 14000); await pauseAll(h, true); await same([h, a, b], 'all three screens agree'); check(await a.ev(() => document.querySelector('#cover').classList.contains('on')), 'pausing shows on the other screens'); await pauseAll(h, false);
    if (test === 'drop') {
      const pid = await a.ev(() => UI.room.me); await a.page.close(); said('Sam\'s phone dies'); await h.until(id => UI.room.L.players.find(p => p.id === id).online === false, 20000, pid); check(true, 'the host notices'); const r0 = await h.ev(() => UI.room.clock()); await h.wait(5000); check((await h.ev(() => UI.room.clock())) > r0 + 3000, 'the game carries on without them');
      const a2 = await device('ana2', 390, 844, 1); await joinUp(a2, 'sam', code); check((await a2.ev(() => UI.room.me)) === pid, 'typing the same name gets the same seat back'); await a2.ev(robot); await h.wait(4000); await pauseAll(h, true); await same([h, a2, b], 'all three agree again'); await pauseAll(h, false);
    }
    if (test === 'refresh') {
      const bp = await b.ev(() => UI.room.me); await b.page.reload(); await b.until(() => typeof UI !== 'undefined' && UI.view === 'play', 30000); check((await b.ev(() => UI.room.me)) === bp, 'refreshing the page goes straight back into the game'); await b.ev(() => { Stage.blind = true; }); await b.ev(robot); await h.wait(4000); await pauseAll(h, true); await same([h, a, b], 'all three agree again'); await pauseAll(h, false);
      const late = await device('late', 844, 390, 1); await joinUp(late, 'Nosy', code); check(await late.ev(() => UI.view === 'play' && !UI.room.me), 'a fourth person arriving late watches'); await shot(late, 'watcher');
      await b.ev(() => { UI.room.c.close(); }); await b.wait(300); await b.until(() => UI.room && UI.room.c && UI.room.c.open, 20000); check(true, 'a lost connection comes back by itself');
    }
    if (test === 'hostback') {
      const before = await h.ev(() => Play.S.players.map(p => p.id + p.pos).join()); h.page.on('dialog', d => d.accept()); await h.page.reload(); await h.until(() => typeof UI !== 'undefined' && UI.view, 40000); await h.until(() => UI.view === 'play', 20000); check(true, 'the host goes straight back into the game'); await h.ev(() => { Stage.blind = true; }); await h.ev(robot);
      check((await h.ev(() => UI.room.L.code)) === code, 'same room code after coming back'); await Promise.all([a, b].map(g => g.until(() => UI.room && UI.room.c && UI.room.c.open, 45000))); check(true, 'the guests reconnect by themselves'); said('was ' + before + ' now ' + await h.ev(() => Play.S.players.map(p => p.id + p.pos).join())); await h.wait(6000); await pauseAll(h, true); await same([h, a, b], 'everyone agrees after the host came back'); await pauseAll(h, false);
    }
    if (test === 'whole') {
      const end = Date.now() + 360000; for (;;) { await h.wait(2500); const k = await Promise.all([h, a, b].map(g => g.ev(() => Play.scene && Play.scene.k))); if (k.every(x => x === 'over') || Date.now() > end) { check(k.every(x => x === 'over'), 'the whole game finishes on every screen: ' + k.join()); break; } const st = await Promise.all([h, a, b].map(g => g.ev(() => ROBOT.stuck))); if (st.some(Boolean)) { check(false, 'stuck: ' + st.filter(Boolean)[0]); break; } } await same([h, a, b], 'all screens agree on the result'); await shot(h, 'over'); await shot(a, 'over-guest');
      await h.ev(() => { const x = document.querySelector('[data-do=again]'); if (x) x.click(); }); await h.wait(2500); const v = await Promise.all([h, a, b].map(g => g.ev(() => UI.view))); check(v.every(x => x === v[0]), 'playing again moves everyone together: ' + v.join());
    }
    const bad = await Promise.all([h, a, b].filter(g => !g.page.isClosed()).map(async g => [g.name, await g.ev(() => window.ROBOT ? ROBOT.bad : {})])); for (const [n, o] of bad) for (const k in o) console.log('  !!', n, k, 'x' + o[k].length, '|', [...new Set(o[k])].slice(0, 3).join(' | ')); said('kinds seen by the host ' + await kinds(h));
  }
  const errs = [h, a, b].reduce((n, g) => n + g.errors.length, 0); said(`${problems.length ? 'PROBLEMS: ' + problems.join('; ') : 'ALL GOOD'}, page errors ${errs}`); await browser.close(); process.exit(problems.length ? 1 : 0);
})().catch(e => { console.log(tag, 'FAILED', e.message.slice(0, 500)); process.exit(1); });
