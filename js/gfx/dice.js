/* Chunky 3D dice. Every character has their own numbers, so each die is painted to order. */
const Dice = (() => {
  const { TAU } = U, cache = {};
  const UPS = [[0, 0, 0], [0, -Math.PI / 2, 0], [0, Math.PI, 0], [0, Math.PI / 2, 0], [Math.PI / 2, 0, 0], [-Math.PI / 2, 0, 0]];   // turn to bring face i to the front
  let body = null;
  function face(n, bg, fg) {
    const k = n + bg; if (cache[k]) return cache[k]; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, 128, 128); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${n > 9 ? 74 : 98}px 'Chango','Titan One','Arial Black',sans-serif`; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = 'rgba(40,10,30,.35)'; g.strokeText(n, 64, 74); g.fillStyle = fg; g.fillText(n, 64, 70);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return cache[k] = new THREE.MeshStandardMaterial({ map: t, roughness: .35 });
  }
  class Die {
    constructor(faces, color = '#ffffff') {
      const white = color === '#ffffff', fg = white ? '#e3202f' : '#ffffff'; this.faces = faces.slice(0, 6); this.root = new THREE.Group(); this.spin = new THREE.Group(); this.root.add(this.spin);
      if (!body) body = Geo.rbox(1, 1, 1, .2, 4); this.mat = Look.make({ color, roughness: .3 }, .45); const b = new THREE.Mesh(body, this.mat); b.castShadow = true; this.spin.add(b);
      const pg = new THREE.PlaneGeometry(.64, .64); const pos = [[0, 0, .503], [.503, 0, 0], [0, 0, -.503], [-.503, 0, 0], [0, .503, 0], [0, -.503, 0]], rot = [[0, 0, 0], [0, Math.PI / 2, 0], [0, Math.PI, 0], [0, -Math.PI / 2, 0], [-Math.PI / 2, 0, 0], [Math.PI / 2, 0, 0]];
      this.faces.forEach((n, i) => { const m = new THREE.Mesh(pg, face(n, color, fg)); m.position.set(...pos[i]); m.rotation.set(...rot[i]); this.spin.add(m); });
      this.t = 0; this.mode = 'idle'; this.v = [2 + Math.random(), 3 + Math.random(), 1.2]; this.root.scale.setScalar(.001); this.size = .92; this.s = 0;
    }
    // Spin like mad, then land showing n.
    throwTo(n, secs = 1.15) { let i = this.faces.indexOf(n); if (i < 0) i = 0; const all = this.faces.map((f, k) => f === n ? k : -1).filter(k => k >= 0); i = all.length ? all[Math.floor(Math.random() * all.length)] : i; this.mode = 'throw'; this.t = 0; this.secs = secs; this.end = new THREE.Quaternion().setFromEuler(new THREE.Euler(...UPS[i])); this.ax = new THREE.Vector3(.7, 1, .35).normalize(); this.kick = 1; }
    pop() { this.mode = 'pop'; this.t = 0; }
    update(dt, cam) {
      this.t += dt; const S = this.spin; let y = Math.sin(this.t * 2.6) * .07, want = this.size;
      if (this.mode === 'idle') { S.rotation.x += this.v[0] * dt; S.rotation.y += this.v[1] * dt; S.rotation.z += this.v[2] * dt; }
      else if (this.mode === 'throw') { const k = Math.min(1, this.t / this.secs), left = Math.pow(1 - k, 2.2) * TAU * 3.4; S.quaternion.setFromAxisAngle(this.ax, left).multiply(this.end); y = Math.abs(Math.sin(k * Math.PI * 2.5)) * (1 - k) * 1.1; want = this.size * (1 + .25 * U.ease.outBack(Math.max(0, k - .75) * 4)); if (cam) { this.root.lookAt(cam.position); } }
      else if (this.mode === 'pop') { want = this.t < .1 ? this.size * 1.5 : 0; if (this.t > .5) this.dead = true; }
      this.s = U.damp(this.s, want, this.mode === 'pop' ? 22 : 12, dt); this.root.scale.setScalar(Math.max(.001, this.s)); S.position.y = y;
    }
    dispose() { this.mat.dispose(); if (this.root.parent) this.root.parent.remove(this.root); }
  }
  return { Die };
})();
