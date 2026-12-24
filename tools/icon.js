// Paints icon.png: one worried face with dinner all over it. usage: node tools/icon.js [character] [mood]
const { open } = require('./play.js'), fs = require('fs'), path = require('path');
(async () => {
  const [, , who = 'baz', mood = 'shock'] = process.argv, g = await open({ w: 600, h: 600, tag: 'icon' }); await g.until(() => typeof UI !== 'undefined' && UI.view === 'home');
  const url = await g.ev(([who, mood]) => {
    const N = 512, p = new People.Person(who, { calm: true }); p.nextTug = 99; p.blink = 9; p.t = 1; p.look = [0, 0]; p.lookT = 99; p.shadow.visible = false; if (mood !== 'idle') p.setMood(mood, 99); for (let i = 0; i < 30; i++) p.update(1 / 60);
    const box = new THREE.Box3(new THREE.Vector3(-1.0, .95, -.8), new THREE.Vector3(1.0, 2.95, .9)), man = Sprites.snap(p.root, { yaw: .16, pitch: .05, zoom: 1.22, box, size: 1024 });
    const c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'); x.fillStyle = '#ff4f8f'; x.fillRect(0, 0, N, N); x.save(); x.translate(N / 2, N * .55);
    for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#ffc81f' : '#ffe066'; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, N, i / 16 * U.TAU, (i + 1) / 16 * U.TAU + .004); x.fill(); } x.restore();
    const e = document.createElement('canvas'); e.width = e.height = N; const y = e.getContext('2d'); y.drawImage(man, 0, 8, N, N); y.globalCompositeOperation = 'source-in'; y.fillStyle = '#ffffff'; y.fillRect(0, 0, N, N);
    for (let i = 0; i < 40; i++) x.drawImage(e, Math.cos(i / 40 * U.TAU) * 11, Math.sin(i / 40 * U.TAU) * 11); x.drawImage(man, 0, 8, N, N); return c.toDataURL('image/png');
  }, [who, mood]);
  fs.writeFileSync(path.join(__dirname, '../icon.png'), Buffer.from(url.split(',')[1], 'base64')); await g.close();
})().catch(e => { console.log('FAILED', e.message.slice(0, 400)); process.exit(1); });
