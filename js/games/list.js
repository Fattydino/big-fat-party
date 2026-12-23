/* The mini-game menu: names, instructions and how good the computer players are at each one. The games themselves are in js/games/. */
const MiniList = (() => {
  // bot(random, skill 0..1, seed) gives a computer player's result.
  // A bot's result: skill 0..1 blended with luck. lo = hopeless, hi = superhuman.
  const mix = (lo, hi, wob = .16, pow = 1) => (r, s) => { const k = U.clamp(Math.pow(s, pow) + (r() + r() - 1) * wob * 2.4, 0, 1.08); return lo + (hi - lo) * k; };
  const int = f => (r, s) => ({ score: Math.round(f(r, s)) });
  const jerky = f => (r, s) => { const q = f(r, s), v = typeof q === 'number' ? q : q.score, a = r() * 6; return { score: v, curve: k => U.clamp(k + Math.sin(k * 14 + a) * .05 * k * (1 - k) * 4) }; };
  // How big a belly gets before the buttons go, three goes: one early, one middling, one late, in any order.
  const POPS = seed => { const r = U.rng((seed || 1) + 77); return r.shuffle([r.range(56, 68), r.range(70, 84), r.range(86, 99)]); };
  return {
    sumo: { name: 'Sumo Belly Bump', touch: 'Tap anywhere, use two thumbs!', secs: 14, kind: 'tap', view: '3d', how: 'Tap as fast as you can to shove everyone else out of the ring!', keys: 'Tap anywhere, or hammer the space bar', unit: 'shoves', bot: jerky(int(mix(38, 128, .1))) },
    race: { name: 'Waddle Dash', touch: 'Tap left, right, left, right', secs: 16, kind: 'tap', view: '3d', how: 'Left, right, left, right! Swap sides every step or you trip over your belly.', keys: 'Tap left and right, or use the arrow keys', unit: 'metres', bot: jerky(int(mix(34, 112, .1))) },
    fridge: { name: 'Midnight Fridge Raid', touch: 'Hold to sneak, let go to freeze', secs: 26, kind: 'nerve', view: '3d', how: 'Hold to tiptoe to the fridge. Let go when the light comes on, or Mum sends you back!', keys: 'Hold the screen or the space bar', unit: '%', bot: (r, s) => { const v = U.lerp(34, 132, Math.pow(s, .8)) + (r() - .5) * 36; return { score: Math.round(U.clamp(v, 8, 138)), curve: k => U.clamp(k * 1.25) }; } },
    bounce: { name: 'Pancake Bounce', touch: 'Tap as you land', secs: 20, kind: 'timing', view: '3d', how: 'Tap the moment you hit the pancake. Perfect timing sends you into orbit.', keys: 'Tap, or press space, as you land', unit: 'm high', bot: jerky(int(mix(14, 92, .14, 1.15))) },
    pop: { limits: POPS, name: 'Button Popper', touch: 'Hold… then let go!', secs: 24, kind: 'nerve', view: '3d', how: 'Hold to breathe in. Your belly swells. Let go before your buttons burst! Three goes.', keys: 'Hold the screen or the space bar, then let go', unit: 'points', bot: (r, s, seed) => Math.round(POPS(seed).reduce((a, l) => a + (r.chance(U.lerp(.3, .02, s)) ? 0 : l * U.clamp(U.lerp(.55, .95, s) + (r() + r() - 1) * .16, .2, .99)), 0)) },
    rain: { name: "It's Raining Food", touch: 'Drag your finger', secs: 24, kind: 'move', how: 'Slide left and right. Catch the junk food, dodge the vegetables.', keys: 'Drag your finger, move the mouse, or use the arrow keys', unit: 'points', bot: jerky(int(mix(12, 42, .13))) },
    rocket: { name: 'Fart Rocket', touch: 'Tap to fart', secs: 26, kind: 'timing', how: 'Tap to let one rip and fly through the gaps. Grab the burgers!', keys: 'Tap, or press space, to fart', unit: 'points', bot: jerky(int(mix(4, 33, .16, 1.1))) },
    stack: { name: 'Burger Tower', touch: 'Tap to drop', secs: 26, kind: 'timing', how: 'Tap to drop each layer. Whatever hangs over the edge gets eaten.', keys: 'Tap, or press space, to drop', unit: 'points', bot: jerky(int(mix(6, 40, .15))) },
    whack: { name: 'Whack-a-Veg', touch: 'Tap the veg', secs: 20, kind: 'reflex', how: 'Splat the vegetables before they are eaten by accident. Do not hit the junk food!', keys: 'Tap them, or use keys 1 to 9', unit: 'points', bot: jerky(int(mix(18, 42, .13))) },
    pie: { name: 'Pie Face', touch: 'Tap your rivals', secs: 20, kind: 'reflex', how: 'Splat your rivals with pies as they pop up. Do not hit yourself!', keys: 'Tap them, or use keys 1 to 9', unit: 'points', bot: jerky(int(mix(20, 50, .13))) },
    roll: { name: 'Loo Roll Rampage', touch: 'Swipe down, down, down!', secs: 14, kind: 'swipe', how: 'Emergency! Swipe down as fast as you can to unroll the whole thing.', keys: 'Swipe down, scroll, or hammer the down arrow', unit: 'metres', bot: jerky(int(mix(18, 90, .1))) },
    memory: { name: 'Takeaway Order', touch: 'Watch, then tap', secs: 34, kind: 'memory', how: 'Watch the order, then tap it back in the same order. It gets longer!', keys: 'Tap the food, or use keys 1 to 4', unit: 'points', bot: jerky(int(mix(3, 34, .16))) },
    grab: { name: 'Grab the Kebab', touch: 'Tap when you see the kebab', secs: 26, kind: 'reflex', how: 'Wait... wait... and SLAP the kebab the moment it appears. Do not slap the salad!', keys: 'Tap, or press space', unit: 'points', bot: int(mix(90, 430, .14)) },
    pour: { name: 'Gravy Boat', touch: 'Hold to pour, let go at the line', secs: 26, kind: 'timing', how: 'Hold to pour the gravy, let go at the line. The closer the better.', keys: 'Hold the screen or the space bar, then let go', unit: 'points', bot: int(mix(230, 490, .12)) },
    hold: { name: 'Hold It In!', touch: 'Tap to clench', secs: 18, kind: 'nerve', how: 'The toilet is miles away. Keep the needle in the green by tapping. Not too much!', keys: 'Tap, or press space, to clench', unit: '%', bot: jerky(int(mix(22, 96, .13))) },
    words: { name: 'Eat Your Words', touch: 'Type a word, then OK', secs: 34, kind: 'type', how: 'Type a real word that contains the letters on the plate. As many as you can!', keys: 'Type and press Enter', unit: 'points', bot: jerky(int(mix(8, 110, .12, 1.25))) },
    sums: { name: 'Split the Bill', touch: 'Tap the answer', secs: 24, kind: 'brain', how: 'Quick sums. Tap the right answer. Wrong ones cost you a second.', keys: 'Tap, or use keys 1 to 4', unit: 'points', bot: jerky(int(mix(2, 19, .14))) },
    odd: { name: 'Odd Bun Out', touch: 'Tap the odd one out', secs: 24, kind: 'reflex', how: 'One of these snacks is not like the others. Find it, tap it, next!', keys: 'Tap the odd one out', unit: 'points', bot: jerky(int(mix(4, 25, .14))) }
  };
})();
if (typeof module !== 'undefined') module.exports = MiniList;
