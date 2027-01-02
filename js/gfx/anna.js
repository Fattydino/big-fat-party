/* 2018 Anna. Enormous, furious and super hench. She eats planets, she loves Rozi and Libby, and everything is Dino's fault.
   She is modelled out of clay (Geo.clay), once, the first time anybody needs her. From the waist up: nobody has ever seen her feet.
   Her own size: waist at 0, top of the head at about 8.5. The lair and the map make her as big as they like. */
const Anna = (() => {
  const { clamp, lerp, damp, TAU, ease } = U, PI = Math.PI, sin = Math.sin, cos = Math.cos, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  const { part, merge, sub, sph, cyl, cone, tor, rbox, clay, egg, sausage, brick, model } = Geo;
  const both = f => (x, y, z) => f(x < 0 ? -x : x, y, z), cut = (a, b, k) => -Geo.stick(-a, -b, k);   // the left half is the right half in a mirror; cut = only what is inside both, with soft edges

  // ---- the clay ------------------------------------------------------------------------------------
  const TORSO = both(model([
    [egg(0, 2.95, -.05, 2.8, 2.15, 1.5)], [egg(0, .78, .42, 2.05, 1.4, 1.5), .7], [egg(0, -1, 0, 2.1, 1.5, 1.5), .6],   // ribs, belly (only a tiny bit fat), hips
    [egg(2.5, 3.0, -.35, 1.1, 1.85, 1.05, [0, 0, -.34]), .4], [egg(1.38, 3.62, .9, 1.58, 1.02, .8, [0, .22, .08]), .22],   // the big muscles at the sides and the slab of a chest
    [egg(.52, 2.28, 1.3, .5, .32, .28), .12], [egg(.55, 1.62, 1.55, .52, .32, .28), .12],   // something like a six-pack
    [sausage([.45, 5.75, -.4], [3.2, 4.8, -.25], 1.05, .9), .5], [sausage([0, 4.45, -.2], [3, 4.45, -.15], 1), .45], [sausage([0, 4.6, -.1], [0, 6.6, -.15], 1.12, 1.02), .35],   // shoulders right up to the ears, and a neck as wide as the head
    [sausage([.3, 4.75, 1.02], [1.02, 6.3, .2], .19, .25), .22], [sausage([.35, 4.72, 1.22], [2.9, 5.12, .5], .16), .18], [egg(0, .5, 1.95, .13, .17, .3), -.14]   // cords in the neck, collar bones, belly button
  ]));
  const HOLE = model([[egg(0, 6, 1.1, 1.85, 1.95, 2.1)], [egg(4.3, 4.15, 0, 1.5, 2.25, 2.6), .01]]);
  const edge = (x, y, z) => Math.max(1.12 + .1 * cos(x * 1.4) - y, -HOLE(x < 0 ? -x : x, y, z)), VEST = (x, y, z) => Math.max(TORSO(x, y, z) - .085, edge(x, y, z)), TRIM = (x, y, z) => { const a = TORSO(x, y, z) - .09, b = edge(x, y, z); return Math.sqrt(a * a + b * b) - .085; };
  const veins = (l, r = .055) => l.slice(1).map((b, i) => [sausage(l[i], b, r), .1]);   // she is so strong that they stick out
  const UPPER = model([[sausage([0, -.1, 0], [0, -2.8, 0], .92, .66)], [egg(0, .05, 0, 1.45, 1.42, 1.4), .3], [egg(0, -1.66, .54, .86, 1.02, .84), .12], [egg(.05, -1.5, -.52, .84, 1.14, .72), .14], ...veins([[.5, -.5, 1.28], [.34, -1.1, 1.3], [.42, -1.7, 1.36], [.2, -2.3, 1.12]])]);   // shoulder, biceps in front, triceps behind
  const FORE = model([[sausage([0, .1, 0], [0, -2.65, 0], .66, .48)], [egg(.36, -.78, .06, .6, 1.1, .72), .2], [egg(-.34, -.74, -.06, .58, 1.04, .7), .2], [egg(0, 0, -.25, .5, .52, .48), .2], ...veins([[.1, -.2, .76], [.3, -.8, .8], [.12, -1.4, .7], [.2, -1.9, .56]], .05)]);
  const SKULL = model([[egg(0, .38, -.12, 1.27, 1.32, 1.27)], [brick(0, -.5, .2, .98, .55, .82, .4), .5]]);
  const HEAD = both(model([
    [SKULL], [egg(0, -1.02, .78, .6, .36, .42), .28], [egg(.78, -.18, .72, .46, .4, .42), .3], [egg(1, -.72, .1, .3, .42, .5), .25],   // chin, cheeks, and the jaw of somebody who chews planets
    [sausage([.1, .55, 1.12], [.92, .86, .72], .2, .17), .2], [egg(.5, .32, 1.34, .4, .34, .42), -.16],   // angry ridge over the eyes, and somewhere to put them
    [sausage([0, .42, 1.12], [0, .08, 1.3], .15, .2), .16], [egg(.17, -.02, 1.22, .16, .13, .17), .08], [egg(.1, -.12, 1.33, .06, .055, .1), -.06], [egg(1.3, .08, -.12, .13, .34, .25, [0, -.3, 0]), .1]   // nose, nostrils, ears
  ]));
  const bent = (x, l, r, r2) => l.slice(1).map((b, i) => [sausage(l[i], b, lerp(r, r2, i / (l.length - 1)), lerp(r, r2, (i + 1) / (l.length - 1))), i ? .05 : .1]), FX = [-.5, -.17, .17, .5];
  const FIST = [[brick(0, -.72, -.02, .66, .6, .36, .3)], ...FX.flatMap(x => bent(x, [[x, -1.2, -.05], [x * 1.02, -1.46, .42], [x, -1.05, .72], [x * .96, -.72, .52]], .215, .2)), ...bent(0, [[.55, -.4, .15], [.72, -.85, .6], [.22, -1.12, .94]], .25, .2)];
  const HANDS = {
    fist: model(FIST), point: model([...FIST.slice(0, 10), ...bent(0, [[.5, -1.2, -.02], [.52, -2.1, .02], [.52, -2.95, 0]], .225, .175), ...FIST.slice(13)]),
    open: model([[brick(0, -.75, 0, .68, .62, .28, .26)], ...FX.flatMap((x, i) => bent(x, [[x, -1.2, 0], [x * 1.5, -1.85 - (i % 3 ? .1 : 0), .1], [x * 1.75, -2.25 - (i % 3 ? .12 : 0), .5], [x * 1.7, -2.3 - (i % 3 ? .12 : 0), .92]], .215, .165)), ...bent(0, [[.5, -.4, .1], [1.12, -.85, .4], [1.22, -1.25, .88]], .26, .19)]),
    grip: model([[brick(0, -.75, 0, .68, .62, .28, .26)], ...FX.flatMap((x, i) => bent(x, [[x, -1.2, 0], [x * 1.14, -1.95 - (i % 3 ? .08 : 0), .36], [x * 1.2, -2.26 - (i % 3 ? .1 : 0), 1], [x * 1.16, -2.06 - (i % 3 ? .1 : 0), 1.64]], .22, .175)), ...bent(0, [[.5, -.4, .12], [.72, -.24, .72], [.62, -.25, 1.3], [.42, -.55, 1.84]], .27, .2)])   // round something fat, like a bottle: the middle of that is at 0, -1.25, 1.08
  };

  // ---- paint ---------------------------------------------------------------------------------------
  const C = new THREE.Color(), SKIN = new THREE.Color('#f6b48a'), SHADE = new THREE.Color('#c0603f'), WARM = new THREE.Color('#ff8f78');
  // The deeper a dent, the darker it is, so every muscle shows even on a small phone.
  const dent = (f, x, y, z, a, b, c, d) => clamp(f(x + a * d, y + b * d, z + c * d) / d);
  const skin = (f, more) => (x, y, z, a, b, c) => { C.copy(SHADE).lerp(SKIN, .18 + .5 * dent(f, x, y, z, a, b, c, .5) + .36 * dent(f, x, y, z, a, b, c, .16)); if (more) more(x, y, z); return C; };
  const cloth = (f, lo, hi) => { const p = new THREE.Color(lo), q = new THREE.Color(hi); return (x, y, z, a, b, c) => C.copy(p).lerp(q, .1 + .55 * dent(f, x, y, z, a, b, c, .55) + .35 * dent(f, x, y, z, a, b, c, .18)); };

  // A lock of hair: thin at the root, thick in the middle, a point at the end, with grooves in it. flat = how squashed it is against the head.
  const ROOT = new THREE.Color('#b3722a'), GOLD = new THREE.Color('#ffc93a'), TIP = new THREE.Color('#fff1a6');
  function lock(pts, w, flat = .5, dark = .18, tone = 0) {
    const cv = Geo.curve(pts), N = 18, R = 10, P = [], K = [], I = [], t = V(), n = V(), b = V(), p = V(); for (let i = 0; i <= N; i++) {
      const u = i / N; cv.getPoint(u, p); cv.getTangent(u, t); n.set(p.x, p.y * .25, p.z + .1); n.addScaledVector(t, -n.dot(t)).normalize(); b.crossVectors(t, n); const q = w * Math.pow(sin(PI * clamp(.1 + .9 * Math.pow(u, .8))), .8) + .002;
      for (let j = 0; j < R; j++) { const a = j / R * TAU, g = 1 + .1 * cos(a * 5 + u * 5 + pts[0][2] * 9), x = cos(a) * q * g, y = sin(a) * q * flat * g; P.push(p.x + b.x * x + n.x * y, p.y + b.y * x + n.y * y, p.z + b.z * x + n.z * y); C.copy(ROOT).lerp(GOLD, clamp((u + tone) / dark)).lerp(TIP, clamp((u - .45 + tone) * 1.3) * .8).multiplyScalar(.86 + .2 * (g - .9) * 5 * .6); K.push(C.r, C.g, C.b); }
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < R; j++) { const a = i * R + j, c = i * R + (j + 1) % R; I.push(a, a + R, c, c, a + R, c + R); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); let c = 0; const k = new THREE.Color(); return part(g, () => { const o = c++ * 3; return k.setRGB(K[o], K[o + 1], K[o + 2]); });
  }
  function* hair() {
    const r = U.rng(2018), L = { l: [], r: [], b: [] }, w = k => (r() - .5) * k;
    const line = z => .98 - .62 * (1 - z) - .9 * Math.max(0, .1 - z) ** 2;   // where the hair starts
    L.b.push(part(clay((x, y, z) => Math.max(SKULL(x, y, z) - .2, line(z) - y), [-1.8, -1.5, -1.9], [1.8, 2.2, 1.6], .16), (x, y, z) => C.copy(ROOT).lerp(GOLD, .35 + .5 * clamp(y * .5)))); yield;
    for (const s of [-1, 1]) {
      const g = s < 0 ? L.l : L.r, part0 = .28;   // the parting is a bit to one side
      for (let i = 0; i < 7; i++) { const z = .82 - i * .27, f = z > .2 ? 1 : 0, out = 1.95 + w(.25) + (f ? 0 : .15); g.push(lock([[part0 + s * .04, 1.66 - z * z * .35, z * .95], [s * 1.02 + part0 * .4, 2.0 + w(.12) - z * z * .3, z], [s * (out - .15), 1.05, z * .95], [s * out, -.35 + w(.3), z + (f ? .2 : -.25)], [s * (out - .2 + w(.3)), -1.6, f ? 1.0 + w(.2) : -1.35], [s * (out + .2 + w(.4)), (f ? -2.3 : -2.7) + w(.3), f ? 1.45 : -1.55], [s * (out + .1 + w(.4)), (f ? -2.9 : -3.7) + w(.5), f ? 1.7 : -1.5]], .5 + w(.1), .5, .16, w(.12))); }
      // the bit that hangs down next to the face
      g.push(lock([[part0 + s * .05, 1.5, .85], [s * .85 + .12, 1.62, 1.02], [s * 1.35, .8, .95], [s * 1.5, -.3, .95], [s * 1.55, -1.25, 1.25], [s * 1.95, -2.1, 1.6], [s * 1.75, -2.75, 1.85]], .36, .6, .16, .05), lock([[part0 + s * .05, 1.55, .7], [s * 1.1 + .1, 1.85, .7], [s * 1.7, .7, .6], [s * 1.9, -.7, .75], [s * 1.85, -1.8, 1.3], [s * 2.3, -2.7, 1.6]], .3, .7, .14, .12));
      // and the bits that will not lie down
      for (let i = 0; i < 6; i++) { const z = .5 - i * .32; g.push(lock([[s * .7, 1.5, z], [s * 1.45, 1.95 + w(.3), z + w(.2)], [s * (2.0 + r() * .5), 1.75 + w(.6), z + w(.3)], [s * (2.45 + r() * .5), .9 + w(.9), z + w(.4)]], .13 + r() * .07, .8, .2, .2)); } yield;
    }
    for (let i = 0; i < 9; i++) { const x = (i - 4) / 4; L.b.push(lock([[x * .6, 1.45, -.75], [x * 1.35, 1.1, -1.4], [x * 1.85, -.4, -1.75], [x * 2.25 + w(.3), -2.1, -1.75], [x * 2.45 + w(.5), -3.5, -1.55], [x * 2.3 + w(.7), -4.7 + w(.8), -1.4]], .62, .5, .2, -.05)); }
    for (let i = 0; i < 5; i++) { const x = -.6 + i * .33; L.b.push(lock([[x, 1.55, .1 - i * .12], [x * 1.3, 2.05, -.05], [x * 1.7 + w(.3), 2.35 + r() * .35, w(.5)], [x * 2.2 + w(.5), 2.3 + w(.4), w(.9)]], .11, .8, .2, .25)); }
    return { l: merge(L.l), r: merge(L.r), b: merge(L.b) };
  }

  // ---- pictures that stick to her ------------------------------------------------------------------
  const paper = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  // Wrap a picture round clay. at(u, v) gives a place outside her and which way to go to bump into her.
  function sticker(f, nu, nv, at, off = .02) {
    const P = [], UV = [], I = [], p = V(), d = V(); for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv; at(u * 2 - 1, v * 2 - 1, p, d); for (let k = 0; k < 40; k++) { const q = f(p.x, p.y, p.z) - off; if (q < .002) break; p.addScaledVector(d, q * .8); } P.push(p.x, p.y, p.z); UV.push(u, v); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; I.push(a, a + 1, b, a + 1, b + 1, b); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  const fat = (g, text, x, y, size, w, fill = '#fff', line = '#1c0822', lw = .2) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; do { g.font = `${size}px 'Chango','Titan One','Arial Black',sans-serif`; size -= 4; } while (g.measureText(text).width > w && size > 20); g.lineWidth = size * lw; g.strokeStyle = line; g.strokeText(text, x, y); g.fillStyle = fill; g.fillText(text, x, y); };
  const year = () => paper(1024, 420, (g, w, h) => { fat(g, '2018', w / 2, h * .54, 340, w * .9, '#fff', '#1c0822', .16); });
  const tattoo = name => paper(512, 512, g => { g.translate(256, 236); g.beginPath(); g.moveTo(0, 190); g.bezierCurveTo(-270, 10, -200, -190, -70, -180); g.bezierCurveTo(-25, -176, 0, -140, 0, -110); g.bezierCurveTo(0, -140, 25, -176, 70, -180); g.bezierCurveTo(200, -190, 270, 10, 0, 190); g.fillStyle = '#e3203f'; g.lineWidth = 26; g.strokeStyle = '#4a1030'; g.stroke(); g.fill(); g.save(); g.rotate(-.1); g.fillStyle = '#fff3d6'; g.lineWidth = 16; g.strokeStyle = '#4a1030'; g.beginPath(); g.rect(-236, -62, 472, 118); g.stroke(); g.fill(); fat(g, name, 0, 2, 104, 440, '#4a1030', '#fff3d6', .01); g.restore(); });

  // ---- putting her together ------------------------------------------------------------------------
  const MY = -.58, JAW = .95;   // where her mouth is, and how far the jaw can drop
  const jawed = (y, z) => { const a = clamp((-.42 - y) / .53), b = clamp((z + .7) / 1.05); return a * a * (3 - 2 * a) * b * b * (3 - 2 * b); };
  function faceMat(rim) {
    const m = Look.addRim(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .42 }), ...rim), base = m.onBeforeCompile, u = m.userData.u = { uM: { value: new THREE.Vector4(MY, .7, .1, 0) }, uJ: { value: 0 } };
    // The jaw swings in the shader, and the mouth is a real hole: everything inside the lips is simply not drawn.
    m.onBeforeCompile = s => { base(s); Object.assign(s.uniforms, u);
      s.vertexShader = 'uniform float uJ;\nvarying vec3 vL;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        float jw = smoothstep(0.0, 1.0, clamp((-0.42 - position.y) / 0.53, 0.0, 1.0)) * smoothstep(0.0, 1.0, clamp((position.z + 0.7) / 1.05, 0.0, 1.0)); transformed.y -= uJ * jw; transformed.z -= uJ * jw * 0.14; vL = transformed;`);
      s.fragmentShader = 'uniform vec4 uM;\nvarying vec3 vL;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', `if (vL.z > 0.3) { float qx = abs(vL.x) / uM.y, qy = abs(vL.y - uM.x + uM.w * qx * qx) / uM.z; if (qx < 1.0 && pow(qx, 2.8) + pow(qy, 2.8) < 1.0) discard; }
        #include <clipping_planes_fragment>`); };
    m.customProgramCacheKey = () => 'annaface'; return m;
  }

  // A bit at a time: every yield is a chance for the game to draw a picture, so that nothing freezes while she is being made.
  function* build() {
    const G = () => new THREE.Group(), RIM = [.75, '#ff7ad0', 2.3], glow = [], mat = (o, rim = RIM) => { const m = Look.addRim(new THREE.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: .45 }, o)), ...rim); glow.push(m); return m; }, skinM = mat({}), clothM = mat({ roughness: .6 }, [.5, '#ff7ad0', 2.3]), hairM = mat({ roughness: .5 }, [.9, '#ffd9a0', 2.6]), faceM = faceMat(RIM); glow.push(faceM);
    const mesh = (g, m = skinM, cast = true, get = false) => { const x = new THREE.Mesh(g, m); x.castShadow = cast; x.receiveShadow = get; return x; }, A = { root: G(), body: G(), head: G() }; A.root.add(A.body); A.head.position.set(0, 6.95, .25); A.head.scale.setScalar(1.14);
    const belt = new THREE.Color('#1c1030');
    A.body.add(mesh(part0(clay(TORSO, [-5, -2.6, -2.4], [5, 7.3, 2.6], .17), skin(TORSO, (x, y) => { if (y < -.35) C.copy(belt); })), skinM, true, true)); yield; A.body.add(mesh(part0(clay(VEST, [-4, .8, -2.4], [4, 6.4, 2.7], .14), cloth(VEST, '#8a0f5c', '#ff3fa4')), clothM, true, true)); yield; A.body.add(mesh(part0(clay(TRIM, [-4, .8, -2.4], [4, 6.4, 2.7], .085), '#1c0b28'), clothM), A.head); yield;
    const yr = mesh(sticker(VEST, 30, 12, (u, v, p, d) => { p.set(u * 2.0, 2.98 + v * .82, 4); d.set(0, 0, -1); }), new THREE.MeshStandardMaterial({ map: year(), transparent: true, roughness: .6, polygonOffset: true, polygonOffsetFactor: -2 }), false, true); A.body.add(yr);
    { const P = [], heart = both(sausage([0, -.2, 0], [.15, .1, 0], .07, .165)), pts = []; for (let i = 0; i <= 26; i++) { const u = i / 13 - 1, x = 1.42 * sin(u * 1.5) * (1 - .12 * u * u), y = 4.36 + 1.5 * Math.pow(Math.abs(u), 2.1); let z = 3; for (let k = 0; k < 40; k++) { const q = Math.min(VEST(x, y, z), TORSO(x, y, z)) - .07; if (q < .004 || z < -1.2) break; z -= q * .8; } pts.push([x, y, z]); }
      pts.forEach((q, i) => { if (i && i < 26) P.push(part(sph(.085, 8, 6), '#ffcf33', { p: q }), part(sph(.085, 8, 6), '#ffe27a', { p: [(q[0] + pts[i - 1][0]) / 2, (q[1] + pts[i - 1][1]) / 2, (q[2] + pts[i - 1][2]) / 2] })); }); P.push(part(clay((x, y, z) => heart(x, y, z * 1.5) * .7, [-.45, -.4, -.3], [.45, .4, .3], .05), '#ffcf33', { p: [0, 4.06, pts[13][2] + .34], s: 1.4, r: [-.2, 0, 0] })); A.body.add(mesh(merge(P), mat({ roughness: .3, metalness: .1 }))); }

    // arms: shoulder, elbow, wrist
    const pink = '#ff2f8f', claws = (pose, l) => l.map(([x, y, z, a]) => part(sph(.15, 10, 8), pink, { p: [x, y, z], s: [.95, .5, 1.25], r: [a, 0, 0] }));
    const NAILS = { fist: [], point: claws('point', [[.52, -3.08, .06, 1.4]]), open: claws('open', [[-.85, -2.42, 1.05, .2], [-.3, -2.56, 1.05, .2], [.3, -2.56, 1.05, .2], [.85, -2.42, 1.05, .2], [1.26, -1.36, 1.02, .4]]), grip: claws('grip', [[-.58, -2.1, 1.8, -.6], [-.2, -2.2, 1.8, -.6], [.2, -2.2, 1.8, -.6], [.58, -2.1, 1.8, -.6], [.39, -.52, 2.02, .5]]) };
    const hg = {}; for (const k in HANDS) { hg[k] = merge([part(clay(HANDS[k], [-1.3, k === 'grip' ? -2.7 : -3.3, -.6], [1.6, .3, k === 'grip' ? 2.2 : 1.5], .095), skin(HANDS[k])), ...NAILS[k]]); yield; }
    const spikes = [part(cyl(.56, .6, .5, 24), '#17091f', { p: [0, -2.15, 0] })]; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; spikes.push(part(cone(.11, .34, 8), ['#8f93ab', '#ffffff'], { p: [cos(a) * .7, -2.15, sin(a) * .7], r: [0, -a, -PI / 2], order: 'YXZ' })); }
    const beads = ['#ff5fa8', '#ffd21f', '#38c8ff', '#7be04a', '#ffffff', '#b45cff'], bff = []; for (const [y, k] of [[-1.98, 0], [-2.28, 3]]) for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; bff.push(part(sph(.1, 8, 6), beads[(i + k) % 6], { p: [cos(a) * .58, y, sin(a) * .58] })); }
    const up = merge([part(clay(UPPER, [-1.9, -3.8, -1.9], [1.9, 1.9, 1.9], .13), skin(UPPER))]); yield; const fo = part(clay(FORE, [-1.35, -3.4, -1.2], [1.35, 1, 1.2], .115), skin(FORE)); yield;
    A.arms = [1, -1].map((s, i) => {
      const u = G(), e = G(), w = G(), swell = G(), x = G(); u.position.set(s * 3.5, 4.45, -.1); x.scale.x = s; x.add(mesh(up, skinM, true, true)); swell.add(x); u.add(swell); const ink = mesh(sticker(UPPER, 12, 12, (a, b, p, d) => { const q = a * .62 + s * .95, h = -1.32 + b * .68; p.set(sin(q) * 2.4, h, cos(q) * 2.4); d.set(-sin(q), 0, -cos(q)); }), new THREE.MeshStandardMaterial({ map: tattoo(s > 0 ? 'ROZI' : 'LIBBY'), transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 }), false, true); swell.add(ink);
      const fm = mesh(merge([fo, ...(i ? bff : spikes)]), skinM, true, true); fm.scale.x = s; e.add(fm); const hand = {}, h = G(); h.scale.x = s; h.position.y = 0; for (const k in hg) { hand[k] = mesh(hg[k], skinM); hand[k].visible = k === 'fist'; h.add(hand[k]); } w.add(h); A.body.add(u, e, w);
      return { s, u, e, w, h, hand, swell, pose: 'fist', to: V(s * 2.7, .5, .9), at: V(s * 2.7, .5, .9), pole: V(s, .1, -.5), roll: 0, rollAt: 0, flop: 0, flopAt: 0, k: 7, bend: 0 };
    });

    // ---- the face
    const H = A.head, zAt = (() => { const n = 26, x0 = -1.1, y0 = -1.45, d = 2.2 / n, Z = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { let z = 2.2; for (let k = 0; k < 50; k++) { const q = HEAD(x0 + i * d, y0 + j * d * .75, z); if (q < .004 || z < .1) break; z -= q * .8; } Z.push(z); } return (x, y) => { const a = clamp((x - x0) / d, 0, n - .001), b = clamp((y - y0) / (d * .75), 0, n - .001), i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, o = j * (n + 1) + i; return lerp(lerp(Z[o], Z[o + 1], u), lerp(Z[o + n + 1], Z[o + n + 2], u), v); }; })();
    yield;
    H.add(mesh(part0(clay(HEAD, [-1.7, -1.7, -1.7], [1.7, 1.95, 1.75], .105), skin(HEAD, (x, y, z) => { const c = Math.hypot((Math.abs(x) - .82) * 1.3, y + .2, (z - .8) * .7); C.lerp(WARM, clamp(.62 - c) * .9); C.lerp(WARM, .3 * clamp((z - 1.12) * 4) * clamp((.34 - Math.abs(y - .05)) * 5)); })), faceM)); yield;
    const IN = []; IN.push(part(new THREE.SphereGeometry(1, 24, 16), (x, y, z) => C.set('#35020f').lerp(new THREE.Color('#a8183c'), clamp(.25 + z * .5 + Math.abs(y) * .5 - .1) ** 2), {})); const inside = mesh(merge(IN), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthFunc: 1 }), false); inside.renderOrder = -1;   // there is a neck in there, so it has to be painted over
    A.body.children.forEach(m => { if (m.isMesh) m.renderOrder = -2; });
    const teeth = (y, n, h, w, up) => { const P = []; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * w, big = up && Math.abs(i - (n - 1) / 2) < 1.1 ? 1.1 : 1; P.push(part(rbox(w * .95, h * big, .17, .055, 2), up ? ['#ffffff', '#f6ead2'] : ['#f6ead2', '#ffffff'], { p: [x, y - (up ? (big - 1) * h / 2 : 0), zAt(x, y + .0) - .2], r: [0, x * .55, 0] })); } return mesh(merge(P), toothM, false); }, toothM = mat({ roughness: .25 }, [.25, '#ffffff', 3]);
    const top = teeth(-.5, 8, .27, .19, 1), jaw = G(), low = teeth(-.76, 8, .24, .18, 0), tongue = mesh(merge([part(sph(1, 18, 12), ['#c41f4f', '#ff6f92'], { p: [0, -.86, .52], s: [.5, .2, .6], r: [.12, 0, 0] })]), toothM, false); jaw.add(low, tongue); const bell = mesh(merge([part(sph(.11, 10, 8), '#ff5f86', { p: [0, -.84, .42], s: [1, 1.5, 1] })]), toothM, false); H.add(inside, top, jaw, bell);
    const LN = 44, LR = 8, lipG = new THREE.BufferGeometry(), lp = new Float32Array((LN + 1) * LR * 3), ln = new Float32Array(lp.length), li = []; for (let i = 0; i < LN; i++) for (let j = 0; j < LR; j++) { const a = i * LR + j, c = i * LR + (j + 1) % LR; li.push(a, a + LR, c, c, a + LR, c + LR); } lipG.setAttribute('position', new THREE.BufferAttribute(lp, 3)); lipG.setAttribute('normal', new THREE.BufferAttribute(ln, 3)); lipG.setIndex(li); const lips = mesh(lipG, mat({ vertexColors: false, color: '#d0346a', roughness: .3 }, [.3, '#ffd0e0', 2.6]), false); lips.frustumCulled = false; H.add(lips);

    const eyeG = merge([part(sph(.41, 30, 22), (x, y, z) => C.set('#ffffff').lerp(WARM, clamp((.3 - z) * 2.4) * .5))]), ring = (a, c0, c1, b = 0) => { const P = [], m = 7; for (let i = m; i >= 0; i--) { const q = lerp(b, a, i / m); P.push([sin(q) * .416, cos(q) * .416]); } return part(new THREE.LatheGeometry(P.map(p => new THREE.Vector2(p[0], p[1])), 36), (x, y, z) => { const q = Math.acos(clamp(y / .416, -1, 1)); return C.set(c0).lerp(new THREE.Color(c1), clamp((q - b) / (a - b))).multiplyScalar(1 - .1 * Math.abs(sin(Math.atan2(x, z) * 9))); }, { r: [PI / 2, 0, 0] }); };
    const irisG = merge([ring(.5, '#7fe3ff', '#0b6fe8', .2), ring(.58, '#0b3f9e', '#062a70', .495)]), pupilG = merge([part(new THREE.SphereGeometry(.42, 24, 6, 0, TAU, 0, .225).rotateX(PI / 2), '#05030c')]), shineG = merge([part(sph(.06, 10, 8), '#ffffff', { p: [-.1, .09, .395] }), part(sph(.03, 8, 6), '#ffffff', { p: [.1, -.1, .4] })]);
    const lidG = merge([part(new THREE.SphereGeometry(.442, 28, 12, 0, TAU, 0, PI / 2), (x, y, z) => C.set('#a8487a').lerp(SKIN, clamp((y - .16) * 3.2)))]), lineG = merge([part(tor(.446, .034, PI * 1.02, 8, 30), '#1a0612', { r: [PI / 2, 0, -.03], s: [1, 1, 1] }), ...[.25, .55, .85].map(a => part(cone(.032, .2, 6), '#1a0612', { p: [cos(a) * .5, .02 + a * .02, sin(a) * .5], r: [.5, 0, -1.1 + a * .6] }))]), bagG = merge([part(new THREE.SphereGeometry(.436, 24, 8, 0, TAU, PI * .5, PI * .5), C.copy(SKIN).lerp(SHADE, .35).clone())]);
    const plainM = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }), brow = model([[sausage([-.5, -.1, 0], [.12, .07, .02], .17, .16)], [sausage([.12, .07, .02], [.46, .03, -.12], .15, .09), .06], [sausage([.46, .03, -.12], [.72, -.12, -.3], .09, .015), .05]]), browG = merge([part(clay((x, y, z) => brow(x, y, z * 1.25) * .8, [-.8, -.4, -.5], [.9, .4, .35], .055), (x, y) => C.set('#4a2a14').lerp(new THREE.Color('#8a5526'), clamp((x + .1) * 1.1)))]);
    A.eyes = [1, -1].map(s => { const g = G(), ball = G(), iris = mesh(irisG, toothM, false), pup = mesh(pupilG, plainM, false), lid = G(), tilt = G(); g.position.set(s * .5, .33, .9); ball.add(iris, pup); g.add(mesh(eyeG, toothM, false), ball, mesh(shineG, plainM, false)); const bag = mesh(bagG, faceMatPlain(), false); g.add(bag); const l = mesh(lidG, faceMatPlain(), false), ln2 = mesh(lineG, toothM, false); ln2.scale.x = s; lid.add(l, ln2); tilt.add(lid); g.add(tilt); H.add(g); return { s, g, ball, iris, pup, lid, tilt, bag }; });
    function faceMatPlain() { return A.plain || (A.plain = mat({ roughness: .42 })); }
    A.brows = [1, -1].map(s => { const g = G(), b = mesh(browG, hairM, true); b.scale.x = s; g.position.set(s * .52, .9, 1.27); g.add(b); H.add(g); return g; });
    { const P = []; for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; P.push(part(Geo.tube([[.36, .1, 0], [.14, .14, .03], [.1, .36, 0]], .062, 12, 8), ['#ff2a3a', '#ff5a4a'], { r: [0, 0, a - PI / 4] })); } A.vein = mesh(merge(P), plainM, false); A.vein.position.set(2.05, 1.9, 1.3); A.vein.rotation.set(-.1, .25, .2); H.add(A.vein); }
    A.hoops = [1, -1].map(s => { const g = G(); g.position.set(s * 1.38, -.22, -.08); g.add(mesh(merge([part(tor(.4, .05, TAU, 10, 32), '#ffcf33', { p: [0, -.4, 0], r: [0, .5 * s, 0] })]), toothM)); H.add(g); return g; });
    { const y0 = (x, z) => .98 + z * .12 + Math.abs(x) * .03, band = (off, h, c) => part(clay((x, y, z) => cut(SKULL(x, y, z) - off, Math.abs(y - y0(x, z)) - h, .07), [-1.8, .5, -1.8], [1.8, 1.7, 1.7], .09), c); H.add(mesh(merge([band(.27, .22, '#ff2f8f'), band(.345, .08, '#ffffff')]), clothM)); }
    yield; const hr = yield* hair(); yield; A.hair = ['l', 'r', 'b'].map(k => { const g = G(); g.position.set(0, 1.1, 0); const m = mesh(hr[k], hairM, true, true); m.position.y = -1.1; g.add(m); H.add(g); return { k, g, v: [0, 0], a: [0, 0] }; });

    // ---- how she moves ------------------------------------------------------------------------------
    const F = A.face = { open: 0, grit: 1, curve: .16, wide: 0, brow: .5, rise: 0, lid: .42, squint: .5, pupil: 1, red: 0, x: 0, y: 0, puff: 0 }, W = A.want = Object.assign({}, F); A.turn = [0, 0, 0]; A.turnAt = [0, 0, 0]; A.lean = [0, 0, 0]; A.leanAt = [0, 0, 0]; A.up = 0; A.t = 0; A.puffed = .5; A.power = 0; A.chew = 0; let blink = 2, lastT = [0, 0];
    const a1 = V(), a2 = V(), a3 = V(), X = V(), Y = V(), Z = V(), M4 = new THREE.Matrix4(), L1 = 2.75, L2 = 2.65;
    function reach(a, dt) {
      a.at.lerp(a.to, 1 - Math.exp(-a.k * dt)); const S = a.u.position, d = a1.copy(a.at).sub(S), far = clamp(d.length(), .9, L1 + L2 - .02); d.normalize(); const c = clamp((L1 * L1 + far * far - L2 * L2) / (2 * L1 * far), -1, 1), h = L1 * c, q = L1 * Math.sqrt(1 - c * c), p = a2.copy(a.pole).addScaledVector(d, -a.pole.dot(d)).normalize(), E = a3.copy(S).addScaledVector(d, h).addScaledVector(p, q);
      // the upper arm: -y runs to the elbow, +z (the biceps) is on the inside of the bend
      Y.copy(S).sub(E).normalize(); Z.copy(p).negate(); Z.addScaledVector(Y, -Z.dot(Y)).normalize(); X.crossVectors(Y, Z); M4.makeBasis(X, Y, Z); a.u.quaternion.setFromRotationMatrix(M4); a.e.position.copy(E);
      const T = a.w.position.copy(S).addScaledVector(d, far); Y.copy(E).sub(T).normalize(); Z.copy(p).negate(); Z.addScaledVector(Y, -Z.dot(Y)).normalize(); X.crossVectors(Y, Z); M4.makeBasis(X, Y, Z); a.e.quaternion.setFromRotationMatrix(M4); a.w.quaternion.copy(a.e.quaternion); a.rollAt = damp(a.rollAt, a.roll, a.k, dt); a.h.rotation.y = a.rollAt; a.flopAt = damp(a.flopAt, a.flop, 22, dt); a.h.rotation.x = a.flopAt; a.bend = 1 - far / (L1 + L2); const f = clamp(a.bend * 1.6) * (.5 + .5 * A.power); a.swell.scale.set(1 + f * .2, 1, 1 + f * .26); for (const k in a.hand) a.hand[k].visible = k === a.pose;
    }
    function mouth() {
      const J = F.open * JAW, yt = MY + .1 + .05 * F.open + .09 * F.grit, yb0 = MY - .06 - .2 * F.grit, yb = yb0 - J * jawed(yb0 - .12, 1), w = .66 + .1 * F.grit + .08 * F.open + F.wide * .1, yc = (yt + yb) / 2, h = Math.max(.012, (yt - yb) / 2), u = faceM.userData.u; u.uJ.value = J; u.uM.value.set(yc, w, h, F.curve);
      jaw.position.set(0, -J * .71 + .2 * (1 - F.grit) * Math.min(1, F.open * 2), -J * .1); jaw.rotation.x = J * .12; top.visible = low.visible = h > .03; inside.position.set(0, yc - .05, .42); inside.scale.set(w * 1.18, h * 1.25 + .12, .78); bell.visible = F.open > .55; bell.position.y = -.1 * F.open;
      let o = 0; for (let i = 0; i <= LN; i++) { const t = i / LN * TAU, c = cos(t), s = sin(t), k = Math.pow(Math.pow(Math.abs(c), 2.8) + Math.pow(Math.abs(s), 2.8), -1 / 2.8), x = c * k * w, qx = Math.abs(c * k), y = yc + s * k * h - F.curve * qx * qx; let y0 = y; if (J > .01) { let a = -1.5, b = .6; for (let g = 0; g < 14; g++) { y0 = (a + b) / 2; if (y0 - J * jawed(y0, 1) < y) a = y0; else b = y0; } } const z = zAt(x, y0) - J * .14 * jawed(y0, 1), r = (.075 + .03 * (s > 0 ? 1 - Math.abs(c) : 1.25 * Math.abs(s))) * (1 - .35 * Math.pow(Math.abs(c), 6)), nx = c * .9, ny = s; for (let j = 0; j < LR; j++) { const a = j / LR * TAU, p = cos(a), q = sin(a), X1 = nx * p, Y1 = ny * p, Z1 = q; lp[o] = x + X1 * r; lp[o + 1] = y + Y1 * r; lp[o + 2] = z + Z1 * r * .8; const m = Math.hypot(X1, Y1, Z1) || 1; ln[o] = X1 / m; ln[o + 1] = Y1 / m; ln[o + 2] = Z1 / m; o += 3; } }
      lipG.attributes.position.needsUpdate = lipG.attributes.normal.needsUpdate = true;
    }
    const hot = new THREE.Color('#ff6a55'), cool = new THREE.Color('#ffffff');
    A.update = dt => {
      dt = Math.min(dt, .05); const t = A.t += dt; for (const k in F) F[k] = damp(F[k], W[k], k === 'open' ? 24 : k === 'red' ? 3 : 11, dt); for (let i = 0; i < 3; i++) { A.turnAt[i] = damp(A.turnAt[i], A.turn[i], 9, dt); A.leanAt[i] = damp(A.leanAt[i], A.lean[i], 7, dt); }
      const b = sin(t * 2.6), B = .012 + .018 * A.puffed, sh = F.open * .03 + F.red * .008; A.body.scale.set(1 + b * B * .6, 1 + b * B * .35, 1 + b * B); A.body.rotation.set(A.leanAt[0] + sin(t * 1.1) * .012, A.leanAt[1] + sin(t * .7) * .02, A.leanAt[2] + sin(t * .9) * .012); H.position.set(0, 6.95 + .12 * F.open, .25 + .5 * F.open); H.rotation.set(A.turnAt[0] + sin(t * 31) * sh * .6, A.turnAt[1] + sin(t * .8) * .03, A.turnAt[2] + sin(t * 37) * sh + sin(t * 1.3) * .015);
      for (const a of A.arms) reach(a, dt);
      blink -= dt; if (blink < -.12) blink = 2.5 + Math.random() * 3; const bl = blink < 0 ? 1 : 0; for (const e of A.eyes) { e.ball.rotation.set(-F.y * .42, F.x * .5, 0); e.iris.scale.set(1, 1, 1); const q = F.pupil; e.pup.scale.set(q, q, 1); e.pup.position.z = (1 - q) * -.0 + .004; const close = lerp(F.lid, 1.55, bl); e.lid.rotation.x = -PI / 2 + PI * .28 + close * .72; e.tilt.rotation.z = -e.s * .34 * clamp(F.brow * 1.5, -.6, 1); e.bag.rotation.set(lerp(.62, .2, clamp(F.squint + bl * .8)), 0, e.s * .1); }
      A.brows.forEach((g, i) => { const s = i ? -1 : 1; g.position.y = .9 + F.rise * .2 - Math.max(0, F.brow) * .1; g.rotation.z = s * F.brow * .78; g.position.x = s * (.54 - Math.max(0, F.brow) * .03); });
      const p = 1 + .16 * Math.max(0, sin(t * 7)) ** 3; A.vein.scale.setScalar((.35 + .75 * clamp(F.red * 1.4 + F.brow * .4)) * p); faceM.color.copy(cool).lerp(hot, F.red * (.8 + .12 * sin(t * 9))); A.plain.color.copy(faceM.color); mouth();
      const vx = (A.turnAt[1] - lastT[0]) / dt, vy = (A.turnAt[0] - lastT[1]) / dt; lastT = [A.turnAt[1], A.turnAt[0]]; for (const q of A.hair) { const s = q.k === 'l' ? -1 : q.k === 'r' ? 1 : 0, tx = -vy * .05 + F.open * (s ? -.05 : .1) + sin(t * 2 + s) * .012, tz = -vx * .03 + s * (F.open * .13 + F.red * .06) + sin(t * 1.6 + s * 2) * .014; q.v[0] += ((tx - q.a[0]) * 120 - q.v[0] * 9) * dt; q.v[1] += ((tz - q.a[1]) * 120 - q.v[1] * 9) * dt; q.a[0] += q.v[0] * dt; q.a[1] += q.v[1] * dt; q.g.rotation.set(clamp(q.a[0], -.3, .3) - A.turnAt[0] * .5 - A.leanAt[0] * .4, -A.turnAt[1] * .35, clamp(q.a[1], -.35, .35) - (A.turnAt[2] + A.leanAt[2]) * .75); }
      for (const g of A.hoops) g.rotation.set(clamp(-vy * .1, -.5, .5) + sin(t * 3) * .05, 0, clamp(-vx * .1, -.6, .6));
    };
    A.glow = (k, c) => { for (const m of glow) { const r = m.userData.rim; if (!r) continue; if (!r.was) r.was = r.value.clone(); if (c) r.value.set(c).multiplyScalar(k); else r.value.copy(r.was).multiplyScalar(k); } };
    A.at = (x, y, z, o = V()) => A.head.localToWorld(o.set(x, y, z)); A.mouth = o => A.at(0, MY - .3 * F.open, 1.35, o); A.update(.016); return A;
  }
  const part0 = (g, c) => merge([part(g, c)]);
  let one = null; let job = null; const step = () => { if (one) return true; const q = (job = job || build()).next(); if (q.done) one = q.value; return !!one; }, get = () => { while (!step()); return one; };   // step = one little bit more
  return { get, step, get ready() { return !!one; }, parts: { TORSO, VEST, UPPER, FORE, HEAD, HANDS } };
})();
