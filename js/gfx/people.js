/* The fatties. Every character is a ball in a shirt that gave up years ago. */
const People = (() => {
  const { part, merge, sub, sph, cyl, cone, tor, cap, tube, rbox, bend, extrude, poly, smoothNormals, lump } = Geo;
  const { TAU, clamp, lerp } = U, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const R = 1.25, CY = 1.09, RY = .95, HY = 2.4; // belly radius, middle of the belly, half its height, head height

  // One point on the belly. th: 0 = top, PI = bottom. ph: 0 = front.
  function body(th, ph, k = 1) {
    const st = Math.pow(Math.max(0, sin(th)), .82), y = cos(th), f = cos(ph), s = Math.abs(Math.atan2(sin(ph), f)), mid = 1 - y * y;
    const side = clamp((s - .72) / .55), r = (th - .96) / .43, rolls = r > 0 && r < 3 ? side * (.088 * Math.abs(sin(r * PI)) - .035) : 0;   // rolls of fat round the sides
    const chest = .115 * Math.exp(-(((th - .98) / .25) ** 2)) * Math.exp(-(((s - .45) / .33) ** 2));                                       // man boobs
    const w = 1.03 - .13 * y + rolls + chest, x = st * sin(ph) * w * 1.04, z = st * f * w * (f > 0 ? 1.06 + .16 * mid : .96);
    return [x * R * k, CY + (y - (f > 0 ? .1 * f * mid : 0)) * RY * k, z * R * k];
  }
  // A curved patch of cloth or skin between two edges.
  function patch(k, a, b, nt = 18, np = 64, fold = 0, swell = null) {
    const A = typeof a === 'function' ? a : () => a, B = typeof b === 'function' ? b : () => b;
    const P = [], UV = [], I = [], rows = nt + 1 + (fold ? 2 : 0);
    for (let j = 0; j < rows; j++) for (let i = 0; i <= np; i++) {
      const ph = (i / np - .5) * TAU, t = Math.min(1, j / nt), extra = j - nt;
      const th = lerp(A(ph), B(ph), t) + (extra === 1 ? .012 * fold : 0), kk = extra === 1 ? k - .022 : extra === 2 ? k - .07 : k;
      P.push(...body(th, ph, swell ? kk * swell(th, ph) : kk)); UV.push(i / np, 1 - t);
    }
    const w = np + 1;
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < np; i++) { const p = j * w + i, q = p + w; I.push(p, q, p + 1, q, q + 1, p + 1); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I);
    return smoothNormals(g);
  }
  const shade = (hex, k) => { const c = new THREE.Color(hex); return k < 0 ? c.multiplyScalar(1 + k) : c.lerp(new THREE.Color('#fff'), k); };
  const mix = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t);

  // Shirt prints: a canvas wrapped round the belly, the middle of the canvas is the front.
  function cloth(draw, w = 1024, h = 384) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); draw(g, w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4;
    return t;
  }
  const fill = (g, w, h, c) => { g.fillStyle = c; g.fillRect(0, 0, w, h); };
  const text = (g, s, x, y, size, c, font = "'Chango','Titan One',Impact,sans-serif", stroke) => { g.font = `${size}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; if (stroke) { g.strokeStyle = stroke; g.lineWidth = size * .22; g.lineJoin = 'round'; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y); };
  const blobby = (g, x, y, r, c, seed = 1, n = 9) => { const q = U.rng(seed * 991); g.fillStyle = c; g.beginPath(); for (let i = 0; i <= n; i++) { const a = i / n * TAU, k = r * (.75 + q() * .5); g.lineTo(x + cos(a) * k, y + sin(a) * k); } g.fill(); };
  const flower = (g, x, y, r, c, m) => { g.fillStyle = c; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; g.beginPath(); g.ellipse(x + cos(a) * r * .6, y + sin(a) * r * .6, r * .5, r * .36, a, 0, TAU); g.fill(); } g.fillStyle = m; g.beginPath(); g.arc(x, y, r * .26, 0, TAU); g.fill(); };
  // A straining button line: skin shows in the gaps.
  const buttons = (g, w, h, skin, c, n = 4) => { for (let i = 0; i < n; i++) { const y = h * (.36 + i * .165), ww = 13 + i * 9; g.fillStyle = skin; g.beginPath(); g.moveTo(w / 2, y - h * .07); g.quadraticCurveTo(w / 2 + ww, y, w / 2, y + h * .07); g.quadraticCurveTo(w / 2 - ww, y, w / 2, y - h * .07); g.fill(); g.strokeStyle = 'rgba(60,20,20,.3)'; g.lineWidth = 3; g.stroke(); } for (let i = 0; i < n; i++) { const y = h * (.28 + i * .165); g.fillStyle = 'rgba(60,20,20,.28)'; g.beginPath(); g.arc(w / 2 + 2, y + 3, 10, 0, TAU); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(w / 2, y, 9.5, 0, TAU); g.fill(); } };

  // Face pieces ----------------------------------------------------------
  const hairBall = (c, list) => list.map(([x, y, z, r, s]) => part(bend(sph(r, 14, 10), v => { v.multiplyScalar(1 + .06 * lump(v.x + x, v.y + y, v.z, 16)); }), [shade(c, -.12), shade(c, .12)], { p: [x, y, z], s: s || 1 }));
  const capHair = (c, k = 1.05, th = 1.25, o = {}) => part(bend(sph(.4 * k, 28, 16, 0, TAU, 0, th), v => { v.x *= 1.02; }), [shade(c, -.1), shade(c, .12)], Object.assign({ p: [0, .02, -.03], r: [-.52, 0, 0] }, o));

  // Where the front of the face is at (x, y), so that food can stick to it.
  const CHK = [.3, -.13, .21, .225];
  function faceZ(x, y) {
    const t = clamp((.12 - y) / .46), ax = .4 * (1 + .42 * t), az = .4 * (1 + .16 * t), q = 1 - (x / ax) ** 2 - (y / .392) ** 2;
    let z = q > 0 ? az * Math.sqrt(q) : 0;
    for (const s of [-1, 1]) { const w = 1 - ((x - s * CHK[0]) / CHK[3]) ** 2 - ((y - CHK[1]) / (CHK[3] * .92)) ** 2; if (w > 0) z = Math.max(z, CHK[2] + CHK[3] * .95 * Math.sqrt(w)); }
    const d = .125 ** 2 - (y + .36) ** 2; if (d > 0) { const rr = .31 + Math.sqrt(d), e = rr * rr - (x / 1.12) ** 2; if (e > 0) z = Math.max(z, Math.sqrt(e) - .012); }
    return z;
  }
  // A dollop of sauce that hugs whatever surface it lands on.
  function dollop(at, rx, ry, col, seed, drip = 0, h = .024) {
    const q = U.rng(seed * 733 + 5), a1 = q() * 6, a2 = q() * 6, a3 = q() * 6, da = -PI / 2 + (q() - .5) * .7, db = -PI / 2 + (q() - .5) * 2.2, n = 34, m = 4, P = [], I = [];
    const wrap = a => Math.atan2(sin(a), cos(a));
    for (let j = 0; j <= m; j++) for (let i = 0; i < n; i++) {
      const a = i / n * TAU, k = 1 + .2 * sin(a * 2 + a1) + .13 * sin(a * 3 + a2) + .06 * sin(a * 6 + a3), t = j / m;
      const dr = drip * (Math.exp(-((wrap(a - da) / .27) ** 4)) + .6 * Math.exp(-((wrap(a - db) / .22) ** 4)));
      const c = at(cos(a) * rx * k * t, sin(a) * ry * (k + dr) * t, h * Math.pow(1 - t ** 4, .5) - (j === m ? .012 : 0)); P.push(...c);
    }
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; I.push(a, a + n, b, b, a + n, b + n); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
    return part(g, [shade(col, -.1), shade(col, .06)]);
  }
  const smear = (x, y, rx, ry, col, seed = 1, drip = 0, h) => dollop((dx, dy, dz) => [x + dx, y + dy, faceZ(x + dx, y + dy) + dz], rx * 1.12, ry * 1.15, col, seed, drip, h);
  const splat = (th, ph, rx, ry, col, seed = 1, drip = 0) => dollop((dx, dy, dz) => body(th - dy, ph + dx, 1 + dz), rx * 1.5, ry * 1.5, col, seed, drip, .02);
  const crumbs = (n, cx, cy, sx, sy, cols, seed = 1) => { const q = U.rng(seed * 57), o = []; for (let i = 0; i < n; i++) { const a = q() * TAU, k = .55 + q() * .5, x = cx + cos(a) * sx * k, y = cy + sin(a) * sy * k; o.push(part(new THREE.IcosahedronGeometry(.013 + q() * .014, 0), q.pick(cols), { p: [x, y, faceZ(x, y) + .012], r: [q() * 6, q() * 6, 0] })); } return o; };
  const RAIN = ['#ff3f6f', '#ffd21f', '#38c8ff', '#ffffff', '#7be04a', '#b45cff'];
  const sprinkles = (n, cx, cy, sx, sy, seed = 1) => { const q = U.rng(seed * 91), o = []; for (let i = 0; i < n; i++) { const a = q() * TAU, k = .35 + q() * .7, x = cx + cos(a) * sx * k, y = cy + sin(a) * sy * k; o.push(part(cap(.0095, .034, 3, 6), q.pick(RAIN), { p: [x, y, faceZ(x, y) + .026], r: [0, 0, q() * 6] })); } return o; };
  const chip = (x, y, a, len = .2, o = {}) => part(rbox(.042, len, .042, .008, 1), ['#f0b02a', '#ffd95a'], Object.assign({ p: [x, y, faceZ(x, y) + .02], r: [0, 0, a] }, o));
  const ball = (x, y, r, c, dz = .4) => part(sph(r, 12, 9), c, { p: [x, y, faceZ(x, y) + r * dz] });

  const LIST = [
    { id: 'baz', name: 'Big Baz', color: '#2f7dff', skin: '#ffc7a1', move: 'roll', wind: [2, 3], voice: .8, blurb: 'Has not seen his feet since 2009',
      dice: [0, 0, 4, 5, 6, 6], diceName: 'Pint Dice', diceTip: 'Big, but might be 0', hem: 1.42, sleeve: null, shoes: '#6b3a1c', pants: '#2f62b8', belt: '#4a2a18', bum: 1, hairy: 1,
      cloth: (g, w, h) => { fill(g, w, h, '#fbfbf4'); g.fillStyle = 'rgba(226,196,90,.4)'; for (const x of [.24, .76]) { g.beginPath(); g.ellipse(w * x, h * .55, 60, 80, 0, 0, TAU); g.fill(); } blobby(g, w * .57, h * .8, 24, '#e0301e', 3); blobby(g, w * .43, h * .52, 13, '#e0a020', 5); blobby(g, w * .6, h * .87, 9, '#e0301e', 8); g.font = "54px 'Titan One',Impact,sans-serif"; g.textAlign = 'center'; g.fillStyle = '#2b2b33'; g.fillText('I', w / 2 - 92, h * .72); g.fillStyle = '#ff2f3f'; g.beginPath(); const hx = w / 2 - 52, hy = h * .66; g.moveTo(hx, hy + 22); g.bezierCurveTo(hx - 40, hy - 8, hx - 18, hy - 32, hx, hy - 10); g.bezierCurveTo(hx + 18, hy - 32, hx + 40, hy - 8, hx, hy + 22); g.fill(); g.fillStyle = '#2b2b33'; g.fillText('PIES', w / 2 + 46, h * .72); for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(120,120,140,.05)'; g.fillRect(i * w / 60, 0, 3, h); } },
      strap: '#fbfbf4', stubble: '#c99a86', nose: 1.35, brow: ['#6b4a35', .06, -.42],
      head: () => [...[-1, 1].flatMap(s => hairBall('#7a5a44', [[s * .385, .12, -.08, .1], [s * .35, .14, -.2, .1], [s * .23, .14, -.3, .11]])), ...hairBall('#7a5a44', [[0, .12, -.35, .11]]),
        smear(0, -.25, .2, .095, '#e0301e', 3, .5), smear(-.27, -.16, .085, .06, '#ffb81f', 5, .7), smear(.31, -.06, .07, .055, '#7a3b1c', 9), smear(.06, -.36, .06, .04, '#ffb81f', 7, .3), smear(-.13, .345, .05, .035, '#e0301e', 4),
        ...[-1, 1].map(s => part(bend(cap(.082, .19, 6, 12), v => { v.y -= .18 * v.x * v.x; }), ['#5f412f', '#8a6248'], { p: [s * .115, -.125, .46], r: [0, s * .35, PI / 2 + s * .3], s: [1.05, 1, .75] })), chip(.17, -.13, .9, .24, { p: [.2, -.15, .55], r: [.3, 0, .9] }), chip(-.36, -.16, -.4, .17), ball(-.1, -.115, .034, '#8fd13a', 2.6), ...crumbs(16, 0, -.24, .3, .16, ['#e0a050', '#f2c078', '#c98a3a'], 2),
        part(tube([[-.05, .38, .02], [0, .49, .06], [.09, .46, .12], [.05, .41, .16]], .013, 12, 5), '#7a5a44'), part(tube([[.04, .38, -.02], [-.03, .48, .02], [-.12, .45, .06]], .013, 12, 5), '#7a5a44')],
      extra: () => [splat(1.42, .5, .1, .07, '#e0301e', 4, .8), splat(1.62, -.42, .07, .05, '#7a3b1c', 6, .9)] },

    { id: 'nana', name: 'Nana Nugget', color: '#b07cff', skin: '#ffd9c4', move: 'waddle', wind: [1, 4], voice: 1.35, blurb: 'Hides sausage rolls in her handbag',
      dice: [3, 3, 3, 4, 4, 4], diceName: 'Knitting Dice', diceTip: 'Always 3 or 4', hem: 1.38, sleeve: '#c9a3ff', shoes: '#ff8fc8', pants: '#8a63d8', bum: 0,
      cloth: (g, w, h) => { fill(g, w, h, '#c9a3ff'); const q = U.rng(4); for (let i = 0; i < 90; i++) flower(g, (i % 15 + .5 + (Math.floor(i / 15) % 2) * .5) * w / 15, (Math.floor(i / 15) + .5) * h / 6, 22 + q() * 8, q.pick(['#ffffff', '#ff8fc8', '#fff36b', '#8fe3ff']), '#ff9a2a'); buttons(g, w, h, '#ffd9c4', '#ffffff'); },
      nose: 1.05, brow: ['#c9c4d4', .042, -.4], lips: '#e0577f', lash: 1, bigEyes: 1.08,
      head: () => [capHair('#d9d3e6', 1.08, 1.5, { r: [-.66, 0, 0] }), ...hairBall('#d9d3e6', [[0, .48, -.12, .21], [-.27, .31, .13, .13], [-.09, .39, .19, .13], [.1, .39, .19, .13], [.29, .3, .12, .13], [-.38, .12, -.02, .13], [.38, .12, -.02, .13], [-.33, .04, -.2, .15], [.33, .04, -.2, .15], [0, .02, -.31, .18]]), part(tor(.2, .03, TAU, 8, 20), '#ff8fc8', { p: [0, .4, -.12], r: [PI / 2, 0, 0] }),
        smear(0, -.23, .17, .08, '#c2184a', 6, .6), smear(.29, -.08, .085, .06, '#fffaf0', 3), smear(-.3, -.12, .075, .055, '#8a5426', 8, .5), ...crumbs(13, 0, -.22, .3, .15, ['#e8b060', '#c98a3a'], 5), sub(Food.low('nugget'), { p: [.17, .5, .04], s: .2, r: [.4, .5, .6] }), chip(-.13, .52, .7, .2, { p: [-.13, .5, .08] }),
        ...[-1, 1].flatMap(s => [part(tor(.2, .02, TAU, 8, 30), '#ffd21f', { p: [s * .185, .085, .45], r: [0, s * .12, 0] }), part(tube([[s * .37, .1, .42], [s * .43, .1, .2], [s * .43, .06, .02]], .014, 10, 5), '#ffd21f'), part(sph(.05, 10, 8), '#ffffff', { p: [s * .45, -.12, .02] })])],
      extra: () => { const a = [splat(1.4, -.36, .08, .055, '#8a5426', 5, .8)]; for (let i = 0; i < 19; i++) { const p = (i / 18 - .5) * 2.9, q = body(.62 + .1 * cos(p), p, 1.055); a.push(part(sph(.06, 10, 8), '#fffaf2', { p: q })); } return a; } },

    { id: 'chonk', name: 'Captain Chonk', color: '#ff3b3b', skin: '#f2b48a', move: 'belly', wind: [0, 0], voice: .7, blurb: 'Able to leap small snacks in a single bound',
      dice: [1, 1, 1, 6, 6, 6], diceName: 'Hero Dice', diceTip: 'Always 1 or 6', hem: 1.5, sleeve: '#2458d8', sleeveLong: 1, shoes: '#e3202f', pants: '#2458d8', briefs: '#e3202f', belt: '#ffd21f', bum: 0,
      cloth: (g, w, h) => { fill(g, w, h, '#2458d8'); const x = w / 2, y = h * .66; g.fillStyle = '#e3202f'; g.beginPath(); g.moveTo(x - 96, y - 74); g.lineTo(x + 96, y - 74); g.lineTo(x + 124, y - 24); g.lineTo(x, y + 104); g.lineTo(x - 124, y - 24); g.closePath(); g.fill(); g.lineWidth = 13; g.strokeStyle = '#ffd21f'; g.stroke(); text(g, 'C', x, y - 6, 116, '#ffd21f'); },
      nose: 1.1, brow: ['#1c1420', .055, -.3], jaw: 1,
      head: () => [capHair('#241a2c', 1.06, 1.34), part(bend(sph(.13, 14, 10), v => { v.y *= .7; }), '#241a2c', { p: [.05, .41, .16] }), part(tor(.075, .03, 4.6, 8, 18), '#241a2c', { p: [.0, .33, .3], r: [-.7, 0, .6] }), part(bend(sph(.418, 40, 14, 0, TAU, .74, 1.0), v => { v.x *= 1.05; if (v.z < 0) v.z *= .98; v.z *= 1.03; }), '#e3202f', { p: [0, .0, .0] }),
        smear(0, -.24, .19, .09, '#ffae1a', 4, .8), smear(.3, -.15, .08, .06, '#e0301e', 2, .6), smear(-.28, -.09, .07, .05, '#5a2a14', 7), ...crumbs(12, 0, -.24, .3, .15, ['#f29a2a', '#ffc24a'], 7), part(extrude(poly([[0, .11], [-.1, -.08], [.1, -.08]]), .02, .012, 1), ['#f08a1a', '#ffbf4a'], { p: [-.33, -.17, .46], r: [.1, -.5, .5] }), part(extrude(poly([[0, .09], [-.08, -.06], [.08, -.06]]), .02, .012, 1), ['#f08a1a', '#ffbf4a'], { p: [.12, .47, .12], r: [-.4, .2, -.7] })],
      extra: () => [splat(1.45, .42, .09, .06, '#ffae1a', 6, .9)],
      back: () => { const f = (k, m) => bend(new THREE.PlaneGeometry(1, 1, 14, 16), v => { const t = .5 - v.y, x = v.x * m, w = 1.7 + t * .9, q = body(.42 + t * 1.75, PI + x * w * (1 - t * .15), 1.075 + k), out = t * t * .42 + .06 * sin(x * 15) * t; const l = Math.hypot(q[0], q[2]) || 1; v.set(q[0] * (1 + out / l), q[1] - .1 * t, q[2] * (1 + out / l)); }, false); return [part(smoothNormals(f(0, 1)), '#ff2f3f'), part(smoothNormals(f(-.012, -1)), '#b8141f'), ...[-1, 1].map(s => part(sph(.09, 12, 8), '#ffd21f', { p: body(.6, s * .72, 1.07) }))]; } },

    { id: 'derek', name: 'Disco Derek', color: '#a23bff', skin: '#8d5a3a', move: 'bounce', wind: [3, 2], voice: .75, blurb: 'The dance floor has a weight limit',
      dice: [1, 3, 3, 3, 5, 6], diceName: 'Groovy Dice', diceTip: 'Usually 3', hem: 1.42, sleeve: '#a23bff', shoes: '#ffd21f', pants: '#ffffff', belt: '#ffd21f', bum: 0,
      cloth: (g, w, h) => { fill(g, w, h, '#a23bff'); const q = U.rng(9); for (let y = 0; y < 13; y++) for (let x = 0; x < 34; x++) { g.fillStyle = q.pick(['#b45cff', '#8a26e0', '#c98aff', '#a23bff', '#e4c2ff', '#7a1fd0']); g.fillRect(x * w / 34 + 1, y * h / 13 + 1, w / 34 - 2, h / 13 - 2); } g.fillStyle = '#8d5a3a'; g.beginPath(); g.moveTo(w / 2 - 120, 0); g.lineTo(w / 2 + 120, 0); g.lineTo(w / 2, h * .74); g.fill(); for (const s of [-1, 1]) { g.fillStyle = '#ffd21f'; g.beginPath(); g.moveTo(w / 2 + s * 122, 0); g.lineTo(w / 2 + s * 4, h * .72); g.lineTo(w / 2 + s * 78, h * .5); g.lineTo(w / 2 + s * 190, h * .36); g.closePath(); g.fill(); } g.strokeStyle = '#2a1408'; g.lineWidth = 3; for (let i = 0; i < 26; i++) { const x = w / 2 + (q() - .5) * 70, y = h * (.38 + q() * .2); g.beginPath(); g.arc(x, y, 6, q() * 6, q() * 6 + 3); g.stroke(); } },
      nose: 1.25, brow: ['#1a0e08', .055, -.42],
      head: () => { const o = [part(sph(.5, 26, 18), '#2a170f', { p: [0, .37, -.24] })]; for (let i = 0; i < 78; i++) { const y = 1 - (i + .5) / 78 * 1.62, q = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996, x = cos(a) * q, z = sin(a) * q; if (z > .1 && y < .34) continue; o.push(part(sph(.165, 10, 8), ['#2a170f', '#5f3a28'], { p: [x * .54, .3 + y * .5, -.15 + z * .5] })); }
        const pts = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + PI / 2, q = i % 2 ? .075 : .165; pts.push([cos(a) * q, sin(a) * q]); } for (const s of [-1, 1]) o.push(part(extrude(poly(pts), .03, .022, 2), '#ff4fb0', { p: [s * .16, .53, .36], r: [-.75, s * .16, 0] }), part(extrude(poly(pts), .02, .004, 1), '#5a1040', { p: [s * .162, .55, .379], r: [-.75, s * .16, 0], s: .74 })); o.push(part(rbox(.09, .025, .03, .01, 1), '#ff4fb0', { p: [0, .55, .37] }));
        o.push(smear(0, -.24, .19, .09, '#ff8fc8', 5, .8), smear(.3, -.1, .09, .06, '#ff8fc8', 9), smear(-.29, -.16, .07, .05, '#fffaf0', 3, .7), ...sprinkles(20, 0, -.22, .3, .14, 4), part(cap(.036, .19, 6, 10), '#20120c', { p: [0, -.115, .455], r: [0, 0, PI / 2] })); for (const s of [-1, 1]) o.push(part(cap(.028, .13, 5, 8), '#20120c', { p: [s * .16, -.18, .43], r: [0, 0, s * .22] }));
        const q = U.rng(6), pop = [[-.45, .55, .1], [.42, .62, .05], [.12, .82, .08], [-.2, .76, .14], [.55, .32, .02]]; for (const [x, y, z] of pop) for (let i = 0; i < 4; i++) o.push(part(sph(.042, 8, 6), i ? '#fff6dc' : '#ffd95a', { p: [x + (q() - .5) * .08, y + (q() - .5) * .08, z + q() * .06] })); o.push(chip(0, 0, 0, .26, { p: [-.36, .78, .02], r: [.2, 0, .6] }), chip(0, 0, 0, .24, { p: [.3, .8, .0], r: [.2, 0, -.5] }), chip(0, 0, 0, .24, { p: [.02, .92, -.1], r: [.2, 0, .1] })); return o; },
      extra: () => { const a = [splat(1.45, -.4, .08, .055, '#ff8fc8', 2, .7)], c = '#ffd21f'; for (let i = 0; i < 25; i++) { const p = (i / 24 - .5) * 2.0, q = body(.55 + .42 * (1 - Math.pow(Math.abs(p), 1.4)), p, 1.065); a.push(part(sph(.032, 8, 6), c, { p: q })); } const m = body(1.04, 0, 1.08); a.push(part(cyl(.13, .13, .04, 24), ['#f0a51e', '#ffe15a'], { p: m, r: [PI / 2 - .1, 0, 0] })); return a; } },

    { id: 'kev', name: 'Gym Kev', color: '#4fd61f', skin: '#e88a4a', move: 'bounce', wind: [3, 0], voice: .9, blurb: 'Joined the gym in January. Went once.',
      dice: [2, 2, 2, 2, 5, 8], diceName: 'Gains Dice', diceTip: 'Usually 2, maybe 8', hem: 1.36, sleeve: null, shoes: '#ffffff', pants: '#23233a', shorts: 1, bum: 1,
      cloth: (g, w, h) => { fill(g, w, h, '#62f22a'); g.fillStyle = '#1c1c2c'; g.fillRect(0, h * .9, w, h * .1); text(g, 'GYM', w / 2, h * .66, 92, '#1c1c2c'); text(g, 'ISH', w / 2, h * .83, 30, '#1c1c2c'); text(g, 'NEVER', 0 + 90, h * .6, 40, '#1c1c2c'); text(g, 'AGAIN', w - 90, h * .6, 40, '#1c1c2c'); },
      strap: '#62f22a', nose: 1.1, brow: ['#c98a1a', .055, -.38], teeth: 1, stubble: '#cf7638',
      head: () => [capHair('#ffd95a', 1.05, 1.25), ...hairBall('#ffd95a', [[-.14, .42, .13, .13], [.02, .47, .15, .15], [.17, .44, .1, .13], [0, .44, -.02, .17]]), part(bend(cyl(.385, .4, .11, 36, 1, true), v => { v.x *= 1.03; }), '#ff2f3f', { p: [0, .24, -.02], r: [-.36, 0, 0] }), part(bend(cyl(.392, .4, .035, 36, 1, true), v => { v.x *= 1.03; }), '#ffffff', { p: [0, .24, -.02], r: [-.36, 0, 0] }),
        smear(0, -.25, .2, .09, '#6b3418', 8, .9), smear(-.02, -.12, .14, .032, '#fffaf0', 2), smear(.31, -.12, .075, .06, '#6b3418', 3, .5), smear(-.3, -.05, .06, .045, '#fffaf0', 6), ...crumbs(12, 0, -.24, .3, .15, ['#8a5426', '#c98a4a'], 9), chip(-.33, -.18, .5, .18), ball(.2, -.31, .036, '#7be04a')],
      extra: () => [splat(1.5, .34, .09, .06, '#6b3418', 3, 1.1)],
      wrist: '#ff2f3f' },

    { id: 'pud', name: 'Princess Pudding', color: '#ff5fb8', skin: '#ffd3b8', move: 'roll', wind: [1, 2], voice: 1.5, blurb: 'Kissed a frog. Then ate it.',
      dice: [0, 3, 3, 3, 5, 7], diceName: 'Royal Dice', diceTip: 'Usually 3, maybe 7', hem: 1.32, sleeve: '#ff8fd0', puff: 1, shoes: '#ff5fb8', pants: '#ffb3de', tutu: '#ff9fd8', bum: 0,
      cloth: (g, w, h) => { fill(g, w, h, '#ff6fc0'); const q = U.rng(12); for (let i = 0; i < 70; i++) { g.fillStyle = 'rgba(255,255,255,.55)'; const x = q() * w, y = q() * h, r = 3 + q() * 6; g.beginPath(); g.moveTo(x, y - r * 2); g.quadraticCurveTo(x, y, x + r * 2, y); g.quadraticCurveTo(x, y, x, y + r * 2); g.quadraticCurveTo(x, y, x - r * 2, y); g.quadraticCurveTo(x, y, x, y - r * 2); g.fill(); } g.fillStyle = '#fff'; g.beginPath(); g.moveTo(w / 2 - 70, h * .4); g.lineTo(w / 2 + 70, h * .4); g.lineTo(w / 2 + 40, h); g.lineTo(w / 2 - 40, h); g.fill(); for (let i = 0; i < 4; i++) { const y = h * (.46 + i * .14); g.fillStyle = '#ff3f9f'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(w / 2 + s * 22, y, 22, 12, s * .35, 0, TAU); g.fill(); } g.beginPath(); g.arc(w / 2, y, 8, 0, TAU); g.fill(); } g.fillStyle = '#ffd21f'; g.fillRect(0, h * .93, w, h * .07); },
      nose: .85, brow: ['#e0a83a', .035, -.45], lips: '#ff2f6f', lash: 1, shadow: '#8fd8ff', freckles: 1, bigEyes: 1.05,
      head: () => [capHair('#ffd95a', 1.12, 1.46, { r: [-.64, 0, 0] }), ...[-1, 1].flatMap(s => [...hairBall('#ffd95a', [[s * .3, .33, .12, .14], [s * .5, .08, -.1, .17], [s * .62, -.08, -.08, .16], [s * .68, -.24, -.04, .14], [s * .69, -.39, 0, .11]]), part(tor(.1, .035, TAU, 8, 16), '#ff3f9f', { p: [s * .5, .14, -.08], r: [0, PI / 2 - s * .4, 0] })]), ...hairBall('#ffd95a', [[0, .42, .12, .15]]), sub(Food.get('crown'), { p: [0, .42, -.05], s: .32, r: [-.2, 0, .1] }),
        smear(0, -.23, .2, .095, '#ff8fcf', 2, .6), smear(.31, -.11, .09, .07, '#ff8fcf', 7, .5), smear(-.3, -.15, .085, .06, '#6b3418', 4, .7), smear(0, -.02, .05, .035, '#ff8fcf', 11, 0, .05), ...sprinkles(24, .02, -.22, .33, .15, 3), part(sph(.055, 14, 10), '#e0142c', { p: [-.32, -.05, .46] }), part(tube([[-.32, 0, .46], [-.34, .05, .45], [-.3, .1, .43]], .007, 8, 4), '#3f9b2a')],
      extra: () => [splat(1.42, -.36, .09, .06, '#6b3418', 2, .6), splat(1.55, .45, .08, .055, '#ff8fcf', 5, .7)] },

    { id: 'gordo', name: 'Chef Gordo', color: '#ff8a1f', skin: '#f0b284', move: 'waddle', wind: [2, 1], voice: .65, blurb: 'Tastes everything. Twice.',
      dice: [2, 3, 3, 4, 4, 5], diceName: 'Tasty Dice', diceTip: 'Always 2 to 5', hem: 1.4, sleeve: '#ffffff', sleeveLong: 1, shoes: '#22202c', pants: '#e8e8ee', checks: 1, bum: 0, hairy: 1,
      cloth: (g, w, h) => { fill(g, w, h, '#ffffff'); g.strokeStyle = '#d7dbe8'; g.lineWidth = 5; g.beginPath(); g.moveTo(w / 2 - 96, h * .3); g.lineTo(w / 2 - 74, h); g.stroke(); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const y = h * (.38 + i * .17), x = w / 2 + s * (54 - i * 3); g.fillStyle = 'rgba(40,40,70,.25)'; g.beginPath(); g.arc(x + 2, y + 4, 14, 0, TAU); g.fill(); g.fillStyle = '#23202e'; g.beginPath(); g.arc(x, y, 13, 0, TAU); g.fill(); } blobby(g, w * .59, h * .7, 26, '#e0301e', 2); blobby(g, w * .42, h * .88, 16, '#7a3b1c', 6); blobby(g, w * .63, h * .86, 11, '#ffb81f', 7); g.fillStyle = '#e3202f'; g.fillRect(0, 0, w, h * .1); g.fillStyle = '#ff8a1f'; g.fillRect(0, h * .94, w, h * .06); },
      nose: 1.45, brow: ['#2a1a18', .065, -.4],
      head: () => { const o = [capHair('#2a1a18', 1.03, 1.35), part(bend(cyl(.39, .37, .26, 32, 1), v => { v.x *= 1.03; }), '#ffffff', { p: [0, .46, -.07], r: [-.26, 0, 0] })]; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; o.push(part(sph(.21, 14, 10), ['#e8ecf7', '#ffffff'], { p: [cos(a) * .27, .7, -.13 + sin(a) * .27] })); } o.push(part(sph(.3, 16, 12), '#ffffff', { p: [0, .78, -.13], s: [1, .75, 1] })); for (const s of [-1, 1]) o.push(part(tube([[s * .015, -.11, .465], [s * .13, -.145, .465], [s * .28, -.13, .46], [s * .42, -.04, .4], [s * .4, .04, .39], [s * .34, .02, .43]], .044, 22, 8), '#2a1a18'));
        o.push(smear(0, -.25, .21, .1, '#e0301e', 6, .7), smear(.32, -.17, .07, .055, '#e0301e', 3, .7), smear(-.3, -.06, .07, .05, '#ffae1a', 5)); for (let i = 0; i < 6; i++) { const x = -.1 + i * .042, l = .13 + (i * 7 % 5) * .045; o.push(part(tube([[x, -.2, .44], [x + .015, -.27, .5], [x - .02, -.27 - l * .6, .53], [x + .02, -.27 - l, .52]], .0125, 14, 6), '#ffe29a')); }
        o.push(part(bend(sph(.06, 12, 8), v => { v.y *= .3; v.x *= .6; }), '#3fa02a', { p: [.24, -.24, .47], r: [1.1, .3, .5] }), ball(-.2, -.3, .055, '#8a4a2a', .6), ...crumbs(8, 0, -.25, .3, .13, ['#fff0c0', '#ffe29a'], 4)); return o; },
      extra: () => [splat(1.42, .4, .1, .07, '#e0301e', 5, 1), part(bend(tor(.66, .09, TAU, 8, 34), v => v), '#e3202f', { p: [0, 1.84, .04], r: [PI / 2 + .12, 0, 0], s: [1.04, 1, 1] }), part(cone(.15, .32, 4), '#e3202f', { p: [.09, 1.64, .84], r: [-.6, 0, .35], s: [1, 1, .4] }), part(cone(.13, .3, 4), '#c21a26', { p: [-.09, 1.65, .84], r: [-.6, 0, -.35], s: [1, 1, .4] })] },

    { id: 'king', name: 'King Kebab', color: '#ffc31f', skin: '#c98a5c', move: 'belly', wind: [4, 1], voice: .55, blurb: 'Rules the land. Mostly the kebab shop.',
      dice: [0, 0, 0, 7, 7, 7], diceName: 'Garlic Mayo Dice', diceTip: 'It is 0 or 7!', hem: 1.42, sleeve: '#d4142c', sleeveLong: 1, shoes: '#ffd21f', pants: '#6a2bd9', belt: '#ffd21f', bum: 0,
      cloth: (g, w, h) => { fill(g, w, h, '#d4142c'); g.fillStyle = '#ffd21f'; for (let y = 0; y < 4; y++) for (let x = 0; x < 13; x++) { const X = (x + .5 + (y % 2) * .5) * w / 13, Y = (y + .7) * h / 4; g.save(); g.translate(X, Y); g.rotate(PI / 4); g.fillRect(-9, -9, 18, 18); g.restore(); } g.fillStyle = '#fffaf2'; g.fillRect(w / 2 - 40, 0, 80, h); g.fillRect(0, h * .88, w, h * .12); g.fillStyle = '#22202c'; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(w / 2 + (i % 2 ? 12 : -12), h * (.4 + i * .13), 6, 12, .2, 0, TAU); g.fill(); } for (let i = 0; i < 20; i++) { g.beginPath(); g.ellipse((i + .5) * w / 20, h * .94, 5, 10, .2, 0, TAU); g.fill(); } },
      nose: 1.5, brow: ['#2a1812', .068, -.34],
      head: () => [capHair('#2a1812', 1.05, 1.44), ...hairBall('#2a1812', [[-.42, -.1, .1, .15], [.42, -.1, .1, .15], [-.36, -.27, .22, .18], [.36, -.27, .22, .18], [-.16, -.36, .34, .18], [.16, -.36, .34, .18], [0, -.47, .33, .18]]), ...[-1, 1].map(s => part(bend(cap(.065, .18, 6, 12), v => { v.y -= .3 * v.x * v.x; }), '#2a1812', { p: [s * .12, -.115, .465], r: [0, s * .3, PI / 2 + s * .35], s: [.85, 1, .8] })), sub(Food.get('crown'), { p: [0, .37, -.06], s: .5, r: [-.2, 0, .1] }),
        smear(.28, -.05, .09, .06, '#fffdf0', 3, .5), smear(-.29, -.07, .08, .055, '#ff5a1f', 6, .7), ...[[-.13, -.3, .5, '#fffdf0', 3], [.15, -.31, .5, '#ff5a1f', 5], [.02, -.42, .5, '#fffdf0', 8], [-.3, -.3, .39, '#ff5a1f', 2]].map(([x, y, z, c, k]) => dollop((dx, dy, dz) => [x + dx, y + dy, z + dz + .03 - (dx * dx + dy * dy) * 2.2], .075, .06, c, k, .9)),
        ...[[.3, -.22, .42, .6], [-.2, -.42, .47, -.4], [.1, -.27, .52, 1.2]].map(([x, y, z, r]) => part(bend(new THREE.PlaneGeometry(.17, .07, 8, 2).toNonIndexed(), v => { v.z += .018 * sin(v.x * 60); }), '#8fe05a', { p: [x, y, z + .03], r: [0, 0, r] })), part(tor(.05, .012, TAU, 6, 14), '#e8c8ff', { p: [-.36, -.36, .42], r: [.3, -.5, 0] })],
      extra: () => { const a = [splat(1.5, -.32, .1, .06, '#fffdf0', 5, 1), splat(1.46, .5, .07, .05, '#ff5a1f', 4, .8)]; for (let i = 0; i < 17; i++) { const p = (i / 16 - .5) * 5.7, q = body(.6, p, 1.05); a.push(part(bend(sph(.2, 12, 8), v => { v.multiplyScalar(1 + .05 * lump(v.x + i, v.y, v.z, 16)); }), '#fffaf2', { p: q }), i % 2 ? part(sph(.04, 6, 6), '#22202c', { p: body(.66, p, 1.235), s: [1, 1.6, 1] }) : null); } return a.filter(Boolean); } },

    { id: 'roxy', name: 'Rocker Roxy', color: '#12c9b5', skin: '#f6c3a2', move: 'roll', wind: [0, 3], voice: 1.15, blurb: 'Broke the stage. By standing on it.',
      dice: [1, 1, 2, 2, 5, 10], diceName: 'Encore Dice', diceTip: 'Small, but might be 10', hem: 1.34, sleeve: '#23212e', shoes: '#e3202f', pants: '#3a5aa8', rips: 1, belt: '#c9d2de', bum: 1,
      cloth: (g, w, h) => { fill(g, w, h, '#23212e'); text(g, 'LARD', w / 2, h * .53, 60, '#ffd21f', undefined, '#e3202f'); text(g, 'ROCK', w / 2, h * .73, 60, '#ffd21f', undefined, '#e3202f'); g.strokeStyle = '#12c9b5'; g.lineWidth = 6; g.beginPath(); for (let i = 0; i <= 40; i++) g.lineTo(i * w / 40, h * .9 + (i % 2 ? 9 : -9)); g.stroke(); },
      nose: .95, brow: ['#23212e', .045, -.36], lips: '#3a1030', lash: 1, shadow: '#5a3a6a', ring: 1,
      head: () => { const o = [part(bend(sph(.405, 26, 16, 0, TAU, 0, 1.4), v => { v.x *= 1.02; }), '#6a4a6e', { p: [0, .02, -.03], r: [-.52, 0, 0] })]; for (let i = 0; i < 8; i++) { const a = -.5 + i * .33, q = .4; o.push(part(bend(cone(.13, .52 - Math.abs(i - 3) * .04, 8), v => { v.z += .12 * (v.y + .25) * (v.y + .25); }), ['#ff2f9f', '#ff9ad6'], { p: [0, .02 + cos(a) * (q + .17), -sin(a) * (q + .15) + .02], r: [-a, 0, 0], s: [.55, 1, 1.15] })); } for (const [x, y] of [[-.43, -.08], [-.445, -.02], [.43, -.08]]) o.push(part(tor(.035, .01, TAU, 6, 14), '#e6ecf7', { p: [x, y, .02], r: [0, .3, 0] }));
        o.push(smear(0, -.24, .19, .085, '#ffc21f', 9, .8), smear(.29, -.17, .08, .06, '#e0301e', 4, .8), smear(-.31, -.08, .075, .05, '#ffc21f', 2, .4), smear(-.1, -.36, .07, .04, '#e0301e', 8, .4), ...crumbs(14, 0, -.23, .31, .16, ['#f2a53a', '#ffcf6a'], 3), chip(.35, -.09, -.5, .18), part(bend(cyl(.075, .075, .02, 18), v => { v.y += v.x * v.x * 2; }), ['#6fae2a', '#a4d84a'], { p: [-.29, -.2, .475], r: [PI / 2, .3, .3] })); return o; },
      extra: () => [splat(1.44, .38, .09, .06, '#ffc21f', 7, 1.1)],
      wrist: '#23212e' },

    { id: 'terry', name: 'Tourist Terry', color: '#1fb8ff', skin: '#ff9f86', move: 'waddle', wind: [3, 4], voice: 1, blurb: 'Factor 50? He used factor chips.',
      dice: [2, 2, 3, 3, 4, 7], diceName: 'Holiday Dice', diceTip: 'Small, but might be 7', hem: 1.42, sleeve: '#1fb8ff', shoes: '#8a5a34', sandals: 1, pants: '#d9b77a', shorts: 1, bum: 1, hairy: 1,
      cloth: (g, w, h) => { fill(g, w, h, '#1fb8ff'); const q = U.rng(31); for (let i = 0; i < 40; i++) { const x = (i % 10 + q() * .6) * w / 10, y = (Math.floor(i / 10) + q() * .6 + .1) * h / 4; g.save(); g.translate(x, y); g.rotate(q() * 6); g.fillStyle = q.pick(['#1fd18a', '#12a86a']); for (let k = -3; k <= 3; k++) { g.save(); g.rotate(k * .32); g.beginPath(); g.ellipse(0, -30, 6, 30, 0, 0, TAU); g.fill(); g.restore(); } g.restore(); } for (let i = 0; i < 44; i++) flower(g, (i % 11 + q() * .7) * w / 11, (Math.floor(i / 11) + q() * .7 + .1) * h / 4, 24, q.pick(['#ff5fa8', '#ffd21f', '#ffffff', '#ff7a3a']), '#fff6c9'); buttons(g, w, h, '#ff9f86', '#fff6e0'); },
      nose: 1.25, brow: ['#a86a3a', .055, -.45], cream: 1,
      head: () => [...[-1, 1].flatMap(s => hairBall('#c98a4a', [[s * .39, .1, -.06, .09], [s * .35, .1, -.2, .1]])), part(bend(cyl(.34, .42, .3, 34, 2), v => { v.x *= 1.02; }), ['#efe0b8', '#fff3d2'], { p: [0, .43, -.1], r: [-.36, 0, 0] }), part(sph(.34, 26, 10, 0, TAU, 0, PI / 2), '#fff3d2', { p: [0, .565, -.155], s: [1.02, .3, 1], r: [-.36, 0, 0] }), ...[1, -1].map(m => part(bend(new THREE.RingGeometry(.38, .64, 40, 3), v => { const q = Math.hypot(v.x, v.y), a = Math.atan2(v.y, v.x); v.z = -(q - .38) * .36 + .025 * sin(a * 5) - (m < 0 ? .012 : 0); v.x *= m; }), m > 0 ? '#f3e4bb' : '#c9b98a', { p: [0, .315, -.045], r: [-PI / 2 - .36, 0, 0] })), part(bend(cyl(.425, .43, .07, 34, 1, true), v => { v.x *= 1.02; }), '#ff5fa8', { p: [0, .33, -.06], r: [-.36, 0, 0] }),
        smear(0, -.24, .2, .095, '#fff8ea', 5, 1), smear(.3, -.13, .08, .06, '#ff4f7a', 4, .9), smear(-.3, -.09, .09, .06, '#fff8ea', 8, .5), smear(.03, -.35, .07, .04, '#ff4f7a', 6, .3), ...crumbs(10, 0, -.22, .3, .15, ['#e0a050', '#8a5426'], 8), part(cone(.075, .2, 14), ['#c98a3a', '#f0b860'], { p: [-.36, .02, .5], r: [-.95, -.5, .3] }), part(sph(.08, 12, 9), '#fff8ea', { p: [-.32, -.05, .42], s: [1.1, .9, .8] }), sub(Food.low('choc'), { p: [.2, .52, .23], s: .16, r: [-.5, .2, .5] })],
      extra: () => { const a = [splat(1.46, -.42, .1, .06, '#fff8ea', 3, 1), splat(1.42, .52, .07, .05, '#ff4f7a', 9, 1), ...[-1, 1].map(s => part(tube([body(.4, s * .9, 1.05), body(.72, s * .62, 1.065), body(1.1, s * .1, 1.08)], .026, 18, 6), '#3a2a22'))], q = body(1.16, 0, 1.12); a.push(part(rbox(.4, .26, .17, .05, 2), ['#2a2a36', '#4a4a5e'], { p: q, r: [-.05, 0, 0] }), part(cyl(.105, .115, .12, 22), '#c9d2de', { p: [q[0], q[1], q[2] + .12], r: [PI / 2, 0, 0] }), part(cyl(.078, .078, .125, 22), '#2a4a7a', { p: [q[0], q[1], q[2] + .124], r: [PI / 2, 0, 0] }), part(rbox(.1, .06, .07, .015, 1), '#ffd21f', { p: [q[0] + .11, q[1] + .15, q[2]] })); return a; } },

    { id: 'bruce', name: 'Baby Bruce', color: '#7fd4ff', skin: '#ffd6bf', move: 'roll', wind: [1, 4], voice: 1.75, blurb: 'Six months old. Eighteen stone.',
      dice: [1, 1, 4, 4, 5, 6], diceName: 'Rattle Dice', diceTip: 'Usually 4 or more', hem: 1.3, sleeve: '#a8e4ff', shoes: '#ffd6bf', bare: 1, pants: '#ffffff', nappy: 1, bum: 0,
      cloth: (g, w, h) => { fill(g, w, h, '#a8e4ff'); g.strokeStyle = '#ffffff'; g.lineWidth = 14; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, h * (.12 + i * .17)); g.lineTo(w, h * (.12 + i * .17)); g.stroke(); } g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(w / 2, h * .55, 128, 155, 0, 0, TAU); g.fill(); g.strokeStyle = '#ffb31f'; g.lineWidth = 12; g.stroke(); text(g, 'FEED', w / 2, h * .62, 48, '#ff5a3a'); text(g, 'ME', w / 2, h * .8, 48, '#ff5a3a'); blobby(g, w * .56, h * .37, 14, '#7a3b1c', 2); blobby(g, w * .44, h * .4, 9, '#6fbf2a', 5); },
      nose: .75, brow: ['#d9a05a', .032, -.55], bigEyes: 1.14, blush: 1.4,
      head: () => [part(tube([[0, .4, .05], [.02, .52, .08], [.11, .54, .11], [.1, .46, .14], [.03, .47, .15]], .028, 18, 7), '#e8a83a'), part(tube([[-.04, .39, .06], [-.09, .48, .09], [-.03, .52, .12]], .022, 10, 6), '#e8a83a'), part(cyl(.115, .115, .035, 24), '#ffd21f', { p: [0, -.2, .475], r: [PI / 2 + .12, 0, 0] }), part(tor(.066, .02, TAU, 8, 20), '#ff5a3a', { p: [0, -.21, .52], r: [.12, 0, 0] }),
        smear(0, -.25, .22, .1, '#8fcf3a', 3, .7), smear(.31, -.1, .1, .075, '#ff9a3a', 5, .5), smear(-.3, -.14, .09, .07, '#8fcf3a', 8, .8), smear(-.14, .35, .07, .04, '#ff9a3a', 4), smear(.05, -.02, .05, .032, '#8fcf3a', 2, 0, .045), smear(.2, -.33, .06, .045, '#6b3418', 6), ball(.36, -.02, .034, '#5fae1f'), ball(-.36, -.05, .034, '#5fae1f'), ball(.1, -.34, .034, '#5fae1f'), part(tor(.04, .015, TAU, 6, 12), '#ff8a1f', { p: [.13, .35, .27], r: [-.8, .3, 0] })],
      dummy: 1, extra: () => [splat(1.38, .45, .1, .07, '#8fcf3a', 4, .9), splat(1.5, -.35, .08, .06, '#ff9a3a', 7, .8)] },

    { id: 'santa', name: 'Fatter Christmas', color: '#d4142c', skin: '#ffcdb2', move: 'belly', wind: [4, 3], voice: .5, blurb: 'Got stuck in the chimney. And the door.',
      dice: [2, 2, 3, 4, 5, 5], diceName: 'Ho Ho Dice', diceTip: 'Always 2 to 5', hem: 1.42, sleeve: '#e3202f', sleeveLong: 1, cuff: '#ffffff', shoes: '#22202c', pants: '#e3202f', belt: '#22202c', buckle: 1, bum: 1,
      cloth: (g, w, h) => { fill(g, w, h, '#e3202f'); g.fillStyle = '#ffffff'; g.fillRect(w / 2 - 34, 0, 68, h); g.fillRect(0, h * .86, w, h * .14); const q = U.rng(3); g.fillStyle = 'rgba(200,215,240,.5)'; for (let i = 0; i < 150; i++) { g.beginPath(); g.arc(q() * w, h * (.88 + q() * .12), 5, 0, TAU); g.fill(); g.beginPath(); g.arc(w / 2 + (q() - .5) * 64, q() * h, 5, 0, TAU); g.fill(); } for (const y of [.42, .62]) { g.fillStyle = '#22202c'; g.beginPath(); g.arc(w / 2, h * y, 15, 0, TAU); g.fill(); } },
      nose: 1.5, noseColor: '#ff7a6a', brow: ['#ffffff', .065, -.42],
      head: () => [...hairBall('#f4f6ff', [[-.42, .02, .04, .14], [.42, .02, .04, .14], [-.44, -.13, .12, .16], [.44, -.13, .12, .16], [-.38, -.28, .24, .19], [.38, -.28, .24, .19], [-.17, -.38, .35, .2], [.17, -.38, .35, .2], [0, -.53, .36, .2], [0, .02, -.34, .18], [-.2, .0, -.28, .17], [.2, .0, -.28, .17]]), ...[-1, 1].map(s => part(bend(cap(.07, .19, 6, 12), v => { v.y -= .3 * v.x * v.x; }), '#ffffff', { p: [s * .12, -.115, .47], r: [0, s * .3, PI / 2 + s * .35], s: [.9, 1, .8] })), part(bend(sph(.42, 28, 18, 0, TAU, 0, PI / 2), v => { v.y *= 1.35; const t = Math.max(0, v.y) / .57; v.x += .34 * t * t; v.z -= .06 * t; v.y -= .1 * t * t * t; }), ['#c9142a', '#ff3f4a'], { p: [0, .25, -.08], r: [-.32, 0, 0] }), part(sph(.115, 14, 10), '#ffffff', { p: [.37, .66, -.28] }), part(bend(tor(.405, .085, TAU, 10, 40), v => { v.multiplyScalar(1 + .02 * lump(v.x, v.y, v.z, 18)); }), '#ffffff', { p: [0, .285, -.06], r: [PI / 2 - .32, 0, 0] }),
        smear(.29, -.06, .09, .055, '#5a2a14', 3, .7), smear(-.29, -.07, .08, .05, '#5a2a14', 5, .4), ...[[-.14, -.3, .53, '#5a2a14', 3], [.16, -.33, .53, '#8a4a22', 5], [.02, -.46, .54, '#5a2a14', 8]].map(([x, y, z, c, k]) => dollop((dx, dy, dz) => [x + dx, y + dy, z + dz + .03 - (dx * dx + dy * dy) * 2.2], .08, .06, c, k, .9)), sub(Food.low('candycane'), { p: [.36, -.42, .42], s: .3, r: [-.2, 0, -.5] }), ...[[-.3, -.24, .43], [-.24, -.4, .48], [.08, -.27, .56], [.3, -.2, .43], [-.06, -.4, .56], [.24, -.45, .5]].map(([x, y, z], i) => part(new THREE.IcosahedronGeometry(.028, 0), i % 2 ? '#c98a3a' : '#8a5426', { p: [x, y, z + .02], r: [i, i * 2, 0] }))] }
  ];

  const byId = {}; LIST.forEach(c => byId[c.id] = c);
  // What each of them knows a bit too much about (computer players only).
  const FAV = { baz: ['foot', 'food', 'car'], nana: ['tv', 'word', 'xmas'], chonk: ['marvel', 'hero', 'film'], derek: ['song', 'celeb', 'film'], kev: ['sport', 'body', 'game'], pud: ['disney', 'art', 'myth'], gordo: ['food', 'lang', 'gross'], king: ['hist', 'geo', 'brand'], roxy: ['song', 'web', 'emoji'], terry: ['geo', 'lang', 'car'], bruce: ['toy', 'animal', 'dino'], santa: ['xmas', 'toy', 'gk'] }; LIST.forEach(c => { c.fav = FAV[c.id] || []; });

  // Assemble -------------------------------------------------------------
  const cache = {}, EYE = .09, GOO = '#ffc90f';
  function kit(id) {
    if (cache[id]) return cache[id];
    Geo.setDetail(.78); try { return build(id); } finally { Geo.setDetail(1); }
  }
  function build(id) {
    const S = byId[id], skin = S.skin, dk = shade(skin, -.24), pk = mix(skin, '#ff5a5a', .28);
    const hem = ph => S.hem - .14 - .2 * cos(ph) - (cos(ph) > 0 ? .06 * cos(ph) : 0) + .02 * sin(ph * 6);          // rides up at the front
    const waist = ph => (S.tutu ? 2.02 : 2.1) + .2 * Math.max(0, cos(ph)) + (S.bum ? .2 * Math.max(0, -cos(ph)) ** 3 : 0);   // slides down under the belly
    const K = { hem };

    // belly
    const bellyCol = (x, y, z) => {
      const ph = Math.atan2(x, z), f = cos(ph), yy = (y - CY) / RY, th = Math.acos(clamp(yy + (f > 0 ? .1 * f * (1 - yy * yy) : 0), -1, 1)), a = th - hem(ph), b = waist(ph) - th, s = Math.abs(ph);
      const occ = Math.min(1, Math.max(0, a) / .16), oc2 = Math.min(1, Math.max(0, b) / .14), r = (th - .96) / .43, crease = r > .3 && r < 2.7 ? clamp((s - .72) / .55) * Math.pow(1 - Math.abs(sin(r * PI)), 5) : 0;
      return new THREE.Color(skin).lerp(new THREE.Color(dk), .75 * (1 - occ) + .6 * (1 - oc2)).lerp(new THREE.Color(dk), .85 * crease).lerp(pk, .13 * Math.max(0, z));
    };
    const bb = body(1.78, 0, 1), roll = (th, ph) => 1 + (.05 + .035 * Math.abs(sin(ph))) * Math.exp(-(((th - waist(ph) + .2) / .17) ** 2));   // muffin top over the waistband
    const torso = [part(patch(1, .02, PI - .02, 48, 60, 0, roll), bellyCol)];
    torso.push(part(sph(.088, 14, 10), shade(skin, -.55), { p: [bb[0], bb[1], bb[2] - .016], s: [1.25, .85, .5] }), part(tor(.096, .034, TAU, 8, 22), shade(skin, -.1), { p: [bb[0], bb[1], bb[2] - .006], s: [1.25, .85, .8], r: [.12, 0, 0] }));
    if (S.hairy) { const q = U.rng(id.length * 77); for (let i = 0; i < 16; i++) { const th = 1.34 + q() * .8, ph = (q() - .5) * .62, p = body(th, ph, 1.003); if (Math.hypot(p[0], p[1] - bb[1]) < .15) continue; torso.push(part(tor(.036, .0075, 3.6, 4, 8), shade(S.brow[0], .1), { p, r: [q() - .5, ph, q() * 6] })); } }
    if (S.bum) { const c = body(1.98, PI, 1.03); torso.push(part(cap(.018, .3, 4, 8), shade(skin, -.6), { p: [c[0], c[1] - .02, c[2] + .02], r: [-.42, 0, 0] })); for (const s of [-1, 1]) torso.push(part(sph(.4, 20, 14), [shade(skin, -.12), skin], { p: [s * .3, .58, -.94], s: [1.1, 1, .72] })); }
    // trousers
    const pc = S.pants, seam = shade(pc, -.18), pant = S.checks ? (x, y, z) => ((Math.floor(Math.atan2(x, z) * 10 + 60) + Math.floor(y * 13 + 40)) % 2 ? '#2a2836' : '#ffffff') : (x, y, z) => Math.abs(x) < .03 && z > 0 ? seam : pc;
    torso.push(part(patch(1.03, waist, PI - .02, 14, 60, 0), pant));
    const wl = (k, th, r, col, n = 60) => { const pts = []; for (let i = 0; i < n; i++) { const ph = i / n * TAU; pts.push(body(waist(ph) + th, ph, k)); } return part(tube(pts, r, 76, 6, true), col); };
    torso.push(wl(1.03, 0, .042, S.belt || shade(pc, -.12)));
    if (S.belt && !S.briefs) { const p = body(waist(0), 0, 1.06); torso.push(part(rbox(.27, .17, .05, .03, 1), S.belt === '#ffd21f' ? '#ffffff' : '#ffd21f', { p, r: [.85, 0, 0] })); }
    if (S.briefs) torso.push(part(patch(1.05, ph => waist(ph), ph => waist(ph) + .55 - .42 * Math.abs(sin(ph)) ** 1.5, 8, 60, 0), S.briefs));
    if (S.tutu) for (let k = 0; k < 3; k++) for (const m of [1, -1]) torso.push(part(bend(new THREE.RingGeometry(1.06, 1.78 - k * .07, 84, 4), v => { const a = Math.atan2(v.y, v.x), q = Math.hypot(v.x, v.y); v.z = (.1 - (q - 1.06) * .3) + .055 * sin(a * 18 + k * 2) * (q - 1.06) * 1.8 - (m < 0 ? .008 : 0); v.x *= m; }), m > 0 ? (k % 2 ? '#ffffff' : S.tutu) : shade(S.tutu, -.08), { p: [0, .68 - k * .07, .08], r: [-PI / 2, 0, 0] }));
    if (S.nappy) for (const s of [-1, 1]) torso.push(part(rbox(.28, .15, .07, .04, 1), '#7fd4ff', { p: body(2.2, s * .62, 1.045), r: [.6, s * .6, 0] }));
    if (S.extra) torso.push(...S.extra());
    if (S.back) torso.push(...S.back());
    K.torso = merge(torso);
    // shirt
    K.shirt = patch(1.035, .05, hem, 18, 64, 1);
    const pulled = patch(1.05, .05, ph => hem(ph) + .34 + .16 * Math.max(0, cos(ph)), 18, 64, 1);
    K.shirt.morphAttributes.position = [pulled.attributes.position]; K.shirt.morphAttributes.normal = [pulled.attributes.normal];
    K.cloth = cloth(S.cloth);

    // arms: shoulder at the origin, arm hangs along -y. All flab, tiny hands.
    const arm = s => {
      const a = [], sl = S.sleeve;
      a.push(part(bend(sph(.25, 18, 14), v => { v.y *= 1.18; v.x *= 1 + .12 * sin(v.y * 9); }), [shade(skin, -.08), skin], { p: [0, -.15, 0] }), part(bend(sph(.2, 16, 12), v => { v.y *= 1.12; }), [shade(skin, -.08), skin], { p: [0, -.44, .01] }));
      if (sl) {
        const L = S.sleeveLong ? .62 : .34;
        if (S.sleeveLong) a.push(part(bend(cyl(.265, .232, L, 24, 5, true), v => { const t = (v.y + L / 2) / L; const k = 1 + .1 * sin(t * PI); v.x *= k; v.z *= k; }), sl, { p: [0, -L / 2 + .06, 0] }));
        else a.push(part(bend(cyl(.265, .275, L, 24, 4, true), v => { const t = (v.y + L / 2) / L; const k = 1 + .06 * sin(t * PI); v.x *= k; v.z *= k; }), sl, { p: [0, -L / 2 + .06, 0] }));
        a.push(part(sph(S.puff ? .36 : .268, 20, 14), sl, { p: [0, S.puff ? -.02 : .06, 0] }), part(tor(S.sleeveLong ? .232 : .272, .034, TAU, 8, 24), S.cuff || shade(sl, -.15), { p: [0, .06 - L, 0], r: [PI / 2, 0, 0] }));
        if (S.cuff) a.push(part(tor(.225, .075, TAU, 8, 24), S.cuff, { p: [0, .06 - L, 0], r: [PI / 2, 0, 0] }));
      }
      if (S.wrist) a.push(part(tor(.15, .055, TAU, 8, 20), S.wrist, { p: [0, -.6, 0], r: [PI / 2, 0, 0] }));
      a.push(part(sph(.145, 16, 12), skin, { p: [0, -.7, 0], s: [1, 1, .88] }));
      [-.082, 0, .082].forEach((z, i) => a.push(part(cap(.05, .07, 5, 9), skin, { p: [-.01 * s, -.83 + Math.abs(i - 1) * .014, z], r: [z * -1.6, 0, 0] })));
      a.push(part(cap(.048, .06, 5, 9), skin, { p: [-s * .02, -.72, .15], r: [1.0, 0, 0] }));
      return merge(a);
    };
    K.armL = arm(1); K.armR = arm(-1);
    // legs: hip at the origin. Stumps, really.
    const legCol = S.shorts || S.nappy ? skin : S.checks ? '#ffffff' : pc, L = [part(cyl(.3, .26, .3, 20), legCol, { p: [0, -.06, 0] })];
    if (S.shorts) L.push(part(cyl(.33, .32, .16, 20), pc, { p: [0, .04, 0] }));
    if (S.sandals) L.push(part(cyl(.27, .26, .12, 18), '#ffffff', { p: [0, -.13, 0] }));
    const sh = S.shoes;
    if (S.bare) { L.push(part(bend(sph(.27, 18, 12), v => { v.z *= 1.3; v.y *= .62; }), skin, { p: [0, -.18, .16] })); [-.14, -.065, .01, .08, .145].forEach((x, i) => L.push(part(sph(.066 - i * .005, 8, 6), shade(skin, .05), { p: [x, -.17, .49 - i * .015] }))); }
    else {
      L.push(part(bend(sph(.29, 20, 14), v => { v.z *= 1.34; if (v.y < -.08) v.y = -.08 + (v.y + .08) * .3; v.y *= .85; }), sh, { p: [0, -.17, .16] }), part(bend(cyl(.29, .297, .07, 24), v => { v.z *= 1.34; }), S.sandals ? '#5b3a22' : (sh === '#ffffff' ? '#ff2f3f' : shade(sh, .75)), { p: [0, -.265, .16] }));
      if (sh === '#ffffff') for (const [y, z] of [[-.03, .38], [-.07, .47]]) L.push(part(rbox(.26, .04, .04, .01, 1), '#62f22a', { p: [0, y, z], r: [.5, 0, 0] }));
    }
    K.leg = merge(L);

    // head: centre at the origin. Small at the top, enormous at the jowls.
    const hd = [], jaw = S.jaw ? 1.12 : 1;
    const hcol = (x, y, z) => { const c = new THREE.Color(skin); if (S.stubble && z > .05 && y < -.02) c.lerp(new THREE.Color(S.stubble), clamp((-.02 - y) * 5) * .8); return c; };
    hd.push(part(bend(sph(.4, 40, 30), v => { const t = clamp((.12 - v.y) / .46); v.x *= 1 + .42 * t * jaw; v.z *= 1 + .16 * t; v.y *= .98; }), hcol));
    [[.31, .125, -.36], [.385, .145, -.49], [.43, .16, -.63]].forEach(([r0, r1, y], i) => hd.push(part(tor(r0, r1, TAU, 12, 36), [shade(skin, -.16), shade(skin, i ? -.03 : 0)], { p: [0, y, -.02 * i], r: [PI / 2 - .05, 0, 0], s: [1.12, 1, 1] })));   // chins two, three and four
    for (const s of [-1, 1]) {
      hd.push(part(sph(CHK[3], 20, 16), mix(skin, '#ff4a4a', .2 * (S.blush || 1)), { p: [s * CHK[0], CHK[1], CHK[2]], s: [1, .92, .95] }));      // hamster cheeks
      hd.push(part(sph(.095, 14, 10), skin, { p: [s * .45, .0, 0], s: [.55, 1.15, .9] }), part(sph(.055, 10, 8), pk, { p: [s * .485, .0, .02], s: [.4, 1.1, .8] })); // ears
    }
    const nz = .078 * S.nose, ny = -.03; hd.push(part(sph(nz, 16, 12), S.noseColor || mix(skin, '#ff5a4a', .3), { p: [0, ny, .44], s: [1.15, .95, .95] }));
    if (S.cream) hd.push(part(sph(nz * 1.04, 14, 8, 0, TAU, 0, 1.1), '#ffffff', { p: [0, ny + .002, .442], s: [1.17, .97, .97], r: [.5, 0, 0] }));
    if (S.ring) hd.push(part(tor(.036, .01, TAU, 6, 16), '#e6ecf7', { p: [0, ny - .07, .48] }));
    if (S.freckles) for (const [x, y] of [[.36, -.1], [.42, -.13], [.39, -.17], [-.4, -.1], [-.44, -.15]]) hd.push(part(sph(.013, 6, 5), shade(skin, -.3), { p: [x, y, faceZ(x, y)] }));
    // cold sweat on the forehead
    const wet = '#9be2ff'; for (const [x, y, r] of [[-.24, .285, .034], [.27, .25, .026], [.1, .36, .026]]) hd.push(part(bend(sph(r, 10, 8), v => { if (v.y > 0) { v.y *= 1.7; v.x *= 1 - v.y / r * .3; } }), wet, { p: [x, y, Math.sqrt(Math.max(.01, .17 - x * x - y * y))] }));
    // bags under the eyes
    const es = S.bigEyes || 1, er = .178 * es; K.eyeR = er; K.eyeX = .172 * es;
    for (const s of [-1, 1]) hd.push(part(tor(er * .98, .026, PI * .8, 8, 18), shade(skin, -.13), { p: [s * K.eyeX, EYE - .012, .335], r: [.1, s * .16, PI + PI * .1] }));
    hd.push(...S.head());
    K.head = merge(hd);

    // moving face parts: great big worried eyes
    K.eye = merge([part(sph(er, 22, 16), '#ffffff', { s: [1, 1.1, .9] })]);
    K.pupil = merge([part(sph(.056 * es, 14, 12), '#170c1c', { s: [1, 1.12, .42] }), part(sph(.021 * es, 8, 8), '#ffffff', { p: [.02, .028, .017], s: [1, 1, .6] }), part(sph(.01 * es, 6, 6), '#ffffff', { p: [-.02, -.024, .019], s: [1, 1, .6] })]);
    const lidC = S.shadow || shade(skin, -.08);
    K.lid = merge([part(sph(er * 1.045, 22, 10, 0, TAU, 0, PI / 2), lidC, { s: [1.03, 1.13, 1.13] }), ...(S.lash ? [-1, 0, 1].map(i => part(cap(.012, .08, 3, 5), '#1b1020', { p: [i * er * .7, .01, er * 1.04], r: [1.25, 0, -i * .5] })) : [])]);
    const [bc, bt, ba] = S.brow;
    K.brow = merge([part(bend(cap(bt * .66, .17, 5, 10), v => { v.x -= v.y * v.y * 1.7; }), bc, { r: [0, 0, PI / 2] })]); K.browA = ba;
    const lip = S.lips || shade(skin, -.55), dark = '#4a1018', cx = v => { v.z -= v.x * v.x * .8; };
    K.smile = merge([part(bend(tor(.13, .023, PI * .86, 8, 22), cx), lip, { r: [0, 0, PI + PI * .07], p: [0, .07, 0] })]);
    K.sad = merge([part(bend(tor(.1, .023, PI * .8, 8, 20), cx), lip, { r: [0, 0, PI * .1], p: [0, -.08, 0] })]);
    const mouthHole = [part(bend(sph(.13, 24, 16), v => { v.z *= .32; cx(v); }), dark), part(bend(tor(.128, .022, TAU, 8, 28), cx), lip), part(bend(sph(.085, 16, 10), v => { v.z *= .42; v.y *= .6; }), '#ff6a7a', { p: [0, -.07, .015] }), part(rbox(.13, .035, .03, .012, 1), '#ffffff', { p: [0, .092, .015] })];
    K.open = merge(mouthHole);
    K.tongue = merge([part(bend(cap(.062, .15, 7, 14), v => { v.z = v.z * .34 + v.y * v.y * -.9; v.x *= 1 + Math.max(0, -v.y) * 1.1; }), ['#ff8f9c', '#f2566a'], { p: [0, -.1, 0] }), part(rbox(.012, .15, .012, .004, 1), '#d8435a', { p: [0, -.09, .019] })]);
    // the resting face: a wobbly worried line, or gritted teeth
    if (S.teeth) K.worry = merge([part(bend(rbox(.26, .1, .05, .03, 3), cx), '#ffffff'), part(bend(rbox(.25, .012, .055, .004, 1), cx), '#9aa6b8'), ...[-.09, -.045, 0, .045, .09].map(x => part(rbox(.008, .092, .05, .003, 1), '#9aa6b8', { p: [x, 0, .003 - x * x * .8] })), part(bend(tube([[-.13, -.05, 0], [-.14, 0, 0], [-.13, .05, 0], [0, .06, 0], [.13, .05, 0], [.14, 0, 0], [.13, -.05, 0], [0, -.06, 0]], .018, 40, 6, true), v => { v.z += .02; cx(v); }), lip)]);
    else { const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14 - .5; pts.push([t * .25, .024 * sin(t * TAU * 1.5 + PI) - .02 * (1 - Math.abs(t) * 3), -t * t * .05]); } K.worry = merge([part(tube(pts, .023, 34, 7), lip), part(sph(.023, 8, 6), lip, { p: pts[0] }), part(sph(.023, 8, 6), lip, { p: pts[14] })]); }
    K.drop = merge([part(bend(sph(.036, 10, 8), v => { if (v.y > 0) { v.x *= 1 - v.y * 14; v.z *= 1 - v.y * 14; v.y *= 1.9; } }), wet)]);
    return cache[id] = K;
  }

  /* Mustard: a big swirl on top of whatever is on their head already, and some of it runs down the front. Made once for every head, by feeling how high and how wide it is. */
  function swirl(K) {
    if (K.goo) return K.goo; const Q = K.head.attributes.position, n = Q.count, top = (x, z) => { let y = .3; for (let i = 0; i < n; i++) if (Math.abs(Q.getX(i) - x) < .1 && Math.abs(Q.getZ(i) - z) < .1) y = Math.max(y, Q.getY(i)); return y; }, out = (a, y) => { let r = 0; for (let i = 0; i < n; i++) { const X = Q.getX(i), Z = Q.getZ(i); if (Z > 0 && Math.abs(Q.getY(i) - y) < .06 && Math.abs(Math.atan2(X, Z) - a) < .28) r = Math.max(r, Math.hypot(X, Z)); } return r; };
    const P = [], N = 54, base = []; for (let i = 0; i <= N; i++) { const u = i / N, a = u * TAU * 2.8 + .5, r = .34 * Math.pow(1 - u, .8); base.push([sin(a) * r, top(sin(a) * r, cos(a) * r) + .06, cos(a) * r]); }
    const low = Math.max(...base.slice(0, 20).map(p => p[1])) - .05; base.forEach((p, i) => { const u = i / N, y = Math.max(u < .36 ? p[1] : p[1] - .03, low + .43 * u); P.push([p[0], i ? lerp(P[i - 1][1], y, .5) : y, p[2]]); }); P.push([0, P[N][1] + .1, 0]);
    const l = [part(tube(P, .1, 130, 8), GOO), part(sph(.1, 10, 8), GOO, { p: P[0] }), part(cone(.094, .18, 10), GOO, { p: [0, P[N][1] + .13, .01], r: [.25, 0, .2] })];
    for (const [a, len] of [[-1.0, .44], [.06, .2], [.86, .34]]) { const q = []; let r = .31, y = top(sin(a) * r, cos(a) * r) + .05; for (let j = 0; j < 7; j++) { q.push([sin(a) * r, y, cos(a) * r]); y -= len / 6; r = Math.max(r, out(a, y) + .025); } l.push(part(tube(q, .04, 14, 7), GOO), part(sph(.062, 10, 8), GOO, { p: q[6], s: [1, 1.25, .8] })); }
    K.gooAt = [P[0][1], P[N][1] + .1]; return K.goo = merge(l);
  }

  const shadowTex = () => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 4, 32, 32, 32); q.addColorStop(0, 'rgba(30,8,30,.62)'); q.addColorStop(.6, 'rgba(30,8,30,.3)'); q.addColorStop(1, 'rgba(30,8,30,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); };
  let blobMat, blobGeo;
  const DOWN = new THREE.Vector3(0, -1, 0), vA = new THREE.Vector3(), qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), eA = new THREE.Euler();
  const SH = [1.0, 1.6, .08];   // left shoulder

  /* A living character. Call update(dt) every frame. */
  class Person {
    constructor(id, o = {}) {
      this.id = id; this.spec = byId[id]; const K = kit(id), M = Look.mats.skin, G = () => new THREE.Group();
      const mesh = (g, m = M, cast = true) => { const x = new THREE.Mesh(g, m); x.castShadow = cast; x.receiveShadow = false; return x; };
      this.root = G(); this.root.name = id;
      this.flip = G(); this.roller = G(); this.roller.position.y = CY; this.flip.add(this.roller); this.root.add(this.flip);
      this.inner = G(); this.inner.position.y = -CY; this.roller.add(this.inner);
      this.belly = G(); this.belly.position.y = CY; const bi = G(); bi.position.y = -CY; this.belly.add(bi); this.inner.add(this.belly);
      this.shirtMat = Look.make({ map: K.cloth, roughness: .68 }, .3);
      this.shirt = mesh(K.shirt, this.shirtMat); this.shirt.morphTargetInfluences = [0]; bi.add(mesh(K.torso), this.shirt);
      this.armL = G(); this.armR = G(); this.armL.add(mesh(K.armL)); this.armR.add(mesh(K.armR));
      this.armL.position.set(...SH); this.armR.position.set(-SH[0], SH[1], SH[2]); this.inner.add(this.armL, this.armR);
      this.legL = G(); this.legR = G(); this.legL.add(mesh(K.leg)); this.legR.add(mesh(K.leg));
      this.legL.position.set(.5, .3, .38); this.legR.position.set(-.5, .3, .38); this.legL.rotation.y = .3; this.legR.rotation.y = -.3; this.inner.add(this.legL, this.legR);
      this.head = G(); this.head.position.set(0, HY, .16); this.head.scale.setScalar(1.14); this.headMat = Look.make({ vertexColors: true, roughness: .46 }, .5); this.head.add(mesh(K.head, this.headMat)); this.inner.add(this.head);
      this.face = G(); this.head.add(this.face);
      this.eyes = [1, -1].map(s => {
        const e = G(); e.position.set(s * K.eyeX, EYE, .305); e.rotation.y = s * .1; const eye = mesh(K.eye, M, false), p = mesh(K.pupil, M, false), l = G(); l.add(mesh(K.lid, M, false)); const tilt = G(); tilt.rotation.z = -s * .2; tilt.add(l); e.add(eye, p, tilt); this.face.add(e); return { e, p, l, s };
      });
      this.brows = [1, -1].map(s => { const b = mesh(K.brow, M, false); b.position.set(s * .18, .36, .36); b.userData.s = s; this.face.add(b); return b; });
      this.mouth = G(); this.mouth.position.set(0, -.215, .46); this.face.add(this.mouth);
      this.mWorry = mesh(K.worry, M, false); this.mSmile = mesh(K.smile, M, false); this.mSad = mesh(K.sad, M, false); this.mOpen = mesh(K.open, M, false); this.tongue = mesh(K.tongue, M, false); this.tongue.visible = false; this.tongue.position.set(0, -.05, .035); this.mouth.add(this.mWorry, this.mSmile, this.mSad, this.mOpen, this.tongue);
      this.drop = mesh(K.drop, M, false); this.face.add(this.drop); this.dropT = Math.random() * 2; this.dropS = 1;
      if (!blobMat) { blobMat = new THREE.MeshBasicMaterial({ map: shadowTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); blobGeo = new THREE.PlaneGeometry(3.8, 3.5).rotateX(-PI / 2); }
      this.shadow = new THREE.Mesh(blobGeo, blobMat); this.shadow.position.y = .02; this.shadow.renderOrder = 1; this.root.add(this.shadow);
      this.t = Math.random() * 50; this.K = K; this.mood = 'idle'; this.moodT = 0; this.talk = 0; this.blink = 1 + Math.random() * 3; this.jig = 0; this.jv = 0; this.look = [0, 0]; this.lookT = 0; this.munch = Math.random() * 4; this.fat = 0; this.fatNow = 0;
      this.pose = {}; this.stand(); this.gaze = null; this.busy = false; this.lift = 0; this.tug = -1; this.hemPull = 0; this.hemV = 0; this.nextTug = 3 + Math.random() * 9; this.onPing = null; this.onStrain = null;   // pose = where the pushing, rolling and hopping has got to
      this.headYaw = 0; this.hyNow = 0; this.pant = 0; this.puff = 0; this.breath = Math.random(); this.drift = Math.random() * 99; this.red = 0; this.onBreath = null; this.turn = null; this.calm = !!o.calm;   // pant = how out of breath: they never get below about .4, and 1 = has just climbed a stair. calm = sitting still for a picture
      if (o.scale) this.root.scale.setScalar(o.scale);
      this.update(.016);
    }
    setMood(m, secs = 0) { if (this.mood !== m) { this.mood = m; this.moodAge = 0; } this.moodT = secs; }
    say(secs = 2) { this.talk = secs; }
    bump(v = 1) { this.jv += v * 7; }
    // Mustard on the head. u = how much of it has come out of the bottle so far: 0 is clean, 1 is all of it. ready = only get it ready.
    mustard(u, ready) { if (!this.goo) { if (!u && !ready) return; this.goo = new THREE.Mesh(swirl(this.K), Look.mats.food); this.goo.castShadow = true; this.head.add(this.goo); } const g = this.goo.geometry; this.goo.visible = u > 0; g.setDrawRange(0, u < 1 ? Math.floor(g.index.count / 3 * u) * 3 : Infinity); }
    // Where the next bit of it lands, in the world.
    mustardTop(u, o) { swirl(this.K); const [a, b] = this.K.gooAt; return this.head.localToWorld(o.set(0, lerp(a, b, Math.min(1, u * 1.5)), 0)); }
    // Back to just standing there. flat = being sat on, press = belly squashed against something in front, sit = legs out.
    stand() { const q = this.pose; q.rollX = q.tuck = q.hop = q.lean = q.squash = q.twist = q.step = q.flat = q.press = q.sit = q.flap = 0; }
    tugShirt() { if (this.tug < 0) this.tug = 0; }
    // A funny turn: 'cough', 'last' (this is surely the last one) or 'pant'. The sounds are in audio.js, and the timings must match.
    funny(kind) { if (!this.turn && !this.busy && this.tug < 0) { this.turn = { kind, t: 0, n: -1 }; return true; } return false; }
    update(dt) {
      dt = Math.min(dt, .05); this.t += dt; this.moodAge = (this.moodAge || 0) + dt;
      if (this.moodT > 0) { this.moodT -= dt; if (this.moodT <= 0) { this.mood = 'idle'; this.moodAge = 0; } }
      const t = this.t, m = this.mood, P = this.pose, a = this.moodAge, tuck = P.tuck;
      // belly wobble: a damped spring
      this.jv += (-this.jig * 170 - this.jv * 5.4) * dt; this.jig = clamp(this.jig + this.jv * dt, -.3, .3);
      this.fatNow = U.damp(this.fatNow, this.fat, 4, dt);
      const W = this.wheeze(dt), E = W.e, up = W.up, j = this.jig * .55 - P.squash - W.sag * .5, b = (up - .35) * (.03 + .115 * Math.min(1.3, E)), F = 1 + this.fatNow * .3;
      this.belly.scale.set((1 - j * .5 + b * .75) * F, (1 + j + b * .55) * (1 + this.fatNow * .1), (1 - j * .62 + b * 1.35) * F);
      this.belly.rotation.z = sin(t * 13) * this.jig * .12;

      let armUp = 0, armSwing = sin(t * 2.1) * .04, headTilt = sin(t * .9) * .05, headNod = sin(t * 1.3) * .03, hop = P.hop, mouth = 'worry', open = 0, legKick = 0, brow = 0, lidBase = .0, twist = P.twist, lean = P.lean, headShake = 0, armFwd = 0, iris = 1, chew = 0;
      if (m === 'happy') { const b = Math.abs(sin(a * 7)); hop += b * .34; armUp = 1.9 + sin(a * 14) * .25; mouth = 'open'; open = .9; iris = 1.35; if (b < .12) this.bump(.18); twist += sin(a * 3.5) * .25; }
      else if (m === 'dance') { const b = Math.abs(sin(a * 5.2)); hop += b * .18; armUp = 1.1 + sin(a * 5.2) * 1.0; twist += sin(a * 2.6) * .75; lean += sin(a * 5.2) * .14; mouth = 'open'; open = .7; iris = 1.3; if (b < .1) this.bump(.16); }
      else if (m === 'sad') { armUp = -.12; headNod = .22; headShake = sin(a * 3) * .12; mouth = 'sad'; brow = -.2; lidBase = .32; iris = 1.15; }
      else if (m === 'shock') { armUp = 1.3 + sin(a * 30) * .06; mouth = 'open'; open = 1.25; brow = -.1; iris = .6; hop += Math.max(0, .3 - a) * 1.2; }
      else if (m === 'think') { headTilt = .16; headNod = -.1; armFwd = 1; }
      else if (m === 'tired') { headNod = .1 + sin(t * 3) * .05; mouth = 'open'; open = .45 + .25 * sin(t * 6); lidBase = .3; }
      else if (m === 'angry') { brow = .8; mouth = 'sad'; armUp = .5; hop += Math.abs(sin(a * 11)) * .05; }
      else if (m === 'eat') { mouth = 'open'; open = .25 + .75 * Math.abs(sin(a * 9)); armFwd = 1.6; iris = 1.3; }
      else if (m === 'dizzy') { headShake = sin(a * 6) * .3; headTilt = cos(a * 6) * .2; mouth = 'open'; open = .5; lidBase = .25; lean += sin(a * 4) * .1; }
      else if (m === 'strain') { mouth = 'sad'; brow = .6; lidBase = .5; lean += sin(a * 40) * .02; armUp = -.2; }
      else if (m === 'smile') { mouth = 'smile'; iris = 1.25; }
      else { this.munch -= dt; if (this.munch < 0) { chew = 1; if (this.munch < -2.6) this.munch = 2 + Math.random() * 5; } iris = .92 + .1 * sin(t * 1.7); }
      // gasping: shoulders heave, the head tips back for more air, then everything flops
      const gasp = mouth === 'worry' || m === 'tired' || m === 'dizzy' || W.act; armUp += (up - .3) * .3 * E; armSwing *= 1 - Math.min(.6, E * .4); headNod += (.34 - up) * .3 * E + W.nod; hop += up * .05 * E; if (gasp) { if (W.open > .07) { mouth = 'open'; open = W.open; } chew = W.open > .07 ? 0 : chew; lidBase = Math.max(lidBase, W.lid); if (W.iris) iris = W.iris; }
      const lp = this.lips ? this.lips() : null; if (lp != null) { mouth = 'open'; open = lp; chew = 0; }
      if (this.talk > 0) { this.talk -= dt; mouth = 'open'; open = .25 + .75 * Math.abs(sin(t * 11) * sin(t * 5.3 + 1)); chew = 0; }

      if (P.flap) { armUp = lerp(armUp, 1.25 + sin(t * 27) * .55, P.flap); armSwing = lerp(armSwing, sin(t * 27 + 1) * .2, P.flap); }

      // the shirt gag: haul it down over the belly, admire it, PING, straight back up
      if (m === 'idle' && !this.busy && this.talk <= 0 && tuck < .01) { this.nextTug -= dt; if (this.nextTug < 0) { this.nextTug = 7 + Math.random() * 12; this.tugShirt(); if (this.onStrain) this.onStrain(this); } }
      let grab = 0;
      if (this.tug >= 0) {
        this.tug += dt; const g = this.tug;
        if (g < .35) grab = U.ease.inOut(g / .35);
        else if (g < 1.75) { grab = 1; const k = clamp((g - .35) / .55); this.hemPull = U.ease.outQuad(k) + (g > .9 ? sin(g * 46) * .035 : 0); this.hemV = 0; lidBase = Math.max(lidBase, .3); brow = Math.max(brow, .3); headNod += .2; chew = 0; }
        else if (g < 1.8) { if (!this.pinged) { this.pinged = true; this.hemV = -26; this.bump(1.7); if (this.onPing) this.onPing(this); } grab = 1; }
        else if (g < 3) { grab = Math.max(0, 1 - (g - 1.8) / .3); mouth = 'open'; open = .55; brow = -.2; headNod += .1; iris = .65; chew = 0; }
        else { this.tug = -1; this.pinged = false; }
      }
      if (this.tug < 0 || this.tug > 1.75) { this.hemV += (-this.hemPull * 420 - this.hemV * 9) * dt; this.hemPull = clamp(this.hemPull + this.hemV * dt, -.35, 1.1); }
      this.shirt.morphTargetInfluences[0] = Math.max(-.42, this.hemPull - (this.tug >= 0 && this.tug < 1.75 ? 0 : up * .3 * Math.min(1.1, E)));   // every breath lifts it a bit more

      // rolling: pull everything in, then spin the whole person
      const inn = 1 - tuck * .75, cr = cos(P.rollX), sr = sin(P.rollX), hy = HY - CY - .24, reach = Math.max(Math.hypot(RY * cr, 1.3 * sr) + .03, .5 - (hy * cr - .18 * sr));
      this.roller.rotation.x = P.rollX;
      this.roller.position.y = lerp(CY, reach, tuck) + hop;
      this.flip.rotation.z = lean; this.flip.rotation.y = twist; { const f = P.flat, k = P.press; this.flip.scale.set((1 + .34 * f) * (1 + .13 * k), (1 - .5 * f) * (1 + .07 * k), (1 + .34 * f) * (1 - .24 * k)); }
      const base = .92, q = this.quat || (this.quat = [new THREE.Quaternion(), new THREE.Quaternion()]);
      [[this.armL, 1], [this.armR, -1]].forEach(([arm, s], i) => {
        arm.position.x = s * SH[0] * (1 + (F - 1) * .8 + b * .6); arm.position.y = SH[1] + b * 1.1 - W.sag * .16;
        eA.set(-armFwd * (s > 0 ? .9 : .35) + s * armSwing, 0, s * (base + ((armFwd && s < 0) ? .1 : armUp) + s * armSwing - tuck * .5)); qA.setFromEuler(eA); let st = 1;
        if (grab > 0) { const h = body(this.K.hem(.5) + this.hemPull * .42, s * .52, 1.08); vA.set(h[0] * F, h[1], h[2] * F).sub(arm.position); st = vA.length() / .86; qB.setFromUnitVectors(DOWN, vA.normalize()); qA.slerp(qB, grab); }
        q[i].slerp(qA, 1 - Math.exp(-22 * dt)); arm.quaternion.copy(q[i]);
        const k = lerp(1, .8, tuck); arm.scale.set(k, k * lerp(1, st, grab), k);
      });
      const kick = P.sit ? sin(t * 9) * .3 * P.sit : 0; this.legL.rotation.x = legKick + P.step - 1.15 * P.sit + kick; this.legR.rotation.x = -legKick - P.step - 1.15 * P.sit - kick;
      this.legL.scale.setScalar(inn); this.legR.scale.setScalar(inn);
      this.hyNow = U.damp(this.hyNow, this.headYaw, 9, dt); const sq = Math.max(0, P.flat); this.head.rotation.set(headNod + tuck * .3 - sq * .1, headShake + this.hyNow, headTilt + sin(t * 23) * .05 * sq); this.head.scale.set(1.14, 1.14 * (1 + .55 * sq), 1.14 * (1 - .12 * sq));   // sat on? The head gets squeezed out of the front
      this.head.position.y = HY - tuck * .2 + j * .5 + b * .8 - W.sag * .12 + this.fatNow * .06 + (chew ? sin(t * 15) * .012 : 0); this.head.position.z = .16 + tuck * .05 + sq * 1.02; this.head.position.y -= sq * .72;

      // face: eyes dart about as if someone is coming for their chips
      this.blink -= dt; if (this.blink < -.13) this.blink = 1.4 + Math.random() * 3.4;
      this.lookT -= dt; if (this.lookT < 0) { this.lookT = .5 + Math.random() * 1.7; this.look = Math.random() < .3 ? [0, 0] : [(Math.random() - .5) * 2, (Math.random() - .5) * 1.2]; }
      const lk = this.gaze || this.look, shut = this.blink < 0 ? 1 : 0, er = this.K.eyeR, jt = m === 'idle' || m === 'think' || m === 'shock' ? .004 : 0;
      for (const { p, l, s } of this.eyes) {
        const gx = clamp(lk[0], -1.2, 1.2) * .066 - s * .02, gy = clamp(lk[1], -1.2, 1.2) * .066 - .008;
        p.position.x = U.damp(p.position.x, gx, 16, dt) + sin(t * 47 + s) * jt; p.position.y = U.damp(p.position.y, gy, 16, dt) + cos(t * 53 + s) * jt;
        const u = p.position.x / er, w = p.position.y / (er * 1.1); p.position.z = er * .9 * Math.sqrt(Math.max(.1, 1 - u * u - w * w)) - .004; p.rotation.set(-w * .9, u * .9, 0); const sc = U.damp(p.scale.x, iris, 12, dt); p.scale.setScalar(sc);
        const target = shut ? 1.4 : -.62 + lidBase * 1.5; l.rotation.x = U.damp(l.rotation.x, target, 34, dt);
      }
      for (const b of this.brows) { const s = b.userData.s; b.rotation.z = U.damp(b.rotation.z, s * (this.K.browA + brow), 18, dt); b.position.y = .36 + (m === 'shock' ? .05 : m === 'happy' ? .03 : 0) + sin(t * 9 + s) * .003; }
      const dm = this.spec.dummy; this.mWorry.visible = mouth === 'worry' && !dm; this.mSmile.visible = mouth === 'smile' && !dm; this.mSad.visible = mouth === 'sad' && !dm; this.mOpen.visible = mouth === 'open';
      this.mWorry.position.set(chew ? sin(t * 7.5) * .03 : 0, chew ? Math.abs(sin(t * 7.5)) * -.03 : 0, 0); this.mWorry.scale.set(chew ? .62 + .16 * sin(t * 15) : 1, chew ? 1.4 : 1 + .3 * sin(t * 6), 1);
      if (mouth === 'open') this.mOpen.scale.set(lerp(1.05, .82, open), .18 + open * .82, 1);
      // tongue out and as red as a tomato when there is nothing left in the tank
      const lick = mouth === 'open' && this.talk <= 0 && (W.tongue || (gasp && E > .95)) && tuck < .3; this.tongue.visible = lick; if (lick) { const sy = this.mOpen.scale.y; this.tongue.position.y = -.03 - .1 * sy; this.tongue.rotation.set(-.12 - .3 * up + sin(t * 17) * .05 * E, 0, sin(t * 7) * .12); this.tongue.scale.set(1, .8 + .35 * (1 - up), 1); }
      this.red = U.damp(this.red, clamp((E - .55) / .85) + W.red, 2.2, dt); const rk = clamp(this.red, 0, 1.15); this.headMat.color.setRGB(1, 1 - rk * .47, 1 - rk * .5);

      // a bead of sweat rolling down the temple
      this.dropT += dt; if (this.dropT > 3.2) { this.dropT = -Math.random() * 3; this.dropS = Math.random() < .5 ? 1 : -1; }
      const d = this.dropT, dk = d < .5 ? d / .5 : 1; this.drop.visible = d > 0 && d < 2.1 && tuck < .1; if (this.drop.visible) { const y = .3 - Math.max(0, d - .7) ** 2 * .3, x = this.dropS * (.36 + (.3 - y) * .22); this.drop.position.set(x, y, Math.sqrt(Math.max(.004, .175 - (.36 * .36) * .92 - y * y * .4))); this.drop.scale.setScalar(dk * 1.15); }

      // shadow stays on the ground and shrinks as they leave it
      const h = Math.max(0, this.roller.position.y - CY) + this.lift; this.shadow.position.y = .02 - this.lift; const k = clamp(1 - h * .28, .35, 1) * F; this.shadow.scale.set(k, 1, k);
    }
    get topY() { return 3 * this.root.scale.y; }
    /* Breathing. Returns how full of air they are (up, 0 to 1), how hard it is going (e), what the mouth is doing, and so on.
       onBreath(person, out, e, secs) is called just as the air starts to move, with how long it will take, so that the noise fits the chest. */
    wheeze(dt) {
      const W = this.W || (this.W = {}); W.act = W.nod = W.sag = W.lid = W.iris = W.red = W.tongue = W.open = 0; if (this.calm) { W.e = W.up = 0; return W; }
      this.drift += dt; this.pant = Math.max(0, this.pant - dt * (this.pant > 1 ? .12 : .07)); this.puff = U.damp(this.puff, this.pant, 5, dt);
      if (this.busy && this.turn) this.turn = null; if (this.turn) return this.act(dt, W);
      const e = Math.min(1.7, Math.max(this.puff, .42 + .09 * sin(this.drift * .37))), secs = e < 1 ? lerp(3.05, 1.15, clamp((e - .3) / .7)) : lerp(1.15, .86, clamp((e - 1) / .6)), IN = .43, k0 = this.breath; let k = k0 + dt / secs;
      if (k >= 1) { k %= 1; if (this.onBreath) this.onBreath(this, 0, e, secs * IN); } else if (k0 < IN && k >= IN) { if (this.onBreath) this.onBreath(this, 1, e, secs * (1 - IN)); this.bump(.1 + .28 * Math.min(1.2, e)); }
      this.breath = k; W.e = e;
      if (k < IN) { const u = k / IN; W.up = U.ease.inOut(Math.pow(u, .85)); W.open = (.3 + .75 * Math.min(1, e)) * sin(Math.min(1, u * 1.35) * PI / 2); W.iris = e > .8 ? .8 : 0; }
      else { const u = (k - IN) / (1 - IN), q = 1 - u; W.up = Math.pow(q, 1.9); W.open = u < .8 ? (.2 + .45 * Math.min(1, e)) * Math.pow(1 - u / .8, .6) : e > .9 ? .2 : 0; W.lid = .1 + .22 * Math.min(1, e) * sin(u * PI); }
      return W;
    }
    act(dt, W) {
      const A = this.turn, t = A.t += dt, F = Sound.FITS[A.kind], bang = v => { this.bump(v); this.jv -= 2; }; W.act = 1; W.e = .9; if (t >= F.secs) { this.turn = null; this.breath = .97; }
      if (A.kind === 'cough') { let h = 0; F.hits.forEach((x, i) => { if (t >= x) { if (A.n < i) { A.n = i; bang(1.3); if (this.onSpit) this.onSpit(this); } const u = (t - x) / .3; if (u < 1) h = Math.max(h, (1 - u) * Math.min(1, u * 12)); } }); W.nod = h * .5; W.open = t < 1 ? .25 + h * .85 : t < 1.57 ? .7 : .35; W.lid = t < 1 ? .5 : .2; W.red = .45; W.up = t < 1.02 ? .55 - h * .5 : t < 1.57 ? U.ease.inOut((t - 1.02) / .55) : 1 - (t - 1.57) / .43; W.tongue = h > .3; }
      else if (A.kind === 'last') {   // three goes at breathing in, hold it... and out it all comes, like a bouncy castle being put away
        const f = F.full, g = F.go; if (t < f) { const u = t / f; W.up = u < .2 ? u * 1.6 : u < .25 ? .32 : u < .43 ? .32 + (u - .25) * 1.7 : u < .48 ? .62 : .62 + (u - .48) * 1.1; W.open = .55 + .4 * u; W.iris = .7; W.nod = -.18 * u; } else if (t < g) { W.up = 1.22 + sin(t * 60) * .03; W.open = .1; W.iris = .5; W.nod = -.2; W.red = .6; } else if (t < 3.06) { const u = (t - g) / (3.06 - g); W.up = 1.2 * Math.pow(1 - u, 1.4); W.sag = U.ease.inOut(u) * .55; W.open = .8 - u * .4; W.lid = .15 + u * .8; W.nod = u * .34; W.red = .6 * (1 - u); W.tongue = u > .35; } else { if (A.n < 9) { A.n = 9; bang(2.2); } const u = clamp((t - 3.06) / .34); W.sag = .55 * (1 - U.ease.outBack(u)); W.lid = .95 * (1 - u); W.open = .3; W.iris = 1.2; W.up = .1; } }
      else { const i = Math.floor(t / F.step); if (i < F.puffs) { const u = t / F.step - i; W.up = i % 2 ? 1 - u : u; W.open = .75; W.tongue = 1; W.e = 1.15; if (A.n < i) { A.n = i; if (i % 2) this.bump(.5); } } else if (t < 2.05) { W.up = .3; W.open = 0; W.nod = -.12; W.iris = .8; } else { const u = (t - 2.05) / .55; W.up = .7 * (1 - u); W.open = .6 * (1 - u * .5); W.lid = .35; W.nod = .15 * u; } }
      return W;
    }
    dispose() { this.shirtMat.dispose(); this.headMat.dispose(); }
  }

  return { LIST, byId, Person, kit, body, CY, R };
})();
