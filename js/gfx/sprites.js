/* Turns the 3D models into flat pictures for buttons, cards, icons and the mini-games. */
const Sprites = (() => {
  const S = 256, foods = {}, people = {}; let r, scene, cam, ready = false;
  function setup(renderer) {
    r = renderer; scene = new THREE.Scene(); scene.environment = Look.env(r); scene.environmentIntensity = .55; Look.lights(scene); cam = new THREE.PerspectiveCamera(24, 1, .1, 60); ready = true;
  }
  function snap(obj, { yaw = .42, pitch = .3, zoom = 1, size = S, box = null, shadow = false } = {}) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    if (!ready) return c;
    const b = box || new THREE.Box3().setFromObject(obj), mid = b.getCenter(new THREE.Vector3()), rad = b.getSize(new THREE.Vector3()).length() / 2, d = rad / Math.sin(12 * Math.PI / 180) * .93 / zoom;
    cam.position.set(mid.x + Math.sin(yaw) * Math.cos(pitch) * d, mid.y + Math.sin(pitch) * d, mid.z + Math.cos(yaw) * Math.cos(pitch) * d); cam.lookAt(mid);
    const old = r.getSize(new THREE.Vector2()), pr = r.getPixelRatio(), sh = r.shadowMap.enabled, cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha();
    r.shadowMap.enabled = shadow; r.setPixelRatio(1); r.setSize(size, size, false); r.setClearColor(0, 0); scene.add(obj); r.render(scene, cam);
    c.getContext('2d').drawImage(r.domElement, 0, 0, size, size); scene.remove(obj);
    r.setClearColor(cc, ca); r.setPixelRatio(pr); r.setSize(old.x, old.y, false); r.shadowMap.enabled = sh;
    return c;
  }
  const VIEW = { pizza: { yaw: .1, pitch: .05 }, halfpizza: { yaw: .1, pitch: .05 }, forkknife: { yaw: 0, pitch: 0 }, gamepad: { yaw: .15, pitch: .1 }, wheel: { yaw: .15, pitch: .05 }, shield: { yaw: .2, pitch: .05 }, swap: { yaw: 0, pitch: 0 }, lasso: { yaw: .1, pitch: .05 }, hand: { yaw: -.2, pitch: .05 }, menu: { yaw: .3, pitch: .1 }, star: { yaw: .2, pitch: .05 }, banana: { yaw: .1, pitch: .1 }, cookie: { yaw: .25, pitch: .1 }, donut: { pitch: .75 }, donutBlue: { pitch: .75 }, donutChoc: { pitch: .75 }, pizzaWhole: { pitch: .9 }, lollipop: { yaw: .1, pitch: .05 }, poop: { yaw: .15, pitch: .15 }, gingerman: { yaw: .1, pitch: .05 }, taco: { yaw: .25, pitch: .15 }, bananaSkin: { pitch: .5 }, curry: { pitch: .4 } };
  const food = id => foods[id] || (foods[id] = ready ? snap(new THREE.Mesh(Food.get(id), Look.mats.food), Object.assign({ zoom: 1.12 }, VIEW[id])) : document.createElement('canvas'));
  // pose: 'idle' | 'happy' | 'sad' | 'shock' | 'eat' | 'roll' ; view 'full' or 'face'
  function person(id, pose = 'idle', view = 'full') {
    const k = id + pose + view; if (people[k]) return people[k]; if (!ready) return document.createElement('canvas');
    const p = new People.Person(id, { calm: true }); p.nextTug = 99; p.blink = 9; p.t = 1; p.look = [0, 0]; p.lookT = 99; p.shadow.visible = false;
    if (pose === 'roll') { p.pose.tuck = 1; } else if (pose !== 'idle') p.setMood(pose, 99);
    const T = { happy: .33, sad: .9, shock: .5, eat: .17, idle: .1, roll: .4 }[pose] || .3; for (let i = 0; i < T * 60; i++) p.update(1 / 60);
    if (pose === 'happy') p.root.position.y = 0;
    const tall = p.topY > 3.35 ? .16 : 0, face = new THREE.Box3(new THREE.Vector3(-.66, 1.78, -.5), new THREE.Vector3(.66, 3.05 + tall, .7)), full = new THREE.Box3(new THREE.Vector3(-1.45, -.02, -1.2), new THREE.Vector3(1.45, 3.25 + tall, 1.2));
    const c = snap(p.root, view === 'face' ? { yaw: .18, pitch: .04, zoom: 1.3, box: face } : { yaw: .25, pitch: .08, zoom: 1.34, box: full, size: 320 });
    p.dispose(); return people[k] = c;
  }
  const urls = new Map();
  const url = c => { if (!urls.has(c)) urls.set(c, c.toDataURL('image/png')); return urls.get(c); };
  return { setup, snap, food, person, url, foodUrl: id => url(food(id)), faceUrl: (id, pose) => url(person(id, pose || 'idle', 'face')), fullUrl: (id, pose) => url(person(id, pose || 'idle', 'full')) };
})();
