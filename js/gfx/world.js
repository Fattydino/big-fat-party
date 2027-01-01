/* The board: a chain of cake islands floating in a sea of slush, ending at the Grand Buffet. Built from a seed, so every game gets its own. */
const World = (() => {
  const { part, merge, sub, sph, cyl, cone, tor, cap, tube, rbox, bend, lump, smoothNormals } = Geo;
  const { TAU, clamp, lerp } = U, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const GAP = 2.35, BRIDGE = GAP * 2, SEA = -3.1;

  // Every space type: colour, picture and label. The rules live in the engine.
  const SPACES = {
    start: { c: '#ffffff', ring: '#ff2f3f', text: 'START' },
    quiz: { c: '#2f9dff', ring: '#ffffff', q: 1 },
    feast: { c: '#9b4dff', ring: '#ffffff', pic: 'cloche' },
    duel: { c: '#ff3347', ring: '#ffffff', pic: 'forkknife' },
    mini: { c: '#18c48f', ring: '#ffffff', pic: 'gamepad' },
    boost: { c: '#a8e02a', ring: '#ffffff', pic: 'fart', text: '+3', low: 1 },
    slip: { c: '#8a5a34', ring: '#ffe3b0', pic: 'bananaSkin', text: '-2', low: 1 },
    card: { c: '#ffc81f', ring: '#ffffff', pic: 'snackbox' },
    wheel: { c: '#ff6fc3', ring: '#ffffff', pic: 'wheel' },
    loo: { c: '#8fdcff', ring: '#ffffff', pic: 'toilet' },
    risk: { c: '#ff8a1f', ring: '#ffffff', pic: 'cookie', text: 'RISK', low: 1 },
    finish: { c: '#ffd21f', ring: '#ff2f3f', pic: 'burger' }
  };

  const ZONES = {
    meadow: { name: 'Broccoli Woods', top: ['#79d94a', '#a4ec5e'], drip: '#5cc036', sponge: ['#c98a4a', '#fff0d0', '#ff5a6e'], sprinkle: ['#ffffff', '#ffe14a', '#ff8fc8'], big: ['burger', 'broccoli', 'salad'], mid: ['broccoli', 'broccoli', 'carrot', 'tomato', 'sprout'], small: ['sprout', 'carrot'] },
    beach: { name: 'Donut Beach', top: ['#ffd98a', '#ffe9b0'], drip: '#ffc35e', sponge: ['#e0a05a', '#fff6df', '#38c8ff'], sprinkle: ['#ffffff', '#ff8a5a', '#8fe3ff'], big: ['donut', 'donutBlue', 'umbrella', 'whippy'], mid: ['umbrella', 'soda', 'donutChoc', 'whippy', 'sodaBlue'], small: ['donut', 'donutBlue', 'banana'] },
    volcano: { name: 'Mount Mozzarella', top: ['#ff7a45', '#ff9c5a'], drip: '#ffc21a', sponge: ['#8a2c18', '#ffcf3a', '#5a1c10'], sprinkle: ['#ffcf1f', '#3aa62a', '#c4281a'], big: ['volcano', 'pizza', 'cheese'], mid: ['pizza', 'chilli', 'hotsauce', 'cheese', 'tomato'], small: ['tomato', 'chilli', 'pizzaWhole'] },
    candy: { name: 'Candy Cove', top: ['#ff9ed4', '#ffc0e4'], drip: '#ff6fbb', sponge: ['#ffe9a8', '#ffffff', '#b16bff'], sprinkle: ['#ffffff', '#ffe14a', '#7be0ff', '#b16bff'], big: ['lollipop', 'cupcake', 'sweets', 'lollipopBlue'], mid: ['candycane', 'lollipop', 'lollipopBlue', 'cupcakeMint', 'sweets'], small: ['marshmallow', 'cupcake', 'macaron'] },
    ice: { name: 'Ice Cream Alps', top: ['#d9f1ff', '#ffffff'], drip: '#ffffff', sponge: ['#8b5a33', '#ff9ec8', '#fff0d0'], sprinkle: ['#ff5f9e', '#38c8ff', '#8b5a33'], big: ['icecream', 'whippy', 'icecream'], mid: ['icecream', 'whippy', 'marshmallow', 'snowman'], small: ['marshmallow', 'marshmallow'] },
    bakery: { name: 'Pancake Plains', top: ['#e8a95a', '#f4c07a'], drip: '#a34a0c', sponge: ['#c9782c', '#fff0d0', '#8a4524'], sprinkle: ['#fff3b8', '#8a4524', '#ff8fc8'], big: ['pancakes', 'cake', 'cookie', 'pie'], mid: ['cookie', 'pancakes', 'macaron', 'pie', 'cupcake'], small: ['macaron', 'cookie', 'choc'] },
    kebab: { name: 'Kebab Canyon', top: ['#f08a3a', '#ffab5a'], drip: '#fff6e6', sponge: ['#8a4524', '#c4692f', '#5cb824'], sprinkle: ['#5cb824', '#ff4a30', '#fff6e6'], big: ['doner', 'taco', 'doner'], mid: ['kebab', 'taco', 'doner', 'chilli', 'ketchup', 'mustard'], small: ['chilli', 'drumstick', 'nugget'] },
    movie: { name: 'Popcorn Park', top: ['#ff5a5a', '#ff7a6e'], drip: '#ffe14a', sponge: ['#ffffff', '#ff2f3f', '#ffffff'], sprinkle: ['#ffe14a', '#ffffff', '#ffffff'], big: ['popcorn', 'hotdog', 'fries', 'soda'], mid: ['popcorn', 'soda', 'fries', 'hotdog', 'star'], small: ['nugget', 'star', 'hotdog'] },
    loo: { name: 'Bog Bay', top: ['#8ee3e6', '#b6f3f0'], drip: '#ffffff', sponge: ['#ffffff', '#8a5a34', '#dfe8f5'], sprinkle: ['#ffffff', '#ffd21f', '#8a5a34'], big: ['toilet', 'looroll', 'poop'], mid: ['toilet', 'looroll', 'poop', 'looroll'], small: ['poop', 'looroll'] },
    xmas: { name: 'Christmas Dinner', top: ['#eef7ff', '#ffffff'], drip: '#ffffff', sponge: ['#6b3218', '#c22f3d', '#2f9a34'], sprinkle: ['#ff2f3f', '#2f9a34', '#ffd21f'], big: ['xmastree', 'pudding', 'turkey', 'gingerman'], mid: ['xmastree', 'gingerman', 'snowman', 'present', 'candycane', 'xmastree'], small: ['present', 'sprout', 'pudding'] },
    spooky: { name: 'Pumpkin Patch', top: ['#8a5ad6', '#a678ec'], drip: '#ff8a1f', sponge: ['#2a1a3a', '#ff8a1f', '#5b2b8a'], sprinkle: ['#ff8a1f', '#7be04b', '#ffffff'], big: ['pumpkin', 'pumpkin', 'lollipop'], mid: ['pumpkin', 'candycane', 'sweets', 'choc'], small: ['pumpkin', 'sweets', 'marshmallow'] }
  };

  const SKIES = {
    day: { name: 'Sunny', top: '#2f9bff', mid: '#8fd8ff', low: '#fff3d6', fog: '#bfe9ff', sea: ['#19b8d8', '#5fe6e6'], sun: '#fff1d6', power: 2.05, hemi: 1.0, sky: '#e6f3ff', ground: '#ffb9a0', cloud: '#ffffff' },
    sunset: { name: 'Golden hour', top: '#6a4bd8', mid: '#ff8fa0', low: '#ffd98a', fog: '#ffb3a0', sea: ['#ff5f8f', '#ffb06a'], sun: '#ffd2a0', power: 2.1, hemi: .95, sky: '#ffd9e8', ground: '#c46ad0', cloud: '#ffe0d0' },
    mint: { name: 'Milkshake morning', top: '#ff8fc8', mid: '#ffc9e0', low: '#fff6d8', fog: '#ffd3e2', sea: ['#ff7ab8', '#ffb8d8'], sun: '#fff4e0', power: 1.95, hemi: 1.05, sky: '#fff0f8', ground: '#ffc0a0', cloud: '#ffffff' },
    night: { name: 'Midnight snack', top: '#150f45', mid: '#3a2a8f', low: '#8a4fc8', fog: '#4a3a9f', sea: ['#2a1f8a', '#5a4fe0'], sun: '#c9d4ff', power: 1.55, hemi: 1.1, sky: '#a9b4ff', ground: '#7a4fc0', cloud: '#7a6fd8', stars: 1 }
  };

  /* Work out the whole layout from the seed. No graphics here, so the engine and tests can use it too. */
  function layout(n, seed, zones, sky) {
    const rowsPer = Math.max(1, Math.round((n * GAP / 5) / 14)), rows = rowsPer * 5, H = 5.7;
    const straight = BRIDGE * 5 + 1.2, want = (n * GAP - straight) / rows;
    const rowLen = A => { let L = 0, px = -A, pz = 0; for (let i = 1; i <= 40; i++) { const u = i / 40, x = -A * cos(PI * u), z = u * H; L += Math.hypot(x - px, z - pz); px = x; pz = z; } return L; };
    let lo = 2, hi = 14; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; rowLen(m) < want ? lo = m : hi = m; }
    const A = (lo + hi) / 2;
    // trace the line finely, then drop a space every GAP
    const line = [], isl = []; let z = 0, side = -1, y = 0; const RISE = 1.15;
    const push = (x, yy, zz) => line.push([x, yy, zz]);
    push(side * A, 0, 1.2); push(side * A, 0, 0); let zi = 0;
    for (let k = 0; k < 5; k++) {
      const z0 = z;
      for (let r = 0; r < rowsPer; r++) { for (let i = 1; i <= 48; i++) { const u = i / 48; push(side * A * cos(PI * u), y, z - u * H); } z -= H; side = -side; }
      isl.push({ k, z0, z1: z, y, A }); zi = k;
      for (let i = 1; i <= 12; i++) { const u = i / 12; push(side * A, y + RISE * U.ease.inOut(u), z - u * BRIDGE); } z -= BRIDGE; y += RISE;
    }
    void zi;
    const pts = []; let acc = 0, i = 0, need = 0; const total = (() => { let t = 0; for (let j = 1; j < line.length; j++) t += Math.hypot(line[j][0] - line[j - 1][0], line[j][1] - line[j - 1][1], line[j][2] - line[j - 1][2]); return t; })(), g = total / n;
    for (let s = 0; s <= n; s++) {
      need = Math.min(s * g, total - 1e-4);
      while (i < line.length - 2) { const d = Math.hypot(line[i + 1][0] - line[i][0], line[i + 1][1] - line[i][1], line[i + 1][2] - line[i][2]); if (acc + d >= need) break; acc += d; i++; }
      const a = line[i], b = line[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1, t = clamp((need - acc) / d);
      pts.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]);
    }
    const zoneOf = s => { const zz = pts[s][2]; for (let k = 0; k < 5; k++) if (zz >= isl[k].z1 - BRIDGE / 2) return k; return 5; };
    return { n, seed, zones, sky, A, H, rowsPer, line, isl, pts, zoneOf, end: { x: side * A, y, z }, startX: -A };
  }

  // A cake island: icing with drips on top, sponge and jam underneath.
  function island(cx, cz, w, d, y, Z, seed, round = 4.2) {
    const N = 100, out = [], r = U.rng(seed), a1 = r() * 6, a2 = r() * 6, hw = w / 2, hd = d / 2, rr = Math.min(round, hw * .9, hd * .9);
    for (let i = 0; i < N; i++) {
      const a = i / N * TAU, c = cos(a), s = sin(a);   // distance to a rounded rectangle along this ray
      let t = 0, hi = Math.hypot(hw, hd) + 1; for (let k = 0; k < 22; k++) { const m = (t + hi) / 2, x = Math.abs(c * m) - (hw - rr), z = Math.abs(s * m) - (hd - rr), dd = Math.hypot(Math.max(x, 0), Math.max(z, 0)) + Math.min(Math.max(x, z), 0) - rr; dd < 0 ? t = m : hi = m; }
      const wob = 1 + .018 * sin(a * 5 + a1) + .012 * sin(a * 9 + a2); out.push([c * t * wob, s * t * wob, a]);
    }
    const deep = y - SEA + .8, parts = [];
    const ringGeo = (rows, col) => { // rows: [outset, y] or function(i) of them
      const P = [], K = [], I = [];
      for (let j = 0; j < rows.length; j++) for (let i = 0; i <= N; i++) { const o = out[i % N], q = typeof rows[j] === 'function' ? rows[j](o[2], i % N) : rows[j], L = Math.hypot(o[0], o[1]), k = (L + q[0]) / L; P.push(o[0] * k, q[1], o[1] * k); const c = Geo.C(typeof col === 'function' ? col(j, o[2], q[1]) : col); K.push(c.r, c.g, c.b); }
      for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < N; i++) { const p = j * (N + 1) + i, q = p + N + 1; I.push(p, p + 1, q, p + 1, q + 1, q); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); smoothNormals(g); let c = 0; const cc = new THREE.Color();
      return part(g, () => { const o = c++ * 3; return cc.setRGB(K[o], K[o + 1], K[o + 2]).clone(); });
    };
    const drip = a => { const v = Math.max(0, sin(a * 13 + a1)) ** 2 * .75 + Math.max(0, sin(a * 7 + a2)) ** 3 * .55; return .55 + v; };
    const T = Z.top, top = new THREE.Color(T[0]), top2 = new THREE.Color(T[1]);
    // top surface: rings towards the centre, with soft swirls in the icing
    { const rings = 9, P = [], K = [], I = []; for (let j = 0; j <= rings; j++) for (let i = 0; i <= N; i++) { const o = out[i % N], f = j / rings, L = Math.hypot(o[0], o[1]), k = f * (L - .28) / L, x = o[0] * k, z = o[1] * k; P.push(x, (f < 1 ? .0 : -.02), z); const v = .5 + .5 * sin(Math.hypot(x * .8, z * 1.1) * 1.5 + sin(x * .5 + a1) * 1.4 + sin(z * .45) * 1.2), c = top.clone().lerp(top2, v); K.push(c.r, c.g, c.b); }
      for (let j = 0; j < rings; j++) for (let i = 0; i < N; i++) { const p = j * (N + 1) + i, q = p + N + 1; I.push(p, p + 1, q, p + 1, q + 1, q); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const nn = g.attributes.normal; if (nn.getY(N * 4) < 0) { const a = g.index.array; for (let i = 0; i < a.length; i += 3) { const t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; } g.computeVertexNormals(); } for (let i = 0; i < nn.count; i++) nn.setXYZ(i, 0, 1, 0); let c = 0; const cc = new THREE.Color(); parts.push(part(g, () => { const o = c++ * 3; return cc.setRGB(K[o], K[o + 1], K[o + 2]).clone(); })); }
    const dc = new THREE.Color(Z.drip), dl = dc.clone().lerp(new THREE.Color('#fff'), .25);
    parts.push(ringGeo([[-.29, -.02], [-.12, .0], [.04, -.05], [.16, -.18], [.2, -.36], a => [.2, -drip(a) * .75], a => [.17, -drip(a)], a => [.0, -drip(a) - .05]], j => j < 3 ? dl : dc));
    // the sponge
    const S = Z.sponge, rows = [], cols = []; let yy = -.3; const layers = [[.95, S[0]], [.26, S[1]], [.16, S[2]], [.95, S[0]], [.26, S[1]]]; let li = 0;
    while (yy > -deep) { const [h, c] = layers[li % layers.length], bulge = h < .5 ? .07 : 0; rows.push([bulge - .02, yy], [bulge + .02, yy - h * .5], [bulge - .02, yy - h]); cols.push(c, c, c); yy -= h; li++; }
    for (let j = 0; j < rows.length; j += 3) parts.push(ringGeo(rows.slice(j, j + 3), (jj, a, h) => { const base = new THREE.Color(cols[j]); return base.lerp(new THREE.Color('#5a2a2a'), clamp((-h - 2.2) / 6) * .35 + (lump(cos(a) * 9, h * 3, sin(a) * 9, 3) > .35 && j % 2 === 0 ? .06 : 0)); }));
    const g = merge(parts); g.translate(cx, y, cz);
    return { geo: g, out: out.map(o => [o[0] + cx, o[1] + cz]), cx, cz, w, d, y };
  }

  function spaceAtlas() {
    const keys = Object.keys(SPACES), S = 256, c = document.createElement('canvas'); c.width = 1024; c.height = 768; const g = c.getContext('2d');
    keys.forEach((k, i) => {
      const s = SPACES[k], x = (i % 4) * S, y = Math.floor(i / 4) * S; g.save(); g.translate(x + S / 2, y + S / 2);
      g.fillStyle = s.c; g.fillRect(-S / 2, -S / 2, S, S);
      const gr = g.createRadialGradient(-30, -40, 10, 0, 0, 128); gr.addColorStop(0, 'rgba(255,255,255,.34)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(-S / 2, -S / 2, S, S);
      g.lineWidth = 9; g.strokeStyle = s.ring; g.beginPath(); g.arc(0, 0, 104, 0, TAU); g.stroke();
      const label = (t, yy, size) => { g.font = `${size}px 'Titan One','Arial Black',sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .3; g.strokeStyle = '#3a1420'; g.strokeText(t, 0, yy); g.fillStyle = '#ffffff'; g.fillText(t, 0, yy); };
      if (s.q) label('?', 8, 190);
      if (s.pic) { const im = Sprites.food(s.pic), z = s.low ? 150 : 176; g.drawImage(im, -z / 2, -z / 2 - (s.low ? 22 : 0), z, z); }
      if (s.text) label(s.text, s.pic ? 62 : 4, s.pic ? (s.text.length > 3 ? 50 : 68) : 56);
      g.restore();
    });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
    return { tex: t, index: k => keys.indexOf(k) };
  }

  let atlas = null;
  const signTex = (lines, bg = '#ff2f3f', fg = '#ffffff', w = 1024, h = 256) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffd21f'; g.lineWidth = 22; g.strokeRect(11, 11, w - 22, h - 22); g.fillStyle = '#fff6c9'; for (let i = 0; i < 27; i++) for (const y of [11, h - 11]) { g.beginPath(); g.arc(20 + i * (w - 40) / 26, y, 8, 0, TAU); g.fill(); } g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach((l, i) => { g.font = `${l[1]}px 'Chango','Titan One','Arial Black',sans-serif`; g.lineWidth = l[1] * .16; g.lineJoin = 'round'; g.strokeStyle = 'rgba(80,0,20,.55)'; g.strokeText(l[0], w / 2, l[2] + 5); g.fillStyle = fg; g.fillText(l[0], w / 2, l[2]); }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

  // The slush sea, with drifting foam. Cheap enough for any phone.
  function sea(sky) {
    const m = new THREE.ShaderMaterial({
      uniforms: { t: { value: 0 }, a: { value: new THREE.Color(sky.sea[0]) }, b: { value: new THREE.Color(sky.sea[1]) }, fog: { value: new THREE.Color(sky.fog) }, eye: { value: new THREE.Vector3() } },
      vertexShader: 'varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position,1.0); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: `varying vec3 w; uniform float t; uniform vec3 a, b, fog, eye;
        float cell(vec2 p){ vec2 q = p + vec2(sin(p.y*.9+t*.5), cos(p.x*.8-t*.4))*.45; return abs(sin(q.x)*cos(q.y)); }
        void main(){ vec2 p = w.xz*.42; float c = cell(p) * cell(p*.53+3.1); float foam = smoothstep(.0,.028,c); float d = distance(w, eye);
          float band = .5+.5*sin(w.x*.12+w.z*.09+t*.25); vec3 col = mix(a,b,band*.55); col = mix(mix(col, vec3(1.0), .42), col, foam);
          float sp = pow(max(0.0, sin(w.x*2.3+t*1.3)*sin(w.z*2.1-t*1.1)), 24.0); col += sp*.35*smoothstep(60.0,10.0,d);
          col = mix(col, fog, smoothstep(26.0, 120.0, d)); gl_FragColor = vec4(col,1.0);
          #include <colorspace_fragment>
        }`
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(700, 700).rotateX(-PI / 2), m); mesh.position.y = SEA; mesh.userData.tick = (dt, cam) => { m.uniforms.t.value += dt; m.uniforms.eye.value.copy(cam.position); };
    return mesh;
  }
  function skyDome(sky) {
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color(sky.top) }, mid: { value: new THREE.Color(sky.mid) }, low: { value: new THREE.Color(sky.low) }, fog: { value: new THREE.Color(sky.fog) }, stars: { value: sky.stars ? 1 : 0 } },
      vertexShader: 'varying vec3 d; void main(){ d = normalize(position); vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }',
      fragmentShader: `varying vec3 d; uniform vec3 top, mid, low, fog; uniform float stars;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
        void main(){ float y = d.y; vec3 c = y < .22 ? mix(low, mid, smoothstep(-.02,.22,y)) : mix(mid, top, smoothstep(.22,.85,y)); c = mix(fog, c, smoothstep(-.03,.1,y));
          if(stars > .5){ vec2 g = vec2(atan(d.x,d.z)*18.0, d.y*26.0); vec2 id = floor(g); float r = h(id); vec2 f = fract(g)-.5; c += step(.86,r)*smoothstep(.16,.0,length(f+vec2(r-.93)*2.0))*smoothstep(.05,.3,y); }
          gl_FragColor = vec4(c,1.0);
          #include <colorspace_fragment>
        }`
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(200, 32, 20), m); mesh.frustumCulled = false; mesh.renderOrder = -10;
    return mesh;
  }
  function cloudGeo(seed) { const r = U.rng(seed), P = []; const n = r.int(5, 7); for (let i = 0; i < n; i++) { const t = i / (n - 1) * 2 - 1; P.push(part(sph(1.2 * (1 - Math.abs(t) * .45) + r() * .3, 14, 10), '#ffffff', { p: [t * 2.4, r() * .5, (r() - .5) * 1.1], s: [1, .82, .9] })); } return merge(P); }

  /* Build the board as a Three.js group. */
  function build(L) {
    const group = new THREE.Group(), r = U.rng(L.seed ^ 0x5bd1e995), sky = SKIES[L.sky] || SKIES.day, ticks = [], M = Look.mats;
    if (!atlas) atlas = spaceAtlas();
    const add = (g, m = M.world, cast = false, recv = true) => { const x = new THREE.Mesh(g, m); x.castShadow = cast; x.receiveShadow = recv; group.add(x); return x; };
    const dome = skyDome(sky), water = sea(sky), flat = []; group.add(dome, water); ticks.push(water.userData.tick);

    // foam rings hug each island
    const foamM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff'), transparent: true, opacity: .55, depthWrite: false }), foams = [];
    const foam = isl => { for (const [a, b] of [[1.0, 1.35], [1.75, 1.95]]) { const P = [], I = [], n = isl.out.length; for (let i = 0; i <= n; i++) { const o = isl.out[i % n], dx = o[0] - isl.cx, dz = o[1] - isl.cz, l = Math.hypot(dx, dz), w = .12 * sin(i * .7) + .1 * sin(i * 1.9); for (const q of [a * .55 + w, b * .55 + w * 1.3]) P.push(isl.cx + dx * (l + q) / l, 0, isl.cz + dz * (l + q) / l); } for (let i = 0; i < n; i++) { const p = i * 2; I.push(p, p + 2, p + 1, p + 1, p + 2, p + 3, p, p + 1, p + 2, p + 1, p + 3, p + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const m = new THREE.Mesh(g, foamM.clone()); m.position.y = SEA + .03; m.renderOrder = 2; group.add(m); foams.push(m); } };
    ticks.push(dt => { foams.t = (foams.t || 0) + dt; foams.forEach((m, i) => { m.material.opacity = .36 + .22 * sin(foams.t * 1.2 + i * 1.7); }); });

    // islands: start pad is part of the first one
    const isles = L.isl.map((q, i) => { const Z = ZONES[L.zones[i]], front = q.z0 + (i === 0 ? 5.2 : 1.35), back = q.z1 - 1.35, w = 2 * (L.A + 3.7); const s = island(0, (front + back) / 2, w, front - back, q.y, Z, L.seed + i * 101); add(s.geo); foam(s); s.Z = Z; s.i = i; return s; });
    // the buffet island
    const E = L.end, BZ = E.z - 11.4, fin = island(E.x * .5, BZ + 1.8, 27, 25.5, E.y, { top: ['#ffe6a8', '#fff3d0'], drip: '#ff2f3f', sponge: ['#ffd21f', '#ffffff', '#ff2f3f'] }, L.seed + 909, 9); add(fin.geo); foam(fin);
    const centre = new THREE.Vector3(E.x * .5, E.y, BZ);

    // wafer bridges
    { const P = []; for (let i = 0; i < 5; i++) { const q = L.isl[i], sx = L.isl[i].z1, x = (() => { let best = 0, d = 1e9; for (const p of L.line) if (Math.abs(p[2] - sx) < d) { d = Math.abs(p[2] - sx); best = p[0]; } return best; })(); for (let k = 0; k < 13; k++) { const u = (k + .5) / 13, z = lerp(sx - .75, sx - BRIDGE + .75, u), uu = (sx - z) / BRIDGE, yy = q.y + 1.15 * U.ease.inOut(uu) - .13; P.push(part(rbox(2.3, .16, .24, .05, 1), k % 2 ? ['#d98f3e', '#f2bd6e'] : ['#c97f30', '#e8ad5a'], { p: [x + .04 * sin(k * 3), yy, z], r: [-.2 * Math.sin(uu * PI), .03 * sin(k * 5), 0] })); } for (const s of [-1, 1]) { const pts = []; for (let k = 0; k <= 8; k++) { const u = k / 8, z = lerp(sx - .4, sx - BRIDGE + .4, u); pts.push([x + s * 1.2, q.y + 1.15 * U.ease.inOut(u) + .62 - .28 * sin(u * PI), z]); } P.push(part(tube(pts, .05, 30, 6), '#ff2f3f')); for (const u of [0, 1]) { const z = lerp(sx - .4, sx - BRIDGE + .4, u); P.push(part(cyl(.1, .1, .95, 10), '#ffffff', { p: [x + s * 1.2, q.y + 1.15 * u + .32, z] }), part(sph(.15, 10, 8), '#ff2f3f', { p: [x + s * 1.2, q.y + 1.15 * u + .85, z] })); } } } add(merge(P), M.world, true); }

    // spaces: one mesh for the biscuits, one for the pictures
    const tops = []; {
      const B = [], P = [], UV = [], I = [], N = [], types = L.types, pr = .8; const seg = 28;
      const baseG = Geo.lathe([[0, .15], [.86, .15], [.95, .1], [.97, .03], [.95, -.05], [0, -.05]], 26), midG = cyl(.99, .99, .035, 26);
      for (let s = 0; s <= L.n; s++) {
        const p = L.pts[s], ty = SPACES[types[s]] || SPACES.quiz, big = s === 0 || s === L.n ? 1.35 : 1;
        B.push(part(baseG, new THREE.Color(ty.c).lerp(new THREE.Color('#ffffff'), .12), { p: [p[0], p[1] + .02, p[2]], s: [big, 1, big] }), part(midG, '#fff6e6', { p: [p[0], p[1] + .03, p[2]], s: [big, 1, big] }));
        const q = atlas.index(types[s]), cx = ((q % 4) + .5) / 4, cy = 1 - (Math.floor(q / 4) + .5) / 3, b0 = P.length / 3; P.push(p[0], p[1] + .176, p[2]); UV.push(cx, cy); N.push(0, 1, 0);
        for (let i = 0; i <= seg; i++) { const a = i / seg * TAU; P.push(p[0] + cos(a) * pr * big, p[1] + .176, p[2] + sin(a) * pr * big); UV.push(cx + cos(a) * .108, cy - sin(a) * .144); N.push(0, 1, 0); if (i) I.push(b0, b0 + i + 1, b0 + i); }
        tops.push(new THREE.Vector3(p[0], p[1] + .18, p[2]));
      }
      add(merge(B), M.world, false, true);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I);
      add(g, new THREE.MeshStandardMaterial({ map: atlas.tex, roughness: .5 }), false, true);
    }

    // scenery ------------------------------------------------------------
    const inst = {}, place = (id, x, y, z, s, ry, lean = 0) => { (inst[id] = inst[id] || []).push([x, y, z, s, ry, lean]); };
    const RAD = { burger: 1.0, volcano: 1.62, umbrella: 1.0, doner: .85, turkey: 1.15, pizza: .7, cheese: .95, cookie: .8, lollipop: .5, candycane: .4, taco: 1.0, hotdog: 1.15, donut: 1, donutBlue: 1, donutChoc: 1, toilet: .75, salad: .95, pancakes: .95, cake: 1, pie: 1, xmastree: .9, present: .7, snowman: .7, kebab: .35, chilli: .4, star: .5 };
    const pathPts = L.line; const nearPath = (x, z) => { let d = 1e9; for (let i = 0; i < pathPts.length; i += 3) { const q = (pathPts[i][0] - x) ** 2 + (pathPts[i][2] - z) ** 2; if (q < d) d = q; } return Math.sqrt(d); };
    // tall scenery must not stand between the camera and a space
    const hides = (x, z, q, k) => k > .55 && L.pts.some(p => Math.abs(p[0] - x) < q + .55 && z > p[2] && z - p[2] < 1.2 + k * 1.75);
    const inside = (isl, x, z, m) => { const hw = isl.w / 2 - m, hd = isl.d / 2 - m, rr = Math.max(.5, 4.2 - m), dx = Math.abs(x - isl.cx) - (hw - rr), dz = Math.abs(z - isl.cz) - (hd - rr); return Math.hypot(Math.max(dx, 0), Math.max(dz, 0)) + Math.min(Math.max(dx, dz), 0) - rr < 0; };
    const used = []; const free = (x, z, q) => used.every(u => Math.hypot(u[0] - x, u[1] - z) > u[2] + q);
    for (const s of isles) {
      const Z = s.Z, tryPut = (list, n, s0, s1, tries) => { let c = 0; for (let t = 0; t < tries && c < n; t++) { const id = r.pick(list), k = r.range(s0, s1), q = (RAD[id] || .75) * k, x = s.cx + (r() - .5) * s.w, z = s.cz + (r() - .5) * s.d; if (!inside(s, x, z, q * .75 + .25) || nearPath(x, z) < q + 1.18 || !free(x, z, q * .92) || hides(x, z, q, k)) continue; if (s.i === 0 && z > L.isl[0].z0 + .5 && Math.abs(x + L.A) < 7.4) continue; used.push([x, z, q]); place((s0 > 1 ? 'b:' : '') + id, x, s.y - .04, z, k, id === 'umbrella' ? r() * 6 : (r() - .5) * 1.5, id === 'umbrella' ? .12 : 0); c++; } };
      tryPut(Z.big, 3 + Math.round(s.d / 9), 1.35, 2.0, 160); tryPut(Z.mid, 6 + Math.round(s.d / 3.2), .62, 1.0, 260); tryPut(Z.small, 9, .3, .5, 160);
    }
    // giants bobbing in the sea, so the edges of the view are never empty
    const ringG = (() => { const g = Geo.bend(new THREE.RingGeometry(.86, 1.32, 40, 1).rotateX(-PI / 2), v => { const a = Math.atan2(v.z, v.x), k2 = 1 + .06 * sin(a * 5) + .04 * sin(a * 8 + 1); v.x *= k2; v.z *= k2; }, false); return g; })();
    const floats = []; { const giants = ['donut', 'donutBlue', 'macaron', 'sodaBlue', 'icecream', 'cupcake', 'burger', 'cookie', 'marshmallow', 'lollipop', 'soda', 'fries', 'hotdog', 'popcorn', 'cupcakeMint', 'pancakes']; const len = -E.z + 20; let last = ''; for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1, z = 10 - (i + r()) / 26 * len, x = side * (L.A + 10 + r() * 16); let id = r.pick(giants); if (id === last) id = r.pick(giants); last = id; const k = r.range(1.8, 3.6), m = new THREE.Mesh(Food.low(id), M.food); m.position.set(x, SEA - .3 * k, z); m.scale.setScalar(k); m.rotation.set((r() - .5) * .35, r() * 6, (r() - .5) * .35); m.userData = { y: m.position.y, p: r() * 6, rx: m.rotation.x, rz: m.rotation.z }; group.add(m); floats.push(m); const rg = new THREE.Mesh(ringG, foamM.clone()); rg.position.set(x, SEA + .04, z); rg.scale.set(k * 1.02, 1, k * 1.02); rg.renderOrder = 2; group.add(rg); foams.push(rg); } let t = 0; ticks.push(dt => { t += dt; for (const m of floats) { m.position.y = m.userData.y + sin(t * .8 + m.userData.p) * .22; m.rotation.z = m.userData.rz + sin(t * .6 + m.userData.p) * .06; } }); }
    // far hills of ice cream on the horizon
    { const P = [], cols = ['#ff9ed4', '#fff0d0', '#9adfff', '#c9a3ff', '#b8f0c0', '#ffd08a'], f = new THREE.Color(sky.fog); for (let i = 0; i < 34; i++) { const a = i / 34 * TAU, q = 125 + r() * 25, h = 10 + r() * 20, c = new THREE.Color(cols[i % 6]).lerp(f, sky.stars ? .8 : .5); P.push(part(new THREE.SphereGeometry(1, 20, 10, 0, TAU, 0, PI / 2), c, { p: [cos(a) * q, SEA - 1, E.z / 2 + sin(a) * q], s: [12 + r() * 10, h, 12 + r() * 10] })); } const m = new THREE.Mesh(merge(P), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); group.add(m); flat.push([m.material.color, '#3a2a66']); }
    // clouds
    { const m = new THREE.MeshStandardMaterial({ color: sky.cloud, roughness: 1, emissive: sky.cloud, emissiveIntensity: .32, fog: false }), cl = []; flat.push([m.color, '#5a3f8f'], [m.emissive, '#4a1f6a']); for (let i = 0; i < 14; i++) { const c = new THREE.Mesh(cloudGeo(L.seed + i % 4), m); c.position.set((r() - .5) * 120, 15 + r() * 14, 10 - r() * (110 - E.z)); if (Math.abs(c.position.x) < 14) c.position.x += Math.sign(c.position.x || 1) * 16; c.scale.setScalar(1.6 + r() * 2.2); c.userData.v = .25 + r() * .5; group.add(c); cl.push(c); } ticks.push(dt => { for (const c of cl) { c.position.x += c.userData.v * dt; if (c.position.x > 75) c.position.x = -75; } }); }

    // the Grand Buffet: a mountain of junk food
    const peak = new THREE.Vector3(centre.x, centre.y, centre.z);
    { const Rm = 6.6, Hm = 9.2; add(merge([part(cone(Rm * .92, Hm * .97, 28), ['#a85a24', '#e8a44c'], { p: [peak.x, peak.y + Hm * .48, peak.z] }), part(cyl(Rm + 1.5, Rm + 1.7, .35, 48), ['#dfe6f5', '#ffffff'], { p: [peak.x, peak.y + .15, peak.z] }), part(tor(Rm + 1.5, .16, TAU, 8, 60), '#ffd21f', { p: [peak.x, peak.y + .33, peak.z], r: [PI / 2, 0, 0] })]), M.world, true);
      const kinds = [['burger', .92], ['donut', .85], ['fries', .95], ['pizza', .85], ['hotdog', .8], ['cupcake', .85], ['drumstick', .85], ['nugget', .8], ['taco', .75], ['donutBlue', .8], ['icecream', .75], ['cookie', .8], ['soda', .85], ['choc', .7]]; let i = 0;
      for (let h = 0; h < 11; h++) { const f = h / 11, q = Rm * (1 - f) * .98, n = Math.max(3, Math.round(q * 3.6)); for (let k = 0; k < n; k++) { const a = (k + (h % 2) * .5 + r() * .3) / n * TAU, [id, s] = kinds[(i++ * 5 + h) % kinds.length], ss = s * r.range(.85, 1.15); (inst['m:' + id] = inst['m:' + id] || []).push([peak.x + cos(a) * q, peak.y + .3 + f * Hm * .95, peak.z + sin(a) * q, ss, -a + PI / 2 + (r() - .5) * .6, 0, -.5 - r() * .35]); } }
      const crown = new THREE.Mesh(Food.get('burger'), M.food); crown.position.set(peak.x, peak.y + Hm - .1, peak.z); crown.scale.setScalar(2.1); crown.castShadow = true; group.add(crown); let t = 0; ticks.push(dt => { t += dt; crown.rotation.y = t * .5; crown.position.y = peak.y + Hm - .1 + sin(t * 1.6) * .14; });
      const flag = new THREE.Mesh(Food.get('crown'), M.food); flag.scale.setScalar(.62); crown.add(flag); flag.position.y = 1.4; }
    // gate, with the sign
    const gate = new THREE.Group(); { const gx = E.x, gz = E.z - 1.9; gate.position.set(gx, E.y, gz); const P = []; for (const s of [-1, 1]) { P.push(part(cyl(.3, .36, 4.3, 16), (x, y) => Math.floor((y + 9) * 1.7) % 2 ? '#ff2f3f' : '#ffffff', { p: [s * 2.35, 2.15, 0] }), part(cyl(.5, .55, .35, 16), '#ffd21f', { p: [s * 2.35, .17, 0] }), sub(Food.get('soda'), { p: [s * 2.35, 4.25, 0], s: .72 })); } const post = new THREE.Mesh(merge(P), M.world); post.castShadow = true; gate.add(post);
      const board = new THREE.Mesh(rbox(6.1, 1.62, .28, .12, 2), Look.make({ color: '#ffd21f' })); board.position.y = 4.35; board.castShadow = true; gate.add(board); const sg = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 1.42), new THREE.MeshBasicMaterial({ map: signTex([['THE GRAND', 78, 74], ['BUFFET', 128, 172]]) })); sg.position.set(0, 4.35, .15); gate.add(sg); group.add(gate); }

    // instanced props
    const shy = [];
    const q = new THREE.Quaternion(), e = new THREE.Euler(), m4 = new THREE.Matrix4(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    for (const k in inst) { const id = k.replace(/^[mb]:/, ''), arr = inst[k], im = new THREE.InstancedMesh(k[0] === 'm' && k[1] === ':' ? Food.far(id) : k[0] === 'b' && k[1] === ':' ? Food.mid(id) : Food.low(id), M.food, arr.length); arr.forEach((a, i) => { e.set(a[6] || 0, a[4], a[5] || 0, 'YXZ'); q.setFromEuler(e); m4.compose(v.set(a[0], a[1], a[2]), q, sc.setScalar(a[3])); im.setMatrixAt(i, m4); }); im.castShadow = true; im.receiveShadow = false; im.computeBoundingSphere(); group.add(im); if (!k.startsWith('m:')) arr.forEach((a, i) => { if (a[3] > .55) shy.push({ im, i, a, k: 1, q: (RAD[id] || .75) * a[3], h: a[3] * 1.1 }); }); }
    // big things shrink out of the way when they are between you and whoever you are watching
    const F = new THREE.Vector3(), D = new THREE.Vector3(); ticks.push((dt, cam, eye) => { if (!eye) return; const o = cam.position; D.copy(eye).sub(o); const len = D.length(); D.divideScalar(len); for (const s of shy) { F.set(s.a[0] - o.x, s.a[1] + s.h - o.y, s.a[2] - o.z); const t = F.dot(D); let hide = 0; if (t > -1 && t < len - s.q * .55 - .7) { const d = Math.sqrt(Math.max(0, F.lengthSq() - t * t)); hide = d < s.q + .95 || (t < len * .8 && s.q > t * .2 && d < s.q + t * .55) ? 1 : 0; } const w = hide ? .001 : 1; if (Math.abs(s.k - w) < .002) continue; s.k = Math.abs(s.k - w) < .02 ? w : U.damp(s.k, w, cam.userData.cut ? 1e3 : 9, dt); const a = s.a; e.set(a[6] || 0, a[4], a[5] || 0, 'YXZ'); q.setFromEuler(e); m4.compose(v.set(a[0], a[1], a[2]), q, sc.setScalar(a[3] * s.k)); s.im.setMatrixAt(s.i, m4); s.im.instanceMatrix.needsUpdate = true; } });
    // sprinkles on the icing
    { const list = []; for (const s of isles) for (let i = 0; i < 70; i++) { const x = s.cx + (r() - .5) * s.w, z = s.cz + (r() - .5) * s.d; if (inside(s, x, z, .5) && nearPath(x, z) > 1.15) list.push([x, s.y + .02, z, r.pick(s.Z.sprinkle)]); } const im = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.05, .2, 3, 6).rotateX(PI / 2), Look.make({ roughness: .4 }, .2), list.length), c = new THREE.Color(); list.forEach((a, i) => { e.set(0, r() * 6, 0); q.setFromEuler(e); m4.compose(v.set(a[0], a[1], a[2]), q, sc.setScalar(1)); im.setMatrixAt(i, m4); im.setColorAt(i, c.set(a[3])); }); im.receiveShadow = true; group.add(im); }

    // k = how much of a storm there is: 0 is a lovely day, 1 is the end of the world.
    { const u = dome.material.uniforms, w = water.material.uniforms; flat.push([u.top.value, '#0c0526'], [u.mid.value, '#3a0f5c'], [u.low.value, '#b3246a'], [u.fog.value, '#4a1650'], [w.a.value, '#2a1060'], [w.b.value, '#7a1f6a'], [w.fog.value, '#4a1650']); for (const f of flat) { f.push(f[0].clone()); f[1] = new THREE.Color(f[1]); } }
    const gloom = k => { for (const [c, dark, was] of flat) c.copy(was).lerp(dark, k); };

    return { gloom, group, L, tops, gate, peak, centre, isles, sky, tick: (dt, cam, eye) => { for (const f of ticks) f(dt, cam, eye); }, dispose() { group.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.geometry && !o.geometry.userData.keep && !isShared(o.geometry)) o.geometry.dispose(); }); } };
  }
  const isShared = g => { for (const id of Food.ids) if (Food.get(id) === g || Food.low(id) === g || Food.far(id) === g || Food.mid(id) === g) return true; return false; };

  // Pick the look of a new board.
  function theme(r, now = new Date()) {
    const m = now.getMonth(), xmas = m === 11 || (m === 0 && now.getDate() < 7), hall = m === 9;
    let ids = r.shuffle(Object.keys(ZONES).filter(k => (k !== 'xmas' || xmas) && (k !== 'spooky' || hall))).slice(0, 5);
    if (xmas && !ids.includes('xmas')) ids[r.int(0, 4)] = 'xmas';
    if (hall && !ids.includes('spooky')) ids[r.int(0, 4)] = 'spooky';
    return { zones: ids, sky: r.pick(['day', 'day', 'sunset', 'mint', 'night']) };
  }
  return { SPACES, ZONES, SKIES, layout, build, theme, GAP, signTex, cloudGeo, sea, skyDome, island };
})();
