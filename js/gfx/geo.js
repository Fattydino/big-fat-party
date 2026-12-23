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

  return { setDetail, few, V, C, part, merge, sub, sph, cyl, cone, tor, cap, lathe, tube, curve, rbox, bend, smoothNormals, extrude, poly, lump };
})();
