/* The sets: a giant pizza to hang about on, a game-show studio, and the winner's feast. */
(() => {
  const { clamp, lerp, TAU, ease } = U, PI = Math.PI, sin = Math.sin, cos = Math.cos, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  const { part, merge, sub, sph, cyl, cone, tor, rbox } = Geo;

  // Sea, sky, clouds and floating snacks: used by the lobby and the outdoor mini-games.
  function outdoors(skyId, seed = 5, ring = 15) {
    const g = new THREE.Group(), sky = World.SKIES[skyId] || World.SKIES.day, r = U.rng(seed), water = World.sea(sky); g.add(World.skyDome(sky), water); water.position.y = -3.4;
    const m = new THREE.MeshStandardMaterial({ color: sky.cloud, roughness: 1, emissive: sky.cloud, emissiveIntensity: .32, fog: false }), cl = []; for (let i = 0; i < 11; i++) { const c = new THREE.Mesh(World.cloudGeo(seed + i % 4), m); c.position.set((r() - .5) * 120, 13 + r() * 20, -34 - r() * 50); c.scale.setScalar(2 + r() * 2.6); c.userData.v = .3 + r() * .5; g.add(c); cl.push(c); }
    const P = [], cols = ['#ff9ed4', '#fff0d0', '#9adfff', '#c9a3ff', '#b8f0c0', '#ffd08a'], f = new THREE.Color(sky.fog); for (let i = 0; i < 20; i++) { const a = PI + i / 19 * PI, q = 120 + r() * 25, h = 10 + r() * 18; P.push(part(new THREE.SphereGeometry(1, 20, 10, 0, TAU, 0, PI / 2), new THREE.Color(cols[i % 6]).lerp(f, .45), { p: [cos(a) * q, -4, sin(a) * q], s: [14 + r() * 10, h, 14 + r() * 10] })); } g.add(new THREE.Mesh(merge(P), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })));
    const ids = ['donut', 'sodaBlue', 'burger', 'icecream', 'cupcake', 'hotdog', 'donutBlue', 'fries', 'popcorn', 'lollipop', 'pancakes', 'macaron'], fl = []; for (let i = 0; i < 12; i++) { const a = -PI * (.06 + .88 * (i + r() * .6) / 12), q = ring + r() * 12, k = 1.9 + r() * 1.7, x = new THREE.Mesh(Food.low(ids[i]), Look.mats.food); x.position.set(cos(a) * q * 1.25, -3.4 - .25 * k, sin(a) * q); x.scale.setScalar(k); x.rotation.set((r() - .5) * .3, r() * 6, (r() - .5) * .3); x.userData = { y: x.position.y, p: r() * 6, z: x.rotation.z }; g.add(x); fl.push(x); }
    let t = 0; return { g, sky, tick(dt) { t += dt; water.userData.tick(dt, Stage.cam); for (const x of fl) { x.position.y = x.userData.y + sin(t * .8 + x.userData.p) * .2; x.rotation.z = x.userData.z + sin(t * .6 + x.userData.p) * .06; } for (const c of cl) { c.position.x += c.userData.v * dt; if (c.position.x > 75) c.position.x = -75; } } };
  }

  // ---- lobby: everyone stands on a pizza the size of a swimming pool --------------------
  Stage.makers.lobby = () => {
    const O = outdoors(U.rand.pick(['day', 'day', 'mint', 'sunset'])), g = O.g, D = new THREE.Box3().setFromBufferAttribute(Food.get('pizzaWhole').attributes.position), w = D.max.x - D.min.x, k = 17 / w, pz = new THREE.Mesh(Food.get('pizzaWhole'), Look.mats.food); pz.scale.set(k, k * .55, k); pz.position.y = -D.max.y * k * .55 * .62; pz.receiveShadow = true; g.add(pz);
    const props = [['burger', -7, -4.6, 2.2, .5], ['soda', 6.6, -5, 1.9, 0], ['fries', 8.6, -2.2, 1.6, -.5], ['ketchup', -8.8, -1.6, 1.5, .3]]; for (const [id, x, z, s, ry] of props) { const m = new THREE.Mesh(Food.get(id), Look.mats.food); m.position.set(x, .1, z); m.scale.setScalar(s); m.rotation.y = ry; m.castShadow = true; g.add(m); }
    const S = {
      group: g, sky: O.sky, tick(dt) { O.tick(dt); Stage.sunAt(V(0, 0, 0), 14); }, n: 1,
      seat(i, n) { S.n = n; const per = n <= 4 ? n : Math.ceil(n / 2), row = Math.floor(i / per), inRow = row ? n - per : per, k = i % per, x = (k - (inRow - 1) / 2) * 2.95; return { p: V(x + (row && inRow === per ? .5 : 0), .28 + row * .0, row ? -2.4 : .6 - Math.abs(x) * .12), yaw: -x * .06, s: 1 }; },
      enter() { Stage.look(() => { const n = S.n, per = n <= 4 ? n : Math.ceil(n / 2), t = Stage.time; Stage.fit(V(0, n > 4 ? 1.75 : 1.55, n > 4 ? -.6 : 0), Math.max(5.4, per * 2.95 + 1.1), n > 4 ? 5 : 4.2, V(sin(t * .16) * .22, .2 + sin(t * .11) * .03, 1), 34); Stage.view.k = 3; }); }
    }; return S;
  };

  // ---- the quiz studio ----------------------------------------------------------------------
  Stage.makers.quiz = () => {
    const g = new THREE.Group(), sky = { top: '#1d0838', mid: '#6a1a8a', low: '#ff5f9e', fog: '#4a1468', sea: ['#000', '#000'], sun: '#fff0dc', power: 1.95, hemi: 1.0, sky: '#ffe0f4', ground: '#b060c0', cloud: '#fff' }; g.add(World.skyDome(sky));
    const P = []; // floor
    for (let i = 0; i < 6; i++) P.push(part(cyl(9.6 - i * 1.45, 9.6 - i * 1.45, .2 + i * .012, 64), i % 2 ? '#ff4f8f' : '#ffd1e3', { p: [0, -.1 + i * .006, -1.4] })); P.push(part(cyl(10.4, 10.8, 1.1, 64), ['#8a1f5a', '#d43a86'], { p: [0, -.66, -1.4] }), part(tor(10.05, .3, TAU, 10, 90), '#ffd21f', { p: [0, -.02, -1.4], r: [PI / 2, 0, 0] }));
    P.push(part(rbox(17, .55, 3.1, .2, 2), ['#7a1f8a', '#a43ad0'], { p: [0, .2, -4.9] }), part(rbox(17.1, .14, .16, .06, 1), '#ffd21f', { p: [0, .46, -3.36] }));   // riser for the back row
    const floor = new THREE.Mesh(merge(P), Look.mats.world); floor.receiveShadow = true; g.add(floor);
    // striped curtain
    { const n = 220, Pp = [], C = [], I = [], c1 = new THREE.Color('#e3202f'), c2 = new THREE.Color('#fff3e2'), c3 = new THREE.Color('#8f0f24'); for (let j = 0; j < 2; j++) for (let i = 0; i <= n; i++) { const u = i / n, a = -PI + .12 + u * (PI - .24), f = sin(u * 150) * .32, q = 11.6 + f; Pp.push(cos(a) * q * 1.12, j ? 9.4 + sin(u * 44) * .18 : -.4, sin(a) * q - .4); const c = (Math.floor(u * 24) % 2 ? c2 : c1).clone().lerp(c3, clamp(-f * 1.2) * .5 + (j ? 0 : .12)); C.push(c.r, c.g, c.b); } for (let i = 0; i < n; i++) I.push(i, i + 1, i + n + 1, i + 1, i + n + 2, i + n + 1); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(Pp, 3)); q.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); q.setIndex(I); q.computeVertexNormals(); g.add(new THREE.Mesh(q, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: THREE.DoubleSide }))); }
    // sign with chasing bulbs
    const sign = new THREE.Group(); sign.position.set(0, 7.0, -8.6); const bd = new THREE.Mesh(rbox(12.4, 2.7, .4, .3, 3), Look.make({ color: '#ffd21f' })); const c = document.createElement('canvas'); c.width = 1280; c.height = 256; const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; const fc = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 2.1), new THREE.MeshBasicMaterial({ map: tx, fog: false })); fc.position.z = .22; sign.add(bd, fc); g.add(sign);
    const bn = 46, bm = new THREE.InstancedMesh(new THREE.SphereGeometry(.15, 10, 8), new THREE.MeshBasicMaterial({ fog: false }), bn), M = new THREE.Matrix4(), col = new THREE.Color(); for (let i = 0; i < bn; i++) { const u = i / bn * 4, s = Math.floor(u), f = u - s; const x = s === 0 ? -6 + f * 12 : s === 1 ? 6 : s === 2 ? 6 - f * 12 : -6, y = s === 0 ? 1.18 : s === 1 ? 1.18 - f * 2.36 : s === 2 ? -1.18 : -1.18 + f * 2.36; M.makeTranslation(x, y, .25); bm.setMatrixAt(i, M); bm.setColorAt(i, col.set('#fff')); } sign.add(bm);
    for (const [id, x, z, s, ry, y] of [['fries', -9.3, -3.2, 2.1, .5, 0], ['soda', 9.4, -3.4, 2.1, -.3, 0], ['burger', -7.6, .6, 1.25, .6, 0], ['popcorn', 7.7, .5, 1.3, -.5, 0]]) { const m = new THREE.Mesh(Food.get(id), Look.mats.food); m.position.set(x, y, z); m.scale.setScalar(s); m.rotation.y = ry; m.castShadow = true; g.add(m); }
    // spotlights beams
    const beams = []; for (const x of [-7, -2.4, 2.4, 7]) { const b = new THREE.Mesh(new THREE.ConeGeometry(1.7, 10, 24, 1, true).translate(0, -5, 0), new THREE.MeshBasicMaterial({ color: '#fff2c0', transparent: true, opacity: .075, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false })); b.position.set(x, 9.6, -2); g.add(b); beams.push(b); }
    const ray = V(), at = (px, py, o) => { const c = Stage.cam, z = Stage.size; ray.set(px / z.W * 2 - 1, 1 - py / z.H * 2, .5).unproject(c).sub(c.position); return o.copy(ray.multiplyScalar((sign.position.z - c.position.z) / ray.z).add(c.position)); }, L = V(), R = V();
    function hang() { const f = Stage.free(); at(f.x, f.y + 8, L); at(f.x + f.w, f.y + 8, R); const s = clamp(L.distanceTo(R) * .9 / 13, .3, 1.15); sign.scale.setScalar(s); sign.position.x = (L.x + R.x) / 2; sign.position.y = Math.max(3.4, (L.y + R.y) / 2 - 1.55 * s); }
    let t = 0, title = ''; const pads = new Map(), padG = Food.get('macaron');
    const S = {
      group: g, sky, near: 40, far: 120, n: 1, focus: null,
      title(s, bg = '#e3202f') { if (s + bg === title) return; title = s + bg; const q = c.getContext('2d'); q.fillStyle = bg; q.fillRect(0, 0, 1280, 256); let z = 170; q.textAlign = 'center'; q.textBaseline = 'middle'; do { q.font = `${z}px 'Chango','Titan One','Arial Black',sans-serif`; z -= 6; } while (q.measureText(s).width > 1130 && z > 40); q.lineJoin = 'round'; q.lineWidth = 22; q.strokeStyle = 'rgba(60,0,30,.6)'; q.strokeText(s, 640, 140); q.fillStyle = '#fff'; q.fillText(s, 640, 132); tx.needsUpdate = true; },
      seat(i, n, a) {
        S.n = n; const duo = S.duo && S.duo.length === 2 ? S.duo : null; if (duo) { const k = duo.indexOf(a.id); if (k >= 0) return { p: V(k ? 2.1 : -2.1, .05, .6), yaw: k ? -.35 : .35, s: 1 }; const rest = Stage.actors().filter(x => !duo.includes(x.id)), j = rest.indexOf(a), m = rest.length; return { p: V((j - (m - 1) / 2) * 2.35, .5, -4.6), yaw: 0, s: .74 }; }
        const per = n <= 4 ? n : Math.ceil(n / 2), row = Math.floor(i / per), inRow = row ? n - per : per, k = i % per, x = (k - (inRow - 1) / 2) * 2.95; return { p: V(x, row ? .5 : .05, row ? -4.6 : .2), yaw: -x * .05, s: row ? .95 : 1 };
      },
      set(duo) { S.duo = duo || null; Stage.seats(); },
      tick(dt) { t += dt; Stage.sunAt(V(0, 0, -1), 13); const on = Math.floor(t * 7); for (let i = 0; i < bn; i++) bm.setColorAt(i, col.set((i + on) % 3 ? '#ffb31f' : '#ffffff')); bm.instanceColor.needsUpdate = true; beams.forEach((b, i) => { b.rotation.z = sin(t * .7 + i * 1.7) * .28; b.rotation.x = -.12 + sin(t * .5 + i) * .12; }); sign.rotation.z = sin(t * 1.3) * .012; hang(); },
      enter() { Stage.look(() => { const n = S.n, duo = !!S.duo, per = duo ? 2 : n <= 4 ? n : Math.ceil(n / 2), back = duo ? n > 2 : n > 4, q = Stage.time, F = S.focus && Stage.actor(S.focus); if (F) Stage.fit(F.pos.clone().add(V(0, 1.95, 0)), 5, 4.9, V(sin(q * .3) * .12, .16, 1), 34); else Stage.fit(V(0, back ? 2.2 : 1.85, back ? duo ? -.7 : -1.4 : 0), Math.max(duo ? 8.7 : 5.2, per * 2.95 + .7), back ? 5.5 : 4.8, V(sin(q * .23) * .16, .17 + sin(q * .17) * .03, 1), 34); Stage.view.k = 3.2; }); },
      leave() { S.focus = null; S.duo = null; }
    }; void pads; void padG; return S;
  };

  // ---- the winner's feast: junk food rains down and the champion gets even fatter -------------
  Stage.makers.feast = () => {
    const O = outdoors('sunset', 9, 18), g = O.g, P = []; P.push(part(cyl(9.5, 9.9, .5, 64), ['#dfe6f5', '#ffffff'], { p: [0, -.25, -1] }), part(tor(9.5, .24, TAU, 10, 80), '#ffd21f', { p: [0, 0, -1], r: [PI / 2, 0, 0] })); const pl = new THREE.Mesh(merge(P), Look.mats.world); pl.receiveShadow = true; g.add(pl);
    // junk mountain
    const kinds = ['burger', 'donut', 'fries', 'pizza', 'hotdog', 'cupcake', 'drumstick', 'nugget', 'taco', 'donutBlue', 'icecream', 'cookie', 'soda', 'choc'], r = U.rng(77), by = {}; for (let h = 0; h < 7; h++) { const f = h / 7, q = 5.4 * (1 - f), n = Math.max(2, Math.round(q * 3.4)); for (let k = 0; k < n; k++) { const a = (k + (h % 2) * .5 + r() * .3) / n * TAU, id = kinds[(h * 5 + k * 3) % kinds.length]; (by[id] = by[id] || []).push([cos(a) * q, .3 + f * 7, -4.6 + sin(a) * q * .8, r.range(.9, 1.35), -a + PI / 2, (r() - .5) * .6]); } }
    g.add(new THREE.Mesh(merge([part(cone(5, 7.4, 24), ['#a85a24', '#e8a44c'], { p: [0, 3.6, -4.8] })]), Look.mats.world)); const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = V(), s = V(); for (const id in by) { const m = new THREE.InstancedMesh(Food.low(id), Look.mats.food, by[id].length); by[id].forEach((a, i) => { q.setFromEuler(e.set(-.35, a[4], a[5], 'YXZ')); M.compose(p.set(a[0], a[1], a[2]), q, s.setScalar(a[3])); m.setMatrixAt(i, M); }); m.castShadow = true; g.add(m); }
    const crown = new THREE.Mesh(Food.get('burger'), Look.mats.food); crown.position.set(0, 8, -4.8); crown.scale.setScalar(2.2); g.add(crown); let t = 0, rain = 0; const S = {
      group: g, sky: O.sky, win: [], n: 1,
      seat(i, n, a) { S.n = n; const W = S.win, k = W.indexOf(a.id); if (k >= 0) return { p: V((k - (W.length - 1) / 2) * 3.2, .0, 1.4), yaw: 0, s: W.length > 2 ? 1 : 1.18 }; const rest = Stage.actors().filter(x => !W.includes(x.id)), j = rest.indexOf(a), side = j % 2 ? 1 : -1, d = Math.floor(j / 2), o = (W.length - 1) * 1.6; return { p: V(side * (3.5 + o + d * 1.7), 0, .4 - d * 1.25), yaw: -side * .45, s: .82 }; },
      tick(dt) { O.tick(dt); t += dt; Stage.sunAt(V(0, 0, 0), 13); crown.rotation.y += dt * .5; rain -= dt; if (rain < 0) { rain = .34; const w = U.rand.pick(S.win); if (w && Stage.actor(w)) { const a = Stage.actor(w); if (Math.random() < .6) Stage.feed(w); else Stage.toss(U.rand.pick(kinds), V((Math.random() - .5) * 11, 11, -1 + Math.random() * 2), V((Math.random() - .5) * 12, .3, 1 + Math.random() * 3), .9, b => Stage.FX.crumbs(b.x, b.y, b.z, 6), { h: 0 }); a.person.fat = Math.min(2.2, a.person.fat + .035); } if (Math.random() < .5) Stage.FX.confetti((Math.random() - .5) * 9, 7, 0, 8, 2); } },
      enter() { Stage.look(() => { const n = Stage.time; Stage.fit(V(0, 2.3, 0), Math.max(8, Math.min(12.5, 6 + S.n * 1.5)), 6, V(sin(n * .2) * .25, .16, 1), 36); Stage.view.k = 2; }); }
    }; return S;
  };
  Stage.outdoors = outdoors;
})();
