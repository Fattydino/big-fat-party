// Paints card.jpg: the picture people see when somebody sends them the link. usage: node tools/card.js [three characters, comma separated]
const { open } = require('./play.js'), path = require('path');
(async () => {
  const cast = (process.argv[2] || 'king,baz,nana').split(','), g = await open({ w: 1200, h: 630, tag: 'card' }); await g.until(() => typeof UI !== 'undefined' && UI.view === 'home'); await g.wait(500);
  console.log(await g.ev(cast => { const all = Room.people().map(c => c.id), ids = cast.map(c => all.includes(c) ? c : all[0]); Stage.cast(ids.map((c, i) => ({ id: 'card' + i + c, char: c, name: People.byId[c].name, color: People.byId[c].color }))); Stage.show('lobby', { force: true }); document.querySelector('.home').style.visibility = 'hidden'; document.querySelector('.home').style.left = '0'; const l = document.querySelector('.logo'); l.style.cssText = 'left:14px;right:auto;width:440px;top:50%;transform:translateY(-52%);font-size:104px'; UI.layout = () => {}; const put = Stage.insets; put({ t: 26, b: 4, l: 462, r: 0 }); Stage.insets = () => {}; setInterval(() => put({ t: 26, b: 4, l: 462, r: 0 }), 100); return all.join(' '); }, cast));
  await g.wait(3500); await g.page.screenshot({ path: path.join(__dirname, '../card.jpg'), type: 'jpeg', quality: 86 }); await g.close();
})().catch(e => { console.log('FAILED', e.message.slice(0, 400)); process.exit(1); });
