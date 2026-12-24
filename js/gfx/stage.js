/* The theatre: one 3D view, a few sets (lobby, board, quiz show, arena), the actors, the camera and the special effects. */
const Stage = (() => {
  const { clamp, lerp, damp, TAU, ease } = U, PI = Math.PI, sin = Math.sin, cos = Math.cos, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  const { part, merge, sub, sph, cyl, cone, tor, cap, tube, rbox } = Geo;
  let r = null, scene, cam, lights, W = 1, H = 1, dpr = 1, T = 0, last = 0, raf = 0, quality = 2, slow = 0, frames = 0, set = null, name = '', sets = {}, world = null, L = null, boardKey = '', shake = 0, running = true, me = null, gagT = null;
  const actors = new Map(), tick = new Set(), tmp = V(), tmp2 = V();
  let hook = () => {};
  const view = { p: V(0, 6, 14), l: V(0, 1.5, 0), f: 42, k: 3.4 }, now = { p: V(0, 6, 14), l: V(0, 1.5, 0), f: 42 }, want = { t: 0, r: 0, b: 0, l: 0 }, inset = { t: 0, r: 0, b: 0, l: 0 };
  let mode = () => {}, cutNext = true, justCut = 0; const eye = V();

  // ---- set-up -----------------------------------------------------------------
  function init(canvas) {
    r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.setClearColor('#8fd8ff', 1);
    Sprites.setup(r); scene = new THREE.Scene(); scene.environment = Look.env(r); scene.environmentIntensity = .5; scene.fog = new THREE.Fog('#bfe9ff', 34, 130);
    cam = new THREE.PerspectiveCamera(42, 1, .1, 420); lights = Look.lights(scene); const s = lights.sun; s.castShadow = true; s.shadow.mapSize.set(2048, 2048); const c = s.shadow.camera; c.left = c.bottom = -17; c.right = c.top = 17; c.near = 1; c.far = 60; s.shadow.bias = -.0006; s.shadow.normalBias = .03;
    FX.setup(); addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 250)); if (window.visualViewport) visualViewport.addEventListener('resize', resize); resize();
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); hook('lost'); });
    last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function resize() { const c = r.domElement, b = c.parentElement ? c.parentElement.getBoundingClientRect() : { width: innerWidth, height: innerHeight }; W = Math.max(1, Math.round(b.width)); H = Math.max(1, Math.round(b.height)); dpr = Math.min(window.devicePixelRatio || 1, [1, 1.5, 2][quality]) * (api.res || 1); r.setPixelRatio(dpr); r.setSize(W, H, false); hook('resize'); }
  function setQuality(q) { quality = clamp(q, 0, 2); const s = lights.sun.shadow; const m = [512, 1024, 2048][quality]; if (s.mapSize.x !== m) { s.mapSize.set(m, m); if (s.map) { s.map.dispose(); s.map = null; } } resize(); }
  // Phones that struggle get a slightly softer picture instead of a jerky one.
  function watch(ms) { if (document.hidden || api.fixed) return; slow = lerp(slow, ms, .04); if (++frames > 90 && slow > 30 && quality > 0) { frames = 0; slow = 16; setQuality(quality - 1); } }

  function loop(t) { raf = requestAnimationFrame(loop); const ms = t - last; last = t; if (!running) return; watch(ms); frame(clamp(ms / 1000, .001, .06)); }
  function frame(dt) {
    T += dt; for (const f of tick) if (f(dt) === false) tick.delete(f);
    for (const a of actors.values()) a.update(dt); if (set && set.tick) set.tick(dt); FX.tick(dt); camera(dt); hook('frame', dt); if (!api.blind) r.render(scene, cam);
  }

  // ---- camera ----------------------------------------------------------------------
  // The part of the screen not covered by panels; the picture is centred in it.
  const free = () => ({ x: inset.l, y: inset.t, w: Math.max(60, W - inset.l - inset.r), h: Math.max(60, H - inset.t - inset.b) });
  const narrow = () => { const f = free(); return clamp((1.25 - f.w / f.h) / .75); };
  function camera(dt) {
    for (const k in want) inset[k] = cutNext ? want[k] : damp(inset[k], want[k], 7, dt); view.k = 3.4; mode(dt); const k = cutNext ? 1 : 1 - Math.exp(-view.k * dt); if (cutNext) justCut = 3; cutNext = false;
    now.p.lerp(view.p, k); now.l.lerp(view.l, k); now.f = lerp(now.f, view.f, k); const f = free();
    cam.fov = now.f; cam.aspect = f.w / f.h; cam.setViewOffset(f.w, f.h, -f.x, -f.y, W, H); cam.position.copy(now.p); if (shake > .001) { shake = damp(shake, 0, 5, dt); cam.position.x += (Math.random() - .5) * shake; cam.position.y += (Math.random() - .5) * shake; }
    cam.up.set(0, 1, 0); cam.lookAt(now.l); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }
  // Stand back far enough to fit w x h units into the free part of the screen.
  function fit(centre, w, h, dir, fov = 36, pad = 1.06) { const f = free(), a = f.w / f.h, t = Math.tan(fov * PI / 360), d = Math.max(h / 2 / t, w / 2 / (t * a)) * pad; view.f = fov; view.l.copy(centre); view.p.copy(dir).normalize().multiplyScalar(d).add(centre); return d; }
  const cams = {
    follow: (id, k = 3) => () => { const a = actors.get(id); if (!a) return; const p = a.pos; eye.set(p.x, p.y + 1.2, p.z); const n = narrow(), y = a.ground == null ? p.y : a.ground; view.f = lerp(42, 58, n); view.p.set(p.x * lerp(.45, .85, n), y + lerp(6.6, 6.7, n) + (p.y - y) * .5, p.z + lerp(10.2, 9.4, n)); view.l.set(p.x * lerp(.62, .9, n), y + .9 + (p.y - y) * .6, p.z - 2.4); view.k = k; },
    close: (id, up = 0) => () => { const a = actors.get(id); if (!a) return; const p = a.pos; eye.set(p.x, p.y + 1.2, p.z); const n = narrow(); view.f = lerp(38, 48, n); const g = a.ground == null ? p.y : a.ground; view.p.set(p.x + .9, g + 3.4 + up * .5, p.z + lerp(8.2, 9.6, n)); view.l.set(p.x, g + 1.75 + up, p.z); view.k = 4.2; },
    group: ids => () => { const l = ids.map(i => actors.get(i)).filter(Boolean); if (!l.length) return; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y = -9; for (const a of l) { x0 = Math.min(x0, a.pos.x); x1 = Math.max(x1, a.pos.x); z0 = Math.min(z0, a.pos.z); z1 = Math.max(z1, a.pos.z); y = Math.max(y, a.ground || 0); } const n = narrow(), w = Math.max(9, (x1 - x0) + 6), d = Math.max(7, (z1 - z0) * .8 + 6); const c = tmp.set((x0 + x1) / 2, y + 1, (z0 + z1) / 2 - .8); eye.copy(c); fit(c, w, d, tmp2.set(0, .72, 1), lerp(42, 54, n)); view.k = 2.6; },
    space: s => () => { const p = L.pts[s]; eye.set(p[0], p[1] + 1, p[2]); const n = narrow(); view.f = lerp(42, 58, n); view.p.set(p[0] * .7, p[1] + 5.6, p[2] + 8.6); view.l.set(p[0], p[1] + .5, p[2] - 1); }
  };
  // Change the lighting on the fly (somebody has just opened the kitchen door).
  function light(o) { if (o.hemi != null) lights.hemi.intensity = o.hemi; if (o.power != null) lights.sun.intensity = o.power; if (o.env != null) scene.environmentIntensity = o.env; if (o.sky) lights.hemi.color.set(o.sky); if (o.ground) lights.hemi.groundColor.set(o.ground); if (o.sun) lights.sun.color.set(o.sun); if (o.fog) scene.fog.color.set(o.fog); }
  function look(f, cut) { mode = f; if (cut) cutNext = true; }

  // ---- actors --------------------------------------------------------------------------
  class Actor {
    constructor(d) {
      this.id = d.id; this.char = d.char; this.person = new People.Person(d.char); this.root = this.person.root; this.pos = V(); this.ground = 0; this.yaw = 0; this.s = 1; this.to = { p: V(), yaw: 0, s: 1 }; this.job = null; this.at = 0; this.pie = null; this.vis = 1; scene.add(this.root);
      const p = this.person; p.onPing = () => { if (!gagT) hook('sfx', 'ping', this); }; p.onStrain = () => { if (!gagT) hook('sfx', 'strain', this); }; p.onBreath = (q, out, v) => { if (!gagT) hook('breath', this, out, v); };
    }
    put(p, yaw = 0, s = 1) { this.to.p.copy(p); this.to.yaw = yaw; this.to.s = s; this.pos.copy(p); this.yaw = yaw; this.s = s; this.ground = p.y; this.job = null; const q = this.person.pose; q.rollX = q.tuck = q.hop = q.lean = q.squash = q.twist = q.step = 0; this.person.busy = false; }
    update(dt) {
      if (this.job) { if (this.job(dt) === true) this.job = null; }
      else { const d = this.pos.distanceTo(this.to.p); if (d > .02) this.person.pose.step = sin(T * 16) * Math.min(.5, d); else this.person.pose.step = 0; this.pos.x = damp(this.pos.x, this.to.p.x, 7, dt); this.pos.y = damp(this.pos.y, this.to.p.y, 9, dt); this.pos.z = damp(this.pos.z, this.to.p.z, 7, dt); this.ground = this.pos.y; let y = this.to.yaw - this.yaw; y = Math.atan2(sin(y), cos(y)); this.yaw += y * (1 - Math.exp(-8 * dt)); this.s = damp(this.s, this.to.s, 7, dt); }
      this.person.lift = Math.max(0, this.pos.y - this.ground) / this.s; this.root.position.copy(this.pos); this.root.rotation.y = this.yaw; this.root.scale.setScalar(this.s); this.person.update(dt); if (this.pie) this.pie(dt);
    }
    head(o = V()) { this.person.head.getWorldPosition(o); return o; }
    mouth(o = V()) { this.person.mouth.getWorldPosition(o); return o; }
    dispose() { scene.remove(this.root); this.person.dispose(); }
  }
  // Keep the cast in step with the player list.
  function cast(list) {
    const seen = new Set(); list.forEach((d, i) => { seen.add(d.id); let a = actors.get(d.id); if (a && a.char !== d.char) { const p = a.pos.clone(), y = a.yaw, s = a.s, at = a.at, gr = a.ground; a.dispose(); a = new Actor(d); a.put(p, y, s); a.at = at; a.ground = gr; a.to.p.copy(p); actors.set(d.id, a); if (set && set.keep !== 1) poof(a, 14); } if (!a) { a = new Actor(d); actors.set(d.id, a); a.fresh = 1; } a.i = i; a.name = d.name; a.color = d.color || People.byId[d.char].color; });
    for (const [id, a] of actors) if (!seen.has(id)) { a.dispose(); actors.delete(id); } seats();
  }
  const list = () => [...actors.values()].sort((a, b) => a.i - b.i);
  function seats(jump) { if (!set || !set.seat) return; const l = list().filter(a => !a.away); l.forEach((a, i) => { const s = set.seat(i, l.length, a); if (!s) return; if (jump || a.fresh) { a.put(s.p, s.yaw || 0, s.s || 1); a.fresh = 0; } else { a.to.p.copy(s.p); a.to.yaw = s.yaw || 0; a.to.s = s.s || 1; } }); }

  // ---- sets ------------------------------------------------------------------------------------
  const makers = {};
  function show(n, o = {}) {
    if (n === 'board' && !world) return; const S = n === 'board' ? sets.board : (sets[n] || (sets[n] = makers[n]())); if (set !== S) { if (set) { set.group.visible = false; if (set.leave) set.leave(); } set = S; name = n; if (!S.group.parent) scene.add(S.group); S.group.visible = true; const k = S.sky; scene.fog.color.set(k.fog); scene.fog.near = S.near || 34; scene.fog.far = S.far || 130; lights.hemi.color.set(k.sky); lights.hemi.groundColor.set(k.ground); lights.hemi.intensity = k.hemi; lights.sun.color.set(k.sun); lights.sun.intensity = k.power; scene.environmentIntensity = .5; for (const a of actors.values()) { a.away = 0; a.person.headYaw = 0; a.person.gaze = null; a.root.visible = true; } FX.clear(); cutNext = true; if (S.enter) S.enter(o); seats(true); } else if (S.enter && o.force) S.enter(o);
  }
  // Keep the shadow window centred on the action.
  function sunAt(p, reach = 17, off) { const s = lights.sun, c = s.shadow.camera, q = 34 / s.shadow.mapSize.x * 4, x = Math.round(p.x / q) * q, z = Math.round(p.z / q) * q; s.position.set(x + (off ? off[0] : -9), p.y + (off ? off[1] : 18), z + (off ? off[2] : 11)); s.target.position.set(x, p.y, z); if (c.right !== reach) { c.left = c.bottom = -reach; c.right = c.top = reach; c.updateProjectionMatrix(); } }

  // The board -----------------------------------------------------------
  function board(b) {
    const k = [b.n, b.seed, b.zones, b.sky].join(); if (k === boardKey) return; if (world) { scene.remove(world.group); world.dispose(); } boardKey = k; L = World.layout(b.n, b.seed, b.zones, b.sky); L.types = b.types; world = World.build(L); world.group.visible = false;
    const traps = new Map(); sets.board = { group: world.group, sky: world.sky, tick: dt => { cam.userData.cut = cutNext || justCut > 0; justCut--; world.tick(dt, cam, eye); sunAt(now.l); for (const m of traps.values()) m.rotation.y += dt * .6; }, enter() { if (!sets.board.kept) mode = cams.space(0); }, seat: (i, n, a) => spot(a), traps };
    if (name === 'board') { set = null; show('board'); }
  }
  // Where to stand on a space when it is shared.
  function spot(a) {
    const s = clamp(a.at, 0, L.n), all = list().filter(x => x.at === s && !x.gone), n = all.length, i = Math.max(0, all.indexOf(a)), p = L.pts[s], o = V(p[0], p[1] + (s ? .18 : .0), p[2]);
    if (s === 0) { const per = Math.min(4, n), row = Math.floor(i / per), inRow = Math.min(per, n - row * per), k = i % per; return { p: o.add(V((k - (inRow - 1) / 2) * 2.15 + 1.2, 0, 1.7 + row * 1.9)), yaw: 0, s: .78 }; }
    if (s === L.n && a.home) { return { p: V(world.centre.x + (i - (n - 1) / 2) * 2.4, world.centre.y, world.centre.z + 9.2), yaw: 0, s: .8 }; }
    if (n < 2) return { p: o, yaw: 0, s: .8 }; const R = n === 2 ? .72 : n === 3 ? .82 : .95, q = n === 2 ? 0 : -PI / 2 + PI, A = q + i / n * TAU; return { p: o.add(V(cos(A) * R * (n === 2 ? 1 : 1), 0, sin(A) * R * .8)), yaw: 0, s: n === 2 ? .66 : n < 5 ? .56 : .48 };
  }
  function setTraps(l) { if (!sets.board) return; const m = sets.board.traps, seen = new Set(); for (const t of l) { seen.add(t.at); if (!m.has(t.at)) { const x = new THREE.Mesh(Food.get('bananaSkin'), Look.mats.food), p = L.pts[t.at]; x.position.set(p[0] + .35, p[1] + .22, p[2] + .55); x.scale.setScalar(.75); x.castShadow = true; world.group.add(x); m.set(t.at, x); } } for (const [k, x] of m) if (!seen.has(k)) { world.group.remove(x); m.delete(k); } }
  // Everyone to where the host says they are (after joining late or missing something).
  function sync(ps) { let ch = false; for (const p of ps) { const a = actors.get(p.id); if (!a) continue; const home = !!p.done; if (a.home !== home) { a.home = home; ch = true; } if (a.at !== p.pos && !a.job && !(a.hold > T)) { a.at = p.pos; ch = true; if (name === 'board') { const s = spot(a); a.put(s.p, 0, s.s); } } } if (ch && name === 'board') seats(); }

  // Back from another tab: stop whatever was half done and put everyone where they belong.
  function settle(ps) { if (!/^(board|quiz|lobby|feast)$/.test(name)) return; clearDice(); for (const a of actors.values()) { a.job = null; a.hold = 0; a.hit = 0; a.person.busy = false; const p = ps && ps.find(x => x.id === a.id); if (p) { a.at = p.pos; a.home = !!p.done; } } if (gagT) gagT.t = Math.max(gagT.t, 5.9); cutNext = true; seats(true); }

  // ---- getting about ----------------------------------------------------------------------------------
  const yawTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
  function turn(a, y, dt, k = 12) { let d = y - a.yaw; d = Math.atan2(sin(d), cos(d)); a.yaw += d * (1 - Math.exp(-k * dt)); }
  function move(ev) {
    const a = actors.get(ev.p); if (!a || !L) return; if (name !== 'board') show('board'); a.at = ev.to; const n = Math.abs(ev.to - ev.from), how = ev.how, P = a.person, st = P.spec.move, end = spot(a), S0 = a.s, start = a.pos.clone(); a.hold = T + 12; P.busy = true; P.pant = 0; if (P.mood !== 'idle') P.setMood('idle');
    const path = []; for (let i = 1; i < n; i++) { const p = L.pts[ev.from + i * Math.sign(ev.to - ev.from)]; path.push(V(p[0], p[1] + .18, p[2])); } path.push(end.p.clone()); path.unshift(start);
    const secs = Rules.travel(how, st, n) / 1000; let t = 0, seg = -1; seats(); a.to.s = end.s; const finish = () => { const q = P.pose; q.rollX = q.tuck = q.hop = q.lean = q.squash = q.twist = q.step = 0; a.pos.copy(end.p); a.ground = end.p.y; P.busy = false; a.hold = 0; seats(); };
    if (how === 'walk') {
      const t0 = .35, per = (Rules.STEP[st] || 400) / 1000, walk = n * per, turns = Math.max(1, Math.round(n * World.GAP / 5.4)); hook('sfx', 'go', a);
      a.job = dt => {
        t += dt; const q = P.pose; a.s = damp(a.s, .8 * (n ? 1 : 1), 6, dt);
        if (t < t0) { turn(a, yawTo(path[0], path[1]), dt); if (st === 'roll') q.tuck = ease.inOut(t / t0); else if (st === 'belly') { q.squash = .2 * sin(t / t0 * PI); } return; }
        const w = Math.min(n, (t - t0) / per), i = Math.min(n - 1, Math.floor(w)), u = clamp(w - i), A = path[i], B = path[i + 1];
        if (w < n || i !== seg) {
          if (i !== seg) { seg = i; hook('step', a, st, i); if (st === 'bounce') P.bump(1.2); if (st === 'waddle') P.bump(.5); }
          const e = st === 'bounce' ? ease.inOut(u) : st === 'waddle' ? lerp(u, ease.inOut(u), .55) : u; a.pos.lerpVectors(A, B, e); a.ground = a.pos.y; turn(a, yawTo(A, B), dt, st === 'roll' ? 9 : 12);
          if (st === 'waddle') { const c = w * PI; q.lean = sin(c * 2) * .17; q.step = sin(c * 2) * .75; q.hop = Math.abs(sin(c * 2)) * .12; q.twist = sin(c * 2) * .16; }
          else if (st === 'bounce') { q.hop = sin(u * PI) * 1.35; q.squash = u < .12 ? .3 * (1 - u / .12) : u > .9 ? .18 * (u - .9) / .1 : -.08; q.lean = sin(w * PI) * .06; }
          else if (st === 'roll') { q.tuck = 1; q.rollX = w / n * turns * TAU; q.squash = Math.abs(sin(q.rollX)) * .06; if (Math.random() < dt * 14) FX.dust(a.pos.x, a.pos.y + .15, a.pos.z, 1); }
          else { const k = Math.min(1, (t - t0) / .25); q.tuck = .62 * k; q.rollX = PI / 2 * ease.outBack(k); q.lean = 0; q.twist = sin(w * 2.6) * .5; if (Math.random() < dt * 16) FX.dust(a.pos.x, a.pos.y + .15, a.pos.z, 1); }
          return;
        }
        // arrived: get up, puff, face the camera
        const e = clamp((t - t0 - walk) / .45); a.pos.copy(end.p); a.ground = end.p.y; turn(a, 0, dt, 9); a.s = damp(a.s, end.s, 10, dt);
        q.tuck = lerp(st === 'roll' ? 1 : st === 'belly' ? .62 : 0, 0, e); q.rollX = st === 'belly' ? PI / 2 * (1 - e) : 0; q.hop = q.lean = q.step = 0; q.twist = 0; q.squash = .16 * sin(e * PI);
        if (e >= 1) { finish(); P.pant = Math.min(1.6, .7 + n * .12); P.bump(1); hook('arrive', a, n); return true; }
      };
    } else if (how === 'slip') {
      hook('sfx', 'slip', a); P.setMood('shock', secs + .6); const total = secs - .5;
      a.job = dt => { t += dt; const u = clamp(t / total), w = ease.outCubic(u) * n, i = Math.min(n - 1, Math.floor(w)), q = P.pose; a.pos.lerpVectors(path[i], path[i + 1], w - i); a.ground = a.pos.y; q.tuck = .55 * Math.min(1, t * 6) * (1 - clamp((t - total) / .4)); q.rollX = -PI / 2 * Math.min(1, t * 6) * (1 - clamp((t - total) / .4)); a.yaw = (1 - ease.outCubic(u)) * TAU * 1.5; if (t >= secs) { finish(); a.yaw = 0; P.setMood('dizzy', 2.2); hook('sfx', 'thud', a); P.bump(1.4); return true; } };
    } else if (how === 'fly') {
      const back = ev.to < ev.from, hgt = 3.2 + Math.min(4, n * .5), fly = secs - .35; hook('sfx', 'launch', a); FX.fart(start.x, start.y + .7, start.z + .8, 16); P.setMood('shock', secs);
      a.job = dt => { t += dt; const u = clamp(t / fly), q = P.pose; a.pos.lerpVectors(start, end.p, u); a.ground = a.pos.y; a.pos.y += sin(u * PI) * hgt; q.rollX = (back ? -1 : 1) * TAU * Math.max(1, Math.round(n / 3)) * ease.inOut(u); q.tuck = clamp(sin(u * PI) * 3); if (Math.random() < dt * 26 && u < .8) FX.fart(a.pos.x, a.pos.y + .4, a.pos.z, 1); if (u >= 1 && !a.hit) { a.hit = 1; shake = Math.max(shake, .5); FX.dust(end.p.x, end.p.y + .1, end.p.z, 14); hook('sfx', 'splat', a); P.bump(2.2); } if (t >= secs) { a.hit = 0; finish(); P.setMood(back ? 'dizzy' : 'happy', back ? 2.2 : 1.3); return true; } };
    } else if (how === 'lasso') {
      const other = list().find(x => x !== a && x.at >= ev.to && x.at - ev.to < 2) || null, rope = sausages(); hook('sfx', 'lasso', a); const goal = () => (other ? other.pos : end.p);
      a.job = dt => { t += dt; const u = clamp((t - .55) / (secs - .95)), q = P.pose, w = ease.inOut(u) * n, i = Math.min(n - 1, Math.floor(w)); a.pos.lerpVectors(path[i], path[i + 1], w - i); a.ground = a.pos.y; turn(a, yawTo(a.pos, goal()), dt, 10); q.tuck = .5 * clamp(t * 4 - 1.4) * (1 - clamp((t - secs + .4) / .35)); q.rollX = PI / 2 * clamp(t * 4 - 1.4) * (1 - clamp((t - secs + .4) / .35)); rope.set(a.pos, goal(), clamp(t / .4)); if (Math.random() < dt * 16 && u > 0 && u < 1) FX.dust(a.pos.x, a.pos.y + .15, a.pos.z, 1); if (t >= secs) { rope.done(); finish(); P.setMood('happy', 1.4); return true; } };
    }
  }
  function sausages() { const n = 16, m = new THREE.InstancedMesh(cap(.13, .32, 5, 10), Look.make({ color: '#d9603a', roughness: .35 }), n), q = new THREE.Quaternion(), M = new THREE.Matrix4(), one = V(1, 1, 1), up = V(0, 1, 0), d = V(), p = V(); m.frustumCulled = false; scene.add(m); return { set(a, b, k) { for (let i = 0; i < n; i++) { const u = (i + .5) / n * k; p.lerpVectors(a, b, u); p.y += 1.1 + sin(u * PI) * .9; d.copy(b).sub(a); d.y += cos(u * PI) * 2; q.setFromUnitVectors(up, d.normalize()); M.compose(p, q, one); m.setMatrixAt(i, M); } m.instanceMatrix.needsUpdate = true; }, done() { scene.remove(m); m.dispose(); } }; }
  function swap(ev) {
    const a = actors.get(ev.a), b = actors.get(ev.b); if (!a || !b) return; if (name !== 'board') show('board'); look(cams.group([a.id, b.id])); a.at = ev.pa; b.at = ev.pb; const secs = Rules.travel('swap') / 1000; hook('sfx', 'swap', a);
    [a, b].forEach((x, i) => { const s = x.pos.clone(), e = spot(x), P = x.person; let t = 0, bonk = 0; P.busy = true; x.hold = T + 6; P.setMood('shock', secs); x.job = dt => { t += dt; const u = clamp((t - .35) / (secs - .75)); x.pos.lerpVectors(s, e.p, u); x.ground = x.pos.y; x.pos.y += sin(u * PI) * (i ? 3 : 4.6); P.pose.rollX = TAU * 2 * u; P.pose.tuck = clamp(sin(u * PI) * 3); if (u > .5 && !bonk) { bonk = 1; if (!i) { hook('sfx', 'boing', x); FX.stars(x.pos.x, x.pos.y, x.pos.z, 10); } } if (t >= secs) { P.pose.rollX = P.pose.tuck = 0; x.pos.copy(e.p); x.s = e.s; P.busy = false; x.hold = 0; P.bump(1.6); FX.dust(e.p.x, e.p.y, e.p.z, 8); seats(); return true; } }; });
  }

  // ---- props thrown at people ------------------------------------------------------------------------
  function poof(a, n = 10) { FX.dust(a.pos.x, a.pos.y + 1, a.pos.z, n); }
  function toss(id, from, to, secs, done, o = {}) { const m = new THREE.Mesh(Food.low(id), Look.mats.food); m.castShadow = true; const s = o.s || .7, a = from.clone(); scene.add(m); let t = 0; const v = [Math.random() * 6 - 3, 6 + Math.random() * 4]; tick.add(dt => { t += dt; const u = clamp(t / secs), b = typeof to === 'function' ? to() : to; m.position.lerpVectors(a, b, u); m.position.y += sin(u * PI) * (o.h == null ? 1.4 : o.h); m.rotation.x += v[0] * dt; m.rotation.y += v[1] * dt; m.scale.setScalar(s * Math.min(1, t * 8)); if (u >= 1) { scene.remove(m); if (done) done(b); return false; } }); }
  // Something tasty flies straight into someone's mouth.
  function feed(id, what) { const a = actors.get(id); if (!a) return; const h = a.head(); a.person.setMood('eat', 1.5); toss(what || U.rand.pick(['burger', 'pizza', 'donut', 'hotdog', 'nugget', 'taco', 'cupcake', 'drumstick']), V(h.x + (Math.random() - .5) * 3, h.y + 3.4, h.z + 3.2), () => a.mouth(tmp).clone(), .6, p => { FX.crumbs(p.x, p.y, p.z + .15, 9); hook('sfx', 'gulp', a); a.person.bump(1); a.person.fat = Math.min(.5, a.person.fat + .035); }, { s: .62 * a.s }); }
  function pie(id) {
    const a = actors.get(id); if (!a) return; a.person.setMood('shock', 1); toss('pie', cam.position.clone().add(V(0, -.6, -1)), () => a.head(tmp).clone().add(tmp2.set(0, 0, .3 * a.s)), .42, p => {
      FX.cream(p.x, p.y, p.z + .2, 16); hook('sfx', 'splat', a); a.person.bump(1.6); if (a.pie) return; const g = new THREE.Mesh(merge([part(Geo.bend(sph(.56, 18, 12), v => { v.z *= .3; const q = 1 + .12 * sin(Math.atan2(v.y, v.x) * 7); v.x *= q; v.y *= q; }), '#fffdf2'), ...[0, 1, 2, 3, 4].map(i => part(sph(.12, 8, 6), i % 2 ? '#ffb3cf' : '#ffffff', { p: [cos(i * 1.26) * .32, sin(i * 1.26) * .32, .12] }))]), Look.mats.food); g.position.set(0, -.02, .5); a.person.head.add(g); let t = 0; a.person.setMood('sad', 2.6);
      a.pie = dt => { t += dt; const k = clamp((t - 1.1) / .8); g.position.y = -.02 - k * k * 1.1; g.position.z = .5 + sin(k * PI) * .15; g.scale.set(1 + k * .1, 1 + k * .4 - Math.max(0, k - .7) * 3, 1); if (k >= 1) { a.person.head.remove(g); g.geometry.dispose(); a.pie = null; } };
    }, { s: 1, h: .5 });
  }

  // ---- dice ------------------------------------------------------------------------------------------------
  let dice = [];
  function dieFor(id, faces, color, count = 1) { clearDice(); const a = actors.get(id); if (!a) return; for (let i = 0; i < count; i++) { const d = new Dice.Die(faces, color); scene.add(d.root); d.off = (i - (count - 1) / 2) * 1.25; dice.push(d); } dice.who = a; }
  function clearDice() { dice.forEach(d => d.dispose()); dice = []; }
  function rollDice(id, faces, color, res) { if (!dice.length || dice.length !== res.length || dice[0].faces.join() !== faces.slice(0, 6).join()) dieFor(id, faces, color, res.length); const a = actors.get(id); if (!a) return; let t = 0, hit = 0; a.person.busy = true; const P = a.person; a.job = dt => { t += dt; if (t < .3) P.pose.squash = .3 * sin(t / .3 * PI / 2); else if (t < .85) { const u = (t - .3) / .55; P.pose.squash = -.1; P.pose.hop = sin(u * PI) * .85; if (u > .42 && !hit) { hit = 1; dice.forEach((d, i) => d.throwTo(res[i], 1.05 + i * .28)); hook('sfx', 'dice', a); P.bump(1.4); } } else { P.pose.hop = 0; P.pose.squash = t < 1 ? .2 * (1 - (t - .85) / .15) : 0; } if (t > 1.05) { P.pose.squash = 0; P.busy = false; return true; } }; }
  const popDice = () => dice.forEach(d => { if (d.mode !== 'pop') { d.pop(); const p = d.root.position; FX.stars(p.x, p.y, p.z, 12); } });
  tick.add(dt => { if (!dice.length) return; const a = dice.who; for (const d of dice) { const h = (a.person.topY + (a.char === 'gordo' || a.char === 'santa' || a.char === 'king' || a.char === 'derek' ? .5 : .25)) * (a.s / a.root.scale.y || 1); d.root.position.set(a.pos.x + d.off, a.ground + h + .75, a.pos.z + .1); d.update(dt, cam); } if (dice.every(d => d.dead)) clearDice(); });

  // ---- particles ------------------------------------------------------------------------------------------------
  const FX = (() => {
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = V(), s = V(), c = new THREE.Color(); let puffs, bits;
    class Pool {
      constructor(geo, mat, n) { this.m = new THREE.InstancedMesh(geo, mat, n); this.m.frustumCulled = false; this.m.count = 0; this.m.castShadow = false; this.n = n; this.a = []; this.m.setColorAt(0, c.set('#fff')); scene.add(this.m); }
      add(o) { if (this.a.length >= this.n) this.a.shift(); o.t = 0; o.vx = o.vx || 0; o.vy = o.vy || 0; o.vz = o.vz || 0; o.rx = Math.random() * 6; o.ry = Math.random() * 6; o.c = new THREE.Color(o.color); this.a.push(o); }
      tick(dt) { const a = this.a; for (let i = a.length - 1; i >= 0; i--) { const o = a[i]; o.t += dt; if (o.t >= o.life) { a.splice(i, 1); continue; } o.vy -= (o.g || 0) * dt; const d = Math.exp(-(o.drag || 0) * dt); o.vx *= d; o.vy *= d; o.vz *= d; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.rx += (o.spin || 0) * dt; o.ry += (o.spin || 0) * .7 * dt; } a.forEach((o, i) => { const u = o.t / o.life, k = o.grow ? lerp(o.s * .35, o.s, ease.outCubic(Math.min(1, u * 2.4))) * (1 - Math.pow(u, 3)) : o.s * (u > .75 ? (1 - u) * 4 : 1); q.setFromEuler(e.set(o.rx, o.ry, 0)); M.compose(p.set(o.x, o.y, o.z), q, s.setScalar(Math.max(.0001, k))); this.m.setMatrixAt(i, M); this.m.setColorAt(i, o.c); }); this.m.count = a.length; if (a.length) { this.m.instanceMatrix.needsUpdate = true; this.m.instanceColor.needsUpdate = true; } }
    }
    const R = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)], CON = ['#ff3f6f', '#ffd21f', '#38c8ff', '#7be04a', '#b45cff', '#ff8a1f', '#ffffff'];
    return {
      setup() { puffs = new Pool(new THREE.IcosahedronGeometry(1, 2), Look.make({ roughness: .9 }, .5), 160); bits = new Pool(rbox(1, .28, .62, .1, 1), Look.make({ roughness: .5, side: THREE.DoubleSide }, .2), 260); },
      clear() { puffs.a.length = bits.a.length = 0; }, tick(dt) { puffs.tick(dt); bits.tick(dt); },
      fart(x, y, z, n) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = R(.4, 2.2); puffs.add({ x: x + R(-.2, .2), y: y + R(-.1, .3), z: z + R(-.2, .2), vx: cos(a) * v, vy: R(.2, 1.4), vz: sin(a) * v, drag: 2.2, s: R(.25, .62), life: R(.7, 1.5), grow: 1, color: pick(['#b8e34a', '#9ccf2f', '#d3ee7a', '#8abf2a']) }); } },
      dust(x, y, z, n) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = R(.5, 2.4); puffs.add({ x, y, z, vx: cos(a) * v, vy: R(.3, 1.3), vz: sin(a) * v, drag: 3, s: R(.14, .34), life: R(.4, .85), grow: 1, color: pick(['#fff6e2', '#ffe9c4', '#ffffff']) }); } },
      breath(x, y, z) { puffs.add({ x, y, z, vx: R(-.15, .15), vy: R(.1, .35), vz: R(.9, 1.5), drag: 1.6, s: R(.12, .2), life: .8, grow: 1, color: '#ffffff' }); },
      cream(x, y, z, n) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = R(1, 3.6); puffs.add({ x, y, z, vx: cos(a) * v, vy: sin(a) * v + 1, vz: R(.5, 2), g: 9, s: R(.05, .16), life: R(.5, 1), color: pick(['#fffdf2', '#ffffff', '#ffd0e2']) }); } },
      crumbs(x, y, z, n) { for (let i = 0; i < n; i++) bits.add({ x, y, z, vx: R(-1.6, 1.6), vy: R(.6, 2.6), vz: R(.2, 1.6), g: 9, spin: 9, s: R(.05, .11), life: R(.5, .9), color: pick(['#e0a050', '#c98a3a', '#f7c97a', '#7bd04a', '#e0301e']) }); },
      stars(x, y, z, n) { for (let i = 0; i < n; i++) { const a = i / n * TAU + Math.random() * .4; bits.add({ x, y, z, vx: cos(a) * R(2, 4.4), vy: sin(a) * R(2, 4.4), vz: R(-.5, 1), drag: 2.4, spin: 8, s: R(.1, .22), life: R(.45, .8), color: pick(['#ffd21f', '#fff3a0', '#ffffff']) }); } },
      confetti(x, y, z, n, w = 1.5) { for (let i = 0; i < n; i++) bits.add({ x: x + R(-w, w), y: y + R(0, .6), z: z + R(-w * .5, w * .5), vx: R(-2.4, 2.4), vy: R(3.5, 7.5), vz: R(-1.6, 1.8), g: 5.5, drag: 1.1, spin: R(4, 11), s: R(.12, .24), life: R(1.6, 3), color: pick(CON) }); }
    };
  })();

  // ---- things the engine asks for ---------------------------------------------------------------------------------
  function play(ev) {
    const a = ev.p && actors.get(ev.p);
    switch (ev.k) {
      case 'move': return move(ev);
      case 'swap': return swap(ev);
      case 'blast': if (a) { if (name !== 'board') show('board'); FX.fart(a.pos.x, a.pos.y + .6, a.pos.z + .3, ev.self ? 14 : 46); shake = ev.self ? .25 : .7; a.person.setMood('strain', .9); a.person.bump(2); hook('sfx', ev.self ? 'fart' : 'megafart', a); } return;
      case 'shield': if (a) { a.person.bump(2.4); a.person.setMood('happy', 1.2); FX.stars(a.pos.x, a.pos.y + 1.2, a.pos.z + .8, 16); hook('sfx', 'boing', a); } return;
      case 'trap': if (a) { a.person.setMood('shock', 1); hook('sfx', 'slip', a); } return;
      case 'loo': if (a) { a.person.setMood('strain', 1.9); FX.fart(a.pos.x, a.pos.y + .5, a.pos.z - .6, 9); hook('sfx', 'rumble', a); } return;
      case 'home': if (a) { FX.confetti(a.pos.x, a.pos.y + 2.4, a.pos.z, 90, 3); a.person.setMood('dance', 4); hook('sfx', 'fanfare', a); } return;
      case 'emote': if (a) emote(a, ev.e); return;
    }
  }
  function emote(a, e) {
    const P = a.person; if (e === 'fart') { FX.fart(a.pos.x + sin(a.yaw + PI) * .8, a.pos.y + .55 * a.s, a.pos.z + cos(a.yaw + PI) * .8, 8); P.bump(1.6); P.setMood('strain', .5); hook('sfx', 'fart', a); }
    else if (e === 'burp') { P.setMood('shock', .7); P.bump(1.2); const m = a.mouth(); for (let i = 0; i < 5; i++) FX.breath(m.x, m.y, m.z + .1); hook('sfx', 'burp', a); }
    else if (e === 'laugh') { P.setMood('happy', 1.5); hook('sfx', 'laugh', a); }
    else if (e === 'dance') P.setMood('dance', 2.6);
    else if (e === 'cry') { P.setMood('sad', 2.2); hook('sfx', 'cry', a); }
    else if (e === 'eat') feed(a.id);
  }

  /* The running joke: the music dies, everyone turns to look, the camera swings round to a sign. */
  function gag(ev, text) {
    const a = actors.get(ev.p); if (!a) return; const dir = ev.look || 1, P0 = now.p.clone(), L0 = now.l.clone(), F0 = now.f, save = mode, d0 = L0.clone().sub(P0), base = Math.atan2(d0.x, d0.z), aim = base - dir * 1.9, dist = 11.5, face = V(sin(aim), 0, cos(aim)), at = P0.clone().add(face.clone().multiplyScalar(dist)); at.y = P0.y - 2.4;
    const g = new THREE.Group(); g.position.copy(at); g.rotation.y = aim + PI; const port = W < H * .95, sp = signMesh(text); sp.position.set(port ? 0 : -1.05, port ? 6.15 : 3.35, -1.3); const base1 = new THREE.Mesh(merge([part(cyl(3.7, 3.7, .5, 48), ['#ff9ed4', '#ffd3ea'], { p: [0, -.25, 0] }), part(cyl(3.55, 3.3, .9, 48), ['#c98a4a', '#e8b070'], { p: [0, -.95, 0] }), part(tor(3.62, .2, TAU, 8, 60), '#ffffff', { p: [0, -.08, 0], r: [PI / 2, 0, 0] }), ...(port ? [-2.1, 2.1] : [-2.9, .8]).map(x => part(cyl(.13, .13, port ? 5.4 : 2.6, 12), '#8a5426', { p: [x, port ? 2.4 : 1.0, -1.72] }))]), Look.mats.world); base1.receiveShadow = true; g.add(base1, sp); scene.add(g);
    const heads = list().filter(x => x !== a), old = { p: a.pos.clone(), yaw: a.yaw, s: a.s, g: a.ground, job: a.job }, back = a.root.visible; gagT = { t: 0 }; for (const x of heads) { x.person.headYaw = clamp(-dir * 1.25, -1.25, 1.25); x.person.setMood('shock', 0); x.person.moodT = 5.8; x.person.mood = 'idle'; x.person.gaze = [-dir, 0]; } hook('gag', 1);
    const oldFog = [scene.fog.near, scene.fog.far]; scene.fog.near = 60; scene.fog.far = 200; let there = false;
    const stand = () => { there = true; const q = V(port ? .15 : 2.35, 0, 1.2).applyAxisAngle(V(0, 1, 0), g.rotation.y).add(at); a.job = null; a.put(q, g.rotation.y - .18, .92); a.root.visible = true; a.person.setMood('idle'); a.person.gaze = [0, .1]; a.person.pant = 0; a.person.nextTug = 1.6; };
    look(() => { const G = gagT; if (!G) return; const t = G.t; view.k = 60; let y; if (t < .85) y = 0; else if (t < 1.35) y = ease.inOut((t - .85) / .5); else if (t < 5.4) y = 1; else y = 1 - ease.inOut(clamp((t - 5.4) / .5)); if (t > 1.1 && !there) stand(); const an = base - dir * 1.9 * y, n = clamp((1.25 - W / H) / .75), z = y > .99 ? (t - 1.35) * .22 : 0; const wantF = lerp(F0, lerp(40, 66, n), y); view.p.copy(P0).add(tmp.set(sin(aim), 0, cos(aim)).multiplyScalar(z)); const l = tmp2.set(sin(an), 0, cos(an)).multiplyScalar(d0.length()); view.l.copy(P0).add(l); view.l.y = lerp(L0.y, P0.y + (port ? 1.35 : -.1), y); view.f = wantF - z * 2; }, false);
    tick.add(dt => { const G = gagT; if (!G || G.g !== g && G.g) return false; G.g = g; G.t += dt; if (G.t > 4.1 && !G.toot) { G.toot = 1; const q = a.pos; FX.fart(q.x - face.x * -.7, q.y + .5, q.z - face.z * -.7, 7); hook('sfx', 'toot', a); } if (G.t > 5.95) { G.end(); return false; } });
    gagT.end = () => { scene.remove(g); sp.material.map.dispose(); [scene.fog.near, scene.fog.far] = oldFog; a.put(old.p, old.yaw, old.s); a.ground = old.g; a.job = old.job; a.root.visible = back; a.person.gaze = null; for (const x of heads) { x.person.headYaw = 0; x.person.gaze = null; } gagT = null; look(save); hook('gag', 0); };
  }
  function signMesh(text) {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 720; const g = c.getContext('2d'); g.fillStyle = '#fffaf0'; g.fillRect(0, 0, 1024, 720); g.lineWidth = 26; g.strokeStyle = '#2b1420'; g.strokeRect(13, 13, 998, 694); g.fillStyle = '#2b1420'; g.textAlign = 'center'; g.textBaseline = 'middle'; const font = s => `${s}px 'Titan One','Arial Black',sans-serif`; let size = 190, lines;
    for (; size > 50; size -= 8) { g.font = font(size); lines = ['']; for (const w of text.split(' ')) { const l = lines[lines.length - 1], t = l ? l + ' ' + w : w; if (g.measureText(t).width > 880 && l) lines.push(w); else lines[lines.length - 1] = t; } if (lines.length * size * 1.12 < 600 && lines.every(l => g.measureText(l).width <= 900)) break; }
    lines.forEach((l, i) => g.fillText(l, 512, 366 + (i - (lines.length - 1) / 2) * size * 1.12)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4.5), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, fog: false }));
  }

  // Where is something on screen? Used for name tags and speech bubbles.
  function screen(v) { tmp.copy(v).project(cam); return { x: (tmp.x + 1) / 2 * W, y: (1 - tmp.y) / 2 * H, ok: tmp.z < 1 && tmp.z > -1 }; }
  function headAt(id, up = .5) { const a = actors.get(id); if (!a || !a.root.visible) return null; const h = a.head(tmp2.clone()); h.y += up * a.s; return screen(h); }

  const api = {
    init, show, cast, board, sync, setTraps, settle, play, move, look, cams, fit, view, seats, frame, resize, setQuality, screen, headAt, feed, pie, toss, poof, dieFor, rollDice, popDice, clearDice, gag, endGag: () => { if (gagT && gagT.end) gagT.end(); }, emote, makers, sunAt, light, narrow, free, FX, tick, spot,
    insets(o) { Object.assign(want, { t: 0, r: 0, b: 0, l: 0 }, o); }, actor: id => actors.get(id), actors: list, shake(v) { shake = Math.max(shake, v); }, mood(id, m, s) { const a = actors.get(id); if (a) a.person.setMood(m, s); },
    set hook(f) { hook = f; }, get hook() { return hook; }, get name() { return name; }, get set() { return set; }, get world() { return world; }, get L() { return L; }, get scene() { return scene; }, get cam() { return cam; }, get size() { return { W, H }; }, get gagging() { return !!gagT; }, eye, dicing: id => !!dice.length && dice.who && dice.who.id === id, get quality() { return quality; }, get time() { return T; },
    run(v) { running = v; last = performance.now(); }, set me(id) { me = id; }, get me() { return me; }, fixed: false, get renderer() { return r; }
  };
  return api;
})();
