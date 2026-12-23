/* Words, languages, emoji puzzles and brain teasers. */
(() => {
  // word | meaning | tier
  Bank.table('mean', 'word what tier grp', `Gobbledygook|words that make no sense|1|tosh
Gluttony|eating far too much|1|greedy
Colossal|absolutely enormous|1|many
Ravenous|extremely hungry|1|hungry
Flabbergasted|very, very surprised|1|trick
Lethargic|slow and without energy|2|lazy
Rotund|round and plump|1|fat
Corpulent|very fat|2|fat
Portly|politely fat|2|fat
Loquacious|very talkative|2|talk
Gregarious|sociable and friendly|2|talk
Nocturnal|awake at night|1|night
Ambiguous|having more than one meaning|2
Benevolent|kind and generous|2|kind
Malevolent|wishing harm on others|2
Ephemeral|lasting a very short time|3
Ubiquitous|found everywhere|2
Obsolete|out of date, no longer used|1
Cantankerous|bad-tempered and grumpy|2|grump
Skedaddle|run away quickly|1|walk
Discombobulated|confused and upset|2|trick
Lackadaisical|lazy and without enthusiasm|2|lazy
Nonchalant|calm and not bothered|2|lazy
Tenacious|never giving up|2|force
Frugal|careful with money|2
Lavish|rich and over the top|2
Gullible|easily tricked|1
Timid|shy and nervous|1
Arid|very dry|1
Aquatic|living in water|1
Pungent|having a very strong smell|2|pong
Putrid|rotten and stinking|1|pong
Succulent|juicy and tasty|1|tasty
Scrumptious|delicious|1|tasty
Peckish|a little bit hungry|1|hungry
Famished|starving hungry|1|hungry
Sprightly|lively and full of energy|2
Clandestine|done in secret|3
Candid|open and honest|2
Conundrum|a tricky puzzle|2|trick
Bamboozle|trick or confuse|1|trick
Kerfuffle|a fuss|1|fuss
Hullabaloo|a lot of noise and excitement|1|fuss
Malarkey|nonsense|1|tosh
Hogwash|rubbish or nonsense|1|tosh
Nincompoop|a silly person|1
Curmudgeon|a grumpy old person|2|grump
Epicure|someone who loves fine food|3|greedy
Sedentary|sitting down most of the time|2|lazy
Perspire|sweat|1|spit
Masticate|chew|2|eat
Expectorate|spit|3|spit
Regurgitate|bring food back up|1|eat
Defenestrate|throw out of a window|3
Procrastinate|put things off until later|1
Exacerbate|make worse|2
Alleviate|make a problem less bad|2
Embellish|decorate or exaggerate|2
Capitulate|give in|3|give
Coerce|force somebody|2|give
Quench|satisfy a thirst|1
Devour|eat quickly and hungrily|1|eat
Guzzle|eat or drink greedily|1|eat
Waddle|walk with short steps, swaying side to side|1|walk
Fathom|understand after a lot of thought|2
Meander|wander along a winding path|2|walk
Hibernate|sleep through the winter|1
Antidote|a cure for poison|1
Itinerary|a plan for a journey|2
Insomnia|not being able to sleep|1|night
Amnesia|losing your memory|1
Myriad|a huge number|2|many
Plethora|far more than enough|2|many
Paucity|not enough of something|3
Zenith|the highest point|3|top
Nadir|the lowest point|3|top
Nemesis|a long-standing enemy|2
Doppelgänger|someone who looks just like you|2
Déjà vu|the feeling you have been here before|1
Schadenfreude|joy at someone else's bad luck|2
Faux pas|an embarrassing mistake|2
Fiasco|a complete failure|1|fuss
Pandemonium|wild chaos|1|fuss
Serendipity|happy luck by chance|2
Nostalgia|missing the good old days|1
Philanthropist|someone who gives lots of money to good causes|2|kind
Misanthrope|someone who dislikes people|3|grump
Narcissist|someone in love with themselves|2
Hypochondriac|someone who always thinks they are ill|2
Pessimist|someone who expects the worst|1|grump
Optimist|someone who expects the best|1
Novice|a beginner|1
Pauper|a very poor person|1
Connoisseur|an expert judge of quality|2|greedy
Somnambulist|a sleepwalker|3|night
Centenarian|a person aged 100 or more|2
Biannual|twice a year|2
Decade|ten years|1
Fortnight|two weeks|1
Millennium|a thousand years|1
Crepuscular|active at dawn and dusk|3|night
Bucolic|to do with the peaceful countryside|3
Verbose|using too many words|2|talk
Laconic|using very few words|3
Obese|very overweight|1|fat
Callipygian|having a beautiful bottom|3|bum
Steatopygous|having a very large bottom|3|bum
Borborygmus|the rumbling noise of your tummy|3
Abdominous|having a big belly|3|fat
Gourmand|someone who loves eating, and lots of it|2|greedy
Snaccident|eating a whole pack by mistake (not in every dictionary)|2|greedy`, [
    { t: 'word', s: 'mean', d: 'tier', a: 'what', k: 'word', loose: 1, q: ['What does "{word}" mean?', '"{word}": what does it mean?'] },
    { t: 'word', s: 'mean', d: 'tier', a: 'word', k: 'what', loose: 1, q: ['Which word means "{what}"?'] }
  ]);
  Bank.table('phobia', 'word what tier', `Arachnophobia|Spiders|1
Claustrophobia|Small spaces|1
Acrophobia|Heights|2
Agoraphobia|Open or crowded places|2
Aerophobia|Flying|2
Coulrophobia|Clowns|2
Cynophobia|Dogs|2
Ailurophobia|Cats|3
Ophidiophobia|Snakes|2
Trypophobia|Lots of little holes|2
Triskaidekaphobia|The number 13|2
Trypanophobia|Needles|3
Nyctophobia|The dark|2
Haemophobia|Blood|2
Hydrophobia|Water|1
Pyrophobia|Fire|1
Ornithophobia|Birds|2
Emetophobia|Being sick|3
Nomophobia|Being without your phone|2
Pogonophobia|Beards|3
Arachibutyrophobia|Peanut butter sticking to the roof of your mouth|3
Alektorophobia|Chickens|3
Lachanophobia|Vegetables|3
Turophobia|Cheese|3
Ablutophobia|Washing|3
Gymnophobia|Being naked|3
Globophobia|Balloons|3
Podophobia|Feet|2
Technophobia|Technology|1
Dentophobia|Dentists|1
Astraphobia|Thunder and lightning|3
Mysophobia|Germs|3
Thalassophobia|The deep sea|2
Coprophobia|Poo|3
Hippopotomonstrosesquippedaliophobia|Long words|3
Gerascophobia|Growing old|3
Glossophobia|Speaking in public|3
Phasmophobia|Ghosts|3
Samhainophobia|Halloween|3
Obesophobia|Getting fat|2
Katsaridaphobia|Cockroaches|3
Omphalophobia|Belly buttons|3
Philophobia|Falling in love|2`, [
    { t: 'word', s: 'phob', d: 'tier', a: 'what', k: 'word', loose: 1, q: ['What is someone with {word} afraid of?', '{word} is the fear of what?'].map(q => q) },
    { t: 'word', s: 'phob', d: 'tier', dd: 1, a: 'word', k: 'what', loose: 1, q: ['What is the fear of {what} called?'], lc: /^Halloween/ }
  ]);
  // spellings: right | three wrong ones
  for (const l of `necessary|neccessary|necesary|neccesary|1
definitely|definately|definitley|defiantly|1
separate|seperate|seperete|separete|1
embarrass|embarass|embaress|embarras|2
accommodation|accomodation|acommodation|accommadation|2
beautiful|beautifull|beutiful|beatiful|1
February|Febuary|Februry|Feburary|1
Wednesday|Wensday|Wendsday|Wednessday|1
library|libary|librery|libarry|1
rhythm|rythm|rhythym|rythym|2
restaurant|restaraunt|resturant|restarant|1
diarrhoea|diarreah|diarhoea|diarrohea|2
broccoli|brocolli|broccolli|brocoli|1
mayonnaise|mayonaise|mayonnaisse|mayonaisse|2
tomatoes|tomatos|tomattoes|tomatose|1
potatoes|potatos|pottatoes|potatose|1
doughnut|dounut|doughnutt|dowghnut|1
spaghetti|spagetti|spaghety|spageti|1
zucchini|zuccini|zuchinni|zucchinni|2
lasagne|lasange|lasanya|lazagne|1
omelette|omlette|omelete|ommelette|2
raspberry|rasberry|raspbery|razpberry|1
sandwich|sandwhich|samwich|sandwitch|1
vegetable|vegatable|vegtable|vegetible|1
chocolate|choclate|chocolat|choccolate|1
biscuit|biscit|bisquit|buiscuit|1
yoghurt|yougurt|yoghurrt|yoghert|2
hippopotamus|hippopotomus|hipopotamus|hippapotamus|2
rhinoceros|rhinocerous|rhinoserous|rinoceros|2
elephant|elefant|elephent|ellephant|1
caterpillar|catapillar|caterpiller|catterpillar|2
occasion|ocassion|occassion|ocasion|2
occurred|occured|ocurred|ocurrred|2
tomorrow|tommorow|tommorrow|tomorow|1
favourite|favorit|favourit|faverite|1
government|goverment|govenment|governmant|1
environment|enviroment|enviornment|envirnoment|2
parliament|parliment|parlament|parlaiment|2
conscience|concience|conscence|consience|2
conscious|concious|consious|conscous|2
queue|que|queu|qeue|1
receipt|reciept|receit|recipt|1
receive|recieve|receeve|recive|1
weird|wierd|weard|weerd|1
believe|beleive|beleave|belive|1
achieve|acheive|achive|acheeve|1
neighbour|nieghbour|neighber|naybour|1
foreign|foriegn|forein|foreing|2
height|heighth|hieght|hight|1
immediately|immediatly|imediately|immedietly|2
independent|independant|indipendent|independint|2
maintenance|maintenence|maintainance|maintanence|3
millennium|millenium|milennium|milenium|3
miniature|minature|miniture|minuature|3
mischievous|mischievious|mischevous|mischeivous|2
noticeable|noticable|noticible|noticeible|2
parallel|paralell|parralel|paralel|2
pharaoh|pharoah|faraoh|pharoh|3
pigeon|pidgeon|pigion|pigeion|1
pneumonia|neumonia|pnuemonia|pneumonea|2
possession|posession|possesion|posetion|2
privilege|priviledge|privelege|privilige|2
pronunciation|pronounciation|pronuncation|prononciation|3
psychology|phsycology|psycology|physchology|2
questionnaire|questionaire|questionnair|questionairre|3
recommend|reccomend|recomend|reccommend|2
rhubarb|rubarb|rhubard|rhuberb|2
scissors|sissors|scisors|scizzors|1
secretary|secratary|secretery|secretry|2
silhouette|silouette|silhuette|sillhouette|3
sincerely|sincerly|sincerley|sinceerly|2
supersede|supercede|superceed|superseed|3
surprise|suprise|surprize|supprise|1
twelfth|twelth|twelvth|twelfeth|2
unnecessary|unneccessary|unecessary|unnecesary|2
vacuum|vaccuum|vaccum|vacume|2
vinegar|vineger|vinigar|vinnegar|1
appetite|apetite|appitite|appetight|2
gluttonous|glutonous|gluttenous|gluttinous|2
connoisseur|connoiseur|conoisseur|connoissuer|3
hors d'oeuvre|horse derve|hors d'ouevre|or d'oeuvre|3
Mediterranean|Mediteranean|Meditteranean|Mediterainean|3
Caribbean|Carribean|Caribean|Carribbean|2
Massachusetts|Massachussets|Massachusets|Masachusetts|3
Cincinnati|Cincinatti|Cincinnatti|Cincinati|3
Philippines|Phillipines|Philipines|Phillippines|2
Portuguese|Portugese|Portuguease|Portugeuse|2
haemorrhage|hemorage|haemorhage|haemorrage|3
gauge|guage|gage|gaurge|2
guarantee|garantee|guarentee|gaurantee|1
liaison|liason|laison|liasion|3
manoeuvre|manuever|manouvre|manoevre|3`.split('\n')) { const [a, b, c, d, t] = l.split('|'); Bank.lines('word', 'spell', `${t}|${['Which spelling is right?', 'Which one is spelled correctly?', 'Only one of these is right. Which?'][a.length % 3]}|${a}|${b}|${c}|${d}`); }
  // silly anagrams of food: shuffled fresh every time
  const FOOD = 'BURGER PIZZA KEBAB NACHOS SAUSAGE WAFFLE MUFFIN PANCAKE BISCUIT CUSTARD TRIFLE LASAGNE POPCORN PRETZEL NUGGETS KETCHUP MUSTARD CHEESE BACON BURRITO TOFFEE BROWNIE CRUMPET SAMOSA NOODLES GRAVY YOGHURT PICKLE SPINACH TURNIP CARROT BANANA CHERRY PEPPER ONION CABBAGE CELERY LETTUCE TOMATO POTATO AVOCADO SALMON PRAWN LOBSTER CHICKEN TURKEY OMELETTE PORRIDGE CROISSANT DOUGHNUT CUPCAKE MARSHMALLOW MACARONI SPAGHETTI HOTDOG SUNDAE JELLY FUDGE CARAMEL COOKIE CRISPS FALAFEL HUMMUS RISOTTO RAVIOLI MERINGUE PAVLOVA BAGEL SCONE STEAK MANGO PEACH LEMON PINEAPPLE COCONUT RAISIN WALNUT PEANUT ALMOND HAGGIS KIPPER'.split(' ');
  FOOD.forEach(w => Bank.gen('word', 'ana', w.length < 6 ? 1 : w.length < 8 ? 2 : 3, 'ana' + w, 1, r => { let s; for (let i = 0; i < 9; i++) { s = r.shuffle(w.split('')).join(''); if (s !== w) break; } const c = x => x[0] + x.slice(1).toLowerCase(), near = r.shuffle(FOOD.filter(x => x !== w)).sort((a, b) => far(a, w) - far(b, w)).slice(0, 7); return { t: 'Unscramble the food: ' + s + '.', a: c(w), w: r.shuffle(near).slice(0, 3).map(c) }; }));
  const far = (x, w) => Math.abs(x.length - w.length) * 2 - share(x, w);
  function share(a, b) { let n = 0; for (const ch of new Set(a)) if (b.includes(ch)) n++; return n; }

  Bank.table('saying', 'start end tier', `Don't put all your eggs in one ___|basket|1
You can't have your ___ and eat it|cake|1
An ___ a day keeps the doctor away|apple|1
Too many cooks spoil the ___|broth|1
It's no use crying over spilt ___|milk|1
That's the way the ___ crumbles|cookie|1
As cool as a ___|cucumber|1
Full of ___|beans|1
Bring home the ___|bacon|1
A piece of ___|cake|1
Like two ___ in a pod|peas|1
The proof of the ___ is in the eating|pudding|2
In a ___, in trouble|pickle|2
Spill the ___|beans|1
Have a ___ to pick with someone|bone|1
Fine words butter no ___|parsnips|3
Sell like hot ___|cakes|1
The ___ of the crop|cream|1
Bite off more than you can ___|chew|1
There's no such thing as a free ___|lunch|1
Curiosity killed the ___|cat|1
Let sleeping ___ lie|dogs|1
A bird in the hand is worth two in the ___|bush|1
Every cloud has a silver ___|lining|1
The early bird catches the ___|worm|1
Don't count your ___ before they hatch|chickens|1
Kill two ___ with one stone|birds|1
A leopard never changes its ___|spots|1
Make hay while the ___ shines|sun|1
People in glass houses shouldn't throw ___|stones|1
You can lead a ___ to water but you can't make it drink|horse|1
Rome wasn't built in a ___|day|1
When in ___, do as the Romans do|Rome|1
A stitch in time saves ___|nine|1
Better late than ___|never|1
Strike while the ___ is hot|iron|1
A watched ___ never boils|pot|1
Barking up the wrong ___|tree|1
Raining cats and ___|dogs|1
The ___ calling the kettle black|pot|1
Bull in a ___ shop|china|1
Once in a blue ___|moon|1
Break the ___|ice|1
Butter wouldn't ___ in their mouth|melt|1
Hold your ___|horses|1
Mad as a ___|hatter|2
Drunk as a ___|skunk|2
Happy as ___|Larry|2
Bob's your ___|uncle|1
The bee's ___|knees|1
It takes two to ___|tango|1
Pull yourself up by your ___|bootstraps|3
Cry ___|wolf|1
Have butterflies in your ___|stomach|1`, [{ t: 'word', s: 'mix', d: 'tier', a: 'end', k: 'start', loose: 1, q: ['Finish the saying: {start}.', 'What is the missing word? {start}.'] }]);
  Bank.table('rhyming', 'slang real tier', `Apples and pears|Stairs|1
Dog and bone|Phone|1
Plates of meat|Feet|2
Pork pies|Lies|1
Ruby Murray|Curry|1
Trouble and strife|Wife|1
Adam and Eve|Believe|1
Loaf of bread|Head|1
Butcher's hook|Look|1
Mince pies|Eyes|1
Tea leaf|Thief|1
Barnet fair|Hair|2
Boat race|Face|2
Brown bread|Dead|1
China plate|Mate|1
Currant bun|Sun|2
Daisy roots|Boots|2
Frog and toad|Road|2
Hampstead Heath|Teeth|2
Jam jar|Car|2
Khyber Pass|Bottom|2
Raspberry tart|Fart|1
Rabbit and pork|Talk|2
Sausage and mash|Cash|2
Whistle and flute|Suit|2
Battle cruiser|Boozer (a pub)|3
Bees and honey|Money|2
Lionel Blairs|Flares|3
Septic tank|An American (Yank)|3`, [{ t: 'word', s: 'mix', d: 'tier', a: 'real', k: 'slang', loose: 1, q: ['In Cockney rhyming slang, what does "{slang}" mean?'] }]);
  Bank.table('usword', 'uk us tier', `Crisps|Chips|1
Chips|French fries|1
Biscuit|Cookie|1
Sweets|Candy|1
Pavement|Sidewalk|1
Lift|Elevator|1
Nappy|Diaper|1
Dummy|Pacifier|2
Rubbish bin|Trash can|1
Tap|Faucet|2
Flat|Apartment|1
Holiday|Vacation|1
Football|Soccer|1
Trousers|Pants|1
Braces (for trousers)|Suspenders|2
Waistcoat|Vest|2
Aubergine|Eggplant|1
Courgette|Zucchini|1
Coriander|Cilantro|2
Rocket (the salad)|Arugula|2
Candyfloss|Cotton candy|1
Ice lolly|Popsicle|1
Jam|Jelly|1
Jelly|Jell-O|1
Petrol|Gas|1
Boot of a car|Trunk|1
Bonnet of a car|Hood|1
Lorry|Truck|1
Motorway|Freeway|1
Torch|Flashlight|1
Plaster|Band-Aid|1
Full stop|Period|1
Noughts and crosses|Tic-tac-toe|1
Maths|Math|1
Car park|Parking lot|1
Zebra crossing|Crosswalk|2
Queue|Line|1
Mobile phone|Cell phone|1
Fringe|Bangs|2
Cinema|Movie theater|1
Treacle|Molasses|3
Spring onion|Scallion|2
Porridge|Oatmeal|1
Bum bag|Fanny pack|1`, [{ t: 'word', s: 'mix', d: 'tier', a: 'us', k: 'uk', loose: 1, q: ['What do Americans call this: {uk}?', 'What would an American say for "{uk}"?'] }]);
  Bank.set('word', 'mix', 2, 'a palindrome (the same backwards)', 'Racecar, Kayak, Level, Madam, Noon, Civic, Rotator, Deified, Radar, Refer', 'Banana, Burger, Canoe, Mirror, Tomato, Dinner, Pepper, Kebab, Lemon, Melon');
  Bank.lines('word', 'mix', `1|How many letters are in the English alphabet?|26|24|25|28
1|Which letter comes after Q?|R|P|S|O
1|How many vowels are there in the alphabet, not counting Y?|5|4|6|7
2|What is the most used letter in English?|E|A|S|T
2|What is the least used letter in English?|Z|X|Q|J
2|What do you call a word that means the opposite of another?|Antonym|Synonym|Homonym|Acronym
2|What do you call a word that sounds like the noise it makes, like "splat"?|Onomatopoeia|Alliteration|Metaphor|Simile
2|What is it called when words start with the same sound, like "big bouncing bellies"?|Alliteration|Rhyme|Irony|Hyperbole
2|"I'm so hungry I could eat a horse" is an example of what?|Hyperbole|Onomatopoeia|Alliteration|A real menu
2|What is the plural of "octopus" in most dictionaries?|Octopuses|Octopusses|Octopie|Octopum
2|What is the plural of "sheep"?|Sheep|Sheeps|Sheepies|Shoop
2|What is the plural of "goose"?|Geese|Gooses|Geeses|Goosen
2|What does "etc." stand for?|Et cetera|Extra texts|Enough to count|Every thing called
2|What does "RSVP" ask you to do?|Reply|Dress smartly|Bring cake|Be quiet
2|What does "BYOB" mean on a party invitation?|Bring your own booze|Bring your older brother|Buy your own burger|Be your own boss
2|What does "SOS" mean?|It's a distress signal|Save our sandwiches|Send out soup|Stop over soon
2|What does "a.m." mean?|Before midday|After midnight snack|At morning|All morning
2|What is a "portmanteau" word, like "brunch"?|Two words squashed together|A word from Portugal|A very long word|A word with no vowels
2|Which two words make "hangry"?|Hungry and angry|Happy and angry|Hanging and hungry|Hand and angry
2|Which number has its letters in alphabetical order?|Forty|Eight|Eleven|Sixty
2|What do you call a very keen reader?|Bookworm|Bookbug|Pageworm|Library rat
3|What is a "pangram"?|A sentence using every letter|A parcel of saucepans|A word of one letter|A telegram from Pan
3|Which common English word has all five vowels in order?|Facetious|Education|Sequoia|Cauliflower
3|What is the dot over an "i" called?|A tittle|A jot|A pip|A speck
3|What is the "#" symbol properly called?|Octothorpe|Ampersand|Tilde|Asterisk
3|What is the "&" symbol called?|Ampersand|Octothorpe|Tilde|Caret
2|Which word is spelled incorrectly in every dictionary?|Incorrectly|Dictionary|Every|Accommodation
2|What is "FOMO"?|Fear of missing out|Friends of my own|Food on my outfit|Fun on Monday only
2|What does a cruciverbalist love?|Crosswords|Crucifixes|Cruises|Crisps`);

  // ---- languages ---------------------------------------------------------------------------------------------------
  const LANG = { fr: ['French', `Hello|Bonjour|1
Goodbye|Au revoir|1
Thank you|Merci|1
Please|S'il vous plaît|1
Yes|Oui|1
Cheese|Fromage|1
Bread|Pain|1
Milk|Lait|1
Water|Eau|1
Egg|Oeuf|1
Apple|Pomme|1
Potato|Pomme de terre|2
Chicken|Poulet|1
Ham|Jambon|2
Ice cream|Glace|1
Cake|Gâteau|1
Chips|Frites|1
Pineapple|Ananas|2
Strawberry|Fraise|2
Snail|Escargot|1
Fish|Poisson|1
Cat|Chat|1
Dog|Chien|1
Horse|Cheval|1
Cow|Vache|2
Pig|Cochon|2
Rabbit|Lapin|2
Bird|Oiseau|2
Duck|Canard|2
House|Maison|1
School|École|1
Book|Livre|1
Car|Voiture|1
Red|Rouge|1
Blue|Bleu|1
Green|Vert|1
White|Blanc|1
Black|Noir|1
Monday|Lundi|1
Friday|Vendredi|2
Sunday|Dimanche|2
One hundred|Cent|1
I am hungry|J'ai faim|1
Toilet paper|Papier toilette|2
Big|Grand|1
Small|Petit|1
Bald|Chauve|3
Belly|Ventre|2
Butterfly|Papillon|2
Umbrella|Parapluie|2
Sun|Soleil|1
Rain|Pluie|2
Birthday|Anniversaire|2
Grandmother|Grand-mère|1
Brother|Frère|1`], es: ['Spanish', `Hello|Hola|1
Goodbye|Adiós|1
Thank you|Gracias|1
Please|Por favor|1
Beer|Cerveza|1
Water|Agua|1
Milk|Leche|1
Cheese|Queso|1
Bread|Pan|1
Chicken|Pollo|1
Ham|Jamón|1
Egg|Huevo|1
Fish|Pescado|2
Apple|Manzana|2
Orange (the fruit)|Naranja|1
Ice cream|Helado|2
Rice|Arroz|1
Potato|Patata|1
Garlic|Ajo|3
Onion|Cebolla|2
Cat|Gato|1
Dog|Perro|1
Horse|Caballo|1
Cow|Vaca|1
Pig|Cerdo|2
Butterfly|Mariposa|2
Bull|Toro|1
House|Casa|1
Beach|Playa|1
Car|Coche|1
Red|Rojo|1
Blue|Azul|1
Green|Verde|1
White|Blanco|1
Black|Negro|1
One|Uno|1
Three|Tres|1
Five|Cinco|1
Ten|Diez|1
Monday|Lunes|2
Friday|Viernes|2
Good night|Buenas noches|1
How are you?|¿Qué tal?|1
I am hungry|Tengo hambre|2
Fat|Gordo|1
Belly|Barriga|3
Friend|Amigo|1
Party|Fiesta|1
Nap|Siesta|1
Tomorrow|Mañana|1
Shoe|Zapato|1
Library|Biblioteca|1
Head|Cabeza|2
Happy birthday|Feliz cumpleaños|2`], it: ['Italian', `Hello or bye|Ciao|1
Goodbye|Arrivederci|1
Thank you|Grazie|1
Please|Per favore|1
Good morning|Buongiorno|1
Cheers!|Salute!|2
Ice cream|Gelato|1
Milk|Latte|1
Water|Acqua|1
Bread|Pane|1
Cheese|Formaggio|2
Chicken|Pollo|2
Fish|Pesce|2
Tomato|Pomodoro|2
Potato|Patata|1
Strawberry|Fragola|3
Wine|Vino|1
Butterflies|Farfalle|2
Little worms|Vermicelli|2
Little ears|Orecchiette|3
Little tongues|Linguine|2
Cat|Gatto|1
Dog|Cane|2
Red|Rosso|1
White|Bianco|1
Green|Verde|1
House|Casa|1
Beautiful|Bella|1
Grandma|Nonna|1
Grandpa|Nonno|1
Boy|Ragazzo|2
Yes|Sì|1
One|Uno|1
Pick me up|Tiramisù|2
Twice cooked|Biscotti|3
Peppers (order it in America by mistake)|Peperoni|3`], de: ['German', `Hello or good day|Guten Tag|1
Goodbye|Auf Wiedersehen|1
Thank you|Danke|1
Please|Bitte|1
Yes|Ja|1
No|Nein|1
Beer|Bier|1
Bread|Brot|1
Water|Wasser|1
Milk|Milch|1
Cheese|Käse|1
Sausage|Wurst|1
Potato|Kartoffel|2
Cake|Kuchen|2
Egg|Ei|2
Dog|Hund|1
Cat|Katze|1
Horse|Pferd|2
Cow|Kuh|1
Butterfly|Schmetterling|2
Squirrel|Eichhörnchen|3
Tortoise (shield toad)|Schildkröte|3
House|Haus|1
Car|Auto|1
Motorway|Autobahn|1
Hospital|Krankenhaus|2
Glove (hand shoe)|Handschuh|2
Fat|Dick|2
Red|Rot|1
Black|Schwarz|1
One|Eins|1
Two|Zwei|1
Father|Vater|1
Mother|Mutter|1
Children|Kinder|1
Christmas|Weihnachten|2
Bless you!|Gesundheit!|1
Cheers!|Prost!|2
Bacon fat you gain when sad (grief bacon)|Kummerspeck|3
Exit|Ausfahrt|2`] };
  for (const id in LANG) { const [n, rows] = LANG[id]; Bank.table('lang' + id, 'en it tier', rows, [{ t: 'lang', s: id, d: 'tier', a: 'it', k: 'en', loose: 1, q: [`How do you say "{en}" in ${n}?`, `What is the ${n} for "{en}"?`] }, { t: 'lang', s: id, d: 'tier', a: 'en', k: 'it', loose: 1, q: [`What does the ${n} "{it}" mean in English?`] }]); }
  Bank.table('hello', 'word lang tier', `Bonjour|French|1
Hola|Spanish|1
Ciao|Italian|1
Guten Tag|German|1
Olá|Portuguese|1
Konnichiwa|Japanese|1
Namaste|Hindi|1
Salaam|Arabic|2
Privet|Russian|2
Merhaba|Turkish|2
Hej|Swedish|2
Ahoj|Czech|3
Yassou|Greek|2
Annyeong|Korean|2
Ni hao|Mandarin Chinese|1
Sawubona|Zulu|3
Jambo|Swahili|2
Aloha|Hawaiian|1
Kia ora|Māori|2
Shalom|Hebrew|1
Dia duit|Irish|3
Bore da (good morning)|Welsh|2
Sawasdee|Thai|2
Xin chào|Vietnamese|3
Szia|Hungarian|3
Hallo|Dutch|2
Dzień dobry|Polish|3`, [{ t: 'lang', s: 'mix', d: 'tier', a: 'lang', k: 'word', q: ['Someone greets you with "{word}". Which language is it?'] }]);
  Bank.table('spoken', 'land lang tier', `Brazil|Portuguese|1
Austria|German|1
Mexico|Spanish|1
Egypt|Arabic|1
Iran|Persian (Farsi)|2
Israel|Hebrew|1
Argentina|Spanish|1
Jamaica|English|1
Angola|Portuguese|2
Mozambique|Portuguese|3
Senegal|French|2
Haiti|Haitian Creole and French|2
Cyprus|Greek and Turkish|2
Netherlands|Dutch|1
Taiwan|Mandarin Chinese|2
Morocco|Arabic|1
Philippines|Filipino and English|2
Kenya|Swahili and English|2
Greenland|Greenlandic|3
Suriname|Dutch|3
Ethiopia|Amharic|3
Pakistan|Urdu|2
Bangladesh|Bengali|2
Chile|Spanish|1
Tunisia|Arabic|2`, [{ t: 'lang', s: 'mix', d: 'tier', a: 'lang', k: 'land', q: ['What is the main or official language of {land}?'] }]);
  Bank.lines('lang', 'mix', `2|Which language did "ketchup" probably come from first?|Chinese|French|German|Italian|From a word for fish sauce.
2|Which language did "pyjamas" and "bungalow" come from?|Hindi|Spanish|Russian|Dutch
2|Which language did "robot" come from?|Czech|Japanese|German|Latin|It means forced work.
2|Which language did "kindergarten" come from?|German|Dutch|Danish|Latin
2|Which language did "algebra" and "sugar" come from?|Arabic|Greek|Chinese|French
2|What does "sushi" actually refer to?|The sour rice|The raw fish|The seaweed|The chopsticks
2|What does "karaoke" mean in Japanese?|Empty orchestra|Bad singing|Loud night|Drunk uncle
2|What does "tsunami" mean in Japanese?|Harbour wave|Big wet|Angry sea|Fast water
2|What does "Sahara" mean in Arabic?|Desert|Sand|Hot|Camel park|So the Sahara Desert is the Desert Desert.
2|What does "naan" mean, making "naan bread" silly?|Bread|Curry|Oven|Hot
2|What does "chai" mean, making "chai tea" silly?|Tea|Milk|Spice|Hot
2|Which alphabet is used to write Russian?|Cyrillic|Latin|Greek|Arabic
2|Which language is read from right to left?|Arabic|Greek|Russian|Hindi
3|Which language is spoken in Barcelona alongside Spanish?|Catalan|Basque|Galician|Portuguese
3|What is the made-up language invented in 1887 to unite the world?|Esperanto|Klingon|Elvish|Interlingo
3|Which made-up language do warriors speak in Star Trek?|Klingon|Dothraki|Na'vi|Simlish
3|What does "hygge" mean in Danish?|Cosiness|Hugging|Hunger|Holiday`);

  // ---- emoji -------------------------------------------------------------------------------------------------------------
  Bank.table('emofilm', 'pic a tier', `🦁👑|The Lion King|1
🧊🚢💔|Titanic|1
❄️👸⛄|Frozen|1
🐠🔍|Finding Nemo|1
🦈🏖️😱|Jaws|1
👻🔫🚫|Ghostbusters|1
🕷️🧑|Spider-Man|1
🦇🧑|Batman|1
🧙‍♂️💍🌋|The Lord of the Rings|1
⚡👓🧙|Harry Potter|1
🤡🎈|It|1
🎈🏠👴|Up|1
🐀👨‍🍳🍲|Ratatouille|1
🦖🏝️|Jurassic Park|1
🏠🎄👦😱|Home Alone|1
🍫🏭🎩|Charlie and the Chocolate Factory|1
👽📞🏠|E.T.|1
🐼🥋|Kung Fu Panda|1
👠🎀💃🏖️|Barbie|2
🥊🏃‍♂️🥩|Rocky|2
🐝🎬|Bee Movie|1
🧸🚀🤠|Toy Story|1
🚗⚡🏁|Cars|1
🐷🕸️🕷️|Charlotte's Web|2
🐶🐶🐶101|101 Dalmatians|1
👸🍎7️⃣|Snow White|1
👠🎃🕛|Cinderella|1
🧜‍♀️🦀🌊|The Little Mermaid|1
👸📚🌹👹|Beauty and the Beast|1
🧞‍♂️🪔🐒|Aladdin|1
🐘👂🎪|Dumbo|1
🤥👃🪵|Pinocchio|1
🌪️👠🦁🤖|The Wizard of Oz|1
🦍🏙️✈️|King Kong|1
🏴‍☠️⚓🚢|Pirates of the Caribbean|1
🤖❤️🌱|WALL-E|2
🚗⏰⚡|Back to the Future|2
🧟🌍💉|World War Z|3
🕶️💊🐇|The Matrix|2
👔🕶️👽|Men in Black|1
🃏🦇🌃|The Dark Knight|2
🏃🪶🍫🪑|Forrest Gump|3
🔪🚿😱|Psycho|2
👶💼|The Boss Baby|1
🐧🐧💃|Happy Feet|2
🐧🦁🦓🦒🚢|Madagascar|1
🌊🧭👧🐔|Moana|1
😡😢😱🤢😄🧠|Inside Out|1
🟡👓🍌|Despicable Me|1
💚👹🫏|Shrek|1
🐉🪽👦|How to Train Your Dragon|2
🎩☂️👩🧹|Mary Poppins|2
👩‍🌾🎵⛰️|The Sound of Music|3
🧠🧟‍♂️🍺🏏|Shaun of the Dead|3
🎤👑🎸Q|Bohemian Rhapsody|3
🐻🥪🚉|Paddington|1
👦🌳🐻🐯|The Jungle Book|1
🤖🔫😎|The Terminator|2
✈️🕶️🏍️|Top Gun|1
👩‍⚖️👛🐕|Legally Blonde|2
🏹🔥👧|The Hunger Games|1
🧛❤️👧🐺|Twilight|1
🎲🦏🌴|Jumanji|1
🟩⛏️🎬|A Minecraft Movie|1
🍩👨‍👩‍👧‍👦🟡🎬|The Simpsons Movie|1
🧹💚👠🎶|Wicked|1
🐔🏃🥧|Chicken Run|2
🧊🦣🐿️|Ice Age|1
🦸👨‍👩‍👧‍👦|The Incredibles|1
💀🎸🌼|Coco|2
🎅👔🧝🍝|Elf|1
🔨⚡🦸‍♂️|Thor|1
🟢👊😡|The Incredible Hulk|1
🐜🧑|Ant-Man|1
🐈‍⬛🐾👑|Black Panther|1
👨‍🚀🥔🔴|The Martian|2
🐳👦🌊|Free Willy|2`, [{ t: 'emoji', s: 'film', d: 'tier', a: 'a', k: 'pic', pic: 'emoji:{pic}', q: ['Which film is this?', 'Guess the film!', 'What film do these emojis spell out?'] }]);
  Bank.table('emosong', 'pic a tier', `☔☂️👩|Umbrella|1
💎💎|Diamonds|1
🎆🎇|Firework|1
👶👶👶|Baby|1
🍉🍬|Watermelon Sugar|1
🙈💡💡|Blinding Lights|2
🌊🎸🏄|Surfin' U.S.A.|3
👑💃|Dancing Queen|1
🦁😴🌙|The Lion Sleeps Tonight|1
🐅👁️|Eye of the Tiger|1
⬆️🏢🕺🎩|Uptown Funk|2
🧊🧊👶|Ice Ice Baby|1
🤠🐎🛣️|Old Town Road|1
🌹🌹💋|Kiss from a Rose|3
💔💓|Achy Breaky Heart|3
🐕🐕❓🚪|Who Let the Dogs Out|1
👉☀️🎸|Here Comes the Sun|2
🟣🌧️|Purple Rain|1
🟡🚢🌊|Yellow Submarine|1
🎹👨|Piano Man|2
🚀👨|Rocket Man|1
🔥🔥🎂🚫|We Didn't Start the Fire|3
🏨🌴☀️|Hotel California|1
🪜☁️|Stairway to Heaven|1
🚶‍♂️🌞|Walking on Sunshine|1
💃🕺🌙🔥|Dance the Night|3
🌙🔥🕺|Dancing in the Moonlight|2
📞🤙🤷|Call Me Maybe|1
🐦🪶|Birds of a Feather|1
🌼💐💸|Flowers|1
☕☕|Espresso|1
👶🦈|Baby Shark|1
🧱🧱🧱|Another Brick in the Wall|2
🦁📣|Roar|2
⏰⏰📢☀️|Wake Me Up|2
🏚️💥⚽|Wrecking Ball|2
🎃🧟‍♂️🌙💃|Thriller|1
😀👏|Happy|1
🌧️👨👨👨|It's Raining Men|1
1️⃣👧🧍‍♀️💍|Single Ladies|2
🌎🌍🌏🎶👫|We Are the World|3
🕯️💨🌬️|Candle in the Wind|2
🐎🏇🎠🇰🇷|Gangnam Style|2
🎤🌧️☂️🕺|Singin' in the Rain|3
🥶🌬️❄️🙅‍♀️|Let It Go|1
🏠🔝🎅🐾|Up on the Housetop|3
🎅👶🎄🏙️|Santa Claus Is Comin' to Town|2
🔔🔔🎄|Jingle Bells|1
⚫🐑🧶|Baa, Baa, Black Sheep|1`, [{ t: 'emoji', s: 'song', d: 'tier', a: 'a', k: 'pic', pic: 'emoji:{pic}', q: ['Which song is this?', 'Name that tune!', 'What song do these emojis spell out?'] }]);
  Bank.table('emomix', 'pic a kind tier', `🔥🐶|Hot dog|x|1
🍯🌙|Honeymoon|x|1
🧈🪰|Butterfly|x|1
🐱🐟|Catfish|x|1
⭐🐟|Starfish|x|1
☀️🌼|Sunflower|x|1
👂💍|Earring|x|1
🌧️🏹|Rainbow|x|1
🔑📋|Keyboard|x|2
🦶⚽|Football|x|1
🧺⚽|Basketball|x|1
🥞📅|Pancake Day|x|1
🐄👦|Cowboy|x|1
🐎👟|Horseshoe|x|1
🔥🚒👨|Fireman|x|1
🌊🐎|Seahorse|x|1
💡🏠|Lighthouse|x|1
🥚🌱|Eggplant|x|1
🧀🍔|Cheeseburger|x|1
🐟🍟|Fish and chips|x|1
🥜🧈|Peanut butter|x|1
🍏🥧|Apple pie|x|1
👁️🍦|Ice cream|x|2
🫖🥄|Teaspoon|x|1
🤚👜|Handbag|x|1
🦷🪥|Toothbrush|x|1
🚽📜|Toilet roll|x|1
🌙💡|Moonlight|x|1
❄️🧍|Snowman|x|1
🐻🫂|Bear hug|x|1
🧠⛈️|Brainstorm|x|2
🐉🪰|Dragonfly|x|1
🍇🌳|Grapevine|x|3
🏖️⚽|Beach ball|x|1
🔔🫑|Bell pepper|x|1
🌶️❄️|Chilli flakes|x|3
🍔👑|Burger King|x|1
🍕🏠|Pizza Hut|x|1
🚇🥪|Subway|x|1
📖😀|Facebook|x|1
👻💬|Snapchat|x|1
🍎💻|Apple Mac|x|1
🐦💙|Twitter|x|1
🔴▶️|YouTube|x|1
⭐💵|Starbucks|x|1
📸❤️|Instagram|x|1
🎵⏰|TikTok|x|1
🐺🧥🐑|Wolf in sheep's clothing|x|2
🐱👜🚪|Let the cat out of the bag|x|2
🐘🛋️|The elephant in the room|x|1
🍰🍰🤏|Piece of cake|x|2
🌧️🐱🐶|Raining cats and dogs|x|1
🥚🥚🧺|All your eggs in one basket|x|1
🐂🍽️🏪|Bull in a china shop|x|2
🐦✋🌳🐦🐦|A bird in the hand|x|2
🙈🙉🙊|Three wise monkeys|x|1`, [{ t: 'emoji', s: 'mix', d: 'tier', a: 'a', k: 'pic', pic: 'emoji:{pic}', q: ['Put the emojis together. What do you get?', 'What do these emojis say?', 'Crack the emoji code!'] }]);
  Bank.table('emoland', 'pic a tier', `🥐🗼🧀|France|1
🍕🛵🤌|Italy|1
🦘🏄🕷️|Australia|1
🍣🗻🌸|Japan|1
🌮🌵💀|Mexico|1
🍁🏒🥞|Canada|1
☕👑🌧️|England|1
🦄🥃🏰|Scotland|2
🐂💃🥘|Spain|1
⚽🎭🌴|Brazil|1
🐼🥟🐉|China|1
🐫🔺☀️|Egypt|1
🍺🥨🏎️|Germany|1
🐘🍛🕌|India|1
🧇🍫🍟|Belgium|2
🌷🚲🧀|Netherlands|1
🧀⛰️🍫|Switzerland|1
🥝🐑🏉|New Zealand|1
🍀🍺🎻|Ireland|1
🦁🦓🏃|Kenya|2
🗽🍔🤠|United States|1
🌋❄️♨️|Iceland|2
🧿🥙🎈|Turkey|3
🏛️🫒🌊|Greece|1`, [{ t: 'emoji', s: 'mix', d: 'tier', a: 'a', k: 'pic', pic: 'emoji:{pic}', q: ['Which country do these emojis describe?'] }]);

  // ---- brain teasers -------------------------------------------------------------------------------------------------------------
  const nums = (r, a, gaps) => { const s = new Set([a]), w = []; for (const g of r.shuffle(gaps)) { const v = a + g; if (v > 0 && !s.has(v)) { s.add(v); w.push(v); } if (w.length > 2) break; } let k = 1; while (w.length < 3) { if (!s.has(a + k)) { s.add(a + k); w.push(a + k); } k++; } return w; };
  const THINGS = ['burgers', 'pizzas', 'doughnuts', 'nuggets', 'tacos', 'sausages', 'cupcakes', 'kebabs', 'hot dogs', 'pies'];
  Bank.gen('brain', 'sum', 1, 'add', 90, r => { const x = r.int(12, 69), y = r.int(13, 58), a = x + y; return { t: `Quick! What is ${x} + ${y}?`, a, w: nums(r, a, [-10, 10, -1, 1, 2, -2]) }; });
  Bank.gen('brain', 'sum', 1, 'takeaway', 60, r => { const y = r.int(12, 48), a = r.int(11, 60), f = r.pick(THINGS); return { t: `You have ${a + y} ${f} and you eat ${y}. How many are left?`, a, w: nums(r, a, [-10, 10, -1, 1, 2]) }; });
  Bank.gen('brain', 'sum', 2, 'times', 90, r => { const x = r.int(6, 14), y = r.int(6, 12), a = x * y; return { t: `What is ${x} × ${y}?`, a, w: nums(r, a, [-x, x, y, -y, 2, -2, 10]) }; });
  Bank.gen('brain', 'sum', 2, 'share', 50, r => { const p = r.int(3, 9), a = r.int(6, 15), f = r.pick(THINGS); return { t: `${p} fatties share ${p * a} ${f} equally. How many each?`, a, w: nums(r, a, [-1, 1, 2, -2, 3]) }; });
  Bank.gen('brain', 'sum', 2, 'percent', 50, r => { const p = r.pick([10, 20, 25, 50, 75]), n = r.int(2, 20) * 20, a = p * n / 100; return { t: `What is ${p}% of ${n}?`, a, w: nums(r, a, [-10, 10, 5, -5, 20, 4]) }; });
  Bank.gen('brain', 'sum', 2, 'change', 40, r => { const c = r.int(23, 98) * 5, n = c < 500 ? 5 : 10, a = n * 100 - c, m = v => '£' + (v / 100).toFixed(2); return { t: `Your kebab costs ${m(c)}. You pay with £${n}. How much change?`, a: m(a), w: nums(r, a, [10, -10, 100, -100, 50, 5]).map(m) }; });
  Bank.gen('brain', 'sum', 3, 'order', 50, r => { const x = r.int(2, 9), y = r.int(3, 9), z = r.int(2, 9), a = x + y * z; return { t: `Careful! What is ${x} + ${y} × ${z}?`, a, w: nums(r, a, [(x + y) * z - a, z, -z, 1, -1, 10]) }; });
  Bank.gen('brain', 'sum', 3, 'square', 30, r => { const x = r.int(11, 25), a = x * x; return { t: `What is ${x} squared?`, a, w: nums(r, a, [-10, 10, x, -x, 20, -21]) }; });
  Bank.gen('brain', 'sum', 3, 'both', 40, r => { const x = r.int(3, 8), y = r.int(4, 9), z = r.int(5, 30), f = r.pick(THINGS), a = x * y - z > 0 ? x * y - z : x * y; return x * y - z > 0 ? { t: `${x} boxes with ${y} ${f} in each. You secretly eat ${z}. How many are left?`, a, w: nums(r, a, [-2, 2, x, y, 10]) } : { t: `${x} boxes with ${y} ${f} in each. How many ${f}?`, a, w: nums(r, a, [-x, x, y, 2]) }; });
  Bank.gen('brain', 'next', 1, 'seq', 60, r => { const s = r.int(1, 20), k = r.int(2, 9), l = [0, 1, 2, 3].map(i => s + i * k), a = s + 4 * k; return { t: `What comes next? ${l.join(', ')}, ...`, a, w: nums(r, a, [-1, 1, 2, k, -k]) }; });
  Bank.gen('brain', 'next', 2, 'dbl', 24, r => { const s = r.int(1, 9), k = r.pick([2, 2, 3]), l = [0, 1, 2, 3].map(i => s * k ** i), a = s * k ** 4; return { t: `What comes next? ${l.join(', ')}, ...`, a, w: nums(r, a, [-s, s * 2, -s * 3, 2, 10]) }; });
  Bank.gen('brain', 'next', 2, 'down', 40, r => { const k = r.int(3, 12), a = r.int(1, 30), l = [4, 3, 2, 1].map(i => a + i * k); return { t: `What comes next? ${l.join(', ')}, ...`, a, w: nums(r, a, [-1, 1, 2, k, 3]) }; });
  Bank.gen('brain', 'next', 3, 'grow', 30, r => { const s = r.int(1, 9), k = r.int(1, 4); let v = s; const l = [v]; for (let i = 1; i < 6; i++) { v += k + i; l.push(v); } return { t: `What comes next? ${l.slice(0, 5).join(', ')}, ...`, a: l[5], w: nums(r, l[5], [-1, 1, 2, -2, k]) }; });
  Bank.gen('brain', 'next', 3, 'fib', 16, r => { const l = [r.int(1, 6), r.int(2, 8)]; while (l.length < 6) l.push(l[l.length - 1] + l[l.length - 2]); return { t: `What comes next? ${l.slice(0, 5).join(', ')}, ...`, a: l[5], w: nums(r, l[5], [-1, 1, 2, -3, 4]) }; });
  const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  Bank.gen('brain', 'next', 2, 'abc', 40, r => { const k = r.int(2, 4), s = r.int(0, 25 - k * 4), a = AZ[s + 4 * k], w = r.shuffle([-1, 1, 2, -2, -3]).map(d => AZ[s + 4 * k + d]).filter(Boolean).slice(0, 3); return { t: `What comes next? ${[0, 1, 2, 3].map(i => AZ[s + i * k]).join(', ')}, ...`, a, w }; });
  Bank.gen('brain', 'sum', 2, 'clock', 40, r => { const h = r.int(1, 11), m = r.pick([0, 15, 30, 45, 10, 50]), add = r.pick([25, 35, 40, 55, 70, 95, 110]), f = (h, m) => `${h}:${String(m).padStart(2, '0')}`, t = h * 60 + m + add, g = x => f(((Math.floor(x / 60) + 11) % 12) + 1, x % 60); return { t: `The pizza went in at ${f(h, m)}. It takes ${add} minutes. When is it ready?`, a: g(t), w: r.shuffle([10, -10, 60, -5, 15]).slice(0, 3).map(d => g(t + d)) }; });
  Bank.gen('brain', 'sum', 2, 'more', 40, r => { const v = r.shuffle([1, 2, 3, 4]).map(() => 0); const set = new Set(); while (set.size < 4) { const x = r.int(11, 29), y = r.int(2, 9); set.add(x * y > 60 ? `${x} × ${y}` : `${x} + ${y * 7}`); } const val = e => e.includes('×') ? e.split(' × ').reduce((a, b) => a * b) : e.split(' + ').reduce((a, b) => +a + +b), l = [...set].sort((a, b) => val(b) - val(a)); return val(l[0]) === val(l[1]) ? { t: 'What is half of 90?', a: 45, w: [40, 50, 55] } : { t: 'Which of these is the biggest?', a: l[0], w: l.slice(1) }; });
  Bank.gen('brain', 'odd', 1, 'odd', 60, r => { const G = [['Apple', 'Banana', 'Pear', 'Cherry', 'Mango', 'Grape'], ['Lion', 'Tiger', 'Leopard', 'Cheetah', 'Jaguar'], ['Violin', 'Guitar', 'Cello', 'Harp', 'Ukulele'], ['France', 'Spain', 'Italy', 'Portugal', 'Greece'], ['Mars', 'Venus', 'Saturn', 'Jupiter', 'Neptune'], ['Hammer', 'Saw', 'Drill', 'Spanner', 'Chisel'], ['Tennis', 'Cricket', 'Rugby', 'Golf', 'Hockey'], ['Trout', 'Salmon', 'Cod', 'Haddock', 'Tuna'], ['Red', 'Green', 'Yellow', 'Purple', 'Blue'], ['Doctor', 'Teacher', 'Plumber', 'Builder', 'Nurse'], ['Car', 'Bus', 'Lorry', 'Van', 'Taxi'], ['Carrot', 'Potato', 'Leek', 'Cabbage', 'Turnip'], ['Triangle', 'Square', 'Circle', 'Hexagon', 'Pentagon'], ['Eagle', 'Robin', 'Pigeon', 'Owl', 'Seagull'], ['January', 'June', 'August', 'October', 'May'], ['Shirt', 'Trousers', 'Hat', 'Socks', 'Jumper'], ['Table', 'Chair', 'Sofa', 'Wardrobe', 'Bed'], ['Cola', 'Lemonade', 'Tea', 'Coffee', 'Milk'], ['Ant', 'Bee', 'Wasp', 'Beetle', 'Moth'], ['London', 'Paris', 'Rome', 'Berlin', 'Madrid'], ['Nose', 'Elbow', 'Knee', 'Ear', 'Ankle'], ['Cheddar', 'Brie', 'Edam', 'Gouda', 'Feta'], ['Rose', 'Tulip', 'Daisy', 'Lily', 'Daffodil'], ['Pound', 'Euro', 'Dollar', 'Yen', 'Rupee']], a = r.pick(G), b = r.pick(G.filter(x => x !== a)); return { t: 'Which is the odd one out?', a: r.pick(b), w: r.shuffle(a).slice(0, 3) }; });
  Bank.lines('brain', 'odd', `2|Which is the odd one out?|Tomato|Carrot|Potato|Onion|It's a fruit.
2|Which is the odd one out?|Dolphin|Shark|Tuna|Salmon|It's a mammal.
2|Which is the odd one out?|Bat|Eagle|Owl|Robin|It's not a bird.
2|Which is the odd one out?|Penguin|Eagle|Swan|Robin|It can't fly.
2|Which is the odd one out?|Spider|Ant|Bee|Beetle|It has eight legs.
2|Which is the odd one out?|Trumpet|Violin|Cello|Guitar|No strings.
2|Which is the odd one out?|9|3|7|11|It's not prime.
2|Which is the odd one out?|15|16|25|36|It's not a square number.
2|Which is the odd one out?|21|12|18|30|It's not even.
2|Which is the odd one out?|Africa|Kenya|Egypt|Nigeria|It's a continent.
2|Which is the odd one out?|Sydney|Canberra|Paris|Tokyo|It's not a capital.
2|Which is the odd one out?|Moon|Mars|Venus|Earth|It's not a planet.
2|Which is the odd one out?|Water|Iron|Gold|Oxygen|It's not an element.
2|Which is the odd one out?|Cube|Circle|Square|Triangle|It's 3D.
2|Which is the odd one out?|Whisper|Shout|Yell|Scream|It's quiet.
2|Which is the odd one out?|Peanut|Almond|Walnut|Hazelnut|It's really a bean that grows underground.
3|Which is the odd one out?|Titan|Phobos|Deimos|Ganymede and friends are not here, but Mars|Titan`.split('\n').slice(0, -1).join('\n'));
  Bank.lines('brain', 'riddle', `1|What has keys but can't open locks?|A piano|A jailer|A door|A map
1|What gets wetter the more it dries?|A towel|A sponge cake|The sun|A hairdryer
1|What has hands but can't clap?|A clock|A glove|A crab|A statue
1|What has to be broken before you can use it?|An egg|A plate|A pencil|A promise
1|What is full of holes but still holds water?|A sponge|A net|A bucket|Swiss cheese
1|What goes up but never comes down?|Your age|A balloon|The temperature|A lift
1|What has a neck but no head?|A bottle|A giraffe|A worm|A hat
1|What can you catch but not throw?|A cold|A ball|A bus|A frisbee
1|What has one eye but can't see?|A needle|A pirate|A potato|A camera
1|What has teeth but can't bite?|A comb|A shark|A baby|A sandwich
2|What has cities but no houses, forests but no trees, and water but no fish?|A map|A painting|A desert|A dream
2|What comes once in a minute, twice in a moment, but never in a thousand years?|The letter M|A second|A hiccup|A birthday
2|What gets bigger the more you take away?|A hole|A pie|A loan|A shadow
2|The more you take, the more you leave behind. What are they?|Footsteps|Chips|Photos|Naps
2|What belongs to you, but other people use it more than you do?|Your name|Your phone|Your toothbrush|Your sofa
2|What can travel round the world while staying in a corner?|A stamp|A spider|A globe|A snail
2|I have a tail and a head, but no body. What am I?|A coin|A snake|A comet|A cat
2|What begins with T, ends with T, and has T in it?|A teapot|A toilet|A tyrant|A tent|It's full of tea.
2|How many months have 28 days?|All of them|One|Two|Six
2|If you overtake the person in second place, what place are you in?|Second|First|Third|Last
2|A farmer has 17 sheep and all but 9 run away. How many are left?|9|8|17|0
2|Which weighs more: a kilo of burgers or a kilo of feathers?|They weigh the same|The burgers|The feathers|Depends on the sauce
2|How many times can you take 5 away from 25?|Once|Five times|Four times|Never|After that it is 20.
2|What word is always pronounced wrong?|Wrong|Worcester|Pneumonia|Quinoa
2|If a red house is made of red bricks and a blue house of blue bricks, what is a greenhouse made of?|Glass|Green bricks|Plants|Wood
2|What invention lets you look right through a wall?|A window|X-ray glasses|A drill|A mirror
2|Mary's father has five daughters: Nana, Nene, Nini, Nono and...?|Mary|Nunu|Nina|Nancy
2|What can fill a room but takes up no space?|Light|Water|A fat man|Air
2|Where does today come before yesterday?|In the dictionary|On Mars|In Australia|In a diary
2|What kind of room has no doors or windows?|A mushroom|A bathroom|A ballroom|A classroom
2|What do you throw out when you want to use it, but take in when you don't?|An anchor|A net|A bin bag|A boomerang
2|What runs but never walks, and has a mouth but never talks?|A river|A dog|A nose|A clock
3|If two's company and three's a crowd, what are four and five?|Nine|A party|A queue|A five-a-side team
3|What five-letter word gets shorter when you add two letters?|Short|Small|Quick|Teeny
3|I'm light as a feather, but nobody can hold me for more than a few minutes. What am I?|Breath|A thought|A bubble|A cloud
3|A bat and a ball cost £1.10. The bat costs £1 more than the ball. How much is the ball?|5p|10p|1p|15p
3|If five machines make five pies in five minutes, how long do 100 machines take to make 100 pies?|5 minutes|100 minutes|20 minutes|500 minutes
3|A lily pad doubles in size every day and covers the lake on day 48. When was it half covered?|Day 47|Day 24|Day 46|Day 12
3|You enter a dark room with one match, a candle, a lamp and a fire. What do you light first?|The match|The candle|The lamp|The fire`);
  Bank.lines('brain', 'next', `1|What comes next? Monday, Tuesday, Wednesday, ...|Thursday|Friday|Sunday|Saturday
1|What comes next? Spring, summer, autumn, ...|Winter|Easter|Christmas|Rain
2|What comes next? O, T, T, F, F, S, S, ...|E|N|T|O|One, two, three, four, five, six, seven... eight!
2|What comes next? J, F, M, A, M, J, J, ...|A|S|O|J|The months of the year.
2|What comes next? M, T, W, T, F, S, ...|S|M|T|W|The days of the week.
2|What comes next? Red, orange, yellow, green, ...|Blue|Purple|Pink|Black|The rainbow.
2|What comes next? 1, 4, 9, 16, ...|25|20|24|32
2|What comes next? 2, 3, 5, 7, 11, ...|13|12|15|14|Prime numbers.
2|What comes next? Mercury, Venus, Earth, ...|Mars|Jupiter|Saturn|The Moon
2|What comes next? Breakfast, brunch, lunch, ...|Afternoon tea|Bedtime|Breakfast|Exercise
3|What comes next? 1, 1, 2, 3, 5, 8, ...|13|11|12|16
3|What comes next? 1, 8, 27, 64, ...|125|81|100|128
3|What comes next? Triangle, square, pentagon, hexagon, ...|Heptagon|Octagon|Nonagon|Decagon
3|What comes next? Do, re, mi, fa, so, ...|La|Ti|Do|Fa`);
})();
