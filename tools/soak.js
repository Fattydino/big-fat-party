// Plays whole games by itself, quickly, and complains about anything that looks wrong.
// ENGINE=safari plays in WebKit instead of Chromium.
// usage: node tools/soak.js <tag> <w> <h> <touch 0|1> <speed> '<settings json>' [foes] [minutes]
//        NEAR=6 = start with everybody about six spaces from the end, to see a lot of 2018 Anna. SAY=1 = say what is going on now and then.
const SAFARI = process.env.ENGINE === 'safari', path = require('path'), { open } = require(SAFARI ? './safari.js' : './play.js'), { fast, robot } = require('./robot.js');
const [, , tag = 's', w = 390, h = 844, touch = 1, K = 5, set = '{}', foes = 2, mins = 8] = process.argv;

(async () => {
  const g = await open({ w: +w, h: +h, touch: +touch, tag, lite: .5, init: `(${fast})(${K})` }), t0 = Date.now();
  await g.until(() => typeof UI !== 'undefined' && UI.view === 'home');
  await g.ev(([s, f]) => {
    U.store.set('foes', +f); U.store.set('name', 'Pat'); U.store.set('set', Object.assign({}, Room.DEF, JSON.parse(s)));
    Stage.blind = true; UI.home();
  }, [set, foes]);
  await g.ev(require('./clear.js')); await g.ev(robot);
  await g.ev(() => document.querySelector('[data-do=solo]').click());
  await g.until(() => UI.view === 'lobby'); await g.wait(300);
  await g.ev(() => document.querySelector('[data-do=start]').click());
  await g.until(() => UI.view === 'play'); if (process.env.NEAR) await g.ev(n => { const E = UI.room.E; E.S.players.forEach((p, i) => { p.pos = Math.max(0, E.S.board.n - n - i); }); E.push(); }, +process.env.NEAR);

  let r; const end = Date.now() + mins * 6e4;
  for (;;) {
    await g.wait(2000);
    r = await g.ev(() => ({ k: Play.scene && Play.scene.k, now: Play.S && Play.S.now, round: Play.S && Play.S.round, stuck: ROBOT.stuck, over: Play.S && Play.S.over }));
    if (process.env.SAY) console.log(Math.round((Date.now() - t0) / 1000) + ' s', r.k, 'round ' + r.round, 'at ' + Math.round((r.now || 0) / 1000)); if (r.k === 'over' || r.stuck || Date.now() > end) break;
  }
  await g.wait(1500); const errs = SAFARI ? await g.errors() : g.errors; if (SAFARI && errs.length) console.log('errors', [...new Set(errs)].slice(0, 6).join('\n'));
  const R = await g.ev(() => { const { log, bad, clicks, seen, min, stuck, bodies } = ROBOT; return { log, bad, clicks, seen, min, stuck, bodies }; });
  if (r.stuck) console.log('panel:', await g.ev(() => document.querySelector('#dock').innerText.replace(/\s+/g, ' ').slice(0, 200) + ' | ' + document.body.className)); const how = r.k === 'over' ? 'FINISHED' : r.stuck ? 'STUCK ' + r.stuck : 'RAN OUT OF TIME at ' + r.k;
  console.log(`== ${tag} ${w}x${h} ${set} foes ${foes}: ${how}, round ${r.round}, game minutes ${r.over ? r.over.mins : Math.round((r.now || 0) / 6e4)}, took ${Math.round((Date.now() - t0) / 1000)} s, errors ${errs.length}, smallest view ${R.min}px, ${R.bodies} bodies looked at`);
  console.log('scenes', JSON.stringify(R.log)); console.log('kinds', R.seen.join(' ')); console.log('taps', JSON.stringify(R.clicks));
  for (const k in R.bad) console.log('  !!', k, 'x' + R.bad[k].length, '|', [...new Set(R.bad[k])].slice(0, 4).join(' | '));
  if (process.env.SHOTS) { await g.ev(() => { Stage.blind = false; }); await g.wait(2500); await g.shot(path.join(process.env.SHOTS, 'soak-' + tag + '.png')); }
  await g.close();
})().catch(e => { console.log(tag, 'FAILED', e.message.slice(0, 400)); process.exit(1); });
