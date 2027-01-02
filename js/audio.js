/* Every noise in the game is made from scratch here: voices, wind, brass band. No sound files needed. */
const Sound = (() => {
  const SR = 24000, TAU = Math.PI * 2, sin = Math.sin, exp = Math.exp, R = Math.random, clamp = U.clamp;
  let ac = null, master, bus = {}, live = 0, on = { music: true, sfx: true, breath: true }, vol = { music: .4, sfx: .95, breath: .45 }, cache = new Map();

  // ---- tiny synth toolkit --------------------------------------------------------
  const arr = s => new Float32Array(Math.max(8, Math.ceil(s * SR)));
  const pts = p => typeof p === 'number' ? () => p : t => { for (let i = 1; i < p.length; i++) if (t <= p[i][0]) { const a = p[i - 1], b = p[i]; return a[1] + (b[1] - a[1]) * clamp((t - a[0]) / Math.max(1e-6, b[0] - a[0])); } return p[p.length - 1][1]; };
  function norm(a, peak = .9, fade = .006) { let m = 1e-6; for (const v of a) if (Math.abs(v) > m) m = Math.abs(v); const k = peak / m, n = Math.min(a.length >> 1, Math.floor(fade * SR)); for (let i = 0; i < a.length; i++) a[i] *= k * Math.min(1, i / n, (a.length - 1 - i) / n); return a; }
  function mixIn(a, b, at = 0, g = 1) { const o = Math.floor(at * SR); for (let i = 0; i < b.length && o + i < a.length; i++) a[o + i] += b[i] * g; return a; }
  function reson(f, bw) { const c = -exp(-TAU * bw / SR), b = 2 * exp(-Math.PI * bw / SR) * Math.cos(TAU * f / SR); return [1 - b - c, b, c]; }

  // ---- the voice box: a buzz from the throat shaped by a mouth ------------------------
  const VOW = { a: [740, 1150, 2440, 3400], ae: [680, 1700, 2410, 3500], e: [530, 1840, 2480, 3500], i: [290, 2250, 2950, 3600], o: [500, 860, 2400, 3300], u: [320, 800, 2240, 3300], uh: [620, 1190, 2390, 3400], er: [490, 1350, 1690, 3300], m: [250, 950, 2100, 3200] };
  function voice(o) {
    const n = Math.ceil(o.dur * SR), out = new Float32Array(n), F = pts(o.f), G = pts(o.g), H = pts(o.h == null ? .06 : o.h), Q = pts(o.q == null ? 1 : o.q), ro = pts(o.rough || 0), sz = o.size || 1, V = o.v, st = [0, 1, 2, 3].map(() => [0, 0]), bw = [90, 110, 160, 260]; let ph = 0, prev = 0, amp = 1, jit = 1, cyc = 0, co = null, f0 = 100;
    for (let i = 0; i < n; i++) {
      const t = i / SR; if (i % 48 === 0) {
        let k = 0; while (k < V.length - 2 && t > V[k + 1][0]) k++; const A = VOW[V[k][1]], b = V[k + 1] || V[k], B = VOW[b[1]], u = V[k + 1] ? U.ease.inOut(clamp((t - V[k][0]) / Math.max(1e-6, b[0] - V[k][0]))) : 0;
        co = A.map((f, j) => reson(Math.min(SR * .45, (f + (B[j] - f) * u) * sz), bw[j] * (o.wide || 1))); f0 = F(t) * (1 + (o.vib ? sin(TAU * o.vib[0] * t) * o.vib[1] : 0));
      }
      ph += f0 * jit / SR; if (ph >= 1) { ph -= 1; cyc++; const r = ro(t); amp = 1 - r * (.25 * R() + (cyc & 1 ? .45 : 0)); jit = 1 + (R() - .5) * (.012 + r * .3); }
      const fl = ph < .4 ? .5 - .5 * Math.cos(Math.PI * ph / .4) : ph < .58 ? Math.cos(Math.PI / 2 * (ph - .4) / .18) : 0, d = (fl - prev) * SR / (f0 * 26) * amp * Q(t); prev = fl;
      let x = d + (R() * 2 - 1) * H(t) * (.35 + .65 * fl) * .5; for (let j = 0; j < 4; j++) { const s = st[j], c = co[j], y = c[0] * x + c[1] * s[0] + c[2] * s[1]; s[1] = s[0]; s[0] = y; x = y; } out[i] = x * G(t);
    }
    return out;
  }
  const hz = v => 128 * Math.pow(v, 1.12), size = v => clamp(.8 + .19 * v, .84, 1.17);
  const say = (v, o) => { const b = hz(v), f = typeof o.f === 'number' ? o.f * b : o.f.map(p => [p[0], p[1] * b]); return norm(voice(Object.assign({}, o, { f, size: size(v) })), o.peak || .85); };

  // ---- out of breath ------------------------------------------------------------------
  /* Enormous people who have just climbed one stair. Every gasp is built from the same few things:
     air = wind rushing down a throat, tone = the whistle in a bad chest, bits = something loose rattling about down there, throat = the groan behind it. */
  function air(dur, V, g, sz = 1, o = {}) {
    const n = Math.ceil(dur * SR), out = new Float32Array(n), G = pts(g), W = [1, .62, .3, .16], bw = [190, 230, 340, 520], st = W.map(() => [0, 0]), F = o.flap ? pts(o.flap) : null; let co = null, ph = 0, hit = 1, jit = 1;
    for (let i = 0; i < n; i++) {
      const t = i / SR; if (i % 48 === 0) { let k = 0; while (k < V.length - 2 && t > V[k + 1][0]) k++; const A = VOW[V[k][1]], b = V[k + 1] || V[k], B = VOW[b[1]], u = V[k + 1] ? clamp((t - V[k][0]) / Math.max(1e-6, b[0] - V[k][0])) : 0; co = A.map((f, j) => reson(Math.min(SR * .45, (f + (B[j] - f) * u) * sz), bw[j] * (o.wide || 1))); }
      const w = R() * 2 - 1; let x = 0; for (let j = 0; j < 4; j++) { const q = st[j], c = co[j], y = c[0] * w + c[1] * q[0] + c[2] * q[1]; q[1] = q[0]; q[0] = y; x += y * W[j]; }
      if (F) { ph += F(t) * jit / SR; if (ph >= 1) { ph -= 1; hit = .5 + .5 * R(); jit = 1 + (R() - .5) * .45; } x *= hit * ((o.shut || 0) + (1 - (o.shut || 0)) * exp(-ph * (o.snap || 5)) * Math.min(1, ph * 14)); }
      out[i] = x * G(t);
    }
    return norm(out, .9, .004);
  }
  function tone(dur, f, g, o = {}) { const n = Math.ceil(dur * SR), out = new Float32Array(n), F = pts(f), G = pts(g), h = o.h || [1, .34, .16], fl = o.fl || 11, P = [0, R() * 6, 0]; let dr = 0, dw = 0; for (let i = 0; i < n; i++) { const t = i / SR; if (i % 240 === 0) dw = (R() - .5) * (o.wob || .05); dr += (dw - dr) * .004; const q = F(t) * (1 + dr + .018 * sin(TAU * 6.3 * t)); P[0] += TAU * q / SR; P[1] += TAU * q * 1.475 / SR; let x = 0; for (let k = 0; k < h.length; k++) x += h[k] * sin(P[0] * (k + 1)); out[i] = (x + .5 * sin(P[1])) * G(t) * (.62 + .38 * sin(TAU * fl * (1 + .3 * sin(t * 5)) * t)) * (.86 + .28 * R()); } return norm(out, .9, .008); }
  function bits(dur, rate, f0, f1, g) { const o = arr(dur), G = pts(g), n = Math.round(dur * rate); for (let k = 0; k < n; k++) { const at = R() * (dur - .02), f = f0 * Math.pow(f1 / f0, R()), a = (.3 + .7 * R()) * G(at), d = 130 + R() * 260, i0 = Math.floor(at * SR), w = TAU * f / SR; for (let i = 0; i < SR * .016 && i0 + i < o.length; i++) o[i0 + i] += a * sin(w * i) * exp(-i / SR * d); } return norm(o, .9, .002); }
  const throat = (v, o) => { const b = hz(v), f = typeof o.f === 'number' ? o.f * b : o.f.map(p => [p[0], p[1] * b]); return norm(voice(Object.assign({}, o, { f, size: size(v) })), .9); };
  // Mix the ingredients, then squash them: a hiss with its peaks shaved off carries over a brass band, even out of a phone.
  function brew(dur, ...l) { const o = arr(dur); for (const [b, g, at] of l) mixIn(o, b, at || 0, g); const w = Math.floor(.06 * SR); let m = 1e-6; for (let i = 0; i + w <= o.length; i += w >> 1) { let q = 0; for (let k = i; k < i + w; k++) q += o[k] * o[k]; m = Math.max(m, q); } const k = .5 / Math.sqrt(m / w); for (let i = 0; i < o.length; i++) o[i] = Math.tanh(o[i] * k); return norm(o, .95, .003); }
  const at = (d, l) => l.map(p => [p[0] * d, p[1]]);   // write shapes as fractions of the whole breath

  // d = how long it lasts. In: gasp, wheeze, snort, stutter, rattle.
  const IN = [
    (v, d) => brew(d, [air(d, at(d, [[0, 'uh'], [.5, 'a'], [1, 'ae']]), at(d, [[0, 0], [.1, .4], [.78, 1], [.93, .9], [1, 0]]), size(v)), 1], [throat(v, { dur: d, f: at(d, [[0, 1.7], [.6, 2.7], [1, 3.5]]), v: at(d, [[0, 'uh'], [1, 'a']]), g: at(d, [[0, 0], [.2, .3], [.85, 1], [1, 0]]), rough: .42, h: .7, q: 1 }), .95]),
    (v, d) => { const f = 640 * Math.pow(v, .5); return brew(d, [air(d, at(d, [[0, 'u'], [1, 'i']]), at(d, [[0, 0], [.3, .6], [.85, 1], [1, 0]]), size(v), { wide: 1.4 }), .75], [tone(d, at(d, [[0, f], [.5, f * 1.22], [1, f * 1.62]]), at(d, [[0, 0], [.2, .7], [.85, 1], [1, 0]]), { fl: 13 }), .66]); },
    (v, d) => brew(d, [air(d, at(d, [[0, 'er'], [.6, 'uh'], [1, 'ae']]), at(d, [[0, 0], [.12, .7], [.8, 1], [1, 0]]), size(v), { flap: at(d, [[0, 25], [.7, 33], [1, 27]]), snap: 4.2, shut: .06, wide: 1.3 }), 1], [throat(v, { dur: d, f: at(d, [[0, .42], [1, .52]]), v: at(d, [[0, 'er'], [1, 'uh']]), g: at(d, [[0, 0], [.2, 1], [.85, .9], [1, 0]]), rough: 1, h: .7, q: .9, wide: 1.8 }), .55]),
    (v, d) => { const g = at(d, [[0, 0], [.05, .6], [.14, .35], [.18, .02], [.22, .02], [.27, .75], [.36, .45], [.41, .02], [.46, .02], [.52, .8], [.86, 1], [1, 0]]); return brew(d, [air(d, at(d, [[0, 'uh'], [.5, 'uh'], [1, 'a']]), g, size(v)), 1], [throat(v, { dur: d, f: at(d, [[0, 1.8], [.2, 2.2], [.24, 2], [.42, 2.5], [.48, 2.2], [1, 3.6]]), v: at(d, [[0, 'uh'], [1, 'a']]), g, rough: .4, h: .7, q: 1 }), .9]); },
    (v, d) => brew(d, [air(d, at(d, [[0, 'o'], [.6, 'uh'], [1, 'er']]), at(d, [[0, 0], [.15, .7], [.85, 1], [1, 0]]), size(v), { flap: at(d, [[0, 15], [1, 19]]), snap: 1.6, shut: .4 }), .85], [bits(d, 95, 260 * v, 900 * v, at(d, [[0, .2], [.6, 1], [1, .5]])), .75], [tone(d, at(d, [[0, 390 * v], [1, 540 * v]]), at(d, [[0, 0], [.4, 1], [1, 0]]), { fl: 9 }), .2])
  ];
  // Out: huhhh, groan, leaking balloon, flapping lips, shaky sigh.
  const OUT = [
    (v, d) => brew(d, [air(d, at(d, [[0, 'a'], [.4, 'uh'], [1, 'u']]), at(d, [[0, 0], [.05, 1], [.35, .75], [1, 0]]), size(v)), 1], [throat(v, { dur: d, f: at(d, [[0, 1.5], [.25, 1.15], [1, .72]]), v: at(d, [[0, 'a'], [.5, 'uh'], [1, 'u']]), g: at(d, [[0, 0], [.04, 1], [.4, .5], [.75, .12], [1, 0]]), rough: .28, h: .6, q: at(d, [[0, 1.1], [.5, .6], [1, 0]]) }), 1.15]),
    (v, d) => brew(d, [air(d, at(d, [[0, 'uh'], [1, 'er']]), at(d, [[0, 0], [.08, .8], [.5, .7], [1, 0]]), size(v)), .5], [throat(v, { dur: d, f: at(d, [[0, 1.12], [.2, 1.25], [1, .5]]), v: at(d, [[0, 'uh'], [.5, 'er'], [1, 'uh']]), g: at(d, [[0, 0], [.08, 1], [.7, .8], [1, 0]]), rough: at(d, [[0, .3], [.5, .7], [1, 1]]), h: .5 }), 1]),
    (v, d) => { const f = 1180 * Math.pow(v, .5); return brew(d, [air(d, at(d, [[0, 'e'], [1, 'u']]), at(d, [[0, 0], [.06, 1], [.6, .5], [1, 0]]), size(v), { wide: 1.5 }), .6], [tone(d, at(d, [[0, f], [.3, f * .78], [.75, f * .5], [.9, f * .47], [1, f * .74]]), at(d, [[0, 0], [.06, 1], [.7, .6], [.93, .7], [1, 0]]), { fl: 17, wob: .16, h: [1, .5, .3, .15] }), .62]); },
    (v, d) => brew(d, [air(d, at(d, [[0, 'uh'], [.5, 'a'], [1, 'uh']]), at(d, [[0, 0], [.05, 1], [.6, .8], [1, 0]]), size(v), { flap: at(d, [[0, 27], [.5, 22], [1, 14]]), snap: 5.5, shut: .1, wide: 1.6 }), 1], [throat(v, { dur: d, f: at(d, [[0, .95], [1, .6]]), v: at(d, [[0, 'uh'], [1, 'u']]), g: at(d, [[0, 0], [.05, .8], [.5, .5], [1, 0]]), rough: .6, h: .5 }), .34]),
    (v, d) => { const g = []; for (let i = 0; i <= 14; i++) g.push([d * i / 14, (i % 2 ? 1 : .32) * (1 - Math.pow(i / 14, 1.6))]); g[0][1] = 0; return brew(d, [air(d, at(d, [[0, 'a'], [1, 'o']]), g, size(v)), 1], [throat(v, { dur: d, f: at(d, [[0, 1.75], [.5, 1.35], [1, .85]]), v: at(d, [[0, 'a'], [1, 'u']]), g, rough: .25, h: .8, q: at(d, [[0, 1], [1, .2]]) }), 1]); }
  ];
  const kuh = (v, s, k = 1) => { const d = .3 * s; return brew(d + .02, [noiseHit(.05, 1500 * size(v), 900, 1300, 60), .8], [air(d, at(d, [[0, 'a'], [1, 'uh']]), at(d, [[0, .7], [.06, 1], [.4, .45], [1, 0]]), size(v), { wide: 1.3 }), .9, .008], [throat(v, { dur: d, f: at(d, [[0, 2.1 * k], [.3, 1.6 * k], [1, 1.0]]), v: at(d, [[0, 'ae'], [.4, 'uh'], [1, 'u']]), g: at(d, [[0, 0], [.08, 1], [.45, .5], [1, 0]]), rough: .85, h: .6 }), .9, .01], [bits(d, 80, 500, 1500, at(d, [[0, 1], [1, .3]])), .3]); };
  /* Funny turns. [seconds, sound]. people.js acts them out, so the moments when things happen are kept in Sound.FITS. */
  const FITS = {
    cough: { secs: 2.0, hits: [0, .34, .62], make: v => { const o = arr(2.0); mixIn(o, kuh(v, 1, 1), 0, 1); mixIn(o, kuh(v, .95, .92), .34, .95); mixIn(o, kuh(v, 1.15, .8), .62, 1); mixIn(o, IN[1](v, .6), 1.02, .8); mixIn(o, OUT[1](v, .42), 1.57, .6); return norm(o, .95); } },
    last: { secs: 3.5, full: 1.15, go: 1.42, make: v => { const o = arr(3.5); mixIn(o, IN[3](v, 1.15), 0, 1); mixIn(o, throat(v, { dur: .22, f: [[0, 2.6], [.22, 2.9]], v: [[0, 'm'], [.22, 'm']], g: [[0, 0], [.03, 1], [.22, 0]], rough: 1, h: .1 }), 1.18, .3); mixIn(o, OUT[3](v, .8), 1.42, .85); mixIn(o, OUT[1](v, 1.05), 1.95, .9); mixIn(o, bits(1.2, 60, 240, 700, [[0, 1], [1.2, .2]]), 2.0, .4); mixIn(o, tone(.34, [[0, 820 * v], [.34, 1350 * v]], [[0, 0], [.05, 1], [.28, .8], [.34, 0]], { fl: 22, wob: .1 }), 3.08, .35); return norm(o, .95); } },
    pant: { secs: 2.6, puffs: 7, step: .27, make: v => { const o = arr(2.6); for (let i = 0; i < 7; i++) mixIn(o, i % 2 ? OUT[0](v, .27) : IN[0](v, .25), i * .27, .55 + i * .06); mixIn(o, SFX.gulp[0](), 1.92, .5); mixIn(o, OUT[4](v, .55), 2.05, .9); return norm(o, .95); } }
  };

  const VOX = {
    in: [0, 1, 2, 3, 4].map(i => v => IN[i](v, SHORT[0])), out: [0, 1, 2, 3, 4].map(i => v => OUT[i](v, SHORT[1])),   // a quick puff, for the mini-games
    groan: [
      v => say(v, { dur: 1.25, f: [[0, .95], [.3, 1.18], [1.25, .66]], v: [[0, 'uh'], [.5, 'er'], [1.25, 'uh']], g: [[0, 0], [.09, 1], [.8, .7], [1.25, 0]], rough: [[0, .1], [.6, .35], [1.2, .95]], h: .1 }),
      v => say(v, { dur: 1.35, f: [[0, .9], [.5, 1.3], [1.35, .8]], v: [[0, 'o'], [.6, 'a'], [1.35, 'u']], g: [[0, 0], [.14, 1], [.9, .75], [1.35, 0]], vib: [5, .02], h: .09 }),
      v => say(v, { dur: 1.3, f: [[0, 1], [.75, 1.6], [.8, 1.15], [1.3, .72]], v: [[0, 'm'], [.74, 'm'], [.84, 'a'], [1.3, 'o']], g: [[0, 0], [.1, .5], [.72, .85], [.76, .15], [.82, 1], [1.3, 0]], rough: [[0, .7], [.74, .8], [.85, .15], [1.3, .5]], h: [[0, .03], [.8, .25], [1.3, .3]] }),
      v => say(v, { dur: 1.05, f: [[0, 1.55], [.3, 1.4], [1.05, .74]], v: [[0, 'ae'], [.4, 'a'], [1.05, 'uh']], g: [[0, 0], [.05, 1], [.7, .6], [1.05, 0]], vib: [6, .03], rough: .2, h: .08 }),
      v => say(v, { dur: 1.6, f: [[0, .82], [.35, .95], [.7, .84], [1.05, .98], [1.6, .6]], v: [[0, 'u'], [.4, 'uh'], [.8, 'u'], [1.2, 'uh'], [1.6, 'er']], g: [[0, 0], [.15, .9], [.5, .55], [.75, .95], [1.6, 0]], rough: [[0, .25], [1.1, .5], [1.6, 1]], h: .12 })
    ],
    oof: [v => say(v, { dur: .36, f: [[0, 1.45], [.36, .7]], v: [[0, 'uh'], [.36, 'u']], g: [[0, 0], [.02, 1], [.16, .55], [.36, 0]], h: [[0, .1], [.36, .7]], rough: .3 }), v => say(v, { dur: .3, f: [[0, 1.2], [.3, .8]], v: [[0, 'u'], [.3, 'uh']], g: [[0, 0], [.03, 1], [.3, 0]], h: .2, rough: .4 })],
    strain: [v => say(v, { dur: .95, f: [[0, 1.1], [.95, 1.75]], v: [[0, 'm'], [.5, 'i'], [.95, 'm']], g: [[0, 0], [.1, .55], [.8, 1], [.95, 0]], rough: .85, vib: [11, .03], h: .05 }), v => say(v, { dur: .8, f: [[0, 1.3], [.5, 1.5], [.8, 1.2]], v: [[0, 'er'], [.8, 'm']], g: [[0, 0], [.08, .7], [.6, 1], [.8, 0]], rough: .9, h: .05 })],
    laugh: [v => { const o = arr(1.35); for (let i = 0; i < 6; i++) mixIn(o, say(v, { dur: .17, f: [[0, 1.65 - i * .1], [.17, 1.25 - i * .08]], v: [[0, 'o'], [.17, 'uh']], g: [[0, 0], [.04, 1], [.17, 0]], h: [[0, .9], [.06, .12], [.17, .5]] }), i * .2, 1 - i * .1); return norm(o); }, v => { const o = arr(1.2); for (let i = 0; i < 7; i++) mixIn(o, say(v, { dur: .13, f: [[0, 2.1 - i * .09], [.13, 1.7 - i * .08]], v: [[0, 'e'], [.13, 'uh']], g: [[0, 0], [.03, 1], [.13, 0]], h: [[0, 1], [.05, .1], [.13, .4]] }), i * .15, 1 - i * .09); return norm(o); }],
    cry: [v => say(v, { dur: 1.5, f: [[0, 1.6], [.3, 2.5], [.8, 2.1], [1.1, 2.3], [1.5, 1.4]], v: [[0, 'uh'], [.25, 'a'], [.9, 'ae'], [1.5, 'uh']], g: [[0, 0], [.12, 1], [.75, .8], [.85, .35], [1, .9], [1.5, 0]], vib: [6.5, .06], h: .08 })],
    yell: [v => say(v, { dur: .85, f: [[0, 1.5], [.12, 2.9], [.85, 1.5]], v: [[0, 'uh'], [.1, 'a'], [.85, 'a']], g: [[0, 0], [.04, 1], [.5, .8], [.85, 0]], vib: [7, .035], rough: .15, h: .08 }), v => say(v, { dur: .7, f: [[0, 2.2], [.2, 2.6], [.7, 1.2]], v: [[0, 'e'], [.2, 'ae'], [.7, 'uh']], g: [[0, 0], [.03, 1], [.4, .7], [.7, 0]], rough: .3, h: .1 })],
    burp: [0, 1, 2].map(k => v => { const a = say(Math.max(.6, v * .8), { dur: .55 + k * .3, f: [[0, .66], [.1, .82], [.55 + k * .3, .5]], v: [[0, 'uh'], [.14, 'a'], [.55 + k * .3, k ? 'o' : 'er']], g: [[0, 0], [.03, 1], [.35 + k * .2, .8], [.55 + k * .3, 0]], rough: 1, h: .3, wide: 1.4 }); for (let i = 0; i < a.length; i++) a[i] *= .7 + .3 * Math.sign(sin(TAU * (23 + 5 * sin(i / 3000)) * i / SR)); return norm(a); }),
    yum: [v => say(v, { dur: .8, f: [[0, 1.1], [.2, 1.5], [.45, 1.15], [.8, .95]], v: [[0, 'm'], [.8, 'm']], g: [[0, 0], [.08, 1], [.32, .45], [.42, 1], [.8, 0]] })],
    yay: [v => say(v, { dur: .8, f: [[0, 1.4], [.25, 2.2], [.8, 1.8]], v: [[0, 'i'], [.18, 'e'], [.5, 'ae'], [.8, 'e']], g: [[0, 0], [.05, 1], [.5, .8], [.8, 0]], vib: [6, .02], h: .06 }), v => say(v, { dur: .75, f: [[0, 1.3], [.3, 2.1], [.75, 1.5]], v: [[0, 'u'], [.2, 'u'], [.75, 'uh']], g: [[0, 0], [.05, 1], [.5, .8], [.75, 0]], h: .1 })],
    ooh: [v => say(v, { dur: .9, f: [[0, 1], [.35, 1.75], [.9, 1.25]], v: [[0, 'u'], [.9, 'u']], g: [[0, 0], [.1, 1], [.6, .8], [.9, 0]], vib: [5, .015], h: .08 }), v => say(v, { dur: .75, f: [[0, 1.5], [.3, 1.9], [.75, 1.1]], v: [[0, 'o'], [.2, 'u'], [.75, 'u']], g: [[0, 0], [.06, 1], [.75, 0]], h: .1 })],
    snore: [v => { const a = say(v, { dur: 1.1, f: .45, v: [[0, 'er'], [1.1, 'uh']], g: [[0, 0], [.4, 1], [1, .7], [1.1, 0]], rough: 1, h: .9, q: .7, wide: 2 }); for (let i = 0; i < a.length; i++) a[i] *= .5 + .5 * Math.sign(sin(TAU * 27 * i / SR)); return norm(a, .6); }]
  };
  // Mumbling along with a speech bubble.
  function babble(v, len, mood) {
    const n = clamp(Math.round(len / 5.5), 2, 9), d = .125, tot = n * d + .25, vs = ['a', 'uh', 'o', 'e', 'u', 'ae', 'er'], V = [], G = [[0, 0]], F = []; for (let i = 0; i < n; i++) { const t = i * d * (.92 + R() * .16), x = vs[Math.floor(R() * vs.length)]; V.push([t, R() < .5 ? 'm' : 'uh'], [t + .045, x]); G.push([t + .012, .15], [t + .05, 1], [t + d * .8, .6]); F.push([t, (1.25 - .35 * i / n) * (1 + (R() - .5) * .35)]); }
    V.push([tot - .05, 'uh']); G.push([tot, 0]); F.push([tot, mood === 'ask' ? 1.7 : .72]); return say(v, { dur: tot, f: F, v: V, g: G, h: .1, rough: .12, peak: .75 });
  }

  // ---- wind -------------------------------------------------------------------------------
  function fart(dur, f, wet = .4, sq = 0) {
    const o = arr(dur), F = pts(f); let p = 0, amp = 1, hole = 0, y1 = 0, y2 = 0, z1 = 0, z2 = 0, c = null, wob = 1, nz = 0;
    for (let i = 0; i < o.length; i++) {
      const t = i / SR, u = t / dur, f0 = F(t) * wob; p += f0 / SR; if (p >= 1) { p -= 1; amp = .55 + .45 * R(); wob = 1 + (R() - .5) * (.16 + wet * .5); hole = R() < wet * .22 * (.3 + u) ? .12 : 1; }
      if (i % 64 === 0) c = [reson(clamp(f0 * 3.1, 180, 900) * (1 + sq), 190), reson(clamp(f0 * 8, 700, 3200), 700)];
      nz = nz * .6 + (R() * 2 - 1) * .4; let x = Math.tanh(4.5 * sin(TAU * p) + 1.6 * sin(TAU * p * 2 + .6) + nz * wet * 2.4) * amp * hole; const a = c[0][0] * x + c[0][1] * y1 + c[0][2] * y2; y2 = y1; y1 = a; const b = c[1][0] * x + c[1][1] * z1 + c[1][2] * z2; z2 = z1; z1 = b; o[i] = (x * .28 + a * .9 + b * .3) * Math.min(1, t * 60) * Math.pow(Math.max(0, 1 - u), .35);
    }
    return norm(o, .9);
  }
  const noiseHit = (dur, f0, f1, bw, dec, body = 0, bf = 90) => { const o = arr(dur); let a = 0, b = 0, c = null, p = 0; for (let i = 0; i < o.length; i++) { const t = i / SR, u = t / dur; if (i % 32 === 0) c = reson(f0 * Math.pow(f1 / f0, u), bw); const y = c[0] * (R() * 2 - 1) + c[1] * a + c[2] * b; b = a; a = y; p += bf * (1 + 1.6 * exp(-t * 28)) / SR; o[i] = y * exp(-t * dec) + body * sin(TAU * p) * exp(-t * dec * .6); } return norm(o, .85, .002); };
  const sweep = (dur, f, g, h = [1], vib) => { const o = arr(dur), F = pts(f), G = pts(g); let p = 0; for (let i = 0; i < o.length; i++) { const t = i / SR; p += F(t) * (vib ? 1 + sin(TAU * vib[0] * t) * vib[1] : 1) / SR; let x = 0; for (let k = 0; k < h.length; k++) x += h[k] * sin(TAU * p * (k + 1)); o[i] = x * G(t); } return norm(o, .8, .003); };
  const seq = (dur, list) => { const o = arr(dur); for (const [buf, at, g] of list) mixIn(o, buf, at, g == null ? 1 : g); return norm(o, .9); };
  const N = m => 440 * Math.pow(2, (m - 69) / 12);

  const SFX = {
    fart: [() => fart(.75, [[0, 95], [.2, 120], [.75, 62]], .45), () => fart(.45, [[0, 150], [.45, 95]], .3), () => fart(1.15, [[0, 70], [.4, 88], [.8, 66], [1.15, 130]], .6), () => fart(.9, [[0, 210], [.35, 160], [.9, 260]], .2, .4), () => fart(1.5, [[0, 58], [.7, 72], [1.5, 44]], .8)],
    squeak: [() => fart(.55, [[0, 330], [.55, 520]], .1, .8), () => fart(.4, [[0, 420], [.4, 300]], .15, .8)],
    megafart: [() => { const o = arr(2.1); mixIn(o, fart(2.1, [[0, 52], [.5, 78], [1.2, 58], [2.1, 38]], .75), 0); mixIn(o, fart(1.6, [[0, 104], [.8, 92], [1.6, 70]], .6), .08, .55); mixIn(o, noiseHit(1.2, 260, 70, 160, 2.6, 1, 48), 0, .8); for (let i = 0; i < o.length; i++) o[i] = Math.tanh(o[i] * 1.8); return norm(o, .98); }],
    rumble: [() => { const o = arr(1.9); let p = 0, q = 0; for (let i = 0; i < o.length; i++) { const t = i / SR; p += (74 + 26 * sin(TAU * 1.3 * t) + 12 * sin(TAU * 3.7 * t)) / SR; q += (128 + 50 * sin(TAU * .9 * t + 1)) / SR; o[i] = (sin(TAU * p) + .5 * sin(TAU * q) + .3 * sin(TAU * p * 2)) * (.45 + .55 * Math.max(0, sin(TAU * (7 + 3 * sin(t * 4)) * t))) * sin(Math.PI * t / 1.9); } for (let k = 0; k < 9; k++) { const f = 150 + R() * 190; mixIn(o, sweep(.07 + R() * .06, [[0, f], [.12, f * 2.2]], [[0, 0], [.02, 1], [.12, 0]]), .2 + R() * 1.4, .5); } return norm(o, .8, .05); }],
    ping: [() => { const o = arr(.62); mixIn(o, sweep(.5, [[0, 190], [.05, 620], [.5, 330]], [[0, 1], [.12, .6], [.5, 0]], [1, .5, .3, .15], [27, .11]), .02, .9); mixIn(o, noiseHit(.09, 2600, 1100, 1500, 42), 0, .9); return norm(o, .8); }],
    stretch: [() => { const o = arr(.7); let p = 0; for (let i = 0; i < o.length; i++) { const t = i / SR, f = 22 + 95 * t; p += f * (1 + .3 * (R() - .5)) / SR; if (p >= 1) p -= 1; o[i] = exp(-p * 9) * sin(TAU * p * (13 + 10 * t)) * sin(Math.PI * t / .7); } return norm(o, .5); }],
    dun: [[38, 45, 50, 53], [38, 44, 50, 56], [37, 44, 49, 52, 61]].map((c, i) => () => { const o = arr(i > 1 ? 2.1 : .7); mixIn(o, DR.k(), 0, 1); for (const n of c) { mixIn(o, INS.tuba(N(n), i > 1 ? 1.7 : .42), 0, .5); if (n > 44) mixIn(o, INS.trumpet(N(n), i > 1 ? 1.6 : .36), .01, .3); } return norm(o, .9); }),
    boing: [() => sweep(.75, [[0, 140], [.06, 330], [.75, 190]], [[0, 1], [.2, .7], [.75, 0]], [1, .45, .22], [15, .3])],
    bounce: [() => sweep(.28, [[0, 170], [.05, 300], [.28, 210]], [[0, 1], [.28, 0]], [1, .4, .15], [22, .18])],
    thud: [() => noiseHit(.5, 210, 70, 190, 11, 1.5, 52), () => noiseHit(.45, 260, 80, 220, 13, 1.4, 60)],
    splat: [() => { const o = noiseHit(.55, 900, 260, 520, 11, .8, 66); for (let k = 0; k < 6; k++) mixIn(o, noiseHit(.06, 700 + R() * 1400, 500, 400, 55), .04 + R() * .26, .35); return norm(o, .9); }],
    slip: [() => { const o = arr(1.0); mixIn(o, sweep(.8, [[0, 1250], [.75, 330]], [[0, 0], [.03, 1], [.6, .8], [.8, 0]], [1, .12], [7, .02]), 0, .9); return norm(o, .6); }],
    whee: [() => sweep(.7, [[0, 330], [.65, 1350]], [[0, 0], [.03, 1], [.55, .8], [.7, 0]], [1, .12], [7, .02])],
    whoosh: [() => { const o = noiseHit(.5, 300, 1800, 500, 1); for (let i = 0; i < o.length; i++) o[i] *= sin(Math.PI * i / o.length); return norm(o, .55); }],
    dice: [() => seq(.75, Array.from({ length: 11 }, (_, i) => [noiseHit(.045, 1500 + R() * 1500, 1200, 500, 70, .4, 420), i * .058 + R() * .02, .5 + R() * .5]))],
    click: [() => noiseHit(.05, 1400, 900, 500, 80, .7, 520)], pop: [() => sweep(.11, [[0, 300], [.09, 900]], [[0, 0], [.01, 1], [.11, 0]], [1, .2])], pick: [() => sweep(.16, [[0, 420], [.07, 780], [.16, 700]], [[0, 0], [.01, 1], [.16, 0]], [1, .3, .1])],
    tick: [() => noiseHit(.04, 2300, 1900, 300, 120, .5, 900)], tock: [() => noiseHit(.05, 1300, 1100, 260, 95, .6, 520)],
    right: [() => seq(.9, [76, 79, 84, 88].map((m, i) => [INS.glock(N(m), .6), i * .065, .8]))], wrong: [() => seq(.75, [[INS.tuba(N(41), .34), 0], [INS.tuba(N(35), .42), .24]])],
    coin: [() => seq(.4, [[INS.glock(N(83), .2), 0], [INS.glock(N(88), .35), .07]])], bad: [() => seq(.5, [[INS.bassoon(N(50), .18), 0], [INS.bassoon(N(44), .3), .15]])],
    sad: [() => { const o = arr(2.35), n = [58, 57, 56]; n.forEach((m, i) => mixIn(o, INS.wah(N(m), .42), i * .42)); mixIn(o, sweep(1.05, [[0, N(55)], [.3, N(55)], [1.05, N(53)]], [[0, 0], [.04, 1], [.6, .8], [1.05, 0]], [1, .7, .5, .34, .2, .1], [5.5, .03]), 1.27, .7); return norm(o, .8); }],
    fanfare: [() => { const o = arr(1.9), S = [[60, 0, .14], [60, .15, .14], [60, .3, .14], [64, .45, .3], [60, .77, .14], [64, .92, .14], [67, 1.07, .75]]; for (const [m, t, d] of S) { mixIn(o, INS.trumpet(N(m + 5), d), t, .55); mixIn(o, INS.trumpet(N(m + 1), d), t, .3); mixIn(o, INS.tuba(N(m - 19), d), t, .5); } return norm(o, .85); }],
    drum: [() => { const o = arr(1.5); for (let t = 0; t < 1.32; t += .036) mixIn(o, DR.s(), t, .18 + t * .3); mixIn(o, DR.y(), 1.32, .8); mixIn(o, DR.k(), 1.32, 1); return norm(o, .8); }],
    count: [() => INS.tuba(N(41), .34)], go: [() => seq(.9, [[INS.tuba(N(53), .7), 0], [INS.trumpet(N(65), .7), 0, .6], [INS.trumpet(N(69), .7), 0, .5]])],
    step: [41, 48, 45, 48, 41, 48, 43, 40, 38, 45, 41, 45, 36, 43, 40, 43].map((m, i) => () => i % 2 ? INS.trombone(N(m), .17) : INS.tuba(N(m), .26)),
    laugh: [() => { const o = arr(2.1); for (let k = 0; k < 7; k++) mixIn(o, VOX.laugh[k % 2](.68 + R() * 1.15), R() * .5, .34); return norm(o, .8); }],
    toot: [() => { const a = INS.tuba(N(34), 1.25); return norm(a, .95); }], scratch: [() => { const o = arr(.55); let p = 0; for (let i = 0; i < o.length; i++) { const t = i / SR, f = 700 + 900 * sin(TAU * 4.2 * t) * (1 - t); p += f / SR; o[i] = (Math.sign(sin(TAU * p)) * .35 + (R() * 2 - 1) * .7 * Math.abs(sin(TAU * p * .5))) * (1 - t / .55); } return norm(o, .6); }],
    gulp: [() => seq(.45, [[sweep(.12, [[0, 260], [.11, 120]], [[0, 0], [.02, 1], [.12, 0]], [1, .3]), 0], [sweep(.13, [[0, 150], [.12, 330]], [[0, 0], [.02, 1], [.13, 0]], [1, .3]), .13]])],
    munch: [() => seq(.8, [0, .22, .45].flatMap(t => [[noiseHit(.09, 2400 + R() * 700, 1200, 900, 34), t], [noiseHit(.07, 1100, 700, 500, 45), t + .07, .7]]))], card: [() => seq(.3, [[noiseHit(.12, 3200, 1500, 1400, 30), 0], [noiseHit(.05, 1500, 1200, 500, 70), .13]])],
    whip: [() => seq(.5, [[(() => { const o = noiseHit(.25, 500, 3500, 600, 2); for (let i = 0; i < o.length; i++) o[i] *= i / o.length; return o; })(), 0, .5], [noiseHit(.12, 3600, 1600, 1700, 32), .24]])],
    cheer: [() => { const o = arr(1.9); for (let k = 0; k < 7; k++) mixIn(o, VOX.yay[k % 2](.7 + R() * 1.1), R() * .35, .35); for (let k = 0; k < 70; k++) mixIn(o, noiseHit(.03, 1300 + R() * 1400, 1100, 900, 90), R() * 1.8, .22); return norm(o, .8); }],
    aww: [() => { const o = arr(1.3); for (let k = 0; k < 6; k++) mixIn(o, say(.7 + R() * 1, { dur: 1.2, f: [[0, 1.5], [1.2, 1]], v: [[0, 'a'], [1.2, 'o']], g: [[0, 0], [.15, 1], [1.2, 0]] }), R() * .1, .3); return norm(o, .7); }], ooh: [() => { const o = arr(1.2); for (let k = 0; k < 6; k++) mixIn(o, say(.7 + R() * 1, { dur: 1.1, f: [[0, 1.1], [.5, 1.7], [1.1, 1.3]], v: [[0, 'u'], [1.1, 'u']], g: [[0, 0], [.2, 1], [1.1, 0]] }), R() * .1, .3); return norm(o, .7); }],
    slap: [() => noiseHit(.16, 1700, 700, 900, 30, .7, 150)], pour: [() => { const o = noiseHit(.5, 700, 900, 380, .1); let p = 0; for (let i = 0; i < o.length; i++) { p += (420 + 160 * sin(i / 700) + 90 * sin(i / 190)) / SR; o[i] = o[i] * .5 + .2 * sin(TAU * p); } return norm(o, .4, .06); }],
    flush: [() => { const o = arr(2.1); let a = 0, b = 0, c = null; for (let i = 0; i < o.length; i++) { const t = i / SR; if (i % 64 === 0) c = reson(900 - 330 * t + 200 * sin(t * 9), 420); const y = c[0] * (R() * 2 - 1) + c[1] * a + c[2] * b; b = a; a = y; o[i] = y * sin(Math.PI * Math.min(1, t / 2.1)) * (1 + .5 * sin(t * 40)); } return norm(o, .6, .06); }], fridge: [() => seq(.6, [[INS.glock(N(72), .4), 0, .5], [noiseHit(.12, 500, 200, 300, 26, .8, 70), 0]])], blow: [() => { const o = noiseHit(.4, 700, 1100, 700, .2); return norm(o, .3, .08); }], burst: [() => seq(.5, [[noiseHit(.3, 2600, 500, 2400, 17, 1, 80), 0], [noiseHit(.2, 1300, 500, 900, 22), .03]])], rip: [() => { const o = arr(.3); let y = 0; for (let i = 0; i < o.length; i++) { y = y * .3 + (R() * 2 - 1) * .7; o[i] = y * (.6 + .4 * Math.sign(sin(TAU * 74 * i / SR))) * sin(Math.PI * i / o.length); } return norm(o, .4); }],
    clang: [() => { const o = arr(.8); [[420, 1], [1130, .7], [1790, .5], [2900, .3]].forEach(([f, g]) => mixIn(o, sweep(.8, f, [[0, 1], [.1, .6], [.8, 0]]), 0, g)); return norm(o, .8); }],
    // 2018 Anna. Everything she does is enormous. The deep ones are overdriven on purpose: a phone cannot play the bottom, but it can play the crackle on top of it.
    boom: [0, 1].map(k => () => { const o = arr(1.7); mixIn(o, sweep(1.6, [[0, 130 - k * 20], [.08, 60], [1.6, 27]], [[0, 1], [.3, .7], [1.6, 0]], [1, .5, .25]), 0, 1); mixIn(o, noiseHit(1.1, 460, 90, 260, 4.2), 0, .9); mixIn(o, noiseHit(.12, 1900, 700, 1200, 34), 0, .5); return norm(hard(o, 2.2), .98); }),
    quake: [() => { const d = 2.6, o = arr(d); let y = 0, p = 0; for (let i = 0; i < o.length; i++) { const t = i / SR; y = y * .975 + (R() * 2 - 1) * .2; p += (34 + 30 * t / d) / SR; o[i] = Math.tanh((y * 2 + sin(TAU * p) * .9) * (1 + .6 * sin(TAU * 11 * t)) * 1.8) * Math.pow(sin(Math.PI * Math.min(1, t / d)), .6); } mixIn(o, bits(2.3, 34, 110, 700, [[0, .3], [1.2, 1], [2.3, 0]]), .1, .5); return norm(o, .95); }],
    crunch: [0, 1, 2].map(k => () => { const o = arr(.95); for (let j = 0; j < 18; j++) mixIn(o, noiseHit(.04 + R() * .05, 1200 + R() * 2800, 600 + R() * 900, 900, 40), Math.pow(R(), 1.5) * .42, .3 + R() * .7); mixIn(o, noiseHit(.5, 320 - k * 40, 90, 240, 8, 1, 62), 0, 1); mixIn(o, SFX.munch[0](), .3, .45); return norm(o, .95); }),
    pluck: [() => { const o = arr(.6); mixIn(o, sweep(.16, [[0, 130], [.13, 640]], [[0, 0], [.02, 1], [.16, 0]], [1, .4]), .12, 1); mixIn(o, fart(.16, [[0, 300], [.16, 520]], .1, .8), 0, .5); return norm(o, .8); }],
    steam: [() => { const o = arr(1.9); mixIn(o, sweep(1.8, [[0, 700], [.5, 1900], [1.8, 2350]], [[0, 0], [.4, .7], [1.4, 1], [1.8, 0]], [1, .3, .12], [9, .012]), 0, .7); const h = noiseHit(1.85, 5200, 6400, 3800, .1); for (let i = 0; i < h.length; i++) h[i] *= sin(Math.PI * i / h.length); mixIn(o, h, 0, .55); return norm(o, .7); }],
    swing: [() => { const o = noiseHit(.5, 200, 1500, 420, .4); for (let i = 0; i < o.length; i++) { const u = i / o.length; o[i] *= u * u * (1 - u) * 6; } return norm(o, .8); }],
    smack: [() => { const o = arr(.95); mixIn(o, noiseHit(.2, 2500, 600, 1600, 22, 1, 110), 0, 1); mixIn(o, sweep(.8, [[0, 180], [.06, 72], [.8, 34]], [[0, 1], [.2, .6], [.8, 0]], [1, .6, .3]), 0, 1); mixIn(o, SFX.clang[0](), 0, .12); return norm(hard(o, 2), .98); }],
    thump: [150, 128].map(f => () => hard(sweep(.42, [[0, f], [.05, f * .56], [.42, f * .36]], [[0, 1], [.12, .7], [.42, 0]], [1, .5, .2]), 1.8)),
    ting: [() => seq(1.2, [[INS.glock(N(96), 1.1), 0], [INS.glock(N(103), 1), .07, .7]])], plop: [() => sweep(.24, [[0, 150], [.18, 760]], [[0, 0], [.02, 1], [.24, 0]], [1, .3])],
    falling: [() => sweep(1.7, [[0, 1500], [1.7, 240]], [[0, 0], [.08, 1], [1.45, .9], [1.7, 0]], [1, .14], [6, .015])], incoming: [() => sweep(.62, [[0, 1750], [.62, 230]], [[0, 0], [.04, 1], [.5, 1], [.62, 0]], [1, .2], [8, .02])],
    timber: [() => { const o = arr(1.5); for (let k = 0; k < 3; k++) mixIn(o, SFX.stretch[0](), k * .26, .7 + k * .15); mixIn(o, sweep(.9, [[0, 900], [.9, 180]], [[0, 0], [.1, 1], [.9, 0]], [1, .2], [7, .03]), .55, .7); return norm(o, .8); }],
    bigburp: [1, 2].map(k => () => { const a = VOX.burp[k](.42), o = arr(a.length / SR + .5); mixIn(o, a, 0, 1); mixIn(o, a, .13, .35); mixIn(o, a, .29, .16); return norm(o, .95); }), hmph: [() => say(.45, { dur: .5, f: [[0, 1.5], [.12, 2.3], [.5, 1.2]], v: [[0, 'm'], [.5, 'm']], g: [[0, 0], [.05, 1], [.2, .35], [.26, 1], [.5, 0]], rough: .5, h: .6 })],
    // Her mustard. First the water that always comes out before anything else does: drip, drip, drip.
    drip: [820, 1040, 690].map(f => () => { const o = arr(.42); mixIn(o, sweep(.085, [[0, f * .5], [.02, f], [.085, f * 2.3]], [[0, 0], [.004, 1], [.04, .55], [.085, 0]], [1, .22]), 0, 1); mixIn(o, sweep(.06, [[0, f * 1.3], [.06, f * 2.7]], [[0, 0], [.004, 1], [.06, 0]], [1, .15]), .1, .4); mixIn(o, sweep(.05, [[0, f * 1.1], [.05, f * 2.1]], [[0, 0], [.004, 1], [.05, 0]]), .19, .16); mixIn(o, noiseHit(.04, 3800, 2600, 1800, 90), 0, .25); return norm(o, .85); }),
    // Then a good shake, and then the mustard: pf, pf, and all of it at once. Any resemblance to other noises is not a coincidence.
    rattle: [() => seq(.62, [0, .13, .26, .39].flatMap((t, i) => [[noiseHit(.1, i % 2 ? 620 : 900, 300, 420, 34, .9, i % 2 ? 150 : 190), t], [noiseHit(.03, 3200, 2200, 1500, 110), t, .3]]))],
    squirt: [[[0, 118], [.16, 84], [.55, 98], [.85, 70], [1.2, 138]], [[0, 92], [.3, 124], [.5, 78], [.9, 102], [1.2, 58]], [[0, 140], [.2, 96], [.7, 84], [.95, 116], [1.2, 190]], [[0, 78], [.4, 64], [.6, 108], [.8, 70], [1.2, 88]]].map((f, k) => () => {
      const o = arr(1.72); [[0, .07, 250], [.1, .06, 300], [.19, .09, 210]].forEach(([t, d, h], i) => { mixIn(o, fart(d, [[0, h], [d, h * .7]], .9), t, .38 + i * .14); mixIn(o, noiseHit(d, 2400, 1500, 1500, 30), t, .16); });
      const m = fart(1.2, f, .6); mixIn(m, fart(1.1, f.map(([t, h]) => [t * .92, h * 2.02]), .4, .35), .03, .3); let p = 0; for (let i = 0; i < m.length; i++) { const u = i / m.length; p += (21 - 13 * u) / SR; m[i] *= .3 + .7 * Math.pow(.5 + .5 * Math.cos(TAU * p), .55); } mixIn(o, m, .3, 1); for (let i = 0; i < 18; i++) mixIn(o, noiseHit(.03 + R() * .03, 900 + R() * 1500, 500, 500, 70), .32 + R() * 1.05, .08 + R() * .12); mixIn(o, k % 2 ? fart(.1, [[0, 180], [.1, 120]], .9) : fart(.17, [[0, 280], [.17, 560]], .1, .8), 1.53, .5); return norm(hard(o, 1.5), .97); }),
    pft: [() => { const o = arr(.3); mixIn(o, fart(.13, [[0, 240], [.13, 340]], .6, .6), 0, 1); mixIn(o, fart(.05, [[0, 330], [.05, 420]], .3, .8), .2, .5); return norm(o, .8); }],
    // Her party: the horn that says it has started, and what is left of the mirror.
    airhorn: [() => { const o = arr(1.55), toot = d => { const a = arr(d); for (const f of [392, 494, 587]) mixIn(a, sweep(d, [[0, f * .88], [.025, f], [d * .78, f], [d, f * .8]], [[0, 0], [.01, 1], [d * .82, .95], [d, 0]], [1, .9, .8, .65, .5, .4, .3, .22, .15]), 0, .4); return hard(a, 2.6); }; for (const [t, d] of [[0, .13], [.17, .13], [.34, .13], [.51, .9]]) mixIn(o, toot(d), t, .8); return norm(o, .75); }],
    glass: [() => { const o = arr(1.7); mixIn(o, noiseHit(.4, 5600, 2600, 3900, 11, .6, 150), 0, 1); mixIn(o, noiseHit(.16, 2600, 1500, 1800, 26), .05, .6); for (let i = 0; i < 30; i++) { const f = 2100 + R() * 5000, t = Math.pow(R(), 1.5) * 1.15; mixIn(o, bars(f, .22 + R() * .25, [[1, 1, 15], [1.47, .5, 24]]), t, .42 * (1 - t * .6)); } return norm(o, .9); }],
    crickets: [() => { const o = arr(1.6); for (const at of [0, .5, 1]) for (let k = 0; k < 4; k++) mixIn(o, sweep(.045, 4300, [[0, 0], [.008, 1], [.045, 0]], [1, .2]), at + k * .062, .5); return norm(o, .3); }]
  };
  const hard = (a, k) => { for (let i = 0; i < a.length; i++) a[i] = Math.tanh(a[i] * k); return a; };   // turn it up until it breaks

  // ---- the band ------------------------------------------------------------------------------------
  // Add up harmonics; amp(h, t, hz) says how loud each one is.
  function additive(f, dur, H, amp, o = {}) {
    const n = Math.ceil(dur * SR), out = new Float32Array(n), ph = new Float64Array(H + 1), g = new Float32Array(H + 1), a = o.a || .02, rel = Math.min(.06, dur * .3); let fr = f;
    for (let i = 0; i < n; i++) { const t = i / SR; if (i % 32 === 0) { fr = f * (1 - (o.scoop || 0) * exp(-t * 34)) * (1 + (o.vib ? sin(TAU * o.vib[0] * t) * o.vib[1] * clamp((t - .12) * 4) : 0)); for (let h = 1; h <= H; h++) g[h] = h * fr < SR * .46 ? amp(h, t, h * fr) : 0; } let x = 0; for (let h = 1; h <= H; h++) { ph[h] += h * fr / SR; if (g[h]) x += g[h] * sin(TAU * ph[h]); } out[i] = (x + (o.noise ? (R() * 2 - 1) * o.noise * (1 + 6 * exp(-t * 50)) : 0)) * Math.min(1, t / a, (dur - t) / rel) * (o.dec ? exp(-t * o.dec) : 1); }
    return norm(out, .85, .002);
  }
  const bump = (x, c, w) => exp(-(((x - c) / w) ** 2));
  function string(f, dur, damp = .5, bright = .5) { const n = Math.ceil(dur * SR), out = new Float32Array(n), L = Math.max(2, Math.floor(SR / f)), b = new Float32Array(L); let l = 0; for (let i = 0; i < L; i++) { l = l * (1 - bright) + (R() * 2 - 1) * bright; b[i] = l; } let p = 0, y = 0; for (let i = 0; i < n; i++) { const v = b[p], w = b[(p + 1) % L]; y = v; b[p] = (v * (1 - damp * .5) + w * damp * .5) * (1 - .0025 - damp * .003); p = (p + 1) % L; out[i] = y; } return norm(out, .85, .003); }
  const bars = (f, dur, P) => { const o = arr(dur); for (const [r, g, d] of P) { if (f * r > SR * .46) continue; const w = TAU * f * r / SR; for (let i = 0; i < o.length; i++) o[i] += g * sin(w * i) * exp(-i / SR * d); } return norm(o, .8, .001); };
  const INS = {
    tuba: (f, d = 1) => additive(f, d, 12, (h, t) => Math.pow(h, -.35) * exp(-h * (.2 + .34 * (1 - exp(-t * 5)))), { a: .025, scoop: .1, noise: .012 }),
    trombone: (f, d = 1) => additive(f, d, 13, (h, t) => Math.pow(h, -.2) * exp(-h * (.18 + .16 * (1 - exp(-t * 6)))), { a: .025, scoop: .08, vib: [5, .008], noise: .008 }),
    trumpet: (f, d = 1) => additive(f, d, 14, (h, t) => Math.pow(h, -.1) * exp(-h * (.2 + .12 * exp(-t * 20))), { a: .014, scoop: .05, vib: [5.5, .008] }),
    wah: (f, d = 1) => additive(f, d, 14, (h, t, z) => (.15 + bump(z, 420 + 1250 * Math.min(1, t * 7) * exp(-t * 2.2), 520)) * Math.pow(h, -.35), { a: .02, vib: [5.5, .014], scoop: .05 }),
    bassoon: (f, d = 1) => additive(f, d, 16, (h, t, z) => (.12 + bump(z, 480, 260) + .4 * bump(z, 1220, 340)) * Math.pow(h, -.3), { a: .018, scoop: .03, noise: .006 }),
    clar: (f, d = 1) => additive(f, d, 11, h => (h % 2 ? 1 : .09) * exp(-h * .24), { a: .018, vib: [5, .006], scoop: .03 }),
    kazoo: (f, d = 1) => additive(f, d, 20, (h, t, z) => (.25 + bump(z, 1100, 650) + .6 * bump(z, 2600, 600)) * Math.pow(h, -.25) * (.85 + .3 * R()), { a: .012, vib: [6.5, .02], scoop: .09, noise: .03 }),
    acc: (f, d = 1) => { const a = additive(f * 1.004, d, 9, h => Math.pow(h, -.9), { a: .03 }), b = additive(f * .9965, d, 9, h => Math.pow(h, -.8) * (h % 2 ? 1 : .6), { a: .03 }); for (let i = 0; i < a.length; i++) a[i] = (a[i] + b[i]) * .5; return a; },
    whistle: (f, d = 1) => additive(f, d, 2, h => h < 2 ? 1 : .06, { a: .035, vib: [5.6, .013], scoop: .05, noise: .035 }), flute: (f, d = 1) => additive(f, d, 5, h => [0, 1, .35, .12, .05, .02][h], { a: .02, vib: [5, .008], noise: .03 }),
    bom: (f, d = 1) => norm(voice({ dur: d, f: [[0, f * .97], [.05, f], [d, f * .99]], v: [[0, 'm'], [.03, 'uh'], [.09, 'o'], [d, 'm']], g: [[0, 0], [.02, 1], [d * .5, .6], [d, 0]], size: .9 }), .85), la: (f, d = 1) => norm(voice({ dur: d, f, v: [[0, 'u'], [.05, 'a'], [d, 'a']], g: [[0, 0], [.03, 1], [d * .8, .8], [d, 0]], vib: [5.4, .018], size: 1, h: .05 }), .85),
    choir: (f, d = 1) => { const a = arr(d); for (const k of [.994, 1, 1.007]) mixIn(a, voice({ dur: d, f: f * k, v: [[0, 'o'], [d, 'a']], g: [[0, 0], [.06, 1], [d * .85, .9], [d, 0]], vib: [5 + k, .014], size: .92 + (k - 1) * 4, h: .08 }), 0, 1); return norm(a, .85); },
    organ: (f, d = 1) => { const a = additive(f, d, 16, h => [0, 1, .85, .3, .62, .1, .26, .06, .42, .04, .05, .03, .13, .02, .02, .02, .18][h], { a: .012, noise: .006 }), b = additive(f * 1.0035, d, 8, h => [0, .5, .4, .1, .3, .03, .1, .02, .16][h], { a: .02 }); for (let i = 0; i < a.length; i++) a[i] += b[i] * .7; return norm(a, .85, .002); },
    pluck: (f, d = .9) => string(f, d, .45, .55), banjo: (f, d = .7) => string(f, d, .2, .95), twang: (f, d = 1.4) => string(f, d, .12, .8), pizz: (f, d = .4) => string(f, d, .95, .4),
    xylo: (f, d = .35) => bars(f, d, [[1, 1, 13], [3, .45, 24], [6.1, .2, 40]]), marimba: (f, d = .5) => bars(f, d, [[1, 1, 9], [3.95, .3, 26], [9.6, .1, 50]]), glock: (f, d = 1) => bars(f, d, [[1, 1, 4.5], [2.76, .5, 7], [5.4, .25, 12], [8.9, .1, 20]]), celesta: (f, d = .8) => bars(f, d, [[1, 1, 5], [4, .22, 12]])
  };
  const DR = {
    k: () => sweep(.26, [[0, 160], [.04, 72], [.26, 44]], [[0, 1], [.08, .8], [.26, 0]]), s: () => noiseHit(.2, 2100, 1500, 1900, 20, .5, 190), h: () => { const o = noiseHit(.05, 8200, 8200, 2600, 75); return norm(o, .5); }, o: () => { const o = noiseHit(.24, 8000, 7600, 2600, 13); return norm(o, .45); }, c: () => seq(.22, [0, .012, .026].map(t => [noiseHit(.17, 1500, 1200, 900, 26), t])),
    w: () => bars(1050, .09, [[1, 1, 48], [2.6, .4, 70]]), W: () => bars(700, .1, [[1, 1, 42], [2.6, .4, 70]]), b: () => bars(560, .26, [[1, 1, 15], [1.48, .8, 18], [3.1, .25, 40]]), t: () => { const o = sweep(.7, [[0, 118], [.05, 74], [.7, 56]], [[0, 1], [.15, .65], [.7, 0]], [1, .35]); mixIn(o, noiseHit(.1, 700, 300, 500, 40), 0, .5); return norm(o, .95); },
    y: () => { const o = noiseHit(1.3, 6200, 5200, 3800, 3.4); return norm(o, .55); }, j: () => { const o = arr(.16); for (const f of [6300, 7450, 8900, 10100]) for (let i = 0; i < o.length; i++) o[i] += sin(TAU * f * i / SR) * exp(-i / SR * 26); return norm(o, .35); }, q: () => { const o = noiseHit(.12, 7200, 9000, 1800, 26); return norm(o, .45); }, x: () => SFX.whip[0](), r: () => noiseHit(.05, 1900, 1700, 420, 75, .7, 480), f: () => fart(.17, [[0, 118], [.17, 82]], .3), F: () => fart(.34, [[0, 82], [.34, 60]], .5), m: () => sweep(.22, [[0, 330], [.22, 210]], [[0, 1], [.22, 0]], [1, .3])
  };
  const GAIN = { tuba: .62, trombone: .4, trumpet: .3, wah: .42, bassoon: .5, clar: .3, kazoo: .34, acc: .24, whistle: .3, flute: .3, bom: .6, la: .36, choir: .4, organ: .3, pluck: .42, banjo: .36, twang: .42, pizz: .5, xylo: .36, marimba: .46, glock: .2, celesta: .3, k: .7, s: .3, h: .16, o: .16, c: .34, w: .3, W: .32, b: .2, t: .8, y: .3, j: .3, q: .22, x: .3, r: .28, f: .5, F: .55, m: .4 };

  // ---- playing things -----------------------------------------------------------------------------------
  function buffer(key, make) { let b = cache.get(key); if (b) return b; const a = make(); b = ac.createBuffer(1, a.length, SR); b.copyToChannel ? b.copyToChannel(a, 0) : b.getChannelData(0).set(a); cache.set(key, b); return b; }
  function fire(b, out, g, when = 0, rate = 1, dur = 0, pan = 0) {
    const s = ac.createBufferSource(), n = ac.createGain(); s.buffer = b; s.playbackRate.value = rate; const t = Math.max(ac.currentTime, when); n.gain.setValueAtTime(g, t); if (dur && dur < b.duration / rate) { n.gain.setValueAtTime(g, t + Math.max(.01, dur - .03)); n.gain.linearRampToValueAtTime(0, t + dur + .03); }
    s.connect(n); let last = n; if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); n.connect(p); last = p; } last.connect(out); s.start(t); if (dur && dur < b.duration / rate) s.stop(t + dur + .05); live++; s.onended = () => { live--; last.disconnect(); if (last !== n) n.disconnect(); }; return n;
  }
  const ok = () => ac && ac.state === 'running' && !document.hidden;
  let lastAt = {};
  // o: v volume, r speed, pan, gap = do not repeat within this many ms
  function sfx(name, o = {}) { if (!ok() || !on.sfx || live > 34) return; const l = SFX[name]; if (!l) return; const t = performance.now(); if (t - (lastAt[name] || 0) < (o.gap == null ? 45 : o.gap)) return; lastAt[name] = t; const i = o.i == null ? Math.floor(R() * l.length) : o.i % l.length; fire(buffer('s' + name + i, l[i]), bus.sfx, (o.v == null ? .6 : o.v), o.at ? ac.currentTime + o.at : 0, (o.r || 1) * (o.exact ? 1 : .96 + R() * .08), 0, o.pan || 0); }
  function vox(kind, char, o = {}) { if (!ok() || !on.sfx || live > 26) return; const l = VOX[kind]; if (!l) return; const v = (People.byId[char] || {}).voice || 1, i = Math.floor(R() * l.length); fire(buffer('v' + kind + i + ':' + v, () => l[i](v)), bus.sfx, o.v == null ? .5 : o.v, 0, .94 + R() * .12, 0, o.pan || 0); }
  function talk(char, text, o = {}) { if (!ok() || !on.sfx) return; const v = (People.byId[char] || {}).voice || 1, a = babble(v, text.length, /\?$/.test(text) ? 'ask' : ''), b = ac.createBuffer(1, a.length, SR); b.getChannelData(0).set(a); fire(b, bus.sfx, o.v == null ? .3 : o.v, 0, 1, 0, o.pan || 0); return a.length / SR; }
  /* One breath. secs = how long the chest takes to go up or down, so that you hear what you see. Everybody has a favourite way of
     nearly dying (wind: [in, out] in people.js), with a few of the others thrown in. lead = the one we are listening to. */
  let wind = []; const LONG = [.95, 1.2], SHORT = [.52, .66], fitting = {};
  const gust = (v, out, i, long) => ['w' + out + i + long + ':' + v, () => (out ? OUT : IN)[i](v, (long ? LONG : SHORT)[out])];
  function breathe(char, out, k, pan, secs, lead) {
    if (!ok() || !on.sfx || !on.breath) return; const t = ac.currentTime; wind = wind.filter(x => x > t); if (wind.length > (lead ? 4 : 2)) return; const p = People.byId[char] || {}, v = p.voice || 1; out = out ? 1 : 0; if (fitting[char] > t) return;
    const long = secs > (out ? .86 : .7) ? 1 : 0, len = (long ? LONG : SHORT)[out]; let i = R() < .6 && p.wind ? p.wind[out] : Math.floor(R() * 5), g = gust(v, out, i, long); if (!cache.has(g[0]) && R() < .7) { const l = [0, 1, 2, 3, 4].map(j => gust(v, out, j, long)).filter(x => cache.has(x[0])); if (l.length > 1) g = l[Math.floor(R() * l.length)]; }
    const rate = clamp(len / Math.max(.2, secs * 1.04), .82, 1.28), n = len / rate; wind.push(t + n * .85); fire(buffer(...g), bus.breath, k * (out ? 1 : .82), 0, rate * (.97 + R() * .06), 0, pan || 0); if (k * vol.breath > .3) duck(clamp(1.1 - k * vol.breath * .66, .45, .9), n * .8);
  }
  // A funny turn: 'cough', 'last' (surely this is the last one) or 'pant'.
  function fit(char, kind, k, pan) { const f = FITS[kind]; if (!f || !ok() || !on.sfx || !on.breath) return; const v = (People.byId[char] || {}).voice || 1; fitting[char] = ac.currentTime + f.secs; fire(buffer('f' + kind + ':' + v, () => f.make(v)), bus.breath, k, 0, .97 + R() * .06, 0, pan || 0); if (k > .4) duck(vol.breath > .9 ? .55 : .8, f.secs * .8); }
  /* Real words, from js/clips.js, which is fetched as soon as there is any sound. 'shane' (I! HATE! SHANE!) and 'fat' (YOU'RE! SO! FAT!) are a whole crowd with one clear
     voice in front, and the words land at CHANT seconds. The rest is one person: SAYS = which voice they have for a calm remark and how fast to play it, then the same
     for the tiny voice of the close-up (the bigger they are, the tinier it is). NOI = when its second half starts. */
  const CHANT = [0, .52, 1.14], SAYS = { king: [0, .92, 2, 1.12], santa: [0, .9, 1, 1.25], gordo: [0, 1, 0, 1.15], chonk: [1, .92, 3, 1.3], derek: [1, .97, 1, 1.12], baz: [1, 1, 0, 1.06], kev: [1, 1.06, 2, 1], terry: [1, 1.1, 3, 1.14], roxy: [2, 1, 1, 1], nana: [2, .93, 3, 1.02], pud: [3, 1.05, 0, 1], bruce: [3, 1.2, 2, 1.2] }, NOI = [.49, .49, .47, .53], clips = {}; let fetched = 0, turnOf = 0;
  const said = (kind, char) => { const s = SAYS[char] || SAYS.baz; return kind === 'hoinoi' ? { i: s[2], r: s[3], noi: NOI[s[2]] / s[3] } : { i: s[0], r: s[1] }; };
  function clipsIn() {
    if (!ac || fetched) return; fetched = 1; const go = () => { for (const k in Clips) Clips[k].forEach((b, i) => { const s = atob(b), a = new Uint8Array(s.length); for (let j = 0; j < s.length; j++) a[j] = s.charCodeAt(j); try { const p = ac.decodeAudioData(a.buffer, x => { clips[k + i] = x; }, () => {}); if (p && p.catch) p.catch(() => {}); } catch (e) { /* the made-up voices will do */ } }); };
    if (window.Clips) return go(); const s = document.createElement('script'); s.src = 'js/clips.js' + Bank.V; s.onload = go; s.onerror = () => { fetched = 0; }; document.head.appendChild(s);
  }
  function clip(kind, char, o = {}) { if (!ok() || !on.sfx) return false; const q = said(kind, char), b = clips[kind + q.i]; if (!b) return false; fire(b, bus.sfx, o.v == null ? .8 : o.v, ac.currentTime + .03, q.r * (o.r || 1), 0, o.pan || 0); return true; }
  function crowd(kind, v) { if (!ok() || !on.sfx) return false; const b = clips[kind + turnOf++ % 2] || clips[kind + 0] || clips[kind + 1]; if (!b) return false; fire(b, bus.sfx, v, ac.currentTime + .13, 1, 0, 0); return true; }
  /* 2018 Anna's recordings (js/anna-voice.js) are only fetched when somebody gets near her. Each one is [sound, mouth]: the mouth is a row of digits, 25 a second, for how wide it is open. */
  let called = 0; const yells = {}, mouths = {}, ends = {}; function annaIn() {
    if (!ac || called) return; called = 1; const go = () => { for (const k in AnnaVoice) { const [b, m] = AnnaVoice[k], s = atob(b), a = new Uint8Array(s.length); mouths[k] = [...m].map(n => n / 9); let end = m.length - 1; while (end > 0 && m[end] < 2) end--; ends[k] = (end + 3) / 25; for (let j = 0; j < s.length; j++) a[j] = s.charCodeAt(j); try { const p = ac.decodeAudioData(a.buffer, x => { yells[k] = x; }, () => {}); if (p && p.catch) p.catch(() => {}); } catch (e) { /* she can still roar */ } } };
    if (window.AnnaVoice) return go(); const s = document.createElement('script'); s.src = 'js/anna-voice.js' + Bank.V; s.onload = go; s.onerror = () => { called = 0; }; document.head.appendChild(s);
  }
  // She screams something. Says how long that takes, in seconds (not counting the echo). No recording (yet)? Then it is a roar with the rhythm of the words.
  function scream(key, text, v = .62) {
    if (!ok() || !on.sfx) return 0; annaIn(); let b = yells[key]; if (!b) { const a = hard(babble(.45, text.length * 1.4, ''), 3); b = ac.createBuffer(1, a.length, SR); b.getChannelData(0).set(norm(a, .95)); } hush(); const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = v; s.connect(g); g.connect(bus.sfx); s.start(); shout = { s, g }; duck(.4, b.duration * .9); return yells[key] ? Math.min(b.duration, ends[key]) : b.duration;
  }
  let shout = null; function hush() { const x = shout; shout = null; if (x) try { x.g.gain.setTargetAtTime(0, ac.currentTime, .035); x.s.stop(ac.currentTime + .25); } catch (e) { /* she had finished anyway */ } }   // one thing at a time, even for her
  const lips = key => yells[key] ? mouths[key] : null;
  // The band plays quieter for a moment.
  // Nothing is ever allowed to crackle: everything below three quarters goes straight through, anything louder is squashed softly instead of being cut off.
  function cushion(from) { if (!ac.createWaveShaper) { const g = ac.createGain(); g.gain.value = 2; from.connect(g); return g; } const w = ac.createWaveShaper(), n = 2049, c = new Float32Array(n); for (let i = 0; i < n; i++) { const x = (i / (n - 1) * 2 - 1) * 2, a = Math.abs(x); c[i] = a < .75 ? x : Math.sign(x) * (.75 + .23 * Math.tanh((a - .75) / .23)); } w.curve = c; from.connect(w); return w; }
  function duck(to, secs) { const g = ac && bus.duck && bus.duck.gain, t = g && ac.currentTime; if (!g) return; g.cancelScheduledValues(t); g.setTargetAtTime(to, t, .05); g.setTargetAtTime(1, t + Math.max(.12, secs), .22); }
  // Get somebody's noises ready before they are needed, a bit at a time, so that nothing stutters.
  const want = []; function warm(char) { const v = (People.byId[char] || {}).voice || 1, w = (People.byId[char] || {}).wind || [0, 0]; for (const long of [1, 0]) for (const i of [w, [0, 1], [2, 3], [4, 0], [1, 2], [3, 4]]) for (const out of [0, 1]) { const g = gust(v, out, i[out], long); if (!cache.has(g[0]) && !want.some(x => x[0] === g[0])) want.push(g); } for (const k in FITS) { const g = ['f' + k + ':' + v, () => FITS[k].make(v)]; if (!cache.has(g[0]) && !want.some(x => x[0] === g[0])) want.push(g); } }

  // ---- unlocking: browsers only allow sound after a tap ------------------------------------------------------
  function unlock() {
    if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { ac = new C({ latencyHint: 'interactive' }); } catch (e) { try { ac = new C(); } catch (e2) { return; } } try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* not supported */ } master = ac.createDynamicsCompressor(); master.threshold.value = -12; master.ratio.value = 6; master.attack.value = .004; master.release.value = .16; const g = ac.createGain(); g.gain.value = .46; master.connect(g); cushion(g).connect(ac.destination); bus.duck = ac.createGain(); bus.duck.connect(master); for (const k of ['music', 'sfx', 'breath']) { bus[k] = ac.createGain(); bus[k].gain.value = on[k] ? vol[k] : 0; bus[k].connect(k === 'music' ? bus.duck : k === 'breath' ? bus.sfx : master); } setInterval(pump, 70); }
    if (ac.state !== 'running') ac.resume().catch(() => {}); setTimeout(clipsIn, 600); const s = ac.createBufferSource(); s.buffer = ac.createBuffer(1, 1, 22050); s.connect(ac.destination); s.start(0);
  }
  // Breathing has three settings: 0 off, 1 soft, 2 loud.
  function set(k, v) { on[k] = !!v; if (k === 'breath' && v) vol.breath = +v > 1 ? 1 : .45; if (bus[k]) bus[k].gain.setTargetAtTime(v ? vol[k] : 0, ac.currentTime, .05); }
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend().catch(() => {}); else ac.resume().catch(() => {}); });

  // ---- the conductor ---------------------------------------------------------------------------------------------
  const M = { cur: null, want: null, speed: 1, duck: 1 };
  const PC = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const midi = s => { let n = PC[s[0]], i = 1; while (s[i] === '#' || s[i] === 'b') { n += s[i] === '#' ? 1 : -1; i++; } return n + 12 * (+s.slice(i) + 1); };
  const Q = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], o: [0, 3, 6, 9], '+': [0, 4, 8], 6: [0, 4, 7, 9], M7: [0, 4, 7, 11] };
  const chord = s => { const m = /^([A-G])([#b]?)(.*)$/.exec(s); return { r: (PC[m[1].toLowerCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? 11 : 0)) % 12, q: Q[m[3]] || Q[''] }; };
  /* A track is written like a tiny score. mel: note names, "-" holds the last note, "." rests; bars split by |. One token = one step.
     Bass and off-beat chords are worked out from the chord names. */
  function compile(t) {
    const ev = [], per = t.per || 8, ch = t.ch.trim().split(/\s+/), bars = t.bars || Math.max(ch.length, ...t.mel.map(m => m.n.split('|').length)), add = (s, inst, m, d, v = 1) => ev.push({ s, i: inst, m, d, v });
    for (const m of t.mel) m.n.split('|').forEach((b, k) => { const w = b.trim().split(/\s+/); let L = null; w.forEach((x, i) => { const s = k * per + i * per / w.length, st = per / w.length; if (x === '-') { if (L) L.d += st; } else if (x === '.' || !x) L = null; else { L = { s, i: m.i, m: midi(x) + (m.o || 0) * 12, d: st * (m.stac || 1), v: m.v || 1 }; ev.push(L); if (m.also) ev.push(L2(L, m)); } }); });
    function L2(e, m) { return Object.assign(Object.create(null), { s: e.s, i: m.also, m: e.m + (m.ao == null ? -12 : m.ao), get d() { return e.d; }, v: e.v * (m.av || .7) }); }
    for (let k = 0; k < bars; k++) {
      const cs = ch[k % ch.length].split('/').map(chord); cs.forEach((c, z) => {
        const a = k * per + z * per / cs.length, len = per / cs.length, B = t.bass || 'oom', I = t.bi || 'tuba', lo = c.r > 4 ? 24 + c.r : 36 + c.r, fi = lo - 5 + (c.q[2] === 6 ? -1 : c.q[2] === 8 ? 1 : 0), top = m => { let x = 48 + (c.r + m) % 12; while (x < 52) x += 12; return x + (t.co || 0) * 12; }, stab = (s, d = 1, v = .8) => { if (t.comp !== 0) for (const m of c.q.slice(0, 3)) add(s, t.comp || 'acc', top(m), d, v * .8); };
        const pat = (l, f) => l.forEach(([s, ...x]) => { if (s < len) f(a + s, ...x); });
        if (B === 'oom') pat([[0, 0], [per / 2, 1]], (s, k5) => { add(s, I, k5 ? fi : lo, per / 4 * .9); stab(s + per / 4, per / 8 * .9); });
        else if (B === 'polka') pat([0, 2, 4, 6].map((x, i) => [x * per / 8, i % 2]), (s, k5) => { add(s, I, k5 ? fi : lo, per / 8 * .9); stab(s + per / 8, per / 8 * .7); });
        else if (B === 'waltz') { add(a, I, k % 2 ? fi : lo, per / 3 * .8); stab(a + per / 3, per / 6); stab(a + per * 2 / 3, per / 6); }
        else if (B === 'walk') pat([[0, 0], [per / 4, 1], [per / 2, 2], [per * 3 / 4, 3]], (s, x) => add(s, I, lo + [0, c.q[1], c.q[2], c.q[3] === 10 ? 10 : 9][x] - (lo > 40 && x > 1 ? 12 : 0), per / 4 * .85));
        else if (B === 'cha') { pat([[0, 0], [3 * per / 8, 1], [4 * per / 8, 0], [6 * per / 8, 1]], (s, k5) => add(s, I, k5 ? fi : lo, per / 8 * .9)); pat([[2 * per / 8], [5 * per / 8], [6 * per / 8]], s => stab(s, per / 10)); }
        else if (B === 'tango') { pat([[0, 0], [3 * per / 8, 1], [4 * per / 8, 1], [6 * per / 8, 0]], (s, k5) => add(s, I, k5 ? fi : lo, per / 8 * .8)); pat([[2 * per / 8], [6 * per / 8]], s => stab(s, per / 12)); }
        else if (B === 'gallop') { for (let s = 0; s < len; s += per / 4) { add(a + s, I, (s / (per / 4)) % 2 ? fi : lo, per / 8 * .8); stab(a + s + per / 8, per / 16, .6); stab(a + s + per * 3 / 16, per / 16, .8); } }
        else if (B === 'sneak') pat([[0, 0], [per / 4, 1], [per / 2, 0], [per * 3 / 4, 1]], (s, k5) => add(s, I, k5 ? fi : lo, per / 8 * .6));
        else if (B === 'drone') { for (let s = 0; s < len; s += per / 2) add(a + s, I, lo, per / 2 * .95); }
        else if (B === 'riff') t.riff.split(/\s+/).forEach((x, i, w) => { if (x !== '.') add(a + i * len / w.length, I, lo + (+x), len / w.length * .9); });
      });
      if (t.dr) for (const d in t.dr) { const v = t.dr[d].split('|'), p = v[k % v.length].replace(/\s/g, ''); for (let i = 0; i < p.length; i++) if (p[i] !== '.') add(k * per + i * per / p.length, d, 0, 1, p[i] === 'x' ? 1 : p[i] === 'X' ? 1.25 : .5); }
    }
    ev.sort((x, y) => x.s - y.s); return { ev, len: bars * per, per };
  }
  function note(e, tr, tempo) { // which recording to use, and how fast to play it
    if (DR[e.i]) return { key: 'd' + e.i, make: DR[e.i], rate: 1 }; const m = e.m + tr, base = Math.round(m / 4) * 4, long = e.d * tempo > .62 ? 1.9 : .75; return { key: `i${e.i}${base}${long}`, make: () => INS[e.i](N(base), long), rate: Math.pow(2, (m - base) / 12) };
  }
  /* Start a piece. It fades over whatever was playing. Each time the key, speed and lead instrument change a bit. */
  function play(name, o = {}) {
    M.want = name; if (!name) { fadeOut(M.cur); M.cur = null; return; } if (M.cur && M.cur.name === name && !o.again) { M.cur.rate = M.cur.base * (o.speed || 1); return; } if (!ac) return;
    const t = Tunes[name]; if (!t) return; const [c, lead] = arrange(t), tr = t.tr ? U.rand.pick(t.tr) : U.rand.pick([-3, -2, 0, 0, 1, 2]), base = .97 + R() * .07; fadeOut(M.cur); const g = ac.createGain(); g.gain.value = 0; g.connect(bus.music);
    const P = M.cur = { name, c, lead, tr, g, i: 0, pos: 0, loop: 0, at: 0, base, rate: (o.speed || 1) * base, step: 60 / t.bpm / (t.div || 2), sw: t.swing || 0, jobs: [], later: [], t, once: o.once, vol: t.vol || 1 }; P.jobs = missing(P, c);
  }
  // Pick who plays the tune this time round.
  function arrange(t, not) { const T = Object.assign({}, t); let l = null; if (t.leads) { const pool = t.leads.filter(x => x !== not); l = U.rand.pick(pool.length ? pool : t.leads); T.mel = t.mel.map((m, i) => i ? m : Object.assign({}, m, { i: l })); } return [compile(T), l]; }
  function missing(p, c) { const seen = new Set(), out = []; for (const e of c.ev) { const n = note(e, p.tr, p.step); if (!seen.has(n.key) && !cache.has(n.key)) { seen.add(n.key); out.push(n); } } return out; }
  function fadeOut(p, s = .3) { if (!p) return; const g = p.g.gain, t = ac.currentTime; p.dead = 1; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + s); setTimeout(() => p.g.disconnect(), s * 1000 + 2500); }
  function pump() {
    const p = M.cur; if (!ok()) return; if (want.length && (!p || !p.jobs.length)) { const w = want.shift(); if (!cache.has(w[0])) buffer(...w); } if (!p) return; if (!on.music) { p.at = 0; return; } const t0 = performance.now(); while (p.jobs.length && performance.now() - t0 < 14) { const n = p.jobs.shift(); buffer(n.key, n.make); } if (p.jobs.length) return; if (p.later.length) { const n = p.later.shift(); buffer(n.key, n.make); }
    const now = ac.currentTime; if (!p.at || p.at < now - .6) { p.at = now + .06; p.i = 0; p.g.gain.cancelScheduledValues(now); p.g.gain.setValueAtTime(0, now); p.g.gain.linearRampToValueAtTime(p.vol, now + .25); p.pos = 0; }
    const half = p.sw ? 2 : 0; for (let guard = 0; guard < 400; guard++) {
      const e = p.c.ev[p.i]; if (!e) { if (p.once) { M.cur = null; p.dead = 1; return; } p.at += (p.c.len - p.pos) * p.step / p.rate; p.pos = 0; p.i = 0; p.loop++; if (p.next && !p.later.length) { p.c = p.next; p.next = null; } if (!p.next && p.t.leads && p.t.leads.length > 1) { const [c, l] = arrange(p.t, p.lead); p.next = c; p.lead = l; p.later = missing(p, c); } if (p.at > now + .4) return; continue; }
      const t = p.at + (e.s - p.pos) * p.step / p.rate; if (t > now + .32) return; const off = half && Math.round(e.s) === e.s && e.s % 2 === 1 ? p.sw * p.step / p.rate : 0; p.at = t; p.pos = e.s; p.i++; const n = note(e, p.tr, p.step); fire(buffer(n.key, n.make), p.g, GAIN[e.i] * e.v * M.duck * (.94 + R() * .1), t + off, n.rate, DR[e.i] ? 0 : Math.max(.05, e.d * p.step / p.rate));
    }
  }
  const speed = k => { if (M.cur) M.cur.rate = M.cur.base * k; };
  // Which beat of the music is it now? For whoever wants to dance to it. Nothing if there is no music.
  const beat = () => { const p = M.cur; return p && p.at && on.music && ok() ? (p.pos - (p.at - ac.currentTime) * p.rate / p.step) / (p.t.div || 2) : null; };
  const Tunes = {};
  return { unlock, sfx, vox, talk, breathe, fit, warm, clip, crowd, clipsIn, annaIn, scream, hush, lips, said, CHANT, FITS, duck, beat, play, stop: (s) => { fadeOut(M.cur, s); M.cur = null; M.want = null; }, speed, set, on, get puff() { return !on.breath ? 0 : vol.breath > .9 ? 2 : 1; }, Tunes, get playing() { return M.cur && M.cur.name; }, get want() { return M.want; }, get ready() { return !!ac && ac.state === 'running'; }, _: { SFX, VOX, IN, OUT, LONG, SHORT, INS, DR, GAIN, compile, note, babble, SR, midi, mixIn, norm, arr } };
})();
