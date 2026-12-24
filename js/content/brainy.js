/* Facts for the brainy mini-games (the questions made from them turn up in the quizzes too). Everything here is chosen to be hard to argue with. */
(() => {
  // ---- numbers: which is more? ---------------------------------------------------------------------
  Bank.most('calories', { t: 'food', s: 'mix', d: 2, q: 'Gram for gram, which of these has the most calories?', low: 'Gram for gram, which of these has the fewest calories?', unit: 'calories in 100 grams, roughly', gap: 1.4, ask: 'Guess the calories in 100 grams', per: 'calories', from: 12 }, `Olive oil|884
  Butter|717
  Mayonnaise|680
  Walnuts|654
  Peanut butter|588
  Crisps|536
  Milk chocolate|535
  Doughnuts|421
  Croissants|406
  Cheddar cheese|403
  Sugar|387
  Marshmallows|318
  Chips|312
  Honey|304
  Pizza|266
  White bread|265
  Vanilla ice cream|207
  Roast chicken|190
  Avocado|160
  Boiled egg|155
  Boiled rice|130
  Bananas|89
  Boiled potatoes|87
  Grapes|69
  Apples|52
  Oranges|47
  Carrots|41
  Broccoli|34
  Strawberries|32
  Watermelon|30
  Mushrooms|22
  Tomatoes|18
  Cucumber|15`);
  Bank.most('people', { t: 'geo', s: 'world', d: 2, q: 'Which of these countries has the most people?', low: 'Which of these countries has the fewest people?', unit: 'million people, roughly', gap: 1.3, ask: 'Guess how many million people live here', per: 'million', from: 5 }, `India|1450
  China|1410
  United States|343
  Indonesia|283
  Pakistan|251
  Nigeria|232
  Brazil|212
  Bangladesh|173
  Russia|144
  Mexico|131
  Japan|124
  Egypt|116
  Vietnam|101
  Germany|84
  Thailand|72
  United Kingdom|69
  France|68
  South Africa|64
  Italy|59
  Spain|48
  Argentina|46
  Canada|41
  Poland|38
  Australia|27
  Netherlands|18
  Belgium|12
  Sweden|10.6
  Greece|10.3
  Switzerland|9
  Denmark|6
  Norway|5.6
  Ireland|5.3
  Jamaica|2.8
  Malta|0.55
  Iceland|0.39
  Monaco|0.04`);

  Bank.most('born', { t: 'celeb', s: 'mix', d: 2, q: 'Who was born most recently?', low: 'Who was born first?', gap: 1.0021 }, `Albert Einstein|1879
  Charlie Chaplin|1889
  Walt Disney|1901
  David Attenborough|1926
  Elvis Presley|1935
  Morgan Freeman|1937
  Bruce Lee|1940
  Pelé|1940
  Muhammad Ali|1942
  Paul McCartney|1942
  Stephen Hawking|1942
  Mick Jagger|1943
  Bob Marley|1945
  Donald Trump|1946
  Sylvester Stallone|1946
  Freddie Mercury|1946
  Arnold Schwarzenegger|1947
  Elton John|1947
  King Charles III|1948
  Samuel L. Jackson|1948
  Bill Gates|1955
  Rowan Atkinson|1955
  Tom Hanks|1956
  Madonna|1958
  Michael Jackson|1958
  Simon Cowell|1959
  Diego Maradona|1960
  Jeremy Clarkson|1960
  Barack Obama|1961
  Princess Diana|1961
  Tom Cruise|1962
  Brad Pitt|1963
  Michael Jordan|1963
  Johnny Depp|1963
  Keanu Reeves|1964
  J. K. Rowling|1965
  Robert Downey Jr.|1965
  Gordon Ramsay|1966
  Mike Tyson|1966
  Will Smith|1968
  Jay-Z|1969
  Elon Musk|1971
  Snoop Dogg|1971
  Eminem|1972
  Dwayne "The Rock" Johnson|1972
  Leonardo DiCaprio|1974
  David Beckham|1975
  Tiger Woods|1975
  Jamie Oliver|1975
  Ryan Reynolds|1976
  Kanye West|1977
  Shakira|1977
  Beyoncé|1981
  Serena Williams|1981
  Roger Federer|1981
  Prince William|1982
  Amy Winehouse|1983
  Chris Hemsworth|1983
  Mark Zuckerberg|1984
  LeBron James|1984
  Cristiano Ronaldo|1985
  Lewis Hamilton|1985
  Drake|1986
  Lady Gaga|1986
  Usain Bolt|1986
  Lionel Messi|1987
  Adele|1988
  Rihanna|1988
  Taylor Swift|1989
  Daniel Radcliffe|1989
  Emma Watson|1990
  Margot Robbie|1990
  Ed Sheeran|1991
  Neymar|1992
  Ariana Grande|1993
  Harry Kane|1993
  KSI|1993
  Harry Styles|1994
  Justin Bieber|1994
  Dua Lipa|1995
  Timothée Chalamet|1995
  Tom Holland|1996
  Zendaya|1996
  MrBeast|1998
  Kylian Mbappé|1998
  Sabrina Carpenter|1999
  Erling Haaland|2000
  Billie Eilish|2001
  Bukayo Saka|2001
  Greta Thunberg|2003
  Jude Bellingham|2003
  Millie Bobby Brown|2004
  Lamine Yamal|2007`);
  Bank.most('london', { t: 'geo', s: 'world', d: 2, q: 'Which of these cities is furthest from London?', low: 'Which of these cities is closest to London?', unit: 'km from London, roughly', gap: 1.3 }, `Brighton|76
  Birmingham|162
  Cardiff|210
  Manchester|260
  Paris|340
  Dublin|460
  Edinburgh|530
  Berlin|930
  Barcelona|1140
  Oslo|1150
  Rome|1430
  Lisbon|1580
  Reykjavik|1890
  Athens|2390
  Moscow|2500
  Istanbul|2500
  Cairo|3510
  Dubai|5470
  New York|5570
  Toronto|5710
  Nairobi|6820
  Miami|7130
  Mumbai|7190
  Beijing|8140
  Los Angeles|8760
  Mexico City|8930
  Rio de Janeiro|9280
  Bangkok|9530
  Tokyo|9560
  Cape Town|9670
  Buenos Aires|11130
  Honolulu|11630
  Perth|14480
  Sydney|16990
  Auckland|18340`);
  Bank.most('count', { t: 'gk', s: 'mix', d: 2, q: 'Of which of these are there the most?', low: 'Of which of these are there the fewest?', gap: 1.15 }, `Hearts in an octopus|3
  Strings on a violin|4
  Rings in the Olympic logo|5
  Players in a basketball team|5
  Wives of Henry VIII|6
  Strings on a guitar|6
  Zeros in a million|6
  Snow White's dwarfs|7
  Harry Potter books|7
  Months with 31 days|7
  Legs on a spider|8
  Planets in our solar system|8
  Legs on a lobster|10
  Players in a football team|11
  Stripes on the US flag|13
  Red balls in snooker|15
  Holes on a golf course|18
  Dots on a dice|21
  Letters in the alphabet|26
  Countries in the EU|27
  Teeth in a grown-up's mouth|32
  Pieces in a chess set|32
  States in the USA|50
  Weeks in a year|52
  Cards in a pack|52
  Countries in Africa|54
  Squares on a chessboard|64
  Keys on a piano|88
  Minutes in a football match|90
  Years in a century|100
  Dalmatians in the film|101
  Elements in the periodic table|118
  Hours in a week|168
  Countries in the United Nations|193
  Bones in a grown-up's body|206
  Degrees in a circle|360
  Days in a year|365
  Grams in a kilo|1000
  Minutes in a day|1440
  Seconds in an hour|3600`);
  Bank.most('hot', { t: 'sci', s: 'mix', only: 1 }, `Deep space|-270
  Liquid nitrogen|-196
  The Moon at night|-130
  The coldest day ever on Earth|-89
  The inside of a freezer|-18
  The inside of a fridge|4
  Room temperature|20
  Your body|37
  The hottest day ever on Earth|57
  A sauna|80
  Boiling water|100
  The Moon at midday|120
  Oil for frying chips|180
  The surface of Venus|465
  Lava|1100
  Melted iron|1538
  An old light bulb's wire|2500
  The surface of the Sun|5500
  A bolt of lightning|30000
  The middle of the Sun|15000000`);
  Bank.most('loud', { t: 'sci', s: 'mix', only: 1 }, `Quiet breathing|10
  A whisper|30
  A library|40
  Rain|50
  Normal chatting|60
  A vacuum cleaner|75
  A lawnmower|90
  A chainsaw|110
  The loudest snore ever|111.6
  The loudest burp ever|112
  An ambulance siren|120
  A jet plane taking off|140
  A space rocket taking off|180`);

  // ---- true or false? The daft ones are usually true. -------------------------------------------------------------
  Bank.truths(`1|A baby echidna is called a puggle.|T|It looks like one, too.
  1|Flamingos eat with their heads upside down.|T|
  2|Sea otters hold hands while they sleep.|T|So that they don't drift apart.
  2|A snail has thousands of teeth.|T|They're on its tongue.
  1|Owls can turn their heads all the way round, a full 360 degrees.|F|About 270 degrees. Still creepy.
  2|Cats can't taste sweet things.|T|Poor cats.
  1|Giraffes have more neck bones than people do.|F|Both have seven. Theirs are just massive.
  1|Hummingbirds can fly backwards.|T|
  1|Camels keep water in their humps.|F|It's fat. We keep ours everywhere.
  2|Tigers have stripy skin under their stripy fur.|T|
  2|A group of owls is called a parliament.|T|
  1|Dogs can only see in black and white.|F|They can see blues and yellows.
  2|Penguins have knees.|T|Hidden under all that tummy.
  2|Horses can't throw up.|T|Food only goes one way.
  1|Sharks have no bones at all.|T|Their skeletons are bendy cartilage, like your nose.
  2|Lemmings jump off cliffs on purpose.|F|A film crew made that up.
  2|Frogs drink through their skin.|T|
  1|The national animal of Wales is a dragon.|T|
  2|A cheetah can't roar.|T|It purrs and chirps instead.
  2|Some turtles can breathe through their bottoms.|T|It helps them stay underwater.
  2|Herring talk to each other by farting.|T|The scientists who found out won a joke Nobel prize.
  1|The average person farts more than ten times a day.|T|Amateurs.
  2|Your body makes about a litre of spit every day.|T|Give or take a dribble.
  1|You are taller in the morning than in the evening.|T|You get squashed during the day.
  2|Your brain can't feel pain.|T|It has no pain nerves of its own.
  1|Fingernails grow faster than toenails.|T|
  1|Your skin is your biggest organ.|T|In our case, by a long way.
  2|Different parts of your tongue taste different things.|F|All of it can taste everything.
  1|Your blood is blue until it touches the air.|F|It's always red. Skin makes veins look blue.
  1|Shaving makes your hair grow back thicker.|F|It just feels stubbly.
  2|Eating too many carrots can turn you orange.|T|You have to eat a lot of them.
  1|You swallow eight spiders a year in your sleep.|F|Nobody has ever proved it. Sleep well.
  1|The smallest bone in your body is in your ear.|T|
  2|Astronauts get taller in space.|T|By up to 5 cm.
  2|There is no gravity on the Space Station.|F|There's lots. They're just falling all the time.
  2|The Moon is slowly moving away from us.|T|About 4 cm a year.
  2|Footprints on the Moon could last for millions of years.|T|There's no wind to blow them away.
  2|Sunsets on Mars are blue.|T|
  2|Jupiter weighs more than all the other planets put together.|T|One of us.
  1|The Sun will burn out in about a thousand years.|F|About five billion. Time for lunch, then.
  1|Pluto is smaller than the Moon.|T|
  2|Sound travels faster in water than in air.|T|About four times faster.
  1|Lightning is hotter than the surface of the Sun.|T|About five times hotter.
  2|Water always goes down the plughole the other way round in Australia.|F|The shape of the sink decides.
  1|Diamonds are made of the same stuff as pencil leads.|T|Carbon.
  2|You can eat gold.|T|It does nothing, and comes out shiny.
  1|A kilo of steel is heavier than a kilo of feathers.|F|A kilo is a kilo.
  2|Henry VIII had a servant to help him go to the toilet.|T|The Groom of the Stool. People fought over that job.
  1|The Hundred Years' War lasted exactly 100 years.|F|It lasted 116.
  2|Christopher Columbus proved that the Earth is round.|F|People already knew.
  2|George Washington had wooden teeth.|F|Ivory, metal and other people's teeth. Worse.
  2|Only three of the Titanic's four funnels really worked.|T|The fourth was mostly for show.
  2|London was once hit by a flood of beer.|T|In 1814, when a giant vat burst.
  2|Boston was once hit by a flood of treacle.|T|In 1919. You couldn't outrun it.
  2|The Olympics used to give out medals for art.|T|Until 1948.
  1|Tug of war used to be an Olympic sport.|T|Until 1920. We would have won everything.
  1|A marathon is exactly 40 km long.|F|It's 42.195 km. No, thank you.
  2|A football match once finished 149-0.|T|In Madagascar, in 2002. All own goals, on purpose.
  1|The first football World Cup was in England.|F|It was in Uruguay, in 1930.
  1|Chocolate beans were once used as money.|T|By the Aztecs. We would have eaten our savings.
  2|Worcestershire sauce has fish in it.|T|Anchovies.
  1|Cucumbers are mostly water.|T|About 95%. What is the point?
  2|Scientists have turned peanut butter into diamonds.|T|With an awful lot of squeezing.
  1|The holes in Swiss cheese are made by mice.|F|They're gas bubbles. The cheese farts itself full of holes.
  2|Bourbon biscuits have whisky in them.|F|They're named after a French royal family.
  2|Hawaiian pizza was invented in Hawaii.|F|In Canada, by a man from Greece.
  1|The sandwich is named after a person.|T|The Earl of Sandwich.
  2|Fish and chips were never rationed in Britain in the Second World War.|T|Some things are sacred.
  2|In Japan, lots of people eat KFC for Christmas dinner.|T|They order it weeks before.
  1|The capital of Australia is Sydney.|F|It's Canberra.
  2|Greenland is bigger than Australia.|F|Maps stretch it. Australia is over three times bigger.
  2|You can stand in four US states at the same time.|T|We can do it lying down.
  2|There is a village in Norway called Hell.|T|It freezes over every winter.
  2|There is a village in London called Pratt's Bottom.|T|
  1|Istanbul is in two continents at once.|T|Europe and Asia.
  2|Russia and North Korea share a border.|T|A very short one.
  2|The Great Pyramid was the tallest building in the world for over 3,000 years.|T|
  2|Yoda and Miss Piggy had the same voice actor.|T|Frank Oz.
  1|The TV show Friends was filmed in New York.|F|In a studio in California.
  1|Toy Story was the first full-length film made entirely on computers.|T|In 1995.
  2|Another actor recorded nearly all of Shrek's lines before Mike Myers.|T|Chris Farley.
  2|Homer Simpson's middle name is Jay.|T|The show kept it secret until its tenth series.
  2|Mario first appeared in a game called Super Mario Bros.|F|It was Donkey Kong. He was called Jumpman.
  1|Tetris was invented in Russia.|T|In Moscow, in 1984.
  2|The first ever video on YouTube was about elephants.|T|"Me at the zoo", in 2005.
  2|The first computer mouse was made of wood.|T|
  1|The first text message ever sent said "Merry Christmas".|T|In 1992.
  1|The most used letter in English is A.|F|It's E.
  2|A "butt" was once a real unit of measurement.|T|Nearly 500 litres of wine. So a buttload is real.
  1|Male reindeer lose their antlers before Christmas.|T|So Santa's team are probably girls.
  2|Rudolph was invented by an American shop.|T|For a book it gave away to children, in 1939.
  1|Mince pies used to have real meat in them.|T|Bring it back.
  1|The Statue of Liberty used to be brown.|T|It's copper. It went green with age.
  2|The Mona Lisa is taller than a person.|F|It's only 77 cm tall.
  2|Leonardo da Vinci often wrote backwards.|T|You need a mirror to read it.
  1|Beethoven kept writing music after he went deaf.|T|
  2|Elvis Presley was naturally blond.|T|He dyed it black.
  2|William the Conqueror was so fat that he burst at his own funeral.|T|One of us.
  2|Queen Victoria was over six feet tall.|F|She was about five feet. Nearly as wide, later on.
  1|Napoleon was once attacked by rabbits.|T|Hundreds of them, at a hunt. So the story goes.
  1|A strawberry has its seeds on the outside.|T|
  2|Sumo wrestlers have nap time in their training.|T|Eat, sleep, get bigger. We could do that.
  1|The human body has four lungs.|F|Two. Ours just work twice as hard.
  1|A group of crows is called a murder.|T|
  1|The unicorn is the national animal of Ireland.|F|It's Scotland's.
  1|The Great Barrier Reef is off the coast of Brazil.|F|Australia.
  1|Mount Everest is in Africa.|F|Between Nepal and China.
  1|Ketchup was invented in America.|F|The first ketchup was a fish sauce from Asia.
  2|The word "robot" comes from a play.|T|A Czech one, from 1920.
  2|The inventor of the World Wide Web is British.|T|Tim Berners-Lee.
  1|Big Ben is in Manchester.|F|London.
  2|A cloud can weigh as much as 100 elephants.|T|About 500 tonnes. One of us.`);

  // ---- categories: find everything that is one -------------------------------------------------------------
  const S = Bank.set;
  S('food', 'mix', 1, 'a type of cheese', 'Cheddar, Brie, Feta, Gouda, Mozzarella, Stilton, Camembert, Halloumi, Parmesan, Edam, Ricotta', 'Hummus, Pesto, Tofu, Chorizo, Ciabatta, Salami, Paprika, Tahini, Couscous, Guacamole');
  S('food', 'fast', 2, 'on a Big Mac', 'Beef, Lettuce, Cheese, Pickles, Onion, Sesame seeds', 'Tomato, Bacon, Egg, Mushrooms, Pineapple, Sweetcorn, Peppers, Ham');
  S('food', 'fast', 1, 'sold at McDonald\'s', 'Big Mac, McFlurry, Quarter Pounder, Chicken McNuggets, Filet-O-Fish, Happy Meal, Egg McMuffin', 'Whopper, Zinger Burger, Popcorn Chicken, Steak Bake, Chicken Royale, Footlong, Pepperoni Pizza, Butterfly Chicken');
  S('food', 'mix', 2, 'a sausage', 'Chorizo, Frankfurter, Bratwurst, Chipolata, Cumberland, Merguez, Saveloy, Black pudding', 'Brisket, Kipper, Gnocchi, Ciabatta, Haddock, Halloumi, Gammon, Yorkshire pudding, Pancetta');
  S('food', 'mix', 1, 'a nut', 'Almond, Cashew, Pistachio, Walnut, Pecan, Hazelnut, Macadamia, Brazil', 'Raisin, Olive, Lentil, Chickpea, Sultana, Date, Caper, Prune');
  S('food', 'sweet', 1, 'a chocolate bar', 'Mars, Twix, Snickers, Bounty, Kit Kat, Wispa, Crunchie, Flake, Twirl, Double Decker', 'Pringles, Skittles, Wotsits, Doritos, Starburst, Polo, Tic Tac, Quavers, Chupa Chups');
  S('food', 'fast', 1, 'a bag of crisps', 'Wotsits, Quavers, Monster Munch, Skips, Hula Hoops, Doritos, Frazzles, Nik Naks, McCoy\'s', 'Wispa, Polo, Maltesers, Rolo, Smarties, Twix, Tic Tac, Percy Pigs, Fruit Pastilles');
  S('food', 'what', 2, 'made from milk', 'Butter, Cheese, Yoghurt, Cream, Custard, Ice cream, Fudge, Ghee', 'Hummus, Honey, Olive oil, Tofu, Jam, Ketchup, Peanut butter, Marmite');
  S('food', 'mix', 2, 'spicy enough to make you sweat', 'Chilli, Jalapeño, Wasabi, Tabasco, Vindaloo, Horseradish, Scotch bonnet, Sriracha', 'Custard, Cucumber, Hummus, Korma, Porridge, Banana, Mozzarella, Rice pudding, Yoghurt');
  S('geo', 'cap', 2, 'a country\'s capital', 'Paris, Madrid, Lisbon, Cairo, Ottawa, Canberra, Nairobi, Oslo, Lima, Bangkok, Ankara, Brasília, Wellington', 'Sydney, Istanbul, Rio de Janeiro, New York, Barcelona, Toronto, Auckland, Zurich, Johannesburg, Lagos, Mumbai, Shanghai, Milan');
  S('geo', 'world', 2, 'a city in Italy', 'Rome, Milan, Venice, Naples, Turin, Florence, Bologna, Verona, Pisa, Genoa', 'Nice, Barcelona, Lisbon, Seville, Zagreb, Athens, Geneva, Valencia, Split, Marseille');
  S('geo', 'world', 2, 'a city in Spain', 'Madrid, Barcelona, Seville, Valencia, Malaga, Bilbao, Granada, Zaragoza', 'Lisbon, Porto, Milan, Marseille, Naples, Lima, Havana, Turin, Nice');
  S('geo', 'world', 2, 'a city in France', 'Paris, Lyon, Marseille, Nice, Bordeaux, Toulouse, Lille, Nantes, Cannes, Strasbourg', 'Geneva, Brussels, Turin, Bruges, Barcelona, Montreal, Milan, Casablanca, Cologne');
  S('geo', 'world', 2, 'a city in Germany', 'Berlin, Munich, Hamburg, Cologne, Frankfurt, Stuttgart, Dortmund, Leipzig, Düsseldorf', 'Vienna, Zurich, Prague, Salzburg, Rotterdam, Brussels, Copenhagen, Warsaw, Basel');
  S('geo', 'world', 2, 'a city in Australia', 'Sydney, Melbourne, Brisbane, Perth, Adelaide, Darwin, Cairns, Canberra, Hobart', 'Auckland, Wellington, Cape Town, Christchurch, Calgary, Durban, Suva, Vancouver, Dunedin');
  S('geo', 'world', 1, 'a city in the USA', 'Chicago, Boston, Miami, Dallas, Seattle, Denver, Houston, Phoenix, Detroit, Las Vegas', 'Toronto, Edmonton, Montreal, Cancún, Calgary, Havana, Tijuana, Guadalajara, Winnipeg');
  S('disney', 'mix', 1, 'an official Disney Princess', 'Snow White, Cinderella, Aurora, Ariel, Belle, Jasmine, Pocahontas, Mulan, Tiana, Rapunzel, Merida, Moana', 'Fiona, Tinker Bell, Wendy, Alice, Cruella, Ursula, Anastasia, Barbie, Princess Peach, Wonder Woman');
  S('disney', 'mix', 1, 'a Disney villain', 'Scar, Ursula, Jafar, Maleficent, Cruella de Vil, Captain Hook, Gaston, Hades, Mother Gothel', 'Voldemort, Lord Farquaad, Timon, Olaf, Sebastian, The Genie, Flounder, Mufasa, Baloo, The Joker');
  S('disney', 'who', 1, 'a character from Toy Story', 'Woody, Buzz Lightyear, Rex, Hamm, Slinky Dog, Jessie, Bullseye, Mr. Potato Head, Forky, Lotso', 'Nemo, Sulley, Remy, Lightning McQueen, Dory, Olaf, Dug, Shrek, Sid the Sloth, Baymax');
  S('film', 'mix', 1, 'a character from Shrek', 'Donkey, Fiona, Puss in Boots, Lord Farquaad, Gingy, Pinocchio, The Fairy Godmother, Prince Charming', 'Olaf, Baloo, Timon, Gru, Po, Alex the Lion, Mushu, Sulley, The Grinch');
  S('film', 'make', 2, 'a Christopher Nolan film', 'Inception, Interstellar, Dunkirk, Tenet, Oppenheimer, Memento, The Prestige, The Dark Knight', 'Avatar, Gladiator, The Matrix, Titanic, Gravity, Dune, Jurassic Park, Arrival, Top Gun');
  S('film', 'make', 2, 'a Steven Spielberg film', 'Jaws, Jurassic Park, Schindler\'s List, Saving Private Ryan, Catch Me If You Can, War Horse, Raiders of the Lost Ark, Lincoln', 'Star Wars, Titanic, The Lion King, Alien, The Shining, Pulp Fiction, Inception, Rocky, Die Hard');
  S('film', 'mix', 2, 'a planet in Star Wars', 'Tatooine, Naboo, Hoth, Coruscant, Mustafar, Alderaan, Jakku, Dagobah', 'Vulcan, Pandora, Krypton, Asgard, Cybertron, Gallifrey, Arrakis, Narnia');
  S('tv', 'toon', 1, 'a character from The Simpsons', 'Homer, Bart, Marge, Lisa, Maggie, Moe, Mr. Burns, Ned Flanders, Krusty, Milhouse', 'Stewie, Cartman, Fred Flintstone, Peter Griffin, Rick, Kyle, Bender, Scooby-Doo, Popeye');
  S('tv', 'toon', 1, 'a character from SpongeBob SquarePants', 'Patrick, Squidward, Mr. Krabs, Sandy, Plankton, Gary the Snail, Pearl, Mrs. Puff', 'Nemo, Scooby-Doo, Dory, Ariel, Shaggy, Daffy Duck, Marlin, Bluey, Sonic');
  S('marvel', 'mcu', 1, 'a Marvel film', 'Black Panther, Thor: Ragnarok, Doctor Strange, Ant-Man, Iron Man 2, Captain Marvel, Eternals, Black Widow', 'Aquaman, The Batman, Shazam!, Wonder Woman, Joker, Black Adam, Suicide Squad, Man of Steel, The Incredibles');
  S('potter', 'mix', 1, 'a house at Hogwarts', 'Gryffindor, Hufflepuff, Ravenclaw, Slytherin', 'Dumbledore, Hogsmeade, Durmstrang, Beauxbatons, Azkaban, Gringotts, Quidditch, Muggle');
  S('potter', 'who', 2, 'a teacher at Hogwarts', 'Snape, McGonagall, Flitwick, Sprout, Trelawney, Lupin, Slughorn, Lockhart', 'Hedwig, Draco, Griphook, Vernon, Luna, Dobby, Bellatrix, Cedric, Percy');
  S('song', 'mix', 2, 'a dance', 'Salsa, Tango, Waltz, Foxtrot, Samba, Flamenco, Quickstep, Rumba, Jive', 'Sonata, Risotto, Paella, Chorus, Merlot, Haiku, Judo, Burrito, Origami');
  S('song', 'mix', 1, 'an instrument you blow', 'Trumpet, Flute, Saxophone, Clarinet, Trombone, Oboe, Recorder, Bagpipes, Harmonica, Tuba', 'Violin, Drum, Guitar, Harp, Cello, Banjo, Xylophone, Piano, Ukulele');
  S('sci', 'chem', 2, 'a chemical element', 'Oxygen, Carbon, Iron, Gold, Helium, Calcium, Sodium, Neon, Zinc, Silver, Sulphur', 'Steel, Water, Bronze, Salt, Air, Plastic, Glass, Brass, Rust, Sugar');
  S('body', 'bone', 2, 'a bone', 'Femur, Tibia, Skull, Rib, Pelvis, Kneecap, Ulna, Humerus, Collarbone', 'Liver, Bicep, Kidney, Spleen, Eardrum, Tonsil, Hamstring, Lung, Tongue');
  S('body', 'mix', 2, 'a muscle', 'Bicep, Tricep, Hamstring, Quad, Calf, Glute, Deltoid, Tongue', 'Femur, Tibia, Liver, Rib, Skull, Lung, Kidney, Kneecap');
  S('animal', 'mix', 2, 'an animal that comes out at night', 'Owl, Bat, Hedgehog, Badger, Moth, Aardvark, Raccoon, Firefly', 'Butterfly, Robin, Chimpanzee, Meerkat, Eagle, Giraffe, Honeybee, Red squirrel');
  S('animal', 'mix', 1, 'an animal that lays eggs', 'Chicken, Crocodile, Frog, Turtle, Ostrich, Platypus, Salmon, Spider, Penguin', 'Dolphin, Bat, Whale, Kangaroo, Horse, Rabbit, Elephant, Seal, Hedgehog');
  S('animal', 'mix', 1, 'a wild cat', 'Lion, Tiger, Leopard, Jaguar, Cheetah, Lynx, Puma, Ocelot', 'Hyena, Wolf, Jackal, Coyote, Fox, Dingo, Meerkat, Raccoon');
  S('animal', 'mix', 2, 'a real shark', 'Great white, Hammerhead, Tiger shark, Bull shark, Nurse shark, Whale shark, Basking shark, Mako', 'Killer whale, Stingray, Barracuda, Narwhal, Swordfish, Marlin, Manatee, Moray eel');
  S('animal', 'mix', 1, 'a bird', 'Robin, Puffin, Flamingo, Kiwi, Magpie, Toucan, Pelican, Ostrich, Wren', 'Bat, Dragonfly, Flying squirrel, Moth, Hornet, Platypus, Flying fish, Bumblebee, Pterodactyl');
  S('sci', 'mix', 3, 'a type of cloud', 'Cumulus, Cirrus, Stratus, Cumulonimbus, Altocumulus, Nimbostratus', 'Tsunami, Sirocco, Tornado, Equinox, Mistral, Aurora, Monsoon, Fjord');
  S('hist', 'old', 2, 'a Roman emperor', 'Augustus, Nero, Caligula, Hadrian, Claudius, Tiberius, Trajan, Marcus Aurelius, Constantine', 'Cleopatra, Alexander the Great, Socrates, Spartacus, Plato, Hannibal, Homer, Archimedes');
  S('hist', 'crown', 2, 'a Tudor king or queen', 'Henry VII, Henry VIII, Edward VI, Mary I, Elizabeth I', 'Victoria, Richard III, Charles I, George III, William the Conqueror, King John, Queen Anne');
  S('sport', 'mix', 1, 'a martial art', 'Karate, Judo, Taekwondo, Kung fu, Aikido, Jiu-jitsu, Muay Thai, Krav Maga, Kendo', 'Sudoku, Origami, Haiku, Karaoke, Tempura, Bonsai, Manga, Teriyaki, Kimono');
  S('foot', 'club', 2, 'a football club in London', 'Arsenal, Chelsea, Tottenham Hotspur, West Ham United, Crystal Palace, Fulham, Brentford, Millwall, Charlton Athletic', 'Everton, Aston Villa, Leicester City, Brighton, Southampton, Reading, Luton Town, Leeds United, Wolves');
  S('sport', 'mix', 2, 'an NBA basketball team', 'Los Angeles Lakers, Chicago Bulls, Boston Celtics, Golden State Warriors, New York Knicks, Miami Heat, Toronto Raptors', 'Dallas Cowboys, New York Yankees, Boston Red Sox, Green Bay Packers, Chicago Cubs, Miami Dolphins, New York Rangers');
  S('game', 'mix', 1, 'a creature in Minecraft', 'Creeper, Enderman, Skeleton, Ghast, Blaze, Villager, Piglin, Warden, Wither', 'Goomba, Yoshi, Pikachu, Kirby, Headcrab, Bokoblin, Tom Nook, Moogle');
  S('game', 'who', 1, 'a baddie in Super Mario games', 'Goomba, Bowser, Koopa Troopa, Boo, Bullet Bill, Chain Chomp, Piranha Plant, Shy Guy', 'Creeper, Yoshi, Toad, Princess Daisy, Dr. Robotnik, Ganon, Enderman, Tails');
  S('toy', 'board', 1, 'a chess piece', 'King, Queen, Rook, Bishop, Knight, Pawn', 'Duke, Jester, Baron, Archer, Prince, Squire, Wizard, Joker');
  S('toy', 'mix', 1, 'one of the Mr. Men', 'Mr. Tickle, Mr. Bump, Mr. Greedy, Mr. Happy, Mr. Messy, Mr. Strong, Mr. Nosey, Mr. Grumpy', 'Mr. Bean, Mr. Tumble, Mr. Potato Head, Mr. T, Mr. Burns, Mr. Krabs, Mr. Kipling, Mr. Blobby');
  S('xmas', 'mix', 1, 'one of Santa\'s reindeer', 'Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen, Rudolph', 'Olaf, Thunder, Frosty, Bambi, Sven, Sparkle, Jingle, Fluffy, Buttons');
  S('xmas', 'song', 2, 'in The Twelve Days of Christmas', 'A partridge, Turtle doves, French hens, Gold rings, Swans, Milkmaids, Drummers, Pipers', 'Penguins, Reindeer, Elves, Snowmen, Robins, Angels, Turkeys, Donkeys, Camels');
  S('lang', 'fr', 1, 'a number in French', 'Un, Deux, Trois, Quatre, Cinq, Sept, Huit, Neuf, Dix', 'Uno, Dos, Drei, Vier, Otto, Ocho, Nove, Zwei, Siete');
  S('lang', 'es', 1, 'a number in Spanish', 'Uno, Dos, Tres, Cuatro, Cinco, Seis, Siete, Ocho', 'Quatre, Deux, Trois, Drei, Vier, Due, Sette, Neuf');
  S('lang', 'fr', 1, 'a colour in French', 'Rouge, Bleu, Vert, Jaune, Noir, Blanc, Gris, Violet', 'Rojo, Azul, Verde, Negro, Amarillo, Blau, Schwarz, Giallo');
  S('word', 'spell', 2, 'Which of these is spelled correctly?//Which of these is spelled WRONG?', 'Definitely, Necessary, Separate, Embarrass, Rhythm, Accommodate, Weird, Receive, Occurred, Tomorrow', 'Definately, Neccessary, Seperate, Embarass, Rythm, Accomodate, Wierd, Recieve, Ocurred, Tommorow');
  S('word', 'spell', 3, 'Which of these is spelled correctly?//Which of these is spelled WRONG?', 'Conscience, Millennium, Privilege, Pronunciation, Restaurant, Queue, Vacuum, Beautiful, Calendar, Diarrhoea', 'Concience, Millenium, Priviledge, Pronounciation, Restaraunt, Que, Vaccum, Beatiful, Calandar, Diarhoea');
  S('word', 'mix', 2, 'a Greek letter', 'Beta, Gamma, Delta, Omega, Sigma, Pi, Theta, Lambda', 'Bravo, Tango, Echo, Zulu, Foxtrot, Quebec, Kilo, Victor');
  S('web', 'mix', 1, 'a social media app', 'TikTok, Instagram, Snapchat, Facebook, BeReal, Reddit, Threads', 'Netflix, Uber, Spotify, Duolingo, Deliveroo, PayPal, Shazam, Excel');
  S('brand', 'who', 2, 'owned by Google', 'YouTube, Android, Gmail, Chrome, Google Maps, Waze, Fitbit', 'iPhone, WhatsApp, Windows, Alexa, Instagram, PlayStation, Netflix, Photoshop');
  S('brand', 'from', 2, 'a Japanese company', 'Toyota, Sony, Nintendo, Honda, Canon, Panasonic, Sega, Nissan, Casio, Yamaha', 'Samsung, Hyundai, LG, Nokia, Philips, IKEA, Lego, Volvo, Huawei');
  S('car', 'make', 1, 'a make of car', 'Ford, BMW, Audi, Kia, Fiat, Skoda, Volvo, Mazda, Seat, Renault', 'Boeing, Rolex, Adidas, Siemens, Nokia, Airbus, Bosch, Dyson, Puma, Duracell');
  S('gross', 'body', 1, 'something your body really makes', 'Earwax, Snot, Sweat, Spit, Bile, Pus, Dandruff, Wee, Tears', 'Gravy, Custard, Ketchup, Soup, Glue, Honey, Yoghurt, Diesel, Cheese');
  S('gk', 'mix', 1, 'something you can wear', 'Kilt, Beret, Sombrero, Poncho, Clogs, Bow tie, Onesie, Sari, Waistcoat', 'Quiche, Canoe, Trombone, Gazebo, Sofa, Iceberg, Lasagne, Ladder, Teapot');
  S('art', 'mix', 2, 'a famous painter', 'Picasso, Monet, Van Gogh, Rembrandt, Dalí, Matisse, Turner, Warhol, Da Vinci', 'Mozart, Shakespeare, Beethoven, Einstein, Bach, Darwin, Dickens, Newton, Napoleon');
  S('book', 'who', 2, 'a book by Roald Dahl', 'Matilda, The BFG, The Twits, The Witches, George\'s Marvellous Medicine, Fantastic Mr Fox, James and the Giant Peach, Danny the Champion of the World', 'The Gruffalo, Gangsta Granny, Stig of the Dump, The Hobbit, Peter Pan, Horrid Henry, Paddington, Winnie-the-Pooh');
  S('book', 'who', 2, 'a play by Shakespeare', 'Hamlet, Macbeth, Romeo and Juliet, Othello, King Lear, Twelfth Night, The Tempest, Much Ado About Nothing', 'Oliver Twist, Dracula, Waiting for Godot, An Inspector Calls, Emma, Pygmalion, Frankenstein, Cats');

  // ---- pictures: what's that blob? name groups together, so that the wrong answers look a bit like the right one ---------
  const pics = (t, text) => { for (const g of text.split('\n')) { const l = g.trim(); if (l) Bank._.raw.pics.push({ t, l: l.split(',').map(x => { const [e, ...n] = x.trim().split(' '); return [e, n.join(' ')]; }) }); } };
  pics('animal', `🐶 Dog, 🐱 Cat, 🐺 Wolf, 🦊 Fox, 🐻 Bear, 🐼 Panda, 🐨 Koala, 🐹 Hamster, 🐰 Rabbit, 🐭 Mouse, 🦝 Raccoon, 🦡 Badger
  🐯 Tiger, 🦁 Lion, 🐆 Leopard, 🦓 Zebra, 🦒 Giraffe, 🐘 Elephant, 🦏 Rhino, 🦛 Hippo, 🦍 Gorilla, 🐵 Monkey, 🐪 Camel, 🦘 Kangaroo
  🐮 Cow, 🐷 Pig, 🐴 Horse, 🐑 Sheep, 🐐 Goat, 🦙 Llama, 🦌 Deer, 🐏 Ram, 🐂 Bull, 🐗 Wild boar, 🦄 Unicorn
  🐔 Chicken, 🐧 Penguin, 🦉 Owl, 🦆 Duck, 🦅 Eagle, 🦜 Parrot, 🦚 Peacock, 🦢 Swan, 🦩 Flamingo, 🦃 Turkey, 🦇 Bat
  🐙 Octopus, 🦑 Squid, 🦀 Crab, 🦞 Lobster, 🦐 Prawn, 🐡 Pufferfish, 🐠 Tropical fish, 🐬 Dolphin, 🐳 Whale, 🦈 Shark
  🐝 Bee, 🦋 Butterfly, 🐌 Snail, 🐞 Ladybird, 🐜 Ant, 🕷️ Spider, 🦂 Scorpion, 🦗 Cricket, 🐛 Caterpillar
  🐢 Tortoise, 🐍 Snake, 🦎 Lizard, 🐊 Crocodile, 🐸 Frog, 🐲 Dragon, 🦖 T. rex, 🦔 Hedgehog, 🐿️ Squirrel, 🦥 Sloth`);
  pics('food', `🍎 Apple, 🍐 Pear, 🍊 Orange, 🍋 Lemon, 🍌 Banana, 🍉 Watermelon, 🍇 Grapes, 🍓 Strawberry, 🍒 Cherries, 🍑 Peach, 🥭 Mango, 🍍 Pineapple, 🥥 Coconut, 🥝 Kiwi
  🍅 Tomato, 🍆 Aubergine, 🥑 Avocado, 🥦 Broccoli, 🥒 Cucumber, 🌶️ Chilli, 🌽 Sweetcorn, 🥕 Carrot, 🥔 Potato, 🧄 Garlic, 🧅 Onion, 🍄 Mushroom
  🥐 Croissant, 🥖 Baguette, 🍞 Bread, 🥨 Pretzel, 🧀 Cheese, 🥞 Pancakes, 🥓 Bacon, 🥩 Steak, 🍗 Chicken leg, 🍳 Fried egg, 🥯 Bagel, 🧇 Waffle
  🍔 Burger, 🌭 Hot dog, 🍟 Chips, 🍕 Pizza, 🥪 Sandwich, 🌮 Taco, 🌯 Burrito, 🥗 Salad, 🍝 Spaghetti, 🍜 Noodles, 🍣 Sushi, 🍤 Fried prawn
  🍦 Ice cream, 🧁 Cupcake, 🎂 Birthday cake, 🍭 Lollipop, 🍬 Sweet, 🍫 Chocolate bar, 🍿 Popcorn, 🍩 Doughnut, 🍪 Cookie, 🍯 Honey, 🍮 Custard pudding`);
  pics('car', `🚗 Car, 🚕 Taxi, 🚌 Bus, 🚓 Police car, 🚑 Ambulance, 🚒 Fire engine, 🚜 Tractor, 🚚 Lorry, 🏎️ Racing car, 🚲 Bike, 🛵 Scooter, 🏍️ Motorbike
  🚂 Steam train, 🚁 Helicopter, ✈️ Plane, 🚀 Rocket, 🛸 Flying saucer, ⛵ Sailing boat, 🚢 Ship, 🚤 Speedboat, 🛶 Canoe, 🚠 Cable car`);
  pics('gk', `🎸 Guitar, 🎺 Trumpet, 🎻 Violin, 🥁 Drum, 🎷 Saxophone, 🎹 Piano, 🎤 Microphone, 📷 Camera, 📺 TV, 📱 Phone, 🎧 Headphones, 📻 Radio
  💡 Light bulb, 🔦 Torch, 🕯️ Candle, 🔨 Hammer, 🔧 Spanner, ✂️ Scissors, 🔑 Key, 🔒 Padlock, 🧲 Magnet, 🧯 Fire extinguisher, 💣 Bomb, 📎 Paper clip, ⚓ Anchor
  ☂️ Umbrella, 👑 Crown, 👓 Glasses, 👟 Trainer, 👠 High heel, 🧢 Cap, 🎩 Top hat, 💍 Ring, 🎒 Backpack, 🧦 Socks, 👖 Jeans, 👗 Dress, 🧤 Gloves, 👢 Boot
  🚽 Toilet, 🧻 Toilet roll, 🛁 Bath, 🧼 Soap, 🧽 Sponge, ⏰ Alarm clock, ⏳ Hourglass, 🧸 Teddy bear, 🎁 Present, 🎈 Balloon, 🔭 Telescope, 🔬 Microscope, 💰 Bag of money, 💎 Diamond, 🏆 Trophy
  🌋 Volcano, 🏝️ Desert island, 🌈 Rainbow, ⛄ Snowman, 🌵 Cactus, 🌻 Sunflower, 🌹 Rose, 🌴 Palm tree, 🍀 Four-leaf clover, 🍁 Maple leaf, 🔥 Fire, ❄️ Snowflake, 🌙 Moon
  🗽 Statue of Liberty, 🗿 Easter Island statue, 🏰 Castle, 🎡 Ferris wheel, 🎢 Roller coaster, 🎪 Circus tent, ⛺ Tent, 🏠 House, 🎠 Merry-go-round
  💩 Poo, 👻 Ghost, 👽 Alien, 🤖 Robot, 🤡 Clown, 🎃 Pumpkin, 💀 Skull, 🧠 Brain, 🦷 Tooth, 🦴 Bone, 👂 Ear, 👃 Nose, 👀 Eyes, 👅 Tongue, 🧛 Vampire`);
  pics('sport', `🏀 Basketball, ⚽ Football, 🏈 American football, 🎾 Tennis ball, 🏉 Rugby ball, 🎱 Pool ball, 🏐 Volleyball, 🎳 Bowling, 🎯 Dartboard, 🥊 Boxing glove, 🛹 Skateboard, 🏓 Table tennis bat, 🎲 Dice, 🧩 Jigsaw piece`);
})();
