// The practice go: from the guide on the front page, from the guide in the lobby, and from the rules card of a mini-game in the middle of a game.
// usage: node tools/practice.js [w] [h] [touch 0|1] [home|lobby|game|tour] [end|stop|rush]   (tour = a taste of every single one, from the front page)
const { open } = require('./play.js'), [, , w = 390, h = 844, touch = 1, part = 'home', only = ''] = process.argv; let bad = 0;
const ok = (yes, what) => { console.log(yes ? '  ok   ' : '  !!   ', what); if (!yes) bad++; };
(async () => {
  const g = await open({ w: +w, h: +h, touch: +touch, tag: 'practice', lite: .5 }); await g.until(() => typeof UI !== 'undefined' && UI.view === 'home');
  const is = () => g.ev(() => ({ me: Stage.me || null, view: UI.view, trying: document.body.classList.contains('trying'), mini: document.body.classList.contains('in-mini'), mg: document.querySelectorAll('.mg').length, cur: Mini.cur && Mini.cur.id, sheet: (document.querySelector('#modal.on h2') || {}).innerText || '', tab: (document.querySelector('.tabs .on') || {}).innerText || '', stage: Stage.name, stop: (() => { const e = document.querySelector('[data-do=stoptry]'), b = e && e.getBoundingClientRect(); return !!b && b.width > 20 && b.right <= innerWidth && b.top >= 0; })(), actors: Stage.actors().length }));
  const clean = async what => { const s = await is(); ok(!s.trying && !s.mini && !s.mg && !s.cur, `${what}: everything is put away again` + (s.trying || s.mini || s.mg || s.cur ? ' ' + JSON.stringify(s) : '')); return s; };
  // try one from the guide: let it run to the end, or stop it
  const go = async (id, how) => {
    const b = await is(); await g.tap(`#modal [data-do=tryout][data-v=${id}]`); await g.until(id => Mini.cur && Mini.cur.id === id, 25000, id); let s = await is(); ok(s.trying && s.stop && !s.sheet, `${id}: it starts, with a Stop button`); await g.until(() => Mini.cur && Mini.cur.t > .4, 25000); ok(await g.ev(() => Mini.cur.m.on && Stage.me === Mini.cur.m.me.id && !!Stage.actor(Stage.me)), `${id}: you are playing, and the stage knows which one is you`);
    const t0 = Date.now(); if (how === 'stop') { await g.wait(700); await g.tap('[data-do=stoptry]'); } else { await g.until(() => !Mini.cur, 90000); } await g.until(() => document.querySelector('#modal.on .guide'), 15000); s = await clean(id + (how === 'stop' ? ' stopped' : ` finished after ${Math.round((Date.now() - t0) / 1000)} s`)); ok(/Mini-games/i.test(s.tab), `${id}: back in the list of mini-games`); ok(s.view === b.view && s.stage === b.stage && s.actors === b.actors && s.me === b.me, `${id}: back where you were (${s.view}, ${s.stage}, ${s.actors} people)`);
  };
  if (part === 'tour') {
    await g.tap('.homefoot [data-do=how]'); await g.until(() => document.querySelector('.tabs')); await g.tap('.tabs [data-v=games]'); await g.wait(300);
    for (const id of await g.ev(() => Object.keys(MiniList))) {
      await g.ev(id => document.querySelector(`#modal [data-do=tryout][data-v=${id}]`).scrollIntoView({ block: 'center' }), id); await g.tap(`#modal [data-do=tryout][data-v=${id}]`); await g.until(id => Mini.cur && Mini.cur.id === id && Mini.cur.t > 1.2, 40000, id);
      const s = await g.ev(() => { const m = Mini.cur.m, i = MiniList[Mini.cur.id]; return { on: m.on, me: Stage.me === m.me.id, q: i.ask ? m.q.length : -1, riv: m.rivals.length }; }); ok(s.on && s.me && (s.q < 0 || s.q > 2) && s.riv === 2, `${id}: running${s.q < 0 ? '' : `, with ${s.q} things to ask`}`); for (let i = 0; i < 6; i++) { await g.page.mouse.click(w * (.25 + .5 * (i % 2)), h * (.55 + .06 * i)); await g.wait(130); }
      await g.tap('[data-do=stoptry]'); await g.until(() => !Mini.cur && document.querySelector('#modal.on .guide'), 15000);
    }
  } else if (part !== 'game') {
    if (part === 'lobby') { await g.ev(() => { U.store.set('foes', 2); U.store.set('name', 'Pat'); }); await g.tap('[data-do=solo]'); await g.until(() => UI.view === 'lobby'); }
    await g.tap(part === 'home' ? '.homefoot [data-do=how]' : '.corner [data-do=how]'); await g.until(() => document.querySelector('.tabs')); await g.tap('.tabs [data-v=games]'); await g.wait(300); const n = await g.ev(() => [document.querySelectorAll('[data-do=tryout]').length, Object.keys(MiniList).length]); ok(n[0] === n[1], `${n[0]} mini-games, each with a "Have a go" button`);
    await go(part === 'home' ? 'rain' : 'odd', 'end'); await go(part === 'home' ? 'fact' : 'derby', 'end'); await go('sumo', 'stop'); await g.tap('#modal [data-do=close]'); await g.wait(400); ok(await g.ev(v => UI.view === v, part), 'and the guide closes');
    if (part === 'lobby') { await g.tap('[data-do=start]'); await g.until(() => UI.view === 'play' && document.querySelector('#dock button.next'), 30000); ok(true, 'the game still starts afterwards'); }
  } else {
    const plan = [['rain', 'end'], ['sumo', 'stop'], ['whack', 'rush']].filter(x => !only || x[1] === only);
    await g.ev(l => { window.PLAN = l; Stage.blind = true; U.store.set('foes', 2); U.store.set('name', 'Pat'); Engine.prototype.run = async function () { window.E = this; for (const x of window.PLAN) { await this.mini(this.S.players, { game: x }); window['did_' + x] = this.S.scene.score || 1; } window.DONE = 1; }; UI.home(); }, plan.map(x => x[0]));
    await g.tap('[data-do=solo]'); await g.until(() => UI.view === 'lobby'); await g.tap('[data-do=start]');
    for (const [id, how] of plan) {
      await g.until(id => Play.scene && Play.scene.k === 'mini' && Play.scene.g === id && Play.scene.st === 'how' && document.querySelector('[data-do=tryit]'), 60000, id); await g.wait(1100); await g.tap('[data-do=tryit]'); await g.until(() => Mini.cur && document.body.classList.contains('trying'), 15000); ok(await g.ev(() => Play.scene.st === 'how' && !Object.keys(Play.scene.got).includes(UI.room.me)), `${id}: practising, and the real one waits for you`);
      if (how === 'end') await g.until(() => !Mini.cur, 90000); else if (how === 'stop') { await g.wait(800); await g.tap('[data-do=stoptry]'); await g.wait(300); }
      if (how === 'rush') { await g.ev(() => { UI.room.answer(Play.scene.id, { ready: 1 }); }); await g.until(() => Play.scene.st === 'go', 10000); await g.wait(600); const s = await is(); ok(!s.trying && s.mini && s.mg === 1 && s.cur === id && await g.ev(() => Mini.cur.sid === Play.scene.id), `${id}: the real one starts in the middle of practising, and takes over`); }
      else { await clean(id); await g.until(() => document.querySelector('[data-do=ready]'), 8000); ok(await g.ev(() => /another/i.test(document.querySelector('[data-do=tryit]').innerText)), `${id}: you can practise again, or press Ready`); await g.tap('[data-do=ready]'); }
      await g.until(() => Mini.cur && Mini.cur.sid !== 'try' && Mini.cur.t > .3, 30000); ok(await g.ev(() => Mini.cur.m.secs === Play.scene.secs && Mini.cur.m.score === 0 && !document.querySelector('.mg-try')), `${id}: the real one is full length and starts from nothing`);
      await g.until(() => Play.scene.k === 'minidone' && document.querySelector('#dock button.next'), 60000); await g.wait(1500); await g.tap('#dock button.next'); await g.until(id => window['did_' + id], 9000, id);
    }
  }
  console.log(bad || g.errors.length ? 'PROBLEMS' : 'ALL GOOD', 'page errors', g.errors.length); await g.close(); process.exit(bad || g.errors.length ? 1 : 0);
})().catch(e => { console.log('FAILED', e.message.slice(0, 400)); process.exit(1); });
