/* The songbook. Originals, plus out-of-copyright classics rearranged for tuba, kazoo and fart.
   n: one bar between each |. Letters are notes, - holds, . is silence. */
(() => {
  const T = Sound.Tunes;

  // ---- lobby --------------------------------------------------------
  T.lobby = { bpm: 122, div: 2, per: 8, swing: .3, bass: 'oom', comp: 'acc', leads: ['clar', 'trombone', 'wah', 'kazoo'],
    ch: 'C C F C A7 D7 G7 C F F#o C A7 D7 D7 G7 G7',
    mel: [{ i: 'clar', n: `g4 - e4 - c4 - e4 - | g4 g#4 a4 - g4 - - - | a4 - f4 - c5 - a4 - | g4 - - - . . g4 g#4 | a4 - a4 g4 e4 - c#4 - | d4 - f#4 - a4 - - - | g4 a4 b4 d5 f5 - d5 b4 | c5 - . c5 c5 - . -
      | c5 - a4 - f4 - a4 - | c5 - - a4 c5 - - - | g4 - e4 - c5 - g4 - | e5 - - - c#5 - a4 - | d5 - d5 - c5 - a4 - | f#4 - a4 - d5 - - - | b4 - b4 a4 g4 - f4 - | e4 - d4 - g4 - - -` },
      { i: 'xylo', v: .7, n: `. . . . . . . . | . . . . . . e5 g5 | . . . . . . . . | . . e5 g5 c6 - . . | . . . . . . . . | . . . . . . d5 f#5 | . . . . . . . . | . . . g5 c6 - . . | . . . . . . . . | . . . . . . d#5 f#5 | . . . . . . . . | . . . . . . c#5 e5 | . . . . . . . . | . . . . . . f#5 a5 | . . . . . . . . | . . . . b5 a5 g5 f5` }],
    dr: { k: 'x...x...', s: '..x...x.|..x...xx', h: 'x.x.x.x.', F: '........|........|........|....X...' } };

  // The Blue Danube (Johann Strauss II, 1866)
  T.danube = { bpm: 168, div: 1, per: 3, bass: 'waltz', comp: 'acc', leads: ['wah', 'bassoon', 'clar', 'la'], bi: 'tuba',
    ch: 'C C C C C C G7 G7 G7 G7 G7 G7 G7 G7 C C C C C C C C F F Dm Dm F F#o C C A7 A7 G7 G7 C C'.trim(),
    mel: [{ i: 'wah', n: `c4 e4 g4 | g4 - - | . . . | . . c4 | c4 e4 g4 | g4 - - | . . . | . . b3 | b3 d4 a4 | a4 - - | . . . | . . b3 | b3 d4 a4 | a4 - - | . . . | . . c4 | c4 e4 g4 | c5 - - | . . . | . . c4 | c4 e4 g4 | c5 - - | . . . | . . d4 | d4 f4 a4 | a4 - - | - f#4 g4 | e5 - - | c5 - e4 | e4 - d4 | a4 - g4 | c4 - - | . . . | . . . | . . . | . . c4` },
      { i: 'xylo', n: `. . . | . g5 g5 | . e5 e5 | . . . | . . . | . g5 g5 | . f5 f5 | . . . | . . . | . a5 a5 | . f5 f5 | . . . | . . . | . a5 a5 | . e5 e5 | . . . | . . . | . c6 c6 | . g5 g5 | . . . | . . . | . c6 c6 | . a5 a5 | . . . | . . . | . . . | . . . | . . . | . . . | . . . | . . . | . e5 g5 | c6 - - | . . . | c5 - . | . . .` }],
    dr: { k: 'x..', h: '.xx', F: '...|...|...|...|...|...|...|x..' } };
  T.danube.ch = 'C C C C C C G7 G7 G7 G7 G7 G7 G7 G7 C C C C C C C C F F Dm Dm C C C G7 G7 C C C G7 C';

  // ---- out on the board -------------------------------------------------
  T.waddle = { bpm: 104, div: 2, per: 8, bass: 'oom', comp: 'pizz', bi: 'pizz', leads: ['tuba'],
    ch: 'C C F C C Am D7/G7 C F Fm C A7 D7 G7 C G7',
    mel: [{ i: 'tuba', v: 1.25, n: `c3 . e3 . g3 . e3 . | c3 . b2 . c3 . . . | f3 . a3 . g3 . f3 . | e3 . d#3 . e3 . . . | c3 . e3 . g3 . e3 . | a2 . c3 . e3 . . . | d3 . f#3 . g3 . b2 . | c3 . g2 . c3 . . .
      | f3 - - c3 f3 . a3 . | g#3 - - f3 c3 . . . | g3 - - e3 g3 . c4 . | a3 . g3 . e3 . c#3 . | d3 . d3 . f#3 . a3 . | g3 . f3 . e3 . d3 . | c3 . e3 . g3 . c4 . | g3 . f3 . d3 . b2 .` },
      { i: 'flute', o: 1, n: `. . . . . . . . | . . . . . g4 e4 c4 | . . . . . . . . | . . . . . c5 g4 e4 | . . . . . . . . | . . . . . a4 c5 a4 | . . . . . . . . | . . . . . g4 . c5 | . . . . . . . . | . . . . . g#4 c5 g#4 | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . e4 g4 c5 | . . . . . . . .` }],
    dr: { k: 'x...x...', W: '..x...x.|..x...xx', f: '........|........|........|......x.' } };

  T.polka = { bpm: 126, div: 2, per: 8, bass: 'polka', comp: 'acc', leads: ['kazoo', 'clar', 'trumpet', 'whistle'],
    ch: 'C C G7 G7 C F G7 C F C G7 C F C D7 G7',
    mel: [{ i: 'kazoo', n: `e5 - e5 d#5 e5 - g5 - | e5 - c5 - g4 - - - | d5 - d5 c#5 d5 - f5 - | d5 - b4 - g4 - - - | e5 - e5 d#5 e5 - g5 - | a5 - f5 - c5 - a5 - | g5 f5 e5 d5 b4 - d5 - | c5 - e5 - c5 - . -
      | a5 - - g#5 a5 - f5 - | g5 - - f#5 g5 - e5 - | f5 - - e5 f5 - d5 - | e5 - g5 - c5 - - - | a5 - - g#5 a5 - f5 - | g5 - c6 - g5 - e5 - | d5 - f#5 - a5 - c6 - | b5 - g5 - . g4 a4 b4` },
      { i: 'xylo', v: .6, o: 1, n: `. . . . . . . . | . . . . . c5 e5 g5 | . . . . . . . . | . . . . . b4 d5 g5 | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . c5 g4 c5 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . g4 c5 e5 g5 | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . . .` }],
    dr: { k: 'x.x.x.x.', s: '.x.x.x.x|.x.x.xxx', y: 'x.......|........|........|........|........|........|........|........' } };

  // La Cucaracha (traditional)
  T.cucaracha = { bpm: 138, div: 2, per: 8, bass: 'cha', comp: 'pluck', leads: ['trumpet', 'kazoo', 'wah'], bi: 'tuba',
    ch: 'F F F F F F C7 C7 C7 C7 C7 C7 C7 C7 F F',
    mel: [{ i: 'trumpet', also: 'trumpet', ao: -5, av: .5, n: `f4 - - - a4 - - - | . . . c4 c4 c4 f4 - | - - a4 - - - - - | . . . . . . . . | f4 - f4 e4 e4 d4 d4 - | c4 - - - - - - - | . . . c4 c4 c4 e4 - | - - g4 - - - - - | . . . c4 c4 c4 e4 - | - - g4 - - - - - | c5 - d5 c5 a#4 a4 g4 - | - - - - . . . . | c5 - d5 c5 a#4 a4 g4 - | - - - - . . . . | f4 - - - - - . . | . . . c4 c4 c4 . .` },
      { i: 'marimba', v: .6, n: `. . c5 a4 . . . . | . . . . . . . . | . . . . c5 d5 c5 a4 | . . c5 . a4 . f4 . | . . . . . . . . | . . e4 g4 a#4 . g4 . | . . . . . . . . | . . . . a#4 c5 a#4 g4 | . . . . . . . . | . . . . a#4 c5 a#4 g4 | . . . . . . . . | . . e4 g4 a#4 c5 e5 g5 | . . . . . . . . | . . e4 g4 a#4 c5 e5 g5 | f5 . c5 . a4 . f4 . | . . . . . . . .` }],
    dr: { k: 'x...x...', w: 'x..x..x.|..x.x...', q: 'x.xxx.xx', c: '........|......x.' } };

  T.funk = { bpm: 100, div: 4, per: 16, bass: 'riff', bi: 'tuba', comp: 0, riff: '0 . . 0 . . 3 . 5 . 6 . 7 . 10 .', leads: ['wah', 'kazoo'],
    ch: 'Cm Cm Cm Cm Fm Fm Cm Cm',
    mel: [{ i: 'wah', n: `. . . . c5 - . a#4 . . c5 . . . . . | . . . . d#5 - . c5 . . a#4 . g4 - . . | . . . . c5 - . a#4 . . c5 . d#5 - f5 - | f#5 - f5 d#5 - c5 . a#4 c5 - - - . . . . | . . . . f5 - . d#5 . . f5 . . . . . | . . . . g#5 - . f5 . . d#5 . c5 - . . | . . g4 . a#4 . c5 . . . d#5 . . . c5 . | f#5 f5 d#5 c5 a#4 . g4 . c5 - - - . . . .` },
      { i: 'clar', v: .5, n: `. . g4 . . . . . . . g4 . . g4 . . | . . g4 . . . . . . . g4 . . g4 . . | . . g4 . . . . . . . g4 . . g4 . . | . . g4 . . . . . . . g4 . . g4 . . | . . c5 . . . . . . . c5 . . c5 . . | . . c5 . . . . . . . c5 . . c5 . . | . . g4 . . . . . . . g4 . . g4 . . | . . g4 . . . . . . . . . . . . .` }],
    dr: { k: 'x.....x.x.....x.|x.....x.x..x..x.', s: '....x.......x...|....x.......x..x', h: 'x.xxx.xxx.xxx.xx', b: 'x...x...x...x...', f: '................|..............x.' } };

  T.tiptoe = { bpm: 96, div: 2, per: 8, bass: 'sneak', bi: 'pizz', comp: 0, leads: ['bassoon', 'clar', 'marimba'],
    ch: 'Dm Dm Gm A7 Dm A# Gm/A7 Dm Gm Dm A7 Dm Gm Dm E7 A7',
    mel: [{ i: 'bassoon', o: -1, v: 1.2, n: `d5 . . f5 . . a5 . | g#5 . a5 . . . . . | g5 . . a#5 . . d6 . | c#6 . a5 . . . . . | d6 . . a5 . . f5 . | a#5 . a5 . g#5 . a5 . | g5 . f5 . e5 . c#5 . | d5 . . . d4 . . .
      | g5 - f#5 - g5 - a#5 . | a5 - g#5 - a5 - f5 . | e5 . c#5 . e5 . g5 . | f5 . . e5 d5 . . . | g5 - f#5 - g5 - d6 . | d6 - c#6 - d6 - a5 . | g#5 . b5 . e6 . d6 . | c#6 . . . . . a5 .` },
      { i: 'celesta', v: .8, n: `. . . . . . . . | . . . . a5 g#5 a5 . | . . . . . . . . | . . . . e5 d#5 e5 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . a5 . . . d6 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . a5 g#5 a5 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . . a5 g5 e5 c#5 .` }],
    dr: { r: 'x...x...|x...x.x.', k: '........|......x.', h: '..x...x.' } };

  T.disco = { bpm: 116, div: 4, per: 16, bass: 'riff', bi: 'tuba', comp: 0, riff: '0 . 12 . 0 . 12 . 0 . 12 . 0 . 12 .', leads: ['kazoo', 'trumpet', 'la'],
    ch: 'Am F C G Am F G E7',
    mel: [{ i: 'kazoo', n: `a4 . a4 c5 . . e5 . d5 . c5 . a4 . . . | c5 . c5 a4 . . f4 . a4 - - - . . . . | g4 . g4 c5 . . e5 . g5 . e5 . c5 . . . | d5 . b4 . g4 . b4 . d5 - - - . . . . | a4 . a4 c5 . . e5 . d5 . c5 . a4 . . . | c5 . f5 . e5 . d5 . c5 - - - . . . . | b4 . b4 . d5 . . g5 . . f5 . d5 . . . | e5 . e5 . g#5 . . b5 . . e5 . . . . .` },
      { i: 'xylo', v: .55, n: `e5 . a5 . e5 . a5 . e5 . a5 . e5 . a5 . | f5 . a5 . f5 . a5 . f5 . a5 . f5 . a5 . | e5 . g5 . e5 . g5 . e5 . g5 . e5 . g5 . | d5 . g5 . d5 . g5 . d5 . g5 . d5 . g5 . | e5 . a5 . e5 . a5 . e5 . a5 . e5 . a5 . | f5 . a5 . f5 . a5 . f5 . a5 . f5 . a5 . | d5 . g5 . d5 . g5 . d5 . g5 . d5 . g5 . | e5 . g#5 . e5 . g#5 . b5 . g#5 . e5 . d5 .` }],
    dr: { k: 'x...x...x...x...', o: '..x...x...x...x.', c: '....x.......x...', q: 'x.xxx.xxx.xxx.xx', F: '................|................|................|............X...' } };

  // Jingle Bells (James Pierpont, 1857) and Deck the Halls (traditional)
  T.jingle = { bpm: 152, div: 2, per: 8, bass: 'polka', comp: 'acc', leads: ['kazoo', 'wah', 'xylo', 'tuba'], tr: [-2, 0, 2],
    ch: 'C C C C F C D7 G7 C C C C F C G7 C',
    mel: [{ i: 'kazoo', n: `e4 - e4 - e4 - - - | e4 - e4 - e4 - - - | e4 - g4 - c4 - - d4 | e4 - - - - - - - | f4 - f4 - f4 - - f4 | f4 - e4 - e4 - e4 e4 | e4 - d4 - d4 - e4 - | d4 - - - g4 - - - | e4 - e4 - e4 - - - | e4 - e4 - e4 - - - | e4 - g4 - c4 - - d4 | e4 - - - - - - - | f4 - f4 - f4 - - f4 | f4 - e4 - e4 - e4 e4 | g4 - g4 - f4 - d4 - | c4 - - - - - - -` },
      { i: 'glock', v: .6, o: 1, n: `. . . . . g4 e4 g4 | . . . . . g4 e4 g4 | . . . . . . . . | . . c5 g4 e4 g4 c5 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . b4 a4 g4 a4 b4 . | . . . . . g4 e4 g4 | . . . . . g4 e4 g4 | . . . . . . . . | . . c5 g4 e4 g4 c5 . | . . . . . . . . | . . . . . . . . | . . . . . . . . | . . c5 g4 c5 . . .` }],
    dr: { j: 'x.x.x.x.|x.x.x.xx', k: 'x...x...', s: '..x...x.', F: '........|........|........|........|........|........|........|......X.' } };
  T.deck = { bpm: 144, div: 2, per: 8, bass: 'oom', comp: 'acc', leads: ['trumpet', 'kazoo', 'clar'], tr: [-3, -1, 0, 2],
    ch: 'C C G7/C G7/C C C G7/C G7/C G7 C/G7 C/D7 G C C F/C C',
    mel: [{ i: 'trumpet', n: `g4 - - f4 e4 - d4 - | c4 - d4 - e4 - c4 - | d4 e4 f4 d4 e4 - - d4 | c4 - b3 - c4 - - - | g4 - - f4 e4 - d4 - | c4 - d4 - e4 - c4 - | d4 e4 f4 d4 e4 - - d4 | c4 - b3 - c4 - - - | d4 - - e4 f4 - d4 - | e4 - - f4 g4 - d4 - | e4 f#4 g4 - a4 b4 c5 - | b4 - a4 - g4 - - - | g4 - - f4 e4 - d4 - | c4 - d4 - e4 - c4 - | a4 a4 a4 a4 g4 - - f4 | e4 - d4 - c4 - - -` }],
    dr: { j: 'x.x.x.x.', k: 'x...x...', s: '..x...x.|..x...xx', f: '........|........|........|......x.' } };

  T.space = { bpm: 110, div: 2, per: 8, bass: 'drone', bi: 'tuba', comp: 0, leads: ['whistle', 'choir', 'celesta'],
    ch: 'Em C Am B7 Em C F#o B7',
    mel: [{ i: 'whistle', n: `e5 - - b4 e5 - g5 - | f#5 - e5 - g5 - - - | a5 - - g5 f#5 - e5 - | d#5 - f#5 - b4 - - - | e5 - - b4 e5 - g5 - | b5 - a5 - g5 - e5 - | c6 - - b5 a5 - f#5 - | b5 - - - - - . .` }, { i: 'marimba', v: .7, n: `e4 . b4 . g4 . b4 . | c4 . g4 . e4 . g4 . | a4 . e4 . c5 . e4 . | b4 . f#4 . d#5 . f#4 . | e4 . b4 . g4 . b4 . | c4 . g4 . e4 . g4 . | f#4 . c5 . a4 . c5 . | b4 . f#4 . a4 . d#5 .` }],
    dr: { k: 'x..x..x.', h: '..x...x.', W: '....x...|....x..x', f: '........|........|........|.......x' } };

  // ---- quizzes ----------------------------------------------------------------
  // The Entertainer (Scott Joplin, 1902)
  T.entertainer = { bpm: 78, div: 4, per: 8, bass: 'oom', comp: 'banjo', bi: 'tuba', leads: ['clar', 'xylo', 'kazoo', 'wah'],
    ch: 'C C C/G7 C C C D7 G7 C C C/G7 C C C C/G7 C',
    mel: [{ i: 'clar', n: `e4 c5 - e4 c5 - e4 c5 | - - - - - c5 d5 d#5 | e5 c5 d5 e5 - b4 d5 - | c5 - - - - - d4 d#4 | e4 c5 - e4 c5 - e4 c5 | - - - - - - a4 g4 | f#4 a4 c5 e5 - d5 c5 a4 | d5 - - - - - d4 d#4 | e4 c5 - e4 c5 - e4 c5 | - - - - - c5 d5 d#5 | e5 c5 d5 e5 - b4 d5 - | c5 - - - - - c5 d5 | e5 c5 d5 e5 - c5 d5 c5 | e5 c5 d5 e5 - c5 d5 c5 | e5 c5 d5 e5 - b4 d5 - | c5 - - - - - d4 d#4` }],
    dr: { W: 'x...x...', w: '..x...x.' } };

  T.think = { bpm: 92, div: 2, per: 8, bass: 'sneak', bi: 'pizz', comp: 0, leads: ['bassoon', 'clar', 'wah'],
    ch: 'Am G#o G D7 F E7 Am E7', mel: [{ i: 'bassoon', o: -1, v: 1.1, n: `. . e5 . a5 . . . | . . d5 . g#5 . . . | . . d5 . g5 . . . | . . c5 . f#5 . . . | . . a5 . c6 . a5 . | . . g#5 . b5 . g#5 . | a5 . . e5 . . c5 . | b4 . . . e5 . . .` }, { i: 'celesta', v: .7, n: `a4 c5 e5 c5 a4 c5 e5 c5 | g#4 b4 d5 b4 g#4 b4 d5 b4 | g4 b4 d5 b4 g4 b4 d5 b4 | f#4 a4 c5 a4 f#4 a4 c5 a4 | f4 a4 c5 a4 f4 a4 c5 a4 | e4 g#4 b4 g#4 e4 g#4 b4 g#4 | a4 c5 e5 c5 a4 c5 e5 c5 | g#4 b4 e5 b4 g#4 b4 d5 b4` }],
    dr: { w: 'x.x.x.x.', W: '.x.x.x.x' } };

  // Fur Elise (Beethoven, 1810), as he never intended
  T.elise = { bpm: 134, div: 2, per: 6, bass: 'waltz', comp: 'pizz', bi: 'tuba', leads: ['kazoo', 'wah', 'bassoon', 'la'],
    ch: 'Am Am E7 Am Am Am E7 Am C G Am E7 Am Am E7 Am'.trim(),
    mel: [{ i: 'kazoo', n: `e5 d#5 e5 d#5 e5 b4 | d5 c5 a4 - . . | . c4 e4 a4 b4 - | . e4 g#4 b4 c5 - | . e4 e5 d#5 e5 d#5 | e5 b4 d5 c5 a4 - | . c4 e4 a4 b4 - | . e4 c5 b4 a4 - | . b4 c5 d5 e5 - | - g4 f5 e5 d5 - | - f4 e5 d5 c5 - | - e4 d5 c5 b4 - | . e4 e5 - . e5 | e6 - . d#5 e5 d#5 | e5 d#5 e5 b4 d5 c5 | a4 - . . . .` }], dr: { W: 'x.....', w: '..x.x.' } };
  T.elise.ch = 'Am Am Am E7 Am Am Am E7 Am C G7 Am E7 E7 E7 Am'; T.elise.mel[0].n = `. e5 d#5 e5 d#5 e5 | b4 d5 c5 a4 - . | . c4 e4 a4 b4 - | . e4 g#4 b4 c5 - | . e4 e5 d#5 e5 d#5 | e5 b4 d5 c5 a4 - | . c4 e4 a4 b4 - | . e4 c5 b4 a4 - | . b4 c5 d5 e5 - | . g4 f5 e5 d5 - | . f4 e5 d5 c5 - | . e4 d5 c5 b4 - | . e4 e5 . . e5 | e6 . . d#5 e5 . | . d#5 e5 b4 d5 c5 | a4 - - . . .`;

  // ---- food fight (duel) ---------------------------------------------------------
  T.duel = { bpm: 112, div: 2, per: 8, bass: 'gallop', comp: 'twang', bi: 'tuba', leads: ['whistle', 'whistle', 'kazoo'], tr: [-2, 0, 1],
    ch: 'Dm Dm C C A# F A7 Dm Gm Dm A# F Gm Dm A7 A7',
    mel: [{ i: 'whistle', o: 0, n: `a4 d5 - - - - e5 f5 | e5 - d5 - a4 - - - | g4 c5 - - - - d5 e5 | d5 - c5 - g4 - - - | f4 a#4 - - - - c5 d5 | c5 - a4 - f4 - - - | e4 a4 - - c#5 - e5 - | d5 - - - - - . . | d5 g5 - - - - a5 a#5 | a5 - g5 f5 d5 - - - | d5 f5 - - - - g5 a5 | a5 - - - f5 - c5 - | d5 g5 - - f5 - e5 - | f5 - e5 - d5 - - - | c#5 - e5 - a5 - g5 - | e5 - - - . . . .` }],
    dr: { t: 'x.......|x.....x.', x: '........|........|........|......x.', w: 'x.xxx.xx' } };

  // ---- mini-games -------------------------------------------------------------------
  // Can-Can (Offenbach, 1858)
  T.cancan = { bpm: 150, div: 2, per: 8, bass: 'polka', comp: 'acc', leads: ['kazoo', 'trumpet', 'xylo', 'clar'],
    ch: 'C C G7 G7 G7 G7/C C G7 C C G7 G7 G7 G7/C C/G7 C',
    mel: [{ i: 'kazoo', n: `c5 - - - d5 f5 e5 d5 | g5 - g5 - g5 a5 e5 f5 | d5 - d5 - d5 f5 e5 d5 | c5 c6 b5 a5 g5 f5 e5 d5 | c5 - - - d5 f5 e5 d5 | g5 - g5 - g5 a5 e5 f5 | d5 - d5 - d5 f5 e5 d5 | c5 g5 d5 e5 c5 - . .
      | a5 - f5 - c5 f5 a5 c6 | a5 - f5 - c5 - - - | g5 - e5 - c5 e5 g5 c6 | g5 - e5 - c5 - - - | f5 d5 b4 d5 g5 f5 d5 b4 | d5 f5 g5 a5 b5 a5 g5 f5 | e5 g5 c6 g5 e5 g5 c6 e6 | c6 - g5 - c5 - . .` }],
    dr: { k: 'x.x.x.x.', s: '.x.x.x.x|.x.xxxxx', y: 'x.......|........|........|........' } };
  T.cancan.ch = 'C/G7 G7 G7 C/G7 C/G7 G7 G7 C F F C C G7 G7 C C';

  // Rondo alla Turca (Mozart, 1783)
  T.turca = { bpm: 124, div: 4, per: 8, bass: 'polka', comp: 'pluck', bi: 'tuba', leads: ['xylo', 'kazoo', 'clar'], tr: [-2, 0, 2],
    ch: 'Am Am E7 Am Am/E7 E7 Em Em C C G7 C C G7 E7 E7',
    mel: [{ i: 'xylo', n: `. . . . b4 a4 g#4 a4 | c5 - . . d5 c5 b4 c5 | e5 - . . f5 e5 d#5 e5 | b5 a5 g#5 a5 b5 a5 g#5 a5 | c6 - - - a5 - c6 - | b5 - a5 - g5 - a5 - | b5 - a5 - g5 - a5 - | b5 - a5 - g5 - f#5 - | e5 - - - e5 - f5 - | g5 - g5 - a5 g5 f5 e5 | d5 - - - e5 - f5 - | g5 - g5 - a5 g5 f5 e5 | d5 - - - c5 - d5 - | e5 - e5 - f5 e5 d5 c5 | b4 - - - c5 - d5 - | e5 - e5 - f5 e5 d#5 e5` }],
    dr: { k: 'x...x...', s: '..x...x.|..x.x.xx', q: 'x.x.x.x.', y: '........|x.......|........|........' } };
  T.turca.ch = 'E7 Am Am Am Am G Em B7 Em/C C G7 C G7/Am Am E7 Am';

  // Flight of the Bumblebee (Rimsky-Korsakov, 1900)
  T.bee = { bpm: 132, div: 4, per: 16, bass: 'polka', comp: 'pizz', bi: 'tuba', leads: ['clar', 'kazoo', 'xylo'], tr: [-2, 0, 1],
    ch: 'Am Am Am Am Dm Am Dm E7', mel: [{ i: 'clar', n: `e6 d#6 d6 c#6 d6 c#6 c6 b5 c6 b5 a#5 a5 g#5 g5 f#5 f5 | e5 d#5 d5 c#5 d5 c#5 c5 b4 c5 b4 a#4 a4 g#4 g4 f#4 f4 | e4 f4 f#4 g4 g#4 a4 a#4 b4 c5 b4 a#4 a4 g#4 a4 a#4 b4 | c5 c#5 d5 d#5 e5 d#5 d5 c#5 c5 c#5 d5 d#5 e5 f5 e5 d#5 | d5 c#5 d5 d#5 e5 f5 e5 d#5 d5 c#5 d5 d#5 e5 f5 f#5 g5 | a5 g#5 g5 f#5 f5 e5 d#5 d5 c5 b4 a#4 a4 b4 c5 d5 d#5 | f5 e5 d#5 d5 f5 e5 d#5 d5 f5 e5 d#5 d5 c#5 d5 d#5 e5 | f5 f#5 g5 g#5 a5 a#5 b5 c6 b5 a#5 a5 g#5 b5 c6 c#6 d6` }],
    dr: { k: 'x...x...x...x...', s: '..x...x...x...x.', h: 'xxxxxxxxxxxxxxxx' } };

  // In the Hall of the Mountain King (Grieg, 1875)
  T.king = { bpm: 116, div: 2, per: 8, bass: 'sneak', bi: 'pizz', comp: 0, leads: ['bassoon', 'tuba'], tr: [-2, -1, 0],
    ch: 'Am B7/A# Am C Am B7/A# Am C E E E E E E E E7',
    mel: [{ i: 'bassoon', o: -1, v: 1.25, n: `a4 b4 c5 d5 e5 c5 e5 - | d#5 b4 d#5 - d5 a#4 d5 - | a4 b4 c5 d5 e5 c5 e5 a5 | g5 e5 c5 e5 g5 - - - | a4 b4 c5 d5 e5 c5 e5 - | d#5 b4 d#5 - d5 a#4 d5 - | a4 b4 c5 d5 e5 c5 e5 a5 | g5 e5 c5 e5 g5 - - - | e5 f#5 g#5 a5 b5 g#5 b5 - | c6 g#5 c6 - b5 g#5 b5 - | e5 f#5 g#5 a5 b5 g#5 b5 - | c6 g#5 c6 - b5 - - - | e5 f#5 g#5 a5 b5 g#5 b5 - | c6 g#5 c6 - b5 g#5 b5 - | e5 f#5 g#5 a5 b5 g#5 b5 - | c6 g#5 c6 - b5 - - -` }],
    dr: { W: 'x...x...', w: '..x...x.', k: '........|........|........|....x.x.' } };

  // Ride of the Valkyries (Wagner, 1870), for very large men in very small pants
  T.sumo = { bpm: 92, div: 2, per: 9, bars: 8, bass: 'drone', bi: 'tuba', comp: 0, leads: ['trombone', 'trumpet', 'choir'], tr: [-2, 0], 
    ch: 'Bm Bm D D F# F# Bm Bm', mel: [{ i: 'trombone', also: 'trumpet', ao: 12, av: .5, n: `b3 - f#3 b3 - d4 - - b3 | - - . d4 - b3 d4 - f#4 | - - d4 - - . f#4 - d4 | f#4 - a4 - - a3 - - . | d4 - a3 d4 - f#4 - - - | - - - . . . . . . | b3 - - . . . b3 - - | f#3 - - . . . . . .` }], dr: { t: 'x..x..x..|x..x..xxx', W: '..x..x..x' } };
  T.sumo = { bpm: 88, div: 6, per: 18, bass: 'drone', bi: 'tuba', comp: 0, leads: ['trombone', 'trumpet', 'choir'], tr: [-2, 0], ch: 'Bm D D/F# D Bm D D/F# F#',
    mel: [{ i: 'trombone', also: 'trumpet', ao: 12, av: .45, n: `b3 - - f#3 b3 - d4 - - - - - b3 - - - - - | d4 - - b3 d4 - f#4 - - - - - d4 - - - - - | f#4 - - d4 f#4 - a4 - - - - - a3 - - - - - | d4 - - a3 d4 - f#4 - - - - - - - - - - - | b3 - - f#3 b3 - d4 - - - - - b3 - - - - - | d4 - - b3 d4 - f#4 - - - - - d4 - - - - - | f#4 - - d4 f#4 - a4 - - - - - a3 - - - - - | c#4 - - a#3 c#4 - f#4 - - - - - - - - - - -` }],
    dr: { t: 'x.....x.....x.....|x.....x.....x..x..', W: '..x..x..x..x..x..x', y: 'x.................|..................|..................|..................' } };

  // William Tell Overture (Rossini, 1829)
  T.gallop = { bpm: 138, div: 4, per: 8, bass: 'polka', comp: 'acc', bi: 'tuba', leads: ['trumpet', 'kazoo', 'xylo'], tr: [-3, -1, 0, 1],
    ch: 'C C C G7 C C C/G7 C Am Am E7 E7 Am Am D7 G7', mel: [{ i: 'trumpet', n: `g4 - g4 g4 g4 - g4 g4 | c5 - d5 - e5 - g4 g4 | g4 - g4 g4 c5 - e5 - | d5 - b4 - g4 - g4 g4 | g4 - g4 g4 g4 - g4 g4 | c5 - d5 - e5 - c5 e5 | g5 - - - - f5 e5 d5 | c5 - e5 - c5 - g4 g4 | a4 - a4 a4 a4 - a4 a4 | c5 - b4 - a4 - e5 e5 | e5 - e5 e5 e5 - d5 c5 | b4 - g#4 - e4 - a4 a4 | a4 - a4 a4 c5 - e5 - | a5 - g5 - e5 - c5 c5 | d5 - f#5 - a5 - f#5 d5 | g5 - - - g4 - g4 g4` }], dr: { w: 'x.xxx.xx', k: 'x...x...', s: '..x...x.|..x...xx', y: 'x.......|........|........|........|........|........|........|........' } };

  // Pop Goes the Weasel (traditional)
  T.weasel = { bpm: 112, div: 3, per: 6, bass: 'waltz', comp: 'acc', leads: ['kazoo', 'clar', 'wah', 'whistle'],
    ch: 'C/G7 C C/G7 C C/G7 C F/G7 C', mel: [{ i: 'kazoo', n: `c5 - c5 d5 - d5 | e5 g5 e5 c5 - g4 | c5 - c5 d5 - d5 | e5 - - c5 - g4 | c5 - c5 d5 - d5 | e5 g5 e5 c5 - - | a5 - - d5 - f5 | e5 - - c5 - g4` }], dr: { k: 'x..x..', w: '..x..x', c: '......|......|......|......|......|......|x.....|......' } };

  T.ragtime = { bpm: 170, div: 2, per: 8, bass: 'polka', comp: 'banjo', leads: ['clar', 'kazoo', 'trumpet', 'trombone'],
    ch: 'C C C C F F C C G7 F C G7', swing: .2, mel: [{ i: 'clar', n: `c5 - d#5 e5 - c5 g4 - | a4 - c5 a4 - g4 - - | c5 - d#5 e5 - c5 g4 - | a#4 - a4 - g4 - - - | a4 - g#4 a4 - c5 f5 - | d#5 - d5 - c5 - a4 - | c5 - d#5 e5 - c5 g4 - | a4 a#4 b4 c5 - - . . | d5 - f5 d5 - b4 g4 - | c5 - a4 f4 - a4 c5 - | e5 - d#5 e5 - c5 g4 - | b4 - d5 - g5 - . .` }], dr: { k: 'x.x.x.x.', s: '.x.x.x.x|.x.x.xxx', y: 'x.......|........|........|........', f: '........|........|........|.....x..' } };

  // ---- 2018 Anna ----------------------------------------------------------------------------
  // The sky goes dark: Toccata in D minor (Bach, about 1704). It plays while she grabs somebody.
  T.toccata = { bpm: 76, div: 8, per: 16, bass: 'none', comp: 0, tr: [0], ch: 'Dm Dm Dm Dm Dm Dm',
    mel: [{ i: 'organ', also: 'organ', ao: -12, av: .9, v: 1.25, n: `a5 g5 a5 - - - - - . . g5 f5 e5 d5 c#5 - | d5 - - - - - - . . . . . . . . . | . . c#4 - - - - - - - - - - - - - | c#4 - - - - - - - - - - - - - . . | a3 g3 a3 - - - - - . . g3 f3 e3 d3 c#3 - | d3 - - - - - - - - . . . . . . .` },
      { i: 'organ', v: 1.1, n: `. . . . . . . . . . . . . . . . | . . . . . . . . . . . . . . . . | d2 - - - - - - - - - - - - - - - | d2 - - - - - - - - - - - - - . . | . . . . . . . . . . . . . . . . | d2 - - - - - - - - . . . . . . .` },
      { i: 'organ', n: `. . . . . . . . . . . . . . . . | . . . . . . . . . . . . . . . . | . . . . e4 - - - - - - - - - - - | e4 - - - - - - - - - - - - - . . | . . . . . . . . . . . . . . . . | . . . . . . . . . . . . . . . .` },
      { i: 'organ', n: `. . . . . . . . . . . . . . . . | . . . . . . . . . . . . . . . . | . . . . . . g4 - - - - - - - - - | g4 - - - - - - - - - - - - - . . | . . . . . . . . . . . . . . . . | . . . . . . . . . . . . . . . .` },
      { i: 'choir', v: 1.1, n: `. . . . . . . . . . . . . . . . | . . . . . . . . . . . . . . . . | . . . . . . . . a#4 - - - - - - - | a#4 - - - - - - - - - - - - - . . | . . . . . . . . . . . . . . . . | . . . . . . . . . . . . . . . .` }],
    dr: { t: 'x...............|X...........x.x.|x.xxxxxxxxxxxxxx|xxxxxxxxxxxxxXX.|x...............|X.......x...x...', y: 'x...............|................|................|................|................|................' } };

  // The fight: Mars, the Bringer of War (Holst, 1914). Five beats in a bar, because she cannot be bothered with four.
  { const M = (n, l = 1) => Array.from({ length: l }, () => `${n} . ${n} . ${n} . ${n} - . . . . ${n} - . . . . ${n} - . ${n} - . ${n} - . . . .`).join(' | '), beat = 'x.x.x.X.....x.....x..x..x.....', soft = beat.replace(/x/gi, 'o'), none = '.'.repeat(30);
    T.mars = { bpm: 166, div: 6, per: 30, bars: 16, bass: 'none', comp: 0, tr: [-1, 0], leads: ['trombone', 'organ', 'choir'], ch: 'Gm',
      mel: [{ i: 'trombone', also: 'tuba', ao: -12, av: 1.1, v: 1.35, n: `g3 - - - - | d4 - - - - | c#4 - - - - | c#4 - - - . | g3 - - - - | d4 - - - - | d#4 - - d4 - | c#4 - - - . | g3 - - d4 - | c#4 - - - - | a3 - - e4 - | d#4 - - - - | b3 - - f#4 - | f4 - - - - | f4 - - e4 - | d#4 d4 c#4 c4 .` },
        { i: 'pizz', also: 'tuba', ao: 0, av: .8, v: 1.1, n: `${M('g2', 8)} | ${M('g2', 2)} | ${M('a2', 2)} | ${M('b2', 2)} | ${M('g2')} | ${M('g2')}` },
        { i: 'trumpet', v: 1, n: `${Array(8).fill('. . . . .').join(' | ')} | a#3 - - g4 - | g4 - - - - | c4 - - a4 - | a4 - - - - | d4 - - b4 - | b4 - - - - | b4 - - a#4 - | a4 g#4 g4 f#4 .` },
        { i: 'choir', v: .9, n: `. . . . . | . . . . . | . . . . . | . . . . . | g4 - - - - | a#4 - - - - | a4 - - - - | g4 - - - . | . . . . . | e4 - - - - | . . . . . | f#4 - - - - | . . . . . | g#4 - - - - | g#4 - - - - | . . . . .` }],
      dr: { t: `${beat}|${beat}`, s: [none, none, none, none, soft, soft, soft, soft, beat, beat, beat, beat, beat, beat, beat, 'x.x.x.x.x.x.x.x.x.xxxxxxxxxxxx'].join('|'), y: ['x' + none.slice(1), ...Array(7).fill(none), 'x' + none.slice(1), ...Array(7).fill(none)].join('|'), F: [...Array(15).fill(none), '........................x.....'].join('|') } }; }

  // What 2018 Anna dances to, in front of the mirror. Original. You can hear that.
  T.party = { bpm: 124, div: 4, per: 16, bass: 'riff', bi: 'tuba', comp: 0, riff: '. . 0 . . . 0 . . . 0 . . 12 0 .', leads: ['kazoo', 'wah', 'trumpet'], tr: [-2, 0, 1], ch: 'Am F C G Am F C E7',
    mel: [{ i: 'kazoo', n: `e5 . e5 . . e5 . d5 . e5 . . g5 . e5 . | c5 . c5 . . c5 . d5 . c5 . . a4 - . . | e5 . e5 . . e5 . g5 . e5 . . c5 . e5 . | d5 . d5 . . e5 . d5 . b4 . . g4 - . . | e5 . e5 . . e5 . d5 . e5 . . g5 . a5 . | a5 - - g5 . . f5 . . e5 . . c5 - . . | e5 . g5 . . g5 . e5 . g5 . . c6 - g5 . | b5 - - - g#5 - - - e5 - . e5 . e5 e5 .` },
      { i: 'organ', v: .75, n: `. . c5 . . . c5 . . . c5 . . . c5 . | . . c5 . . . c5 . . . c5 . . . c5 . | . . e5 . . . e5 . . . e5 . . . e5 . | . . d5 . . . d5 . . . d5 . . . d5 . | . . c5 . . . c5 . . . c5 . . . c5 . | . . c5 . . . c5 . . . c5 . . . c5 . | . . e5 . . . e5 . . . e5 . . . e5 . | . . d5 . . . d5 . . . d5 . d5 . d5 .` },
      { i: 'organ', v: .7, n: `. . a4 . . . a4 . . . a4 . . . a4 . | . . a4 . . . a4 . . . a4 . . . a4 . | . . g4 . . . g4 . . . g4 . . . g4 . | . . b4 . . . b4 . . . b4 . . . b4 . | . . a4 . . . a4 . . . a4 . . . a4 . | . . a4 . . . a4 . . . a4 . . . a4 . | . . g4 . . . g4 . . . g4 . . . g4 . | . . g#4 . . . g#4 . . . g#4 . g#4 . g#4 .` }],
    dr: { k: 'x...x...x...x...|x...x...x...x...|x...x...x...x...|x...x...x...x...|x...x...x...x...|x...x...x...x...|x...x...x...x...|x...x...x.x.xxxx', o: '..x...x...x...x.', c: '....x.......x...', q: 'x.xxx.xxx.xxx.xx', F: '................|................|................|............X...|................|................|................|................' } };

  // Ode to Joy (Beethoven, 1824) with everybody on the tables
  T.victory = { bpm: 140, div: 2, per: 8, bass: 'polka', comp: 'acc', leads: ['trumpet', 'kazoo', 'la'], tr: [-2, 0, 2],
    ch: 'C C/G7 C C/G7 C C/G7 C G7/C G7/C G7/C G7/E7 Am/G7 C C/G7 C G7/C',
    mel: [{ i: 'trumpet', also: 'trombone', ao: -12, av: .8, n: `e5 - e5 - f5 - g5 - | g5 - f5 - e5 - d5 - | c5 - c5 - d5 - e5 - | e5 - - d5 d5 - - - | e5 - e5 - f5 - g5 - | g5 - f5 - e5 - d5 - | c5 - c5 - d5 - e5 - | d5 - - c5 c5 - - - | d5 - d5 - e5 - c5 - | d5 - e5 f5 e5 - c5 - | d5 - e5 f5 e5 - d5 - | c5 - d5 - g4 - e5 - | - - e5 - f5 - g5 - | g5 - f5 - e5 - d5 - | c5 - c5 - d5 - e5 - | d5 - - c5 c5 - - -` }],
    dr: { k: 'x.x.x.x.', s: '.x.x.x.x', y: 'x.......|........|........|........', q: 'xxxxxxxx', c: '..x...x.', F: '........|........|........|......X.' } };

  // Funeral March (Chopin, 1839): for whoever came last
  T.lose = { bpm: 66, div: 4, per: 16, bass: 'drone', bi: 'tuba', comp: 0, leads: ['wah', 'tuba', 'bassoon'], ch: 'Am F Am F', mel: [{ i: 'wah', n: `a3 - - - a3 - - - a3 - - a3 - - a3 - | c4 - - b3 b3 - - a3 a3 - - g#3 a3 - - - | a3 - - - a3 - - - a3 - - a3 - - a3 - | c4 - - b3 b3 - - a3 a3 - - g#3 a3 - - -` }], dr: { t: 'x...x...x...x...' } };

  // Even out the loudness (measured with tools/tunes.js).
  const LOUD = { lobby: .94, polka: .88, cucaracha: 1.05, funk: .94, disco: .93, space: .83, entertainer: 1.05, think: 1.05, elise: 1.08, duel: .83, cancan: .84, turca: .93, bee: .84, king: .8, sumo: .74, gallop: .9, weasel: .93, ragtime: .8, toccata: .74, mars: .59, victory: .86, lose: .8 };
  for (const k in LOUD) T[k].vol = LOUD[k];

  // Which tunes suit which moment.
  T.sets = {
    lobby: ['lobby', 'danube', 'lobby', 'polka'], quiz: ['entertainer', 'think', 'elise'], mini: ['cancan', 'turca', 'bee', 'ragtime', 'gallop'],
    zone: { meadow: ['waddle', 'polka'], beach: ['cucaracha', 'waddle'], candy: ['polka', 'danube'], volcano: ['funk', 'cucaracha'], ice: ['tiptoe', 'waddle'], xmas: ['jingle', 'deck'], space: ['space', 'tiptoe'], desert: ['duel', 'cucaracha'], disco: ['disco', 'funk'], spooky: ['tiptoe', 'king'], bakery: ['polka', 'danube'], kebab: ['cucaracha', 'duel'], movie: ['funk', 'disco'], loo: ['waddle', 'tiptoe'] },
    game: { sumo: 'sumo', race: 'gallop', fridge: 'king', pop: 'weasel', bounce: 'polka', hold: 'bee', grab: 'tiptoe', memory: 'ragtime', words: 'entertainer', roll: 'cancan', derby: 'turca', fact: 'waddle', higher: 'funk', order: 'ragtime', soup: 'cucaracha', map: 'gallop', lot: 'polka', blur: 'elise' }
  };
})();
