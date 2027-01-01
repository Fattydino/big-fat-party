/* Geometry kit: build a model from simple coloured parts, then merge it all into one mesh. */
const Geo = (() => {
  const { TAU } = U;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const tmpC = new THREE.Color();
  const colorCache = {};
  const C = c => c && c.isColor ? c : (colorCache[c] || (colorCache[c] = new THREE.Color(c)));

  /* A part = geometry + colour + placement.
     colour: '#hex', or ['#bottom', '#top'] for a vertical blend, or (x,y,z,nx,ny,nz) => '#hex' | Color */
  function part(geo, color, o = {}) {
    const m = new THREE.Matrix4();
    const p = o.p || [0, 0, 0], r = o.r || [0, 0, 0];
    const s = o.s == null ? [1, 1, 1] : (typeof o.s === 'number' ? [o.s, o.s, o.s] : o.s);
    m.compose(V(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(r[0], r[1], r[2], o.order || 'XYZ')), V(...s));
    let g = geo.index ? geo : withIndex(geo);
    const pos = g.attributes.position, nor = g.attributes.normal;
    const n = pos.count, P = new Float32Array(n * 3), N = new Float32Array(n * 3), K = new Float32Array(n * 3);
    const nm = new THREE.Matrix3().getNormalMatrix(m);
    const v = V(0, 0, 0), w = V(0, 0, 0);
    let lo = Infinity, hi = -Infinity;
    if (Array.isArray(color)) for (let i = 0; i < n; i++) { const y = pos.getY(i); if (y < lo) lo = y; if (y > hi) hi = y; }
    const c0 = Array.isArray(color) ? C(color[0]) : null, c1 = Array.isArray(color) ? C(color[1]) : null;
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(pos, i); w.fromBufferAttribute(nor, i);
      let c;
      if (c0) c = tmpC.copy(c0).lerp(c1, hi > lo ? (v.y - lo) / (hi - lo) : 0);
      else if (typeof color === 'function') c = C(color(v.x, v.y, v.z, w.x, w.y, w.z));
      else c = C(color);
      K[i * 3] = c.r; K[i * 3 + 1] = c.g; K[i * 3 + 2] = c.b;
      v.applyMatrix4(m); w.applyMatrix3(nm).normalize();
      P[i * 3] = v.x; P[i * 3 + 1] = v.y; P[i * 3 + 2] = v.z;
      N[i * 3] = w.x; N[i * 3 + 1] = w.y; N[i * 3 + 2] = w.z;
    }
    return { P, N, K, I: g.index.array, flip: m.determinant() < 0 };
  }
  function withIndex(geo) {
    const n = geo.attributes.position.count, a = new Uint32Array(n);
    for (let i = 0; i < n; i++) a[i] = i;
    geo.setIndex(new THREE.BufferAttribute(a, 1));
    return geo;
  }
  function flat(list, out = []) { for (const x of list) { if (!x) continue; if (Array.isArray(x)) flat(x, out); else out.push(x); } return out; }

  function merge(list) {
    const parts = flat(list);
    let nv = 0, ni = 0;
    for (const p of parts) { nv += p.P.length / 3; ni += p.I.length; }
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), K = new Float32Array(nv * 3);
    const I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
    let vo = 0, io = 0;
    for (const p of parts) {
      P.set(p.P, vo * 3); N.set(p.N, vo * 3); K.set(p.K, vo * 3);
      const a = p.I;
      if (p.flip) for (let i = 0; i < a.length; i += 3) { I[io + i] = a[i] + vo; I[io + i + 1] = a[i + 2] + vo; I[io + i + 2] = a[i + 1] + vo; }
      else for (let i = 0; i < a.length; i++) I[io + i] = a[i] + vo;
      vo += p.P.length / 3; io += a.length;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    g.setAttribute('color', new THREE.BufferAttribute(K, 3));
    g.setIndex(new THREE.BufferAttribute(I, 1));
    return g;
  }
  // Re-place an already merged geometry as a part of a bigger one.
  function sub(geo, o = {}) {
    const m = new THREE.Matrix4();
    const p = o.p || [0, 0, 0], r = o.r || [0, 0, 0], s = o.s == null ? 1 : o.s;
    const ss = typeof s === 'number' ? [s, s, s] : s;
    m.compose(V(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(r[0], r[1], r[2], o.order || 'XYZ')), V(...ss));
    const g = geo.clone().applyMatrix4(m);
    return { P: g.attributes.position.array, N: g.attributes.normal.array, K: g.attributes.color.array, I: g.index.array, flip: m.determinant() < 0 };
  }

  // Shapes -------------------------------------------------------------
  // Scenery is built with a lower detail level than hero models, to keep phones fast.
  let detail = 1;
  const setDetail = k => { detail = k; };
  const few = n => detail === 1 ? n : Math.max(3, Math.round(n * (detail < .4 ? .3 : .55)));
  const q = (n, min = 5) => detail === 1 ? n : Math.max(Math.min(n, min), Math.round(n * detail));
  const sph = (r = 1, ws = 20, hs = 14, ...rest) => new THREE.SphereGeometry(r, q(ws, 6), q(hs, 4), ...rest);
  const cyl = (rt, rb, h, seg = 24, hseg = 1, open = false, t0 = 0, tl = TAU) => new THREE.CylinderGeometry(rt, rb, h, q(seg, 7), hseg, open, t0, tl);
  const cone = (r, h, seg = 24) => new THREE.ConeGeometry(r, h, q(seg, 6));
  const tor = (r, t, arc = TAU, ts = 12, rs = 28) => new THREE.TorusGeometry(r, t, q(ts, 5), q(rs, 8), arc);
  const cap = (r, len, cs = 6, rs = 14) => new THREE.CapsuleGeometry(r, len, q(cs, 2), q(rs, 6));
  const lathe = (pts, seg = 28, t0 = 0, tl = TAU) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), q(seg, 9), t0, tl);
  const curve = (pts, closed = false) => new THREE.CatmullRomCurve3(pts.map(p => V(...p)), closed);
  const tube = (pts, r, seg = 24, rs = 8, closed = false) => new THREE.TubeGeometry(curve(pts, closed), q(seg, 6), r, q(rs, 4), closed);

  // Box with properly rounded corners.
  function rbox(w, h, d, r = .1, seg = 3) {
    if (detail < .4) return new THREE.BoxGeometry(w, h, d);
    if (detail < 1) seg = 1;
    const s = seg * 2 + 1;
    const src = new THREE.BoxGeometry(1, 1, 1, s, s, s);
    const pos = src.attributes.position, nor = src.attributes.normal;
    r = Math.min(w / 2, h / 2, d / 2, r);
    const bx = w / 2 - r, by = h / 2 - r, bz = d / 2 - r, half = .5 / s;
    const n = V(0, 0, 0);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      n.set(x - Math.sign(x) * half, y - Math.sign(y) * half, z - Math.sign(z) * half).normalize();
      pos.setXYZ(i, bx * Math.sign(x) + n.x * r, by * Math.sign(y) + n.y * r, bz * Math.sign(z) + n.z * r);
      nor.setXYZ(i, n.x, n.y, n.z);
    }
    return src;
  }
  // Push every vertex through fn(vector) and rebuild the normals.
  function bend(geo, fn, renormal = true) {
    const g = geo.clone(), pos = g.attributes.position, v = V(0, 0, 0);
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); fn(v, i); pos.setXYZ(i, v.x, v.y, v.z); }
    if (renormal) smoothNormals(g);
    return g;
  }
  // computeVertexNormals leaves a visible seam where a shape wraps round; this averages matching points.
  function smoothNormals(g) {
    g.computeVertexNormals();
    const pos = g.attributes.position, nor = g.attributes.normal, map = new Map();
    const key = i => `${Math.round(pos.getX(i) * 2e3)},${Math.round(pos.getY(i) * 2e3)},${Math.round(pos.getZ(i) * 2e3)}`;
    for (let i = 0; i < pos.count; i++) { const k = key(i); let a = map.get(k); if (!a) map.set(k, a = []); a.push(i); }
    const n = V(0, 0, 0), t = V(0, 0, 0);
    for (const a of map.values()) {
      if (a.length < 2) continue;
      n.set(0, 0, 0);
      for (const i of a) n.add(t.fromBufferAttribute(nor, i));
      if (n.lengthSq() < 1e-9) continue;
      n.normalize();
      for (const i of a) nor.setXYZ(i, n.x, n.y, n.z);
    }
    return g;
  }
  function extrude(shape, depth, bevel = .05, seg = 3, curveSegments = 16) {
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: seg, curveSegments });
    g.translate(0, 0, -depth / 2);
    return g;
  }
  const poly = pts => { const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); s.closePath(); return s; };

  // Cheap smooth noise for lumpy food.
  const lump = (x, y, z, f = 3) => Math.sin(x * f + 1.3) * Math.sin(y * f * 1.1 + 2.1) * Math.sin(z * f * .9 + .7) + .5 * Math.sin(x * f * 2.1 + z * f * 1.7) * Math.sin(y * f * 1.9);

  /* Clay. f(x, y, z) says how far a point is from the skin (less than nothing = inside), and this stretches one smooth skin over it, made of little squares about h wide.
     The shading comes straight from f, so it looks smooth even when the squares are big. Only bothers with the squares near the skin. */
  function clay(f, lo, hi, h) {
    const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1, D = new Float32Array(nx * ny * nz), B = 4, X = i => lo[0] + i * h, Y = j => lo[1] + j * h, Z = k => lo[2] + k * h;
    for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
      const m = f(X(i + 1.5), Y(j + 1.5), Z(k + 1.5)), far = Math.abs(m) > h * 5.4, k1 = Math.min(nz, k + B), j1 = Math.min(ny, j + B), i1 = Math.min(nx, i + B);
      for (let c = k; c < k1; c++) for (let b = j; b < j1; b++) for (let a = i; a < i1; a++) D[(c * ny + b) * nx + a] = far ? m : f(X(a), Y(b), Z(c));
    }
    const sx = 1, sy = nx, sz = nx * ny, id = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [], E = [0, 1, 2, 3, 4, 5, 6, 7, 0, 2, 1, 3, 4, 6, 5, 7, 0, 4, 1, 5, 2, 6, 3, 7], O = [0, sx, sy, sx + sy, sz, sx + sz, sy + sz, sx + sy + sz];
    // One point in every cell that the skin goes through, in the middle of where it crosses the edges.
    for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const o = (k * ny + j) * nx + i; let s = 0; for (let c = 0; c < 8; c++) if (D[o + O[c]] < 0) s |= 1 << c; if (!s || s === 255) continue; let x = 0, y = 0, z = 0, n = 0;
      for (let e = 0; e < 24; e += 2) { const a = E[e], b = E[e + 1]; if ((s >> a & 1) === (s >> b & 1)) continue; const u = D[o + O[a]], t = u / (u - D[o + O[b]]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; n++; }
      id[o] = P.length / 3; P.push(X(i + x / n), Y(j + y / n), Z(k + z / n));
    }
    const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) I.push(a, c, b, a, d, c); else I.push(a, b, c, a, c, d); };
    for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const o = (k * ny + j) * nx + i, v = D[o] < 0;
      if (v !== D[o + sx] < 0) quad(id[o - sy - sz], id[o - sz], id[o], id[o - sy], !v); if (v !== D[o + sy] < 0) quad(id[o - sx - sz], id[o - sx], id[o], id[o - sz], !v); if (v !== D[o + sz] < 0) quad(id[o - sx - sy], id[o - sy], id[o], id[o - sx], !v); }
    const N = new Float32Array(P.length), e = h * .3; for (let i = 0; i < P.length; i += 3) {
      for (let go = 0; go < 2; go++) { const x = P[i], y = P[i + 1], z = P[i + 2], a = f(x + e, y - e, z - e), b = f(x - e, y - e, z + e), c = f(x - e, y + e, z - e), d = f(x + e, y + e, z + e), gx = a - b - c + d, gy = -a - b + c + d, gz = -a + b - c + d, q = Math.hypot(gx, gy, gz) || 1; N[i] = gx / q; N[i + 1] = gy / q; N[i + 2] = gz / q; if (!go) { const w = Math.max(-h * .5, Math.min(h * .5, (a + b + c + d) / 4 / (q / (4 * e)))); P[i] -= N[i] * w; P[i + 1] -= N[i + 1] * w; P[i + 2] -= N[i + 2] * w; } }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(I); return g;
  }
  // Lumps of clay: an egg (turned by r), a sausage that gets thinner, a brick with round corners, and sticking two together smoothly (k = how much they melt into each other).
  const egg = (cx, cy, cz, rx, ry, rz, r) => {
    const m = r ? new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(r[0], r[1], r[2])).transpose().elements : null, ax = 1 / rx, ay = 1 / ry, az = 1 / rz;
    return (x, y, z) => { x -= cx; y -= cy; z -= cz; if (m) { const a = m[0] * x + m[4] * y + m[8] * z, b = m[1] * x + m[5] * y + m[9] * z; z = m[2] * x + m[6] * y + m[10] * z; x = a; y = b; } x *= ax; y *= ay; z *= az; const k = Math.sqrt(x * x + y * y + z * z); x *= ax; y *= ay; z *= az; const q = Math.sqrt(x * x + y * y + z * z); return q > 1e-6 ? k * (k - 1) / q : -Math.min(rx, ry, rz); };
  };
  const sausage = (a, b, ra, rb = ra) => { const [ax, ay, az] = a, dx = b[0] - ax, dy = b[1] - ay, dz = b[2] - az, l = 1 / (dx * dx + dy * dy + dz * dz); return (x, y, z) => { x -= ax; y -= ay; z -= az; let t = (x * dx + y * dy + z * dz) * l; t = t < 0 ? 0 : t > 1 ? 1 : t; x -= dx * t; y -= dy * t; z -= dz * t; return Math.sqrt(x * x + y * y + z * z) - ra - (rb - ra) * t; }; };
  const brick = (cx, cy, cz, hx, hy, hz, r) => (x, y, z) => { x = Math.abs(x - cx) - hx + r; y = Math.abs(y - cy) - hy + r; z = Math.abs(z - cz) - hz + r; const a = x > 0 ? x : 0, b = y > 0 ? y : 0, c = z > 0 ? z : 0; return Math.sqrt(a * a + b * b + c * c) + Math.min(Math.max(x, y, z), 0) - r; };
  const stick = (a, b, k) => { const h = k - Math.abs(a - b); return h > 0 ? Math.min(a, b) - h * h / (4 * k) : Math.min(a, b); };
  // A list of [lump, how much it melts into the ones before it]. A minus sign in front digs a hole instead.
  const model = l => { const n = l.length; return (x, y, z) => { let d = l[0][0](x, y, z); for (let i = 1; i < n; i++) { const k = l[i][1], q = l[i][0](x, y, z); d = k < 0 ? -stick(-d, q, -k) : stick(d, q, k); } return d; }; };

  return { clay, egg, sausage, brick, stick, model, setDetail, few, V, C, part, merge, sub, sph, cyl, cone, tor, cap, lathe, tube, curve, rbox, bend, smoothNormals, extrude, poly, lump };
})();
