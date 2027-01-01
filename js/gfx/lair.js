/* The evil lair of 2018 Anna: one small rock at the far end of space, a sky full of planets (those are snacks), and her.
   Also the films about her: she grabs somebody off the map, drops them here, throws them out again, or loses. The engine says how long each film is (Rules.BOSS). */
const Lair = (() => {
  const { clamp, lerp, damp, TAU, ease } = U, PI = Math.PI, sin = Math.sin, cos = Math.cos, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  const { part, merge, sph, cyl, cone, rbox, clay, egg, model, lump } = Geo, paper = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const K = 2, HOME = V(0, -3.4, -10.5), v1 = V(), v2 = V(), v3 = V(), hook = (...a) => Stage.hook('anna', ...a);   // how big she is in here, and where her waist is

  // ---- planets -------------------------------------------------------------------------------------
  // Draw something twice, so that it also goes round the back where the two ends of the picture meet.
  const wrap = (g, w, x, f) => { for (const d of [0, -w, w]) { g.save(); g.translate(x + d, 0); f(); g.restore(); } };
  const blob = (g, w, x, y, rx, ry, c) => wrap(g, w, x, () => { g.fillStyle = c; g.beginPath(); g.ellipse(0, y, rx, ry, 0, 0, TAU); g.fill(); });
  const bands = (g, w, h, l, wob = 5) => { const n = l.length; for (let i = 0; i < n; i++) { g.fillStyle = l[i]; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) g.lineTo(x, i / n * h + wob * sin(x / w * TAU * (2 + i % 3) + i * 1.7)); g.lineTo(w, h); g.fill(); } };
  const craters = (g, w, h, n, lo, hi, a, b, r) => { for (let i = 0; i < n; i++) { const x = r() * w, y = h * (.14 + r() * .72), q = lo + r() * (hi - lo); blob(g, w, x, y, q, q * .8, a); blob(g, w, x + q * .14, y + q * .14, q * .78, q * .6, b); } };
  const SORTS = {
    saturn: { rim: '#ffe6a0', ring: ['#fff0c0', '#e8a850', '#fff0c0', '#c97a3a'], f: (g, w, h) => bands(g, w, h, ['#f7d58a', '#e8a850', '#fbe6b0', '#d98f45', '#f7d58a', '#eab060', '#c97a3a']) },
    jupiter: { rim: '#ffd0a0', f: (g, w, h) => { bands(g, w, h, ['#d9a070', '#fff0dc', '#c4623a', '#ffe2c0', '#e08a50', '#fff0dc', '#b85a38', '#e8b080'], 7); blob(g, w, w * .28, h * .62, 52, 27, '#fff0dc'); blob(g, w, w * .28, h * .62, 42, 20, '#e0342c'); blob(g, w, w * .27, h * .6, 20, 8, '#ff7a5a'); } },
    earth: { rim: '#8fe0ff', f: (g, w, h, r) => { g.fillStyle = '#1f86f0'; g.fillRect(0, 0, w, h); for (let k = 0; k < 7; k++) { let x = r() * w, y = h * (.25 + r() * .5); for (let i = 0; i < 9; i++) { const q = 16 + r() * 26; blob(g, w, x, y, q + 5, q * .8 + 5, '#5fb8ff'); x += (r() - .5) * 46; y += (r() - .5) * 34; } } const r2 = U.rng(44); for (let k = 0; k < 7; k++) { let x = r2() * w, y = h * (.25 + r2() * .5); for (let i = 0; i < 9; i++) { const q = 13 + r2() * 24; blob(g, w, x, y, q, q * .8, i % 3 ? '#43c24e' : '#8ad84a'); x += (r2() - .5) * 46; y += (r2() - .5) * 34; } } g.globalAlpha = .8; for (let i = 0; i < 16; i++) { const x = r() * w, y = h * (.15 + r() * .7); for (let j = 0; j < 4; j++) blob(g, w, x + j * 15, y + sin(j) * 4, 17, 7, '#ffffff'); } g.globalAlpha = 1; g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h * .07); g.fillRect(0, h * .94, w, h); } },
    mars: { rim: '#ffb080', f: (g, w, h, r) => { bands(g, w, h, ['#e8603a', '#d94a2a', '#f07a4a', '#c93e24'], 12); craters(g, w, h, 22, 8, 27, '#a8321c', '#f58a5a', r); g.fillStyle = '#fff6ee'; g.fillRect(0, 0, w, h * .08); } },
    uranus: { rim: '#c0ffff', ring: ['#d0fff8', '#7adfe8'], f: (g, w, h) => bands(g, w, h, ['#9af0ee', '#5fd6e6', '#b8fff4', '#4cc0e0', '#8ae8ee'], 4) },
    pluto: { rim: '#ffd8f8', f: (g, w, h, r) => { g.fillStyle = '#c9a0f0'; g.fillRect(0, 0, w, h); craters(g, w, h, 16, 7, 20, '#9a6ad0', '#dcc0ff', r); for (const x of [w * .25, w * .75]) wrap(g, w, x, () => { const y = h * .5; g.fillStyle = '#fff2fb'; g.beginPath(); g.moveTo(0, y + 46); g.bezierCurveTo(-76, y, -48, y - 58, 0, y - 20); g.bezierCurveTo(48, y - 58, 76, y, 0, y + 46); g.fill(); }); } },
    moon: { rim: '#fff6c0', f: (g, w, h, r) => { g.fillStyle = '#ffd84a'; g.fillRect(0, 0, w, h); craters(g, w, h, 26, 7, 25, '#d99a1c', '#ffe98a', r); } },
    sick: { rim: '#d0ff90', f: (g, w, h) => bands(g, w, h, ['#8ae04a', '#c93ff0', '#b8f06a', '#7a2ad0', '#9ae84a', '#e06aff'], 16) }
  };
  const BITE = [[-.86, .46, .46, .66], [-.74, -.5, .56, .64], [-.14, .06, .74, .8]], tex = {}, ball = () => ball.g || (ball.g = new THREE.SphereGeometry(1, 44, 30)), bowls = () => bowls.g || (bowls.g = BITE.map(b => new THREE.SphereGeometry(b[3], 26, 18).translate(b[0], b[1], b[2])));
  // A bite is a hole in the picture, with toothmarks, and a bowl behind it that shows what is inside: crust, caramel, jam, cream.
  function bitten(m, u, i, key) {
    const base = m.onBeforeCompile; m.onBeforeCompile = s => { base(s); s.uniforms.uB = u; s.uniforms.uI = { value: i }; s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vP = position;');
      s.fragmentShader = 'varying vec3 vP;\nuniform vec4 uB[3];\nuniform float uI;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', `${i < 0 ? '' : 'if (length(vP) > 0.992) discard;'}
        for (int i = 0; i < 3; i++) { vec3 q = vP - uB[i].xyz; float r = uB[i].w; if (r > 0.0 && abs(float(i) - uI) > 0.5 && length(q) < r * ${i < 0 ? '(0.93 + 0.07 * abs(cos(atan(q.y, q.z) * 4.0 + q.x * 3.0)))' : '1.0'}) discard; }
        #include <clipping_planes_fragment>`);
      if (i >= 0) s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        float rr = length(vP); vec3 inn = rr > 0.9 ? vec3(0.20, 0.07, 0.05) : rr > 0.885 ? vec3(1.0, 0.85, 0.5) : rr > 0.68 ? vec3(1.0, 0.36, 0.03) : rr > 0.66 ? vec3(0.35, 0.02, 0.04) : rr > 0.42 ? vec3(0.80, 0.03, 0.08) : rr > 0.4 ? vec3(0.35, 0.02, 0.04) : vec3(1.0, 0.72, 0.12); diffuseColor.rgb = inn;`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += inn * 0.35;'); };
    m.customProgramCacheKey = () => 'planet' + key; return m;
  }
  function planet(sort, far) {
    const S = SORTS[sort], t = tex[sort] || (tex[sort] = paper(512, 256, (g, w, h) => S.f(g, w, h, U.rng(7 + sort.length)))), map = t.clone(); map.needsUpdate = true; map.wrapS = THREE.RepeatWrapping; const u = { value: BITE.map(b => new THREE.Vector4(b[0], b[1], b[2], 0)) }, g = new THREE.Group(), std = (o, rim) => Look.addRim(new THREE.MeshStandardMaterial(Object.assign({ roughness: .55 }, o)), ...rim);
    const m = new THREE.Mesh(ball(), bitten(std({ map }, [.95, S.rim, 2]), u, -1, 'crust')); m.castShadow = true; g.add(m); const bw = bowls().map((b, i) => { const x = new THREE.Mesh(b, bitten(std({ side: THREE.BackSide, roughness: .8 }, [0, '#000000', 2]), u, i, 'bowl')); x.visible = false; g.add(x); return x; });
    if (S.ring) { const R = new THREE.RingGeometry(1.34, 2.05, 72, S.ring.length * 2), c = new THREE.Color(), C = [], P = R.attributes.position; for (let i = 0; i < P.count; i++) { const q = Math.hypot(P.getX(i), P.getY(i)); c.set(S.ring[Math.min(S.ring.length - 1, Math.floor((q - 1.34) / .711 * S.ring.length))]); C.push(c.r, c.g, c.b); } R.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); R.rotateX(-PI / 2 - .3).rotateZ(-.34); g.add(new THREE.Mesh(R, bitten(std({ vertexColors: true, side: THREE.DoubleSide }, [.2, S.rim, 2]), u, -1, 'ring'))); }
    const goo = far ? [] : [0, 1].map(k => { const x = new THREE.Mesh(squig(k).g, bitten(std({ color: YEL[1], roughness: .35 }, [.5, '#fff3a0', 2.4]), u, -1, 'goo')); x.visible = false; g.add(x); return x; });
    return { g, sort, map, n: 0, r: 1, spin: .012 + Math.random() * .02, lay(k, v) { const q = squig(k); goo[k].visible = v > 0; q.g.setDrawRange(0, v < 1 ? q.a + Math.floor(q.b * v / 3) * 3 : Infinity); return g.localToWorld(onBall(WIG(k, v), 1.08)); }, bite() { if (this.n > 2) return; u.value[this.n].w = BITE[this.n][3]; bw[this.n++].visible = true; }, whole() { this.n = 0; for (const b of u.value) b.w = 0; for (const b of bw) b.visible = false; for (const x of goo) x.visible = false; } };
  }

  // ---- mustard -------------------------------------------------------------------------------------
  /* She puts it on everything, and it always goes the same way: three sad little drips of water, a good shake, and then all of it at once with a very rude noise. That is the bottle. She says.
     The tip of the nozzle is at 0 and the bottle goes up from there. The label is on it twice, so that it can be read whichever hand she has it in. */
  const YEL = ['#ffd21f', '#ffc90f', '#ffe36a'], WET = ['#8fe0ff', '#ffffff', '#c4f0ff'], MID = 2.75, B = { n: -1, s: 1, id: 0, i: 0, dir: V(), X: V(), Y: V(), Z: V(), q: new THREE.Quaternion() }, mx = new THREE.Matrix4();
  function bottle() {
    if (bottle.g) return bottle.g; const g = bottle.g = new THREE.Group(), fat = bottle.fat = new THREE.Group(), add = (to, geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; to.add(m); }, red = '#e0182d';
    add(g, merge([part(Geo.lathe([[.01, 0], [.1, 0], [.13, .05], [.3, .86], [.34, .92]], 24), red), part(Geo.lathe([[.3, .9], [.56, .9], [.63, .96], [.63, 1.22], [.57, 1.28], [.2, 1.28]], 30), red), part(sph(.08, 10, 6), '#ffc90f', { p: [0, .02, 0], s: [1, .5, 1] })]), Look.mats.food);
    add(fat, merge([part(Geo.lathe([[.3, 1.2], [.55, 1.3], [.74, 1.47], [.8, 1.7], [.8, 3.72], [.76, 3.86], [.64, 3.95], [.01, 3.95]], 32), '#ffcf14')]), Look.mats.food);
    const t = paper(1024, 410, (c, w, h) => { c.fillStyle = red; c.fillRect(0, 0, w, h); c.fillStyle = '#fff3c0'; c.fillRect(0, 10, w, 12); c.fillRect(0, h - 22, w, 12); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; for (const k of [0, 1]) { c.save(); c.translate(w * (.25 + k * .5), h / 2); c.rotate(k ? -PI / 2 : PI / 2); const put = (s, y, px, tall, max) => { do { c.font = `${px}px 'Titan One','Arial Black',sans-serif`; px -= 2; } while (c.measureText(s).width > h * max && px > 8); c.save(); c.translate(0, y); c.scale(1, tall); c.lineWidth = px * .2; c.strokeStyle = '#5a0410'; c.strokeText(s, 0, 0); c.fillStyle = '#ffffff'; c.fillText(s, 0, 0); c.restore(); }; put('MUSTARD', -6, 110, 1.55, .84); c.lineWidth = 0; put('NOW WITH MORE WATER', 78, 34, 1.1, .8); c.restore(); } });
    add(fat, new THREE.CylinderGeometry(.825, .825, 2.05, 40, 1, true).rotateY(-PI / 2).translate(0, 2.68, 0), Look.make({ map: t, roughness: .45 }, .4)); g.add(fat);
    const yel = Look.make({ color: YEL[1], roughness: .35 }, .5), blue = Look.addRim(new THREE.MeshStandardMaterial({ color: '#7fd8ff', roughness: .1, emissive: '#2f9fe0', emissiveIntensity: .55 }), 1, '#ffffff', 1.8);
    bottle.jet = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 12, 1).translate(0, .5, 0), yel); bottle.drops = [0, 1, 2].map(() => new THREE.Mesh(merge([part(sph(1, 14, 10), '#ffffff'), part(cone(.8, 1.5, 14), '#ffffff', { p: [0, 1.2, 0] })]), blue)); for (const m of [g, bottle.jet, ...bottle.drops]) m.visible = false; return g;
  }
  // In her hand: where the nozzle is and which way it points, in her own measurements. The label stays to the front, and her arm works out the rest.
  function grip(tip, dir) {
    const a = A.arms[B.n], { X, Y, Z } = B; B.dir.copy(dir).normalize(); X.copy(B.dir).multiplyScalar(a.s); Z.set(0, 0, 1).addScaledVector(X, -X.z).normalize(); Y.crossVectors(Z, X); a.pose = 'grip'; a.k = 60; a.pole.set(a.s, -.5, -.25); a.to.copy(tip).addScaledVector(B.dir, -MID).addScaledVector(Y, 1.25).addScaledVector(Z, -1.08);
  }
  // And after she has moved: the hand closes round it, and the bottle goes where the hand is.
  function inHand() {
    if (B.n < 0) return; const a = A.arms[B.n], g = bottle(); mx.makeBasis(B.X, B.Y, B.Z); a.h.quaternion.copy(a.w.quaternion).invert().multiply(B.q.setFromRotationMatrix(mx)); g.position.copy(a.w.position).addScaledVector(B.Y, -1.25).addScaledVector(B.Z, 1.08).addScaledVector(B.dir, MID);
    v1.copy(B.dir).negate(); v2.copy(B.Z).multiplyScalar(B.s); mx.makeBasis(v3.crossVectors(v1, v2), v1, v2); g.quaternion.setFromRotationMatrix(mx);
  }
  // Finished with it: over her shoulder. Or it falls out of her hand, because there is a pie in her face.
  function chuck(x, y, z) {
    if (B.n < 0) return; const a = A.arms[B.n], g = bottle(), G = set.group, id = ++B.id, v = [x, y, z]; B.n = -1; a.h.rotation.set(0, 0, 0); arm(A.arms.indexOf(a), 'hips', 6); bottle.fat.scale.set(1, 1, 1); G.attach(g); const c = g.localToWorld(V(0, MID, 0)), ax = V(-.6, .1, v[0] > 0 ? -1 : 1).normalize(), q = new THREE.Quaternion(), off = V(); let t = 0;
    Stage.tick.add(dt => { if (B.id !== id) return false; t += dt; v[1] -= 26 * dt; c.x += v[0] * dt; c.y += v[1] * dt; c.z += v[2] * dt; g.quaternion.premultiply(q.setFromAxisAngle(ax, dt * 9)); g.position.copy(c).sub(off.set(0, MID * g.scale.y, 0).applyQuaternion(g.quaternion)); if (t > 1.7 || Stage.name !== 'lair') { g.visible = false; return false; } });
  }
  /* One go with the bottle, for something on side s. o: at(tip, dir, u) = where to hold it, in her own measurements; floor(p) = how high up whatever is under p is; lay(u) = this much of it is on now, and gives back where it lands.
     Also if you like: wait = how long she shakes it, wet() = the drips are done, shake(), go() = here it comes, end(). Gives back how long it all takes. */
  const DRIP = [1.3, 1.62, 1.94], POUR = 1.2;
  function sauce(s, o) {
    const g = bottle(), J = bottle.jet, W = bottle.drops, n = s > 0 ? 1 : 0, a = A.arms[n], wait = o.wait || .55, S = 2.45 + wait + .1, END = S + 1.75, tip = V(), dir = V(s * .6, -.8, 0), to = V(), way = V(), hit = V(), nose = V(), once = {}, when = (t, at, k, f) => { if (t >= at && !once[k]) { once[k] = 1; f(); } }, fall = [0, 0, 0];
    B.n = n; B.s = s; B.id++; A.body.add(g); g.scale.set(.25, .25, .25); g.visible = true; bottle.fat.scale.set(1, 1, 1); grip(tip.set(0, 0, 0), dir); tip.sub(a.to).add(a.at); let sq = 0;
    const dry = () => { J.visible = false; for (const d of W) d.visible = false; };
    D.run((t, dt) => {
      const u = clamp((t - S - .3) / POUR), show = t < .95, k = 1 - Math.exp(-(show ? 10 : 13) * dt); if (show) { const w = clamp((see.hw / K * .68 - 2.9) / 1.3); to.set(-s * lerp(1.15, 1.95, w), lerp(4.7, 5.3, w), 2.1); way.set(s * lerp(.3, .6, w), -lerp(.95, .8, w), .05); } else o.at(to, way, u); tip.lerp(to, k); dir.lerp(way, k).normalize(); g.scale.setScalar(Math.min(1, g.scale.x + dt * 4));
      const sh = t > 2.45 && t < 2.45 + wait ? sin(t * 40) : 0; v3.copy(tip); v3.y += sh * .36; v3.x -= sh * s * .2; grip(v3, dir); g.localToWorld(nose.set(0, 0, 0));
      when(t, .42, 'ting', () => { g.localToWorld(v3.set(0, 2.7, .9 * s)); twinkle(v3); hook('ting'); }); when(t, .95, 'whip', () => { hook('whip'); hook('quiet', S - .9); });
      // the water that always comes first
      DRIP.forEach((q, i) => { const d = W[i], f = t - q; if (f < 0 || fall[i] === 9) return; d.visible = true; if (f < .2) { const z = .34 * ease.outCubic(f / .2); d.position.copy(nose); d.position.y -= z * .8; d.scale.set(z, z * .9, z); return; } fall[i] = Math.min(8, fall[i]) + 24 * dt; d.position.y -= fall[i] * dt; d.scale.set(.3, .38, .3); const y = o.floor(d.position); if (d.position.y < y + .1) { fall[i] = 9; d.visible = false; Stage.FX.splash(d.position.x, y + .1, d.position.z, 5, .3, WET); hook('drip', i); if (i === 2 && o.wet) o.wet(); } });
      when(t, 2.45, 'shake', () => { if (o.shake) o.shake(); }); if (sh) when(t, 2.45 + .6 * Math.floor((t - 2.45) / .6), 'rattle' + Math.floor((t - 2.45) / .6), () => hook('rattle'));
      // and here it comes
      when(t, S, 'go', () => { hook('squirt', B.i++); if (o.go) o.go(); }); for (const q of [0, .1, .19]) when(t, S + q, 'pf' + q, () => { Stage.FX.splash(nose.x, nose.y, nose.z, 3, .32, YEL); Stage.FX.fart(nose.x, nose.y, nose.z, 2); });
      const f = t - S, on = f > .3 && f < .3 + POUR; sq = damp(sq, f < 0 ? 0 : f < .26 ? (f % .1 < .055 ? .3 : .05) : on ? .36 + .05 * sin(t * 47) : 0, 30, dt); bottle.fat.scale.set(1 - sq, 1, 1 + sq * .45); J.visible = on;
      if (on) { hit.copy(o.lay(u)); v1.copy(hit).sub(nose); const L = v1.length(), z = .2 + .06 * sin(t * 53) + Math.random() * .04; J.position.copy(nose); J.quaternion.setFromUnitVectors(v2.set(0, 1, 0), v1.divideScalar(L)); J.scale.set(z, L, z); Stage.shake(.1); if (Math.random() < dt * 26) Stage.FX.splash(hit.x, hit.y, hit.z, 1, .36, YEL); if (Math.random() < dt * 14) Stage.FX.fart(nose.x, nose.y + .2, nose.z, 1); }
      when(t, S + .3 + POUR, 'last', () => { o.lay(1); Stage.FX.fart(nose.x, nose.y, nose.z, 4); });
      if (t > END) { dry(); chuck(-s * 7, 17, -13); hook('whip'); if (o.end) o.end(); return false; }
    }, () => { dry(); chuck(-s * 2, 2, 5); }); return END;
  }
  // The wiggle she does with it. k = the second helping goes across the first. Where it is on the planet: how far down the front, and how far to the side.
  const WIG = (k, u) => k ? [.5 + sin(u * PI * 6) * .42, lerp(-.72, .72, u)] : [lerp(1.5, -.1, u), sin(u * PI * 8) * (.42 + .32 * sin(u * PI))], onBall = ([a, b], r, o = V()) => o.set(sin(b) * r, cos(b) * cos(a) * r, cos(b) * sin(a) * r);
  const squig = k => squig[k] || (squig[k] = (() => { const P = []; for (let i = 0; i <= 70; i++) P.push(onBall(WIG(k, i / 70), k ? 1.1 : 1.05).toArray()); const a = sph(.13, 10, 8), b = Geo.tube(P, .112, 160, 8); return { a: a.index.count, b: b.index.count, g: merge([part(a, '#ffffff', { p: P[0] }), part(b, '#ffffff')]) }; })());

  // ---- the place -----------------------------------------------------------------------------------
  let set = null, A = null; const snacks = [], far = [], SLOT = [[-1, 0, 1.18], [1, 0, 1.25], [-1, 1, 1.02], [1, 1, 1.08]], MENU = ['saturn', 'earth', 'mars', 'pluto', 'jupiter', 'moon', 'uranus', 'sick'], see = { hw: 13, top: 15 };
  // At the edges of whatever this screen can see, either side of her head: one up high, and one lower down that she has to reach back for.
  const slotAt = (i, o = V()) => { const s = SLOT[i], low = s[1], r = s[2] * K, x = clamp(see.hw - r * (low ? .35 : 1), 3.3 * K, (low ? 7.6 : 6.1) * K), y = Math.min(see.top - r * 1.15, 9.2 * K + HOME.y); return o.set(s[0] * x, low ? Math.min(y - r * 2.1, 5.9 * K + HOME.y) : y, HOME.z + (low ? -1.5 : 1.4)); };
  function rock(seed, top, h, w, hue = 0) {
    const r = U.rng(seed), a = r() * 9, f = (x, y, z) => { const q = clamp((top - y) / h), wd = w * (1 - Math.pow(q, 1.5) * .92), d = Math.hypot(x, z) - wd; return Math.max(y - top, d * .72, top - h - y) + lump(x + a, y, z, 1.5) * .16 * (y < top - .12 ? 1 : .12) + lump(x, y + a, z, .7) * .3 * clamp((top - .3 - y)); }, C = new THREE.Color(), lo = new THREE.Color(hue ? '#2a1560' : '#3a1048'), hi = new THREE.Color(hue ? '#7a5ad8' : '#a04fb0'), hot = new THREE.Color('#ff8a1f'), top2 = new THREE.Color(hue ? '#a88aff' : '#e07ad8');
    return part(clay(f, [-w * 1.25, top - h - .4, -w * 1.25], [w * 1.25, top + .35, w * 1.25], w / 15), (x, y, z, nx, ny) => { const k = Math.abs(lump(x * 1.1 + a, y * 1.1, z * 1.1, 1.25)); C.copy(lo).lerp(hi, clamp(.2 + (y - top + h) / h * .6)); if (ny > .6 && y > top - .4) C.lerp(top2, .7); if (k < .055 && y < top - .1) C.lerp(hot, 1 - k / .055); return C; });
  }
  const gem = (x, y, z, h, lean, c) => part(merge2(h), c, { p: [x, y, z], r: [lean[0], 0, lean[1]] }), merge2 = h => { const g = new THREE.CylinderGeometry(.16 * h, .2 * h, h, 6, 1).translate(0, h / 2, 0); return g; };
  const shine = (() => { let t = null; return () => t || (t = paper(128, 128, g => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.35, 'rgba(255,255,255,.42)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); })); })();
  const glowAt = (x, y, z, w, h, c, o) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: shine(), color: c, opacity: o, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.position.set(x, y, z); s.scale.set(w, h, 1); return s; };
  // A light-up sign. She made it herself.
  const neon = (w, h, lines, c, heart) => { const t = paper(512, Math.round(512 * h / w), (g, W, H) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = g.lineCap = 'round'; const tube = f => { for (const [a, b, q] of [[26, c, .28], [13, c, .6], [5, '#ffffff', 1]]) { g.globalAlpha = q; g.lineWidth = a; g.strokeStyle = b; f(); } }; if (heart) tube(() => { g.beginPath(); g.moveTo(W / 2, H * .93); g.bezierCurveTo(-W * .16, H * .42, W * .14, -H * .14, W / 2, H * .24); g.bezierCurveTo(W * .86, -H * .14, W * 1.16, H * .42, W / 2, H * .93); g.stroke(); }); lines.forEach(([s, y, z]) => { do { g.font = `${z}px 'Titan One','Arial Black',sans-serif`; z -= 4; } while (g.measureText(s).width > W * (heart ? .62 : .9) && z > 20); tube(() => g.strokeText(s, W / 2, H * y)); }); g.globalAlpha = 1; }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide })); m.userData.p = Math.random() * 9; return m; };

  // Made a bit at a time, like her: every yield is a chance for the game to draw a picture.
  function* make() {
    while (!Anna.step()) yield; yield;
    const g = new THREE.Group(), sky = { top: '#0a0424', mid: '#3a0d66', low: '#d12a78', fog: '#3a1058', sea: ['#000', '#000'], sun: '#ffe9d6', power: 2.15, hemi: 1.0, sky: '#d8c0ff', ground: '#ff4f8a', cloud: '#fff', stars: 1 }; g.add(World.skyDome(sky)); A = Anna.get(); const r = U.rng(2018);
    for (const q of [[-34, 26, -95, 90, 60, '#7a2bff', .55], [38, 34, -100, 84, 70, '#ff2f8f', .42], [4, 46, -110, 120, 46, '#1f8fff', .34], [-6, -8, -60, 130, 40, '#ff6a1f', .5], [0, 9, -40, 46, 40, '#ff3fa4', .34]]) g.add(glowAt(...q));
    { const t = paper(512, 512, g2 => { g2.translate(256, 256); for (let i = 0; i < 2600; i++) { const q = Math.pow(r(), .7), a = (i % 2 ? PI : 0) + q * 7.5 + (r() - .5) * (.9 - q * .4), d = q * 236 + (r() - .5) * 16; g2.globalAlpha = (1 - q) * .8 + .1; g2.fillStyle = ['#ffffff', '#ffd0f0', '#a0c8ff', '#ffb0e0'][i % 4]; g2.beginPath(); g2.arc(cos(a) * d, sin(a) * d, 1 + r() * 2.4 * (1 - q * .5), 0, TAU); g2.fill(); } }), m = new THREE.Mesh(new THREE.PlaneGeometry(46, 46), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); m.position.set(-38, 44, -96); m.rotation.set(-.9, .3, 0); m.userData.z = 1; g.add(m); set = { galaxy: m }; }
    yield;
    // far away planets that even she cannot reach
    for (const [s, x, y, z, k] of [['jupiter', 44, 3, -84, 12], ['uranus', -30, 15, -70, 5], ['moon', -16, 37, -76, 3.6], ['sick', 24, 9, -60, 2.4], ['pluto', 27, 46, -80, 4]]) { const p = planet(s, 1); p.g.position.set(x, y, z); p.g.scale.setScalar(k); p.g.rotation.z = (r() - .5) * .6; p.home = p.g.position.clone(); g.add(p.g); far.push(p); yield; }
    for (let i = 0; i < SLOT.length; i++) { const p = planet(MENU[i]); p.i = i; p.r = SLOT[i][2] * K; p.g.scale.setScalar(p.r); g.add(p.g); snacks.push(p); yield; }
    // the rock you stand on, and some more that are just there
    const M = new THREE.Mesh(merge([rock(3, 0, 3.6, 2.9), gem(-2.15, -.1, .7, 1.3, [.1, .35], ['#ff2f9f', '#ffc0ea']), gem(-2.45, -.15, .1, .9, [-.1, .6], ['#ff2f9f', '#ffc0ea']), gem(2.2, -.1, .5, 1.1, [.15, -.4], ['#1fb8ff', '#d0fbff']), gem(2.5, -.2, -.2, 1.5, [-.15, -.3], ['#1fb8ff', '#d0fbff'])]), Look.mats.world); M.receiveShadow = true; M.castShadow = true; g.add(M); yield;
    const bits = []; for (const [x, y, z, k, sd] of [[-9.5, -2.2, -2, 1.5, 11], [9.8, -1.6, -1.5, 1.3, 12], [-15, 4, -14, 2.3, 13], [16.5, 2.5, -13, 2.1, 14], [-25, 21, -34, 1.9, 15], [27, 23, -36, 1.8, 16], [-21, -3, -18, 2.8, 17], [22, -4, -19, 3, 18]]) { const m = new THREE.Mesh(merge([rock(sd, 0, 2.3 * k, 1.35 * k, sd % 2), gem(.3 * k, -.1, 0, 1.1 * k, [.1, -.2], sd % 2 ? ['#ff2f9f', '#ffc0ea'] : ['#1fb8ff', '#d0fbff']), gem(-.25 * k, -.1, .2, .7 * k, [0, .5], sd % 2 ? ['#ff2f9f', '#ffc0ea'] : ['#1fb8ff', '#d0fbff'])]), Look.mats.world); m.position.set(x, y, z); m.userData = { y, p: r() * 9 }; g.add(m); bits.push(m); yield; }
    yield;
    // she comes up out of a storm
    const cm = Look.addRim(new THREE.MeshStandardMaterial({ color: '#4a2590', roughness: 1, emissive: '#5a1a9a', emissiveIntensity: .42 }), .85, '#ff6ad0', 2.1), mist = []; for (let i = 0; i < 15; i++) { const u = i / 14 * 2 - 1, c = new THREE.Mesh(World.cloudGeo(40 + i % 4), cm), front = i % 2; c.position.set(u * 17, -5.4 + Math.abs(u) * 1.3 + r() * .8, front ? -5.6 - Math.abs(u) * 1.5 : -13 - r() * 4); c.scale.setScalar(front ? 1.5 + r() * .5 : 2.3 + r()); c.userData = { x: c.position.x, y: c.position.y, p: r() * 9 }; g.add(c); mist.push(c); }
    for (let i = 0; i < 12; i++) { const c = new THREE.Mesh(World.cloudGeo(40 + i % 4), cm), k = i % 4, q = Math.floor(i / 4); c.position.set((k - 1.5) * 8.4 + q * 3, -8.5 - q * 4.2, -4.5 + q * 2.6); c.scale.setScalar(2.1 + r() * .5); c.userData = { x: c.position.x, y: c.position.y, p: r() * 9 }; g.add(c); mist.push(c); }
    yield;
    const signs = [neon(9, 8.2, [['ROSIE', .5, 120]], '#ff3f9f', 1), neon(9, 8.2, [['LIBBY', .5, 120]], '#ff3f9f', 1), neon(15, 5.2, [['FRIENDS', .28, 120], ['OVER FAMILY', .72, 84]], '#35e0ff')]; signs[0].position.set(-14.5, 13.5, -27); signs[0].rotation.set(0, .3, .12); signs[1].position.set(14.8, 12.5, -27); signs[1].rotation.set(0, -.3, -.1); signs[2].position.set(0, 23, -30); for (const s of signs) g.add(s);
    const pop = [0, 1].map(() => { const s = glowAt(0, 0, 0, 1, 1, '#ffffff', 0); s.material.depthTest = false; s.renderOrder = 9; g.add(s); return s; });
    bottle(); g.add(bottle.g, bottle.jet, ...bottle.drops); yield; return Object.assign(set, {
      group: g, sky, near: 60, far: 210, n: 1, who: null, signs, bits, mist, cm, flash: 0, pop, M,
      // Only one of us is here. Everybody else is watching from home.
      seat(i, n, a) { const on = a.id === set.who; a.root.visible = on; return on ? { p: V(0, .02, .1), yaw: 0, s: 1 } : null; },
      enter() { A = Anna.get(); g.add(A.root); A.root.visible = true; stand(); for (const p of snacks) { p.whole(); p.g.visible = true; p.busy = 0; slotAt(p.i, p.g.position); } Stage.look(view, true); },
      leave() { D.clear(); A.root.visible = false; },
      tick(dt) { T += dt; Stage.sunAt(v1.set(0, 5, -6), 19, [-9, 17, 15]); world(dt); D.tick(dt); act(dt); inHand(); }
    });
  }
  /* Somebody is nearly at the end: make everything now, in little steps, while people are busy with something else. True when there is nothing left to do. */
  let job = null, made = null, primed = false; function step() { if (!made) { const q = (job = job || make()).next(); if (q.done) made = q.value; return false; } if (!primed) { primed = true; Stage.prime(made.group); } return true; }
  Stage.makers.lair = () => { while (!made) step(); return made; };
  let T = 0;
  function world(dt) {
    set.flash = Math.max(0, set.flash - dt * 3.2); set.cm.emissiveIntensity = .42 + set.flash * (Math.random() < .3 ? .6 : 2.2);
    set.galaxy.rotation.z += dt * .03; for (const p of snacks) { p.map.offset.x -= p.spin * dt; if (!p.busy) { slotAt(p.i, v1); v1.y += sin(T * .7 + p.i * 1.9) * .35; v1.x += sin(T * .5 + p.i) * .25; p.g.position.lerp(v1, 1 - Math.exp(-2.2 * dt)); p.g.rotation.z = sin(T * .4 + p.i) * .12; const s = damp(p.g.scale.x, p.r, 4, dt); p.g.scale.setScalar(Math.max(.001, s)); } } for (const p of far) { p.map.offset.x -= p.spin * .5 * dt; p.g.position.y = p.home.y + sin(T * .25 + p.home.x) * .6; }
    for (const m of set.bits) { m.position.y = m.userData.y + sin(T * .6 + m.userData.p) * .4; m.rotation.y += dt * .07; } for (const m of set.mist) { const u = m.userData; m.position.set(u.x + sin(T * .22 + u.p) * 1.4, u.y + sin(T * .4 + u.p) * .35, m.position.z); } for (const s of set.signs) s.material.opacity = sin(T * 23 + s.userData.p) * sin(T * 3.1 + s.userData.p) > .93 ? .25 : .92 + .08 * sin(T * 9);
  }

  // ---- what she does -------------------------------------------------------------------------------
  // D is her diary: things to do at a certain time, and things that go on for a while.
  const D = { t: 0, todo: [], on: [], clear() { D.todo.length = 0; for (const a of D.on.splice(0)) if (a.stop) a.stop(); }, at(s, f) { D.todo.push([D.t + s, f]); }, run(f, stop) { let t = 0; const a = { f: dt => f(t += dt, dt), stop }; D.on.push(a); return a; }, tick(dt) { D.t += dt; for (const x of D.todo.filter(q => q[0] <= D.t)) { const i = D.todo.indexOf(x); if (i >= 0) { D.todo.splice(i, 1); x[1](); } } for (const a of D.on.slice()) if (D.on.includes(a) && a.f(dt) === false) D.on.splice(D.on.indexOf(a), 1); } };
  const FACE = {
    rage: { open: 0, grit: 1, curve: .16, wide: 0, brow: .55, rise: 0, lid: .42, squint: .5, pupil: 1, red: .1, x: 0, y: -.35 }, shout: { open: 0, grit: .1, curve: .05, wide: .2, brow: .8, rise: 0, lid: .05, squint: 0, pupil: .72, red: .75, x: 0, y: -.35 },
    laugh: { open: .5, grit: .65, curve: -.24, wide: 1, brow: .4, rise: .3, lid: .85, squint: .95, pupil: 1, red: .15, x: 0, y: -.2 }, shock: { open: 1.1, grit: 0, curve: .1, wide: -.6, brow: -.6, rise: 1, lid: -.35, squint: -.5, pupil: .45, red: 0, x: 0, y: -.2 },
    smug: { open: 0, grit: .15, curve: -.2, wide: .5, brow: .35, rise: .2, lid: .75, squint: .8, pupil: 1, red: 0, x: 0, y: -.45 }, drip: { open: .05, grit: 0, curve: .14, wide: -.55, brow: -.3, rise: .6, lid: .1, squint: 0, pupil: .72, red: 0, x: 0, y: -.5 }, push: { open: 0, grit: 1, curve: -.06, wide: .5, brow: .8, rise: 0, lid: .8, squint: .95, pupil: .8, red: .7, x: 0, y: -.4 }, aah: { open: .5, grit: 0, curve: -.26, wide: .1, brow: -.5, rise: .8, lid: .95, squint: .2, pupil: 1, red: .1, x: 0, y: -.2 },
    eat: { open: 1.2, grit: 0, curve: 0, wide: .2, brow: .3, rise: .3, lid: .3, squint: .2, pupil: 1.1, red: 0, x: 0, y: 0 }, chew: { open: .1, grit: .2, curve: -.05, wide: -.4, brow: .25, rise: 0, lid: .55, squint: .6, pupil: 1, red: 0, x: 0, y: -.3 }
  };
  const POSE = { hips: [2.75, .45, .95, 'fist', 1, .1, -.5], flex: [5.3, 7.4, .6, 'fist', 1, -.3, -.2], hang: [5, -.5, .9, 'fist', 1, .1, -.6], up: [4.2, 9.1, .9, 'fist', 1, .1, -.3], slam: [2.5, .6, 4.9, 'fist', 1, .6, -.2], claw: [5.2, 2.6, 2.2, 'open', 1, -.2, -.5], cheeks: [1.95, 5.7, 1.9, 'open', 1, -.5, .1], beat: [1.5, 3.3, 2.5, 'fist', 1, .2, 0] };
  const M = { face: 'rage', say: null, turn: [0, 0, 0], lean: [0, 0, 0], open: null, chew: 0 };
  function arm(i, p, k = 7) { const a = A.arms[i], q = typeof p === 'string' ? POSE[p] : p; a.to.set(a.s * q[0], q[1], q[2]); a.pose = q[3] || a.pose; if (q.length > 4) a.pole.set(a.s * q[4], q[5], q[6]); a.k = k; a.roll = 0; }
  const arms = (p, k) => { arm(0, p, k); arm(1, p, k); };
  // To a spot in the world, in her own measurements.
  const inHer = (p, o = V()) => A.body.worldToLocal(o.copy(p));
  function armTo(i, p, pose, k = 7, pole) { const a = A.arms[i]; inHer(p, a.to); a.pose = pose; a.k = k; if (pole) a.pole.set(a.s * pole[0], pole[1], pole[2]); }
  function mood(f, turn = [0, 0, 0], lean = [0, 0, 0]) { M.face = f; M.turn = turn; M.lean = lean; }
  function calm(k = 5) { mood('rage'); arms('hips', k); A.power = .2; M.open = null; M.chew = 0; }
  function stand() { D.clear(); D.t = 0; A.root.position.copy(HOME); A.root.rotation.set(0, 0, 0); A.root.scale.setScalar(K); A.glow(1.25); shadows(true); calm(); for (const a of A.arms) a.at.copy(a.to); M.say = null; for (const k in FACE.rage) A.face[k] = FACE.rage[k]; A.update(.016); }
  const shadows = on => A.root.traverse(m => { if (!m.isMesh) return; if (m.userData.c == null) { m.userData.c = m.castShadow; m.userData.r = m.receiveShadow; } m.castShadow = on && m.userData.c; m.receiveShadow = on && m.userData.r; });
  // Screaming. key = which recording, and the mouth follows it if there is one.
  function speak(key, text, o = {}) { const secs = hook('say', Object.assign({ key, text }, o)) || .9 + text.length * .06; M.say = { t: 0, secs, env: typeof Sound !== 'undefined' && Sound.lips ? Sound.lips(key) : null, quiet: o.quiet }; return secs; }
  function act(dt) {
    const F = FACE[M.face], W = A.want; for (const k in F) W[k] = F[k]; if (M.open != null) W.open = M.open; if (M.chew) { const c = sin(D.t * 13); W.open = .12 + .12 * c; W.curve = -.05 + .07 * c; }
    if (M.say) { const s = M.say; s.t += dt; if (s.t > s.secs) M.say = null; else { const e = s.env, i = s.t * 25; W.open = e ? lerp(e[Math.min(e.length - 1, Math.floor(i))] || 0, e[Math.min(e.length - 1, Math.floor(i) + 1)] || 0, i % 1) * 1.25 : clamp(.35 + .85 * Math.abs(sin(s.t * 8.3)) * (.6 + .4 * sin(s.t * 3.1)), 0, 1.25) * clamp((s.secs - s.t) * 6); W.grit = M.face === 'laugh' ? .5 : .12; if (!s.quiet && M.face !== 'laugh' && M.face !== 'shock') { const q = FACE.shout; W.brow = q.brow; W.lid = q.lid; W.squint = q.squint; W.pupil = q.pupil; W.red = q.red; } if (W.open > .7 && Math.random() < dt * 9) { A.mouth(v3); Stage.FX.sweat(v3.x, v3.y, v3.z, 3, 2.2); } } }
    A.turn[0] = M.turn[0]; A.turn[1] = M.turn[1]; A.turn[2] = M.turn[2]; A.lean[0] = M.lean[0]; A.lean[1] = M.lean[1]; A.lean[2] = M.lean[2]; A.puffed = M.say ? 1 : .6; A.update(dt);
  }
  const mePos = () => { const a = set && Stage.actor(set.who); return a ? a.pos : v2.set(0, 0, 0); };

  const says = (l, r) => hook('reply', set.who, r.pick(l));
  /* Pick a planet, put mustard on it, and eat it. About eleven seconds. o.kind = what she has to say about the mustard: all, water, was, more or nothing. o.done() = and now something else. */
  const AT = [1.8, 2.75, 3.65], GULP = 4.75, MEAL = 6.3;
  function snack(i, o = {}) {
    const p = snacks[i], next = () => { if (o.done) o.done(); }; if (!p || p.busy) return next(); const s = i % 2 ? 1 : -1, n = s > 0 ? 0 : 1, H = A.arms[n], P = p.g, c = V(), from = V(), R = p.r / K, r = o.r || U.rng(Math.random() * 1e9), L = LINES().mustard, word = (k, quiet) => speak(k, L[k], { quiet }); p.busy = 1; p.spin = 0; let got = 0, b = 0, gulp = 0, E = 0, now = 0, roll = 0, go = 0;
    // the mustard: this hand holds the planet down low, and the other one has the bottle
    const look = (f, y = .3, x = .2) => { FACE[f].x = s * .5; mood(f, [x, s * y, 0], [.03, s * .1, 0]); }, serve = k => { go = k; FACE.smug.x = -s * .7; mood('smug', [-.04, -s * .32, -s * .05], [-.03, -s * .06, 0]); if (o.kind === 'all' && !k) D.at(.3, () => word('all', 1)); D.at(.95, () => look('smug')); D.at(DRIP[0] + .1, () => look('drip')); return sauce(s, {
      wait: o.kind === 'water' ? 2.8 : .55, at: (tip, dir, u) => { inHer(P.position, tip); tip.x += s * (sin(WIG(k, u)[1]) * R * .5 - .8); tip.y += R + .5; tip.z += .25; dir.set(s * .965, -.26, 0); }, floor: q => P.position.y + Math.sqrt(Math.max(0, p.r * p.r - (q.x - P.position.x) ** 2 - (q.z - P.position.z) ** 2)), lay: u => { roll = k ? -.8 : -WIG(0, u)[0]; return p.lay(k, u); },
      shake: () => { look('rage', .2, .1); if (o.kind === 'water') word('water'); }, go: () => { look('push'); A.power = 1; const a = Stage.actor(set.who); if (a) a.person.setMood('shock', 2); },
      end: () => { look('aah', .1, -.1); A.power = .2; roll = 0; if (o.kind !== 'more' || k) D.at(.7, () => hook('pft')); if (o.kind === 'more' && !k) { D.at(.5, () => { look('rage'); word('more'); }); D.at(2.9, () => serve(1)); } else if (o.kind === 'was') { D.at(.1, () => says(L.ask, r)); D.at(1.35, () => { word('was'); }); D.at(3.3, () => { E = now; }); } else { if (!o.kind) D.at(.1, () => says(L.pong, r)); D.at(.35, () => { E = now; }); } } }); };
    FACE.smug.x = s * .8; mood('smug', [-.12, s * .6, s * .06], [-.03, s * .14, 0]); const over = () => { for (const f in FACE) FACE[f].x = 0; refill(p, s); calm(); };
    const spot = d => c.set(s * (.95 + R * .84 + d), 6.02 - d * .55, 1.75 + R * .2 + d * .3);   // next to her mouth, in her own measurements. d = how far away from it
    const carry = () => { v2.copy(P.position); v2.x += s * (p.r * .6 + 2.6); v2.y -= p.r * .55 + .7; v2.z -= .2; armTo(n, v2, 'open', 16, [1, -.9, -.1]); }; let sat = 0;
    D.run((t, dt) => {
      now = t; if (t < .8) { armTo(n, P.position, 'open', 8, [1, -.5, -.1]); H.to.x += s * R * .7; H.to.y -= R * .8 + .5; return; }
      if (!got) { got = 1; hook('pluck', P.position); Stage.shake(.18); inHer(P.position, from); D.at(.15, () => serve(0)); }
      P.rotation.x = damp(P.rotation.x, roll, 9, dt);
      if (!E) { const u = ease.inOut(clamp((t - .8) / .75)); v1.lerpVectors(from, c.set(s * clamp(see.hw / K * .68 - R, 2.05, 2.5), 1.75, 3), u); v1.y -= sin(u * PI) * .5; A.body.localToWorld(v1); P.position.lerp(v1, 1 - Math.exp(-24 * dt)); P.rotation.z = damp(P.rotation.z, 0, 9, dt); P.scale.x = P.scale.y * s; carry(); return; }
      if (!sat) { sat = 1; inHer(P.position, from); FACE.eat.x = s * .55; mood('eat', [.02, s * .5, s * .05], [.03, s * .08, 0]); M.open = .85; } t -= E - .8;
      if (!gulp) { const u = ease.inOut(clamp((t - .8) / .85)); let d = .5 * (1 - clamp((t - 1.5) / .3)); for (const q of AT) if (t > q) d = Math.max(d, sin(clamp((t - q) / .92) * PI) * .72); spot(d); v1.lerpVectors(from, c, u); v1.y -= sin(u * PI) * .5; A.body.localToWorld(v1); P.position.lerp(v1, 1 - Math.exp(-24 * dt)); P.rotation.z = damp(P.rotation.z, b * -s * .42, 9, dt); P.rotation.y = damp(P.rotation.y, -s * d * .5, 9, dt); P.scale.x = P.scale.y * s; carry(); }
      if (b < 3 && t > AT[b] - .34) { M.chew = 0; M.face = 'eat'; M.open = 1.25; M.lean[2] = -s * .07; M.turn[2] = -s * .1; }
      if (b < 3 && t > AT[b]) { p.bite(); b++; M.open = null; M.face = 'chew'; M.chew = 1; M.lean[2] = 0; M.turn[2] = s * .06; A.mouth(v3); crumbs(v3.x + s * .9, v3.y, v3.z, 18, 1.9); Stage.FX.splash(v3.x + s * .5, v3.y, v3.z + .4, 5, .4, YEL); hook('crunch', b); Stage.shake(.14); }
      if (b > 2 && t > GULP - .55 && !gulp) { M.chew = 0; M.face = 'eat'; M.open = 1.35; A.mouth(v3); P.position.lerp(v3, 1 - Math.exp(-14 * dt)); const k = P.scale.y * Math.exp(-7 * dt); P.scale.set(k * (s > 0 ? 1 : -1), k, k); }
      if (t > GULP && !gulp) { gulp = 1; M.open = null; FACE.smug.x = 0; P.visible = false; hook('gulp'); arm(n, 'hips', 5); mood('smug'); D.at(.55, () => { A.mouth(v3); hook('burp'); M.open = .7; for (let k = 0; k < 7; k++) Stage.FX.breath(v3.x, v3.y, v3.z, 3); }); D.at(1, () => { M.open = null; }); }
      if (t > MEAL) { over(); next(); return false; }
    }, () => { if (got && !gulp) drop(P); over(); });
  }
  // Something hit her in the face. There goes the planet.
  function drop(g) { const G = set.group, v = [(Math.random() - .5) * 4, 3, 3]; G.attach ? G.attach(g) : G.add(g); let t = 0; Stage.tick.add(dt => { t += dt; v[1] -= 26 * dt; g.position.x += v[0] * dt; g.position.y += v[1] * dt; g.position.z += v[2] * dt; g.rotation.z += dt * 2; if (t > 1.6 || Stage.name !== 'lair') { G.remove(g); return false; } }); }
  // A new one drifts in from the side.
  let nextUp = SLOT.length; function refill(p, s) { const was = set.group, q = planet(MENU[nextUp++ % MENU.length]), k = snacks.indexOf(p); if (k < 0) return; if (!p.g.visible) was.remove(p.g); q.i = p.i; q.r = p.r; q.busy = 0; slotAt(p.i, q.g.position); q.g.position.x += s * 16; q.g.position.y += 7; q.g.scale.setScalar(q.r * .5); was.add(q.g); snacks[k] = q; }
  function crumbs(x, y, z, n, k) { for (let i = 0; i < n; i++) Stage.FX.crumbs(x + (Math.random() - .5) * k, y + (Math.random() - .5) * k, z + Math.random() * k * .5, 1, k * 1.6); }

  // Bits of temper.
  const TANTRUM = {
    flex(s = 3) { A.power = 1; arms('flex', 7); M.face = 'smug'; M.lean = [-.06, 0, 0]; M.turn = [.05, .55, 0]; D.run(t => { M.turn[1] = t < s / 2 ? .5 : -.5; FACE.smug.x = t < s / 2 ? .7 : -.7; const k = sin(t * 9) * .18; A.arms[0].to.y = 7.4 + k; A.arms[1].to.y = 7.4 - k; if (t > s) { calm(); return false; } }, calm); D.at(.25, () => hook('strain')); },
    slam(s = 2.1) { arms('up', 9); mood('shout', [-.15, 0, 0], [-.14, 0, 0]); D.run((t, dt) => { if (t > .55 && t - dt <= .55) { arms('slam', 26); mood('shout', [.12, 0, 0], [.22, 0, 0]); } if (t > .72 && t - dt <= .72) { boom(.9); } if (t > s) { calm(); return false; } }, calm); },
    point(s = 2.6) { const n = D.t % 2 > 1 ? 0 : 1; v1.copy(mePos()); v1.y += 2.4; armTo(n, v1, 'point', 11, [1, .2, -.4]); A.arms[n].to.multiplyScalar(.82); mood('shout', [.16, 0, 0], [.16, 0, 0]); const y = A.arms[n].to.y; D.run(t => { A.arms[n].to.y = y + sin(t * 17) * .14; if (t > s) { calm(); return false; } }, calm); },
    beat(s = 2.4) { mood('shout', [-.2, 0, 0], [-.1, 0, 0]); let n = -1; D.run(t => { const q = Math.floor(t * 6.5), k = q % 2; for (const i of [0, 1]) { const a = A.arms[i]; a.pose = 'fist'; a.k = 24; a.pole.set(a.s, .2, 0); if (i === k) a.to.set(a.s * 1.3, 3.3, 2.15); else a.to.set(a.s * 2.6, 3.7, 4.2); } if (q !== n) { n = q; hook('thump', q); Stage.shake(.07); } if (t > s) { calm(); return false; } }, calm); },
    fume(s = 2.2) { mood('rage', [.1, 0, 0]); A.power = .6; arms('claw', 6); D.run((t, dt) => { A.want.red = 1; FACE.rage.red = .9; if (Math.random() < dt * 22) for (const k of [-1, 1]) { A.at(k * 1.45, .1, -.1, v3); steam(v3, k); } if (t > s) { FACE.rage.red = .1; calm(); return false; } }, () => { FACE.rage.red = .1; calm(); }); hook('steam'); }
  };
  const steam = (p, k) => Stage.FX.steam(p.x, p.y, p.z, k * 5, 1.1);
  function boom(k) { Stage.shake(k); set.flash = Math.max(set.flash, k); hook('boom', k); const a = Stage.actor(set && set.who); if (a && a.root.visible) { a.person.bump(2); if (!a.job) { let t = 0; a.job = dt => { t += dt; a.person.pose.hop = sin(clamp(t / .4) * PI) * .8 * k; if (t > .4) { a.person.pose.hop = 0; return true; } }; } Stage.FX.dust(0, .1, .6, 9); } }

  // ---- during the questions ------------------------------------------------------------------------
  const LINES = () => Lines.anna;
  let order = null, orderKey = ''; function rude(n) { const k = Stage.L ? Stage.L.seed : 1; if (orderKey !== k) { orderKey = k; order = U.rng(k ^ 2018).shuffle(Object.keys(LINES().rude)); } return order[((n % order.length) + order.length) % order.length]; }
  /* One question. n = how many she has asked in this whole game, so she does not say the same things again. Everything is worked out from the number of the scene, so every phone sees the same. */
  function question(sc, n) {
    hook('hush'); D.clear(); calm(); const r = U.rng(sc.id * 77 + 5), L = LINES(), loves = Object.keys(L.love), say = (k, l) => speak(k, l[k]), reply = s => D.at(s + .5, () => { const a = Stage.actor(set.who); hook('reply', set.who, r.pick(a && /^dino/i.test(a.name || '') && r.chance(.8) ? L.dino : L.back)); }), first = n % 2 ? () => { TANTRUM.point(); reply(say('fault', L.shout)); } : () => { const k = rude(n * 2); r.pick([TANTRUM.point, TANTRUM.slam, TANTRUM.beat])(); say(k, L.rude); };
    const slot = (n * 3 + (sc.id % 2)) % SLOT.length, eat = (i, kind, next) => snack(i, { kind, r, done() { D.at(.4, () => { const k = Object.keys(L.yum), id = k[n % k.length]; mood('smug'); speak(id, L.yum[id], { quiet: 1 }); D.at(1.9, () => calm()); D.at(4, next); }); } });
    const more = k => { if (k > 6) return; k % 3 === 0 ? TANTRUM.flex() : k % 3 === 1 ? TANTRUM.slam() : TANTRUM.beat(); k % 2 ? say(rude(n * 2 + 1 + k), L.rude) : say(loves[(n + k) % loves.length], L.love); D.at(7 + r() * 2, () => { if (k % 2) return eat((slot + k + 1) % SLOT.length, k % 4 === 1 ? 'more' : '', () => more(k + 1)); TANTRUM.fume(); D.at(5, () => more(k + 1)); }); };
    if (n % 2) { D.at(1.3, first); D.at(5.5 + r(), () => eat(slot, '', () => more(0))); } else D.at(1.3, () => eat(slot, ['was', 'water', 'more'][(n >> 1) % 3], () => { first(); D.at(5 + r(), () => more(0)); }));
  }
  // Nobody is thinking any more. y = they got it right, and a pie comes her way.
  function answer(y, left) {
    hook('hush'); D.clear(); calm(9); const a = Stage.actor(set.who); if (!a) return; if (y) {
      a.person.setMood('happy', 2.4); mood('shock'); Stage.toss('pie', v1.copy(a.pos).add(v2.set(.6, 2.2, .6)), () => A.at(0, .1, 1.5, V()), .5, p => { pie(); hook('splat'); Stage.shake(.25); M.turn = [-.3, .1, .1]; }, { s: 1.9, h: 2.2 }); D.at(1.9, () => { const k = left ? ['lucky', 'how', 'cheat', 'stop'][left % 4] : 'no'; mood('rage'); TANTRUM[left % 2 ? 'fume' : 'slam'](); speak(k, LINES().cross[k]); });
    } else { a.person.setMood('sad', 4); mood('laugh', [-.14, 0, 0], [-.08, 0, 0]); A.power = 1; arms('flex', 9); speak('haha', LINES().cross.haha); D.at(2.6, () => calm()); }
  }
  let pieG = null, pieM = null; function pie() {
    if (!pieG) pieG = merge([part(Geo.bend(sph(1.25, 26, 16), v => { v.z *= .32; const q = 1 + .14 * sin(Math.atan2(v.y, v.x) * 7); v.x *= q; v.y *= q; }), '#fffdf2'), ...[0, 1, 2, 3, 4, 5].map(i => part(sph(.26, 12, 9), i % 2 ? '#ff9ac4' : '#ffffff', { p: [cos(i * 1.05) * .72, sin(i * 1.05) * .72, .3] })), part(sph(.3, 14, 10), '#e0203a', { p: [0, 0, .42] })]);
    if (pieM) A.head.remove(pieM); const m = pieM = new THREE.Mesh(pieG, Look.mats.food); m.renderOrder = 1; A.head.add(m); let t = 0; A.at(0, 0, 1.6, v3); for (let i = 0; i < 26; i++) Stage.FX.cream(v3.x, v3.y, v3.z, 1, 2.6); const f = dt => { if (pieM !== m) return false; t += dt; const k = clamp((t - .75) / .9); m.position.set(0, .05 - k * k * 2.2, 1.28 + sin(k * PI) * .25); m.scale.set(1 + k * .1, 1 + k * .4 - Math.max(0, k - .7) * 3, 1); if (k >= 1) { A.head.remove(m); pieM = null; return false; } }; f(0); Stage.tick.add(f);
  }

  // ---- the camera in here --------------------------------------------------------------------------
  const cam = { dolly: 0, up: 0, tilt: 0 };
  /* Low down, right behind whoever is standing there, looking up at her. She has to fill whatever room the panels leave. */
  function view() {
    const f = Stage.free(), a = f.w / f.h, t = Stage.time, w = Stage.view, tall = clamp((1.05 - a) / .5), fov = lerp(49, 62, tall), h = Math.tan(fov * PI / 360), d = Math.max(11.6, lerp(5.1, 3.7, tall) * K / (h * a) + HOME.z + 1.5), x = sin(t * .21), dist = d - HOME.z, y = 2.5 + sin(t * .17) * .25;   // wide enough for her shoulders
    w.f = fov; w.p.set(x * .9, y + cam.up, d + cam.dolly); const top = lerp(16.9, 20.5, tall), up = Math.atan2(top - y, dist) - fov * PI / 360; w.l.set(x * .25, y + cam.up + cam.tilt + Math.tan(up) * dist, HOME.z); w.k = 3.4;   // the top of the picture is just above her hair
    see.top = top; see.hw = h * a * dist / cos(up);
  }

  // ---- films ---------------------------------------------------------------------------------------
  // Somebody hanging from her fist by the back of their shirt, swinging about.
  const sw = { a: 0, v: 0, x: 0 };
  function hang(p, n, dt, blow = 0) {
    const P = p.person, q = P.pose, T2 = 2.55 * p.s; A.arms[n].hand.fist.localToWorld(v1.set(0, -.85, .2)); const k = A.root.scale.x; v1.y -= .66 * k; v1.z += .55 * k; const ax = clamp((v1.x - sw.x) / Math.max(.001, dt) * -.05, -3, 3); sw.x = v1.x; sw.v += (-sw.a * 30 - sw.v * 1.5 + ax * 8 + blow) * dt; sw.a = clamp(sw.a + sw.v * dt, -1.25, 1.25);
    p.pos.set(v1.x + sin(sw.a) * T2, v1.y - cos(sw.a) * T2, v1.z); p.ground = p.pos.y - 6; p.root.rotation.z = sw.a; q.step = sin(T2 + D.t * 19) * .8; q.flap = 1; q.tuck = q.rollX = q.hop = q.squash = 0; if (P.mood !== 'shock') P.setMood('shock', 30); P.gaze = [0, 1];
  }
  const held = p => { p.calm(); p.person.busy = true; p.hold = Stage.time + 20; p.job = () => false; }, freed = p => { if (!p) return; p.bare = false; p.root.rotation.z = 0; p.hold = 0; p.job = null; p.calm(); p.person.gaze = null; p.person.shadow.visible = true; };
  const place = (x, y, z, k, yaw = 0) => { A.root.position.set(x, y, z); A.root.rotation.set(0, yaw, 0); A.root.scale.setScalar(k); };
  // Only one arm, for when the rest of her would be in the way.
  const solo = n => A.body.children.forEach(m => { const a = A.arms[n]; m.visible = !a || m === a.u || m === a.e || m === a.w; });
  let spotG = null;   // the shadow of something very big, coming down
  /* Film one. You have just got to the food, and the sky goes dark. She comes up out of the sea behind the buffet, screams at you, picks you up by the shirt and takes you away.
     The second time she does not bother with all that: the hand just comes down. */
  function grab(id, again) {
    const a = Stage.actor(id), W = Stage.world, L = Stage.L; if (!a || !W || !L) return; Stage.show('board'); A = Anna.get(); D.clear(); D.t = 0;
    const X = again ? { shock: .05, rise: 99, roar: 99, hand: .75, face: 2.05, say: 2.15, come: 3.55, off: 5.45 } : { shock: 1.5, rise: 2.05, roar: 4.35, hand: 7.95, face: 9.2, say: 9.3, come: 9.3, off: 11.05 };
    const E = L.pts[L.n], at = V(E[0], E[1] + .18, E[2]), C = W.centre, S = 3.5, sky = W.sky, P = a.person, hx = at.x - 3.95 * S, hz = at.z - 1.75 * S, top = V(C.x, 4.5, C.z - 11), line = V(at.x - C.x, 0, at.z - C.z + 11).normalize(), g = Stage.scene; g.add(A.root); A.root.visible = false; shadows(false); A.glow(1.7, '#ff8ad8'); calm(); M.say = null;
    const keep = Stage.actors().filter(x => x !== a).map(x => [x, x.root.visible]); held(a); a.put(at, 0, .8); held(a); sw.a = sw.v = 0; if (!spotG) { spotG = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#1a0424', transparent: true, opacity: .5, depthWrite: false })); } spotG.visible = false; g.add(spotG);
    const dark = { fog: '#4a1650', sky: '#8a5ad8', ground: '#d8307a', sun: '#ffc0e0' }, cA = {}, cB = new THREE.Color(); for (const k in dark) cA[k] = [new THREE.Color(sky[k]), new THREE.Color(dark[k])];
    const gloom = k => { W.gloom(k); const q = {}; for (const c in cA) q[c] = cB.copy(cA[c][0]).lerp(cA[c][1], k).getHex(); q.hemi = lerp(sky.hemi, .85, k); q.power = lerp(sky.power, 1.5, k); Stage.light(q); }; gloom(0);
    let n = 0, yell = 0, shot = '', was = '', hx2 = 3.05; const once = {}, when = (t, at, k, f) => { if (t >= at && !once[k]) { once[k] = 1; f(); } }, port = () => Stage.size.W < Stage.size.H * .95, dir = V(), mid = V();
    const cam = t => {
      const w = Stage.view, p = port(); w.k = 60; shot = t < Math.min(X.rise, X.hand) ? 'you' : t < X.hand ? 'wide' : t < X.face ? 'hand' : 'face'; if (shot !== was) { was = shot; Stage.cut(); }
      if (shot === 'you') Stage.fit(mid.copy(at).add(v2.set(0, 1.5, 0)), 4.6, 4.3, dir.set(.1, .12, 1), 36, 1 - .05 * Math.min(1, t * .5));
      else if (shot === 'wide') { const k = ease.inOut(clamp((t - X.rise) / 2.2)); w.f = p ? 68 : 62; w.p.copy(at).addScaledVector(line, p ? 10.5 : 9).add(v2.set(p ? 0 : 1.1, 1.2, 0)); w.l.copy(at).lerp(top, .5); w.l.y = at.y + lerp(p ? 4 : 2.6, p ? 11 : 9.6, k); }
      else if (shot === 'hand') Stage.fit(mid.copy(at).add(v2.set(0, 3.9 + Math.max(0, t - X.hand - .78) * 5, 0)), 7.4, 9.6, dir.set(.14, -.02, 1), 42, 1);
      else { const q = clamp((t - X.face) / 2.5); A.body.localToWorld(mid.set(p ? .95 : .7, 6.35, 1)); Stage.fit(mid, (p ? 5.6 : 6) * S, 4.7 * S, dir.set(-.05, -.07, 1), 40, 1 - q * .1); }
    };
    const step = (t, dt) => {
      if (t > 40) return false;   // somebody came back to the game in the middle of this
      D.tick(dt); W.gloom && gloom(ease.inOut(clamp((t - X.shock - .1) / 1.3)));
      when(t, 0, 'start', () => { if (!again) { P.setMood('dance', 9); hook('party'); Stage.FX.confetti(at.x, at.y + 2.6, at.z, 70, 2.4); } }); if (!again && t < 1.3 && Math.random() < dt * 9) Stage.FX.confetti(at.x, at.y + 3, at.z, 9, 2.4);
      when(t, X.shock, 'shock', () => { P.setMood('shock', 30); P.gaze = [0, 1]; P.bump(1.6); hook('doom', again); }); if (t > X.shock + .2 && t < X.hand) Stage.shake(again ? .05 : .09);
      if (!again) {   // up she comes
        when(t, X.rise, 'rise', () => { A.root.visible = true; hook('rise'); P.setMood('shock', 30); }); if (t > X.rise && t < X.hand) { const u = clamp((t - X.rise - .15) / 1.9), y = top.y - 31 * (1 - ease.outCubic(u)), k = t > X.roar - .45 ? ease.inOut(clamp((t - X.roar + .45) / .7)) : 0; place(top.x, y, top.z, S); A.lean[0] = k * .2; M.lean[0] = k * .2; if (u > 0 && u < .9) { Stage.shake(.35); if (Math.random() < dt * 40) for (const q of [-1, 1]) Stage.FX.splash(top.x + q * (9.5 + Math.random() * 8), 2, top.z + 8, 4, 2); } a.yaw = PI * ease.inOut(clamp((t - X.rise - .5) / .5)); }
        when(t, X.roar - .5, 'lift', () => { arms('up', 8); mood('shout', [.1, 0, 0], [.2, 0, 0]); }); when(t, X.roar, 'roar', () => { yell = speak('fault', LINES().shout.fault); }); when(t, X.roar + .55, 'down', () => arms('claw', 9)); when(t, X.roar + 1.1, 'down2', () => arms('slam', 14)); when(t, X.roar + 1.9, 'up2', () => arms('up', 10)); when(t, X.roar + 2.55, 'down3', () => { arms('slam', 15); hook('boom', .9); }); if (t > X.roar && t < X.roar + yell) Stage.shake(.5);
      }
      // the hand
      when(t, X.hand, 'hand', () => { hook('hush'); A.root.visible = true; a.yaw = 0; a.put(at, 0, .8); held(a); P.setMood('shock', 30); P.gaze = [0, 1]; solo(0); arm(0, [3.7, -.35, 1.25, 'open', .4, .1, -1], 90); arm(1, 'hang', 90); mood('rage'); A.arms[0].at.copy(A.arms[0].to); spotG.visible = true; hook('hand'); });
      if (t >= X.hand && t < X.face) { const q = t - X.hand, low = at.y + 1.35 + 1.9 * S, y = q < .62 ? low + 15 * (1 - ease.inOut(clamp(q / .55))) : q < .85 ? low : low + 46 * (q - .85) ** 2; place(hx, y, hz, S); spotG.position.set(at.x, at.y + .03, at.z); spotG.scale.setScalar(.3 + 3 * clamp(q / .5)); spotG.material.opacity = .5 * clamp(q * 4) * clamp((1.1 - q) * 5); if (q > .62) { when(t, 0, 'got', () => { A.arms[0].pose = 'fist'; P.bump(2.4); hook('grab'); Stage.shake(.5); Stage.FX.dust(at.x, at.y + .2, at.z + .6, 14); sw.x = at.x; n = 1; }); } }
      // the face
      when(t, X.face, 'face', () => { spotG.visible = false; solo(-1); place(top.x, 30, top.z, S); hx2 = port() ? 2.5 : 3.05; arm(0, [hx2, 7.3, 2.6, 'fist', 1, .5, -.3], 90); A.arms[0].at.copy(A.arms[0].to); arm(1, 'hips', 90); mood('shout', [0, .32, .04], [.06, .06, 0]); A.turnAt[1] = .32; sw.a = .9; sw.v = 0; A.arms[0].k = 8; n = 1; for (const [x] of keep) x.root.visible = false; });
      when(t, X.say, 'say', () => { yell = again ? speak('again', LINES().shout.again) : speak('coming', LINES().shout.coming); }); if (again) when(t, X.come, 'come', () => { yell = speak('coming', LINES().shout.coming); }); if (t > X.say) { const H = A.arms[0].to; H.x = hx2 + sin(t * 5) * .2; H.y = 7.3 + sin(t * 7.3) * .14; if (M.say) Stage.shake(.16); }
      when(t, X.off, 'off', () => hook('veil', 1)); if (t > X.off) { A.root.position.y -= 60 * (t - X.off) * dt * 8; }
      act(dt); if (n) hang(a, 0, dt, M.say && t > X.say ? 26 + sin(t * 23) * 12 : 0);
    };
    Stage.film(id, 'anna', cam, step, () => { D.clear(); M.say = null; solo(-1); gloom(0); g.remove(A.root, spotG); A.root.visible = false; shadows(true); A.glow(1); for (const [x, v] of keep) x.root.visible = v; freed(a); });
  }

  /* You are dropped on a rock at the far end of space. It is very quiet. Then it is not. */
  function arrive(again) {
    const a = Stage.actor(set.who), T0 = again ? .1 : .25, UP = again ? .75 : 2.0; D.clear(); D.t = 0; stand(); A.root.position.y = HOME.y - 21; cam.dolly = again ? -1 : -2.4; cam.up = .2; hook('veil', 0);
    if (a) { a.person.mustard(0, true); a.put(V(0, .02, .1), 0, 1); a.pos.y = 16; held(a); a.person.setMood('shock', 3); let t = -T0, hit = 0; a.job = dt => { t += dt; const u = clamp(t / .5), q = a.person.pose; a.ground = .02; a.pos.y = .02 + 15 * (1 - u * u); q.tuck = .5 * (1 - u); q.rollX = TAU * (u - 1); if (u >= 1) { if (!hit) { hit = 1; a.person.bump(2.6); Stage.shake(.45); Stage.FX.dust(0, .1, .6, 16); hook('land'); } q.squash = .5 * clamp(1 - (t - .5) * 2.5); if (t > 1) { freed(a); a.person.setMood('shock', 1); return true; } } }; }
    if (!again) { D.at(1.1, () => { if (a) { a.person.headYaw = -.9; a.person.gaze = [-.8, .4]; } }); D.at(1.55, () => { if (a) { a.person.headYaw = .9; a.person.gaze = [.8, .4]; } }); }
    D.at(UP - .25, () => { hook('rise'); if (a) { a.person.headYaw = 0; a.person.gaze = [0, 1]; a.person.setMood('shock', 3); } });
    D.at(UP, () => D.run((t, dt) => { const u = clamp(t / 1.15); A.root.position.y = HOME.y - 21 * (1 - ease.outBack(u)); cam.dolly = lerp(again ? -1 : -2.4, 0, ease.inOut(u)); cam.up = .2 * (1 - u); if (u < .75) { Stage.shake(.3); if (Math.random() < dt * 30) { set.flash = 1; for (const s of [-1, 1]) Stage.FX.dust(s * (4 + Math.random() * 6), -2.5, -4, 3); } } if (t > 1.3) { A.root.position.y = HOME.y; cam.dolly = cam.up = 0; return false; } }, () => { A.root.position.y = HOME.y; cam.dolly = cam.up = 0; }));
    D.at(UP + 1.15, () => { if (a) a.person.gaze = null; TANTRUM.slam(2.6); speak('rules', LINES().shout.rules); }); const more = k => { if (k > 9) return; if (k % 2) { TANTRUM.flex(2.8); D.at(5, () => more(k + 1)); } else snack((Stage.L.seed + k) % SLOT.length, { kind: k ? ['water', 'was', 'more', ''][(k >> 1) % 4] : 'all', done: () => D.at(2.2, () => more(k + 1)) }); }; D.at(UP + 5, () => more(again ? 1 : 0));
  }

  /* Film two: one wrong answer. She puts mustard on everything, so first she puts some on you: a bit of water, and you think that was all. Then she winds up, and you go a very long way.
     again = they have been thrown out before, so she does not explain. n = how many questions she has asked, so that every phone picks the same words. */
  function thrown(again, n = 0) {
    hook('hush'); const a = Stage.actor(set.who); D.clear(); calm(9); if (!a) return; held(a); const P = a.person, L = LINES(), b = a.pos.clone(), r = U.rng(Stage.L.seed + n * 7 + 3), at = V(); P.mustard(0, true); P.setMood('shock', 99); P.gaze = [0, 1]; P.headYaw = 0; let on = 0;
    D.at(.05, () => { mood('smug', [.1, -.2, 0], [.04, -.05, 0]); speak(again ? 'more' : 'need', again ? L.mustard.more : L.mustard.need); });
    D.at(again ? .35 : 1.45, () => { FACE.smug.x = -.6; D.at(.95, () => { FACE.smug.x = 0; mood('smug', [.24, 0, 0], [.1, .1, 0]); }); sauce(1, {
      wait: 1, at: (tip, dir, u) => { inHer(P.mustardTop(u, at), tip); tip.x -= .12 + sin(u * 26) * .1; tip.y += .72 + .1 * u; tip.z += .2 + cos(u * 26) * .1; dir.set(.8, -.55, .22); }, floor: () => P.mustardTop(0, at).y, lay: u => { on = u; P.mustard(Math.max(.02, u)); if (Math.random() < .3) P.bump(.5); return P.mustardTop(u, at); },
      wet: () => { P.setMood('happy', 9); D.at(.12, () => says(L.mustard.phew, r)); }, shake: () => mood('rage', [.24, 0, 0], [.1, .1, 0]), go: () => { hook('clear'); P.setMood('shock', 9); P.bump(1.4); mood('push', [.24, 0, 0], [.12, .1, 0]); A.power = 1; }, end: () => { on = 1; P.setMood('sad', 99); A.power = .2; FACE.smug.x = near = 0; punch(); }
    }); });
    let near = 1; D.run((t, dt) => { if (on) P.mustard(on); const f = Stage.free(), k = near && t > (again ? .6 : 1.9) ? (f.w > f.h ? .66 : 1) : 0; cam.dolly = damp(cam.dolly, -3.6 * k, k ? 2.2 : 5, dt); cam.tilt = damp(cam.tilt, -3.3 * k * k, k ? 2.2 : 5, dt); }, () => { FACE.smug.x = cam.dolly = cam.tilt = 0; freed(a); a.s = 1; });
    const punch = () => {
      const HIT = 1.85; P.gaze = [0, 1]; mood('shout', [.1, -.15, 0], [-.12, -.3, 0]); arm(0, [5, 5.2, -1.6, 'fist', .6, .6, -.6], 7); arm(1, [3, 2.4, 3, 'fist', 1, -.2, -.3], 7); D.at(.05, () => speak('out', LINES().shout.out)); D.at(HIT - .2, () => { hook('hush'); arm(0, [-.1, .9, 5.15, 'fist', 1, .3, 0], 26); mood('shout', [.2, .1, 0], [.2, .34, 0]); hook('swing'); });
      const q = P.pose, f = Stage.free(), Z = Stage.size, far2 = V((f.x + f.w * .17) / Z.W * 2 - 1, 1 - (f.y + f.h * .1) / Z.H * 2, .5).unproject(Stage.cam).sub(Stage.cam.position).normalize().multiplyScalar(46).add(Stage.cam.position); let s = 1, gone = 0; D.run((t, dt) => {
        if (t < HIT) { q.squash = .2 * clamp(t * 3); q.lean = sin(t * 40) * .05; return; } const k = t - HIT; if (k - dt <= 0) { hook('punch'); Stage.shake(1.1); set.flash = 1; P.bump(3); Stage.FX.stars(b.x, b.y + 1.6, b.z + .6, 22); Stage.FX.dust(b.x, b.y + .2, b.z, 14); }
        if (k < 1.05) { const u = k / 1.05; a.bare = true; a.pos.set(lerp(b.x, far2.x, u * (.55 + .45 * u)), lerp(b.y + 1, far2.y, u * (1.2 - .2 * u)), lerp(b.z, far2.z, u * u) + 3 * sin(u * PI)); a.ground = a.pos.y - 5; q.tuck = .8; q.squash = 0; a.root.rotation.z = k * 17; s = clamp(1 - (k - .55) * 1.5, .05, 1); a.s = s; P.shadow.visible = false; } else if (!gone) { gone = 1; a.root.visible = false; twinkle(a.pos); hook('ting'); }
        if (k > 1.3 && k - dt <= 1.3) { mood('smug', [-.06, -.35, .05]); arm(0, 'hips', 6); arm(1, 'hips', 6); hook('hmph'); } return k < 4;
      });
    };
  }
  function twinkle(p) { const [x, y] = set.pop; x.position.copy(p); y.position.copy(p); let t = 0; Stage.tick.add(dt => { t += dt; const k = sin(clamp(t / .7) * PI); x.material.opacity = y.material.opacity = k; x.scale.set(16 * k + .01, .9 * k + .01, 1); y.scale.set(.9 * k + .01, 16 * k + .01, 1); if (t > .7 || Stage.name !== 'lair') { x.material.opacity = y.material.opacity = 0; return false; } }); }

  /* Film three: all five right. She does not take it well. */
  function beaten() {
    hook('hush'); const a = Stage.actor(set.who), P = a && a.person; D.clear(); calm(9); const c = A.root.position, FALL = 3.55, r = A.root.rotation; if (P) P.setMood('happy', 3);
    D.at(.15, () => { mood('shout', [-.12, 0, 0], [-.08, 0, 0]); arms('cheeks', 9); FACE.shout.red = 1; speak('no', LINES().cross.no); hook('steam'); }); D.run((t, dt) => { if (t > .2 && t < FALL) { Stage.shake(.2); if (Math.random() < dt * 30) for (const k of [-1, 1]) { A.at(k * 1.45, .1, -.1, v3); steam(v3, k); } } return t < FALL; }, () => { FACE.shout.red = .75; });
    D.at(2.35, () => { if (!a) return; P.setMood('happy', 1); P.bump(1.5); Stage.toss('pie', v1.copy(a.pos).add(v2.set(.4, 2.4, .5)), () => A.at(0, .1, 1.5, V()), .75, () => { pie(); hook('splat', 1); Stage.shake(.6); set.flash = .6; mood('shock', [-.45, 0, .12], [-.2, 0, 0]); arms('claw', 12); M.say = null; }, { s: 3.3, h: 3.4 }); });
    // round and round, and over she goes
    D.at(FALL - .1, () => { mood('shock', [-.3, 0, .2], [-.1, 0, .1]); hook('timber'); }); D.at(FALL, () => D.run((t, dt) => { const w = Math.min(t, 1.1); if (t < 1.1) { r.z = sin(t * 7) * .1; r.x = -.06 * t; for (const i of [0, 1]) { const q = A.arms[i]; q.pose = 'open'; q.k = 20; q.to.set(q.s * (4.6 + cos(t * 15 + i * 3) * 1), 5.4 + sin(t * 15 + i * 3) * 1.5, 1.4); } } else { const k = t - 1.1; r.x = -.066 - 1.5 * k * k; c.y = HOME.y - 15 * k * k; c.z = HOME.z - 3 * k; if (k > 1.25) { A.root.visible = false; hook('boom', 1.4); hook('crash'); Stage.shake(1.5); set.flash = 1.6; for (let i = 0; i < 9; i++) Stage.FX.splash((i - 4) * 2.4, -3.4, -9, 5, 1.7, ['#a06aff', '#ff9ae0', '#ffffff']); return false; } } }));
    D.at(FALL + 2.6, () => { if (P) { P.setMood('dance', 20); a.root.rotation.z = 0; } Stage.FX.confetti(0, 3, .4, 110, 3.4); hook('hooray'); });
    // one last word
    D.at(FALL + 3.1, () => { r.set(0, 0, 0); A.root.scale.setScalar(K); c.set(HOME.x - 3.4, HOME.y - 14, HOME.z + 1); A.root.visible = true; for (const q of A.arms) { q.to.set(q.s * 3.5, q.s > 0 ? 9.5 : 1, .4); q.at.copy(q.to); q.pole.set(q.s, .1, -.3); q.pose = q.s > 0 ? 'point' : 'fist'; q.k = 12; } M.say = null; const wd = speak('still', LINES().cross.still, { quiet: 1, from: V(HOME.x + 3.6, HOME.y + 10.9, HOME.z + 1.8) }); D.run(t => { c.y = HOME.y - 15 + 5.2 * ease.outBack(clamp(t / .45)) - 9 * clamp((t - wd - .1) / .5) ** 2; A.arms[0].to.x = 3.5 + sin(t * 13) * .3; if (t > wd + .6) { A.root.visible = false; hook('plop'); return false; } }); });
  }

  return { step, grab, arrive, thrown, beaten, question, answer, speak, stand, calm, mood, arm, arms, armTo, inHer, snack, boom, steam, crumbs, pie, planet, view, cam, D, M, K, HOME, FACE, POSE, TANTRUM, shadows, get her() { return A || (A = Anna.get()); }, get set() { return set; }, get snacks() { return snacks; } };
})();
