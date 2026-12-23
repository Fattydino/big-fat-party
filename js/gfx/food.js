/* Junk food (and its enemies), modelled in code. Each entry returns one merged geometry, about 2 units tall, standing on y = 0. */
const Food = (() => {
  const { part, merge, sub, sph, cyl, cone, tor, cap, lathe, tube, rbox, bend, extrude, poly, lump, few } = Geo;
  const { TAU } = U, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const SPRINKLES = ['#ff3b6b', '#ffd23f', '#38c8ff', '#7be04b', '#ffffff', '#b16bff'];
  const seeded = n => U.rng(n * 7919 + 13);

  const sprinkle = (p, r, c, s = 1) => part(cap(.028 * s, .09 * s, 3, 6), c, { p, r });

  const M = {
    burger() {
      const bun = lathe([[0, .98], [.3, .955], [.6, .87], [.84, .7], [.95, .48], [.96, .34], [.9, .26], [.72, .24], [0, .24]], 32);
      const lettuce = bend(tor(.84, .09, TAU, 6, 60), v => { const a = Math.atan2(v.y, v.x); v.z += sin(a * 11) * .07 + sin(a * 5) * .03; v.x *= 1.06; v.y *= 1.06; });
      const cheese = bend(rbox(1.62, .07, 1.62, .03, 5), v => { const d = Math.max(0, Math.hypot(v.x, v.z) - .84); v.y -= d * 1.15; });
      const parts = [
        part(lathe([[0, 0], [.7, .0], [.9, .06], [.96, .17], [.93, .27], [.7, .31], [0, .31]], 32), ['#d98936', '#f2b45c'], { p: [0, .0, 0] }),
        part(bend(cyl(.95, .95, .24, 36, 3), v => { const k = 1 + .02 * sin(v.x * 17) * sin(v.z * 15); v.x *= k; v.z *= k; v.y += .012 * sin(v.x * 21 + v.z * 13); }), ['#5a2a12', '#7d4320'], { p: [0, .43, 0] }),
        part(cheese, '#ffb81f', { p: [0, .585, 0], r: [0, PI / 4 + .2, 0] }),
        part(cyl(.42, .42, .07, 20), '#ff4a30', { p: [.38, .64, .3] }), part(cyl(.42, .42, .07, 20), '#ff4a30', { p: [-.4, .64, .22] }), part(cyl(.42, .42, .07, 20), '#ff4a30', { p: [0, .64, -.42] }),
        part(lettuce, (x, y, z) => z > .03 ? '#9be23c' : '#5cc02a', { p: [0, .7, 0], r: [-PI / 2, 0, 0] }),
        part(bun, ['#d9822b', '#f6b252'], { p: [0, .5, 0] })
      ];
      const r = seeded(3);
      for (let i = 0; i < few(26); i++) {
        const a = r() * TAU, e = .25 + r() * .85, y = .5 + .24 + .74 * cos(e * .98), q = .93 * sin(e);
        parts.push(part(sph(.05, 8, 6), '#fff1cf', { p: [cos(a) * q, y + .012, sin(a) * q], s: [1, .55, .62], r: [0, r() * TAU, 0] }));
      }
      return merge(parts);
    },

    fries() {
      const box = new THREE.BufferGeometry();
      // tapered carton with a scooped front
      const w0 = .5, w1 = .72, h = 1.05, d0 = .26, d1 = .36, seg = 16, P = [], I = [];
      const ring = (t, f) => [U.lerp(w0, w1, t), U.lerp(d0, d1, t), f];
      const wall = (z, dip) => {
        const b = P.length / 3;
        for (let i = 0; i <= seg; i++) {
          const u = i / seg * 2 - 1, top = h - dip * (1 - u * u);
          for (let j = 0; j <= 6; j++) { const t = j / 6 * top / h, [w, d] = ring(t); P.push(u * w, t * h, z * d); }
        }
        for (let i = 0; i < seg; i++) for (let j = 0; j < 6; j++) { const a = b + i * 7 + j, c = a + 7; z > 0 ? I.push(a, c, a + 1, c, c + 1, a + 1) : I.push(a, a + 1, c, c, a + 1, c + 1); }
      };
      wall(1, .3); wall(-1, -.12);
      for (const s of [-1, 1]) {
        const b = P.length / 3;
        for (let j = 0; j <= 6; j++) { const t = j / 6, [w, d] = ring(t); P.push(s * w, t * h, d, s * w, t * h, -d); }
        for (let j = 0; j < 6; j++) { const a = b + j * 2; s > 0 ? I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) : I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
      }
      { const b = P.length / 3; P.push(-w0, 0, d0, w0, 0, d0, w0, 0, -d0, -w0, 0, -d0); I.push(b, b + 2, b + 1, b, b + 3, b + 2); }
      box.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); box.setIndex(I); box.computeVertexNormals();
      const inner = box.clone(); inner.setIndex(I.slice().reverse()); inner.computeVertexNormals();
      const parts = [part(box, (x, y, z) => (Math.abs(((x / U.lerp(w0, w1, y / h)) * 2.5 + 10) % 1 - .5) < .22) ? '#ffffff' : '#ff2f3f'), part(inner, '#b81426', { s: [.97, .985, .95] })];
      const r = seeded(5);
      for (let i = 0; i < few(30); i++) {
        const x = -.55 + (few(30) < 30 ? i / (few(30) - 1) : (i % 10) / 9) * 1.1, z = [-.18, 0, .17][i % 3], hh = .95 + r() * .5 - Math.abs(x) * .25;
        parts.push(part(rbox(few(30) < 30 ? .19 : .13, hh, few(30) < 30 ? .2 : .13, .03, 1), ['#f0a51e', '#ffe16b'], { p: [x + r.range(-.03, .03), .42 + hh / 2, z], r: [r.range(-.16, .16), r.range(-.5, .5), -x * .28 + r.range(-.12, .12)] }));
      }
      parts.push(part(cyl(.27, .27, .03, 24), '#ffd23f', { p: [0, .42, .3], r: [PI / 2 - .09, 0, 0] }));
      parts.push(part(tor(.13, .035, PI, 8, 14), '#c21a2c', { p: [0, .4, .325], r: [-.09, 0, PI] }), part(sph(.035, 8, 6), '#c21a2c', { p: [-.09, .5, .33] }), part(sph(.035, 8, 6), '#c21a2c', { p: [.09, .5, .33] }));
      return merge(parts);
    },

    hotdog() {
      const bend2 = g => bend(g, v => { v.y += v.x * v.x * .1; });
      const half = z => part(bend2(bend(cap(.34, 1.35, 10, 20), v => { v.applyAxisAngle(Geo.V(0, 0, 1), PI / 2); v.z *= .72; })), ['#d58a35', '#f7bd66'], { p: [0, .36, z], r: [z * .55, 0, 0] });
      const saus = part(bend2(bend(cap(.2, 1.75, 8, 18), v => v.applyAxisAngle(Geo.V(0, 0, 1), PI / 2))), ['#a5341a', '#e2603a'], { p: [0, .56, 0] });
      const pts = []; for (let i = 0; i <= 26; i++) { const x = -.92 + i / 26 * 1.84; pts.push([x, .77 + x * x * .1, sin(i * 1.15) * .1]); }
      return merge([half(.26), half(-.26), saus, part(tube(pts, .045, 80, 8), '#ffd21f')]);
    },

    pizza() {
      const tri = new THREE.Shape(); tri.moveTo(0, -1); tri.quadraticCurveTo(.12, -.95, .2, -.72); tri.lineTo(.74, .72); tri.quadraticCurveTo(0, 1.02, -.74, .72); tri.lineTo(-.2, -.72); tri.quadraticCurveTo(-.12, -.95, 0, -1);
      const base = extrude(tri, .1, .03, 2), top = extrude(tri, .05, .05, 3);
      const crust = tube([[-.76, .74, 0], [-.4, .9, .03], [0, .95, .03], [.4, .9, .03], [.76, .74, 0]], .15, 28, 12);
      const parts = [part(base, '#e8a44c', { p: [0, 0, -.06] }), part(top, '#ffcf3a', { p: [0, .0, .05], s: [.93, .93, 1] }), part(crust, ['#c97a2b', '#f0b054'], { p: [0, 0, .03] }), part(sph(.15, 12, 10), '#dc9440', { p: [-.76, .74, .03] }), part(sph(.15, 12, 10), '#dc9440', { p: [.76, .74, .03] })];
      for (const [x, y, s] of [[-.25, .48, 1], [.3, .4, 1], [.0, .02, .95], [-.07, -.48, .72]]) parts.push(part(cyl(.17 * s, .17 * s, .05, 20), '#d9301e', { p: [x, y, .14], r: [PI / 2, 0, 0] }), part(tor(.155 * s, .025, TAU, 6, 20), '#a81f12', { p: [x, y, .16] }));
      for (const [x, y, a] of [[.12, .62, .4], [-.42, .2, 1.2], [.2, .12, 2.2], [.14, -.3, .8], [-.1, .28, 2.8]]) parts.push(part(cap(.035, .12, 4, 8), '#3aa62a', { p: [x, y, .15], r: [0, 0, a] }));
      for (const [x, y, l] of [[-.32, -.35, .2], [.4, -.08, .16], [.09, -.78, .24]]) parts.push(part(cap(.05, l, 6, 10), '#ffcf3a', { p: [x, y - .12, .02] }));
      return merge(parts.map(q => sub(merge([q]), { p: [0, 1, 0] })));
    },

    pizzaWhole() {
      const parts = [part(cyl(1, .96, .1, 40), '#e8a44c', { p: [0, .05, 0] }), part(tor(.96, .11, TAU, 10, 44), ['#c97a2b', '#f0b054'], { p: [0, .11, 0], r: [PI / 2, 0, 0] }), part(cyl(.9, .9, .06, 40), '#ffcf3a', { p: [0, .12, 0] })];
      for (let i = 0; i < 9; i++) { const a = i * 2.4, q = .18 + (i / 9) * .6; parts.push(part(cyl(.14, .14, .04, 18), '#d9301e', { p: [cos(a) * q, .17, sin(a) * q] })); }
      for (let i = 0; i < 8; i++) { const a = i * 2.4 + 1.1, q = .25 + (i / 8) * .5; parts.push(part(cap(.03, .1, 3, 6), '#3aa62a', { p: [cos(a) * q, .17, sin(a) * q], r: [PI / 2, 0, a * 3] })); }
      for (let i = 0; i < 4; i++) parts.push(part(new THREE.BoxGeometry(1.8, .012, .025), '#c98a2a', { p: [0, .155, 0], r: [0, i * PI / 4 + .1, 0] }));
      return merge(parts);
    },

    donut(ice = '#ff7ac0', dough = ['#c9803a', '#efb468']) {
      const R = .62, T = .36;
      const icing = bend(tor(R, T * 1.03, TAU, 18, 60), v => { const a = Math.atan2(v.y, v.x), edge = -.06 + .07 * sin(a * 7) + .04 * sin(a * 3 + 1); if (v.z < edge) { const c = Math.hypot(v.x, v.y), k = (R + (c - R) * .9) / c; v.x *= k; v.y *= k; v.z = edge + (v.z - edge) * .12; } });
      const parts = [part(tor(R, T, TAU, 16, 40), dough, { r: [-PI / 2, 0, 0], p: [0, T, 0] }), part(icing, ice, { r: [-PI / 2, 0, 0], p: [0, T + .02, 0] })];
      const r = seeded(9);
      for (let i = 0; i < few(42); i++) { const a = r() * TAU, b = r.range(.35, 2.8), q = R + cos(b) * T, y = T + .02 + sin(b) * T * 1.04; parts.push(sprinkle([cos(a) * q, y, sin(a) * q], [r() * 3, r() * 3, r() * 3], r.pick(SPRINKLES), 1.15)); }
      return merge(parts);
    },
    donutChoc: () => M.donut('#5b2b17'),
    donutBlue: () => M.donut('#4fd0ff'),

    icecream(a = '#ff8fc8', b = '#fff0d0', c = '#8b5a33') {
      const waffle = bend(cone(.42, 1.15, 28), v => { v.y = -v.y; }), parts = [];
      waffle.index.array.reverse(); waffle.computeVertexNormals();
      parts.push(part(waffle, (x, y, z) => { const an = Math.atan2(z, x) * 4.5, k = Math.abs(sin(an + y * 9)) < .22 || Math.abs(sin(an - y * 9)) < .22; return k ? '#c17a2c' : '#f0b255'; }, { p: [0, .575, 0] }));
      const scoop = (col, y, s, x = 0) => [part(bend(sph(.44 * s, 24, 18), v => { v.addScaledVector(v.clone().normalize(), .02 * lump(v.x, v.y, v.z, 7)); }), col, { p: [x, y, 0] }), part(bend(tor(.4 * s, .075, TAU, 8, 36), v => { const q = Math.atan2(v.y, v.x); v.z -= .05 * sin(q * 6); }), col, { p: [x, y - .16 * s, 0], r: [-PI / 2, 0, 0] })];
      parts.push(scoop(c, 1.24, 1), scoop(b, 1.66, .92, .03), scoop(a, 2.05, .82, -.02), part(sph(.12, 14, 10), '#e8132f', { p: [-.02, 2.46, 0] }), part(tube([[-.02, 2.55, 0], [.02, 2.68, 0], [.1, 2.78, 0]], .015, 8, 5), '#4a8a22'));
      return merge(parts.map(q => sub(merge([q]), { s: .86 })));
    },

    whippy() {
      const parts = [part(cyl(.44, .28, .62, 28), (x, y) => Math.abs(sin(y * 18)) < .25 ? '#d99a45' : '#f3bd66', { p: [0, .31, 0] }), part(tor(.45, .06, TAU, 8, 28), '#e8a94f', { p: [0, .62, 0], r: [PI / 2, 0, 0] })];
      const pts = []; for (let i = 0; i <= 90; i++) { const t = i / 90, a = t * TAU * 3.6, q = .36 * (1 - t) + .02; pts.push([cos(a) * q, .72 + t * 1.0, sin(a) * q]); }
      const swirl = new THREE.TubeGeometry(Geo.curve(pts), 160, .2, 10, false), sp = swirl.attributes.position; // taper to a point
      for (let i = 0; i <= 160; i++) { const t = i / 160, k = 1 - t * .82, c = Geo.curve(pts).getPointAt(t); for (let j = 0; j <= 10; j++) { const q = i * 11 + j; sp.setXYZ(q, c.x + (sp.getX(q) - c.x) * k, c.y + (sp.getY(q) - c.y) * k, c.z + (sp.getZ(q) - c.z) * k); } }
      swirl.computeVertexNormals();
      parts.push(part(swirl, ['#ffeccb', '#fffaf0']), part(cone(.32, .9, 20), '#fff3da', { p: [0, 1.1, 0] }), part(rbox(.13, .75, .13, .03, 1), ['#5b2b17', '#7a3d1f'], { p: [.24, 1.45, .05], r: [0, .4, -.42] }));
      const r = seeded(21); for (let i = 0; i < few(16); i++) { const a = r() * TAU, y = .75 + r() * .5, q = .52 - (y - .72) * .38; parts.push(sprinkle([cos(a) * q, y, sin(a) * q], [r() * 3, r() * 3, 0], r.pick(SPRINKLES))); }
      return merge(parts);
    },

    soda(col = '#ff2f3f') {
      const parts = [
        part(cyl(.56, .42, 1.35, 32, 1), (x, y, z) => { const a = (Math.atan2(z, x) / TAU * 10 + 10) % 1; return a < .5 ? col : '#ffffff'; }, { p: [0, .675, 0] }),
        part(cyl(.6, .6, .1, 32), '#ffffff', { p: [0, 1.38, 0] }), part(cyl(.5, .55, .1, 32), '#f0f4ff', { p: [0, 1.47, 0] }),
        part(tube([[.1, 1.4, 0], [.12, 2.0, 0], [.16, 2.12, 0], [.42, 2.28, 0]], .06, 24, 10), (x, y) => Math.abs((y * 5 + x * 3) % 1) < .5 ? '#ffd21f' : '#ffffff')];
      const g = parts[0]; void g;
      return merge(parts);
    },
    sodaBlue: () => M.soda('#2f7dff'),

    nugget() {
      return merge([part(bend(sph(.8, 26, 18), v => { const k = 1 + .09 * lump(v.x, v.y, v.z, 3.2) + .025 * lump(v.x, v.y, v.z, 14); v.multiplyScalar(k); v.y *= .62; v.x *= 1.12; }), (x, y, z) => lump(x, y, z, 11) > .15 ? '#f0a63a' : (y < -.2 ? '#b8691c' : '#d98a28'), { p: [0, .52, 0] })]);
    },

    drumstick() {
      return merge([
        part(bend(lathe([[0, .55], [.18, .56], [.36, .7], [.52, .95], [.58, 1.25], [.5, 1.55], [.3, 1.78], [0, 1.86]], 26), v => { const k = 1 + .035 * lump(v.x, v.y, v.z, 9); v.x *= k; v.z *= k; }), (x, y, z) => lump(x, y, z, 12) > .2 ? '#e89a3c' : '#b8621f'),
        part(cyl(.1, .1, .6, 14), '#fff3dd', { p: [0, .32, 0] }), part(sph(.15, 14, 10), '#fff8ea', { p: [-.09, .08, 0] }), part(sph(.15, 14, 10), '#fff8ea', { p: [.09, .08, 0] })]);
    },

    taco() {
      const shell = new THREE.Shape(); shell.absarc(0, 0, 1, 0, PI, false); shell.lineTo(1, 0);
      const side = z => part(extrude(shell, .04, .02, 2, 24), (x, y) => lump(x, y, z, 9) > .3 ? '#e59a28' : '#ffc34d', { p: [0, .12, z * .26], r: [z * -.2, 0, 0] });
      const parts = [side(1), side(-1), part(tor(.12, .3, PI, 8, 12), '#f0ae38', { p: [0, .1, 0], r: [0, PI / 2, 0], s: [1, .4, 3.1] })], r = seeded(4);
      for (let i = 0; i < few(34); i++) { const a = .15 + r() * (PI - .3), q = .86 + r() * .2; parts.push(part(sph(.13, 8, 6), r.pick(['#74cf2e', '#5cb824', '#ff4a30', '#ffcf3a', '#7a3b1c', '#7a3b1c']), { p: [cos(a) * q, .14 + sin(a) * q, r.range(-.17, .17)], s: [1, .8, 1] })); }
      return merge(parts);
    },

    cupcake(frost = '#ff8fd0', wrap = '#38c8ff') {
      const parts = [part(cyl(.62, .44, .62, 40), (x, y, z) => Math.floor((Math.atan2(z, x) / TAU + 1) * 18) % 2 ? wrap : '#ffffff', { p: [0, .31, 0] })];
      for (const [y, q, t] of [[.72, .4, .27], [.98, .27, .24], [1.2, .14, .2]]) parts.push(part(bend(tor(q, t, TAU, 12, 32), v => { const a = Math.atan2(v.y, v.x); v.z += .05 * sin(a * 2 + y * 5); }), [frost, '#ffffff'].map((c, i) => i ? new THREE.Color(frost).lerp(new THREE.Color('#fff'), .45) : c), { p: [0, y, 0], r: [-PI / 2, 0, 0] }));
      parts.push(part(sph(.2, 12, 10), new THREE.Color(frost).lerp(new THREE.Color('#fff'), .4), { p: [0, 1.36, 0], s: [1, 1.1, 1] }), part(sph(.15, 14, 12), '#e8132f', { p: [0, 1.6, 0] }), part(tube([[0, 1.72, 0], [.04, 1.86, 0], [.13, 1.94, 0]], .017, 8, 5), '#4a8a22'));
      const r = seeded(31); for (let i = 0; i < few(22); i++) { const a = r() * TAU, y = .75 + r() * .5, q = .69 - (y - .72) * .52; parts.push(sprinkle([cos(a) * q, y, sin(a) * q], [r() * 3, r() * 3, 0], r.pick(SPRINKLES))); }
      return merge(parts);
    },
    cupcakeMint: () => M.cupcake('#7cf0c4', '#ffb21f'),

    lollipop(a = '#ff3b6b', b = '#ffffff') {
      const disc = (() => { const g = cyl(.7, .7, .2, 48, 1); return bend(g, v => v, false); })();
      const round = part(bend(sph(.72, 40, 24), v => { v.z *= .22; }), (x, y) => { const q = Math.hypot(x, y), an = Math.atan2(y, x); return ((an / TAU * 3 + q * 2.2 + 10) % 1) < .5 ? a : b; }, { p: [0, 1.6, 0] }); void disc;
      return merge([part(cyl(.055, .055, 1.3, 10), '#fff6e6', { p: [0, .65, 0] }), round, part(rbox(.34, .16, .06, .03, 1), '#ffd21f', { p: [-.15, .98, .05], r: [0, 0, .5] }), part(rbox(.34, .16, .06, .03, 1), '#ffd21f', { p: [.15, .98, .05], r: [0, 0, -.5] }), part(sph(.07, 8, 6), '#ffb300', { p: [0, .95, .07] })]);
    },
    lollipopBlue: () => M.lollipop('#2f9dff', '#fff36b'),

    candycane(col = '#ff2f3f') {
      const pts = [[0, 0, 0], [0, .6, 0], [0, 1.3, 0]]; for (let i = 0; i <= 8; i++) { const a = PI - i / 8 * PI * 1.05; pts.push([.36 + cos(a) * .36, 1.5 + sin(a) * .36, 0]); }
      const c = Geo.curve(pts), g = new THREE.TubeGeometry(c, 72, .14, 12, false), n = g.attributes.position.count, cols = [];
      for (let i = 0; i < n; i++) { const ringI = Math.floor(i / 13), j = i % 13; cols.push(((ringI / 72 * 9 + j / 12) % 1) < .5 ? col : '#ffffff'); }
      let k = 0; const p = part(g, () => cols[k++]);
      return merge([p, part(sph(.14, 12, 8), '#ffffff', { p: [0, 0.01, 0] }), part(sph(.14, 12, 8), col, { p: [.715, 1.47, 0] })]);
    },

    choc() {
      const parts = [part(rbox(.95, 1.2, .2, .05, 2), '#6b3218', { p: [0, 1.15, 0] })];
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) parts.push(part(rbox(.26, .28, .1, .045, 2), ['#5a2a14', '#8a4524'], { p: [-.3 + i * .3, .95 + j * .32, .12] }));
      parts.push(part(rbox(1.06, .95, .28, .06, 2), ['#6a2bd9', '#9450ff'], { p: [0, .47, 0] }), part(rbox(.8, .3, .3, .05, 1), '#ffd21f', { p: [0, .46, .012] }));
      for (let i = 0; i < 7; i++) parts.push(part(cone(.1, .2, 4), '#dfe6f5', { p: [-.44 + i * .147, .98, .02], s: [.9, 1, 1.4] }));
      return merge(parts);
    },

    cookie() {
      const parts = [part(bend(cyl(.86, .8, .22, 40, 2), v => { const k = 1 + .025 * lump(v.x, 0, v.z, 6); v.x *= k; v.z *= k; if (v.y > 0) v.y += .06 * (1 - (v.x * v.x + v.z * v.z)) + .02 * lump(v.x, 1, v.z, 8); }), ['#b8762c', '#e9ab57'], { p: [0, .86, 0], r: [PI / 2, 0, 0] })], r = seeded(12);
      for (let i = 0; i < 13; i++) { const a = i * 2.4, q = .12 + i / 13 * .6; parts.push(part(sph(.095, 10, 8), '#4a2210', { p: [cos(a) * q, .86 + sin(a) * q, .15], s: [1, 1, .6], r: [0, 0, r()] })); }
      return merge(parts);
    },

    pancakes() {
      const parts = []; for (let i = 0; i < 5; i++) parts.push(part(bend(cyl(.86, .86, .16, 36, 2), v => { const q = Math.hypot(v.x, v.z); if (q > .8 && Math.abs(v.y) > .05) { v.x *= .93; v.z *= .93; } }), (x, y, z) => Math.hypot(x, z) > .8 ? '#ffd789' : '#c9782c', { p: [.04 * sin(i * 2), .1 + i * .17, .04 * cos(i * 3)] }));
      parts.push(part(bend(cyl(.62, .62, .06, 40, 1), v => { const a = Math.atan2(v.z, v.x), k = 1 + .22 * sin(a * 5) + .1 * sin(a * 3 + 1); v.x *= k; v.z *= k; }), '#a34a0c', { p: [0, .89, 0] }), part(rbox(.34, .16, .34, .04, 2), ['#ffe58a', '#fff3b8'], { p: [0, 1.0, 0], r: [0, .5, 0] }));
      for (const a of [.4, 1.7, 2.9, 4.4, 5.3]) parts.push(part(cap(.085, .3 + .2 * sin(a * 3) ** 2, 5, 10), '#a34a0c', { p: [cos(a) * .87, .7, sin(a) * .87] }));
      return merge(parts);
    },

    kebab() {
      const cols = ['#8a4524', '#ff4a30', '#a8562a', '#5cb824', '#8a4524', '#ffcf3a', '#a8562a'], parts = [part(cyl(.035, .035, 2.3, 8), '#e8c48a', { p: [0, 1.15, 0] }), part(cone(.035, .12, 8), '#e8c48a', { p: [0, 2.35, 0] })];
      cols.forEach((c, i) => parts.push(part(rbox(.46, .26, .46, .09, 2), c, { p: [0, .5 + i * .25, 0], r: [0, i * .8, .06 * sin(i * 3)] })));
      return merge(parts);
    },

    doner() { // the spinning meat tower
      const parts = [part(cyl(.75, .85, .14, 32), '#c9d2de', { p: [0, .07, 0] }), part(cyl(.05, .05, 2.5, 10), '#aeb8c6', { p: [0, 1.25, 0] })];
      const prof = [[0, .2], [.34, .2]]; for (let i = 0; i <= 14; i++) prof.push([.36 + i / 14 * .34 + (i % 2) * .05, .25 + i / 14 * 1.75]); prof.push([.5, 2.1], [0, 2.14]);
      parts.push(part(bend(lathe(prof, 32), v => { const k = 1 + .03 * lump(v.x, v.y, v.z, 7); v.x *= k; v.z *= k; }), (x, y, z) => lump(x, y, z, 9) > .1 ? '#c4692f' : '#9a4718'));
      parts.push(part(sph(.2, 14, 10), '#ff4a30', { p: [0, 2.28, 0] }), part(sph(.06, 8, 6), '#3aa62a', { p: [0, 2.47, 0] }));
      return merge(parts);
    },

    popcorn() {
      const parts = [part(cyl(.62, .45, 1.1, 32), (x, y, z) => Math.floor((Math.atan2(z, x) / TAU + 1) * 12) % 2 ? '#ff2f3f' : '#ffffff', { p: [0, .55, 0] })], r = seeded(8);
      for (let i = 0; i < few(40); i++) { const a = r() * TAU, q = Math.sqrt(r()) * .56, y = 1.12 + (.56 - q) * .75; parts.push(part(sph(.15, 8, 6), r.chance(.3) ? '#ffe28a' : '#fffbe6', { p: [cos(a) * q, y, sin(a) * q], s: [1, .85, 1.1], r: [r() * 3, r() * 3, 0] })); }
      return merge(parts);
    },

    cake() {
      const parts = []; let y = 0;
      for (const [r, h, c] of [[.98, .5, '#ffd9ec'], [.7, .42, '#ff8fc8'], [.42, .36, '#ffd9ec']]) {
        parts.push(part(cyl(r, r, h, 40), c, { p: [0, y + h / 2, 0] }), part(bend(tor(r * .97, .07, TAU, 8, 48), v => { const a = Math.atan2(v.y, v.x); v.z -= .04 + .05 * sin(a * 9); }), '#ffffff', { p: [0, y + h, 0], r: [-PI / 2, 0, 0] }), part(tor(r, .06, TAU, 8, 40), '#fff3c4', { p: [0, y + .04, 0], r: [PI / 2, 0, 0] })); y += h;
        for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + y; if (r < .5 && i % 2) continue; parts.push(part(sph(.075, 10, 8), '#e8132f', { p: [cos(a) * (r - .12), y + .06, sin(a) * (r - .12)] })); }
      }
      for (const x of [-.15, .15]) parts.push(part(cyl(.035, .035, .34, 8), x < 0 ? '#38c8ff' : '#ffd21f', { p: [x, y + .17, 0] }), part(sph(.06, 8, 8), '#ff8a1f', { p: [x, y + .42, 0], s: [.8, 1.5, .8] }));
      return merge(parts);
    },

    cheese() {
      const s = poly([[-.9, 0], [.9, 0], [.9, .85]]), parts = [part(extrude(s, .9, .05, 2), ['#ffb81f', '#ffdf5a'], { p: [0, .06, 0] })];
      for (const [x, y, q] of [[.45, .22, .16], [.05, .2, .1], [.68, .52, .1], [-.35, .13, .07]]) parts.push(part(sph(q, 14, 10), '#e89a10', { p: [x, y + .06, .5], s: [1, 1, .2] }));
      return merge(parts);
    },

    chilli() { return merge([part(bend(cone(.34, 1.7, 20), v => { const t = (v.y + .85) / 1.7; v.x += .55 * t * t; }), ['#ff2412', '#ff5a2a'], { p: [-.2, 1.35, 0], r: [PI, 0, 0] }), part(sph(.34, 16, 10), '#ff2412', { p: [-.2, 2.15, 0], s: [1, .5, 1] }), part(cyl(.2, .26, .12, 12), '#3aa62a', { p: [-.2, 2.28, 0] }), part(tube([[-.2, 2.3, 0], [-.18, 2.5, 0], [-.05, 2.62, 0]], .045, 8, 6), '#3aa62a')]); },

    ketchup(c = '#ff2f3f', cap2 = '#ffffff') { return merge([part(lathe([[0, 0], [.42, 0], [.46, .08], [.46, 1.0], [.4, 1.2], [.2, 1.45], [.18, 1.6], [0, 1.6]], 28), c), part(cone(.17, .46, 18), cap2, { p: [0, 1.82, 0] }), part(cyl(.22, .24, .14, 20), cap2, { p: [0, 1.6, 0] }), part(cyl(.468, .468, .5, 28, 1, true, -.9, 1.8), '#fff6df', { p: [0, .58, 0] }), part(sph(.16, 12, 10), c, { p: [0, .6, .4], s: [1, 1, .55] })]); },
    mustard: () => M.ketchup('#ffcf1f', '#e8322f'),
    hotsauce: () => M.ketchup('#ff5a1f', '#3aa62a'),

    sushi() { return merge([part(rbox(1.5, .5, .8, .22, 3), '#fffaf0', { p: [0, .28, 0] }), part(bend(rbox(1.66, .26, .84, .12, 4), v => { v.y -= v.x * v.x * .16; }), (x) => Math.abs(sin(x * 8 + .6)) < .28 ? '#ffd9c2' : '#ff7a4a', { p: [0, .72, 0] }), part(rbox(.26, .78, .9, .05, 1), '#1f3b2a', { p: [0, .46, 0] })]); },

    // The enemy ----------------------------------------------------------
    broccoli() {
      const parts = [part(cyl(.2, .27, .9, 14), ['#8fcf5a', '#b6e57c'], { p: [0, .45, 0] })], r = seeded(6);
      for (const [x, y, z, s] of [[0, 1.45, 0, .5], [.42, 1.22, .12, .38], [-.42, 1.2, .1, .4], [.1, 1.2, .42, .36], [-.05, 1.2, -.42, .38], [.32, 1.5, -.2, .32], [-.3, 1.52, -.1, .32]]) { parts.push(part(bend(sph(s, 18, 14), v => { v.multiplyScalar(1 + .07 * lump(v.x + x, v.y, v.z, 13)); }), (a, b, c) => lump(a + x, b, c, 14) > .1 ? '#3fae35' : '#27882a', { p: [x, y, z] })); }
      for (const [x, z] of [[.24, .05], [-.24, .05], [0, .25]]) parts.push(part(cyl(.1, .13, .55, 8), '#a3dc6c', { p: [x, .88, z], r: [z * 1.6, 0, -x * 1.6] })); void r;
      return merge(parts);
    },
    carrot() { const parts = [part(bend(cone(.36, 1.6, 22), v => { const k = 1 + .04 * sin(v.y * 22); v.x *= k; v.z *= k; }), ['#ff7a1f', '#ff9a3c'], { p: [0, .8, 0], r: [PI, 0, 0] }), part(sph(.36, 18, 10), '#ff7a1f', { p: [0, 1.6, 0], s: [1, .45, 1] })]; for (const a of [-.5, -.2, .15, .5]) parts.push(part(cap(.06, .5, 4, 8), '#4cc02f', { p: [a * .5, 1.95, a * .2], r: [0, 0, -a] })); return merge(parts); },
    sprout() { const parts = [part(sph(.62, 22, 16), ['#5fae2c', '#a6dd58'], { p: [0, .62, 0] })]; for (let i = 0; i < 5; i++) parts.push(part(bend(sph(.68, 16, 12, 0, PI * .75, .25, 1.55), v => { v.multiplyScalar(1 + .03 * sin(v.y * 9)); }), ['#6cbf34', '#c9f07e'], { p: [0, .62, 0], r: [.12, i * TAU / 5, .1] })); return merge(parts); },
    salad() { const parts = [part(lathe([[0, 0], [.35, 0], [.4, .06], [.8, .5], [.95, .72], [.9, .74], [.72, .5], [0, .2]], 32), ['#dfe9ff', '#ffffff'])], r = seeded(17); for (let i = 0; i < few(26); i++) { const a = r() * TAU, q = Math.sqrt(r()) * .68; parts.push(part(bend(sph(.26, 10, 6), v => { v.y *= .28; v.y += .08 * sin(v.x * 12); }), r.pick(['#6fd03a', '#8fe04f', '#4cae28', '#6fd03a', '#ff4a30']), { p: [cos(a) * q, .68 + (.7 - q) * .35, sin(a) * q], r: [r() - .5, r() * 3, r() - .5] })); } return merge(parts); },

    // Toilet department ----------------------------------------------------
    toilet() {
      const W = ['#dfe8f5', '#ffffff'];
      return merge([
        part(bend(cyl(.36, .46, .62, 28, 4), v => { v.z *= 1.2; const t = (v.y + .31) / .62; const k = 1 - .16 * sin(t * PI); v.x *= k; v.z *= k; }), W, { p: [0, .31, .1] }),
        part(bend(lathe([[0, .55], [.4, .58], [.6, .78], [.62, .96], [.54, .98], [.46, .86], [0, .72]], 32), v => { v.z *= 1.22; }), W, { p: [0, 0, .16] }),
        part(cyl(.44, .44, .02, 28), '#8fdcff', { p: [0, .84, .16], s: [1, 1, 1.22] }),
        part(bend(tor(.52, .085, TAU, 10, 36), v => { v.y *= 1.22; v.z *= .6; }), '#ffd21f', { p: [0, 1.01, .16], r: [PI / 2, 0, 0] }),
        part(bend(cyl(.56, .56, .08, 32), v => { v.z *= 1.18; }), '#ffd21f', { p: [0, 1.6, -.36], r: [PI / 2 - .12, 0, 0] }),
        part(rbox(1.15, .85, .4, .1, 3), W, { p: [0, 1.32, -.66] }), part(rbox(1.24, .14, .48, .06, 2), '#ffffff', { p: [0, 1.78, -.66] }), part(rbox(.2, .07, .1, .03, 1), '#c9d2de', { p: [-.36, 1.55, -.42] })]);
    },
    looroll() { return merge([part(cyl(.62, .62, .95, 36), ['#eef4ff', '#ffffff'], { p: [0, .48, 0] }), part(cyl(.2, .2, .97, 20), '#b98a5a', { p: [0, .48, 0] }), part(cyl(.13, .13, .985, 20), '#7a5532', { p: [0, .48, 0] }), part(bend(new THREE.PlaneGeometry(.95, .8, 1, 10), v => { v.z += .1 * sin((v.y + .4) * 3.6); }), '#ffffff', { p: [.62, .28, .28], r: [0, 1.35, PI / 2] }), part(tor(.41, .012, TAU, 4, 30), '#cfd9ea', { p: [0, .96, 0], r: [PI / 2, 0, 0] })]); },
    poop() {
      const parts = []; [[.62, .26, .28], [.46, .62, .25], [.29, .94, .21], [.13, 1.2, .15]].forEach(([q, y, t], i) => parts.push(part(bend(tor(q, t, TAU, 12, 30), v => { const a = Math.atan2(v.y, v.x); v.z += .04 * sin(a + i); }), ['#6b3a1c', '#9a5a2e'], { p: [0, y, 0], r: [-PI / 2, 0, 0] }), part(cyl(q, q, t, 20), '#83491f', { p: [0, y, 0] })));
      parts.push(part(cone(.13, .32, 12), '#9a5a2e', { p: [.03, 1.42, 0], r: [0, 0, -.35] }));
      for (const x of [-.2, .2]) parts.push(part(sph(.155, 14, 12), '#ffffff', { p: [x, .84, .6], s: [1, 1.2, .6] }), part(sph(.075, 10, 8), '#1b1020', { p: [x * .9, .84, .69], s: [1, 1.2, .6] }));
      parts.push(part(tor(.2, .045, PI, 8, 16), '#3a1a0c', { p: [0, .5, .86], r: [.1, 0, PI] }));
      return merge(parts);
    },
    fart() { const parts = []; for (const [x, y, z, s] of [[0, .8, 0, .62], [.6, .62, .1, .42], [-.6, .66, .05, .46], [.28, 1.3, 0, .4], [-.32, 1.24, 0, .44], [.95, .4, 0, .24], [-.98, .42, 0, .26], [0, .5, .4, .4]]) parts.push(part(sph(s, 18, 14), ['#7fbf2a', '#d6f56a'], { p: [x, y, z] })); return merge(parts); },

    // Things for cards and board ------------------------------------------
    banana() { const pts = []; for (let i = 0; i <= 12; i++) { const a = -2.5 + i / 12 * 1.9; pts.push([cos(a) * .95 + .1, sin(a) * .95 + 1.35, 0]); } const g = new THREE.TubeGeometry(Geo.curve(pts), 30, .24, 10, false), p = g.attributes.position, c = Geo.curve(pts); for (let i = 0; i <= 30; i++) { const t = i / 30, k = .35 + .65 * Math.pow(sin(t * PI), .55), o = c.getPointAt(t); for (let j = 0; j <= 10; j++) { const q = i * 11 + j; p.setXYZ(q, o.x + (p.getX(q) - o.x) * k, o.y + (p.getY(q) - o.y) * k, o.z + (p.getZ(q) - o.z) * k); } } Geo.smoothNormals(g); return merge([part(g, ['#f2b90c', '#ffe13f']), part(sph(.1, 10, 8), '#5b3a12', { p: pts[0] }), part(cyl(.07, .09, .22, 8), '#8aa02a', { p: [pts[12][0] + .05, pts[12][1] + .06, 0], r: [0, 0, -.9] })]); },
    bananaSkin() { const parts = [part(cone(.12, .3, 8), '#8aa02a', { p: [0, .62, 0] }), part(sph(.2, 12, 8), '#ffe13f', { p: [0, .45, 0] })]; for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + .4, pt = [[0, .48, 0], [cos(a) * .3, .42, sin(a) * .3], [cos(a) * .66, .16, sin(a) * .66], [cos(a) * 1.02, .06, sin(a) * 1.02]]; const g = new THREE.TubeGeometry(Geo.curve(pt), 14, .15, 8, false); parts.push(part(bend(g, v => { v.y = v.y * .75 + .03; }), (x, y) => y > .12 ? '#ffd91f' : '#fff3b8')); } return merge(parts); },
    snackbox() {
      const parts = [part(rbox(1.3, 1.0, 1.0, .06, 2), ['#ff2f3f', '#ff5964'], { p: [0, .5, 0] }), part(rbox(1.36, .18, 1.06, .06, 2), '#ffd21f', { p: [0, 1.02, 0] })];
      const h = [[-.34, 1.08, 0], [-.34, 1.5, 0], [0, 1.66, 0], [.34, 1.5, 0], [.34, 1.08, 0]]; parts.push(part(tube(h, .07, 30, 8), '#ffd21f'));
      const q = [[-.17, .68, 0], [-.12, .8, 0], [.03, .84, 0], [.17, .74, 0], [.13, .6, 0], [.0, .5, 0], [0, .38, 0]]; parts.push(part(tube(q, .055, 28, 8), '#ffffff', { p: [0, 0, .53] }), part(sph(.07, 10, 8), '#ffffff', { p: [0, .24, .53] }));
      return merge(parts);
    },
    cloche() { return merge([part(cyl(1.02, .92, .1, 44), ['#c9d2de', '#f4f8ff'], { p: [0, .05, 0] }), part(tor(.98, .05, TAU, 8, 44), '#ffffff', { p: [0, .1, 0], r: [PI / 2, 0, 0] }), part(sph(.84, 36, 20, 0, TAU, 0, PI / 2), ['#d5deea', '#ffffff'], { p: [0, .12, 0] }), part(tor(.84, .04, TAU, 8, 40), '#ffd21f', { p: [0, .15, 0], r: [PI / 2, 0, 0] }), part(sph(.13, 16, 12), '#ffd21f', { p: [0, 1.06, 0] })]); },
    forkknife() {
      const steel = ['#b9c5d6', '#f6faff'], fork = [part(rbox(.16, 1.15, .1, .05, 2), ['#ff2f3f', '#ff6b74'], { p: [0, -.55, 0] }), part(rbox(.1, .5, .07, .03, 1), steel, { p: [0, .2, 0] }), part(rbox(.42, .22, .08, .04, 2), steel, { p: [0, .5, 0] })];
      for (const x of [-.16, -.053, .053, .16]) fork.push(part(rbox(.06, .5, .07, .025, 1), steel, { p: [x, .8, 0] }));
      const kn = new THREE.Shape(); kn.moveTo(-.09, 0); kn.lineTo(.13, 0); kn.quadraticCurveTo(.2, .7, -.02, 1.08); kn.quadraticCurveTo(-.1, 1.05, -.09, 0);
      const knife = [part(rbox(.16, 1.15, .1, .05, 2), ['#2f7dff', '#6fa8ff'], { p: [0, -.55, 0] }), part(extrude(kn, .05, .015, 1), steel)];
      const F = merge(fork), K = merge(knife); return merge([sub(F, { p: [.05, 1.12, .08], r: [0, 0, -.62] }), sub(K, { p: [-.05, 1.12, -.08], r: [0, 0, .62] })]);
    },
    gamepad() { return merge([part(bend(rbox(1.7, .85, .34, .16, 4), v => { const a = Math.abs(v.x); if (a > .35) v.y -= (a - .35) * .5; v.z += (a > .4 ? (a - .4) * .25 : 0); }), ['#7a35ff', '#a26bff'], { p: [0, 1.05, 0] }), part(rbox(.42, .13, .1, .04, 2), '#22123a', { p: [-.45, 1.12, .2] }), part(rbox(.13, .42, .1, .04, 2), '#22123a', { p: [-.45, 1.12, .2] }), part(cyl(.09, .09, .1, 16), '#ff2f3f', { p: [.62, 1.12, .22], r: [PI / 2, 0, 0] }), part(cyl(.09, .09, .1, 16), '#ffd21f', { p: [.45, 1.27, .2], r: [PI / 2, 0, 0] }), part(cyl(.09, .09, .1, 16), '#38c8ff', { p: [.45, .97, .2], r: [PI / 2, 0, 0] }), part(cyl(.09, .09, .1, 16), '#7be04b', { p: [.28, 1.12, .2], r: [PI / 2, 0, 0] }), part(rbox(.14, .06, .06, .02, 1), '#ffffff', { p: [0, 1.2, .19] })]); },
    wheel() { const cols = ['#ff2f3f', '#ffd21f', '#38c8ff', '#7be04b', '#ff7ac0', '#ff8a1f', '#a26bff', '#ffffff'], parts = []; cols.forEach((c, i) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.absarc(0, 0, .86, i * TAU / 8, (i + 1) * TAU / 8, false); s.lineTo(0, 0); parts.push(part(extrude(s, .12, 0, 1, 10), c, { p: [0, 1.08, 0] })); }); parts.push(part(tor(.88, .09, TAU, 10, 44), '#ffb31f', { p: [0, 1.08, 0] }), part(sph(.17, 16, 12), '#ffffff', { p: [0, 1.08, .06] }), part(cone(.16, .34, 3), '#e8132f', { p: [0, 2.0, .12], r: [PI, 0, 0] }), part(rbox(.9, .14, .5, .06, 1), '#8a4524', { p: [0, .07, 0] }), part(rbox(.16, .3, .16, .04, 1), '#8a4524', { p: [0, .16, 0] })); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; parts.push(part(sph(.04, 8, 6), '#fff6c9', { p: [cos(a) * .88, 1.08 + sin(a) * .88, .09] })); } return merge(parts); },
    crown() { const parts = [part(cyl(.72, .66, .42, 32, 1, true), ['#f0a51e', '#ffdf4a'], { p: [0, .3, 0] }), part(cyl(.68, .62, .42, 32, 1, true), '#b8691c', { p: [0, .3, 0], s: [-1, 1, 1] }), part(tor(.67, .07, TAU, 8, 36), '#ffdf4a', { p: [0, .1, 0], r: [PI / 2, 0, 0] })]; for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + .3; parts.push(part(cone(.22, .55, 4), ['#ffcf2e', '#ffe98a'], { p: [cos(a) * .69, .72, sin(a) * .69], r: [0, -a, 0], s: [.5, 1, 1] }), part(sph(.09, 10, 8), ['#ff2f3f', '#38c8ff'][i % 2], { p: [cos(a) * .69, 1.03, sin(a) * .69] }), part(sph(.08, 10, 8), ['#7be04b', '#ff7ac0'][i % 2], { p: [cos(a) * .72, .3, sin(a) * .72], s: [1, 1, 1] })); } return merge(parts); },
    shield() { const s = new THREE.Shape(); s.moveTo(0, 1.9); s.quadraticCurveTo(.5, 1.75, .85, 1.72); s.quadraticCurveTo(.95, .6, 0, 0); s.quadraticCurveTo(-.95, .6, -.85, 1.72); s.quadraticCurveTo(-.5, 1.75, 0, 1.9); return merge([part(extrude(s, .12, .07, 3), ['#e7a21c', '#ffdf4a'], { p: [0, .05, 0] }), part(extrude(s, .14, .05, 2), ['#ffb48a', '#ffd2b0'], { p: [0, .2, .05], s: [.84, .84, 1] }), part(sph(.5, 20, 14), ['#f7a47c', '#ffd2b0'], { p: [0, 1.0, .12], s: [1.05, 1, .55] }), part(sph(.07, 10, 8), '#c46a4a', { p: [0, .93, .4], s: [1, 1.3, .4] })]); },
    menu() { return merge([part(rbox(1.35, 1.75, .12, .06, 2), ['#6a1b2e', '#a1263f'], { p: [0, .95, 0] }), part(rbox(1.2, 1.6, .1, .04, 1), '#fff6df', { p: [.04, .95, .04] }), part(rbox(1.35, 1.75, .06, .03, 1), ['#7a1f35', '#c22f4d'], { p: [-.05, .95, .12], r: [0, -.18, 0] }), part(cyl(.32, .32, .04, 24), '#ffd21f', { p: [-.05, 1.12, .2], r: [PI / 2, 0, .18], order: 'YXZ' }), part(sph(.2, 14, 8, 0, TAU, 0, PI / 2), '#8a1f35', { p: [-.05, 1.03, .24], s: [1, .9, .3] }), part(rbox(.75, .07, .04, .02, 1), '#ffd21f', { p: [-.05, .6, .17], r: [0, -.18, 0] }), part(rbox(.55, .07, .04, .02, 1), '#ffd21f', { p: [-.05, .44, .17], r: [0, -.18, 0] })]); },
    lasso() { const parts = [], n = 7; for (let i = 0; i < n; i++) { const a = i / n * TAU; parts.push(part(cap(.17, .42, 8, 14), ['#a5341a', '#e2603a'], { p: [cos(a) * .68, 1.05 + sin(a) * .68, 0], r: [0, 0, a] }), part(sph(.07, 8, 6), '#ffb38a', { p: [cos(a + .45) * .7, 1.05 + sin(a + .45) * .7, 0] })); } return merge(parts); },
    swap() { const arrow = (c, z) => { const s = new THREE.Shape(); s.absarc(0, 0, .82, .35, 2.45, false); s.absarc(0, 0, .52, 2.45, .35, true); const h = poly([[-.36, 0], [.36, 0], [0, .5]]); return merge([part(extrude(s, .16, .03, 2, 20), c), part(extrude(h, .16, .03, 2), c, { p: [cos(2.45) * .67, sin(2.45) * .67, 0], r: [0, 0, 2.45] })]); }; return merge([sub(arrow('#ff2f3f'), { p: [0, 1.05, 0] }), sub(arrow('#2f9dff'), { p: [0, 1.05, 0], r: [0, 0, PI] })]); },
    hand() { const c = ['#ffb48a', '#ffd2b0'], parts = [part(rbox(.8, .8, .34, .16, 3), c, { p: [0, .95, 0] })]; [-.3, -.1, .1, .3].forEach((x, i) => parts.push(part(cap(.105, .42 + (i % 3 ? .1 : 0), 6, 12), c, { p: [x, 1.55 + (i % 3 ? .05 : 0), 0], r: [0, 0, -x * .35] }))); parts.push(part(cap(.12, .4, 6, 12), c, { p: [.5, 1.12, .02], r: [0, 0, -.9] }), part(rbox(.7, .42, .4, .1, 2), ['#2f7dff', '#6fa8ff'], { p: [0, .32, 0] }), part(rbox(.78, .12, .46, .05, 2), '#ffffff', { p: [0, .54, 0] })); for (const [x, y, l] of [[-.3, 1.95, .16], [.1, 2.0, .2], [.3, 1.9, .12], [.72, 1.25, .1]]) parts.push(part(cap(.06, l, 5, 10), '#ffcf3a', { p: [x, y - .08, .06] })); return merge(parts); },
    curry() { return merge([part(lathe([[0, 0], [.4, 0], [.44, .08], [.86, .46], [.98, .72], [.9, .74], [.76, .54], [0, .3]], 36), ['#2f7dff', '#6fa8ff']), part(cyl(.9, .7, .12, 36), '#e8761c', { p: [0, .62, 0] }), part(sph(.17, 12, 8), '#b8521a', { p: [.3, .7, .2] }), part(sph(.19, 12, 8), '#b8521a', { p: [-.3, .7, .12] }), part(sph(.17, 12, 8), '#c9601c', { p: [0, .71, -.32] }), part(cone(.09, .36, 10), '#ff2412', { p: [.1, .74, .38], r: [0, 0, 1.2] }), ...[[-.35, 1.2], [0, 1.35], [.35, 1.2]].map(([x, y]) => part(tube([[x, y - .28, 0], [x + .1, y - .08, 0], [x - .08, y + .12, 0], [x + .06, y + .34, 0]], .055, 20, 8), '#ff5a2a'))]); },
    sweets() { const parts = [part(bend(lathe([[0, 0], [.6, 0], [.74, .2], [.76, .8], [.62, 1.2], [.42, 1.36], [.62, 1.62], [.56, 1.64], [0, 1.4]], 30), v => { const a = Math.atan2(v.z, v.x); const k = 1 + .04 * sin(a * 8); v.x *= k; v.z *= k; }), (x, y, z) => Math.floor((Math.atan2(z, x) / TAU + 1) * 10) % 2 ? '#ff7ac0' : '#ffffff'), part(tor(.44, .07, TAU, 8, 28), '#38c8ff', { p: [0, 1.36, 0], r: [PI / 2, 0, 0] })]; const r = seeded(40); for (let i = 0; i < 9; i++) { const a = r() * TAU, q = r() * .38; parts.push(part(sph(.17, 12, 10), r.pick(SPRINKLES), { p: [cos(a) * q, 1.62 + r() * .16, sin(a) * q] })); } return merge(parts); },
    halfpizza() { const parts = [part(cyl(1, .96, .14, 40, 1, false, 0, PI), '#e8a44c', { p: [0, .07, 0] }), part(tor(.96, .12, PI, 10, 30), ['#c97a2b', '#f0b054'], { p: [0, .13, 0], r: [PI / 2, 0, -PI / 2] }), part(cyl(.9, .9, .1, 40, 1, false, 0, PI), '#ffcf3a', { p: [0, .13, 0] })]; for (const [x, z] of [[.3, .5], [.62, .1], [.35, -.35], [.2, .08], [.55, -.5]]) parts.push(part(cyl(.14, .14, .05, 18), '#d9301e', { p: [x, .19, z] })); return merge(parts.map(q => sub(merge([q]), { r: [PI / 2, PI / 2, 0], order: 'XYZ', p: [0, .45, 0] }))); },
    tomato() { return merge([part(bend(sph(.8, 28, 20), v => { const a = Math.atan2(v.z, v.x), k = 1 + .035 * Math.abs(sin(a * 2.5)); v.x *= k; v.z *= k; v.y *= .84; if (v.y > .5) v.y -= (.8 - Math.hypot(v.x, v.z)) * .12; }), ['#e8200f', '#ff5236'], { p: [0, .68, 0] }), ...[0, 1, 2, 3, 4].map(i => part(cone(.11, .5, 6), '#3aa62a', { p: [cos(i * TAU / 5) * .22, 1.31, sin(i * TAU / 5) * .22], r: [sin(i * TAU / 5) * 1.35, 0, -cos(i * TAU / 5) * 1.35] })), part(cyl(.04, .06, .26, 8), '#3aa62a', { p: [0, 1.42, 0] })]); },
    pie() { return merge([part(cyl(1, .74, .3, 40), ['#9aa6b8', '#dfe6f2'], { p: [0, .15, 0] }), part(bend(tor(.96, .12, TAU, 10, 60), v => { const a = Math.atan2(v.y, v.x); v.z += .04 * sin(a * 20); }), ['#c97a2b', '#f0b054'], { p: [0, .34, 0], r: [-PI / 2, 0, 0] }), part(bend(sph(.88, 28, 14, 0, TAU, 0, PI / 2), v => { v.y *= .5; v.y += .05 * lump(v.x, v.y, v.z, 6); }), ['#fff3da', '#ffffff'], { p: [0, .34, 0] }), part(sph(.13, 12, 10), '#e8132f', { p: [0, .86, 0] })]); },
    celery() { const parts = []; [-.2, 0, .2].forEach((x, i) => { parts.push(part(bend(cap(.13, 1.2, 5, 12), v => { v.x += .05 * v.y * v.y * (x * 5); }), ['#d9f2a0', '#9ada58'], { p: [x, .8, i === 1 ? .08 : 0], r: [0, 0, -x * .5] })); for (const [dx, dy] of [[0, .3], [-.15, .16], [.15, .16]]) parts.push(part(sph(.17, 10, 8), '#55b52e', { p: [x * 1.75 + dx, 1.42 + dy, 0], s: [1, 1.1, .6] })); }); return merge(parts); },
    trophy() { return merge([part(cyl(.5, .6, .24, 28), '#5b2b17', { p: [0, .12, 0] }), part(lathe([[0, .24], [.32, .24], [.12, .5], [.1, .72], [.3, .86], [.66, 1.2], [.78, 1.85], [.7, 1.86], [.58, 1.25], [0, .95]], 32), ['#f0a51e', '#ffe15a']), part(tor(.3, .065, PI * 1.2, 8, 20), '#ffcf2e', { p: [.78, 1.45, 0], r: [0, 0, -PI * .6] }), part(tor(.3, .065, PI * 1.2, 8, 20), '#ffcf2e', { p: [-.78, 1.45, 0], r: [0, 0, PI * .4] })]); },
    star() { const pts = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + PI / 2, q = i % 2 ? .44 : .95; pts.push([cos(a) * q, sin(a) * q]); } return merge([part(extrude(poly(pts), .16, .12, 4), ['#ffb31f', '#ffe45a'], { p: [0, 1, 0] })]); },

    // Christmas dinner ----------------------------------------------------
    pudding() { const parts = [part(sph(.85, 28, 20), (x, y, z) => lump(x, y, z, 12) > .45 ? '#2a130a' : '#6b3218', { p: [0, .8, 0], s: [1, .92, 1] }), part(bend(sph(.88, 36, 16, 0, TAU, 0, PI * .42), v => { const a = Math.atan2(v.z, v.x); if (v.y < .5) v.y -= .16 * (1 + sin(a * 6)); }), '#fffaf0', { p: [0, .82, 0], s: [1, .94, 1] })]; for (const a of [.5, -.5, 2.6]) parts.push(part(bend(sph(.26, 12, 8), v => { v.y *= .2; v.z *= .5 + .15 * sin(v.x * 22); }), '#2f9a34', { p: [cos(a) * .24, 1.66, sin(a) * .24], r: [0, -a, .2] })); for (const [x, z] of [[.06, .06], [-.08, .04], [0, -.08]]) parts.push(part(sph(.085, 10, 8), '#e8132f', { p: [x, 1.73, z] })); parts.push(part(cyl(.8, .7, .08, 32), '#ffffff', { p: [0, .04, 0] })); return merge(parts); },
    xmastree() { const parts = [part(cyl(.16, .2, .4, 12), '#7a4a22', { p: [0, .2, 0] })], r = seeded(77); [[.86, .85, .62], [.68, .8, 1.12], [.48, .72, 1.58]].forEach(([q, h, y]) => parts.push(part(bend(cone(q, h, 26), v => { const a = Math.atan2(v.z, v.x); if (v.y < 0) { const k = 1 + .08 * sin(a * 8); v.x *= k; v.z *= k; } }), ['#1f8a3a', '#4cc65a'], { p: [0, y, 0] }), part(bend(tor(q * .93, .055, TAU, 6, 32), v => { const a = Math.atan2(v.y, v.x); v.z += .03 * sin(a * 8); }), '#ffffff', { p: [0, y - h / 2 + .06, 0], r: [-PI / 2, 0, 0] }))); for (let i = 0; i < 18; i++) { const l = i % 3, [q, h, y] = [[.86, .85, .62], [.68, .8, 1.12], [.48, .72, 1.58]][l], a = i * 2.2, t = r.range(.2, .5); parts.push(part(sph(.075, 10, 8), r.pick(['#ff2f3f', '#ffd21f', '#38c8ff', '#ff7ac0']), { p: [cos(a) * q * (1 - t) * 1.05, y - h / 2 + h * t, sin(a) * q * (1 - t) * 1.05] })); } parts.push(sub(M.star(), { p: [0, 1.82, 0], s: .24 })); return merge(parts); },
    gingerman() { const c = ['#a85f22', '#cf8436'], d = .26, parts = [part(cyl(.44, .44, d, 28), c, { p: [0, 1.6, 0], r: [PI / 2, 0, 0] }), part(rbox(.72, .85, d, .12, 3), c, { p: [0, .95, 0] })]; for (const s of [-1, 1]) parts.push(part(cap(.17, .5, 6, 12), c, { p: [s * .52, 1.12, 0], r: [0, 0, s * 1.05], s: [1, 1, .76] }), part(cap(.19, .45, 6, 12), c, { p: [s * .22, .42, 0], r: [0, 0, s * .16], s: [1, 1, .7] }), part(sph(.06, 8, 6), '#2a130a', { p: [s * .15, 1.68, .14] }), part(tube([[s * .72, 1.0, .14], [s * .66, 1.12, .15], [s * .76, 1.18, .14], [s * .7, 1.28, .12]], .028, 12, 6), '#ffffff'), part(tube([[s * .1, .28, .14], [s * .2, .33, .15], [s * .28, .27, .14], [s * .36, .32, .13]], .028, 12, 6), '#ffffff')); parts.push(part(tor(.17, .03, PI, 6, 14), '#ffffff', { p: [0, 1.52, .14], r: [0, 0, PI] })); ['#ff2f3f', '#7be04b', '#38c8ff'].forEach((q, i) => parts.push(part(sph(.07, 10, 8), q, { p: [0, 1.2 - i * .22, .14] }))); return merge(parts); },
    turkey() { const parts = [part(cyl(1.15, 1.0, .1, 40), ['#c9d2de', '#ffffff'], { p: [0, .05, 0] }), part(bend(sph(.72, 28, 20), v => { v.x *= 1.1; v.y *= .86; if (v.y > 0) v.y *= 1 + .1 * cos(v.z * 3); v.multiplyScalar(1 + .02 * lump(v.x, v.y, v.z, 9)); }), ['#a4541a', '#e39a3e'], { p: [0, .72, 0] })]; for (const s of [-1, 1]) parts.push(part(bend(sph(.3, 18, 14), v => { v.x *= 1.0; v.z *= 1.7; }), ['#a4541a', '#d9882f'], { p: [s * .6, .55, .28], r: [.35, s * .3, 0] }), part(cap(.07, .34, 5, 8), '#fff3dd', { p: [s * .5, .8, .92], r: [1.1, 0, s * -.2] }), part(sph(.1, 10, 8), '#fff8ea', { p: [s * .46, .92, 1.1] }), part(sph(.24, 14, 10), '#c9762a', { p: [s * .72, .8, -.2], s: [.6, .8, 1.4] })); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; parts.push(part(bend(sph(.2, 10, 6), v => { v.y *= .3; }), i % 3 ? '#5cb82e' : '#ff4a30', { p: [cos(a) * .92, .16, sin(a) * .92], r: [.3 * sin(a), 0, -.3 * cos(a)] })); } return merge(parts); },
    present(a = '#ff2f3f', b = '#ffd21f') { return merge([part(rbox(1.2, 1.0, 1.2, .07, 2), [a, new THREE.Color(a).lerp(new THREE.Color('#fff'), .15)], { p: [0, .5, 0] }), part(rbox(1.28, .2, 1.28, .06, 2), a, { p: [0, 1.04, 0] }), part(rbox(.24, 1.16, 1.31, .02, 1), b, { p: [0, .58, 0] }), part(rbox(1.31, 1.16, .24, .02, 1), b, { p: [0, .58, 0] }), part(tor(.22, .08, TAU, 8, 20), b, { p: [.22, 1.32, 0], r: [0, 0, .5], s: [1.2, .8, 1] }), part(tor(.22, .08, TAU, 8, 20), b, { p: [-.22, 1.32, 0], r: [0, 0, -.5], s: [1.2, .8, 1] }), part(sph(.12, 10, 8), b, { p: [0, 1.24, 0] })]); },
    snowman() { const parts = [part(sph(.72, 24, 18), ['#d9ebff', '#ffffff'], { p: [0, .62, 0] }), part(sph(.46, 22, 16), ['#e2f0ff', '#ffffff'], { p: [0, 1.52, 0] }), part(cone(.09, .42, 10), '#ff8a1f', { p: [0, 1.5, .6], r: [PI / 2, 0, 0] }), part(cyl(.5, .5, .06, 28), '#2a2340', { p: [0, 1.86, 0] }), part(cyl(.32, .32, .4, 24), '#2a2340', { p: [0, 2.06, 0] }), part(cyl(.33, .33, .1, 24), '#ff2f3f', { p: [0, 1.95, 0] }), part(tor(.4, .1, TAU, 8, 28), '#ff2f3f', { p: [0, 1.22, 0], r: [PI / 2, 0, 0] }), part(rbox(.2, .5, .1, .04, 1), '#ff2f3f', { p: [.25, 1.0, .58], r: [-.2, 0, .15] })]; for (const s of [-1, 1]) parts.push(part(sph(.06, 8, 6), '#1b1020', { p: [s * .16, 1.62, .42] }), part(tube([[s * .6, .9, 0], [s * .95, 1.15, .05], [s * 1.15, 1.4, .1]], .04, 10, 6), '#7a4a22')); for (const y of [.5, .75, 1.0]) parts.push(part(sph(.06, 8, 6), '#1b1020', { p: [0, y, y > .9 ? .62 : .71] })); return merge(parts); },
    pumpkin() { const parts = []; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; parts.push(part(sph(.5, 16, 14), ['#e8660c', '#ff9a2a'], { p: [cos(a) * .34, .66, sin(a) * .34], s: [.72, 1.28, .72] })); } parts.push(part(cyl(.08, .13, .34, 10), '#4a8a22', { p: [0, 1.38, 0], r: [0, 0, .2] })); for (const s of [-1, 1]) parts.push(part(cone(.17, .28, 3), '#ffe15a', { p: [s * .27, .86, .76], r: [0, 0, 0], s: [1, 1, .3] })); parts.push(part(bend(tor(.3, .055, PI * .8, 6, 18), v => { v.z -= v.x * v.x * .7; }), '#ffe15a', { p: [0, .72, .82], r: [.12, 0, PI * 1.1] })); return merge(parts); },

    // Scenery -------------------------------------------------------------
    marshmallow() { return merge([part(cyl(.5, .5, .75, 24), ['#ffd9ec', '#ffffff'], { p: [0, .4, 0] }), part(tor(.42, .09, TAU, 8, 26), '#ffffff', { p: [0, .76, 0], r: [PI / 2, 0, 0] }), part(tor(.42, .09, TAU, 8, 26), '#ffd9ec', { p: [0, .05, 0], r: [PI / 2, 0, 0] })]); },
    macaron(c = '#ff7ac0') { return merge([part(lathe([[0, .12], [.7, .12], [.86, .2], [.88, .36], [.6, .55], [0, .58]], 30), c, { p: [0, .4, 0] }), part(lathe([[0, .0], [.6, .02], [.86, .16], [.86, .3], [.7, .38], [0, .38]], 30), c), part(cyl(.8, .8, .2, 30), '#fff6e6', { p: [0, .46, 0] })]); },
    umbrella() { const cols = ['#ff2f3f', '#ffd21f']; return merge([part(cyl(.05, .05, 2.1, 8), '#e8c48a', { p: [0, 1.05, 0] }), part(cone(1.15, .62, 16), (x, y, z) => cols[Math.floor((Math.atan2(z, x) / TAU + 1) * 8) % 2], { p: [0, 1.95, 0] }), part(sph(.07, 8, 6), '#ffffff', { p: [0, 2.3, 0] })]); },
    volcano() { return merge([part(bend(lathe([[1.6, 0], [1.25, .5], [.92, 1.1], [.62, 1.75], [.5, 2.05], [.38, 2.0], [.3, 1.8], [0, 1.75]], 34), v => { const k = 1 + .05 * lump(v.x, v.y, v.z, 3); v.x *= k; v.z *= k; }), ['#7a2c14', '#c4542a']), part(cyl(.4, .4, .06, 24), '#ffcf1f', { p: [0, 1.95, 0] }), ...[0, 1.1, 2.0, 3.1, 4.2, 5.3].map((a, i) => { const l = .55 + .35 * ((i * 7) % 5) / 4, pts = []; for (let k = 0; k <= 5; k++) { const t = k / 5 * l, q = .47 + t * 1.18, y = 2.06 - t * 2.05; pts.push([cos(a) * q, y + .02, sin(a) * q]); } return part(tube(pts, .13, 18, 8), '#ffc21a'); }), ...[0, 1.1, 2.0, 3.1, 4.2, 5.3].map((a, i) => { const l = .55 + .35 * ((i * 7) % 5) / 4, q = .47 + l * 1.18; return part(sph(.17, 12, 10), '#ffc21a', { p: [cos(a) * q, 2.06 - l * 2.05, sin(a) * q] }); })]); }
  };

  const cache = {};
  const get = id => cache[id] || (cache[id] = M[id]());
  // Lighter copies for scenery and big piles.
  const low = id => { const k = 'low:' + id; if (!cache[k]) { Geo.setDetail(.45); try { cache[k] = M[id](); } finally { Geo.setDetail(1); } } return cache[k]; };
  const far = id => { const k = 'far:' + id; if (!cache[k]) { Geo.setDetail(.28); try { cache[k] = M[id](); } finally { Geo.setDetail(1); } } return cache[k]; };
  const mid = id => { const k = 'mid:' + id; if (!cache[k]) { Geo.setDetail(.72); try { cache[k] = M[id](); } finally { Geo.setDetail(1); } } return cache[k]; };
  return { get, low, far, mid, ids: Object.keys(M), models: M };
})();
