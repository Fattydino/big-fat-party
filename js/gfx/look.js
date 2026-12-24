/* Shared materials and lighting, so the board, characters, food icons and mini-games all look like one world. */
const Look = (() => {
  // A bright soft rim makes everything look like a glossy vinyl toy.
  function addRim(mat, strength = .55, color = '#fff3dc', power = 2.6) {
    const rim = { value: new THREE.Color(color).multiplyScalar(strength) };
    mat.onBeforeCompile = sh => {
      sh.uniforms.uRim = rim;
      sh.fragmentShader = 'uniform vec3 uRim;\n' + sh.fragmentShader.replace('#include <opaque_fragment>',
        `float rimF = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), ${power.toFixed(2)});
         outgoingLight += uRim * rimF * (0.35 + diffuseColor.rgb * 0.9);
         #include <opaque_fragment>`);
    };
    mat.customProgramCacheKey = () => 'rim' + power.toFixed(2);
    mat.userData.rim = rim;
    return mat;
  }
  const make = (o, rim = .5) => addRim(new THREE.MeshStandardMaterial(Object.assign({ roughness: .5, metalness: 0 }, o)), rim);

  let food, skin, icing, world;
  const mats = {
    get food() { return food || (food = make({ vertexColors: true, roughness: .4 }, .38)); },
    get skin() { return skin || (skin = make({ vertexColors: true, roughness: .46 }, .5)); },
    get icing() { return icing || (icing = make({ vertexColors: true, roughness: .62 }, .16)); },
    get world() { return world || (world = make({ vertexColors: true, roughness: .55 }, .25)); }
  };

  // Soft studio reflections: a gradient room with a few light panels, baked once.
  function env(renderer, top = '#cfe8ff', mid = '#fff2dc', low = '#ff9fb0') {
    const s = new THREE.Scene(), dim = window.OLD3D ? .5 : 1;   // the old 3D library cannot turn the room down afterwards
    const dome = new THREE.SphereGeometry(10, 24, 16), n = dome.attributes.position.count, col = new Float32Array(n * 3);
    const T = new THREE.Color(top), M = new THREE.Color(mid), L = new THREE.Color(low), c = new THREE.Color();
    for (let i = 0; i < n; i++) { const y = dome.attributes.position.getY(i) / 10; y > 0 ? c.copy(M).lerp(T, y) : c.copy(M).lerp(L, Math.min(1, -y * 1.6)); col[i * 3] = c.r * dim; col[i * 3 + 1] = c.g * dim; col[i * 3 + 2] = c.b * dim; }
    dome.setAttribute('color', new THREE.BufferAttribute(col, 3));
    s.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    const panel = (x, y, z, w, h, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k * dim, k * dim, k * dim), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    panel(-4, 7, 4, 5, 3, 5); panel(6, 5, -2, 3, 4, 2.5); panel(0, 8, -5, 6, 2, 2.5);
    const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(s, .035);
    pm.dispose();
    return rt.texture;
  }

  function lights(scene, o = {}) {
    const hemi = new THREE.HemisphereLight(o.sky || '#e6f3ff', o.ground || '#ffb9a0', o.hemi == null ? 1.0 : o.hemi);
    const sun = new THREE.DirectionalLight(o.sun || '#fff1d6', o.power == null ? 2.05 : o.power);
    sun.position.set(-6, 12, 8);
    scene.add(hemi, sun, sun.target);
    return { hemi, sun };
  }
  return { mats, make, addRim, env, lights };
})();
