/* The rule book: cards, dice, spaces, wheel, timings. Shared by the host, the players' screens and the tests. */
const Rules = (() => {
  const MAX_PLAYERS = 8, HAND = 3;

  // aim: who or what the card needs before it works. foe = pick a rival, num = pick a number.
  const CARDS = {
    ketchup: { name: 'Ketchup Slick', pic: 'ketchup', w: 10, aim: 'foe', text: 'Squirt! Send any player back 2 spaces.', bad: 1 },
    double: { name: 'Double Decker', pic: 'burger', w: 9, text: 'Roll two dice this turn.' },
    pick: { name: "Pick 'n' Mix", pic: 'sweets', w: 8, aim: 'num', text: 'Choose your exact number, 1 to 6.' },
    fart: { name: 'Nuclear Fart', pic: 'fart', w: 7, text: 'Every rival within 5 spaces is blown back 3.', bad: 1 },
    swap: { name: 'Belly Swap', pic: 'swap', w: 4, aim: 'foe', text: 'Bounce bellies and swap places with a player up to 10 spaces away.', bad: 1 },
    shield: { name: 'Blubber Shield', pic: 'shield', w: 7, auto: 1, text: 'The next nasty thing bounces off your belly. Works by itself.' },
    steal: { name: 'Sticky Fingers', pic: 'hand', w: 6, aim: 'foe', text: 'Pinch a card from another player.', bad: 1 },
    curry: { name: 'Dodgy Curry', pic: 'curry', w: 7, aim: 'foe', text: "Give a rival the runs. Their next roll can only be 1 to 3.", bad: 1 },
    kebab: { name: 'Kebab Power', pic: 'kebab', w: 9, text: 'Add 3 to this roll.' },
    fight: { name: 'Food Fight', pic: 'pie', w: 9, aim: 'foe', text: 'Challenge one player on a topic. Get all 3 right and your roll is doubled!' },
    menu: { name: 'Secret Menu', pic: 'menu', w: 8, text: 'Pick any topic AND sub-topic for everyone. Your points count double.' },
    skin: { name: 'Banana Skin', pic: 'bananaSkin', w: 8, text: 'Drop it on your space. The next rival to cross it slides back 3.' },
    lasso: { name: 'Sausage Lasso', pic: 'lasso', w: 5, text: 'Drag yourself up to the player in front (8 spaces at most).' },
    free: { name: 'Free Samples', pic: 'snackbox', w: 6, text: 'Grab 2 more cards.' },
    half: { name: 'Half & Half', pic: 'halfpizza', w: 7, text: 'Two wrong answers vanish from your next 3 questions.' },
    rocket: { name: 'Chilli Rocket', pic: 'chilli', w: 6, text: 'Blast forward 6. Then spend your next turn on the toilet.' }
  };

  const NORMAL = [1, 2, 3, 4, 5, 6], LOO = [1, 1, 2, 2, 3, 3];

  // How often each space turns up, and what it says on the tin.
  const SPACES = {
    quiz: { w: 24, name: 'Quiz Bite', text: 'One question for everyone. Right answers move: 2 for you, 1 for the rest.', them: 'One question for everyone. Right answers move: 2 for {N}, 1 for the rest.' },
    card: { w: 14, name: 'Snack Box', text: 'Grab a power card.' },
    feast: { w: 11, name: 'Quiz Feast', text: 'You pick the topic. Three questions for everyone.', them: '{N} picks the topic. Three questions for everyone.' },
    duel: { w: 11, name: 'Food Fight', text: 'Pick a rival and a topic. Winner takes the spaces.', them: '{N} picks a rival and a topic. Winner takes the spaces.' },
    mini: { w: 11, name: 'Mini-Game', text: 'Everybody plays!' },
    boost: { w: 9, name: 'Fart Boost', text: 'Blown forward 3 spaces.' },
    slip: { w: 9, name: 'Banana Skin', text: 'Slip back 2 spaces.' },
    risk: { w: 8, name: 'Risk It for a Biscuit', text: 'Pick a harder question for a bigger prize.', them: '{N} can pick a harder question for a bigger prize.' },
    wheel: { w: 7, name: 'Wheel of Misfortune', text: 'Spin it and see who suffers.' },
    loo: { w: 5, name: 'Toilet Trouble', text: 'Your next roll can only be 1 to 3.', them: '{S} next roll can only be 1 to 3.' }
  };

  const WHEEL = {
    burp: { name: 'Burp Quake', text: 'The leader is burped back 4.', c: '#ff3347', pic: 'soda' },
    meals: { name: 'Meals on Wheels', text: 'Last place is driven forward 5.', c: '#2f9dff', pic: 'hotdog' },
    refill: { name: 'Free Refills', text: 'Everyone gets a card.', c: '#ffc81f', pic: 'sodaBlue' },
    eat: { name: 'All You Can Eat', text: 'Move forward 4!', them: '{N} moves forward 4!', c: '#18c48f', pic: 'burger' },
    poison: { name: 'Food Poisoning', text: 'Go back 3. Ugh.', them: '{N} goes back 3. Ugh.', c: '#8a5a34', pic: 'curry' },
    happy: { name: 'Happy Hour', text: 'Everyone moves forward 2.', c: '#ff6fc3', pic: 'cupcake' },
    party: { name: 'Bonus Game', text: 'Surprise mini-game!', c: '#9b4dff', pic: 'gamepad' },
    queue: { name: 'Toilet Queue', text: 'Everyone else can only roll 1 to 3 next turn.', c: '#8fdcff', pic: 'toilet' },
    nugget: { name: 'Golden Nugget', text: 'Roll again right now!', them: '{N} rolls again right now!', c: '#ff8a1f', pic: 'nugget' },
    snatch: { name: 'Snack Attack', text: 'Steal a card from everyone.', them: '{N} steals a card from everyone.', c: '#a8e02a', pic: 'hand' }
  };

  // One of these changes the rules a little in every game.
  const SPECIALS = {
    bogof: { name: 'Buy One Get One Free', pic: 'snackbox', text: 'Everyone starts with 2 cards.' },
    greasy: { name: 'Greasy Floor', pic: 'bananaSkin', text: 'Every slip sends you 1 space further back.' },
    windy: { name: 'Windy Night', pic: 'fart', text: 'Fart Boosts blow you 5 spaces, not 3.' },
    spicy: { name: 'Extra Spicy', pic: 'chilli', text: 'Mini-game winners get 1 extra space.' },
    brain: { name: 'Brain Food', pic: 'sushi', text: 'Quiz Bites are worth 1 extra space.' },
    breakfast: { name: 'All-Day Breakfast', pic: 'pancakes', text: 'Last place gets a free card at the end of every round.' },
    chaos: { name: 'Misfortune Monday', pic: 'wheel', text: 'Loads more Wheel spaces.' },
    boxes: { name: 'Takeaway Tuesday', pic: 'kebab', text: 'Loads more Snack Boxes.' },
    fights: { name: 'Fight Club Sandwich', pic: 'forkknife', text: 'Loads more Food Fights.' },
    arcade: { name: 'Arcade Night', pic: 'gamepad', text: 'Loads more Mini-Games.' }
  };

  // Spaces from start to finish: minutes wanted and number of players in, board length out.
  // The numbers come from thousands of simulated games (tools/sim.js).
  const LENGTHS = { snack: { name: 'Snack', mins: 20 }, meal: { name: 'Meal', mins: 30 }, feast: { name: 'Feast', mins: 45 } };
  const BOARD = { 2: [60, 88, 110], 3: [50, 76, 104], 4: [42, 64, 94], 5: [38, 57, 84], 6: [34, 51, 78], 7: [32, 47, 72], 8: [30, 44, 67] };
  const boardSize = (players, len) => (BOARD[U.clamp(players, 2, 8)] || BOARD[3])[Math.max(0, ['snack', 'meal', 'feast'].indexOf(len))];

  // Small groups get two party events at the end of a round, or they would be home in no time.
  const events = (players, len) => players <= 3 ? (len === 'snack' ? 1 : 2) : (len === 'feast' ? 2 : 1);

  // How long each kind of travel takes. The host waits exactly this long while screens animate it.
  const STEP = { waddle: 420, bounce: 440, roll: 250, belly: 300 };
  const travel = (how, move, n) => how === 'walk' ? 350 + n * (STEP[move] || 400) + 550 : how === 'slip' ? 900 + n * 130 : how === 'fly' ? 1250 + Math.min(8, n) * 45 : how === 'lasso' ? 1500 : how === 'swap' ? 1900 : 1200;

  // How the game gets from one screen to the next. tap = it waits until everybody has tapped. The others go by themselves:
  // read = how long a screen full of words stays, pass = how long a short message stays (1 = a comfortable read).
  const PACE = { tap: { pass: 1 }, slow: { read: 1.2, pass: 1 }, quick: { read: .6, pass: .65 } };
  // A comfortable read of so many letters, in milliseconds. Nobody is racing here.
  const reading = n => U.clamp(1800 + n * 60, 3500, 15000);
  // Time to answer: first a while to read the question with the clock standing still, then this long to think.
  const THINK = 15000, SLOW = 1.6;
  // Playing with others, this is how long everybody waits for the last person to tap.
  const PATIENCE = 30000;

  return { MAX_PLAYERS, HAND, PACE, reading, THINK, SLOW, PATIENCE, CARDS, NORMAL, LOO, SPACES, WHEEL, SPECIALS, LENGTHS, boardSize, events, travel, STEP };
})();
if (typeof module !== 'undefined') module.exports = Rules;
