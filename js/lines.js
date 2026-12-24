/* What everybody says. */
const Lines = (() => {
  const idle = [
    "I'm so fat.", 'I really want some food right now.', 'Is there a burger spot anywhere near here?', 'I need to take a dump.', 'Does anyone else smell chips?', "I've found crumbs in my belly button. Bonus!", "I haven't seen my feet in years.", 'Is it lunch yet? What about second lunch?',
    "I sat on someone's sandwich. Still ate it.", "That wasn't thunder. That was me.", 'This shirt fitted me this morning.', 'Stop looking at my belly.', 'I ate the map. We might be lost.', 'Anyone want to share a pizza? No? Good.', 'I can hear a kebab calling my name.', 'My knees are filing a complaint.',
    'I had a salad once. Never again.', 'Is gravy a drink? Asking for me.', 'If I lie down, just roll me home.', "I'm sweating mayonnaise.", "There's a chip in my pocket from Tuesday.", 'Can you eat dice? Just wondering.', "I'd do anything for a sausage roll.", 'Breathing counts as exercise, right?',
    'The doctor said watch my weight. I can see it from here.', 'Hang on. I need a sit-down.', 'That burp had bits in it.', "I've got the meat sweats.", 'Do you ever just eat a whole cake?', 'Is there a lift to the next space?', 'My tummy is making whale noises.', "I'm built for comfort.",
    'I think I sat on the dice.', 'Somebody pull my shirt down. No, further.', 'I had a light breakfast. Eleven pancakes.', "Don't make me laugh, I'll need the toilet.", 'Has anyone got any crisps?', 'Ooh. I felt that one in my chins.', "I'm not lost. I'm looking for the buffet.", 'My belt just gave up.',
    'Something just rumbled. Was it me? It was me.', 'I could eat a horse. Is there a horse?', 'Who ordered the... never mind, I ate it.', 'If I sneeze, stand back.', 'I ran once. It was awful.', 'Is that a cloud or a giant marshmallow?', 'I would like a nap and a pie.', 'My shadow needs its own postcode.',
    'I dropped a nugget. Nobody move.', 'Is it hot or am I just frying?', "I'm on a diet. I start in a hundred years.", 'What is that smell? Oh. Sorry.', 'I need the toilet AND a snack. Is that weird?', 'I brought snacks. I ate snacks.', 'Tell my belly I love it.', 'I just burped the alphabet. Up to G.',
    'Can we get delivery to this space?', 'My bum has gone numb.', "I'll walk it off. Tomorrow.", 'Are you going to eat that?', 'Is it me, or is this island tilting?', 'Oof. Big step.', 'Who put stairs on a beach?', 'My chins are cold.', 'Do NOT say the word doughnut. Oh no. Doughnut.', 'Nobody told me there would be walking.'
  ];
  const loo = ["It's coming. It's really coming.", 'Nobody go in there for an hour.', 'Clench. Clench. Clench.', "That curry's back for revenge.", 'I need a bigger toilet.', 'Is there any loo roll? ANY?', 'I have made a terrible mistake.', "Don't make me move fast."];
  const quiz = ['I was eating. What was the question?', 'Is the answer lasagne?', 'I knew that. I did.', 'Can I phone a takeaway?', "I'll have B. And chips.", 'My brain is mostly gravy.', 'Is it a trick question?', "I'm thinking. It hurts.", 'Pass the salt. And the answer.', 'They never ask about pies.'];
  const first = ['First place! First in the queue!', "I'm winning. I must be hungry.", 'Smell that? That is victory. And also me.', 'Save me a seat at the buffet. Two seats.'];
  const last = ["I'm not last. I'm fashionably late.", 'You go ahead. I found a biscuit.', 'Slow and steady gets the leftovers.', 'It is a long way when you are this wide.'];
  const xmas = ['I ate my whole advent calendar on the 1st.', 'Is it too late for Christmas breakfast?', 'I got stuck in the chimney. Again.', 'Pigs in blankets? In MY blanket?', 'I am the reason Santa needs a bigger sleigh.', 'One mince pie is not a portion.'];
  // After a long walk (anything over two spaces).
  const puffed = [
    "Can't... breathe...", 'I walked... {n}... in a ROW.', 'Is this... what dying... feels like?', 'Tell my mum... I loved... her pies.', 'My lungs... are full... of gravy.', 'Call... an ambulance. Or a pizza.', "Nobody said... there'd be... this much floor.", 'I can see... a light. Is it... a fridge?', "That's my exercise... for the year.",
    'Give me... a minute. Or a week.', 'I need... a sit-down... and a pasty.', 'My legs... have resigned.', 'Somebody... fan me... with a pizza.', "I'm fine. I'm... not fine.", 'If I die... you can have... my crisps.', '{n}! On FOOT! Like an animal!', 'My heart... wants... a refund.', 'Next time... I am... getting a taxi.', 'Hold on... my chins... need air.'
  ];
  // Sitting on somebody who was there first: [the one on top, the one underneath].
  const sits = [
    ['Is this seat taken?', 'It is NOW.'], ['Ooh. Comfy.', 'That is my FACE.'], ["Don't mind me.", 'I mind. I mind a LOT.'], ['Nice beanbag.', "I'm a person!"], ["I'll only be a minute.", 'I only have... ten seconds.'], ['Room for one more?', 'NO!'], ["I'm only little.", 'You broke my chins!'], ['Budge up!', "I can't feel my belly."],
    ["What's this lump?", 'My head.'], ['I just need a sit-down.', 'You need a DIET.'], ["Oops. Didn't see you there.", 'How?! LOOK at me!'], ['This sofa is wobbly.', 'This sofa has feelings.'], ['Ahh. Lovely and warm.', "I can't... breathe..."], ['Incoming!', 'Not the bum. NOT THE BUM.'], ['Did you just fart?', 'You SQUEEZED it out of me!']
  ];
  // Slid into somebody, who then came down on top.
  const under = [['Thanks for the lift!', 'My pleasure. Ow.'], ['Strike!', 'I am not a bowling ball.'], ['Who ordered a cushion?', 'Not... me...'], ['Watch where you slide!', 'Watch where you SIT!'], ['Well, this is cosy.', 'Get... off...']];
  // Two of them stuck on the same space.
  const squash = [
    ['Budge up!', 'YOU budge up!'], ['This is MY space.', 'There is only room for one belly.'], ['Your belly is on my foot.', 'Which foot?', "I don't know. I can't see it."], ['Breathe in!', 'I AM breathing in!'], ['Stop pushing!', "That's not me. That's my tummy."], ['We do not fit.', 'We never fit.'], ['Is that your belly or mine?', 'Shall we share it?'], ['Mind my sandwich!', 'What sandwich?', 'The one under my chin.'], ['You smell of onions.', 'Thank you.'], ['Go and find your own biscuit.', 'I ate it.']
  ];
  // After they have very nearly died.
  const alive = ['Still alive!', 'I saw a light. It was the fridge.', 'False alarm.', 'That was a close one.', "I'm back. What did I miss?", 'Not today!', 'My whole lunch flashed before my eyes.', 'I met my grandad. He said eat less.', 'Did somebody say cake?', 'Phew. Forgot how to breathe.'];
  // Little chats between two of them.
  const duets = [
    ['Was that you?', 'Yes. And I am proud of it.'], ['Are you going to finish that?', 'Finish what?', 'Never mind. Finished it.'], ['Do I look fat in this?', 'You look fat in everything.'], ['What did you have for lunch?', 'Yes.'], ["I'm starving.", 'We ate four minutes ago.', 'Exactly.'],
    ['Pull my finger.', 'Absolutely not.'], ['I think I lost weight.', 'Look behind you. You will find it.'], ['Your belly touched me.', "It does that. It's friendly."], ['Race you to the end!', 'Race me to the fridge.'], ['Is that gravy on your face?', 'It is for later.'],
    ['What is the plan?', 'Burger. Then win. Then burger.'], ["You're sweating a lot.", 'It is just my glaze.'], ['I need the toilet.', 'You went at the start!', 'That was a warm-up.'], ['Did you just eat the menu?', 'It had pictures!']
  ];
  // The big sign. The first one is by far the most common.
// The first one is by far the most common. The rest never come twice in a game.
  const gag = ['{N} is so fat.', '{N} ate the last one.', 'It was {N}.', '{N} needs a bigger shirt.', '{N} is still hungry.', '{N} broke the chair.', '{N} had two breakfasts.', 'Yes, {N} really is that fat.', '{N} smells of gravy.', '{N} blocked the toilet.', '{N} got out of breath sitting down.', '{N} is fatter than yesterday.', '{N} got stuck in the door. Again.', '{N} broke the scales.', '{N} ate the menu.', '{N} has a fridge next to the bed.', '{N} ran for the bus. The bus won.', '{N} ran once. It was to the fridge.', 'That noise was {N}.', 'That smell is {N}.', 'Do not sit next to {N}.', '{N} thinks ketchup is a vegetable.', '{N} is mostly cheese.', '{N} bent down. We all heard a rip.', '{N} jumped. They felt it in France.', '{N} keeps a sausage in there somewhere.', '{N} eats soup with a bucket.', '{N} ordered for a family of six. Alone.', '{N} licked the plate. And your plate.', '{N} is wearing a tent.', '{N} is one burger away from exploding.', '{N} cannot see their own feet.', '{N} gets tired chewing.', '{N} sweats mayonnaise.', '{N} put gravy on cereal.', 'Somebody hide the cake from {N}.', '{N} is so fat the lift said no.', '{N} is so fat the sofa cried.', '{N} is so fat it takes two photos.', '{N} is so fat the belly arrives first.', '{N} is so fat birds land on them.', '{N} is so fat the map had to zoom out.', '{N} is so fat they have their own postcode.', '{N} is so fat their shadow weighs three stone.', '{N} is so fat the beach went home.', '{N} is so fat we had to buy a bigger island.'];
  const bouncer = ['Not so fast, fatty.', 'Name not on the list.', 'No trainers. No idiots.', 'You again?'];
  const tips = ['Warming up the deep fryer', 'Loosening the belts', 'Buttering the board', 'Hiding the vegetables', 'Widening the doors', 'Counting the chins', 'Stretching the shirts', 'Defrosting the nuggets', 'Greasing the dice'];
  const names = ['Dave', 'Sue', 'Barry', 'Linda', 'Gaz', 'Tina', 'Trev', 'Pam'];
  // How hard are they? The label under the slider.
  const level = n => n <= 10 ? 'Asleep in a pie' : n <= 20 ? 'Easy' : n <= 35 ? 'Gentle' : n <= 50 ? 'Fair fight' : n <= 69 ? 'Tricky' : n <= 80 ? 'Hard' : n <= 90 ? 'Very hard' : n <= 98 ? 'Brutal' : 'Impossible';
  const say = (pool, r = U.rand) => r.pick(pool);
  return { idle, loo, quiz, first, last, xmas, puffed, sits, under, squash, alive, duets, gag, bouncer, tips, names, level, say };
})();
if (typeof module !== 'undefined') module.exports = Lines;
