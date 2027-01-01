/* The rule book: cards, dice, spaces, wheel, timings. Shared by the host, the players' screens and the tests. */
const Rules = (() => {
  const MAX_PLAYERS = 8, HAND = 3;

  // What sort of power it is. An attack is the sort a Blubber Shield stops.
  const KINDS = { nasty: { name: 'Attack', c: '#ff3b4e' }, nice: { name: 'Boost', c: '#2fc25a' }, safe: { name: 'Shield', c: '#1fa8ff' }, brainy: { name: 'Quiz power', c: '#8b4dff' } };

  // The powers. aim: who or what it needs before it works. foe = pick a rival, num = pick a number.
  const CARDS = {
    ketchup: { name: 'Ketchup Slick', pic: 'ketchup', w: 10, kind: 'nasty', aim: 'foe', text: 'Squirt! Send any rival back 2 spaces.', bad: 1 },
    double: { name: 'Double Decker', pic: 'burger', w: 9, kind: 'nice', text: 'Roll two dice this turn, not one.' },
    pick: { name: "Pick 'n' Mix", pic: 'sweets', w: 8, kind: 'nice', aim: 'num', text: 'Choose exactly what you roll, 1 to 6.' },
    fart: { name: 'Nuclear Fart', pic: 'fart', w: 7, kind: 'nasty', text: 'Blow every rival within 5 spaces of you back 3.', bad: 1 },
    swap: { name: 'Belly Swap', pic: 'swap', w: 4, kind: 'nasty', aim: 'foe', text: 'Swap places with a rival up to 10 spaces away.', bad: 1 },
    shield: { name: 'Blubber Shield', pic: 'shield', w: 7, kind: 'safe', auto: 1, text: 'The next attack bounces off your belly. Works by itself.' },
    steal: { name: 'Sticky Fingers', pic: 'hand', w: 6, kind: 'nasty', aim: 'foe', text: 'Steal a power from another player.', bad: 1 },
    curry: { name: 'Dodgy Curry', pic: 'curry', w: 7, kind: 'nasty', aim: 'foe', text: "Give a rival the runs. Their next roll can only be 1 to 3.", bad: 1 },
    kebab: { name: 'Kebab Power', pic: 'kebab', w: 9, kind: 'nice', text: 'Add 3 to your roll this turn.' },
    fight: { name: 'Food Fight', pic: 'pie', w: 9, kind: 'brainy', aim: 'foe', text: 'Challenge a rival on a topic. Get all 3 right and your roll is doubled!' },
    menu: { name: 'Secret Menu', pic: 'menu', w: 8, kind: 'brainy', text: 'Pick any topic, even a sub-topic, for everyone. Your points count double.' },
    skin: { name: 'Banana Skin', pic: 'bananaSkin', w: 8, kind: 'nasty', text: 'Drop it on your space. The next rival to pass slides back 3.' },
    lasso: { name: 'Sausage Lasso', pic: 'lasso', w: 5, kind: 'nice', text: 'Drag yourself up to the player in front, 8 spaces at most.' },
    free: { name: 'Free Samples', pic: 'snackbox', w: 6, kind: 'nice', text: 'Grab 2 more powers.' },
    half: { name: 'Half & Half', pic: 'halfpizza', w: 7, kind: 'brainy', text: 'Two wrong answers vanish from your next 3 questions.' },
    rocket: { name: 'Chilli Rocket', pic: 'chilli', w: 6, kind: 'nice', text: 'Blast forward 6. After that you can only roll 1 to 3.' }
  };

  const NORMAL = [1, 2, 3, 4, 5, 6], LOO = [1, 1, 2, 2, 3, 3];

  // How often each space turns up, and what it is in half a dozen words. The full story is in tell(), below.
  const SPACES = {
    quiz: { w: 24, name: 'Quiz Bite', brief: 'One question for everyone' },
    card: { w: 14, name: 'Snack Box', brief: 'You get a power' },
    feast: { w: 11, name: 'Quiz Feast', brief: 'You pick a topic, 3 questions' },
    duel: { w: 11, name: 'Food Fight', brief: 'Quiz battle with a rival' },
    mini: { w: 11, name: 'Mini-Game', brief: 'Everybody plays' },
    boost: { w: 9, name: 'Fart Boost', brief: 'Fly forward 3' },
    slip: { w: 9, name: 'Banana Skin', brief: 'Slide back 2' },
    risk: { w: 8, name: 'Risk It for a Biscuit', brief: 'Harder question, bigger prize' },
    wheel: { w: 7, name: 'Wheel of Misfortune', brief: 'Spin for luck, good or bad' },
    loo: { w: 5, name: 'Toilet Trouble', brief: 'Next roll is only 1 to 3' }
  };

  const WHEEL = {
    burp: { name: 'Burp Quake', text: 'The leader is burped back 4.', c: '#ff3347', pic: 'soda' },
    meals: { name: 'Meals on Wheels', text: 'Last place is driven forward 5.', c: '#2f9dff', pic: 'hotdog' },
    refill: { name: 'Free Refills', text: 'Everyone gets a power.', c: '#ffc81f', pic: 'sodaBlue' },
    eat: { name: 'Second Helpings', text: 'Move forward 4!', them: '{N} moves forward 4!', c: '#18c48f', pic: 'burger' },
    poison: { name: 'Food Poisoning', text: 'Go back 3. Ugh.', them: '{N} goes back 3. Ugh.', c: '#8a5a34', pic: 'curry' },
    happy: { name: 'Happy Hour', text: 'Everyone moves forward 2.', c: '#ff6fc3', pic: 'cupcake' },
    party: { name: 'Bonus Game', text: 'Surprise mini-game!', c: '#9b4dff', pic: 'gamepad' },
    queue: { name: 'Toilet Queue', text: 'Everyone else can only roll 1 to 3 next turn.', c: '#8fdcff', pic: 'toilet' },
    nugget: { name: 'Golden Nugget', text: 'Roll again right now!', them: '{N} rolls again right now!', c: '#ff8a1f', pic: 'nugget' },
    snatch: { name: 'Snack Attack', text: 'Steal a power from everyone.', them: '{N} steals a power from everyone.', c: '#a8e02a', pic: 'hand' }
  };

  // One of these changes the rules a little in every game.
  const SPECIALS = {
    bogof: { name: 'Buy One Get One Free', pic: 'snackbox', text: 'Everyone starts with 2 powers, not 1.' },
    greasy: { name: 'Greasy Floor', pic: 'bananaSkin', text: 'Banana Skin spaces send you back 3, not 2.' },
    windy: { name: 'Windy Night', pic: 'fart', text: 'Fart Boost spaces blow you forward 5, not 3.' },
    spicy: { name: 'Extra Spicy', pic: 'chilli', text: 'Mini-game winners get 1 extra space.' },
    brain: { name: 'Brain Food', pic: 'sushi', text: 'Quiz Bites are worth 1 extra space.' },
    breakfast: { name: 'All-Day Breakfast', pic: 'pancakes', text: 'Last place gets a free power after every round.' },
    chaos: { name: 'Misfortune Monday', pic: 'wheel', text: 'Loads more Wheel spaces.' },
    boxes: { name: 'Takeaway Tuesday', pic: 'kebab', text: 'Loads more Snack Boxes.' },
    fights: { name: 'Fight Club Sandwich', pic: 'forkknife', text: 'Loads more Food Fights.' },
    arcade: { name: 'Arcade Night', pic: 'gamepad', text: 'Loads more Mini-Games.' }
  };

  // Spaces won for coming 1st, 2nd and 3rd in a mini-game with n players.
  const podium = (n, special) => [(n > 2 ? 3 : 2) + (special === 'spicy' ? 1 : 0), n > 3 ? 2 : n > 2 ? 1 : 0, n > 4 ? 1 : 0].filter(Boolean);
  const prizes = (n, special, teams) => teams ? `The winning team moves ${special === 'spicy' ? 3 : 2} each.` : podium(n, special).map((x, i) => (i ? ['', 'second', 'third'][i] : 'First place moves') + ' ' + x).join(', ') + '.';

  /* Everything there is to know about a space: who joins in (tag), what happens (text) and what it is worth (win).
     o: name = whose space it is (nobody = yours), n = how many are playing, special = today's special, teams. */
  function tell(type, o = {}) {
    const N = o.name, me = !N, n = o.n || 3, x = o.special === 'brain' ? 1 : 0, you = (a, b) => me ? a : N + ' ' + b, solo = me ? 'Just you' : 'Just ' + N;
    switch (type) {
      case 'quiz': return { tag: 'Everybody answers', text: 'One question for everyone.', win: `Get it right and ${you('you move', 'moves')} ${2 + x}, everyone else ${1 + x}.` };
      case 'feast': return { tag: 'Everybody answers', text: `${you('You pick', 'picks')} a topic. Then it's three questions for everyone.`, win: 'Move 1 space for every right answer.' };
      case 'duel': return { tag: (me ? 'You' : N) + ' v a rival', text: `${you('Pick', 'picks')} a rival and a topic. Three questions each.`, win: `Winner goes forward 3, loser goes back 2. ${me ? 'Get all three right and you move double your last roll!' : `All three right and ${N} moves double.`}` };
      case 'mini': return { tag: 'Everybody plays', text: 'Everybody plays at the same time. You get to read the rules first.', win: prizes(n, o.special, o.teams) };
      case 'risk': return { tag: solo, text: `${you('Choose', 'chooses')} an easy, medium or hard question.`, win: 'Right: forward 1, 3 or 5. Wrong: back 1, 2 or 3.' };
      case 'wheel': return { tag: 'Could be anybody', text: me ? 'Spin it and see who suffers.' : `${N} spins it. Somebody is going to suffer.`, win: 'It can help you, hurt you or hit everybody.' };
      case 'boost': return { tag: 'Lucky!', text: `A mighty fart blows ${me ? 'you' : N} forward ${o.special === 'windy' ? 5 : 3} spaces.` };
      case 'slip': return { tag: 'Unlucky!', text: `${you('You slide', 'slides')} back ${o.special === 'greasy' ? 3 : 2} spaces.` };
      case 'loo': return { tag: 'Unlucky!', text: `${you('You are', 'is')} stuck on the toilet. ${me ? 'Your' : 'Their'} next roll can only be 1 to 3.` };
      case 'card': return { tag: solo, text: `${you('You get', 'gets')} a power to keep.`, win: 'Play it at the start of your turn, before you roll.' };
      case 'finish': return { tag: 'The end!', text: 'All the junk food you can eat. But first 2018 Anna drags you off to her evil lair.', win: 'Five questions. All five right and you win. One wrong and she squirts mustard on you and throws you back 5 spaces.' };
    }
    return { tag: '', text: '' };
  }
  const told = t => t.text.length + (t.win || '').length;   // letters to read

  /* The last fight. of = how many questions, and every one has to be right. back = how far she throws you. level = how hard each question is: every couple of visits she has had moves her down a row.
     hungry = from this visit on (counting everybody's) she eats two of the wrong answers as well, so that a game always ends.
     The rest is how long her films last, in milliseconds: dragging you off (the first time in a game, and after that), being beaten, and throwing you out. */
  const BOSS = { of: 5, back: 5, level: [[1, 1, 2, 2, 3], [1, 1, 2, 2, 2], [1, 1, 1, 2, 2], [1, 1, 1, 1, 2], [1, 1, 1, 1, 1]], hungry: 9, grab: [11500, 6000], beaten: 10900, thrown: [10900, 9800] };

  // Spaces from start to finish: minutes wanted and number of players in, board length out.
  // The numbers come from thousands of simulated games (tools/sim.js).
  const LENGTHS = { snack: { name: 'Snack', mins: 20 }, meal: { name: 'Meal', mins: 30 }, feast: { name: 'Feast', mins: 45 } };
  const BOARD = { 2: [35, 56, 93], 3: [30, 51, 84], 4: [28, 46, 72], 5: [25, 42, 65], 6: [24, 36, 59], 7: [24, 34, 54], 8: [24, 32, 50] };
  const boardSize = (players, len) => (BOARD[U.clamp(players, 2, 8)] || BOARD[3])[Math.max(0, ['snack', 'meal', 'feast'].indexOf(len))];

  // Small groups get two party events at the end of a round, or they would be home in no time.
  const events = (players, len) => players <= 3 ? (len === 'snack' ? 1 : 2) : (len === 'feast' ? 2 : 1);

  // How long each kind of travel takes. The host waits exactly this long while screens animate it.
  const STEP = { waddle: 420, bounce: 440, roll: 250, belly: 300 };
  const travel = (how, move, n) => how === 'walk' ? 350 + n * (STEP[move] || 400) + 550 : how === 'slip' ? 900 + n * 130 : how === 'fly' ? 1250 + Math.min(8, n) * 45 : how === 'lasso' ? 1500 : how === 'swap' ? 1900 : how === 'drop' ? 2100 : 1200;

  // How the game gets from one screen to the next. tap = it waits until everybody has tapped. The others go by themselves:
  // read = how long a screen full of words stays, pass = how long a short message stays (1 = a comfortable read).
  const PACE = { tap: { pass: 1 }, slow: { read: 1.2, pass: 1 }, quick: { read: .6, pass: .65 } };
  // A comfortable read of so many letters, in milliseconds. Nobody is racing here.
  const reading = n => U.clamp(1800 + n * 60, 3500, 15000);
  // Time to answer: first a while to read the question with the clock standing still, then this long to think.
  const THINK = 15000, SLOW = 1.6;
  // Playing with others, this is how long everybody waits for the last person to tap.
  const PATIENCE = 30000;

  // Somebody already there? Jump up, sit on them for a moment, slide off. This much longer.
  const SIT = 1950;
  return { MAX_PLAYERS, HAND, PACE, reading, THINK, SLOW, PATIENCE, KINDS, CARDS, podium, prizes, tell, told, NORMAL, LOO, SPACES, WHEEL, SPECIALS, LENGTHS, boardSize, events, travel, STEP, SIT, BOSS };
})();
if (typeof module !== 'undefined') module.exports = Rules;
