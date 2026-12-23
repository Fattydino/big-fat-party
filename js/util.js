/* Small helpers shared by every other file. */
const U = (() => {
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
  const lerp = (a, b, t) => a + (b - a) * t;
  const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
  const TAU = Math.PI * 2;

  // Seeded random numbers, so every phone builds exactly the same board.
  function rng(seed) {
    let s = (seed >>> 0) || 1;
    const f = () => {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    f.int = (a, b) => a + Math.floor(f() * (b - a + 1));
    f.range = (a, b) => a + f() * (b - a);
    f.pick = arr => arr[Math.floor(f() * arr.length)];
    f.chance = p => f() < p;
    f.shuffle = arr => {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    };
    return f;
  }
  const newSeed = () => (Math.random() * 4294967295) >>> 0;
  const rand = rng(newSeed());

  function weighted(items, weightOf, r = rand) {
    let sum = 0;
    for (const it of items) sum += Math.max(0, weightOf(it));
    if (sum <= 0) return items[Math.floor(r() * items.length)];
    let x = r() * sum;
    for (const it of items) { x -= Math.max(0, weightOf(it)); if (x <= 0) return it; }
    return items[items.length - 1];
  }

  const ease = {
    linear: t => t,
    inQuad: t => t * t,
    outQuad: t => 1 - (1 - t) * (1 - t),
    inOut: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
    outCubic: t => 1 - Math.pow(1 - t, 3),
    outBack: t => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2),
    outElastic: t => t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * TAU / 3) + 1,
    outBounce: t => {
      const n = 7.5625, d = 2.75;
      if (t < 1 / d) return n * t * t;
      if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75;
      if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375;
      return n * (t -= 2.625 / d) * t + .984375;
    }
  };

  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ESC[c]);

  const wait = ms => new Promise(r => setTimeout(r, ms));
  const plural = (n, one, many) => `${n} ${n === 1 || n === -1 ? one : (many || one + 's')}`;
  const ordinal = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  const listNames = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

  // localStorage can be missing or full (private browsing), so never let it throw.
  const store = {
    get(k, d = null) { try { const v = localStorage.getItem('bfp.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('bfp.' + k, JSON.stringify(v)); } catch (e) { /* not stored */ } },
    del(k) { try { localStorage.removeItem('bfp.' + k); } catch (e) { /* ignore */ } }
  };

  const uid = (n = 10) => {
    let s = '';
    const abc = 'abcdefghijkmnpqrstuvwxyz23456789';
    for (let i = 0; i < n; i++) s += abc[Math.floor(Math.random() * abc.length)];
    return s;
  };

  return { clamp, lerp, damp, TAU, rng, newSeed, rand, weighted, ease, esc, wait, plural, ordinal, listNames, store, uid };
})();
if (typeof module !== 'undefined') module.exports = U;
