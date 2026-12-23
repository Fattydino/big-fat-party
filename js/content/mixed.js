/* Brands, the internet, books, Harry Potter, myths, gross stuff, art, celebrities, true or false, Christmas and pot luck. */
(() => {
  // ---- brands ------------------------------------------------------------------------------------
  Bank.table('brand', 'brand land tier', `Apple|United States|1
Samsung|South Korea|1
LG|South Korea|2
Nintendo|Japan|1
Sony|Japan|1
Canon|Japan|2
Casio|Japan|2
Uniqlo|Japan|2
IKEA|Sweden|1
H&M|Sweden|1
Spotify|Sweden|2
Electrolux|Sweden|3
Zara|Spain|2
Mango (the clothes shop)|Spain|3
Adidas|Germany|1
Puma|Germany|2
Haribo|Germany|1
Aldi|Germany|1
Lidl|Germany|1
Bosch|Germany|2
Hugo Boss|Germany|2
Birkenstock|Germany|2
Gucci|Italy|1
Prada|Italy|1
Versace|Italy|1
Nutella|Italy|2
Lavazza|Italy|2
Chanel|France|1
Louis Vuitton|France|1
Lacoste|France|2
L'Oréal|France|1
Evian|France|2
Rolex|Switzerland|1
Swatch|Switzerland|2
Nestlé|Switzerland|2
Lindt|Switzerland|1
Toblerone|Switzerland|1
Heineken|Netherlands|2
Philips|Netherlands|3
Guinness|Ireland|1
Ryanair|Ireland|1
Primark|Ireland|3
Carlsberg|Denmark|2
Lego|Denmark|1
Pandora jewellery|Denmark|3
Corona beer|Mexico|1
Foster's|Australia|1
Billabong|Australia|2
Red Bull|Austria|2
Nando's|South Africa|2
Cadbury|Britain|1
Greggs|Britain|1
Dyson|Britain|1
Tesco|Britain|1
Burberry|Britain|1
Dr. Martens|Britain|2
Nokia|Finland|2
Huawei|China|1
TikTok|China|1
Shein|China|2
Havaianas|Brazil|2
Lululemon|Canada|3
BlackBerry|Canada|3
Tim Hortons|Canada|2
Jollibee|Philippines|3
Stella Artois|Belgium|2
Nike|United States|1
Starbucks|United States|1
Levi's|United States|1
Crocs|United States|1
Walmart|United States|1
Pringles|United States|1
Ben & Jerry's|United States|1`, [
    { t: 'brand', s: 'from', d: 'tier', a: 'land', k: 'brand', q: ['Which country is {brand} from?', '{brand} started in which country?'] },
    { t: 'brand', s: 'from', d: 'tier', a: 'brand', k: 'land', q: ['Which of these brands started in {land}?'] }
  ]);
  Bank.table('founder', 'what who tier', `Amazon|Jeff Bezos|1
Microsoft|Bill Gates and Paul Allen|1
Facebook|Mark Zuckerberg|1
Apple|Steve Jobs and Steve Wozniak|1
SpaceX|Elon Musk|1
Virgin|Richard Branson|1
IKEA|Ingvar Kamprad|2
Google|Larry Page and Sergey Brin|2
Wikipedia|Jimmy Wales and Larry Sanger|2
Spotify|Daniel Ek and Martin Lorentzon|3
KFC|Colonel Sanders|1
Nike|Phil Knight and Bill Bowerman|2
Adidas|Adi Dassler|2
Puma|Rudolf Dassler|3
The Body Shop|Anita Roddick|2
easyJet|Stelios Haji-Ioannou|2
Netflix|Reed Hastings and Marc Randolph|3
Snapchat|Evan Spiegel and Bobby Murphy|3
Amstrad|Alan Sugar|2
Fenty Beauty|Rihanna|1
Skims|Kim Kardashian|1
Prime (the drink)|KSI and Logan Paul|1
Feastables chocolate|MrBeast|1
Zara|Amancio Ortega|3
Coca-Cola|John Pemberton|2
Gymshark|Ben Francis|2
Instagram|Kevin Systrom and Mike Krieger|3
Uber|Travis Kalanick and Garrett Camp|3
Alibaba|Jack Ma|2
Tesco|Jack Cohen|3
Penguin Books|Allen Lane|3
Red Bull|Dietrich Mateschitz and Chaleo Yoovidhya|3
Beats headphones|Dr. Dre and Jimmy Iovine|1
Goop|Gwyneth Paltrow|2
Teremana tequila|Dwayne "The Rock" Johnson|2`, [{ t: 'brand', s: 'who', d: 'tier', a: 'who', k: 'what', q: ['Who started {what}?', 'Who is behind {what}?'] }, { t: 'brand', s: 'who', d: 'tier', a: 'what', k: 'who', q: ['What did {who} start?'] }]);
  Bank.table('slogan', 'line brand tier', `Just Do It|Nike|1
I'm Lovin' It|McDonald's|1
Every Little Helps|Tesco|1
Because You're Worth It|L'Oréal|1
Gives You Wings|Red Bull|1
The Best a Man Can Get|Gillette|1
Think Different|Apple|2
Finger Lickin' Good|KFC|1
Taste the Rainbow|Skittles|1
Once You Pop, You Can't Stop|Pringles|1
Should've Gone To...|Specsavers|1
Does Exactly What It Says on the Tin|Ronseal|1
Vorsprung durch Technik|Audi|1
Never Knowingly Undersold|John Lewis|2
Eat Fresh|Subway|1
Have It Your Way|Burger King|1
Melts in Your Mouth, Not in Your Hand|M&M's|1
The Ultimate Driving Machine|BMW|2
Impossible Is Nothing|Adidas|2
Connecting People|Nokia|2
Holidays Are Coming|Coca-Cola|1
Probably the Best Beer in the World|Carlsberg|1
Simples!|Compare the Market|1
They're Gr-r-reat!|Frosties|1
Snap! Crackle! Pop!|Rice Krispies|1
Makes Exceedingly Good Cakes|Mr Kipling|1
Loves the Jobs You Hate|Mr Muscle|2
Love It or Hate It|Marmite|1
You're Not You When You're Hungry|Snickers|1
The Happiest Place on Earth|Disneyland|1
A Diamond Is Forever|De Beers|3
Maybe She's Born With It|Maybelline|1
Reassuringly Expensive|Stella Artois|3
Bang! And the Dirt Is Gone|Cillit Bang|1
The World's Favourite Airline|British Airways|2
Do You Love Anyone Enough to Give Them Your Last One?|Rolo|2
It's Good to Talk|BT|3
The Mint With the Hole|Polo|1
Have a Break|KitKat|1
This Is Not Just Food...|M&S|2
Live Well for Less|Sainsbury's|3
Belong Anywhere|Airbnb|3
Finger of Fudge Is Just Enough|Cadbury|2
Washing Machines Live Longer|Calgon|1
Put a Tiger in Your Tank|Esso|3`, [{ t: 'brand', s: 'slogan', d: 'tier', a: 'brand', k: 'line', q: ['Whose slogan is or was "{line}"?', '"{line}" Which brand is it?'] }, { t: 'brand', s: 'slogan', d: 'tier', a: 'line', k: 'brand', loose: 1, q: ['What is or was the slogan of {brand}?'] }]);
  Bank.table('logo', 'what brand tier', `a green mermaid|Starbucks|1
a crocodile|Lacoste|1
a swoosh|Nike|1
three stripes|Adidas|1
a fruit with a bite taken out|Apple|1
golden arches|McDonald's|1
a little ghost|Snapchat|1
a panda|WWF|1
a green owl|Duolingo|1
an arrow that looks like a smile|Amazon|1
two bulls charging at each other|Red Bull|1
a polo player on a horse|Ralph Lauren|2
a fox curled round a globe|Firefox|1
a man with a big moustache and a bow tie|Pringles|1
a chubby man made of tyres|Michelin|1
a dog listening to a gramophone|HMV|2
a bat|Bacardi|2
a moose|Abercrombie & Fitch|3
a black horse|Lloyds Bank|2
the head of Medusa|Versace|2
two interlocking Cs|Chanel|1
a bear hiding in a mountain|Toblerone|2
a hidden arrow between two letters|FedEx|2
an old man in a bow tie with a goatee|KFC|1
a girl with red plaits|Wendy's|2
a little alien robot|Reddit|2
a jumping cat|Puma|1
three red diamonds|Mitsubishi|2`, [{ t: 'brand', s: 'mix', d: 'tier', a: 'brand', k: 'what', q: ['Which logo is {what}?', 'You see {what} on a sign. Which brand is it?'] }]);
  Bank.lines('brand', 'mix', `1|What colour is the McDonald's "M"?|Yellow|Red|Green|Blue
1|What two colours is the IKEA sign?|Yellow and blue|Red and white|Green and yellow|Black and gold|Like the Swedish flag.
1|What does IKEA sell in its cafe that everyone goes for?|Meatballs|Kebabs|Sushi|Burgers
1|What animals star in the Compare the Market adverts?|Meerkats|Monkeys|Mice|Moles
1|Which shop is famous for Percy Pig sweets?|M&S|Aldi|Asda|Iceland
1|Which supermarket is famous for selling frozen food?|Iceland|Waitrose|Morrisons|Lidl
1|Which supermarket made Kevin the Carrot?|Aldi|Lidl|Tesco|Waitrose
2|Which supermarket's caterpillar cake is called Cuthbert?|Aldi|M&S|Tesco|Asda|M&S has Colin. There was a court case.
2|What is the M&S caterpillar cake called?|Colin|Cuthbert|Clyde|Wiggles
2|What does "M&S" stand for?|Marks & Spencer|Meat & Sauce|Moore & Son|Morris & Smith
2|What does "BMW" stand for?|Bavarian Motor Works|British Motor Wagon|Berlin Machine Works|Big Metal Wagon|Bayerische Motoren Werke, if you're posh.
2|What does "HP" stand for on computers?|Hewlett-Packard|High Performance|Home Printer|Hyper Processor
2|What does "HP" stand for on HP Sauce?|Houses of Parliament|Hot Pepper|Harry Potter|Home Produced
2|What does the "7-Eleven" shop's name mean?|Its old opening hours|Its lucky numbers|Its first address|Its number of owners
2|What did Apple call its first smartphone?|iPhone|iPod|MacPhone|Apple Talk
2|What did Samsung have to recall in 2016 because they caught fire?|Phones|Fridges|Washing machines|Hoovers|The Galaxy Note 7.
2|What did Dyson become famous for making?|Vacuum cleaners|Kettles|Toasters|Cars
2|Which shop chain sold pick 'n' mix and closed in the UK in 2009?|Woolworths|Blockbuster|Toys R Us|BHS
2|Which video rental chain went bust when streaming took off?|Blockbuster|Woolworths|HMV|Game
2|Which company sells the most famous ketchup?|Heinz|Hellmann's|Colman's|Branston
2|How many varieties did Heinz famously claim to have?|57|99|21|101
2|Which company owns Instagram and WhatsApp?|Meta|Google|Apple|Microsoft
2|Which company owns YouTube?|Google|Meta|Amazon|Netflix
2|Which company makes Windows?|Microsoft|Apple|Google|IBM
2|What is Amazon's talking assistant called?|Alexa|Siri|Cortana|Susan
2|What was Google's search engine first called?|BackRub|FindIt|Goggles|SearchMan
2|What luxury bag brand is covered in the letters "LV"?|Louis Vuitton|Levi's|Lululemon|Las Vegas
3|What did Lamborghini make before cars?|Tractors|Watches|Pasta|Ovens
3|What did Samsung sell when it started in 1938?|Dried fish and noodles|Radios|Fridges|Bicycles
3|What did Nokia make before phones?|Paper and rubber boots|Beer|Pianos|Skis
3|What does the name "Adidas" come from?|Its founder, Adi Dassler|All day I dream about sport|A German river|A racehorse
3|Two brothers fell out and started which two rival shoe firms?|Adidas and Puma|Nike and Reebok|Vans and Converse|Clarks and Crocs
3|What does "Häagen-Dazs" mean?|Nothing at all, it's made up|Cold milk|Happy days|Sweet snow|It was invented in New York to sound Danish.
3|What does "Nintendo" roughly mean?|Leave luck to heaven|Fun for all|Little machine|Super brothers
3|How did the company Sony get its name?|From the Latin word for sound|From the founder's dog|From Tokyo's old name|From a song`);

  // ---- internet -----------------------------------------------------------------------------------------
  Bank.table('slang', 'word what tier', `No cap|I'm not lying|1
Rizz|charm, being good at flirting|1
Bussin'|really delicious|1
Drip|stylish clothes|1
Mid|average, nothing special|1
Delulu|completely unrealistic|1
Yeet|throw something hard|1
Sus|suspicious|1
Stan|be a huge fan of someone|2
Ghosting|suddenly not replying ever again|1
Touch grass|go outside, get off your phone|1
Brain rot|what silly videos do to your head|1
Rage bait|posts made just to annoy you|1
Slay|do something brilliantly|1
Salty|bitter and annoyed|1
Lit|exciting and great|1
Flex|show off|1
The ick|when someone suddenly puts you off them|1
Main character energy|acting like the film is about you|1
Spill the tea|share the gossip|1
Cringe|really embarrassing|1
Situationship|sort of dating, sort of not|2
Doomscrolling|reading bad news for hours|1
Catfish|someone pretending to be someone else online|1`, [{ t: 'web', s: 'mix', d: 'tier', a: 'what', k: 'word', loose: 1, q: ['What does "{word}" mean online?', 'Someone comments "{word}". What do they mean?'] }, { t: 'web', s: 'mix', d: 'tier', a: 'word', k: 'what', loose: 1, q: ['What is internet slang for "{what}"?'] }]);
  Bank.table('abbr', 'short long tier', `LOL|Laughing out loud|1
BRB|Be right back|1
IRL|In real life|1
SMH|Shaking my head|1
TBH|To be honest|1
IDK|I don't know|1
FYP|For You page|1
GOAT|Greatest of all time|1
DM|Direct message|1
TL;DR|Too long; didn't read|2
NSFW|Not safe for work|2
FOMO|Fear of missing out|1
YOLO|You only live once|1
OOTD|Outfit of the day|2
GRWM|Get ready with me|2
ELI5|Explain like I'm five|3
AMA|Ask me anything|2
IMO|In my opinion|1
POV|Point of view|1
TMI|Too much information|1
BFF|Best friends forever|1
OMW|On my way|1
WWW|World Wide Web|1
URL|Uniform resource locator|3
PDF|Portable document format|3
GIF|Graphics interchange format|3
VPN|Virtual private network|2
USB|Universal serial bus|2
HTML|HyperText Markup Language|3
AI|Artificial intelligence|1`, [{ t: 'web', s: 'mix', d: 'tier', a: 'long', k: 'short', loose: 1, q: ['What does "{short}" stand for?', 'You get a message saying "{short}". What does it stand for?'].slice(0, 1) }]);
  Bank.lines('web', 'mix', `1|Which YouTuber gives away huge piles of money and buries himself alive?|MrBeast|PewDiePie|KSI|Mr Tumble
1|Which song do you get sent when you've been "Rickrolled"?|Never Gonna Give You Up|Baby Shark|Friday|Gangnam Style
1|What was the first YouTube video ever about?|Elephants at the zoo|A cat on a piano|A wedding|Someone falling over|"Me at the zoo", 2005.
1|What breed of dog is the "Doge" meme?|Shiba Inu|Husky|Corgi|Pug
1|In "Charlie Bit My Finger", who was Charlie?|A baby brother|A dog|A shark|A parrot
1|What did people pour over their heads for charity in 2014?|A bucket of ice water|Beans|Gravy|Custard
1|Which app is famous for short dancing videos?|TikTok|LinkedIn|eBay|Outlook
1|Which app sends pictures that vanish?|Snapchat|Spotify|Duolingo|Uber
1|What does the Duolingo owl want from you?|Do your lesson|Money|Mice|A hug
2|What was the first YouTube video to reach a billion views?|Gangnam Style|Baby|Despacito|Baby Shark
2|What is the most watched YouTube video of all time?|Baby Shark Dance|Despacito|Gangnam Style|Shape of You
2|What colour was the famous 2015 dress really?|Blue and black|White and gold|Pink and grey|Green and red
2|What was the most liked Instagram photo in 2019 of?|An egg|Kylie Jenner|A cat|The Queen
2|What was Grumpy Cat's real name?|Tardar Sauce|Mr Whiskers|Ketchup|Doris
2|Which frog drinks tea in the "but that's none of my business" meme?|Kermit|Pepe|Freddo|Crazy Frog
2|What kind of animal was Harambe?|Gorilla|Lion|Elephant|Panda
2|What comes out of toilets in "Skibidi Toilet"?|Singing heads|Fish|Monkeys|Hands
2|Which numbers drove teachers mad in 2025?|6-7|1-2|9-9|10-4
2|What did people want to storm in 2019 to "see them aliens"?|Area 51|The White House|Stonehenge|NASA
2|Which two YouTubers had a boxing match in 2018 and drew?|KSI and Logan Paul|MrBeast and PewDiePie|Ninja and Shroud|Zoella and Joe Sugg
2|How many Sidemen are there?|7|5|6|9
2|Which country is PewDiePie from?|Sweden|Norway|Britain|United States
2|What was Twitter renamed in 2023?|X|Y|Chirper|Threads
2|What does an "Error 404" mean?|Page not found|Your computer is on fire|Too many people|Wrong password
2|Which company makes ChatGPT?|OpenAI|Google|Amazon|Nintendo
2|What is the Google Chrome game you get with no internet?|A jumping dinosaur|A snake|Pong|A flying bird
2|What are the little text files called that websites save about you?|Cookies|Biscuits|Crumbs|Muffins
2|What do you call an unwanted junk email?|Spam|Ham|Bacon|Corned beef|Named after a Monty Python sketch about tinned meat.
2|What is a person called who annoys people online on purpose?|A troll|A goblin|An elf|A gremlin
2|What do you prove you are not, by clicking on all the traffic lights?|A robot|A spy|A child|A cat
2|What website do people sell their old stuff on, with the letters red, blue, yellow and green?|eBay|Amazon|Etsy|Gumtree
2|What does the fox say, according to a 2013 hit?|Ring-ding-ding-ding-dingeringeding!|Woof|Quack|Moo
2|Which Fortnite dance took over every school disco?|The Floss|The Macarena|The Twist|The Worm
2|What did the "Hide the Pain" man become famous for?|Smiling sadly in stock photos|Eating chillies|Falling off a horse|Singing badly|His name is Harold. Well, András.
2|What did Salt Bae do to become famous?|Sprinkle salt off his elbow|Eat a kilo of salt|Swim the Dead Sea|Cook on a volcano
2|What kind of video is a "mukbang"?|Eating loads of food|Boxing|Tidying up|Prank calls|From Korea. Our favourite.
2|What does ASMR usually sound like?|Whispering and tapping|Shouting|Heavy metal|Sirens
3|What was the bird in Twitter's old logo called?|Larry|Jack|Tweety|Bob|After the basketball player Larry Bird.
3|What was the first thing ever sold on eBay?|A broken laser pointer|A car|A teddy bear|A sandwich
3|What word did Oxford choose as Word of the Year for 2015?|The crying-laughing emoji|Selfie|Vape|Brexit
3|What did the first ever webcam watch?|A coffee pot|A cat|A door|The sky|At Cambridge University, so nobody walked to an empty pot.
3|What does "emoji" come from in Japanese?|Picture and character|Emotion|Smile|Email
3|What was the first message sent over the internet's ancestor in 1969?|"LO"|"Hello"|"Test"|"Burger"|They meant "LOGIN" but it crashed.`);

  // ---- books --------------------------------------------------------------------------------------------
  Bank.table('book', 'book who tier', `Charlie and the Chocolate Factory|Roald Dahl|1
Matilda|Roald Dahl|1
The Twits|Roald Dahl|1
George's Marvellous Medicine|Roald Dahl|1
Fantastic Mr Fox|Roald Dahl|1
The Gruffalo|Julia Donaldson|1
Room on the Broom|Julia Donaldson|1
Stick Man|Julia Donaldson|1
Gangsta Granny|David Walliams|1
Diary of a Wimpy Kid|Jeff Kinney|1
Captain Underpants|Dav Pilkey|1
Dog Man|Dav Pilkey|1
Horrid Henry|Francesca Simon|2
The Story of Tracy Beaker|Jacqueline Wilson|1
The Very Hungry Caterpillar|Eric Carle|1
Where the Wild Things Are|Maurice Sendak|2
The Cat in the Hat|Dr. Seuss|1
Green Eggs and Ham|Dr. Seuss|1
How the Grinch Stole Christmas!|Dr. Seuss|1
The Tiger Who Came to Tea|Judith Kerr|2
Winnie-the-Pooh|A. A. Milne|1
The Tale of Peter Rabbit|Beatrix Potter|1
A Bear Called Paddington|Michael Bond|2
Alice's Adventures in Wonderland|Lewis Carroll|1
Peter Pan|J. M. Barrie|2
The Lion, the Witch and the Wardrobe|C. S. Lewis|1
The Hobbit|J. R. R. Tolkien|1
The Wind in the Willows|Kenneth Grahame|2
Treasure Island|Robert Louis Stevenson|2
Strange Case of Dr Jekyll and Mr Hyde|Robert Louis Stevenson|2
The Jungle Book|Rudyard Kipling|2
Black Beauty|Anna Sewell|3
Charlotte's Web|E. B. White|3
The Famous Five stories|Enid Blyton|1
Percy Jackson and the Lightning Thief|Rick Riordan|1
The Hunger Games|Suzanne Collins|1
Twilight|Stephenie Meyer|1
Divergent|Veronica Roth|2
Stormbreaker, the first Alex Rider book|Anthony Horowitz|2
Artemis Fowl|Eoin Colfer|2
Northern Lights|Philip Pullman|2
War Horse|Michael Morpurgo|1
Holes|Louis Sachar|2
The Boy in the Striped Pyjamas|John Boyne|2
Noughts & Crosses|Malorie Blackman|2
Frankenstein|Mary Shelley|1
Dracula|Bram Stoker|1
Oliver Twist|Charles Dickens|1
A Christmas Carol|Charles Dickens|1
Great Expectations|Charles Dickens|1
Pride and Prejudice|Jane Austen|1
Emma|Jane Austen|2
Jane Eyre|Charlotte Brontë|2
Wuthering Heights|Emily Brontë|2
Animal Farm|George Orwell|1
Nineteen Eighty-Four|George Orwell|1
Lord of the Flies|William Golding|2
Of Mice and Men|John Steinbeck|2
The Great Gatsby|F. Scott Fitzgerald|2
To Kill a Mockingbird|Harper Lee|2
The Catcher in the Rye|J. D. Salinger|3
Moby-Dick|Herman Melville|2
The War of the Worlds|H. G. Wells|2
Around the World in Eighty Days|Jules Verne|2
The Hound of the Baskervilles|Arthur Conan Doyle|2
Murder on the Orient Express|Agatha Christie|1
Casino Royale|Ian Fleming|1
The Shining|Stephen King|1
Carrie|Stephen King|1
The Da Vinci Code|Dan Brown|1
The Hitchhiker's Guide to the Galaxy|Douglas Adams|2
A Game of Thrones|George R. R. Martin|1
Little Women|Louisa May Alcott|2
The Secret Garden|Frances Hodgson Burnett|3
Don Quixote|Miguel de Cervantes|3
War and Peace|Leo Tolstoy|2
Les Misérables|Victor Hugo|2
The Three Musketeers|Alexandre Dumas|3
The Picture of Dorian Gray|Oscar Wilde|2
Bridget Jones's Diary|Helen Fielding|2
Fifty Shades of Grey|E. L. James|2
The Thursday Murder Club|Richard Osman|1
Normal People|Sally Rooney|2
The Handmaid's Tale|Margaret Atwood|2
Jurassic Park|Michael Crichton|2
The Adventures of Tom Sawyer|Mark Twain|2
Robinson Crusoe|Daniel Defoe|3
Gulliver's Travels|Jonathan Swift|3
Romeo and Juliet|William Shakespeare|1
Macbeth|William Shakespeare|1
The Canterbury Tales|Geoffrey Chaucer|3
It Ends with Us|Colleen Hoover|2
A Court of Thorns and Roses|Sarah J. Maas|2
Fourth Wing|Rebecca Yarros|3
The Alchemist|Paulo Coelho|3
Dune|Frank Herbert|3
Life of Pi|Yann Martel|3
The Kite Runner|Khaled Hosseini|3
Harry Potter and the Philosopher's Stone|J. K. Rowling|1`, [{ t: 'book', s: 'who', d: 'tier', a: 'who', k: 'book', q: ['Who wrote "{book}"?', 'Which author wrote "{book}"?'] }, { t: 'book', s: 'who', d: 'tier', a: 'book', k: 'who', q: ['Which of these did {who} write?'] }]);
  Bank.table('bookchar', 'who book tier', `Augustus Gloop|Charlie and the Chocolate Factory|1
Veruca Salt|Charlie and the Chocolate Factory|1
Miss Trunchbull|Matilda|1
Bruce Bogtrotter, who ate a whole chocolate cake|Matilda|1
Captain Hook|Peter Pan|1
Mr Tumnus|The Lion, the Witch and the Wardrobe|1
Bilbo Baggins|The Hobbit|1
Gollum|The Hobbit|1
The Mad Hatter|Alice's Adventures in Wonderland|1
Tweedledum and Tweedledee|Through the Looking-Glass|2
Mowgli|The Jungle Book|1
Long John Silver|Treasure Island|1
Mr Darcy|Pride and Prejudice|1
Heathcliff|Wuthering Heights|2
Mr Rochester|Jane Eyre|2
Ebenezer Scrooge|A Christmas Carol|1
Tiny Tim|A Christmas Carol|1
The Artful Dodger|Oliver Twist|1
Fagin|Oliver Twist|1
Miss Havisham|Great Expectations|2
Big Brother|Nineteen Eighty-Four|1
Napoleon the pig|Animal Farm|1
Piggy and Ralph|Lord of the Flies|2
Lennie and George|Of Mice and Men|2
Atticus Finch|To Kill a Mockingbird|2
Captain Ahab|Moby-Dick|2
Edward Cullen|Twilight|1
Katniss Everdeen|The Hunger Games|1
Phileas Fogg|Around the World in Eighty Days|2
Captain Nemo|Twenty Thousand Leagues Under the Seas|2
Mr Toad|The Wind in the Willows|1
Wilbur the pig|Charlotte's Web|1
Eeyore|Winnie-the-Pooh|1
Arthur Dent|The Hitchhiker's Guide to the Galaxy|3
Jack Torrance|The Shining|3
Jo March|Little Women|2
The tiny people of Lilliput|Gulliver's Travels|2
Lyra Belacqua|Northern Lights|2
Greg Heffley|Diary of a Wimpy Kid|1
Tybalt|Romeo and Juliet|2
Ophelia|Hamlet|2
Stanley Yelnats|Holes|2
Aunt Sponge and Aunt Spiker|James and the Giant Peach|1
Boggis, Bunce and Bean|Fantastic Mr Fox|1
The Bloodbottler|The BFG|2
Sophie, who meets a giant|The BFG|1
Jean Valjean|Les Misérables|3
Christopher Robin|Winnie-the-Pooh|1
Pongo and Missis|The Hundred and One Dalmatians|2
Mary Lennox|The Secret Garden|3
Jay Gatsby's neighbour Nick Carraway|The Great Gatsby|3
Renfield, who eats flies|Dracula|3
Violet, Klaus and Sunny Baudelaire|A Series of Unfortunate Events|1
Elizabeth Bennet|Pride and Prejudice|2
Prospero|The Tempest|3
Shylock|The Merchant of Venice|3
Sir John Falstaff, who is gloriously fat|Henry IV|3`, [{ t: 'book', s: 'char', d: 'tier', a: 'book', k: 'who', q: ['Which book or play is this from: {who}?', '{who}. Which book or play is it?'] }]);
  Bank.lines('book', 'mix', `1|What was Matilda's teacher's name, the nice one?|Miss Honey|Miss Sugar|Miss Jam|Miss Trunchbull
1|What does the giant in "The BFG" drink that makes him fart?|Frobscottle|Butterbeer|Snozzcumber juice|Fizzwhizz|The farts are called whizzpoppers.
1|What did Alice follow down a hole?|A white rabbit|A mole|A fox|A cat
1|What does the cat wear in "The Cat in the Hat"?|A red and white hat|A blue scarf|A crown|A cape
1|What does Winnie-the-Pooh love eating?|Honey|Fish|Berries|Salmon
1|What does a golden ticket get you in "Charlie and the Chocolate Factory"?|A tour of the factory|A free car|A puppy|A map
1|Who gets stuck in a doorway after eating too much honey?|Winnie-the-Pooh|Paddington|The Gruffalo|Baloo|Rabbit's front door. Been there.
2|What does Augustus Gloop fall into?|The chocolate river|The toffee vat|The jelly lake|The sherbet pit
2|What does Violet Beauregarde turn into?|A blueberry|A gumball|A plum|A grape
2|What is Sherlock Holmes's address?|221B Baker Street|10 Downing Street|4 Privet Drive|42 Wallaby Way
2|What is Sherlock Holmes's friend called?|Dr Watson|Inspector Morse|Professor Moriarty|Mr Hudson
2|Who is Sherlock Holmes's greatest enemy?|Professor Moriarty|Dr Watson|Count Dracula|Inspector Lestrade
2|What nationality is Hercule Poirot?|Belgian|French|Swiss|Italian
2|In "Animal Farm", which animals take charge?|The pigs|The horses|The sheep|The dogs
2|What is the answer to life, the universe and everything?|42|7|100|Burgers
2|What was the name of Captain Ahab's whale?|Moby Dick|Free Willy|Shamu|Jonah
2|Which city does Romeo and Juliet take place in?|Verona|Rome|Venice|Paris
2|What are the two families in Romeo and Juliet?|Montague and Capulet|Stark and Lannister|Tudor and York|Bennet and Darcy
2|"To be, or not to be" is from which play?|Hamlet|Macbeth|Othello|King Lear
2|How many witches start off "Macbeth"?|3|2|4|7
2|Which Shakespeare character turns into a man with a donkey's head?|Bottom|Puck|Romeo|Hamlet|His name really is Bottom.
2|Where was William Shakespeare born?|Stratford-upon-Avon|London|Oxford|York
2|How many ghosts visit Scrooge, counting Marley?|4|3|2|5
2|What does Oliver Twist ask for more of?|Gruel|Bread|Pie|Tea
2|In "The Tiger Who Came to Tea", what does the tiger drink from the tap?|All the water|All the juice|All the beer|All the milk
2|Which three animals does the Gruffalo's mouse meet first?|Fox, owl and snake|Bear, wolf and cat|Pig, dog and hen|Lion, tiger and bear
2|What is the name of the dragon in "The Hobbit"?|Smaug|Drogon|Norbert|Toothless
2|What is the lion called in the Narnia books?|Aslan|Simba|Mufasa|Leo
2|What sweets does the White Witch give Edmund?|Turkish delight|Fudge|Sherbet lemons|Liquorice
2|How many Lord of the Rings books are there?|3|4|7|5
2|What does Katniss shoot with in "The Hunger Games"?|A bow and arrow|A gun|A crossbow|A catapult
3|Which detective did Agatha Christie write besides Poirot?|Miss Marple|Sherlock Holmes|Inspector Rebus|Nancy Drew
3|Who is the best-selling novelist of all time, not counting Shakespeare?|Agatha Christie|J. K. Rowling|Stephen King|Dan Brown
3|What was the monster in "Frankenstein" called?|He has no name|Frankenstein|Igor|Boris|Frankenstein is the doctor.
3|Which book starts "It was a bright cold day in April, and the clocks were striking thirteen"?|Nineteen Eighty-Four|Animal Farm|Dracula|Brave New World
3|Which book starts "It was the best of times, it was the worst of times"?|A Tale of Two Cities|Oliver Twist|Emma|Middlemarch
3|What do you call a poem with 14 lines?|A sonnet|A haiku|A limerick|An ode
3|How many syllables are in a haiku?|17|14|21|12
2|What do you call a funny five-line poem?|A limerick|A sonnet|A haiku|A ballad
2|What do you call a book someone writes about their own life?|An autobiography|A biography|A bibliography|A novel`);

  // ---- Harry Potter ----------------------------------------------------------------------------------------
  Bank.table('spell', 'spell what tier', `Expelliarmus|knocks the wand out of someone's hand|1
Lumos|lights up the end of your wand|1
Nox|puts the wand light out|2
Wingardium Leviosa|makes things float|1
Accio|brings an object flying to you|1
Avada Kedavra|kills|1
Crucio|causes terrible pain|2
Imperio|controls somebody completely|2
Expecto Patronum|conjures a glowing guardian against Dementors|1
Alohomora|unlocks doors|1
Riddikulus|turns a Boggart into something silly|1
Obliviate|wipes somebody's memory|2
Stupefy|stuns someone|2
Petrificus Totalus|freezes the whole body stiff|2
Reparo|mends broken things|1
Sectumsempra|slashes like an invisible sword|2
Levicorpus|hangs someone upside down by the ankle|2
Muffliato|stops people listening in|3
Protego|makes a shield|2
Silencio|makes someone go quiet|2
Incendio|starts a fire|2
Engorgio|makes things swell up|2
Reducio|makes things smaller|2
Aguamenti|shoots water out of your wand|3
Morsmordre|puts the Dark Mark in the sky|3
Diffindo|cuts or tears things|3
Finite Incantatem|stops other spells|3
Scourgify|cleans things|3
Sonorus|makes your voice very loud|3
Legilimens|reads someone's mind|3
Tarantallegra|makes legs dance out of control|3
Rictusempra|tickles someone|3
Bombarda|blows things up|2`, [{ t: 'potter', s: 'spell', d: 'tier', a: 'what', k: 'spell', q: ['What does the spell "{spell}" do?', 'You wave your wand and shout "{spell}!" What happens? It...'].slice(0, 1) }, { t: 'potter', s: 'spell', d: 'tier', a: 'spell', k: 'what', q: ['Which spell {what}?'] }]);
  const HOUSES = ['Gryffindor', 'Slytherin', 'Hufflepuff', 'Ravenclaw'];
  Bank.table('house', 'who house tier', `Hermione Granger|Gryffindor|1
Neville Longbottom|Gryffindor|1
Draco Malfoy|Slytherin|1
Severus Snape|Slytherin|1
Tom Riddle|Slytherin|1
Cedric Diggory|Hufflepuff|1
Luna Lovegood|Ravenclaw|1
Cho Chang|Ravenclaw|2
Newt Scamander|Hufflepuff|2
Nymphadora Tonks|Hufflepuff|3
Gilderoy Lockhart|Ravenclaw|3
Professor McGonagall|Gryffindor|1
Professor Sprout|Hufflepuff|2
Professor Flitwick|Ravenclaw|2
Horace Slughorn|Slytherin|2
Bellatrix Lestrange|Slytherin|2
Sirius Black|Gryffindor|2
Remus Lupin|Gryffindor|2
Dolores Umbridge|Slytherin|3
Peter Pettigrew|Gryffindor|3
Rubeus Hagrid|Gryffindor|2
Crabbe and Goyle|Slytherin|1
Moaning Myrtle|Ravenclaw|3
Sybill Trelawney|Ravenclaw|3
Pansy Parkinson|Slytherin|2
Oliver Wood|Gryffindor|2
Hannah Abbott|Hufflepuff|3
Seamus Finnigan|Gryffindor|1`, [{ t: 'potter', s: 'who', d: 'tier', a: 'house', k: 'who', opts: HOUSES, q: ['Which Hogwarts house was {who} in?'] }]);
  Bank.table('hppet', 'who what tier kind', `Hedwig|Harry's snowy owl|1|a
Crookshanks|Hermione's ginger cat|1|a
Scabbers|Ron's rat, who was really a man|1|a
Fawkes|Dumbledore's phoenix|1|a
Nagini|Voldemort's giant snake|1|a
Fluffy|a three-headed dog|1|a
Norbert|Hagrid's baby dragon|2|a
Aragog|a giant spider in the Forbidden Forest|1|a
Buckbeak|a hippogriff|1|a
Dobby|the house-elf freed by a sock|1|c
Kreacher|the grumpy house-elf of the Black family|2|c
Mrs Norris|the caretaker's cat|1|a
Trevor|Neville's toad|2|a
Errol|the Weasleys' clumsy old owl|2|a
Fang|Hagrid's big cowardly dog|2|a
Griphook|a goblin at the bank|3|c
Firenze|a centaur who teaches|3|c
Peeves|the naughty poltergeist|2|c
Nearly Headless Nick|the Gryffindor ghost|1|c
Dudley Dursley|Harry's greedy cousin|1|p
Aunt Marge|the aunt who gets blown up like a balloon|1|p
Argus Filch|the grumpy caretaker|1|p
Rita Skeeter|the nosy journalist|2|p
Madam Pomfrey|the school nurse|2|p
Madam Hooch|the flying teacher|2|p
Mr Ollivander|the man who sells wands|1|p
Viktor Krum|the star Seeker from Durmstrang|2|p
Fleur Delacour|the champion from Beauxbatons|2|p
Cornelius Fudge|the Minister for Magic|2|p
Stan Shunpike|the conductor on the Knight Bus|3|p
The Fat Lady|the painting that guards Gryffindor's common room|1|c`, [{ t: 'potter', s: 'who', d: 'tier', a: 'who', k: 'what', near: 'kind', loose: 1, q: ['In Harry Potter, who is {what}?'] }, { t: 'potter', s: 'who', d: 'tier', a: 'what', k: 'who', near: 'kind', loose: 1, q: ['In Harry Potter, who or what is {who}?'] }]);
  Bank.table('hpact', 'who actor tier', `Harry Potter|Daniel Radcliffe|1
Hermione Granger|Emma Watson|1
Ron Weasley|Rupert Grint|1
Severus Snape|Alan Rickman|1
Hagrid|Robbie Coltrane|1
Voldemort|Ralph Fiennes|1
Draco Malfoy|Tom Felton|1
Bellatrix Lestrange|Helena Bonham Carter|2
Professor McGonagall|Maggie Smith|1
Gilderoy Lockhart|Kenneth Branagh|2
Barty Crouch Jr|David Tennant|2
Cedric Diggory|Robert Pattinson|1
Sirius Black|Gary Oldman|2
Professor Trelawney|Emma Thompson|2
Dolores Umbridge|Imelda Staunton|2
Horace Slughorn|Jim Broadbent|3
Mad-Eye Moody|Brendan Gleeson|2
Remus Lupin|David Thewlis|3
Molly Weasley|Julie Walters|2
Lucius Malfoy|Jason Isaacs|3
Luna Lovegood|Evanna Lynch|3
Professor Flitwick|Warwick Davis|2
Professor Sprout|Miriam Margolyes|3
Neville Longbottom|Matthew Lewis|2`, [{ t: 'potter', s: 'who', d: 'tier', a: 'actor', k: 'who', q: ['Who played {who} in the Harry Potter films?'] }, { t: 'potter', s: 'who', d: 'tier', a: 'who', k: 'actor', q: ['Who did {actor} play in the Harry Potter films?'] }]);
  Bank.lines('potter', 'mix', `1|What platform does the Hogwarts Express leave from?|9¾|7½|10¾|8⅔
1|What shape is the scar on Harry's forehead?|Lightning bolt|Star|Cross|Moon
1|Where did Harry sleep at the Dursleys' house?|The cupboard under the stairs|The loft|The shed|The bath
1|What do you call someone who isn't magic?|A Muggle|A Squib|A Goblin|A Normie
1|What sport do they play on broomsticks?|Quidditch|Hurling|Polo|Broomball
1|How many Harry Potter books are in the main series?|7|6|8|10
1|How many Harry Potter films are in the main series?|8|7|9|6
1|What animal is on the Hufflepuff badge?|Badger|Eagle|Lion|Snake
1|What animal is on the Slytherin badge?|Snake|Badger|Lion|Spider
1|What animal is on the Gryffindor badge?|Lion|Tiger|Eagle|Bear
1|What puts you in your house at Hogwarts?|The Sorting Hat|A quiz|The headmaster|The Goblet of Fire
2|What animal is on the Ravenclaw badge in the books?|Eagle|Raven|Owl|Swan
2|How many players are there in a Quidditch team?|7|11|5|9
2|How many points is catching the Golden Snitch worth?|150|100|50|10
2|What is the wizard prison called?|Azkaban|Alcatraz|Durmstrang|Nurmengard Hotel
2|What is the wizard bank called?|Gringotts|Goldfinger's|Galleon & Co|Knutwest
2|What is the wizards' newspaper?|The Daily Prophet|The Daily Wand|The Magic Mail|The Owl Times
2|What drink do they love in Hogsmeade?|Butterbeer|Firefizz|Pumpkin latte|Goblin cola
2|What do Bertie Bott's beans taste of?|Every flavour, even vomit|Only fruit|Only mint|Chocolate
2|What does the Mirror of Erised show you?|What you want most|The future|Your enemies|Your bottom|"Erised" is "desire" backwards.
2|What do you eat to feel better after meeting a Dementor?|Chocolate|Toast|Soup|Garlic|Finally, some useful medicine.
2|What does Polyjuice Potion do?|Turns you into someone else|Makes you fly|Makes you invisible|Heals bones
2|What is Felix Felicis?|Liquid luck|A cat|A wizard's name|A poison
2|What car do Ron and Harry fly to school?|A Ford Anglia|A Mini|A Morris Minor|A Beetle
2|What does Harry's Patronus look like?|A stag|A lion|A phoenix|An owl
2|What does Snape's Patronus look like?|A doe|A bat|A snake|A raven
2|What does Hermione's Patronus look like?|An otter|A cat|A swan|A hare
2|What can Sirius Black turn into?|A black dog|A rat|A stag|A crow
2|What can Professor McGonagall turn into?|A cat|An owl|A hare|A swan
2|What are Hermione's parents' jobs?|Dentists|Doctors|Teachers|Bakers
2|What is the Dursleys' address?|4 Privet Drive|12 Grimmauld Place|221B Baker Street|7 Ginger Lane
2|What hides Harry so nobody can see him?|The Invisibility Cloak|The Marauder's Map|A Portkey|A Remembrall
2|What does the Marauder's Map show?|Where everyone in Hogwarts is|The way to buried gold|The London Underground|Tomorrow's weather
2|Where is the entrance to the Chamber of Secrets?|A girls' bathroom|The library|The kitchen|Dumbledore's office
2|What monster lives in the Chamber of Secrets?|A basilisk|A troll|A dragon|A giant spider
2|What is the tree that hits people called?|The Whomping Willow|The Slapping Sycamore|The Bashing Beech|The Punching Pine
2|What did Hermione use to get to extra lessons?|A Time-Turner|A broom|A clone|A Portkey
2|How many Horcruxes did Voldemort make, counting Harry?|7|5|3|9
2|How many Deathly Hallows are there?|3|7|4|2
2|Who really put Harry's name in the Goblet of Fire?|Barty Crouch Jr|Draco Malfoy|Ron|Professor Snape
2|Who is the Half-Blood Prince?|Severus Snape|Sirius Black|Tom Riddle|Draco Malfoy
2|What position does Harry play in Quidditch?|Seeker|Keeper|Beater|Chaser
2|What is the name of the Weasleys' house?|The Burrow|The Nest|The Hovel|The Warren
2|What is the wizard shopping street in London called?|Diagon Alley|Oxford Alley|Knockturn Street|Wand Lane
3|How many Sickles are in a Galleon?|17|10|29|12
3|What are Dumbledore's first names?|Albus Percival Wulfric Brian|Albus Merlin Arthur Dave|Albus Severus Tom|Albus Gellert Rubeus Ian
3|What is the Hogwarts motto in English?|Never tickle a sleeping dragon|Magic is might|Honour before all|Always wear clean robes
3|What is the core of Harry's wand?|Phoenix feather|Dragon heartstring|Unicorn hair|Owl feather
3|When is Harry Potter's birthday?|31 July|31 October|1 September|25 December
3|What does S.P.E.W. try to help?|House-elves|Goblins|Spiders|Sick wizards
3|What is Voldemort's real name?|Tom Marvolo Riddle|Thomas Mortimer Riddle|Tim Marvin Riddle|Tom Morfin Gaunt`);

  // ---- myths ----------------------------------------------------------------------------------------------------
  Bank.table('god', 'god from what tier own', `Zeus|Greek|thunder and king of all the gods|1|y
Poseidon|Greek|the sea|1|y
Hades|Greek|the underworld|1|y
Athena|Greek|wisdom|1|y
Apollo|Greek|music and the sun|2
Artemis|Greek|hunting and the moon|2|y
Ares|Greek|war|2|y
Aphrodite|Greek|love and beauty|1|y
Hephaestus|Greek|blacksmiths and fire|3|y
Hermes|Greek|messages, and he wore winged sandals|2|y
Dionysus|Greek|wine and parties|2|y
Demeter|Greek|the harvest|3|y
Hera|Greek|marriage|3|y
Jupiter|Roman|thunder and king of all the gods|1|y
Neptune|Roman|the sea|1|y
Pluto|Roman|the underworld|2
Mars|Roman|war|1|y
Venus|Roman|love and beauty|1|y
Mercury|Roman|messages and travel|2|y
Bacchus|Roman|wine and parties|2
Vulcan|Roman|fire and volcanoes|2|y
Minerva|Roman|wisdom|3|y
Diana|Roman|hunting and the moon|3|y
Janus|Roman|doors and beginnings, with two faces|3|y
Odin|Norse|wisdom, and he only had one eye|1|y
Thor|Norse|thunder, with a big hammer|1|y
Loki|Norse|tricks and mischief|1|y
Freya|Norse|love and beauty|2|y
Hel|Norse|the land of the dead|3|y
Heimdall|Norse|guarding the rainbow bridge|2|y
Ra|Egyptian|the sun|1|y
Anubis|Egyptian|mummies, with a jackal's head|1|y
Horus|Egyptian|the sky, with a falcon's head|2|y
Bastet|Egyptian|cats|2|y
Osiris|Egyptian|the dead and new life|2|y
Thoth|Egyptian|writing and wisdom, with a bird's head|3|y
Set|Egyptian|chaos and storms|3|y
Sobek|Egyptian|crocodiles|3|y`, [
    { t: 'myth', s: 'god', d: 'tier', a: 'god', k: 'what', near: 'from', loose: 1, q: ['Which {from} god or goddess was in charge of {what}?'] },
    { t: 'myth', s: 'god', d: 'tier', a: 'what', k: 'god', near: 'from', loose: 1, q: ['In {from} myths, what was {god} in charge of?'] },
    { t: 'myth', s: 'god', d: 'tier', a: 'from', k: 'god', need: 'own', opts: ['Greek', 'Roman', 'Norse', 'Egyptian', 'Aztec'], q: ['Whose myths does {god} come from?'] }
  ]);
  Bank.table('godpair', 'g r tier', `Zeus|Jupiter|1
Poseidon|Neptune|1
Hades|Pluto|2
Ares|Mars|2
Aphrodite|Venus|1
Hermes|Mercury|2
Dionysus|Bacchus|3
Hera|Juno|3
Athena|Minerva|3
Artemis|Diana|3
Hephaestus|Vulcan|3
Eros|Cupid|2
Heracles|Hercules|1
Odysseus|Ulysses|3
Demeter|Ceres|3`, [{ t: 'myth', s: 'god', d: 'tier', dd: 1, a: 'r', k: 'g', q: ['What did the Romans call the Greek {g}?'], need: 'r' }, { t: 'myth', s: 'god', d: 'tier', dd: 1, a: 'g', k: 'r', q: ['What was the Greek name for the Roman {r}?'] }]);
  Bank.table('beasty', 'who what tier', `Minotaur|half man, half bull|1
Centaur|half man, half horse|1
Mermaid|half human, half fish|1
Medusa|a woman with snakes for hair|1
Cyclops|a giant with one eye|1
Pegasus|a horse with wings|1
Cerberus|a dog with three heads|1
Unicorn|a horse with one horn|1
Phoenix|a bird that burns up and is born again|1
Griffin|half lion, half eagle|2
Hydra|a monster that grows two heads when you cut one off|2
Kraken|a giant sea monster that pulls down ships|1
Sphinx|a creature with a lion's body that asks riddles|1
Werewolf|a person who turns into a wolf at full moon|1
Vampire|a pale thing that drinks blood and hates garlic|1
Yeti|a big hairy thing in the snowy Himalayas|1
Bigfoot|a big hairy thing in American forests|1
Leprechaun|a little Irish man with a pot of gold|1
Banshee|a wailing Irish spirit|2
Basilisk|a snake that kills with one look|2
Satyr|half man, half goat|3
Siren|a singer who lures sailors onto rocks|2
Troll|a big ugly thing that lives under bridges|1
Chupacabra|a goat-sucking monster of Latin America|3
Baba Yaga|a witch whose house walks on chicken legs|3
Jackalope|a rabbit with antlers|3
Kelpie|a Scottish water horse|3
Golem|a man made of clay|3
Genie|a spirit in a lamp who grants wishes|1`, [{ t: 'myth', s: 'mix', d: 'tier', a: 'who', k: 'what', loose: 1, q: ['Which mythical creature is {what}?', 'You meet {what}. What is it?'] }, { t: 'myth', s: 'mix', d: 'tier', a: 'what', k: 'who', loose: 1, q: ['Which of these is the mythical {who}?'] }]);
  Bank.lines('myth', 'mix', `1|What did Medusa's look turn people into?|Stone|Gold|Frogs|Butter
1|What was King Arthur's sword called?|Excalibur|Sting|Longclaw|Needle
1|What was King Arthur's wizard called?|Merlin|Gandalf|Dumbledore|Prospero
1|What shape was King Arthur's table?|Round|Square|Triangular|Star-shaped
1|Who stole from the rich and gave to the poor?|Robin Hood|King Arthur|Dick Turpin|Blackbeard
1|Which of Robin Hood's men was a big round monk who loved food?|Friar Tuck|Little John|Will Scarlet|Alan-a-Dale
1|What monster is said to live in a Scottish loch?|The Loch Ness Monster|The Kraken|Bigfoot|A very big trout
1|What did the Greeks hide inside to get into Troy?|A wooden horse|A cake|A barrel|A statue of a bull
1|What part of Achilles was his weak spot?|His heel|His nose|His knee|His belly
1|What did everything King Midas touched turn into?|Gold|Stone|Ice|Cheese|Including his dinner. Nightmare.
2|What happened to Icarus?|He flew too near the sun|He ate too much|He was turned to stone|He drowned in wine|His wings were stuck on with wax.
2|What did Pandora open?|A box full of evils|A can of worms|A cave|A tomb
2|What did Sisyphus have to push up a hill for ever?|A boulder|A cow|A cart|A fat friend
2|What was Tantalus's punishment in the underworld?|Food always just out of reach|Being tickled|Endless maths|Cold baths|The cruellest one of all.
2|Who fell in love with his own reflection?|Narcissus|Adonis|Apollo|Paris
2|Who killed the Minotaur?|Theseus|Perseus|Heracles|Jason
2|Who cut off Medusa's head?|Perseus|Theseus|Achilles|Odysseus
2|How many labours did Heracles have to do?|12|7|10|100
2|What was Jason looking for with the Argonauts?|The Golden Fleece|The Holy Grail|Atlantis|The Golden Apple
2|Who stole fire from the gods?|Prometheus|Atlas|Hermes|Icarus|An eagle ate his liver every day for it.
2|Who had to hold up the sky?|Atlas|Zeus|Hercules|Prometheus
2|What river did the dead cross in Greek myths?|The Styx|The Nile|The Tiber|The Danube
2|What did Theseus use to find his way out of the maze?|A ball of string|Breadcrumbs|A map|A dog
2|Where do Viking warriors go when they die in battle?|Valhalla|Atlantis|Olympus|Skegness
2|What is Thor's hammer called?|Mjölnir|Excalibur|Gungnir|Stormbreaker
2|How many legs does Odin's horse have?|8|6|3|10
2|Which day is named after Thor?|Thursday|Tuesday|Wednesday|Saturday
2|Which day is named after Odin, also known as Woden?|Wednesday|Friday|Monday|Tuesday
2|What is the end of the world called in Norse myths?|Ragnarök|Armageddon|Doomsday|Judgement Day
2|Which lost city is said to have sunk under the sea?|Atlantis|El Dorado|Camelot|Shangri-La
2|What was El Dorado supposed to be full of?|Gold|Chocolate|Ghosts|Dragons
2|Where did the Greek gods live?|Mount Olympus|Mount Everest|Mount Vesuvius|Mount Fuji
2|Who did St George fight?|A dragon|A giant|A wolf|A witch
2|What was King Arthur's castle called?|Camelot|Winterfell|Tintagel Hall|Avalon
2|Who was King Arthur's wife?|Guinevere|Marian|Morgana|Isolde
2|Which knight ran off with King Arthur's wife?|Lancelot|Galahad|Gawain|Percival
2|Who was Robin Hood's girlfriend?|Maid Marian|Lady Guinevere|Miss Muffet|Queen Matilda
2|Which forest did Robin Hood live in?|Sherwood Forest|The New Forest|Epping Forest|The Black Forest
2|What raised Romulus and Remus, who started Rome?|A wolf|A bear|An eagle|A goat
2|What kills a werewolf in stories?|A silver bullet|Garlic|Water|Salt
2|What kills a vampire in stories?|A stake through the heart|A silver spoon|Salt and vinegar|A bell
3|What do you call the food of the Greek gods?|Ambrosia|Manna|Nectarines|Feta|Also a tinned custard. Coincidence? No.
3|Who is the trickster spider in West African stories?|Anansi|Aragog|Shelob|Charlotte
3|What is the World Tree called in Norse myths?|Yggdrasil|Bifröst|Asgard|Fenrir
3|Which Aztec god was a feathered snake?|Quetzalcoatl|Anubis|Tlaloc|Kukri
3|Who was given the gift of prophecy, but nobody believed her?|Cassandra|Helen|Penelope|Medea
3|Whose face "launched a thousand ships"?|Helen of Troy|Cleopatra|Aphrodite|Medusa
3|Who gave King Arthur his sword from a lake?|The Lady of the Lake|Morgan le Fay|Merlin|The Green Knight`);

  // ---- gross -----------------------------------------------------------------------------------------------------------
  Bank.table('grossword', 'word what tier', `Flatulence|farting|1
Eructation|burping|3
Emesis|being sick|3
Singultus|hiccups|3
Sternutation|sneezing|3
Micturition|weeing|3
Defecation|pooing|2
Borborygmus|a rumbling tummy|3
Halitosis|bad breath|1
Cerumen|earwax|3
Mucus|snot|1
Bromodosis|smelly feet|3
Horripilation|goosebumps|3
Rhinotillexis|picking your nose|3
Onychophagy|biting your nails|3
Pandiculation|yawning and stretching at the same time|3
Perspiration|sweat|1
Saliva|spit|1`, [{ t: 'gross', s: 'body', d: 'tier', a: 'what', k: 'word', loose: 1, q: ['What does "{word}" mean?', 'Your doctor writes "{word}". What is it?'] }, { t: 'gross', s: 'body', d: 'tier', a: 'word', k: 'what', loose: 1, q: ['What is the posh word for {what}?'] }]);
  Bank.lines('gross', 'body', `1|How many times does an average person fart in a day?|About 14|About 2|About 50|About 100|Rookie numbers.
1|What gives farts their eggy smell?|Sulphur|Oxygen|Salt|Pepper
1|What part of your body has the most sweat glands for its size?|Your feet and hands|Your ears|Your back|Your nose
2|Roughly how much spit do you make in a day?|1 litre|A teaspoon|10 litres|An egg cup
2|How much of dry poo is bacteria, roughly?|A third or more|None|1%|All of it
2|What makes poo brown?|Old, broken-down blood cells|Chocolate|Gravy|Mud
2|What gas do cows burp that warms up the planet?|Methane|Helium|Neon|Oxygen
2|What colour can beetroot turn your wee?|Pink|Blue|Green|Black
2|What vegetable makes some people's wee smell funny?|Asparagus|Carrot|Potato|Cucumber
2|What lives in your eyelashes?|Tiny mites|Baby spiders|Fleas|Fairies|Nearly everyone has them. Sleep well.
2|What happens to astronauts' burps in space?|They come up wet|They float away as bubbles|They explode|They are silent|Without gravity, the food comes along too.
2|How long would your guts be if you stretched them out?|About 7 metres or more|About 1 metre|About 50 metres|About a mile
2|What is "mucophagy"?|Eating snot|Eating mud|Eating hair|Eating soap
2|What is dandruff made of?|Dead skin|Salt|Dust|Dried shampoo
2|What is much of the dust in your house made from?|Dead skin and fibres|Sand|Pepper|Moon rock
2|What does your stomach do about every week or less?|Grow a new lining|Shrink|Turn over|Go on holiday
3|What is the world's longest recorded burp, roughly?|Over a minute|10 seconds|Half an hour|3 seconds
3|How heavy was the biggest poo-filled fatberg found in London in 2017?|130 tonnes|1 tonne|10 kilos|2,000 tonnes|As heavy as a blue whale.`);
  Bank.lines('gross', 'law', `1|What can't you buy in Singapore without a very good reason?|Chewing gum|Bananas|Socks|Ice cream
1|What do people chase down Cooper's Hill in Gloucestershire?|A wheel of cheese|A pig|A pie|A tyre
2|What must you do in Switzerland if you want a guinea pig?|Get at least two|Get a passport for it|Teach it tricks|Name it Heidi|One would be lonely, so it's against the law.
2|Which fish is it illegal to "handle in suspicious circumstances" in Britain?|Salmon|Cod|Goldfish|Tuna|The Salmon Act 1986. Really.
2|What sport happens in a muddy Welsh bog every year?|Bog snorkelling|Bog boxing|Bog golf|Bog ballet
2|What do people pull at the World Gurning Championships?|Ugly faces|Teeth|Sledges|Crackers
2|What do people charm out of the ground at a championship in Cheshire?|Worms|Moles|Snakes|Potatoes
2|What do contestants wrestle with at a championship in Derbyshire?|Toes|Thumbs|Eels|Pigs
2|What do people throw at each other at La Tomatina in Spain?|Tomatoes|Oranges|Eggs|Flour
2|What do people throw at each other in the Italian town of Ivrea?|Oranges|Tomatoes|Pasta|Shoes
2|What did a town in Alaska choose as its "mayor" for 20 years?|A cat|A moose|A robot|A bear|Mayor Stubbs of Talkeetna.
2|What did the Boaty McBoatface vote try to name?|A research ship|A train|A bridge|A ferry to France
2|What did Australia lose a "war" against in 1932?|Emus|Kangaroos|Rabbits|New Zealand
2|What did someone tape to a wall and sell for $6.2 million in 2024?|A banana|A burger|A shoe|A fish|The buyer ate it.
2|What did a woman see the Virgin Mary's face on, then sell for $28,000?|A cheese toastie|A pizza|A potato|A bath mat
2|What was once put on trial for murder in medieval France?|A pig|A statue|A chair|A ghost
2|What do Danes throw at you if you're single at 25?|Cinnamon|Eggs|Fish|Snow
2|What do people in Spain eat 12 of at midnight on New Year's Eve?|Grapes|Olives|Churros|Prawns
2|What do Danes smash on friends' doors at New Year?|Plates|Pumpkins|Eggs|Bottles
3|Which country has a festival where men jump over babies?|Spain|Italy|Greece|Brazil
3|How long did the shortest war in history last?|About 40 minutes|One day|A week|3 hours|Britain against Zanzibar, 1896.`);
  Bank.lines('gross', 'mix', `1|What shape is wombat poo?|Cubes|Balls|Triangles|Spirals
1|What is black pudding made from?|Blood|Chocolate|Liquorice|Coal
1|What is haggis cooked in, traditionally?|A sheep's stomach|A boot|A pumpkin|A barrel
1|Which animal sprays a terrible smell from its bottom?|Skunk|Rabbit|Horse|Penguin
2|What do vultures do on their own legs to cool down?|Wee and poo|Spit|Dance|Rub mud
2|What does a hippo do while it poos?|Spins its tail to spray it everywhere|Sings|Sleeps|Runs backwards
2|How often does a sloth climb down for a poo?|About once a week|Every hour|Once a year|Never|It can lose a third of its body weight.
2|How do penguins poo?|They fire it out like a cannon|They bury it|They eat it|They don't
2|Which fancy coffee is made from beans pooed out by an animal?|Kopi luwak|Espresso|Mocha|Flat white|The animal is a civet. Cheers.
2|Which sea creature breathes through its bottom?|Sea cucumber|Dolphin|Crab|Octopus
2|What does a parrotfish poo out that ends up on tropical beaches?|White sand|Gold|Shells|Pearls
2|What do dung beetles eat?|Poo|Leaves|Ants|Honey
2|Why did Romans collect wee in pots?|To wash clothes|To water plants|To drink|To put out fires|It has ammonia in it.
2|How did Egyptians take out a mummy's brain?|Through the nose|Through the ear|Through the mouth|They left it in
2|Which British king is said to have died on the toilet?|George II|Henry VIII|Charles I|William IV
2|What was the job of Henry VIII's "Groom of the Stool"?|Helping him on the toilet|Making chairs|Brushing horses|Tasting food
2|What did old doctors use to suck out blood?|Leeches|Straws|Worms|Bats
2|Which smelly fruit is banned on trains in Singapore?|Durian|Mango|Papaya|Banana
2|What is in "casu marzu", the Sardinian cheese?|Live maggots|Gold|Seaweed|Hair
2|What is tripe?|Stomach lining|Lung|Brain|Tongue
2|What are "Rocky Mountain oysters"?|Bull's testicles|Mountain snails|Smoked oysters|Frozen eggs
2|What is balut, a snack in the Philippines?|A duck egg with a chick inside|A fried spider|A fish eye|A goat's foot
2|What is a red food colouring called cochineal made from?|Crushed insects|Beetroot|Bricks|Blood
2|What is the shiny coat on some sweets made from?|A bug's goo|Candle wax|Snail slime|Egg white|It's called shellac.
2|Which animal makes ambergris, a stinky lump used in posh perfume?|Sperm whale|Camel|Dog|Seagull|It comes from its guts, and costs a fortune.
2|Which country eats fermented shark called hákarl?|Iceland|Japan|Chile|Australia
2|Which country invented the stinkiest tinned fish, surströmming?|Sweden|Finland|Norway|Germany|Never open it indoors.
2|What does a fly do before it eats your sandwich?|Vomits on it|Licks its lips|Says grace|Sits on the plate
2|What do cats cough up?|Hairballs|Mice|Spoons|Feathers
2|What do cows have to chew twice?|Grass they already swallowed|Mud|Hay bales|Gum|It's called chewing the cud.
2|What animal eats its own soft poo to get more goodness out?|Rabbit|Horse|Lion|Swan
2|Which fish talk to each other by farting?|Herring|Sharks|Goldfish|Eels
3|What was "mummy brown" paint made from?|Ground-up mummies|Mud|Chocolate|Bark
3|Which man helped make flushing toilets popular?|Thomas Crapper|John Loo|William Bogg|Peter Pan
3|What did rich Tudors do to their teeth to show off?|Blacken them|Paint them gold|Pull them all out|Dye them blue|Black teeth meant you could afford sugar.
3|What do horned lizards shoot from their eyes?|Blood|Lasers|Tears|Venom`);

  // ---- art -----------------------------------------------------------------------------------------------------------------
  Bank.table('art', 'work who tier', `The Mona Lisa|Leonardo da Vinci|1
The Last Supper|Leonardo da Vinci|1
The Starry Night|Vincent van Gogh|1
Sunflowers|Vincent van Gogh|1
The Scream|Edvard Munch|1
Girl with a Pearl Earring|Johannes Vermeer|2
The Birth of Venus|Sandro Botticelli|2
Guernica|Pablo Picasso|2
Weeping Woman|Pablo Picasso|2
The Persistence of Memory, with the melting clocks|Salvador Dalí|1
Campbell's Soup Cans|Andy Warhol|1
Marilyn Diptych|Andy Warhol|1
Water Lilies|Claude Monet|1
The Kiss, covered in gold leaf|Gustav Klimt|2
The Night Watch|Rembrandt|2
American Gothic, the grumpy couple with a pitchfork|Grant Wood|3
The Hay Wain|John Constable|2
The Fighting Temeraire|J. M. W. Turner|2
The ceiling of the Sistine Chapel|Michelangelo|1
The statue of David|Michelangelo|1
The Thinker|Auguste Rodin|2
Girl with Balloon|Banksy|1
The giant shiny Balloon Dog|Jeff Koons|2
A dead shark in a tank|Damien Hirst|2
My Bed, an unmade bed|Tracey Emin|2
A Bigger Splash|David Hockney|2
The Angel of the North|Antony Gormley|1
The Great Wave off Kanagawa|Hokusai|2
Nighthawks|Edward Hopper|3
The Son of Man, with an apple over his face|René Magritte|2
Las Meninas|Diego Velázquez|3
The Arnolfini Portrait|Jan van Eyck|3
Self-Portrait with Thorn Necklace and Hummingbird|Frida Kahlo|2
The Laughing Cavalier|Frans Hals|3
Whaam!|Roy Lichtenstein|3
The banana taped to a wall|Maurizio Cattelan|3
Fountain, which is just a urinal|Marcel Duchamp|3
A crowd of polka-dot pumpkins|Yayoi Kusama|3
Lots of red, blue and yellow squares with black lines|Piet Mondrian|2
Splattery drip paintings|Jackson Pollock|2
Ballet dancers|Edgar Degas|2
Very, very fat people and even a fat Mona Lisa|Fernando Botero|2`, [{ t: 'art', s: 'who', d: 'tier', a: 'who', k: 'work', q: ['Who made this famous artwork: {work}?', 'Which artist is behind this: {work}?'] }]);
  Bank.table('artist', 'who land tier', `Leonardo da Vinci|Italy|1
Michelangelo|Italy|1
Vincent van Gogh|Netherlands|1
Rembrandt|Netherlands|2
Pablo Picasso|Spain|1
Salvador Dalí|Spain|1
Claude Monet|France|1
Henri Matisse|France|2
Edvard Munch|Norway|2
Frida Kahlo|Mexico|1
Andy Warhol|United States|1
Gustav Klimt|Austria|2
Banksy|Britain|1
David Hockney|Britain|1
René Magritte|Belgium|3
Ai Weiwei|China|2
Hokusai|Japan|2
Fernando Botero|Colombia|3`, [{ t: 'art', s: 'who', d: 'tier', a: 'land', k: 'who', q: ['Which country is the artist {who} from?'] }]);
  Bank.set('art', 'mix', 1, 'a shade of blue', 'Navy, Turquoise, Cobalt, Azure, Cerulean, Sapphire, Indigo', 'Scarlet, Crimson, Maroon, Emerald, Ochre, Beige, Magenta, Olive, Amber');
  Bank.set('art', 'mix', 1, 'a shade of red', 'Scarlet, Crimson, Ruby, Maroon, Vermilion, Cherry', 'Teal, Lilac, Khaki, Navy, Mustard, Lime, Cyan, Beige, Mint');
  Bank.set('art', 'mix', 2, 'one of the Teenage Mutant Ninja Turtles', 'Leonardo, Michelangelo, Donatello, Raphael', 'Rembrandt, Botticelli, Picasso, Titian, Caravaggio, Giotto, Monet, Bernini', 'All four are named after Italian artists.');
  Bank.lines('art', 'mix', `1|What do you get if you mix blue and yellow paint?|Green|Orange|Purple|Brown
1|What do you get if you mix red and yellow paint?|Orange|Pink|Purple|Green
1|What do you get if you mix red and blue paint?|Purple|Green|Orange|Brown
1|What do you get if you mix red and white paint?|Pink|Purple|Peach soup|Orange
1|What is the Japanese art of folding paper?|Origami|Karaoke|Sushi|Bonsai
1|Which artist cut off part of his own ear?|Vincent van Gogh|Pablo Picasso|Claude Monet|Leonardo da Vinci
1|Which city is the Mona Lisa in?|Paris|Rome|London|Florence
1|What is the Mona Lisa famous for?|Her little smile|Her hat|Her dog|Her sandwich
2|What does the Mona Lisa not have?|Eyebrows|A nose|Hands|Hair
2|Which artist keeps his identity a secret?|Banksy|Damien Hirst|David Hockney|Andy Warhol
2|What happened to Banksy's Girl with Balloon right after it was sold in 2018?|It shredded itself|It was stolen|It caught fire|It turned out to be a poster
2|What do you call a picture of yourself by yourself?|A self-portrait|A landscape|A still life|A mural
2|What do you call a painting of fruit in a bowl?|A still life|A portrait|A salad|A fresco
2|What do you call a big painting on a wall?|A mural|A miniature|A sketch|A collage
2|What do you call a picture made by sticking bits of paper down?|A collage|A mosaic|A fresco|A sculpture
2|What do you call a picture made of tiny tiles?|A mosaic|A collage|A tapestry|A doodle
2|What is the art of beautiful handwriting?|Calligraphy|Choreography|Cartography|Typography
2|What does a potter make?|Pots from clay|Paintings|Glasses|Wizards
2|What are the three primary colours of paint?|Red, yellow and blue|Red, green and blue|Orange, green and purple|Black, white and grey
2|Which painter liked painting big, curvy ladies so much that a word was named after him?|Peter Paul Rubens|Leonardo da Vinci|Claude Monet|L. S. Lowry|"Rubenesque". A compliment.
2|Which artist painted "matchstick men" in the north of England?|L. S. Lowry|J. M. W. Turner|John Constable|Banksy
2|What style did Picasso help to invent, full of odd shapes?|Cubism|Pop art|Impressionism|Doodling
2|What did Leonardo da Vinci write backwards?|His notes|His shopping list|His name on paintings|His poems
2|Which London gallery is in an old power station?|Tate Modern|The National Gallery|The Louvre|The V&A
2|Which museum has a glass pyramid outside?|The Louvre|The British Museum|The Uffizi|The Prado
2|What is the statue of a boy weeing in Brussels called?|Manneken Pis|Le Petit Pee|Brussels Boy|David Junior
2|Roughly how many words long was Pablo Picasso's full name?|More than 20|3|5|10
3|How long did Michelangelo take to paint the Sistine Chapel ceiling?|About 4 years|About 4 weeks|About 20 years|About 9 months
3|What is painting onto wet plaster called?|Fresco|Al dente|Impasto|Gouache
3|What is a painting made of only dots called?|Pointillism|Dotism|Cubism|Spottery
3|Who designed St Paul's Cathedral?|Christopher Wren|Norman Foster|Inigo Jones|Isambard Kingdom Brunel
3|Who designed the Sagrada Família in Barcelona?|Antoni Gaudí|Salvador Dalí|Pablo Picasso|Joan Miró`);

  // ---- celebrities -------------------------------------------------------------------------------------------------------------
  Bank.table('realname', 'who real tier', `Lady Gaga|Stefani Germanotta|2
Elton John|Reginald Dwight|1
Freddie Mercury|Farrokh Bulsara|1
David Bowie|David Jones|2
Bono|Paul Hewson|2
Sting|Gordon Sumner|2
Eminem|Marshall Mathers|1
Jay-Z|Shawn Carter|2
Snoop Dogg|Calvin Broadus|2
50 Cent|Curtis Jackson|2
Drake|Aubrey Graham|1
The Weeknd|Abel Tesfaye|2
Bruno Mars|Peter Hernandez|2
Katy Perry|Katheryn Hudson|2
Lana Del Rey|Elizabeth Grant|2
Lorde|Ella Yelich-O'Connor|3
P!nk|Alecia Moore|2
Nicki Minaj|Onika Maraj|2
Childish Gambino|Donald Glover|1
Marilyn Monroe|Norma Jeane Mortenson|1
The Rock|Dwayne Johnson|1
Hulk Hogan|Terry Bollea|2
The Undertaker|Mark Calaway|3
Vin Diesel|Mark Sinclair|2
Whoopi Goldberg|Caryn Johnson|3
Jamie Foxx|Eric Bishop|3
Michael Caine|Maurice Micklewhite|2
John Wayne|Marion Morrison|3
Natalie Portman|Neta-Lee Hershlag|3
Bob Dylan|Robert Zimmerman|2
Tina Turner|Anna Mae Bullock|2
Alice Cooper|Vincent Furnier|3
Slash|Saul Hudson|3
Fatboy Slim|Norman Cook|2
Dizzee Rascal|Dylan Mills|3
KSI|Olajide Olatunji|1
MrBeast|Jimmy Donaldson|1
PewDiePie|Felix Kjellberg|2
Vanilla Ice|Robert Van Winkle|3
MC Hammer|Stanley Burrell|3
Ringo Starr|Richard Starkey|2
Lewis Carroll|Charles Dodgson|2
Mark Twain|Samuel Clemens|2
George Orwell|Eric Blair|2
Dr. Seuss|Theodor Geisel|3
Harry Houdini|Erik Weisz|3
Muhammad Ali|Cassius Clay|1
Pelé|Edson Arantes do Nascimento|3
Rihanna|Robyn Fenty|1
Chappell Roan|Kayleigh Amstutz|2
Bad Bunny|Benito Martínez Ocasio|2
Charli xcx|Charlotte Aitchison|3
Mr. T|Laurence Tureaud|3
Jessie J|Jessica Cornish|2
Stormzy|Michael Omari|2`, [{ t: 'celeb', s: 'real', d: 'tier', a: 'real', k: 'who', q: ['What is or was {who}\'s real name?'] }, { t: 'celeb', s: 'real', d: 'tier', a: 'who', k: 'real', q: ['Who is {real} better known as?'] }]);
  Bank.table('famous', 'who what tier grp', `Gordon Ramsay|cooking and swearing|1|cook
Jamie Oliver|cooking and healthy school dinners|1|cook
Mary Berry|baking and spotting a soggy bottom|1|cook
Heston Blumenthal|mad science cooking, like snail porridge|2|cook
David Attenborough|whispering about animals|1|animal
Steve Irwin|wrestling crocodiles|1|animal
Jane Goodall|living with chimpanzees|2|animal
Stephen Hawking|working out black holes|1
Greta Thunberg|telling world leaders off about the climate|1
Bear Grylls|surviving in the wild and drinking his own wee|1
Simon Cowell|being rude on talent shows|1
Bill Gates|starting Microsoft|1
Jeff Bezos|starting Amazon|1
Mark Zuckerberg|starting Facebook|1
Richard Branson|starting Virgin and riding balloons|1
Alan Sugar|saying "You're fired!" in Britain|1
Oprah Winfrey|her chat show, and giving everybody a car|1
Kim Kardashian|reality TV and shapewear|1
Marie Kondo|tidying up things that don't "spark joy"|2
Joe Wicks|PE lessons on YouTube|1
Derren Brown|playing tricks on people's minds|1|magic
David Blaine|living in a glass box without food|2|magic
Uri Geller|bending spoons|2|magic
Carol Vorderman|doing sums on Countdown|1
Jeremy Clarkson|shouting about cars and running a farm|1
Vera Wang|designing wedding dresses|2
Jimmy Choo|designing shoes|2
Vidal Sassoon|cutting hair|2
Evel Knievel|jumping over buses on a motorbike|2
Bob Ross|painting happy little trees|1
Usain Bolt|running faster than anybody else|1
Tim Peake|being a British astronaut|1
Colonel Sanders|frying chicken|1
Banksy|secret graffiti|1
Neil Armstrong|walking on the Moon first|1
Edmund Hillary|climbing Everest first, with Tenzing Norgay|2
Amelia Earhart|flying across the Atlantic alone|2
Takeru Kobayashi|eating a mad number of hot dogs|3|eat
Joey Chestnut|winning the hot dog eating contest again and again|2|eat
Mr Blobby|being pink, spotty and terrifying|2
Alan Titchmarsh|gardening on TV|2
Judge Judy|shouting in a TV courtroom|2`, [{ t: 'celeb', s: 'job', d: 'tier', a: 'what', k: 'who', loose: 1, q: ['What is {who} most famous for?'] }, { t: 'celeb', s: 'job', d: 'tier', a: 'who', k: 'what', loose: 1, q: ['Who is famous for {what}?'] }]);
  Bank.lines('celeb', 'mix', `1|What fruit did Gwyneth Paltrow and Chris Martin name their daughter after?|Apple|Peach|Plum|Cherry
1|What is David Beckham's wife called?|Victoria|Vanessa|Valerie|Cheryl
1|What is the name of the Beckhams' oldest son?|Brooklyn|Romeo|Cruz|Manchester
1|What is Beyoncé and Jay-Z's oldest daughter called?|Blue Ivy|Red Rose|North|Apple
1|What is Kim Kardashian and Kanye West's oldest child called?|North|South|Chicago|Saint
1|Which prince did Meghan Markle marry?|Prince Harry|Prince William|Prince Edward|Prince Andrew
1|Which chef says "Pukka!"?|Jamie Oliver|Gordon Ramsay|Ainsley Harriott|Rick Stein
1|What sort of show is Gordon Ramsay famous for shouting in?|Kitchen shows|Garden shows|Car shows|Quiz shows
2|Which NFL player did Taylor Swift get engaged to in 2025?|Travis Kelce|Tom Brady|Patrick Mahomes|Jason Kelce
2|What did Justin Bieber have as a pet and leave in Germany?|A monkey|A tiger|A snake|A goat
2|What did Will Smith do at the 2022 Oscars?|Slapped Chris Rock|Fell off the stage|Stole an Oscar|Sang
2|What did Lady Gaga wear to the 2010 MTV awards?|A dress made of meat|A bin bag|A tent|A dress made of cheese|What a waste.
2|What did Ozzy Osbourne bite the head off on stage?|A bat|A chicken|A doll|A carrot
2|Which actor is famous for "doing his own stunts" and running a lot?|Tom Cruise|Tom Hanks|Hugh Grant|Danny DeVito
2|Which actor became governor of California?|Arnold Schwarzenegger|Sylvester Stallone|Bruce Willis|Clint Eastwood
2|Which TV star was famous for "The Apprentice" in America before becoming president?|Donald Trump|Ronald Reagan|Arnold Schwarzenegger|Joe Biden
2|Which film actor became US president in the 1980s?|Ronald Reagan|Jimmy Carter|George Bush|Bill Clinton
2|What are Ant and Dec's last names?|McPartlin and Donnelly|Mills and Boon|McFly and Dent|Marks and Spencer
2|Which twins were in "Full House" and ran a fashion company?|The Olsen twins|The Sprouse twins|Jedward|The Krankies
2|Which boxer sold more than 100 million grills?|George Foreman|Mike Tyson|Muhammad Ali|Frank Bruno|He also named all five of his sons George.
2|Whose face is on a famous sequin pillow meme?|Nicolas Cage|Tom Hanks|Brad Pitt|Ryan Gosling
2|What did Elon Musk launch into space in 2018?|His car|His dog|A cheese|A piano
2|What is Elon Musk's son with the odd name called?|X Æ A-12|Rocket 9|Mars Boy|Tesla Junior
2|What did David Hasselhoff drive in Knight Rider?|A talking car|A hovercraft|A tank|A milk float
2|Which talent show found One Direction?|The X Factor|Britain's Got Talent|Pop Idol|The Voice
2|Who won the first series of Pop Idol in 2002?|Will Young|Gareth Gates|Leona Lewis|Michelle McManus
2|Who is the "Naked Chef", who was not naked?|Jamie Oliver|Marco Pierre White|Gordon Ramsay|James Martin
2|Which queen of cooking says "microwave" as "mee-cro-wah-vay"?|Nigella Lawson|Mary Berry|Delia Smith|Prue Leith
2|What is the wax museum of celebrities called?|Madame Tussauds|Ripley's|The Waxworks Palace|Candle World
2|What is the walk of stars in Los Angeles called?|The Hollywood Walk of Fame|Star Street|Sunset Steps|Oscar Avenue
3|How many times was Zsa Zsa Gabor married?|9|3|5|14
3|What did Nicolas Cage buy and have to give back?|A dinosaur skull|The Eiffel Tower|A shark|A castle ghost
3|What is Oprah Winfrey's name backwards, her company's name?|Harpo|Prahpo|Arpho|Orpah
3|What job did Harrison Ford do before Star Wars?|Carpenter|Plumber|Chef|Teacher
3|What did Christopher Walken work as when he was a teenager?|A lion tamer|A postman|A baker|A diver`);

  // ---- true or false -----------------------------------------------------------------------------------------------------------------
  Bank.truths(`1|Bananas are berries, but strawberries are not.|T|Botany is a prank.
1|Goldfish only have a three-second memory.|F|They can remember things for months.
1|You can see the Great Wall of China from the Moon with your eyes.|F|You can't even see it easily from low orbit.
1|An octopus has three hearts.|T|And blue blood.
1|Bats are blind.|F|They can see fine, and use sound as well.
1|Lightning never strikes the same place twice.|F|The Empire State Building gets hit about 20 times a year.
1|Honey found in ancient Egyptian tombs could still be eaten.|T|Honey hardly ever goes off.
1|Wombats do cube-shaped poo.|T|It stops it rolling away.
1|A group of flamingos is called a flamboyance.|T|
1|Humans only use 10% of their brains.|F|We use pretty much all of it. Even you.
1|Chewing gum stays in your stomach for seven years.|F|It comes out like everything else.
1|Penguins live at the North Pole.|F|They live in the southern half of the world.
1|Carrots were always orange.|F|Many used to be purple.
1|The Eiffel Tower gets taller in summer.|T|Hot metal expands, by up to 15 cm.
1|Sharks are older than trees.|T|By about 50 million years.
1|A day on Venus is longer than a year on Venus.|T|
1|Bulls get angry because they see the colour red.|F|They can't see red properly. It's the waving.
1|Your nose and ears look bigger as you get older.|T|They sag. Lovely.
1|A cow's stomach has four parts.|T|And it still never feels full. Like us.
1|Snails can sleep for three years.|T|Goals.
1|Ostriches bury their heads in the sand when scared.|F|They're checking on their eggs.
1|Polar bears have black skin.|T|Under all that fur.
1|Sloths can hold their breath longer than dolphins.|T|Up to 40 minutes.
1|A tomato is a fruit.|T|
1|Peanuts are nuts.|F|They're related to beans and peas.
1|There is a metal that is liquid at room temperature.|T|
1|The Moon makes its own light.|F|It reflects the Sun.
1|Spiders are insects.|F|They have eight legs, so they're arachnids.
1|Slugs have four noses.|F|They have four feelers, two of which can smell.
1|Fortune cookies come from China.|F|They came from California, based on a Japanese biscuit.
1|Koalas are bears.|F|They're marsupials.
1|A cockroach can live for about a week without its head.|T|Then it gets thirsty.
1|Hippos can't really swim.|T|They walk or bounce along the bottom.
1|Your stomach acid can dissolve metal.|T|Some metals, like zinc. Don't try it.
1|Napoleon was tiny.|F|He was about average for his time.
1|Vikings wore helmets with horns.|F|That came from opera costumes.
1|Einstein failed maths at school.|F|He was brilliant at it.
1|Scotland's national animal is the unicorn.|T|
1|Dogs sweat by panting.|F|They cool down by panting, but sweat through their paws.
1|Humans share about half their DNA with bananas.|T|Roughly. It depends how you count.
1|The Mona Lisa has no eyebrows.|T|
1|Cats always land on their feet.|F|Usually, but not always.
1|A ten-gallon hat holds ten gallons.|F|More like three quarters of one.
1|An egg can stand on its end only on the first day of spring.|F|It's just as hard every day.
1|Touching a toad gives you warts.|F|
1|Swimming straight after lunch will make you drown.|F|You may just feel heavy. We always do.
1|The dot over an "i" is called a tittle.|T|Stop laughing.
2|In Switzerland it is against the law to keep just one guinea pig.|T|They get lonely.
2|The shortest war in history lasted less than an hour.|T|Britain against Zanzibar, 1896.
2|Cleopatra lived closer to the first Moon landing than to the building of the Great Pyramid.|T|
2|Oxford University is older than the Aztec Empire.|T|By over 200 years.
2|Woolly mammoths were still alive when the pyramids were built.|T|On a small Arctic island.
2|There are more trees on Earth than stars in our galaxy.|T|About 3 trillion trees.
2|A blue whale's tongue can weigh as much as an elephant.|T|A small elephant, but still.
2|Kangaroos can't fart.|F|They can, just with less methane.
2|Jellyfish have no brain.|T|And they still manage fine.
2|An ostrich's eye is bigger than its brain.|T|
2|A flea can jump about 150 times its own height.|T|
2|Butterflies taste with their feet.|T|
2|Crocodiles can stick out their tongues.|F|Theirs are stuck down.
2|Cows have best friends.|T|And get stressed without them.
2|Elephants are the only animals that can't jump.|F|Sloths, hippos and rhinos can't really either.
2|The inventor of the Pringles tin was buried in one.|T|Some of his ashes were.
2|Ketchup was once sold as medicine.|T|In the 1830s. We knew it.
2|Apples float because they are a quarter air.|T|
2|White chocolate contains no cocoa at all.|F|It has cocoa butter, but no cocoa solids.
2|Coca-Cola was first green.|F|It has always been brown.
2|Fanta was invented in Germany during the Second World War.|T|They couldn't get Coca-Cola syrup.
2|McDonald's once made broccoli that tasted of bubblegum.|T|Children hated it.
2|The world's biggest pizza was longer than a football pitch.|T|One in 2017 stretched nearly 2 km.
2|You burn more calories eating celery than it contains.|F|Sadly it doesn't quite work.
2|Carrots let you see in the dark.|F|That was British propaganda in the Second World War.
2|Sushi means raw fish.|F|It means sour rice.
2|A "baker's dozen" is 13.|T|
2|Pineapples grow on trees.|F|They grow out of the ground.
2|Lobsters used to be food for prisoners.|T|Poor people's food in old America.
2|The Statue of Liberty was a present from France.|T|
2|Big Ben is the name of the clock tower.|F|It's the bell. The tower is the Elizabeth Tower.
2|Queen Elizabeth II trained as a mechanic in the war.|T|She could fix a truck.
2|Queen Victoria's husband was her cousin.|T|
2|Walt Disney's body was frozen.|F|He was cremated.
2|Marie Antoinette said "Let them eat cake".|F|There's no proof she ever said it.
2|Neil Armstrong was the only person to walk on the Moon.|F|Twelve people have.
2|One day on Mars is about the same length as one on Earth.|T|Just 40 minutes longer.
2|Space is completely silent.|T|There's no air to carry sound.
2|Astronauts wear nappies on spacewalks.|T|
2|The Sun is a ball of fire like a bonfire.|F|It's nuclear fusion, not burning.
2|Saturn would float in water if you had a big enough bath.|T|In theory. Think of the ring it would leave.
2|Glass is a very slow-moving liquid.|F|It's a solid.
2|You lose most of your body heat through your head.|F|Only about as much as any other bit your head's size.
2|Cracking your knuckles gives you arthritis.|F|It only annoys people.
2|Babies have more bones than adults.|T|About 300. Some join up later.
2|Your fingernails keep growing after you die.|F|Your skin shrinks back, so it looks like it.
2|The strongest muscle for its size is in your jaw.|T|All that chewing.
2|Your left lung is smaller than your right one.|T|To make room for your heart.
2|People can't sneeze with their eyes open.|F|You can, it's just a reflex to shut them.
2|Adults have 20 teeth.|F|A full set is 32.
2|The Great Fire of London was started in a bakery.|T|On Pudding Lane, of all places.
2|Shakespeare invented the name "Jessica".|T|In The Merchant of Venice, as far as we know.
2|The first alarm clock could only ring at 4 a.m.|T|An American made it for himself in 1787.
2|Nintendo was founded in the 1800s.|T|In 1889, to make playing cards.
2|Mario is named after Nintendo's landlord.|T|Mario Segale, in Seattle.
2|Barbie's boyfriend Ken is named after the inventor's son.|T|And Barbie after her daughter. Awkward.
2|The film "Jaws" shark was called Bruce by the crew.|T|After Steven Spielberg's lawyer.
2|Darth Vader says "Luke, I am your father".|F|It's "No, I am your father".
2|Sean Connery wore a wig in every James Bond film.|T|
2|The voice of Mickey Mouse and the voice of Minnie Mouse got married.|T|In real life!
2|Finland has millions of saunas.|T|About 3 million for 5.6 million people.
2|Africa is wider than the Moon.|T|
2|Alaska is the most northern, western and eastern state of the USA.|T|It crosses the 180° line.
2|There are no rivers in Saudi Arabia.|T|None that flow all year.
2|The Dead Sea is so salty that you float.|T|Even us.
2|Mount Everest is the tallest mountain measured from its base under the sea.|F|That's Mauna Kea in Hawaii.
2|Australia is wider than the Moon.|T|About 4,000 km against 3,475 km.
2|Bubble wrap was first meant to be wallpaper.|T|
2|The inventor of the frisbee was turned into a frisbee.|T|His ashes were, after he died.
2|Play-Doh was first made to clean wallpaper.|T|
2|The word "nerd" was first printed in a Dr. Seuss book.|T|"If I Ran the Zoo", 1950.
2|A jiffy is a real unit of time.|T|A tiny fraction of a second.
2|A duck's quack doesn't echo.|F|It does. Scientists checked.
2|Rats laugh when you tickle them.|T|Too high for us to hear.
2|Male seahorses give birth.|T|
2|Goats have square pupils.|T|Rectangles, really.
2|Dolphins sleep with one eye open.|T|
2|Bees can recognise human faces.|T|
2|The longest hiccups lasted 68 years.|T|Poor Charles Osborne.
2|A French man once ate a whole aeroplane.|T|Michel Lotito, bit by bit, over two years.
2|Cheese is the most stolen food in the world.|T|About 4% of it goes missing, according to one study.
2|There is a town in Wales whose name has 58 letters.|T|Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogoch.
2|The bullet ant got its name because it is shaped like a bullet.|F|It's because the sting feels like being shot.
2|Winston Churchill was half American.|T|His mum was from New York.
2|London buses were always red.|F|They were lots of colours until 1907.
2|The first oranges weren't orange.|T|They were green, and still are in hot countries.`);

  // ---- Christmas ------------------------------------------------------------------------------------------------------------------------
  Bank.table('xsong', 'song who tier', `All I Want for Christmas Is You|Mariah Carey|1
Last Christmas|Wham!|1
Merry Xmas Everybody|Slade|1
I Wish It Could Be Christmas Everyday|Wizzard|2
Fairytale of New York|The Pogues and Kirsty MacColl|1
Driving Home for Christmas|Chris Rea|1
Do They Know It's Christmas?|Band Aid|1
Rockin' Around the Christmas Tree|Brenda Lee|2
Wonderful Christmastime|Paul McCartney|2
Step into Christmas|Elton John|1
Merry Christmas Everyone|Shakin' Stevens|2
Stay Another Day|East 17|2
Mistletoe and Wine|Cliff Richard|2
White Christmas|Bing Crosby|1
It's Beginning to Look a Lot Like Christmas|Michael Bublé|1
Santa Baby|Eartha Kitt|3
Underneath the Tree|Kelly Clarkson|2
Santa Tell Me|Ariana Grande|1
2000 Miles|The Pretenders|3
Lonely This Christmas|Mud|3
The Christmas Song (Chestnuts Roasting on an Open Fire)|Nat King Cole|3
Jingle Bell Rock|Bobby Helms|3
Happy Xmas (War Is Over)|John Lennon and Yoko Ono|2
Feliz Navidad|José Feliciano|3
Blue Christmas|Elvis Presley|2
Merry Christmas|Ed Sheeran and Elton John|1
Mistletoe|Justin Bieber|1
Christmas Tree Farm|Taylor Swift|2`, [{ t: 'xmas', s: 'song', d: 'tier', a: 'who', k: 'song', q: ['Who sang "{song}"?', 'Whose Christmas hit is "{song}"?'] }, { t: 'xmas', s: 'song', d: 'tier', a: 'song', k: 'who', q: ['Which Christmas song is by {who}?'] }]);
  Bank.lines('xmas', 'song', `1|What do you get on the first day of Christmas?|A partridge in a pear tree|Two turtle doves|A gold ring|A turkey
1|How many gold rings are there in "The Twelve Days of Christmas"?|5|3|7|12
2|What are there nine of in "The Twelve Days of Christmas"?|Ladies dancing|Lords a-leaping|Pipers piping|Maids a-milking
2|What are there eleven of in "The Twelve Days of Christmas"?|Pipers piping|Drummers drumming|Ladies dancing|Swans a-swimming
2|What are there eight of in "The Twelve Days of Christmas"?|Maids a-milking|Geese a-laying|Calling birds|Lords a-leaping
2|What did Good King Wenceslas look out on?|The Feast of Stephen|The star of Bethlehem|The holly and the ivy|A bowl of sprouts
1|What does Frosty the Snowman have for a nose?|A button|A carrot|A coal|A sprout
1|What was wrong with Rudolph's nose?|It was red and shiny|It was too long|It was missing|It was blue
2|What did the baby in "Away in a Manger" not have?|A crib for a bed|A blanket|A name|Any visitors
2|Which carol says "All is calm, all is bright"?|Silent Night|Joy to the World|Deck the Halls|O Holy Night
2|Which carol goes "Fa la la la la"?|Deck the Halls|Jingle Bells|Silent Night|Once in Royal David's City
2|What do they ask for in "We Wish You a Merry Christmas"?|Figgy pudding|Mince pies|Money|Roast goose|"We won't go until we've got some!"
2|What does Mariah Carey not care about in her Christmas song?|The presents underneath the tree|The snow|The turkey|The telly
2|What year did "Last Christmas" first come out?|1984|1974|1994|1989
3|How many presents are given in total in "The Twelve Days of Christmas"?|364|78|144|365
2|What song about sausage rolls was Christmas number one in 2018?|We Built This City by LadBaby|I Love Sausage Rolls by LadBaby|Sausage Roll Baby|Roll With It|He did it five years in a row.`);
  Bank.lines('xmas', 'film', `1|What does the Grinch steal?|Christmas|A crown|The Moon|A sleigh
1|What is the boy called in "Home Alone"?|Kevin|Kyle|Harry|Buzz
1|Where are Kevin's family going without him in "Home Alone"?|Paris|New York|London|Florida
2|What are the burglars called in "Home Alone"?|The Wet Bandits|The Dry Robbers|The Snow Thieves|The Sticky Fingers
2|Which city is Kevin lost in, in "Home Alone 2"?|New York|Los Angeles|Chicago|Miami
2|What does Kevin order in "Home Alone" just for himself?|A cheese pizza|A burger|A turkey|A curry
1|What does Buddy put on his spaghetti in "Elf"?|Maple syrup|Ketchup|Custard|Snow
2|What are the four food groups for elves in "Elf"?|Candy, candy canes, candy corn and syrup|Pie, cake, chips and gravy|Meat, bread, milk and fruit|Snow, ice, sugar and tea|A balanced diet.
1|Who plays Buddy in "Elf"?|Will Ferrell|Jim Carrey|Adam Sandler|Jack Black
2|Who plays the Grinch in the 2000 film?|Jim Carrey|Will Ferrell|Mike Myers|Robin Williams
2|Who plays almost everybody in "The Polar Express"?|Tom Hanks|Tom Cruise|Tim Allen|Bill Murray
2|Which Muppet plays Bob Cratchit in "The Muppet Christmas Carol"?|Kermit|Gonzo|Fozzie Bear|Animal
2|Who plays Scrooge in "The Muppet Christmas Carol"?|Michael Caine|Patrick Stewart|Bill Murray|Jim Carrey
2|Who is the king of Halloween Town in "The Nightmare Before Christmas"?|Jack Skellington|Oogie Boogie|Beetlejuice|Dracula
2|What building do they fight in, in "Die Hard"?|Nakatomi Plaza|The Empire State Building|Stark Tower|The White House
2|Which film has a man holding up big cards at a front door?|Love Actually|The Holiday|Notting Hill|Elf
2|Which country's prime minister dances around Downing Street in "Love Actually"?|Britain|France|America|Canada
2|What must you never do with a Mogwai in "Gremlins"?|Feed it after midnight|Sing to it|Give it a name|Take it to school
2|What does Tim Allen turn into in "The Santa Clause"?|Father Christmas|A reindeer|An elf|A snowman|He gets magnificently fat, too.
2|What is the angel in "It's a Wonderful Life" trying to earn?|His wings|A harp|Money|A halo
2|What toy does everyone fight over in "Jingle All the Way"?|Turbo Man|Buzz Lightyear|Action Man|Robo Dog
3|What is the little girl called in the 2000 Grinch film?|Cindy Lou Who|Mary Lou Boo|Betty Sue|Holly Berry
2|What is the snowman's favourite season in "Frozen"?|Summer|Winter|Spring|Autumn
1|What does the boy do with "The Snowman" in the famous cartoon?|Fly through the air|Eat him|Go to school|Rob a bank`);
  Bank.lines('xmas', 'mix', `1|What is the name of the reindeer with the red nose?|Rudolph|Dasher|Donner|Comet
1|What do people kiss under at Christmas?|Mistletoe|Holly|Ivy|The table
1|What do children leave out for Father Christmas in Britain?|A mince pie|A salad|A sandwich|Beans
1|What do children leave out for the reindeer?|A carrot|A steak|A bone|Crisps
1|What vegetable do people argue about at Christmas dinner?|Brussels sprouts|Carrots|Peas|Potatoes
1|What falls out of a Christmas cracker?|A hat, a joke and a little toy|Snow|Money|A cracker for cheese
1|What are pigs in blankets?|Sausages wrapped in bacon|Pork pies|Ham sandwiches|Pigs, at bedtime|The best thing about Christmas.
1|How many days of Christmas are there in the song?|12|10|24|25
1|What is the day after Christmas Day called in Britain?|Boxing Day|Thanksgiving|New Year's Eve|Pudding Day
2|How many reindeer pull the sleigh, counting Rudolph?|9|8|12|7
2|Which of these is one of Santa's reindeer?|Vixen|Buster|Thunder|Rex
2|Which of these is NOT one of Santa's reindeer?|Buster|Cupid|Comet|Blitzen
2|What is traditionally hidden in a Christmas pudding?|A coin|A ring|A key|A sprout
2|What do you pour on a Christmas pudding and set on fire?|Brandy|Custard|Milk|Petrol
2|What three gifts did the wise men bring?|Gold, frankincense and myrrh|Gold, silver and bronze|Socks, soap and a jumper|Bread, wine and cheese
2|Which country sends London a Christmas tree for Trafalgar Square every year?|Norway|Sweden|Germany|Canada
2|Which country started the tradition of Christmas trees?|Germany|England|Norway|United States
2|What do people in Japan queue up to eat at Christmas?|KFC|Sushi|Pizza|Turkey|You order weeks ahead.
2|Where do Australians often spend Christmas Day?|On the beach|Up a mountain|In the snow|In bed
2|What is Father Christmas called in France?|Père Noël|Papa Neige|Monsieur Claus|Grand-père Hiver
2|What is Father Christmas called in the Netherlands, on 5 December?|Sinterklaas|Santa Kees|Klaus Vader|Piet
2|What horned monster punishes naughty children in Austria?|Krampus|Grumpus|Klaus|The Grinch
2|What naughty toy sits on shelves and moves at night?|The Elf on the Shelf|The Gnome in the Home|The Santa in the Pantry|The Bear on the Stair
2|What drink is made with milk, eggs, sugar and rum?|Eggnog|Mulled wine|Hot chocolate|Bailey's soup
2|What is mulled wine?|Hot wine with spices|Cold wine with ice|Wine jelly|Flat wine
2|What was in mince pies long ago?|Meat|Fish|Cheese|Snow
2|What colour are mistletoe berries?|White|Red|Black|Blue
2|What colour are holly berries?|Red|White|Purple|Yellow
2|What do you call the calendar with little doors?|Advent calendar|Door diary|Countdown card|Chocolate chart
2|What is "stollen"?|German Christmas cake|A robbed present|Austrian sausage|Dutch skating
2|What is panettone?|Italian Christmas bread|A Spanish dance|A French cheese|A Greek carol
2|What did Father Christmas get stuck in, when he ate too much?|A chimney|A cat flap|A letterbox|A well
3|Roughly how many calories do people in Britain eat on Christmas Day, according to surveys?|Around 6,000|Around 2,000|Around 600|Around 60,000|Is that all?
3|Who put a stop to Christmas fun in England in the 1640s?|The Puritans|Henry VIII|The Vikings|Queen Victoria
3|Which queen made Christmas trees popular in Britain?|Victoria|Elizabeth I|Anne|Mary
3|In which country is Christmas Day in the middle of summer?|New Zealand|Iceland|Finland|Canada
3|What does "Noel" mean?|Birth or Christmas|Snow|No light|Goose
3|What day do you take down the decorations?|Twelfth Night|Boxing Day|Pancake Day|New Year's Day
3|What do Ukrainians put on a Christmas tree for luck?|A spider's web|A potato|A shoe|A fish
3|What does the "X" in Xmas stand for?|The Greek letter for Christ|A kiss|Extra|Nothing`);

  // ---- pot luck ----------------------------------------------------------------------------------------------------------------------------
  Bank.lines('gk', 'mix', `1|How many days are there in a leap year?|366|365|364|360
1|How many seconds are in a minute?|60|100|30|90
1|How many hours are in two days?|48|24|36|50
1|How many sides does a stop sign have?|8|6|5|4
1|What do you call a baby's bed?|A cot|A pram|A crate|A hutch
1|How many zeros are in one million?|6|5|7|9
1|What is half of a hundred?|50|25|40|60
1|What colour do you get in the middle of a normal traffic light?|Amber|Blue|White|Purple
1|Which month has the fewest days?|February|April|June|September
1|How many weeks are in a year?|52|48|50|60
1|What is the opposite of "left"?|Right|Wrong|Up|Centre
1|How many legs do three cows have in total?|12|8|16|10
1|What do bees collect from flowers?|Nectar|Water|Leaves|Gravy
1|Which hand does a clock not have?|A thumb hand|An hour hand|A minute hand|A second hand
2|What does "UFO" stand for?|Unidentified flying object|Unusual fast orbit|Under former ownership|Ultra fat orc
2|What does "DIY" stand for?|Do it yourself|Drill in yard|Damage it yearly|Dig it yonder
2|What does "ATM" stand for at a cash machine?|Automated teller machine|All the money|Any time money|Account transfer machine
2|What do you call a shape with ten sides?|Decagon|Octagon|Dodecagon|Pentagon
2|What do you call a person who can write with both hands?|Ambidextrous|Ambivalent|Amphibious|Octopus
2|How many degrees are in a circle?|360|180|100|400
2|What is a group of twelve called?|A dozen|A score|A gross|A clutch
2|How many years are in a century?|100|10|1,000|50
2|What do you call 1,000 kilograms?|A tonne|A stone|A hundredweight|A megagram pie
2|How many pounds are in a stone?|14|10|12|16
2|How many centimetres are in a metre?|100|10|1,000|12
2|How many inches are in a foot?|12|10|14|16
2|What is the Roman numeral for 50?|L|C|X|D
2|What is the Roman numeral for 100?|C|M|L|D
2|What is the Roman numeral for 1,000?|M|C|D|X
2|Which finger do most people wear a wedding ring on?|The fourth finger|The thumb|The first finger|The middle finger
2|What gift goes with a 25th wedding anniversary?|Silver|Gold|Diamond|Paper
2|What gift goes with a 50th wedding anniversary?|Gold|Silver|Ruby|Cheese
2|What is the birthstone for April?|Diamond|Emerald|Ruby|Opal
2|Which star sign is a crab?|Cancer|Scorpio|Pisces|Leo
2|Which star sign is a pair of scales?|Libra|Virgo|Gemini|Aries
2|Which star sign is a bull?|Taurus|Aries|Leo|Capricorn
2|Which star sign is a pair of fish?|Pisces|Aquarius|Cancer|Libra
2|Which star sign is an archer?|Sagittarius|Capricorn|Aquarius|Virgo
2|Which of these is in the Chinese zodiac?|Pig|Elephant|Lion|Bear
2|Which date is Valentine's Day?|14 February|14 March|1 February|24 February
2|Which date is Halloween?|31 October|1 November|13 October|5 November
2|What do Brits set off on 5 November?|Fireworks|Alarms|Boats|Balloons
2|When is April Fools' Day?|1 April|30 April|1 May|4 April
2|What do people roll down hills or hide at Easter?|Eggs|Cheeses|Tyres|Buns
2|What do you make on Shrove Tuesday?|Pancakes|Pies|Hot cross buns|Stew
2|What is measured in decibels?|Sound|Light|Weight|Speed
2|What do you call a doctor who looks after animals?|A vet|A zookeeper|A farmer|A butcher
2|What does a cobbler mend?|Shoes|Clocks|Roads|Pots
2|What does a milliner make?|Hats|Bread|Flour|Dresses
2|What does a farrier look after?|Horses' feet|Ferries|Fires|Fairies
2|What does a florist sell?|Flowers|Flour|Floors|Fish
2|What does an actuary mostly work with?|Risk and numbers|Actors|Aeroplanes|Acids
2|What is the emergency phone number in Britain?|999|911|123|555
2|What is the emergency phone number in the United States?|911|999|112|100
2|How many people make a "quartet"?|4|3|5|8
2|What do you call someone who doesn't eat meat or fish?|A vegetarian|A carnivore|A pescatarian|A butcher
2|What do you call someone who eats fish but not meat?|A pescatarian|A vegetarian|A vegan|A mermaid
2|What kind of key do you never use on a door?|A monkey|A house key|A master key|A spare key
2|What are you doing if you are "catching some Z's"?|Sleeping|Fishing|Spelling|Skiing
2|What does a "polyglot" speak?|Many languages|To parrots|Very quietly|Only in rhyme
2|What does a sundial use to tell the time?|Shadows|Sand|Water|A battery
2|What do you win at the Nobel Prize ceremony, besides money?|A medal|A car|A crown|A goat
2|What does "RIP" mean on a gravestone?|Rest in peace|Really important person|Return if possible|Ripped
2|How many eggs are in a "gross"?|144|12|100|24
3|What do you call a shape with 12 sides?|Dodecagon|Decagon|Hendecagon|Duodecimal
3|What is the only number spelled with the same number of letters as its value?|4|5|7|10
3|Which month is named after Julius Caesar?|July|August|June|January
3|What is the smallest prime number?|2|1|3|0
3|What is a "score", as in "three score years and ten"?|20|10|12|50
3|How many strings does a normal violin have?|4|5|6|3
3|What is an "umbra"?|A shadow|An umbrella|A cloud|An elbow
3|What is the study of flags called?|Vexillology|Flagology|Heraldics|Bannerism
3|What is the plastic bit on the end of a shoelace called?|An aglet|A ferrule|A nib|A toggle
3|What is the wire cage on a champagne cork called?|A muselet|A corselet|An aglet|A bib
3|What is the little pocket in your jeans pocket for?|A watch|Coins|Matches|Sweets
3|What is the dent under your nose, above your lip, called?|The philtrum|The septum|The uvula|The glabella
3|What is a "tine"?|One prong of a fork|A tiny tin|A type of knot|A cup handle`);

  Bank.guess(`How many times does the average person fart in a year?|5110|500|20000|farts|10|About 14 a day.
How long is the longest moustache ever?|4.29|1|10|metres|0.01|Ram Singh Chauhan, India.
How many calories are in a Big Mac in Britain?|493|100|1500|calories|1
How many calories are in a normal Greggs sausage roll?|329|50|1000|calories|1
How many rooms are in Buckingham Palace?|775|100|2500|rooms|5
How many bathrooms are in Buckingham Palace?|78|10|300|bathrooms|1
How many Harry Potter books have been sold worldwide, in millions?|600|50|1500|million|10
How many words did Shakespeare write in all his works, roughly?|884000|100000|3000000|words|1000
How many spoons of sugar are in a normal can of cola?|9|1|25|teaspoons|1
Roughly how many kilos of food does an average person eat in a year?|700|100|2500|kg|10
How far can a flea jump, in centimetres?|33|3|200|cm|1
How many seconds did the world's longest burp last?|109|10|400|seconds|1
How many chickens are there in the world, in billions, roughly?|26|1|100|billion|1
How many years would it take to watch every video uploaded to YouTube in one day?|82|1|400|years|1|About 500 hours are uploaded every minute.
How many kilos did the world's heaviest man weigh?|635|150|1500|kg|5|Jon Brower Minnoch, USA.
How many islands does Greece have, roughly?|6000|50|20000|islands|50
How many languages are spoken in the world, roughly?|7000|200|30000|languages|50
How many stairs do runners climb in the Empire State Building race?|1576|300|4000|steps|2
How tall was the shortest man ever?|54.6|20|120|cm|0.1|Chandra Bahadur Dangi, Nepal.
How many teeth can a shark get through in its life?|30000|100|100000|teeth|500
How many litres of milk does a dairy cow make in a day?|28|2|100|litres|1`);
  Bank.guess(`What year was the first Harry Potter book published?|1997|1970|2015||1
What year was the first iPhone sold?|2007|1990|2020||1
What year did Google start?|1998|1980|2015||1
What year was the first Christmas card sent?|1843|1700|1950||1
What year did William Shakespeare die?|1616|1400|1800||1
What year did Mr Bean first appear on TV?|1990|1960|2010||1
What year was Freddie Mercury born?|1946|1910|1975||1
What year was the first Guinness World Records book published?|1955|1890|2000||1
What year was the first zip patented as we know it?|1917|1800|1980||1`, true);
})();
