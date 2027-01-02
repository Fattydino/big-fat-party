/* The theatre: one 3D view, a few sets (lobby, board, quiz show, arena), the actors, the camera and the special effects. */
const Stage = (() => {
  const { clamp, lerp, damp, TAU, ease } = U, PI = Math.PI, sin = Math.sin, cos = Math.cos, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  const { part, merge, sub, sph, cyl, cone, tor, cap, tube, rbox } = Geo;
  let r = null, scene, cam, lights, W = 1, H = 1, dpr = 1, T = 0, last = 0, raf = 0, quality = 2, slow = 0, frames = 0, set = null, name = '', sets = {}, world = null, L = null, boardKey = '', shake = 0, running = true, me = null, gagT = null;
  const actors = new Map(), tick = new Set(), tmp = V(), tmp2 = V(), tmp3 = V();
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

  function loop(t) { raf = requestAnimationFrame(loop); const ms = t - last; last = t; if (!running) return; watch(ms);
    // A machine that can only draw a few pictures a second still has to keep up with everybody else: several small steps, then one picture.
    const s = clamp(ms / 1000, .001, .36), n = Math.ceil(s / .06); for (let i = 1; i < n; i++) onward(s / n); frame(s / n, s);
  }
  function onward(dt) { T += dt; for (const f of tick) if (f(dt) === false) tick.delete(f); for (const a of actors.values()) a.update(dt); if (set && set.tick) set.tick(dt); FX.tick(dt); camera(dt); }
  function frame(dt, all = dt) { onward(dt); hook('frame', all); if (api.blind) return scene.updateMatrixWorld(); if (api.before) api.before(r, scene, cam); r.render(scene, cam); }

  // ---- camera ----------------------------------------------------------------------
  // The part of the screen not covered by panels; the picture is centred in it.
  const room = () => ({ x: want.l, y: want.t, w: Math.max(60, W - want.l - want.r), h: Math.max(60, H - want.t - want.b) });   // where it will be once everything has finished sliding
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
      const p = this.person; p.onPing = () => { if (!gagT) hook('sfx', 'ping', this); }; p.onStrain = () => { if (!gagT) hook('sfx', 'strain', this); }; p.onBreath = (q, out, v, secs) => { if (!gagT || gagT.who === this) hook('breath', this, out, v, secs); }; p.onSpit = () => { const m = this.mouth(tmp3); FX.sweat(m.x, m.y, m.z + .1, 5, 1); };
    }
    put(p, yaw = 0, s = 1) { this.to.p.copy(p); this.to.yaw = yaw; this.to.s = s; this.pos.copy(p); this.yaw = yaw; this.s = s; this.ground = p.y; this.job = null; this.calm(); }
    // Whatever they were in the middle of, stop it.
    calm() { this.person.stand(); this.person.busy = false; if (this.row) { this.row = 0; this.person.gaze = null; this.person.headYaw = 0; } }
    update(dt) {
      if (this.job) { if (this.job(dt) === true) this.job = null; }
      else { const d = this.pos.distanceTo(this.to.p); const k = this.row ? 17 : 7; if (!this.row) this.person.pose.step = d > .02 ? sin(T * 16) * Math.min(.5, d) : 0; this.pos.x = damp(this.pos.x, this.to.p.x, k, dt); this.pos.y = damp(this.pos.y, this.to.p.y, 9, dt); this.pos.z = damp(this.pos.z, this.to.p.z, k, dt); this.ground = this.pos.y; let y = this.to.yaw - this.yaw; y = Math.atan2(sin(y), cos(y)); this.yaw += y * (1 - Math.exp(-8 * dt)); this.s = damp(this.s, this.to.s, 7, dt); }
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
  /* Sharing a space: how far out from the middle each of them stands (x, z), and which way they face. Two of them stand belly to belly; the third is stuck
     behind, trying to get in; the fourth is in front, pushing with his bum. More than that and it is a ring. REACH = one belly, WIDE = how big they are. */
  const REACH = 1.17, WIDE = [.8, .8, .69, .6, .55, .5, .46, .42, .4], LAY = { 2: [[-1, 0, 1], [1, 0, -1]], 3: [[-1, .32, .95], [1, .32, -.95], [0, -1.32, 0]], 4: [[-1, .05, 1], [1, .05, -1], [0, -1.5, 0], [0, 1.45, 0]] };
  const lay = (i, n) => { if (LAY[n]) return LAY[n][i]; const A = PI / 2 + (i + .5) / n * TAU, r = 1 / sin(PI / n); return [cos(A) * r, -sin(A) * r, -cos(A) * .9]; };
  // Where to stand on a space. Somebody still on their way does not count until they get there.
  function spot(a) {
    const s = clamp(a.at, 0, L.n), all = list().filter(x => x.at === s && !x.gone && (x === a || !x.coming || !s)), n = Math.max(1, all.length), i = Math.max(0, all.indexOf(a)), p = L.pts[s], o = V(p[0], p[1] + (s ? .18 : .0), p[2]);
    if (s === 0) { const per = Math.min(4, n), row = Math.floor(i / per), inRow = Math.min(per, n - row * per), k = i % per; return { p: o.add(V((k - (inRow - 1) / 2) * 2.15 + 1.2, 0, 1.7 + row * 1.9)), yaw: 0, s: .78 }; }
    if (s === L.n && a.home) { return { p: V(world.centre.x + (i - (n - 1) / 2) * 2.4, world.centre.y, world.centre.z + 9.2), yaw: 0, s: .8 }; }
    if (n < 2) return { p: o, yaw: 0, s: .8 }; const w = WIDE[Math.min(8, n)], q = lay(i, n); return { p: o.add(V(q[0] * REACH * w, 0, q[1] * REACH * w)), yaw: q[2], s: w };
  }
  function setTraps(l) { if (!sets.board) return; const m = sets.board.traps, seen = new Set(); for (const t of l) { seen.add(t.at); if (!m.has(t.at)) { const x = new THREE.Mesh(Food.get('bananaSkin'), Look.mats.food), p = L.pts[t.at]; x.position.set(p[0] + .35, p[1] + .22, p[2] + .55); x.scale.setScalar(.75); x.castShadow = true; world.group.add(x); m.set(t.at, x); } } for (const [k, x] of m) if (!seen.has(k)) { world.group.remove(x); m.delete(k); } }
  // Everyone to where the host says they are (after joining late or missing something).
  function sync(ps) { let ch = false; for (const p of ps) { const a = actors.get(p.id); if (!a) continue; a.person.mustard(p.fx && p.fx.goo ? 1 : 0); const home = !!p.done; if (a.home !== home) { a.home = home; ch = true; } if (a.at !== p.pos && !a.job && !(a.hold > T)) { a.at = p.pos; a.coming = 0; ch = true; if (name === 'board') { const s = spot(a); a.put(s.p, 0, s.s); } } } if (ch && name === 'board') seats(); }

  // Back from another tab: stop whatever was half done and put everyone where they belong.
  function settle(ps) { if (!/^(board|quiz|lobby|feast|lair)$/.test(name)) return; clearDice(); for (const a of actors.values()) { a.job = null; a.hold = a.hit = a.coming = 0; a.calm(); const p = ps && ps.find(x => x.id === a.id); if (p) { a.at = p.pos; a.home = !!p.done; } } if (gagT) gagT.t = 99; cutNext = true; seats(true); }

  // ---- getting about ----------------------------------------------------------------------------------
  const yawTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
  function turn(a, y, dt, k = 12) { let d = y - a.yaw; d = Math.atan2(sin(d), cos(d)); a.yaw += d * (1 - Math.exp(-k * dt)); }
  // How high up you are when you are sitting on somebody's head.
  const seatH = (top, low, flat) => low.s * 2.8 * (1 - .5 * flat) - .1 * top.s;
  /* That space was taken. top jumps up, sits on low for a moment, then slides off beside them, and low pops back up like a cushion.
     o: secs = how long it all takes, drop = already falling on them from the sky, up = seconds before the jump, done(). */
  function pile(top, low, o) {
    const P = top.person, Q = low.person, f = top.pos.clone(), lf = low.pos.clone(), p = L.pts[low.at], c = V(p[0], p[1] + .18, p[2]), w0 = o.drop ? 0 : o.up == null ? .2 : o.up, air = o.drop ? 0 : .5, land = w0 + air, off = o.secs - .52; let t = 0, hit = 0, flat = 0, fv = 0, e = null, g = null, from = null, over = false; const lying = x => { const z = x.person.pose; return [z.tuck, Math.atan2(sin(z.rollX), cos(z.rollX))]; }, ta = lying(top), la = lying(low);
    top.calm(); low.calm(); P.busy = Q.busy = true; top.hold = low.hold = T + 6; if (!o.drop) { Q.setMood('shock', land + .75); Q.gaze = [clamp(f.x - c.x, -1, 1), .6]; }
    const end = () => { if (over) return; over = true; for (const x of [top, low]) if (x.job === J || x.job === K) { x.job = null; x.coming = x.hold = 0; x.calm(); x.person.gaze = null; x.ground = x.pos.y; } seats(); if (o.done) o.done(); };
    const J = dt => {
      if (!actors.has(low.id) || low.job !== K || over) { end(); return true; } t += dt; const q = P.pose, z = Q.pose;
      if (t < land) { const u = clamp((t - w0) / air), v = 1 - clamp(t / .24); q.tuck = ta[0] * v; q.rollX = ta[1] * v; z.tuck = la[0] * v; z.rollX = la[1] * v; q.squash = t < w0 ? .3 * sin(t / w0 * PI / 2) : -.12 * (1 - u); q.sit = clamp(u * 2 - .8); top.pos.lerpVectors(f, c, ease.inOut(u)); top.pos.y = lerp(f.y, c.y + seatH(top, low, 0), u) + sin(u * PI) * 1.35; turn(top, u > .1 ? 0 : yawTo(f, c), dt, 11); turn(low, 0, dt, 9); low.pos.lerpVectors(lf, c, ease.inOut(clamp(t / land))); }
      else if (t < off) {
        if (!hit) { hit = 1; fv = 13; P.bump(2.2); Q.bump(2.4); shake = Math.max(shake, .32); FX.dust(c.x, c.y + .15, c.z + .3, 12); FX.fart(c.x + .5, c.y + .35, c.z + .7, 7); P.setMood('smile', o.secs); Q.setMood('strain', off - t); hook('sit', top, low, o.ev); }
        fv += ((.8 + .1 * sin((t - land) * 9)) - flat) * 300 * dt - fv * 13 * dt; flat = clamp(flat + fv * dt, -.2, 1.12); q.sit = 1; q.squash = flat * .12; q.twist = sin((t - land) * 7) * .16; q.lean = sin((t - land) * 7 + 1) * .05; z.flap = clamp((t - land) * 4); top.pos.set(c.x, c.y + seatH(top, low, flat), c.z + .05); turn(top, 0, dt, 12); low.pos.copy(c); turn(low, 0, dt, 9);
      } else {
        if (!e) { top.coming = low.coming = 0; e = spot(top); g = spot(low); from = top.pos.clone(); hook('unsit', top, low, o.ev); Q.setMood('dizzy', 1.1); Q.pant = Math.max(Q.pant, 1.25); Q.bump(2); }
        const u = clamp((t - off) / .5); fv += -flat * 420 * dt - fv * 9 * dt; flat = clamp(flat + fv * dt, -.4, 1.1); q.sit = 1 - clamp(u * 1.6); q.twist = q.lean = 0; q.squash = u > .85 ? .25 * (1 - u) / .15 : 0; z.flap = 1 - u; top.pos.lerpVectors(from, e.p, ease.inOut(u)); top.pos.y = lerp(from.y, e.p.y, u * u) + sin(u * PI) * .35; low.pos.lerpVectors(c, g.p, ease.inOut(u)); turn(top, e.yaw, dt, 9); turn(low, g.yaw, dt, 9); top.s = damp(top.s, e.s, 7, dt); low.s = damp(low.s, g.s, 7, dt); if (u >= 1) { P.bump(1.2); end(); return true; }
      }
      z.flat = flat; top.ground = low.ground = c.y; return false;
    }, K = () => { if (!over && top.job !== J) end(); return over; };
    top.job = J; low.job = K;
  }
  // The person we are about to land on, if they are where they should be and not in the middle of something.
  const seat = (a, id) => { const x = id && actors.get(id); return x && x !== a && x.at === a.at && !x.gone && !x.home && !x.job && !x.coming ? x : null; };
  function move(ev) {
    const a = actors.get(ev.p); if (!a || !L) return; if (name !== 'board') show('board'); a.calm(); a.at = ev.to; a.coming = 1; const n = Math.abs(ev.to - ev.from), how = ev.how, P = a.person, st = P.spec.move, start = a.pos.clone(), Z = L.pts[ev.to], mid = V(Z[0], Z[1] + .18, Z[2]), on = ev.on && actors.has(ev.on) && ev.on !== ev.p ? ev.on : null; a.hold = T + 12; P.busy = true; if (P.mood !== 'idle') P.setMood('idle');
    const path = [start], secs = Rules.travel(how, st, n) / 1000, total = secs + (on ? Rules.SIT / 1000 : 0); for (let i = 1; i < n; i++) { const p = L.pts[ev.from + i * Math.sign(ev.to - ev.from)]; path.push(V(p[0], p[1] + .18, p[2])); }
    // The last point can still move: up to somebody's belly, or to whatever room is left when we get there.
    let end = spot(a), t = 0, seg = -1; const goal = end.p.clone(); if (on) { const d = tmp.copy(path[path.length - 1]).sub(mid); d.y = 0; goal.copy(mid).add(d.normalize().multiplyScalar(1.6)); } path.push(goal);
    const near = dt => { if (on) return; if (a.coming) { a.coming = 0; end = spot(a); seats(); } goal.lerp(end.p, 1 - Math.exp(-12 * dt)); };
    seats(); a.to.s = end.s; const finish = () => { a.job = null; a.coming = 0; a.calm(); end = spot(a); a.ground = a.pos.y; a.hold = 0; seats(); };
    if (how === 'walk') {
      const t0 = .35, per = (Rules.STEP[st] || 400) / 1000, walk = n * per, turns = Math.max(1, Math.round(n * World.GAP / 5.4)); let at = null; hook('sfx', 'go', a);
      a.job = dt => {
        t += dt; const q = P.pose; a.s = damp(a.s, .8, 6, dt); P.pant = Math.min(1.35, P.pant + dt * .42);   // every step makes it worse
        if (t < t0) { turn(a, yawTo(path[0], path[1]), dt); if (st === 'roll') q.tuck = ease.inOut(t / t0); else if (st === 'belly') { q.squash = .2 * sin(t / t0 * PI); } return; }
        const w = Math.min(n, (t - t0) / per), i = Math.min(n - 1, Math.floor(w)), u = clamp(w - i), A = path[i], B = path[i + 1]; if (i === n - 1) near(dt);
        if (w < n || i !== seg) {
          if (i !== seg) { seg = i; hook('step', a, st, i); if (st === 'bounce') P.bump(1.2); if (st === 'waddle') P.bump(.5); }
          const e = st === 'bounce' ? ease.inOut(u) : st === 'waddle' ? lerp(u, ease.inOut(u), .55) : u; a.pos.lerpVectors(A, B, e); a.ground = a.pos.y; turn(a, yawTo(A, B), dt, st === 'roll' ? 9 : 12);
          if (st === 'waddle') { const c = w * PI; q.lean = sin(c * 2) * .17; q.step = sin(c * 2) * .75; q.hop = Math.abs(sin(c * 2)) * .12; q.twist = sin(c * 2) * .16; }
          else if (st === 'bounce') { q.hop = sin(u * PI) * 1.35; q.squash = u < .12 ? .3 * (1 - u / .12) : u > .9 ? .18 * (u - .9) / .1 : -.08; q.lean = sin(w * PI) * .06; }
          else if (st === 'roll') { q.tuck = 1; q.rollX = w / n * turns * TAU; q.squash = Math.abs(sin(q.rollX)) * .06; if (Math.random() < dt * 14) FX.dust(a.pos.x, a.pos.y + .15, a.pos.z, 1); }
          else { const k = Math.min(1, (t - t0) / .25); q.tuck = .62 * k; q.rollX = PI / 2 * ease.outBack(k); q.lean = 0; q.twist = sin(w * 2.6) * .5; if (Math.random() < dt * 16) FX.dust(a.pos.x, a.pos.y + .15, a.pos.z, 1); }
          return;
        }
        // arrived: get up, puff, and face the camera. Or, if somebody is in the way, get on top of them
        if (!at) at = a.pos.clone(); const e = clamp((t - t0 - walk) / .45), x = on && seat(a, on); if (x && total - t > 1.5) { const pant = Math.min(1.7, 1 + n * .1); q.rollX = 0; pile(a, x, { ev, secs: total - t - .04, done: () => { P.pant = pant; hook('arrive', a, n, ev); } }); return; } if (on && t < t0 + walk + .3) { q.tuck = damp(q.tuck, 0, 12, dt); q.rollX = damp(q.rollX % TAU, 0, 12, dt); q.lean = q.step = q.hop = q.twist = 0; return; }
        if (on && a.coming) { a.coming = 0; end = spot(a); seats(); } a.pos.lerpVectors(at, end.p, ease.inOut(e)); a.ground = a.pos.y; turn(a, end.yaw, dt, 9); a.s = damp(a.s, end.s, 10, dt);
        q.tuck = lerp(st === 'roll' ? 1 : st === 'belly' ? .62 : 0, 0, e); q.rollX = st === 'belly' ? PI / 2 * (1 - e) : 0; q.hop = q.lean = q.step = 0; q.twist = 0; q.squash = .16 * sin(e * PI);
        if (e >= 1) { finish(); P.pant = Math.min(1.7, 1 + n * .1); P.bump(1); hook('arrive', a, n, ev); return true; }
      };
    } else if (how === 'slip') {   // a human bowling ball: whoever is standing there goes up in the air, and comes down on top
      if (on) goal.copy(mid); hook('sfx', 'slip', a); P.setMood('shock', secs + .6); const slide = secs - .5;
      a.job = dt => {
        t += dt; const u = clamp(t / slide), w = ease.outCubic(u) * n, i = Math.min(n - 1, Math.floor(w)), q = P.pose, up = clamp((t - slide) / .4); if (u > .6) near(dt); a.pos.lerpVectors(path[i], path[i + 1], w - i); a.ground = a.pos.y; q.tuck = .55 * Math.min(1, t * 6) * (1 - up); q.rollX = -PI / 2 * Math.min(1, t * 6) * (1 - up); a.yaw = (1 - ease.outCubic(u)) * TAU * 1.5;
        if (on && u > .72 && tmp.copy(a.pos).sub(mid).setY(0).length() < 1.3) { const x = seat(a, on); if (x) { hook('sfx', 'boing', x); pile(x, a, { ev, up: .02, secs: total - t - .04 }); return; } }
        if (t >= secs) { finish(); P.setMood('dizzy', 2.2); hook('sfx', 'thud', a); P.bump(1.4); return true; }
      };
    } else if (how === 'fly') {
      const back = ev.to < ev.from, hgt = 3.2 + Math.min(4, n * .5), fly = secs - .35; if (on) goal.copy(mid); hook('sfx', 'launch', a); FX.fart(start.x, start.y + .7, start.z + .8, 16); P.setMood('shock', secs);
      a.job = dt => {
        t += dt; const u = clamp(t / fly), q = P.pose, x = on && u > .6 ? seat(a, on) : null; if (u > .6) near(dt); a.pos.lerpVectors(start, goal, u); a.ground = a.pos.y; a.pos.y += sin(u * PI) * hgt + (x ? seatH(a, x, 0) * clamp(u * 2.5 - 1.5) : 0); q.rollX = (back ? -1 : 1) * TAU * Math.max(1, Math.round(n / 3)) * ease.inOut(u); q.tuck = clamp(sin(u * PI) * 3); if (Math.random() < dt * 26 && u < .8) FX.fart(a.pos.x, a.pos.y + .4, a.pos.z, 1);
        if (u >= 1 && !a.hit) { if (x) { hook('sfx', 'splat', a); pile(a, x, { ev, drop: 1, secs: total - t - .04 }); return; } a.hit = 1; shake = Math.max(shake, .5); FX.dust(goal.x, goal.y + .1, goal.z, 14); hook('sfx', 'splat', a); P.bump(2.2); }
        if (t >= secs) { a.hit = 0; finish(); P.setMood(back ? 'dizzy' : 'happy', back ? 2.2 : 1.3); return true; }
      };
    } else if (how === 'drop') {   // thrown out of the lair: nothing, then a speck in the sky, then a very long scream, then splat
      const fall = secs - .6, TOP = 30; goal.copy(on ? mid : end.p); P.setMood('shock', secs); hook('sfx', 'falling', a); a.pos.set(goal.x, goal.y + TOP, goal.z); a.ground = goal.y; a.s = .8;
      a.job = dt => {
        t += dt; const u = clamp(t / fall), q = P.pose, x = on && u > .5 ? seat(a, on) : null; if (u > .5 && u < 1) near(dt); a.pos.set(goal.x, goal.y + TOP * (1 - u * u) + (x ? seatH(a, x, 0) * clamp(u * 3 - 2) : 0), goal.z); a.ground = goal.y; q.tuck = .55 * (1 - clamp(t - fall) * 4); q.rollX = u < 1 ? TAU * 2 * (u - 1) : 0; q.twist = u < 1 ? sin(t * 13) * .3 : 0; if (a.hit) q.squash = .55 * clamp(1 - (t - fall) * 2.4);
        if (u >= 1 && !a.hit) { if (x) { hook('sfx', 'splat', a); pile(a, x, { ev, drop: 1, secs: total - t - .04 }); return; } a.hit = 1; shake = Math.max(shake, .8); FX.dust(goal.x, goal.y + .1, goal.z + .4, 22); FX.fart(goal.x, goal.y + .3, goal.z + .5, 7); hook('sfx', 'splat', a); hook('sfx', 'thud', a); P.bump(2.6); }
        if (t >= secs) { a.hit = 0; finish(); P.setMood('dizzy', 2.4); return true; }
      };
    } else if (how === 'lasso') {
      const other = list().find(x => x !== a && x.at >= ev.to && x.at - ev.to < 2) || null, rope = sausages(); hook('sfx', 'lasso', a); const pull = () => (other ? other.pos : goal);
      a.job = dt => {
        t += dt; const u = clamp((t - .55) / (secs - .95)), q = P.pose, w = ease.inOut(u) * n, i = Math.min(n - 1, Math.floor(w)), up = clamp((t - secs + .4) / .35); if (u > .8) near(dt); a.pos.lerpVectors(path[i], path[i + 1], w - i); a.ground = a.pos.y; turn(a, yawTo(a.pos, pull()), dt, 10); q.tuck = .5 * clamp(t * 4 - 1.4) * (1 - up); q.rollX = PI / 2 * clamp(t * 4 - 1.4) * (1 - up); rope.set(a.pos, pull(), clamp(t / .4)); if (Math.random() < dt * 16 && u > 0 && u < 1) FX.dust(a.pos.x, a.pos.y + .15, a.pos.z, 1);
        if (up > .5 && on) { const x = seat(a, on); if (x) { rope.done(); pile(a, x, { ev, up: .12, secs: total - t - .04 }); return; } }
        if (t >= secs) { rope.done(); finish(); P.setMood('happy', 1.4); return true; }
      };
    }
  }
  function sausages() { const n = 16, m = new THREE.InstancedMesh(cap(.13, .32, 5, 10), Look.make({ color: '#d9603a', roughness: .35 }), n), q = new THREE.Quaternion(), M = new THREE.Matrix4(), one = V(1, 1, 1), up = V(0, 1, 0), d = V(), p = V(); m.frustumCulled = false; scene.add(m); return { set(a, b, k) { for (let i = 0; i < n; i++) { const u = (i + .5) / n * k; p.lerpVectors(a, b, u); p.y += 1.1 + sin(u * PI) * .9; d.copy(b).sub(a); d.y += cos(u * PI) * 2; q.setFromUnitVectors(up, d.normalize()); M.compose(p, q, one); m.setMatrixAt(i, M); } m.instanceMatrix.needsUpdate = true; }, done() { scene.remove(m); m.dispose(); } }; }
  function swap(ev) {
    const a = actors.get(ev.a), b = actors.get(ev.b); if (!a || !b) return; if (name !== 'board') show('board'); look(cams.group([a.id, b.id])); a.at = ev.pa; b.at = ev.pb; const secs = Rules.travel('swap') / 1000; hook('sfx', 'swap', a); [a, b].forEach(x => { x.coming = 1; }); seats();
    [a, b].forEach((x, i) => {
      x.calm(); const id = i ? ev.ob : ev.oa, s = x.pos.clone(), P = x.person, Z = L.pts[x.at], mid = V(Z[0], Z[1] + .18, Z[2]), goal = id ? mid : spot(x).p; let t = 0, bonk = 0; P.busy = true; x.hold = T + 6; P.setMood('shock', secs);
      x.job = dt => {
        t += dt; const u = clamp((t - .35) / (secs - .75)), y = id && u > .5 ? seat(x, id) : null; x.pos.lerpVectors(s, goal, u); x.ground = x.pos.y; x.pos.y += sin(u * PI) * (i ? 3 : 4.6) + (y ? seatH(x, y, 0) * clamp(u * 2 - 1) : 0); P.pose.rollX = TAU * 2 * u; P.pose.tuck = clamp(sin(u * PI) * 3); if (u > .5 && !bonk) { bonk = 1; if (!i) { hook('sfx', 'boing', x); FX.stars(x.pos.x, x.pos.y, x.pos.z, 10); } }
        if (u >= 1 && y) { P.pose.rollX = 0; pile(x, y, { ev: { to: x.at, from: ev.pa + ev.pb - x.at }, drop: 1, secs: secs - t + Rules.SIT / 1000 - .04 }); return; }
        if (t >= secs) { x.coming = 0; x.calm(); x.hold = 0; P.bump(1.6); FX.dust(goal.x, goal.y, goal.z, 8); seats(); return true; }
      };
    });
  }

  /* Two bellies, one biscuit. Anybody sharing a space fights over it: they shove, skid about, back off, charge, bounce off each other, get their breath back,
     and start again. HITS = when the bellies meet, in seconds from the start of a round. */
  const HITS = [5.5, 6.4, 7.2, 7.9], ROUND = 13, rows = new Map();
  function squabble(dt) {
    if (gagT) return; const by = new Map(); if (name === 'board' && L) for (const a of list()) if (a.at > 0 && a.at < L.n && !a.coming && !a.gone && !a.home) { const g = by.get(a.at); if (g) g.push(a); else by.set(a.at, [a]); }
    for (const a of actors.values()) if (a.row && (a.job || (by.get(a.at) || []).length < 2)) { const p = a.person, b = p.busy; a.calm(); p.busy = b; }
    for (const k of rows.keys()) if ((by.get(k) || []).length < 2) rows.delete(k);
    for (const [at, g] of by) {
      const n = g.length; if (n < 2) continue; let r = rows.get(at); const key = g.map(a => a.id).join(); if (!r || r.key !== key) rows.set(at, r = { key, t: r ? 0 : .3, last: -1, push: -1, odd: at % 2 }); const still = g.some(a => a.job); if (still) r.t = Math.min(r.t, .2); else r.t += dt;
      const k = Math.floor(r.t / ROUND), B = r.t - k * ROUND, loud = Math.max(.3, 1 - k * .28), P = L.pts[at], w = WIDE[Math.min(8, n)], win = (k + r.odd) % 2 ? 1 : -1; let gap = 0, dgap = 0, shove = 0, press = .3, step = 0, hop = 0, spill = 0, hit = -1;
      if (!still) {
        for (let i = 0; i < HITS.length; i++) if (B >= HITS[i]) { hit = i; press = Math.max(press, 1.15 * Math.exp(-(B - HITS[i]) * 6)); }
        if (B < 4.5) { const q = Math.min(1, B * 1.5) * Math.min(1, (4.5 - B) * 3), v = sin(B * 2.3); shove = v * q; press = lerp(.35, .7 + .25 * Math.abs(v), q); step = q; const i = Math.floor(B * 2.3 / PI); if (r.push !== i) { r.push = i; if (B > .2) hook('shove', g[i % 2], loud); } }
        else if (B < HITS[3]) { const a = hit < 0 ? 4.5 : HITS[hit], b = HITS[hit + 1], u = (B - a) / (b - a), G = hit < 0 ? .5 : .62; gap = sin(u * PI) * G; dgap = cos(u * PI) * G * PI / (b - a); hop = hit < 0 ? 0 : sin(u * PI) * .3; if (hit < 0) press *= 1 - u; }
        else if (B < 9.6) { const u = (B - HITS[3]) / 1.7; gap = .8 * sin(Math.pow(u, .55) * PI); spill = sin(clamp(u * 1.25) * PI); dgap = u < .3 ? 1.4 : -.3; }
        else { press = .42; r.push = -1; }
        if (hit >= 0 && r.last !== k * 9 + hit) { r.last = k * 9 + hit; hook('bump', g[0], g[1], (hit === 3 ? 1 : .7) * loud); for (const a of g) a.person.bump(hit === 3 ? 2 : 1.3); FX.sweat(P[0], P[1] + 1.5 * w, P[2] + .5, 6); if (hit === 3) { FX.dust(P[0], P[1] + .3, P[2] + .4, 8); for (const a of g) a.person.pant = Math.max(a.person.pant, 1.05); } }
      }
      g.forEach((a, i) => {
        if (a.job) return; a.row = 1; const q = a.person.pose, l = lay(i, n), pair = i < 2 && n < 5, side = l[0] < 0 ? -1 : 1, mine = -side * shove; let x = l[0] * (REACH * w + gap * .72), z = l[1] * (REACH * w + gap * .3), up = hop;
        if (pair) { x -= side * .1 * w * press; x += shove * .3; q.rollX = .1 + .13 * step + .1 * Math.max(0, mine) - clamp(dgap * .09, -.2, .16); q.step = step ? sin(T * 19 + i * 2) * (.3 + .3 * Math.max(0, mine)) : gap > .02 ? sin(T * 24 + i) * .4 : 0; q.press = press; q.flap = win === side ? spill : 0; if (win === side && spill) q.rollX = -.34 * spill + sin(T * 11) * .06 * spill; if (step && mine > .5 && Math.random() < dt * 5) FX.dust(P[0] + x + side * .5, P[1] + .3, P[2] + z, 1); }
        else { const c = still ? 0 : Math.abs(sin(r.t * 3.1 + i * 1.7)); up = hit >= 0 && B - HITS[hit] < .55 ? sin((B - HITS[hit]) / .55 * PI) * (hit === 3 ? 1 : .6) : step * c * .42; q.rollX = l[1] > 1 && n < 5 ? -.08 - .1 * step * c : .08 + .12 * step * c; z -= l[1] * step * c * .1; q.press = 0; q.flap = up > .3 ? 1 : 0; q.step = step * sin(T * 15 + i) * .3; }
        q.squash = press > .8 && pair ? -.1 : 0; q.hop = up; q.lean = step * sin(T * 9 + i) * .04; q.twist = 0; a.to.p.set(P[0] + x, P[1] + .18, P[2] + z); a.to.yaw = l[2]; a.to.s = w; a.person.headYaw = pair ? side * .32 : 0; a.person.gaze = pair && B < 9.6 && !still ? [-side * .7, spill && win === side ? .5 : 0] : null;
      });
    }
  }
  tick.add(squabble);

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
  function rollDice(id, faces, color, res) { if (!dice.length || dice.length !== res.length || dice[0].faces.join() !== faces.slice(0, 6).join()) dieFor(id, faces, color, res.length); const a = actors.get(id); if (!a) return; let t = 0, hit = 0; a.calm(); a.person.busy = true; const P = a.person; a.job = dt => { t += dt; turn(a, 0, dt, 9); if (t < .3) P.pose.squash = .3 * sin(t / .3 * PI / 2); else if (t < .85) { const u = (t - .3) / .55; P.pose.squash = -.1; P.pose.hop = sin(u * PI) * .85; if (u > .42 && !hit) { hit = 1; dice.forEach((d, i) => d.throwTo(res[i], 1.05 + i * .28)); hook('sfx', 'dice', a); P.bump(1.4); } } else { P.pose.hop = 0; P.pose.squash = t < 1 ? .2 * (1 - (t - .85) / .15) : 0; } if (t > 1.05) { P.pose.squash = 0; P.busy = false; return true; } }; }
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
      breath(x, y, z, k = 1) { puffs.add({ x, y, z, vx: R(-.15, .15) * k, vy: R(.1, .35), vz: R(.9, 1.5) * k, drag: 1.6, s: R(.12, .2) * k, life: .8, grow: 1, color: '#ffffff' }); },
      splash(x, y, z, n, k = 1, cols = ['#8fd8ff', '#ffffff', '#c4ecff', '#5fb8ff']) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = R(1, 5) * k; puffs.add({ x: x + cos(a) * R(0, 2) * k, y, z: z + sin(a) * R(0, 2) * k, vx: cos(a) * v, vy: R(5, 13) * k, vz: sin(a) * v, g: 15 * k, s: R(.1, .42) * k, life: R(.8, 1.5), color: pick(cols) }); } },
      steam(x, y, z, vx, k = 1) { puffs.add({ x, y, z, vx: vx * R(.7, 1.2), vy: R(.2, 1.2) * k, vz: R(-.3, .6) * k, drag: 1.9, s: R(.3, .62) * k, life: R(.5, .95), grow: 1, color: pick(['#ffffff', '#ffe4ee']) }); },
      sweat(x, y, z, n, spit) { for (let i = 0; i < n; i++) { const a = spit ? R(-.9, .9) : Math.random() * TAU, v = R(.7, 2); puffs.add({ x, y, z, vx: spit ? sin(a) * v : cos(a) * v, vy: spit ? R(-.2, 1) : R(1.4, 3), vz: spit ? R(1, 2.6) : sin(a) * v * .6 + .5, g: 8, s: R(.035, .075), life: R(.4, .7), color: pick(['#8fd8ff', '#c4ecff', '#ffffff']) }); } },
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
    if (gagT) gagT.end(); if (ev.kind === 'shout' || ev.kind === 'chant') return everyone(ev, text); if (ev.kind === 'face') return tooClose(ev); if (ev.kind === 'stare') return stare(ev, text); const a = actors.get(ev.p); if (!a) return; const dir = ev.look || 1, P0 = now.p.clone(), L0 = now.l.clone(), F0 = now.f, save = mode, d0 = L0.clone().sub(P0), base = Math.atan2(d0.x, d0.z), aim = base - dir * 1.9, dist = 11.5, face = V(sin(aim), 0, cos(aim)), at = P0.clone().add(face.clone().multiplyScalar(dist)); at.y = P0.y - 2.4;
    const g = new THREE.Group(); g.position.copy(at); g.rotation.y = aim + PI; const port = W < H * .95, sp = signMesh(text); sp.position.set(port ? 0 : -1.05, port ? 6.15 : 3.35, -1.3); const base1 = new THREE.Mesh(merge([part(cyl(3.7, 3.7, .5, 48), ['#ff9ed4', '#ffd3ea'], { p: [0, -.25, 0] }), part(cyl(3.55, 3.3, .9, 48), ['#c98a4a', '#e8b070'], { p: [0, -.95, 0] }), part(tor(3.62, .2, TAU, 8, 60), '#ffffff', { p: [0, -.08, 0], r: [PI / 2, 0, 0] }), ...(port ? [-2.1, 2.1] : [-2.9, .8]).map(x => part(cyl(.13, .13, port ? 5.4 : 2.6, 12), '#8a5426', { p: [x, port ? 2.4 : 1.0, -1.72] }))]), Look.mats.world); base1.receiveShadow = true; g.add(base1, sp); scene.add(g);
    const heads = list().filter(x => x !== a), old = { p: a.pos.clone(), yaw: a.yaw, s: a.s, g: a.ground, job: a.job }, back = a.root.visible; gagT = { t: 0, who: a }; for (const x of heads) { x.person.headYaw = clamp(-dir * 1.25, -1.25, 1.25); x.person.setMood('shock', 0); x.person.moodT = 5.8; x.person.mood = 'idle'; x.person.gaze = [-dir, 0]; } hook('gag', 1); const room = Object.assign({}, want); api.insets({});
    const oldFog = [scene.fog.near, scene.fog.far]; scene.fog.near = 60; scene.fog.far = 200; let there = false;
    const stand = () => { there = true; const q = V(port ? .15 : 2.35, 0, 1.2).applyAxisAngle(V(0, 1, 0), g.rotation.y).add(at); a.job = null; a.put(q, g.rotation.y - .18, .92); a.root.visible = true; a.person.setMood('idle'); a.person.gaze = [0, .1]; a.person.pant = 1.15; a.person.turn = null; a.person.nextTug = 1.6; };
    look(() => { const G = gagT; if (!G) return; const t = G.t; view.k = 60; let y; if (t < .85) y = 0; else if (t < 1.35) y = ease.inOut((t - .85) / .5); else if (t < 5.4) y = 1; else y = 1 - ease.inOut(clamp((t - 5.4) / .5)); if (t > 1.1 && !there) stand(); const an = base - dir * 1.9 * y, n = clamp((1.25 - W / H) / .75), z = y > .99 ? (t - 1.35) * .22 : 0; const wantF = lerp(F0, lerp(40, 66, n), y); view.p.copy(P0).add(tmp.set(sin(aim), 0, cos(aim)).multiplyScalar(z)); const l = tmp2.set(sin(an), 0, cos(an)).multiplyScalar(d0.length()); view.l.copy(P0).add(l); view.l.y = lerp(L0.y, P0.y + (port ? 1.35 : -.1), y); view.f = wantF - z * 2; }, false);
    tick.add(dt => { const G = gagT; if (!G || G.g !== g && G.g) return false; G.g = g; G.t += dt; if (G.t > 4.1 && !G.toot) { G.toot = 1; const q = a.pos; FX.fart(q.x - face.x * -.7, q.y + .5, q.z - face.z * -.7, 7); hook('sfx', 'toot', a); } if (G.t > 5.95) { G.end(); return false; } });
    gagT.end = () => { scene.remove(g); sp.material.map.dispose(); [scene.fog.near, scene.fog.far] = oldFog; a.put(old.p, old.yaw, old.s); a.ground = old.g; a.job = old.job; a.root.visible = back; a.person.gaze = null; for (const x of heads) { x.person.headYaw = 0; x.person.gaze = null; } gagT = null; Object.assign(want, room); look(save); hook('gag', 0); };
  }
  // Remember where everybody was, and put them back afterwards as if nothing had happened.
  const later = l => { const k = l.map(a => ({ a, p: a.pos.clone(), yaw: a.yaw, s: a.s, g: a.ground, vis: a.root.visible })); return () => { for (const o of k) { const a = o.a, P = a.person; if (actors.get(a.id) !== a) continue; a.put(o.p, o.yaw, o.s); a.ground = o.g; a.root.visible = o.vis; P.headYaw = 0; P.gaze = null; P.lips = null; P.fat = 0; P.shadow.visible = true; P.setMood('idle'); } seats(); }; };
  // How wide the mouth is while saying something: [seconds, how open].
  const along = (K, t) => { if (t < 0 || t >= K[K.length - 1][0]) return null; let i = 1; while (K[i][0] <= t) i++; const a = K[i - 1], b = K[i]; return lerp(a[1], b[1], (t - a[0]) / (b[0] - a[0])); };
  const HATE = [[0, .1], [.06, 1.3], [.28, 1.15], [.42, .25], [.52, .5], [.62, 1.45], [.86, 1.2], [.98, .1], [1.1, .25], [1.24, .35], [1.38, 1.6], [1.82, 1.4], [2, .45], [2.14, .2], [2.26, 0]];
  const FAT = [[0, .2], [.08, 1.1], [.3, .9], [.44, .2], [.54, .25], [.68, 1.2], [.92, .75], [1.06, .15], [1.18, .15], [1.34, 1.65], [1.86, 1.4], [2.02, .15], [2.2, 0]], QUIET = [[0, .1], [.08, .55], [.22, .2], [.34, .6], [.5, .25], [.66, .55], [.9, .2], [1.1, 0]];
  const faceTo = (a, to) => { const dx = to.pos.x - a.pos.x, dz = to.pos.z - a.pos.z; a.person.headYaw = Math.abs(dx) < .4 ? 0 : clamp(Math.atan2(dx, Math.max(.8, dz + 1.4)), -1.25, 1.25); a.person.gaze = [Math.sign(Math.round(dx)), dz > 1 ? -1 : dz < -1 ? 1 : 0]; };
  /* The most common one. Out of nowhere: a hard cut, dead silence, everybody belly to belly in front of the whole map, staring at you. They all breathe in,
     and then they all say it. If somebody really is called Shane, they turn and look at them. Then one of them says it again, quietly.
     The other one (kind 'chant') is all of them at one person: the name, and YOU'RE SO FAT. */
  function everyone(ev, name) {
    const on = ev.kind === 'chant' ? actors.get(ev.p) : null, l = list().filter(a => !a.gone && a !== on); if (on) l.push(on); if (!l.length || !L) return; const n = l.length, port = W < H * .95, per = port ? (n < 5 ? 2 : 3) : n < 6 ? n : Math.ceil(n / 2), rows = Math.ceil(n / per), STEP = 1.2, GAP = 2.05, save = mode, back = later(l), fog = [scene.fog.near, scene.fog.far], old = Object.assign({}, want);
    const size = Array.from({ length: rows }, (_, r) => Math.floor(n / rows) + (r >= rows - n % rows ? 1 : 0)), at = V(0, L.isl[0].y + 5.6, L.isl[0].z0 + 19), g = new THREE.Group(), wide = Math.max(...size) * GAP + 1.3; g.position.copy(at); const slab = [];
    size.forEach((m, r) => { const y = r * STEP, z = -r * 1.75, hh = r ? STEP : .55; slab.push(part(rbox(wide, .3, 2.3, .14, 3), ['#ffd3ea', '#ff9ed4'], { p: [0, y - .15, z] }), part(rbox(wide - .18, hh, 2.1, .1, 2), ['#c98a4a', '#e8b070'], { p: [0, y - .15 - hh / 2, z] })); }); const cake = new THREE.Mesh(merge(slab), Look.mats.world); cake.receiveShadow = cake.castShadow = true; g.add(cake); scene.add(g);
    if (on) l.splice(size[0] >> 1, 0, l.pop());
    let i = 0; size.forEach((m, r) => { for (let k = 0; k < m; k++, i++) { const a = l[i], P = a.person; a.put(V((k - (m - 1) / 2) * GAP, r * STEP, -r * 1.75).add(at), 0, 1); a.job = null; a.root.visible = true; P.turn = null; P.talk = 0; P.setMood('idle'); P.gaze = [0, 0]; P.headYaw = P.hyNow = 0; P.nextTug = 9; } });
    const G = gagT = { t: 0, who: null }, sh = on || (ev.sh && l.find(a => /^\s*shane\b/i.test(a.name))), say = l.filter(a => a !== on), last = sh || actors.get(ev.who), GO = on ? 1.85 : 1.25, QUIETLY = GO + (sh && !on ? 3.4 : 3), END = last ? QUIETLY + 2 : 4.8; hook('gag', 1, ev.kind); scene.fog.near = 70; scene.fog.far = 230; api.insets({ t: H * (port ? .4 : .43), b: H * .015 }); const mid = V(0, (2.75 + (rows - 1) * STEP) / 2, 0).add(at), from = V(0, .16, 1);
    look(() => { const t = G.t, hi = 3 + (rows - 1) * STEP, d = fit(mid, port ? wide - 1.55 : wide - .2, hi, from, 36, 1.05 - .06 * clamp((t - GO) * 9)), up = Math.max(0, d * 2 * Math.tan(18 * PI / 180) - hi) * .42; view.l.y -= up; view.p.y -= up; view.k = 60; }, true);
    tick.add(dt => {
      if (gagT !== G) return false; const t = G.t += dt; for (const a of l) if (!G.sad || a !== sh || on) a.person.blink = 1;
      if (on && t > .75 && !G.n) { G.n = 1; for (const a of say) faceTo(a, on); on.person.bump(1.4); hook('name', say, { name }, GO - .75); }
      if (t > GO - .63 && !G.a) { G.a = 1; for (const a of say) a.person.fat = 1.15; hook('gasp', say); }
      if (t > GO - .13 && !G.b) { G.b = 1; hook('shout', say, on ? 'fat' : 'shane'); }
      if (t > GO && !G.c) { G.c = 1; for (const a of say) { const P = a.person; P.fat = 0; P.bump(2.4); P.setMood('angry', 2.3); P.lips = () => along(on ? FAT : HATE, G.t - GO); } }
      if (G.c && t < GO + 2) { shake = Math.max(shake, .13); if (t > (G.s || 0)) { G.s = t + .12; for (const a of say) if (Math.random() < .34) { const m = a.mouth(tmp3); FX.sweat(m.x, m.y, m.z + .15, 2, 1); } } }
      if (last && t > GO + 2.45 && !G.d) { G.d = 1; for (const a of l) if (a !== last) faceTo(a, last); }
      if (last && t > QUIETLY && !G.sad) { G.sad = 1; if (sh && !on) { sh.person.setMood('sad', 9); sh.person.gaze = null; } last.person.lips = () => along(QUIET, G.t - QUIETLY); hook('alone', last, on ? 'know' : 'alone'); }
      if (t > END) { G.end(); return false; }
    });
    G.end = () => { gagT = null; scene.remove(g); cake.geometry.dispose(); [scene.fog.near, scene.fog.far] = fog; back(); Object.assign(want, old); look(save, true); hook('gag', 0); };
  }
  /* Far, far too close to one face. A beat. A tiny little HOINOI. Another beat. An even tinier one. Gone. */
  function tooClose(ev) {
    const a = actors.get(ev.p); if (!a || !L) return; const P = a.person, save = mode, back = later([a]), old = Object.assign({}, want), at = V(0, L.isl[0].y + 34, L.isl[0].z0 + 17), G = gagT = { t: 0, who: a, near: 1 }, GO = 1.6, q = Sound.said('hoinoi', a.char), n = q.noi, SAY = [[0, .1], [.06, .4], [.14, .8], [n * .55, .7], [n * .8, .25], [n, .06], [n + .04, .1], [n + .12, .85], [n + .3, .7], [n + .42, .2], [n + .5, 0]], TWO = GO + n + 1.35, W2 = 1.22;
    a.put(at, 0, 1); a.root.visible = true; P.turn = null; P.talk = 0; P.setMood('idle'); P.gaze = [0, 0]; P.headYaw = P.hyNow = 0; P.nextTug = 9; P.shadow.visible = false; P.pant = Math.max(P.pant, .9); hook('gag', 1, 'face'); api.insets({});
    const c = at.clone(), rest = at.y + 2.4; c.z += .5; const port = W < H * .95, side = port ? 0 : .33, down = port ? .22 : .0;
    look(() => { const t = G.t, u = t < .38 ? 0 : ease.outCubic(clamp((t - .38) / .15)), creep = Math.max(0, t - .5) * .02, punch = t > GO && t < GO + n + .6 ? .05 * Math.abs(sin((t - GO) / n * PI)) : 0, f = lerp(40, port ? 74 : 62, u), wd = port ? 1.0 : 1.12, hf = Math.tan(f * PI / 360), near = port ? wd / 2 / (hf * W / H) : wd / 2 / hf, d = lerp(5.2, near - creep - punch, u); view.f = f; view.k = 60; c.y = lerp(rest, a.head(tmp3).y, .85) + .03; const w = d * hf * W / H * 2; view.p.set(c.x + side * u * w * .62, c.y + lerp(.1, -down * u, u), c.z + d); view.l.set(view.p.x, c.y - down * u, c.z); }, true);
    tick.add(dt => {
      if (gagT !== G) return false; const t = G.t += dt; if (!(t > 4.75 && t < 4.95)) P.blink = Math.max(P.blink, 1); else P.blink = -.05;
      if (t > .36 && !G.a) { G.a = 1; hook('sfx', 'whoosh', a); } if (t > GO - .13 && !G.b) { G.b = 1; hook('hoinoi', a, n); P.lips = () => along(SAY, G.t - GO); } if (t > GO && !G.c) { G.c = 1; P.bump(.9); } if (t > GO + n && !G.d) { G.d = 1; P.bump(1.2); }
      if (t > TWO - .13 && !G.e) { G.e = 1; hook('hoinoi', a, n / W2, 1); P.lips = () => { const m = along(SAY, (G.t - TWO) * W2); return m == null ? null : m * .6; }; }
      if (t > 5.3) { G.end(); return false; }
    });
    G.end = () => { gagT = null; back(); Object.assign(want, old); look(save, true); hook('gag', 0); };
  }
  /* A very sad film about one person: close, closer, far too close, and a line of writing. They look down at their belly. They look back at you. */
  function stare(ev, text) {
    const a = actors.get(ev.p); if (!a || !L) return; const P = a.person, save = mode, old = Object.assign({}, want), others = list().filter(x => x !== a && !x.gone), back = later([a, ...others]), G = gagT = { t: 0, who: a, n: 0 }, mid = V(), from = V(.06, .17, 1), AT = [0, .5, 1];
    P.turn = null; P.talk = 0; P.setMood('idle'); P.gaze = [0, 0]; P.headYaw = 0; P.nextTug = 9; P.pant = Math.max(P.pant, 1); a.to.yaw = a.yaw = 0; for (const x of others) faceTo(x, a); hook('gag', 1, 'stare'); api.insets({});
    look(() => { const t = G.t, z = t < AT[1] ? 1.75 : t < AT[2] ? 1.2 : .84 - (t - AT[2]) * .03; mid.copy(a.pos); mid.y += (z < 1 ? 1.62 : 1.45) * a.s; fit(mid, 3.2 * z, 3.7 * z, from, 36, 1); view.k = 60; }, true);
    tick.add(dt => {
      if (gagT !== G) return false; const t = G.t += dt; if (G.n < 3 && t >= AT[G.n]) { G.n++; cutNext = true; shake = .1; hook('dun', G.n); } if (t < 4.3) P.blink = Math.max(P.blink, 1);
      if (t > 1.35 && !G.a) { G.a = 1; hook('sub', text); } if (t > 3.1 && !G.b) { G.b = 1; P.gaze = [0, -1]; } if (t > 3.75 && !G.c) { G.c = 1; P.gaze = [0, 0]; P.bump(1.5); FX.fart(a.pos.x, a.pos.y + .5, a.pos.z - .6, 7); hook('sfx', 'toot', a); }
      if (t > 5.2) { G.end(); return false; }
    });
    G.end = () => { gagT = null; back(); Object.assign(want, old); look(save, true); hook('gag', 0); };
  }
  // Send something to the graphics card before anybody needs to see it: the first picture of a new thing is always the slow one.
  function prime(g) { try { r.compile(g, cam, scene); if (r.initTexture) g.traverse(m => { const t = m.material && m.material.map; if (t) r.initTexture(t); }); } catch (e) { /* then it will be a bit slow the first time */ } }
  /* A film that is made somewhere else (in the lair). cam(t) points the camera, step(t, dt) plays it until it says false, and put() tidies up afterwards.
     who = the one person we should hear breathing. */
  function film(who, kind, cam, step, put) {
    if (gagT) gagT.end(); const save = mode, old = Object.assign({}, want), G = gagT = { t: 0, who: actors.get(who) || null }; hook('gag', 1, kind); api.insets({}); look(() => cam(G.t), true);
    tick.add(dt => { if (gagT !== G) return false; G.t += dt; if (step(G.t, dt) === false) { G.end(); return false; } });
    G.end = () => { if (gagT !== G) return; gagT = null; put(); Object.assign(want, old); look(save, true); hook('gag', 0, kind); }; return G;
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
    init, show, cast, board, room, sync, setTraps, settle, play, move, look, cams, fit, view, seats, frame, resize, setQuality, screen, headAt, feed, pie, toss, poof, dieFor, rollDice, popDice, clearDice, gag, film, cut: () => { cutNext = true; }, prime, endGag: () => { if (gagT && gagT.end) gagT.end(); }, emote, makers, sunAt, light, narrow, free, FX, tick, spot,
    insets(o) { Object.assign(want, { t: 0, r: 0, b: 0, l: 0 }, o); }, actor: id => actors.get(id), actors: list, shake(v) { shake = Math.max(shake, v); }, mood(id, m, s) { const a = actors.get(id); if (a) a.person.setMood(m, s); },
    set hook(f) { hook = f; }, get hook() { return hook; }, get name() { return name; }, get set() { return set; }, get world() { return world; }, get L() { return L; }, get scene() { return scene; }, get cam() { return cam; }, get size() { return { W, H }; }, get gagging() { return !!gagT; }, get lens() { return !!(gagT && gagT.near); }, gagTime: () => gagT ? gagT.t : -1, get podium() { return gagT && gagT.who; }, eye, dicing: id => !!dice.length && dice.who && dice.who.id === id, get quality() { return quality; }, get time() { return T; },
    run(v) { running = v; last = performance.now(); }, set me(id) { me = id; }, get me() { return me; }, fixed: false, before: null, get renderer() { return r; }
  };
  return api;
})();
