/* Films, telly, Marvel and DC. */
(() => {
  // title | year | director | star | character | tier | disney?
  Bank.table('film', 'title year dir star role tier kind', `Titanic|1997|James Cameron|Leonardo DiCaprio|Jack Dawson|1|
Avatar|2009|James Cameron|Sam Worthington|Jake Sully|1|
The Terminator|1984|James Cameron|Arnold Schwarzenegger|the Terminator|1|
Aliens|1986|James Cameron|Sigourney Weaver|Ellen Ripley|3|
Jaws|1975|Steven Spielberg|Roy Scheider|Chief Brody|2|
E.T. the Extra-Terrestrial|1982|Steven Spielberg|Henry Thomas|Elliott|2|
Jurassic Park|1993|Steven Spielberg|Sam Neill|Dr Alan Grant|1|
Raiders of the Lost Ark|1981|Steven Spielberg|Harrison Ford|Indiana Jones|1|
Schindler's List|1993|Steven Spielberg|Liam Neeson|Oskar Schindler|2|
Saving Private Ryan|1998|Steven Spielberg|Tom Hanks|Captain Miller|2|
Star Wars|1977|George Lucas|Mark Hamill|Luke Skywalker|1|
The Dark Knight|2008|Christopher Nolan|Heath Ledger|the Joker|1|
Inception|2010|Christopher Nolan|Leonardo DiCaprio|Dom Cobb|1|
Interstellar|2014|Christopher Nolan|Matthew McConaughey|Cooper|2|
Oppenheimer|2023|Christopher Nolan|Cillian Murphy|J. Robert Oppenheimer|1|
Dunkirk|2017|Christopher Nolan|Fionn Whitehead|Tommy|3|
Pulp Fiction|1994|Quentin Tarantino|John Travolta|Vincent Vega|2|
Kill Bill: Volume 1|2003|Quentin Tarantino|Uma Thurman|the Bride|2|
Django Unchained|2012|Quentin Tarantino|Jamie Foxx|Django|2|
Reservoir Dogs|1992|Quentin Tarantino|Harvey Keitel|Mr White|3|
The Matrix|1999|The Wachowskis|Keanu Reeves|Neo|1|
Forrest Gump|1994|Robert Zemeckis|Tom Hanks|Forrest Gump|1|
Back to the Future|1985|Robert Zemeckis|Michael J. Fox|Marty McFly|1|
Cast Away|2000|Robert Zemeckis|Tom Hanks|Chuck Noland|2|
Gladiator|2000|Ridley Scott|Russell Crowe|Maximus|1|
Alien|1979|Ridley Scott|Sigourney Weaver|Ellen Ripley|2|
Blade Runner|1982|Ridley Scott|Harrison Ford|Rick Deckard|2|
The Martian|2015|Ridley Scott|Matt Damon|Mark Watney|2|
The Fellowship of the Ring|2001|Peter Jackson|Elijah Wood|Frodo Baggins|1|
King Kong|2005|Peter Jackson|Naomi Watts|Ann Darrow|3|
The Godfather|1972|Francis Ford Coppola|Marlon Brando|Vito Corleone|2|
Goodfellas|1990|Martin Scorsese|Ray Liotta|Henry Hill|3|
The Wolf of Wall Street|2013|Martin Scorsese|Leonardo DiCaprio|Jordan Belfort|2|
Taxi Driver|1976|Martin Scorsese|Robert De Niro|Travis Bickle|3|
The Shining|1980|Stanley Kubrick|Jack Nicholson|Jack Torrance|2|
Psycho|1960|Alfred Hitchcock|Anthony Perkins|Norman Bates|2|
The Birds|1963|Alfred Hitchcock|Tippi Hedren|Melanie Daniels|3|
The Silence of the Lambs|1991|Jonathan Demme|Anthony Hopkins|Hannibal Lecter|2|
Fight Club|1999|David Fincher|Brad Pitt|Tyler Durden|2|
Seven|1995|David Fincher|Morgan Freeman|Detective Somerset|3|
The Social Network|2010|David Fincher|Jesse Eisenberg|Mark Zuckerberg|2|
Rocky|1976|John G. Avildsen|Sylvester Stallone|Rocky Balboa|1|
Die Hard|1988|John McTiernan|Bruce Willis|John McClane|1|
Predator|1987|John McTiernan|Arnold Schwarzenegger|Dutch|3|
Top Gun|1986|Tony Scott|Tom Cruise|Maverick|1|
Top Gun: Maverick|2022|Joseph Kosinski|Tom Cruise|Maverick|2|
Mission: Impossible|1996|Brian De Palma|Tom Cruise|Ethan Hunt|2|
Speed|1994|Jan de Bont|Keanu Reeves|Jack Traven|3|
John Wick|2014|Chad Stahelski|Keanu Reeves|John Wick|2|
Home Alone|1990|Chris Columbus|Macaulay Culkin|Kevin McCallister|1|
Mrs. Doubtfire|1993|Chris Columbus|Robin Williams|Daniel Hillard|2|
Harry Potter and the Philosopher's Stone|2001|Chris Columbus|Daniel Radcliffe|Harry Potter|1|
Ghostbusters|1984|Ivan Reitman|Bill Murray|Peter Venkman|2|
Groundhog Day|1993|Harold Ramis|Bill Murray|Phil Connors|2|
Pirates of the Caribbean: The Curse of the Black Pearl|2003|Gore Verbinski|Johnny Depp|Jack Sparrow|1|
Edward Scissorhands|1990|Tim Burton|Johnny Depp|Edward Scissorhands|2|
Beetlejuice|1988|Tim Burton|Michael Keaton|Beetlejuice|2|
Men in Black|1997|Barry Sonnenfeld|Will Smith|Agent J|1|
Independence Day|1996|Roland Emmerich|Will Smith|Captain Steven Hiller|2|
The Truman Show|1998|Peter Weir|Jim Carrey|Truman Burbank|2|
The Mask|1994|Chuck Russell|Jim Carrey|Stanley Ipkiss|2|
Dumb and Dumber|1994|Peter Farrelly|Jim Carrey|Lloyd Christmas|2|
Bruce Almighty|2003|Tom Shadyac|Jim Carrey|Bruce Nolan|3|
Grease|1978|Randal Kleiser|John Travolta|Danny Zuko|1|
Dirty Dancing|1987|Emile Ardolino|Patrick Swayze|Johnny Castle|2|
Pretty Woman|1990|Garry Marshall|Julia Roberts|Vivian Ward|2|
Notting Hill|1999|Roger Michell|Hugh Grant|William Thacker|2|
Bridget Jones's Diary|2001|Sharon Maguire|Renée Zellweger|Bridget Jones|1|
Love Actually|2003|Richard Curtis|Hugh Grant|the Prime Minister|2|
Mamma Mia!|2008|Phyllida Lloyd|Meryl Streep|Donna Sheridan|1|
The Devil Wears Prada|2006|David Frankel|Meryl Streep|Miranda Priestly|2|
La La Land|2016|Damien Chazelle|Emma Stone|Mia Dolan|2|
Whiplash|2014|Damien Chazelle|J.K. Simmons|Terence Fletcher|3|
Barbie|2023|Greta Gerwig|Margot Robbie|Barbie|1|
Little Women|2019|Greta Gerwig|Saoirse Ronan|Jo March|3|
Joker|2019|Todd Phillips|Joaquin Phoenix|Arthur Fleck|2|
The Hangover|2009|Todd Phillips|Zach Galifianakis|Alan Garner|2|
Bohemian Rhapsody|2018|Bryan Singer|Rami Malek|Freddie Mercury|1|
Rocketman|2019|Dexter Fletcher|Taron Egerton|Elton John|2|
Elvis|2022|Baz Luhrmann|Austin Butler|Elvis Presley|1|
Moulin Rouge!|2001|Baz Luhrmann|Nicole Kidman|Satine|2|
The Greatest Showman|2017|Michael Gracey|Hugh Jackman|P.T. Barnum|1|
Les Misérables|2012|Tom Hooper|Hugh Jackman|Jean Valjean|2|
The King's Speech|2010|Tom Hooper|Colin Firth|King George VI|2|
Dune|2021|Denis Villeneuve|Timothée Chalamet|Paul Atreides|2|
Wonka|2023|Paul King|Timothée Chalamet|Willy Wonka|1|
Paddington|2014|Paul King|Hugh Bonneville|Mr Brown|2|
Paddington 2|2017|Paul King|Hugh Grant|Phoenix Buchanan|3|
Charlie and the Chocolate Factory|2005|Tim Burton|Johnny Depp|Willy Wonka|2|
Shaun of the Dead|2004|Edgar Wright|Simon Pegg|Shaun|2|
Hot Fuzz|2007|Edgar Wright|Simon Pegg|Nicholas Angel|2|
Baby Driver|2017|Edgar Wright|Ansel Elgort|Baby|3|
Casino Royale|2006|Martin Campbell|Daniel Craig|James Bond|2|
GoldenEye|1995|Martin Campbell|Pierce Brosnan|James Bond|2|
Skyfall|2012|Sam Mendes|Daniel Craig|James Bond|2|
Dr. No|1962|Terence Young|Sean Connery|James Bond|2|
Billy Elliot|2000|Stephen Daldry|Jamie Bell|Billy Elliot|2|
Slumdog Millionaire|2008|Danny Boyle|Dev Patel|Jamal Malik|2|
Trainspotting|1996|Danny Boyle|Ewan McGregor|Mark Renton|3|
Get Out|2017|Jordan Peele|Daniel Kaluuya|Chris Washington|3|
Parasite|2019|Bong Joon-ho|Song Kang-ho|Mr Kim|3|
The Hunger Games|2012|Gary Ross|Jennifer Lawrence|Katniss Everdeen|1|
Twilight|2008|Catherine Hardwicke|Kristen Stewart|Bella Swan|1|
Jumanji|1995|Joe Johnston|Robin Williams|Alan Parrish|2|
Hook|1991|Steven Spielberg|Robin Williams|Peter Pan|3|
Elf|2003|Jon Favreau|Will Ferrell|Buddy|1|
Anchorman|2004|Adam McKay|Will Ferrell|Ron Burgundy|2|
School of Rock|2003|Richard Linklater|Jack Black|Dewey Finn|1|
Nacho Libre|2006|Jared Hess|Jack Black|Nacho|3|
A Minecraft Movie|2025|Jared Hess|Jack Black|Steve|1|
Wicked|2024|Jon M. Chu|Cynthia Erivo|Elphaba|1|
The Wizard of Oz|1939|Victor Fleming|Judy Garland|Dorothy|2|
Mary Poppins|1964|Robert Stevenson|Julie Andrews|Mary Poppins|1|
The Sound of Music|1965|Robert Wise|Julie Andrews|Maria|2|
Matilda|1996|Danny DeVito|Mara Wilson|Matilda Wormwood|2|
Legally Blonde|2001|Robert Luketic|Reese Witherspoon|Elle Woods|2|
Mean Girls|2004|Mark Waters|Lindsay Lohan|Cady Heron|1|
Clueless|1995|Amy Heckerling|Alicia Silverstone|Cher Horowitz|3|
The Karate Kid|1984|John G. Avildsen|Ralph Macchio|Daniel LaRusso|2|
Creed|2015|Ryan Coogler|Michael B. Jordan|Adonis Creed|2|
Sinners|2025|Ryan Coogler|Michael B. Jordan|Smoke and Stack|3|
The Blues Brothers|1980|John Landis|John Belushi|Jake Blues|3|
Free Willy|1993|Simon Wincer|Jason James Richter|Jesse|3|
Night at the Museum|2006|Shawn Levy|Ben Stiller|Larry Daley|2|
Zoolander|2001|Ben Stiller|Ben Stiller|Derek Zoolander|2|
Meet the Parents|2000|Jay Roach|Ben Stiller|Greg Focker|2|
Knives Out|2019|Rian Johnson|Daniel Craig|Benoit Blanc|2|
A Quiet Place|2018|John Krasinski|Emily Blunt|Evelyn Abbott|3|
It|2017|Andy Muschietti|Bill Skarsgård|Pennywise|2|
Scream|1996|Wes Craven|Neve Campbell|Sidney Prescott|2|
Halloween|1978|John Carpenter|Jamie Lee Curtis|Laurie Strode|3|
The Exorcist|1973|William Friedkin|Linda Blair|Regan|3|
The Sixth Sense|1999|M. Night Shyamalan|Bruce Willis|Dr Malcolm Crowe|2|
Braveheart|1995|Mel Gibson|Mel Gibson|William Wallace|2|
Troy|2004|Wolfgang Petersen|Brad Pitt|Achilles|2|
300|2006|Zack Snyder|Gerard Butler|King Leonidas|2|
The Lion, the Witch and the Wardrobe|2005|Andrew Adamson|Tilda Swinton|the White Witch|2|
Borat|2006|Larry Charles|Sacha Baron Cohen|Borat|2|
Johnny English|2003|Peter Howitt|Rowan Atkinson|Johnny English|2|`, [
    { t: 'film', s: 'make', d: 'tier', dd: 1, a: 'dir', k: 'title', q: ['Who directed {title}?', 'Which director made {title} ({year})?'] },
    { t: 'film', s: 'star', d: 'tier', a: 'star', k: 'title', loose: 1, q: ['Who played {role} in {title}?', 'Which actor played {role} in {title} ({year})?'] },
    { t: 'film', s: 'star', d: 'tier', dd: 1, a: 'title', k: 'star', q: ['Which of these films stars {star}?', '{star} is in which of these films?'] },
    { t: 'film', s: 'when', d: 'tier', dd: 1, a: 'year', year: 4, q: ['What year did {title} come out?', 'When did {title} first hit cinemas?'] }
  ]);
  Bank.most('filmnew', { t: 'film', s: 'when', d: 2, q: 'Which of these films is the newest?', low: 'Which of these films is the oldest?', gap: 1.0016 }, `Snow White and the Seven Dwarfs|1937
The Wizard of Oz|1939
Mary Poppins|1964
The Jungle Book|1967
Jaws|1975
Star Wars|1977
Grease|1978
E.T.|1982
Back to the Future|1985
Top Gun|1986
Home Alone|1990
Jurassic Park|1993
The Lion King|1994
Toy Story|1995
Titanic|1997
The Matrix|1999
Shrek|2001
Finding Nemo|2003
Mean Girls|2004
Avatar|2009
Frozen|2013
Jurassic World|2015
Black Panther|2018
Barbie|2023
Wicked|2024`);

  // Disney, Pixar and friends: who or what is in which film
  Bank.table('toonfilm', 'who title studio tier', `Woody|Toy Story|Pixar|1
Buzz Lightyear|Toy Story|Pixar|1
Dory|Finding Nemo|Pixar|1
Marlin|Finding Nemo|Pixar|1
Sulley|Monsters, Inc.|Pixar|1
Mike Wazowski|Monsters, Inc.|Pixar|1
Boo|Monsters, Inc.|Pixar|1
Lightning McQueen|Cars|Pixar|1
Tow Mater|Cars|Pixar|2
Remy the rat|Ratatouille|Pixar|1
Linguini|Ratatouille|Pixar|2
EVE|WALL-E|Pixar|1
Carl Fredricksen|Up|Pixar|2
Russell|Up|Pixar|2
Merida|Brave|Pixar|1
Joy and Sadness|Inside Out|Pixar|1
Bing Bong|Inside Out|Pixar|2
Miguel|Coco|Pixar|2
Flik|A Bug's Life|Pixar|3
Mr Incredible|The Incredibles|Pixar|1
Edna Mode|The Incredibles|Pixar|2
Frozone|The Incredibles|Pixar|1
Mei Lee|Turning Red|Pixar|2
Simba|The Lion King|Disney|1
Timon and Pumbaa|The Lion King|Disney|1
Mufasa|The Lion King|Disney|1
Scar|The Lion King|Disney|1
Rafiki|The Lion King|Disney|2
Elsa|Frozen|Disney|1
Olaf|Frozen|Disney|1
Kristoff|Frozen|Disney|2
Genie|Aladdin|Disney|1
Jafar|Aladdin|Disney|1
Abu the monkey|Aladdin|Disney|2
Ariel|The Little Mermaid|Disney|1
Ursula|The Little Mermaid|Disney|1
Sebastian the crab|The Little Mermaid|Disney|1
Belle|Beauty and the Beast|Disney|1
Gaston|Beauty and the Beast|Disney|2
Lumière|Beauty and the Beast|Disney|2
Mushu|Mulan|Disney|1
Baloo|The Jungle Book|Disney|1
Mowgli|The Jungle Book|Disney|1
Shere Khan|The Jungle Book|Disney|2
Cruella de Vil|101 Dalmatians|Disney|1
Rapunzel|Tangled|Disney|1
Flynn Rider|Tangled|Disney|2
Maui|Moana|Disney|1
Hei Hei the chicken|Moana|Disney|2
Tamatoa the giant crab|Moana|Disney|3
Judy Hopps|Zootropolis|Disney|1
Nick Wilde|Zootropolis|Disney|2
Mirabel|Encanto|Disney|1
Bruno (we don't talk about him)|Encanto|Disney|1
Baymax|Big Hero 6|Disney|1
Stitch|Lilo & Stitch|Disney|1
Tiana|The Princess and the Frog|Disney|2
Hades|Hercules|Disney|2
Megara|Hercules|Disney|3
Tinker Bell|Peter Pan|Disney|1
Captain Hook|Peter Pan|Disney|1
Jiminy Cricket|Pinocchio|Disney|1
Geppetto|Pinocchio|Disney|2
Maleficent|Sleeping Beauty|Disney|2
Thumper|Bambi|Disney|1
The Cheshire Cat|Alice in Wonderland|Disney|1
Little John the bear|Robin Hood|Disney|2
Quasimodo|The Hunchback of Notre Dame|Disney|1
Ralph and Vanellope|Wreck-It Ralph|Disney|2
Donkey|Shrek|DreamWorks|1
Princess Fiona|Shrek|DreamWorks|1
Lord Farquaad|Shrek|DreamWorks|2
Po|Kung Fu Panda|DreamWorks|1
Master Shifu|Kung Fu Panda|DreamWorks|2
Toothless|How to Train Your Dragon|DreamWorks|1
Hiccup|How to Train Your Dragon|DreamWorks|2
Alex the lion|Madagascar|DreamWorks|1
King Julien|Madagascar|DreamWorks|1
Gru|Despicable Me|Illumination|1
Agnes, Edith and Margo|Despicable Me|Illumination|2
Buster Moon the koala|Sing|Illumination|2
Manny, Sid and Diego|Ice Age|Blue Sky|1
Scrat|Ice Age|Blue Sky|2
Rumi, Mira and Zoey|KPop Demon Hunters|Netflix|2
Ginger and Rocky|Chicken Run|Aardman|1
Mrs Tweedy|Chicken Run|Aardman|3
Mumble the penguin|Happy Feet|Warner|2
Jack Skellington|The Nightmare Before Christmas|Touchstone|2
Emmet|The Lego Movie|Warner|2
Chihiro|Spirited Away|Studio Ghibli|3`, [
    { t: 'disney', s: 'who', d: 'tier', a: 'title', k: 'who', near: 'studio', q: ['Which film is {who} in?', 'You bump into {who} in the queue for chips. Which film are they from?', '{who} comes from which film?'] },
    { t: 'disney', s: 'who', d: 'tier', a: 'who', k: 'title', near: 'studio', q: ['Who is in {title}?', 'Which of these would you meet in {title}?'] }
  ]);
  Bank.table('disneyyear', 'title year tier', `Snow White and the Seven Dwarfs|1937|2
Cinderella|1950|3
The Jungle Book|1967|3
The Little Mermaid|1989|2
Beauty and the Beast|1991|2
Aladdin|1992|2
The Lion King|1994|1
Toy Story|1995|1
Mulan|1998|3
Monsters, Inc.|2001|2
Finding Nemo|2003|2
The Incredibles|2004|2
Ratatouille|2007|3
Up|2009|2
Frozen|2013|1
Inside Out|2015|2
Moana|2016|2
Coco|2017|2
Encanto|2021|1
Shrek|2001|1
Despicable Me|2010|2`, [{ t: 'disney', s: 'mix', d: 'tier', dd: 1, a: 'year', year: 4, q: ['What year did {title} come out?'] }]);

  Bank.set('disney', 'mix', 1, 'one of the Seven Dwarfs', 'Happy, Sleepy, Grumpy, Dopey, Doc, Bashful, Sneezy', 'Farty, Hungry, Burpy, Snoozy, Chubby, Wheezy, Lazy, Greedy, Clumsy');
  Bank.set('disney', 'mix', 2, 'a Pixar film', 'Up, Cars, Brave, Coco, Luca, Soul, Ratatouille, WALL-E, Elemental, Onward', 'Shrek, Frozen, Moana, Sing, Madagascar, Bolt, Ice Age, Encanto, Trolls, Robots');
  Bank.set('film', 'mix', 2, 'a James Bond film', 'Goldfinger, Moonraker, Octopussy, Skyfall, Spectre, Thunderball, GoldenEye, Die Another Day, Casino Royale, Quantum of Solace', 'Die Hard, Mission: Impossible, Kingsman, The Bourne Identity, Taken, True Lies, Salt, Red Sparrow, Argylle');
  Bank.set('film', 'mix', 2, '!actors has played James Bond', 'Sean Connery, Roger Moore, Timothy Dalton, Pierce Brosnan, Daniel Craig, George Lazenby', 'Hugh Grant, Idris Elba, Tom Hardy, Jason Statham, Colin Firth, Michael Caine, Liam Neeson, Henry Cavill');
  Bank.set('film', 'mix', 2, 'a character from Star Wars', 'Chewbacca, Boba Fett, Jar Jar Binks, Lando Calrissian, Obi-Wan Kenobi, Grogu, Jabba the Hutt, Kylo Ren, R2-D2', 'Spock, Gandalf, Ripley, Neo, Captain Kirk, Groot, Zaphod Beeblebrox, Katniss, Marty McFly');
  Bank.set('film', 'mix', 2, 'a character from The Lord of the Rings', 'Gandalf, Gollum, Legolas, Aragorn, Samwise, Boromir, Gimli, Sauron, Pippin, Galadriel', 'Dumbledore, Aslan, Yoda, Tyrion, Merlin, Voldemort, Eragon, Westley, Khaleesi');
  Bank.set('film', 'mix', 2, 'a musical', 'Grease, Chicago, Hairspray, Cats, The Greatest Showman, Wicked, Mamma Mia!, West Side Story, La La Land', 'Titanic, Gladiator, Notting Hill, Jaws, Rocky, Speed, Clueless, Twilight, Braveheart');

  Bank.lines('film', 'mix', `1|What sinks the Titanic?|An iceberg|A whale|A submarine|A very big passenger
1|In Jaws, what is the problem at the beach?|A giant shark|A giant octopus|Pirates|No ice cream
1|What does E.T. want to do?|Phone home|Eat pizza|Drive a car|Win a race
1|What colour pill does Neo take in The Matrix?|Red|Blue|Green|Purple
1|What car is the time machine in Back to the Future?|DeLorean|Ferrari|Mini|Porsche|It has to hit 88 miles per hour.
2|How fast must the DeLorean go to travel through time?|88 mph|55 mph|100 mph|121 mph
2|What is the volleyball called in Cast Away?|Wilson|Spalding|Barry|Friday
2|What is the name of the hobbits' home?|The Shire|Mordor|Rivendell|Narnia
2|Which film has the famous line "I see dead people"?|The Sixth Sense|Ghostbusters|Casper|The Shining
2|Which film has the line "Here's Johnny!"?|The Shining|Psycho|Scream|Halloween
2|Which film has the line "I'll be back"?|The Terminator|Rambo|Die Hard|RoboCop
2|Which film has the line "You're gonna need a bigger boat"?|Jaws|Titanic|Moby Dick|Pirates of the Caribbean
2|Which film has the line "Houston, we have a problem"?|Apollo 13|Gravity|Armageddon|Star Trek
2|Which film has the line "Life is like a box of chocolates"?|Forrest Gump|Wonka|Chocolat|Big|His mama always said it.
2|Which film has the line "I am your father"?|The Empire Strikes Back|Taken|Mrs. Doubtfire|Gladiator
2|Which film has the line "My precious"?|The Lord of the Rings|Star Wars|Ice Age|Aladdin
2|Which film has the line "Get in, loser, we're going shopping"?|Mean Girls|Clueless|Legally Blonde|Barbie
2|What is Indiana Jones afraid of?|Snakes|Spiders|Heights|Rats
2|What weapon does Indiana Jones carry on his belt?|A whip|A sword|A bow|A frying pan
2|What is the name of the wizard school in Harry Potter?|Hogwarts|Beauxbatons|Durmstrang|Camelot
2|Which film won 11 Oscars, tied for the most ever?|Titanic|Avatar|Star Wars|Gladiator|Ben-Hur and The Return of the King also won 11.
2|In Ghostbusters, what giant thing stomps through New York?|A marshmallow man|A burger|A snowman|A teddy bear
2|What are Oscars officially called?|Academy Awards|Hollywood Awards|Golden Globes|Screen Honours
2|Which country makes "Bollywood" films?|India|Brazil|Belgium|Bolivia
3|Which film features a character called "The Dude"?|The Big Lebowski|Point Break|Wayne's World|Fight Club
2|What is Rocky's job?|Boxer|Miner|Soldier|Butcher
3|Who composed the music for Star Wars, Jaws and Jurassic Park?|John Williams|Hans Zimmer|Danny Elfman|James Horner
3|Who composed the music for The Lion King, Gladiator and Inception?|Hans Zimmer|John Williams|Ennio Morricone|Howard Shore`);

  Bank.lines('disney', 'mix', `2|Which film has the line "Just keep swimming"?|Finding Nemo|Jaws|The Little Mermaid|Free Willy
2|Which film has the line "To infinity and beyond"?|Toy Story|Lightyear Away|Star Wars|WALL-E
2|What is Shrek?|An ogre|A troll|A giant|A goblin
2|What does Shrek say ogres are like?|Onions|Cakes|Parfaits|Swamps|They both have layers.
2|What is the name of Wallace's dog?|Gromit|Gnasher|Scooby|Preston
1|Which cheese does Wallace love most?|Wensleydale|Cheddar|Brie|Edam
2|What is the highest-grossing film of all time (without counting inflation)?|Avatar|Titanic|Avengers: Endgame|Frozen
2|What kind of fish is Nemo?|Clownfish|Goldfish|Blue tang|Pufferfish
2|What kind of animal is Pumbaa?|Warthog|Wild boar|Hippo|Pig
2|What is the name of the rabbit in Bambi?|Thumper|Flopsy|Bugs|Roger
2|What does Wall-E collect?|Rubbish|Stars|Robots|Birds
2|What is the snowman in Frozen called?|Olaf|Sven|Frosty|Hans
2|What does "Hakuna Matata" mean?|No worries|Long live the king|Good morning|Eat more bugs
2|In The Lion King, what does Pumbaa have a problem with?|Really bad wind|His teeth|His memory|Flying|He is one of us.
3|Which film was the first ever full-length computer-animated feature?|Toy Story|Shrek|Antz|Tron
2|How many Minions does Gru's plan need? Trick question: what colour are they?|Yellow|Blue|Green|Orange
2|What fruit do Minions go mad for?|Bananas|Apples|Oranges|Grapes
2|Who is the voice of Donkey in Shrek?|Eddie Murphy|Chris Rock|Will Smith|Kevin Hart
2|Who is the voice of Woody in Toy Story?|Tom Hanks|Tim Allen|Jim Carrey|Steve Martin
2|Who is the voice of Genie in the 1992 film Aladdin?|Robin Williams|Will Smith|Eddie Murphy|Billy Crystal
2|Who is the voice of Po in Kung Fu Panda?|Jack Black|Seth Rogen|John Goodman|James Corden
2|Who is the voice of Maui in Moana?|Dwayne Johnson|Vin Diesel|Jason Momoa|Taika Waititi
2|Who is the voice of Elsa in Frozen?|Idina Menzel|Kristen Bell|Ariana Grande|Demi Lovato
1|What does Snow White eat that sends her to sleep?|A poisoned apple|A magic bean|A bad mushroom|A cursed cupcake
1|What does Cinderella leave behind at the ball?|A glass slipper|Her handbag|A golden ring|Her pumpkin
1|What does Cinderella's coach turn back into at midnight?|A pumpkin|A watermelon|A mouse|A bathtub
1|What grows when Pinocchio tells a lie?|His nose|His ears|His feet|His belly
1|How many wishes does Aladdin's genie give?|Three|One|Five|Ten
1|What is Aladdin's monkey called?|Abu|Iago|Rajah|Apu
2|What kind of animal is Iago in Aladdin?|A parrot|A monkey|A tiger|A snake
1|What is Dumbo's special talent?|He can fly|He can sing|He can swim|He can juggle
1|What are Dumbo's wings really?|His ears|His feet|A cape|Feathers
2|What is the name of the boy who owns Woody and Buzz?|Andy|Sid|Bonnie|Bobby
2|Who is the mean kid next door in Toy Story?|Sid|Andy|Al|Stinky Pete
2|What is written under Woody's boot?|ANDY|WOODY|MADE IN CHINA|HOWDY
2|What powers the city in Monsters, Inc.?|Children's screams|Electricity|Coal|Burps|Then they find out that laughter works even better.
2|What does Carl in Up tie to his house to make it fly?|Balloons|Kites|Birds|Rockets
2|What is the name of the talking dog in Up?|Dug|Max|Rex|Buddy
2|What restaurant does Remy cook in?|Gusteau's|Pierre's|Chez Rat|Le Fromage
2|What is Lightning McQueen's catchphrase?|Ka-chow!|Vroom!|Eat my dust!|Beep beep!
2|What must Moana put back to save the islands?|The heart of Te Fiti|A magic shell|A golden crown|A pearl
2|What must you not talk about in Encanto?|Bruno|The candle|Mirabel|The donkey
2|What is Elsa's little sister called?|Anna|Olaf|Belle|Hanna
2|What is the name of Elsa and Anna's kingdom?|Arendelle|Corona|Agrabah|DunBroch
2|What is the name of the reindeer in Frozen?|Sven|Rudolf|Kristoff|Olaf
2|What does Olaf love the idea of?|Summer|Christmas|Fire|Carrots
2|What colour is Joy's hair in Inside Out?|Blue|Yellow|Red|Green
2|Which emotion in Inside Out is red and hot-headed?|Anger|Fear|Disgust|Joy
2|What kind of animal is Scar's gang in The Lion King?|Hyenas|Wolves|Jackals|Vultures
2|What instrument does Louis the alligator play in The Princess and the Frog?|Trumpet|Piano|Drums|Banjo
2|What does Beast give Belle that she loves most?|A library|A pony|A dress|A cake
2|What is Belle's favourite thing to do?|Read books|Ride horses|Bake bread|Fight dragons
2|What are Chip and Mrs Potts?|A teacup and a teapot|A spoon and a fork|A clock and a candle|A chair and a table
2|What lucky animal travels with Mulan and Mushu?|A cricket|A mouse|A bird|A lizard
2|What is Baloo?|A bear|A panther|A tiger|An ape
2|What kind of snake is Kaa in The Jungle Book?|A python|A cobra|A rattlesnake|An adder
2|What is Winnie the Pooh always hungry for?|Honey|Jam|Biscuits|Porridge
2|Who is Winnie the Pooh's gloomy donkey friend?|Eeyore|Tigger|Piglet|Rabbit
2|What is Mickey Mouse's dog called?|Pluto|Goofy|Max|Bruno
2|What is Mickey Mouse's girlfriend called?|Minnie|Daisy|Molly|Millie
2|Who is always cross and wears no trousers?|Donald Duck|Mickey Mouse|Goofy|Pluto
2|Who are Donald Duck's three nephews?|Huey, Dewey and Louie|Snap, Crackle and Pop|Larry, Curly and Moe|Chip, Dale and Dave
3|Which was the very first full-length Disney cartoon?|Snow White and the Seven Dwarfs|Pinocchio|Bambi|Cinderella
2|In Kung Fu Panda, what does Po's dad sell?|Noodles|Dumplings|Rice|Tofu
2|What is Hiccup's dragon in How to Train Your Dragon?|A Night Fury|A Fire Drake|A Snow Wyvern|A Green Dragon
2|What does Scrat chase in every Ice Age film?|An acorn|A mammoth|A fish|A snowball
2|What do the animals in Madagascar escape from?|A zoo|A circus|A farm|A ship`);

  // ---- Marvel -------------------------------------------------------------------
  // hero | real name | actor | first film with them | what they do | tier | side
  Bank.table('marvel', 'hero name actor film power tier side', `Iron Man|Tony Stark|Robert Downey Jr.|Iron Man|a flying metal suit|1|good
Captain America|Steve Rogers|Chris Evans|Captain America: The First Avenger|super-soldier strength and a round shield|1|good
Thor||Chris Hemsworth|Thor|a magic hammer and lightning|1|good
The Hulk|Bruce Banner|Mark Ruffalo||getting angry and enormous|1|good
Black Widow|Natasha Romanoff|Scarlett Johansson|Iron Man 2|spy skills|1|good
Hawkeye|Clint Barton|Jeremy Renner||never missing with a bow and arrow|1|good
Spider-Man|Peter Parker|Tom Holland||climbing walls and shooting webs|1|good
Black Panther|T'Challa|Chadwick Boseman||a vibranium suit|1|good
Doctor Strange|Stephen Strange|Benedict Cumberbatch|Doctor Strange|magic portals|1|good
Ant-Man|Scott Lang|Paul Rudd|Ant-Man|shrinking to the size of an insect|1|good
The Wasp|Hope van Dyne|Evangeline Lilly|Ant-Man|shrinking and flying|2|good
Captain Marvel|Carol Danvers|Brie Larson|Captain Marvel|firing energy blasts and flying through space|1|good
Star-Lord|Peter Quill|Chris Pratt|Guardians of the Galaxy|rocket boots and dance moves|1|good
Scarlet Witch|Wanda Maximoff|Elizabeth Olsen||chaos magic|1|good
Quicksilver|Pietro Maximoff|Aaron Taylor-Johnson||running at super speed|2|good
Falcon|Sam Wilson|Anthony Mackie|Captain America: The Winter Soldier|mechanical wings|1|good
Winter Soldier|Bucky Barnes|Sebastian Stan||a metal arm|1|good
War Machine|James Rhodes|Don Cheadle||a heavily armed metal suit|2|good
Wolverine|Logan|Hugh Jackman|X-Men|claws and healing|1|good
Deadpool|Wade Wilson|Ryan Reynolds||healing and never shutting up|1|good
Professor X|Charles Xavier|Patrick Stewart|X-Men|reading minds|1|good
Magneto|Erik Lehnsherr|Ian McKellen|X-Men|controlling metal|1|bad
Storm|Ororo Munroe|Halle Berry|X-Men|controlling the weather|2|good
Cyclops|Scott Summers|James Marsden|X-Men|red laser eyes|2|good
Rogue||Anna Paquin|X-Men|stealing powers by touch|2|good
Nightcrawler|Kurt Wagner|Alan Cumming|X2|teleporting in a puff of smoke|3|good
Daredevil|Matt Murdock|Charlie Cox||super hearing, because he is blind|2|good
The Punisher|Frank Castle|Jon Bernthal|||2|good
Jessica Jones||Krysten Ritter|||3|good
Moon Knight|Marc Spector|Oscar Isaac|||2|good
Ms. Marvel|Kamala Khan|Iman Vellani||stretchy glowing hard light|2|good
She-Hulk|Jennifer Walters|Tatiana Maslany|||2|good
Shang-Chi||Simu Liu|Shang-Chi and the Legend of the Ten Rings|kung fu and ten magic rings|2|good
Gamora||Zoe Saldaña|Guardians of the Galaxy||1|good
Drax||Dave Bautista|Guardians of the Galaxy||1|good
Nebula||Karen Gillan|Guardians of the Galaxy||2|good
Mantis||Pom Klementieff||feeling other people's emotions|2|good
Vision||Paul Bettany|||2|good
Nick Fury||Samuel L. Jackson|||1|good
Loki||Tom Hiddleston|Thor|tricks and shapeshifting|1|bad
Thanos||Josh Brolin||wiping out half the universe with a snap|1|bad
Green Goblin|Norman Osborn|Willem Dafoe|Spider-Man|a glider and pumpkin bombs|1|bad
Doctor Octopus|Otto Octavius|Alfred Molina|Spider-Man 2|four metal tentacles|1|bad
Sandman|Flint Marko|Thomas Haden Church|Spider-Man 3|turning into sand|2|bad
Venom|Eddie Brock|Tom Hardy|||1|bad
Electro|Max Dillon|Jamie Foxx||electricity|2|bad
Vulture|Adrian Toomes|Michael Keaton|Spider-Man: Homecoming|a flying winged suit|2|bad
Mysterio|Quentin Beck|Jake Gyllenhaal|Spider-Man: Far From Home|illusions and drones|2|bad
Killmonger|Erik Stevens|Michael B. Jordan|Black Panther||2|bad
Hela||Cate Blanchett|Thor: Ragnarok||2|bad
Kingpin|Wilson Fisk|Vincent D'Onofrio||being enormous and in charge of all the crime|2|bad
Red Skull|Johann Schmidt|Hugo Weaving|Captain America: The First Avenger||3|bad
Ultron||James Spader|||2|bad
Mystique|Raven Darkhölme|Rebecca Romijn|X-Men|turning into anybody|2|bad
Yelena Belova||Florence Pugh|Black Widow||2|good
Kate Bishop||Hailee Steinfeld|||2|good
Agatha Harkness||Kathryn Hahn|||2|bad
Mister Fantastic|Reed Richards|Pedro Pascal||stretching like elastic|2|good
Invisible Woman|Sue Storm|Vanessa Kirby||turning invisible|2|good
Human Torch|Johnny Storm|Joseph Quinn||bursting into flames|2|good
The Thing|Ben Grimm|Ebon Moss-Bachrach||being made of rock|2|good`, [
    { t: 'marvel', s: 'name', d: 'tier', a: 'name', k: 'hero', near: 'side', q: ["What is {hero}'s real name?", 'Who is {hero} when the costume comes off?'] },
    { t: 'marvel', s: 'name', d: 'tier', a: 'hero', k: 'name', near: 'side', q: ['{name} is better known as who?', 'Which Marvel character is really {name}?'] },
    { t: 'marvel', s: 'act', d: 'tier', a: 'actor', k: 'hero', q: ['Which of these actors has played {hero}?', 'Who has played {hero} on screen?'] },
    { t: 'marvel', s: 'act', d: 'tier', a: 'hero', k: 'actor', q: ['Which Marvel character has {actor} played?'] },
    { t: 'marvel', s: 'mix', d: 'tier', a: 'hero', k: 'power', loose: 1, q: ['Whose special power is {power}?', 'Which Marvel character is known for {power}?'] }
  ]);
  Bank.table('mcuyear', 'title year villain tier', `Iron Man|2008|Obadiah Stane|1
Thor|2011|Loki|2
Captain America: The First Avenger|2011|Red Skull|2
The Avengers|2012|Loki|1
Iron Man 3|2013|Aldrich Killian|3
Guardians of the Galaxy|2014|Ronan the Accuser|2
Avengers: Age of Ultron|2015|Ultron|1
Ant-Man|2015|Yellowjacket|3
Captain America: Civil War|2016|Helmut Zemo|2
Doctor Strange|2016|Dormammu|3
Guardians of the Galaxy Vol. 2|2017|Ego|2
Spider-Man: Homecoming|2017|Vulture|2
Thor: Ragnarok|2017|Hela|2
Black Panther|2018|Killmonger|1
Avengers: Infinity War|2018|Thanos|1
Avengers: Endgame|2019|Thanos|1
Spider-Man: Far From Home|2019|Mysterio|2
Shang-Chi and the Legend of the Ten Rings|2021|Wenwu|3
Eternals|2021||3
Spider-Man: No Way Home|2021|Green Goblin|1
Thor: Love and Thunder|2022|Gorr the God Butcher|2
Black Panther: Wakanda Forever|2022|Namor|2
Guardians of the Galaxy Vol. 3|2023|The High Evolutionary|2
Deadpool & Wolverine|2024|Cassandra Nova|2
Thunderbolts*|2025||3`, [
    { t: 'marvel', s: 'mcu', d: 'tier', dd: 1, a: 'year', year: 2, q: ['What year did {title} come out?'] },
    { t: 'marvel', s: 'bad', d: 'tier', a: 'villain', k: 'title', q: ['Who is the main villain in {title}?'] },
    { t: 'marvel', s: 'bad', d: 'tier', dd: 1, a: 'title', k: 'villain', q: ['{villain} is the baddie in which film?'] }
  ]);
  Bank.set('marvel', 'mix', 1, 'one of the original six Avengers in the films', 'Iron Man, Thor, The Hulk, Captain America, Black Widow, Hawkeye', 'Spider-Man, Ant-Man, Wolverine, Black Panther, Doctor Strange, Falcon, Deadpool, Vision');
  Bank.set('marvel', 'mix', 1, 'one of the Guardians of the Galaxy', 'Groot, Rocket, Drax, Gamora, Star-Lord, Mantis, Nebula', 'Falcon, Wasp, Nakia, Storm, Beast, Winter Soldier, Iron Fist, Quicksilver');
  Bank.set('marvel', 'mix', 2, 'one of the Infinity Stones', 'Space, Mind, Reality, Power, Time, Soul', 'Fire, Gravity, Love, Death, Energy, Truth, Dream, Gravy');
  Bank.set('marvel', 'mix', 2, 'one of the X-Men', 'Cyclops, Storm, Rogue, Beast, Gambit, Iceman, Nightcrawler, Jean Grey, Jubilee, Colossus', 'Daredevil, Cyborg, Hawkeye, Luke Cage, Green Arrow, Raven, Black Canary, Blade, Mantis');
  Bank.set('marvel', 'bad', 2, 'a Spider-Man villain', 'Green Goblin, Doctor Octopus, Venom, Sandman, Lizard, Mysterio, Vulture, Rhino, Electro, Scorpion', 'The Joker, Bane, Thanos, Red Skull, Two-Face, Loki, Magneto, Lex Luthor, Deathstroke, Killmonger');
  Bank.lines('marvel', 'mix', `1|What bit Peter Parker?|A radioactive spider|A vampire bat|A radioactive scorpion|His aunt
1|What colour is the Hulk?|Green|Blue|Purple|Grey
1|What are the only words Groot normally says?|I am Groot|I am tree|Groot is good|We are Groot|He does say "We are Groot" once. Sniff.
1|What is Thor's hammer called?|Mjolnir|Excalibur|Stormbringer|Gungnir
2|What is Thor's axe called?|Stormbreaker|Mjolnir|Thunderclap|Hofund
1|What metal is Captain America's shield made of?|Vibranium|Adamantium|Titanium|Tin foil
1|What metal covers Wolverine's bones?|Adamantium|Vibranium|Steel|Uru
1|Which country does Black Panther rule?|Wakanda|Genosha|Sokovia|Latveria
2|Which country does Doctor Doom rule?|Latveria|Wakanda|Sokovia|Symkaria
1|How much of all life does Thanos wipe out with his snap?|Half|A quarter|All of it|A third
1|What does Thanos wear on his hand?|The Infinity Gauntlet|The Power Glove|The Iron Fist|Oven gloves
2|What is the name of Tony Stark's first computer butler?|J.A.R.V.I.S.|F.R.I.D.A.Y.|H.A.L.|Alfred
2|What do the Avengers eat after the battle of New York?|Shawarma|Pizza|Burgers|Hot dogs|They look exhausted. We understand.
2|What does Deadpool love to eat?|Chimichangas|Sushi|Doughnuts|Meatballs
2|What is the name of the newspaper where Peter Parker sells photos?|The Daily Bugle|The Daily Planet|The Gotham Gazette|The Daily Mail
2|Who is Peter Parker's grumpy boss at the newspaper?|J. Jonah Jameson|Perry White|Norman Osborn|Wilson Fisk
1|Who is Peter Parker's aunt?|Aunt May|Aunt Peggy|Aunt Mary|Aunt Jane
2|What is Hulk's scientist speciality?|Gamma radiation|Dinosaurs|Rocket fuel|Baking
2|Where is Thor from?|Asgard|Olympus|Atlantis|Norway
2|Who is Thor's father?|Odin|Zeus|Loki|Heimdall
2|Which comics legend popped up for a few seconds in nearly every early Marvel film?|Stan Lee|Jack Kirby|Steve Ditko|Bob Kane
2|What animal is Rocket?|A raccoon|A fox|A badger|A beaver|Just do not call him one.
2|What is the name of Captain Marvel's cat-like pet?|Goose|Maverick|Duck|Iceman
2|What does S.H.I.E.L.D. boss Nick Fury wear?|An eyepatch|A top hat|A monocle|A cape
2|What is Star-Lord's favourite gadget?|A Walkman|A laser guitar|A robot dog|A games console
2|What school does Professor X run?|A school for gifted youngsters|A cookery school|A driving school|A circus school
3|What is the name of the Black Panther's sister?|Shuri|Nakia|Okoye|Ramonda
3|What is the name of the Black Panther's royal guard?|The Dora Milaje|The Valkyries|The Kree|The Hand
3|Which alien race does Captain Marvel first fight for?|The Kree|The Skrulls|The Chitauri|The Celestials
3|Which alien army invades New York in The Avengers?|The Chitauri|The Skrulls|The Kree|The Outriders
2|How many years pass between the snap and the big fix in Avengers: Endgame?|Five|One|Ten|Two
2|Who says "I am Iron Man" to finish off Thanos?|Tony Stark|Steve Rogers|James Rhodes|Happy Hogan
2|What does Captain America finally say before the huge Endgame battle?|Avengers, assemble|Avengers, lunch|Let's go home|For Asgard
2|What colour is Black Widow's hair, most famously?|Red|Black|Green|Silver
2|What is Hawkeye's weapon?|A bow and arrow|A slingshot|A crossbow|Throwing stars
2|What is Loki the god of?|Mischief|Thunder|War|Cheese
2|What is the name of Thanos's home planet?|Titan|Xandar|Knowhere|Sakaar
3|What is Miles Morales' superhero name?|Spider-Man|Venom|Prowler|Night Monkey
2|What building does Doctor Strange live in?|The Sanctum Sanctorum|Avengers Tower|The Baxter Building|The Daily Bugle
2|Who lives in the Baxter Building?|The Fantastic Four|The X-Men|The Avengers|Spider-Man
3|What year was Spider-Man's first comic?|1962|1939|1975|1954
2|What is the name of Star-Lord's first spaceship?|The Milano|The Benatar|The Falcon|The Enterprise|Named after the actress Alyssa Milano.
2|What does Ant-Man's suit run on?|Pym Particles|Vibranium|Sugar|Arc power
2|What is in the middle of Iron Man's chest?|An arc reactor|A battery pack|An Infinity Stone|A sandwich`);

  // ---- DC and others -----------------------------------------------------------------------
  Bank.table('dc', 'hero name actor power tier side', `Batman|Bruce Wayne|Christian Bale|being rich and very cross|1|good
Superman|Clark Kent|Henry Cavill|flying, strength and laser eyes|1|good
Wonder Woman|Diana Prince|Gal Gadot|a lasso that makes you tell the truth|1|good
The Flash|Barry Allen|Ezra Miller|running faster than light|1|good
Aquaman|Arthur Curry|Jason Momoa|talking to fish|1|good
Cyborg|Victor Stone|Ray Fisher|being half machine|2|good
Green Lantern|Hal Jordan|Ryan Reynolds|a magic green ring|1|good
Supergirl|Kara Zor-El|Melissa Benoist||1|good
Shazam|Billy Batson|Zachary Levi|turning into a grown-up by shouting a magic word|2|good
Robin|Dick Grayson|Chris O'Donnell||1|good
Nightwing|Dick Grayson|Brenton Thwaites||3|good
Batgirl|Barbara Gordon|Alicia Silverstone||2|good
Green Arrow|Oliver Queen|Stephen Amell|trick arrows|2|good
Catwoman|Selina Kyle|Anne Hathaway|cat burgling|1|bad
The Joker|Arthur Fleck|Joaquin Phoenix|terrible jokes and worse crimes|1|bad
Harley Quinn|Harleen Quinzel|Margot Robbie|a giant mallet|1|bad
The Penguin|Oswald Cobblepot|Colin Farrell|trick umbrellas|1|bad
The Riddler|Edward Nygma|Jim Carrey|leaving puzzles at his crimes|1|bad
Two-Face|Harvey Dent|Aaron Eckhart|flipping a coin to decide everything|1|bad
Bane||Tom Hardy|super-strength from Venom|2|bad
Poison Ivy|Pamela Isley|Uma Thurman|controlling plants|2|bad
Mr. Freeze|Victor Fries|Arnold Schwarzenegger|a freeze gun|2|bad
Scarecrow|Jonathan Crane|Cillian Murphy|fear gas|2|bad
Lex Luthor|||hating Superman|1|bad
General Zod||Michael Shannon||2|bad
Black Adam||Dwayne Johnson||1|bad
Bloodsport|Robert DuBois|Idris Elba||3|bad
Peacemaker|Christopher Smith|John Cena||2|bad
Mr Incredible|Bob Parr|||1|good
Elastigirl|Helen Parr||stretching|2|good
Kick-Ass|Dave Lizewski|Aaron Taylor-Johnson||3|good
Hellboy||Ron Perlman|a giant stone hand|2|good`, [
    { t: 'hero', s: 'name', d: 'tier', a: 'name', k: 'hero', near: 'side', q: ["What is {hero}'s real name?", 'Who is {hero} without the costume?'] },
    { t: 'hero', s: 'name', d: 'tier', a: 'hero', k: 'name', near: 'side', q: ['{name} is the real name of which character?'] },
    { t: 'hero', s: 'act', d: 'tier', a: 'actor', k: 'hero', q: ['Which of these actors has played {hero}?', 'Who has played {hero} on screen?'] },
    { t: 'hero', s: 'mix', d: 'tier', a: 'hero', k: 'power', loose: 1, q: ['Who is known for {power}?'] }
  ]);
  Bank.set('hero', 'bat', 1, 'a Batman villain', 'The Joker, The Penguin, The Riddler, Two-Face, Bane, Poison Ivy, Scarecrow, Mr. Freeze, Killer Croc, Clayface', 'Green Goblin, Magneto, Lex Luthor, Loki, Doctor Octopus, Thanos, General Zod, Venom, Ultron, Darkseid');
  Bank.set('hero', 'bat', 2, '!actors has played Batman in a film', 'Michael Keaton, Val Kilmer, George Clooney, Christian Bale, Ben Affleck, Robert Pattinson, Adam West', 'Tom Cruise, Hugh Jackman, Brad Pitt, Chris Evans, Matt Damon, Keanu Reeves, Henry Cavill, Tom Hardy');
  Bank.set('hero', 'act', 2, '!actors has played the Joker', 'Heath Ledger, Jared Leto, Jack Nicholson, Cesar Romero, Barry Keoghan', 'Johnny Depp, Jim Carrey, Willem Dafoe, Christian Bale, Danny DeVito, Tom Hardy, Gary Oldman');
  Bank.set('hero', 'mix', 2, 'a DC hero (not Marvel)', 'Batman, Superman, Wonder Woman, The Flash, Aquaman, Green Lantern, Cyborg, Shazam, Blue Beetle, Green Arrow', 'Iron Man, Thor, Daredevil, Wolverine, Black Panther, Storm, Star-Lord, Hawkeye, Blade, Ghost Rider');
  Bank.lines('hero', 'bat', `1|What city does Batman protect?|Gotham City|Metropolis|Star City|Central City
1|What is the name of Batman's butler?|Alfred|Jeeves|Jarvis|Barry
1|What does Batman drive?|The Batmobile|The Batwagon|The Robin Reliant|The Mystery Machine
1|Who is Batman's most famous sidekick?|Robin|Bucky|Kato|Speedy
2|How does Commissioner Gordon call Batman?|A light in the sky|A loud horn|A secret phone app|A carrier bat
2|What happened to Bruce Wayne's parents?|They were shot in an alley|They were lost at sea|They fell off a cliff|They moved to Spain
2|What is the prison for Gotham's maddest criminals called?|Arkham Asylum|Azkaban|Belle Reve|Alcatraz
2|What does the Joker's face look like?|A clown|A skeleton|A cat|A bat
2|What is Bruce Wayne's house called?|Wayne Manor|Arkham House|Downton Abbey|Gotham Hall
2|Which comic did Batman first appear in?|Detective Comics|Action Comics|The Beano|Amazing Fantasy
3|What year did Batman first appear in a comic?|1939|1962|1925|1951
2|What does Two-Face use to make his decisions?|A coin|A dice|A pack of cards|A magic 8 ball
2|Which animal scared young Bruce Wayne down a well?|Bats|Rats|Spiders|Snakes
2|What are the main colours of Harley Quinn's classic outfit?|Red and black|Green and purple|Blue and gold|Orange and white
2|Who directed The Dark Knight films?|Christopher Nolan|Tim Burton|Zack Snyder|Matt Reeves
2|In the 1960s TV show, what words filled the screen in a fight?|POW! and ZAP!|OUCH! and YUM!|STOP! and GO!|BAT! and MAN!`);
  Bank.lines('hero', 'mix', `1|What planet is Superman from?|Krypton|Vulcan|Mars|Titan
1|What is Superman's weakness?|Kryptonite|Water|Garlic|Chocolate
1|What city does Superman live in?|Metropolis|Gotham City|Smallville|New York|He grew up in Smallville.
1|Who does Superman fall in love with?|Lois Lane|Mary Jane Watson|Pepper Potts|Vicki Vale
2|What job does Clark Kent do?|Reporter|Teacher|Policeman|Chef
2|Which newspaper does Clark Kent work for?|The Daily Planet|The Daily Bugle|The Times|The Gotham Globe
2|Who are Superman's Earth parents?|Jonathan and Martha Kent|Thomas and Martha Wayne|Ben and May Parker|Homer and Marge
2|What is Superman's dog called?|Krypto|Rex|Ace|Bolt
2|What island is Wonder Woman from?|Themyscira|Atlantis|Avalon|Lesbos
2|Who are Wonder Woman's people?|The Amazons|The Spartans|The Valkyries|The Vikings
2|What does Wonder Woman block bullets with?|Her bracelets|Her crown|Her boots|Her belt
2|What underwater kingdom does Aquaman rule?|Atlantis|Wakanda|Bikini Bottom|Themyscira
2|What weapon does Aquaman carry?|A trident|A hammer|A sword|A harpoon
2|What happens when Billy Batson shouts "Shazam!"?|Lightning turns him into a superhero|He becomes invisible|He grows wings|He gets a pizza
2|What colour is the Flash's suit?|Red|Blue|Yellow|Green
2|How did the Flash get his powers?|Struck by lightning|Bitten by a cheetah|Born on another planet|Drinking too much cola
2|What do the Suicide Squad have in common?|They are criminals|They are aliens|They are robots|They are brothers
2|In Teenage Mutant Ninja Turtles, what kind of animal is Master Splinter?|A rat|An owl|A fox|A frog
1|What do the Teenage Mutant Ninja Turtles eat?|Pizza|Burgers|Sushi|Salad
2|Where do the Teenage Mutant Ninja Turtles live?|In the sewers|In a zoo|In a castle|On the Moon
2|Who is the main enemy of the Teenage Mutant Ninja Turtles?|Shredder|Skeletor|Krang the Great|Megatron
2|Which Ninja Turtle wears the orange mask?|Michelangelo|Leonardo|Donatello|Raphael
2|Which Ninja Turtle wears the blue mask?|Leonardo|Michelangelo|Donatello|Raphael
2|Who is He-Man's bony enemy?|Skeletor|Megatron|Shredder|Mumm-Ra
2|What are the Transformers' goodies called?|Autobots|Decepticons|Dinobots|Gobots
2|Who is the leader of the Autobots?|Optimus Prime|Megatron|Bumblebee|Starscream
2|What colour was the original leader of the Power Rangers?|Red|Blue|Green|Pink
2|What is Edna Mode's rule in The Incredibles?|No capes!|No masks!|No sidekicks!|No snacks!
2|What does Popeye eat to get strong?|Spinach|Broccoli|Beans|Steak
3|Who created Superman?|Jerry Siegel and Joe Shuster|Stan Lee and Jack Kirby|Bob Kane and Bill Finger|Alan Moore
2|Which gods turn up in Wonder Woman's stories?|Greek gods|Norse gods|Egyptian gods|Aztec gods
2|What is the name of Dennis the Menace's dog?|Gnasher|Gromit|Snoopy|Dogmatix`);

  // ---- telly ----------------------------------------------------------------------------------
  // character | show | actor | tier | kind
  Bank.table('tv', 'who show actor tier kind', `Del Boy|Only Fools and Horses|David Jason|1|uk
Rodney Trotter|Only Fools and Horses|Nicholas Lyndhurst|2|uk
Trigger|Only Fools and Horses|Roger Lloyd-Pack|2|uk
David Brent|The Office (UK)|Ricky Gervais|1|uk
Michael Scott|The Office (US)|Steve Carell|1|us
Dwight Schrute|The Office (US)|Rainn Wilson|2|us
Basil Fawlty|Fawlty Towers|John Cleese|2|uk
Manuel|Fawlty Towers|Andrew Sachs|2|uk
Mr Bean|Mr Bean|Rowan Atkinson|1|x
Edmund Blackadder|Blackadder|Rowan Atkinson|2|uk
Baldrick|Blackadder|Tony Robinson|2|uk
Smithy|Gavin & Stacey|James Corden|1|uk
Nessa|Gavin & Stacey|Ruth Jones|1|uk
Will McKenzie|The Inbetweeners|Simon Bird|2|uk
Jay Cartwright|The Inbetweeners|James Buckley|2|uk
Mark Corrigan|Peep Show|David Mitchell|2|uk
Alan Partridge|I'm Alan Partridge|Steve Coogan|2|uk
Vicky Pollard|Little Britain|Matt Lucas|2|uk
Father Dougal McGuire|Father Ted|Ardal O'Hanlon|3|uk
Mrs Doyle|Father Ted|Pauline McLynn|3|uk
Captain Mainwaring|Dad's Army|Arthur Lowe|3|uk
Hyacinth Bucket|Keeping Up Appearances|Patricia Routledge|3|uk
Victor Meldrew|One Foot in the Grave|Richard Wilson|3|uk
Dave Lister|Red Dwarf|Craig Charles|3|uk
Geraldine Granger|The Vicar of Dibley|Dawn French|2|uk
Tommy Shelby|Peaky Blinders|Cillian Murphy|1|uk
Sherlock Holmes|Sherlock|Benedict Cumberbatch|1|uk
John Luther|Luther|Idris Elba|2|uk
Phil Mitchell|EastEnders|Steve McFadden|2|uk
Ken Barlow|Coronation Street|William Roache|3|uk
Rachel Green|Friends|Jennifer Aniston|1|us
Joey Tribbiani|Friends|Matt LeBlanc|1|us
Chandler Bing|Friends|Matthew Perry|1|us
Phoebe Buffay|Friends|Lisa Kudrow|1|us
Ross Geller|Friends|David Schwimmer|1|us
Sheldon Cooper|The Big Bang Theory|Jim Parsons|1|us
Penny|The Big Bang Theory|Kaley Cuoco|2|us
Barney Stinson|How I Met Your Mother|Neil Patrick Harris|2|us
Walter White|Breaking Bad|Bryan Cranston|1|us
Jesse Pinkman|Breaking Bad|Aaron Paul|2|us
Saul Goodman|Better Call Saul|Bob Odenkirk|2|us
Tony Soprano|The Sopranos|James Gandolfini|2|us
Jon Snow|Game of Thrones|Kit Harington|1|us
Tyrion Lannister|Game of Thrones|Peter Dinklage|1|us
Daenerys Targaryen|Game of Thrones|Emilia Clarke|1|us
Cersei Lannister|Game of Thrones|Lena Headey|2|us
Eleven|Stranger Things|Millie Bobby Brown|1|us
Jim Hopper|Stranger Things|David Harbour|2|us
Dustin Henderson|Stranger Things|Gaten Matarazzo|2|us
Wednesday Addams|Wednesday|Jenna Ortega|1|us
Joe Goldberg|You|Penn Badgley|3|us
Lucifer Morningstar|Lucifer|Tom Ellis|2|us
Geralt of Rivia|The Witcher|Henry Cavill|2|us
Jack Bauer|24|Kiefer Sutherland|2|us
Gregory House|House|Hugh Laurie|2|us
Meredith Grey|Grey's Anatomy|Ellen Pompeo|2|us
Dexter Morgan|Dexter|Michael C. Hall|2|us
Rick Grimes|The Walking Dead|Andrew Lincoln|2|us
Michael Scofield|Prison Break|Wentworth Miller|2|us
Harvey Specter|Suits|Gabriel Macht|2|us
Jake Peralta|Brooklyn Nine-Nine|Andy Samberg|2|us
Captain Holt|Brooklyn Nine-Nine|Andre Braugher|2|us
Leslie Knope|Parks and Recreation|Amy Poehler|3|us
Ron Swanson|Parks and Recreation|Nick Offerman|3|us
Phil Dunphy|Modern Family|Ty Burrell|2|us
Gloria Pritchett|Modern Family|Sofía Vergara|2|us
Carrie Bradshaw|Sex and the City|Sarah Jessica Parker|2|us
Frasier Crane|Frasier|Kelsey Grammer|2|us
Cosmo Kramer|Seinfeld|Michael Richards|3|us
Fox Mulder|The X-Files|David Duchovny|2|us
Steve Urkel|Family Matters|Jaleel White|3|us
The Fonz|Happy Days|Henry Winkler|3|us
The Mandalorian|The Mandalorian|Pedro Pascal|2|us
Ted Lasso|Ted Lasso|Jason Sudeikis|1|us
Carmy Berzatto|The Bear|Jeremy Allen White|3|us
Kendall Roy|Succession|Jeremy Strong|3|us
Player 456, Seong Gi-hun|Squid Game|Lee Jung-jae|2|x
The Professor|Money Heist|Álvaro Morte|3|x
Hannah Montana|Hannah Montana|Miley Cyrus|2|us
Will Smith|The Fresh Prince of Bel-Air|Will Smith|1|us
Carlton Banks|The Fresh Prince of Bel-Air|Alfonso Ribeiro|2|us`, [
    { t: 'tv', s: 'who', d: 'tier', a: 'show', k: 'who', near: 'kind', q: ['{who} is a character in which TV show?', 'Which show would you watch to see {who}?'] },
    { t: 'tv', s: 'act', d: 'tier', a: 'actor', k: 'who', near: 'kind', q: ['Who plays {who} in {show}?', 'Which actor is {who} in {show}?'] },
    { t: 'tv', s: 'act', d: 'tier', dd: 1, a: 'show', k: 'actor', near: 'kind', q: ['Which show made {actor} famous, or even more famous?', '{actor} stars in which TV show?'] }
  ]);
  Bank.table('toon', 'who show tier', `Homer|The Simpsons|1
Mr Burns|The Simpsons|1
Ned Flanders|The Simpsons|1
Krusty the Clown|The Simpsons|2
Milhouse|The Simpsons|2
Peter Griffin|Family Guy|1
Stewie|Family Guy|1
Quagmire|Family Guy|2
Eric Cartman|South Park|1
Kenny|South Park|1
Bender|Futurama|2
Fry|Futurama|2
Roger the alien|American Dad!|2
Rick Sanchez|Rick and Morty|1
Patrick Star|SpongeBob SquarePants|1
Squidward|SpongeBob SquarePants|1
Mr Krabs|SpongeBob SquarePants|1
Sandy Cheeks|SpongeBob SquarePants|2
Shaggy|Scooby-Doo|1
Velma|Scooby-Doo|1
Fred Flintstone|The Flintstones|1
Barney Rubble|The Flintstones|2
Finn and Jake|Adventure Time|2
Tommy Pickles|Rugrats|2
Angelica|Rugrats|2
Daddy Pig|Peppa Pig|1
Suzy Sheep|Peppa Pig|2
Bandit and Chilli|Bluey|1
Chase and Marshall|Paw Patrol|1
Ash Ketchum|Pokémon|1
Pikachu|Pokémon|1
Goku|Dragon Ball|1
Naruto|Naruto|1
Luffy|One Piece|2
Aang|Avatar: The Last Airbender|2
Blossom, Bubbles and Buttercup|The Powerpuff Girls|1
Dexter and Dee Dee|Dexter's Laboratory|2
Cosmo and Wanda|The Fairly OddParents|2
Phineas and Ferb|Phineas and Ferb|2
Dr. Doofenshmirtz|Phineas and Ferb|2
Kim Possible|Kim Possible|2
Ben Tennyson|Ben 10|1
Gumball Watterson|The Amazing World of Gumball|2
Mordecai and Rigby|Regular Show|3
Johnny Test|Johnny Test|3
Danger Mouse|Danger Mouse|2
Postman Pat|Postman Pat|1
Tinky Winky|Teletubbies|1
Bob the Builder|Bob the Builder|1
Top Cat|Top Cat|2
Yogi Bear|The Yogi Bear Show|2
Tom and Jerry|Tom and Jerry|1
Wile E. Coyote|Looney Tunes|2
Bugs Bunny|Looney Tunes|1
Optimus Prime|Transformers|1
Inspector Gadget|Inspector Gadget|2
Vi and Jinx|Arcane|3
BoJack|BoJack Horseman|3
Bob, Linda, Tina, Gene and Louise|Bob's Burgers|2
Hank, Dale and Boomhauer|King of the Hill|3`, [
    { t: 'tv', s: 'toon', d: 'tier', a: 'show', k: 'who', q: ['Which cartoon are you watching if you see {who}?', '{who} can be found in which cartoon?'] },
    { t: 'tv', s: 'toon', d: 'tier', a: 'who', k: 'show', q: ['Who would you find in {show}?'] }
  ]);
  Bank.set('tv', 'mix', 1, 'one of the six main characters in Friends', 'Ross, Rachel, Monica, Chandler, Joey, Phoebe', 'Gunther, Janice, Penny, Barney, Robin, Howard, Elaine, Frasier');
  Bank.set('tv', 'toon', 2, 'one of the Teletubbies', 'Tinky Winky, Dipsy, Laa-Laa, Po', 'Tubby, Upsy Daisy, Noo-Noo the Second, La-Po, Wibbly, Iggle Piggle, Bibble');
  Bank.set('tv', 'mix', 2, 'a British soap', 'EastEnders, Coronation Street, Emmerdale, Hollyoaks, Brookside, Doctors', 'Neighbours, Home and Away, Dallas, Casualty, Dynasty, Holby City');
  Bank.set('tv', 'mix', 2, 'a house in Game of Thrones', 'Stark, Lannister, Targaryen, Baratheon, Tyrell, Greyjoy, Bolton, Martell', 'Hufflepuff, Montague, Corleone, Baggins, Gryffindor, Tudor, Capulet, Crawley');
  Bank.lines('tv', 'mix', `1|Who lives in a pineapple under the sea?|SpongeBob SquarePants|Patrick Star|Squidward|Aquaman
1|What is the name of the coffee shop in Friends?|Central Perk|Costa Lotta|Monk's|The Peach Pit
1|What is Homer Simpson's favourite beer?|Duff|Pawtucket|Buzz|Alamo
1|What is Homer Simpson's favourite snack?|Doughnuts|Salad|Crisps|Yoghurt
1|What instrument does Lisa Simpson play?|Saxophone|Trumpet|Violin|Piano
1|What does the Doctor travel through time in?|The TARDIS|A DeLorean|A hot tub|A phone app
2|What does TARDIS look like from the outside?|A blue police box|A red phone box|A green bus|A white van
2|Which villains in Doctor Who shout "Exterminate!"?|Daleks|Cybermen|Weeping Angels|Sontarans
1|What colour is the biggest Teletubby, Tinky Winky?|Purple|Green|Red|Yellow
2|Which quiz show has the famous "Phone a Friend"?|Who Wants to Be a Millionaire?|The Chase|Pointless|Countdown
2|On The Chase, which chaser is known as "The Beast"?|Mark Labbett|Bradley Walsh|Shaun Wallace|Paul Sinha
1|Who hosts The Chase in the UK?|Bradley Walsh|Ant and Dec|Stephen Mulhern|Richard Osman
2|Which singing show has judges in spinning red chairs?|The Voice|The X Factor|Mastermind|Dragons' Den
1|Which show puts celebrities in a jungle to eat bugs?|I'm a Celebrity... Get Me Out of Here!|Love Island|Strictly Come Dancing|Big Brother
1|Which show has bakers sweating in a tent?|The Great British Bake Off|MasterChef|Come Dine with Me|Ready Steady Cook
2|What does Paul Hollywood give to a really good baker?|A handshake|A hug|A gold spoon|A wink
2|Which show has business people begging for money from five rich people?|Dragons' Den|The Apprentice|Bargain Hunt|Deal or No Deal
2|What does Lord Sugar say when he sacks someone?|You're fired!|You're toast!|Get out!|Goodbye!
2|What kind of animal is Shaun, star of his own silent TV show?|A sheep|A dog|A cow|A pig
2|In Squid Game, what shape cookies must players cut out?|Circle, triangle, star or umbrella|Heart, moon, cat or fish|Square, cross, arrow or cloud|Dog, tree, car or boat
2|In Squid Game, what game does the giant doll play?|Red Light, Green Light|Hide and seek|Musical chairs|Tag
2|Who owns Springfield's nuclear power plant in The Simpsons?|Mr Burns|Homer|Moe|Ned Flanders
2|What is the name of the pub in EastEnders?|The Queen Vic|The Rovers Return|The Woolpack|The Winchester
2|What is the name of the pub in Coronation Street?|The Rovers Return|The Queen Vic|The Woolpack|The Nag's Head
2|What is the name of the pub in Emmerdale?|The Woolpack|The Rovers Return|The Queen Vic|The Moon and Stars
2|What does Walter White teach before he turns to crime?|Chemistry|Physics|History|Cookery
2|Which show is about a chemistry teacher making drugs?|Breaking Bad|Ozark|Narcos|The Wire
2|How many dragons hatch for Daenerys in Game of Thrones?|Three|One|Five|Seven
2|What is Scooby-Doo's favourite treat?|Scooby Snacks|Dog biscuits|Bones|Trifle
2|What is the van in Scooby-Doo called?|The Mystery Machine|The Spooky Bus|The Ghost Wagon|The Snack Van
2|What is the full name of the character "The Fresh Prince"?|Will Smith|Carlton Smith|Bel Air|Jazzy Jeff
2|Which city is Friends set in?|New York|Los Angeles|Boston|Chicago
2|Where are the beaches in the original Baywatch?|Los Angeles beaches|Miami|Blackpool|Bondi
2|What does Peppa Pig love jumping in?|Muddy puddles|Swimming pools|Leaves|Custard
2|What kind of dog is Bluey?|Blue Heeler|Poodle|Labrador|Husky
2|Which children's show has a blue train called Thomas?|Thomas & Friends|Chuggington|Postman Pat|Fireman Sam
2|How many judges sit on the Strictly Come Dancing panel?|Four|Three|Five|Six
2|Which car show was hosted by Clarkson, Hammond and May?|Top Gear|Fifth Gear|Pimp My Ride|Wheeler Dealers
2|What is the name of Top Gear's mystery racing driver?|The Stig|The Ghost|The Helmet|The Driver
2|What do Love Islanders say when their phone buzzes?|I've got a text!|Who dis?|It's for me!|Hold the line!
2|What is the longest-running American cartoon?|The Simpsons|Family Guy|South Park|Tom and Jerry
3|In Lost, how did everyone get to the island?|A plane crash|A shipwreck|A submarine|They were kidnapped
3|Which South Korean show became a worldwide streaming smash in 2021?|Squid Game|Crash Landing on You|Hellbound|All of Us Are Dead
2|In Only Fools and Horses, what does Del Boy drive?|A yellow three-wheeled van|A red sports car|A black cab|A milk float
2|What words are written on the Trotters' van after New York, Paris?|Peckham|London|Tokyo|Margate`);
  Bank.guess(`What year did The Simpsons get its own show?|1989|1970|2005||1
What year did Friends start?|1994|1975|2010||1
What year did EastEnders start?|1985|1955|2005||1
What year did Doctor Who first appear on TV?|1963|1930|1995||1
What year did the first James Bond film come out?|1962|1940|1990||1`, true);
  Bank.guess(`How long is the film Titanic?|195|90|300|minutes|1|You could eat about nine pizzas.
How many episodes of Friends were made?|236|60|500|episodes|1
How many Oscars has Walt Disney won? It is the record!|22|3|60|Oscars|1|Twenty-two in competition, plus a few honorary ones.
How tall is Danny DeVito?|147|120|190|cm|1
How many puppies are there in the famous Disney film about spotty dogs?|101|30|200|puppies|1|A few people really do get this wrong.
How many steps does Rocky run up at the Philadelphia museum?|72|20|250|steps|1
How many Infinity Stones are there?|6|2|12|stones|1`);
})();
