/* Food. The most important subject there is. */
(() => {
  // dish | country | what it is | tier | group
  Bank.table('dish', 'dish land what tier zone lc the', `Paella|Spain|a rice dish cooked in a wide pan|1|eu
Spanish omelette|Spain|a thick potato omelette|2|eu
Gazpacho|Spain|cold tomato soup|2|eu
Churros|Spain|fried dough sticks dipped in chocolate|1|eu
Pizza|Italy||1|eu
Lasagne|Italy|layers of pasta, meat and white sauce|1|eu
Tiramisu|Italy|a coffee-soaked pudding|1|eu
Risotto|Italy|creamy, slow-stirred rice|1|eu
Gnocchi|Italy|little potato dumplings|2|eu
Carbonara|Italy|pasta with egg, cheese and pork|1|eu
Croissant|France|a flaky curved pastry|1|eu
Snails (escargots)|France||1|eu
Ratatouille|France|a stew of courgettes, aubergines and tomatoes|1|eu
Coq au vin|France|chicken cooked in wine|2|eu
Crème brûlée|France|custard with a burnt sugar lid|1|eu
Moussaka|Greece|layers of aubergine and mince|1|eu
Souvlaki|Greece|grilled meat on a stick|2|eu
Tzatziki|Greece|yoghurt and cucumber dip|2|eu
Feta cheese|Greece||1|eu
Goulash|Hungary|a paprika stew|1|eu
Schnitzel|Austria|thin meat, breadcrumbed and fried|2|eu
Sauerkraut|Germany|pickled cabbage|1|eu
Bratwurst|Germany|a fat grilled sausage|1|eu
Currywurst|Germany|sausage covered in curry ketchup|2|eu
Pretzels|Germany|knotted salty bread|1|eu
Fondue|Switzerland|a pot of melted cheese for dipping|1|eu
Raclette|Switzerland|melted cheese scraped over potatoes|3|eu
Rösti|Switzerland|a fried grated potato cake|3|eu
Waffles and moules-frites|Belgium||2|eu
Stroopwafel|Netherlands|two thin waffles stuck together with caramel|2|eu
Meatballs with lingonberry jam|Sweden||1|eu
Surströmming|Sweden|rotten-smelling fermented herring|3|eu
Smørrebrød|Denmark|open sandwiches on rye bread|3|eu
Pierogi|Poland|stuffed dumplings|2|eu
Borscht|Ukraine|bright pink beetroot soup|2|eu
Beef stroganoff|Russia|beef in sour cream sauce|2|eu
Blinis|Russia|little pancakes, often with caviar|3|eu
Pastéis de nata|Portugal|custard tarts|2|eu
Piri-piri chicken|Portugal||2|eu
Haggis|Scotland|sheep's insides cooked with oats|1|eu
Deep-fried Mars bar|Scotland||1|eu
Cullen skink|Scotland|a smoky fish soup|3|eu
Welsh rarebit|Wales|posh cheese on toast|2|eu
Colcannon|Ireland|mashed potato with cabbage or kale|3|eu
Cornish pasty|England||1|eu
Toad in the hole|England|sausages baked in batter|1|eu
Sushi|Japan|vinegared rice, often with raw fish|1|as
Ramen|Japan|noodles in broth with toppings|1|as
Tempura|Japan|seafood and vegetables in light crispy batter|2|as
Teriyaki|Japan|a sweet, shiny soy sauce glaze|2|as
Miso soup|Japan||1|as
Kimchi|South Korea|spicy fermented cabbage|1|as
Bibimbap|South Korea|a bowl of rice, vegetables, meat and an egg|2|as
Peking duck|China|crispy duck with pancakes|1|as
Dim sum|China|lots of little steamed and fried snacks|1|as
Chow mein|China|stir-fried noodles|1|as
Pad Thai|Thailand||1|as
Tom yum|Thailand|a hot and sour soup|2|as
Green curry|Thailand||2|as
Pho|Vietnam|noodle soup with herbs|2|as
Bánh mì|Vietnam|a crunchy baguette sandwich|2|as
Nasi goreng|Indonesia|fried rice with an egg on top|2|as
Satay|Indonesia|meat skewers with peanut sauce|2|as
Butter chicken|India||2|as
Samosas|India|crispy triangle parcels|1|as
Biryani|India|spiced layered rice|1|as
Naan bread|India||1|as
Dosa|India|a huge crispy rice and lentil pancake|2|as
Baklava|Turkey|sticky layers of pastry and nuts|2|as
Doner kebab|Turkey|meat shaved off a spinning cone|1|as
Hummus|Lebanon|a chickpea dip|2|as
Falafel|Egypt|fried chickpea or broad bean balls|2|af
Couscous|Morocco||2|af
Tagine|Morocco|a stew named after its pointy pot|2|af
Jollof rice|Nigeria|spicy tomato rice that countries argue about|2|af
Injera|Ethiopia|a giant spongy sour pancake you eat with|3|af
Biltong|South Africa|chewy dried meat|2|af
Bunny chow|South Africa|curry served in a hollow loaf of bread|3|af
Tacos|Mexico|folded corn tortillas with fillings|1|am
Guacamole|Mexico|mashed avocado dip|1|am
Burritos|Mexico|a stuffed, rolled tortilla|1|am
Nachos|Mexico||1|am
Mole sauce|Mexico|a dark sauce with chilli and chocolate|3|am
Poutine|Canada|chips with gravy and cheese curds|2|am
Clam chowder|United States|a thick creamy seafood soup|2|am
Hot dogs|United States||1|am
Key lime pie|United States||2|am
Jerk chicken|Jamaica|chicken in a hot spicy marinade|1|am
Ackee and saltfish|Jamaica||2|am
Empanadas|Argentina|stuffed folded pastries|2|am
Ceviche|Peru|raw fish "cooked" in lime juice|2|am
Feijoada|Brazil|a black bean and pork stew|3|am
Arepas|Venezuela|stuffed corn cakes|3|am
Pavlova|New Zealand|meringue with cream and fruit|2|oc
Lamingtons|Australia|sponge squares in chocolate and coconut|3|oc
Vegemite|Australia|a salty black spread|1|oc`.split('\n').map(l => { const p = l.split('|'), proper = /^(Peking|Cullen|Welsh|Cornish|Mars|Vegemite|Pad Thai|Spanish)/.test(p[0]); return l + '|' + (proper ? p[0] : p[0][0].toLowerCase() + p[0].slice(1)) + '|' + ({ 'United States': 'the United States', Netherlands: 'the Netherlands' }[p[1]] || p[1]); }).join('\n'), [
    { t: 'food', s: 'dish', d: 'tier', a: 'land', k: 'dish', near: 'zone', q: ['Where in the world would you go for proper {lc}?', 'On your plate: {lc}. Which country is it from?', 'Which country gave us {lc}?'] },
    { t: 'food', s: 'dish', d: 'tier', a: 'dish', k: 'land', q: ['Which of these comes from {the}?', 'You are starving in {the}. Which local dish do you order?'] },
    { t: 'food', s: 'what', d: 'tier', a: 'dish', k: 'what', loose: 1, need: 'what', q: ['What do you call {what}?'] },
    { t: 'food', s: 'what', d: 'tier', a: 'what', k: 'dish', loose: 1, need: 'what', q: ['What is this dish: {dish}?'] }
  ]);
  // thing | main ingredient | tier
  Bank.table('madeof', 'thing from tier', `Hummus|Chickpeas|1
Guacamole|Avocado|1
Tofu|Soya beans|1
Crisps|Potatoes|1
Popcorn|Corn|1
Tahini|Sesame seeds|2
Marzipan|Almonds|1
Sake|Rice|2
Cider|Apples|1
Wine|Grapes|1
Raisins|Grapes|1
Prunes|Plums|1
Gherkins|Cucumbers|1
Ketchup|Tomatoes|1
Haggis|Sheep's insides|1
Black pudding|Pig's blood|1
Caviar|Fish eggs|1
Calamari|Squid|1
Kippers|Herring|2
Scampi|Langoustines|3
Porridge|Oats|1
Chocolate|Cocoa beans|1
Sauerkraut|Cabbage|1
Kimchi|Cabbage|2
Coleslaw|Cabbage and carrot|1
Pesto|Basil|1
Paprika|Red peppers|2
Meringue|Egg whites and sugar|1
Mayonnaise|Egg yolks and oil|2
Polenta|Cornmeal|2
Couscous|Wheat|2
Baba ganoush|Aubergine|2
Falafel|Chickpeas|2
Dal|Lentils|1
Venison|Deer|1
Mutton|Sheep|1
Veal|Calf|2
Gelatine|Animal bones and skin|2
Tapioca pearls in bubble tea|Cassava|3
Vodka, traditionally|Potatoes or grain|2
Rum|Sugar cane|2
Tequila|Agave|2
Whisky|Barley|2
Treacle|Sugar|2
Tripe|Cow's stomach|2
Sweetbreads|Glands, not bread at all|3
Chitterlings|Pig's intestines|3
The fishy bit of Worcestershire sauce|Anchovies|2
Butter|Cream|1
Borscht|Beetroot|2
Miso|Soya beans|2
Jelly babies|Sugar and gelatine|2
Bread|Flour, water and yeast|1`, [
    { t: 'food', s: 'what', d: 'tier', a: 'from', k: 'thing', loose: 1, q: ['What is this made from: {thing}?', '{thing}. What is the main ingredient?'] },
    { t: 'food', s: 'what', d: 'tier', a: 'thing', k: 'from', q: ['Which of these is made from {from}?'], need: 'from' }
  ]);
  Bank.table('cheese', 'cheese land tier', `Cheddar|England|1
Wensleydale|England|1
Stilton|England|1
Red Leicester|England|1
Brie|France|1
Camembert|France|1
Roquefort|France|2
Mozzarella|Italy|1
Parmesan|Italy|1
Gorgonzola|Italy|1
Mascarpone|Italy|2
Ricotta|Italy|2
Burrata|Italy|2
Edam|Netherlands|1
Gouda|Netherlands|1
Feta|Greece|1
Emmental|Switzerland|2
Gruyère|Switzerland|2
Manchego|Spain|2
Halloumi|Cyprus|1
Caerphilly|Wales|2
Paneer|India|1
Jarlsberg|Norway|3
Danish Blue|Denmark|1
Monterey Jack|United States|2`, [{ t: 'food', s: 'mix', d: 'tier', a: 'land', k: 'cheese', q: ['Which country is {cheese} cheese from?'] }, { t: 'food', s: 'mix', d: 'tier', a: 'cheese', k: 'land', q: ['Which of these cheeses is from {land}?'] }]);
  Bank.table('pud', 'pud what tier', `Banoffee pie|Bananas and toffee|1
Eton mess|Strawberries, cream and smashed meringue|1
Spotted dick|Sponge pudding with currants|2
Tiramisu|Coffee, cream cheese and sponge fingers|1
Black Forest gateau|Chocolate, cherries and cream|1
Victoria sponge|Jam and cream between two sponges|1
Battenberg|Pink and yellow squares in marzipan|1
Bakewell tart|Almond and jam|1
Crème caramel|Set custard with caramel|2
Baked Alaska|Ice cream baked inside meringue|2
Profiteroles|Choux balls with cream and chocolate sauce|1
Rice Krispie cakes|Cereal and melted chocolate or marshmallow|1
Key lime pie|Limes and condensed milk|2
Knickerbocker glory|Ice cream, fruit and sauce in a tall glass|2
Jam roly-poly|Suet pastry rolled up with jam|1
Sticky toffee pudding|Date sponge drowned in toffee sauce|1
Trifle|Sponge, jelly, custard and cream|1
Lemon meringue pie|Lemon curd under fluffy meringue|1
Rocky road|Chocolate, marshmallow and biscuit|1
Baklava|Pastry, nuts and syrup|2
Peach Melba|Peaches, raspberry sauce and ice cream|2
Banana split|Banana, ice cream and sauce|1
Apple crumble|Apples under a buttery topping|1
Panna cotta|Set cream|2
Affogato|Ice cream drowned in hot coffee|3
Macarons|Two almond meringue shells with filling|2
Cannoli|Fried pastry tubes full of ricotta|2
Stollen|Fruit bread with marzipan|2`, [{ t: 'food', s: 'sweet', d: 'tier', a: 'what', k: 'pud', q: ['{pud}: what is in it?'] }, { t: 'food', s: 'sweet', d: 'tier', a: 'pud', k: 'what', loose: 1, q: ['Which pudding is this? {what}.', 'Name that pudding: {what}.'] }]);
  Bank.table('choc', 'bar what tier', `Mars|nougat and caramel in milk chocolate|1
Snickers|peanuts, nougat and caramel|1
Twix|two biscuit fingers with caramel|1
Bounty|coconut|1
KitKat|wafer fingers you snap|1
Maltesers|crunchy malt balls|1
Crunchie|honeycomb|1
Milky Way|light fluffy whipped nougat|2
Toblerone|triangles with honey and almond nougat|1
Ferrero Rocher|a whole hazelnut in a gold wrapper|1
Smarties|coloured chocolate buttons in a tube|1
M&M's|coloured chocolates with a letter on|1
Flake|crumbly folded chocolate, great in ice cream|1
Aero|bubbles|1
Creme Egg|white and yellow goo|1
Curly Wurly|a chewy caramel ladder|1
Rolo|caramel in little cups, and the last one is for love|1
Terry's Chocolate Orange|segments you tap and unwrap|1
Turkish Delight|pink rose jelly|2
Double Decker|crispy cereal and nougat in layers|2
Lion bar|wafer, caramel and crispy cereal|2
Toffee Crisp|puffed rice and toffee|2
Boost|biscuit, caramel and glucose|3
Wispa|tiny bubbles all the way through|2
Freddo|a chocolate frog|1
Kinder Surprise|a toy inside an egg|1
Reese's Cups|peanut butter|1`, [{ t: 'food', s: 'sweet', d: 'tier', a: 'bar', k: 'what', loose: 1, q: ['Which chocolate is known for {what}?', 'You bite into {what}. What are you eating?'] }]);

  Bank.set('food', 'mix', 1, 'a type of pasta', 'Penne, Fusilli, Spaghetti, Linguine, Rigatoni, Farfalle, Tagliatelle, Macaroni, Ravioli, Orzo, Conchiglie', 'Paella, Risotto, Focaccia, Pesto, Gnasher, Ciabatta, Antipasti, Mozzarella, Panini, Tortilla');
  Bank.set('food', 'mix', 2, 'a type of bread', 'Ciabatta, Baguette, Naan, Focaccia, Sourdough, Pitta, Bagel, Brioche, Chapati, Rye', 'Fusilli, Brie, Paella, Pavlova, Chorizo, Tzatziki, Gazpacho, Ricotta, Couscous');
  Bank.set('food', 'mix', 1, 'a fruit', 'Tomato, Avocado, Pumpkin, Cucumber, Olive, Mango, Fig, Lychee, Papaya, Kiwi', 'Carrot, Potato, Beetroot, Celery, Spinach, Turnip, Radish, Broccoli, Leek, Parsnip', 'If it has seeds and grew from a flower, it is a fruit.');
  Bank.set('food', 'mix', 2, 'a type of potato', 'Maris Piper, King Edward, Desiree, Jersey Royal, Charlotte, Rooster, Maris Peer', 'Granny Smith, Pink Lady, Cox, Golden Delicious, Conference, Braeburn, Victoria, Gala');
  Bank.set('food', 'mix', 1, 'a type of apple', 'Granny Smith, Pink Lady, Gala, Braeburn, Golden Delicious, Cox, Bramley, Fuji', 'Maris Piper, King Edward, Conference, Clementine, Valencia, Cavendish, Cantaloupe, Jersey Royal');
  Bank.set('food', 'mix', 2, 'a type of fish', 'Haddock, Halibut, Mackerel, Sardine, Tuna, Sea bass, Plaice, Trout, Monkfish, Cod', 'Lobster, Scampi, Mussel, Squid, Whelk, Prawn, Oyster, Crab, Cockle, Scallop');
  Bank.set('food', 'mix', 2, 'a cocktail', 'Mojito, Margarita, Cosmopolitan, Daiquiri, Negroni, Manhattan, Piña Colada, Bellini, Bloody Mary', 'Fandango, Macchiato, Espresso, Kombucha, Oolong, Lassi, Horchata, Cordial, Cortado');
  Bank.set('food', 'mix', 2, 'a type of coffee', 'Latte, Cappuccino, Espresso, Americano, Macchiato, Flat white, Mocha, Cortado', 'Oolong, Earl Grey, Matcha, Chai, Darjeeling, Cola, Rooibos, Horlicks, Bovril');
  Bank.set('food', 'mix', 2, 'a herb or spice', 'Cumin, Coriander, Turmeric, Oregano, Thyme, Saffron, Paprika, Nutmeg, Basil, Rosemary', 'Quinoa, Couscous, Polenta, Rhubarb, Tofu, Yeast, Endive, Kale, Tapioca');
  Bank.set('food', 'fast', 1, 'something you can order at a chip shop', 'Battered sausage, Mushy peas, Pickled egg, Cod, Curry sauce, Saveloy, Scraps, Haddock', 'Sushi, Lasagne, Quinoa salad, Croissant, Oysters, Falafel wrap, Muesli, Caviar');
  Bank.set('food', 'sweet', 1, 'a Haribo-style jelly sweet or classic chew', 'Fizzy cola bottles, Fried eggs, Gummy bears, Jelly snakes, Fruit Pastilles, Wine gums, Jelly babies', 'Toblerone, Shortbread, Rich Tea, Jaffa Cake, Maltesers, Custard cream, Polo');
  Bank.set('food', 'sweet', 1, 'a biscuit', 'Hobnob, Digestive, Custard cream, Bourbon, Rich Tea, Shortbread, Jammie Dodger, Party ring, Garibaldi, Ginger nut', 'Battenberg, Eclair, Crumpet, Fondant fancy, Scone, Meringue, Flapjack, Muffin, Lardy cake', 'Nobody is even going to mention the Jaffa Cake.');

  Bank.lines('food', 'fast', `1|What is the most famous burger at McDonald's?|Big Mac|Whopper|Zinger|Baconator
1|What is the most famous burger at Burger King?|Whopper|Big Mac|Zinger|Double Decker
1|What is in a KFC Zinger burger?|Spicy chicken|Beef|Fish|Cheese
1|What does KFC stand for?|Kentucky Fried Chicken|Kansas Fried Chicken|Kids' Favourite Chicken|Kitchen Fresh Chicken
1|Who is the face of KFC?|Colonel Sanders|Captain Birdseye|Ronald McDonald|Uncle Ben
1|Who is McDonald's clown?|Ronald|Bobo|Donald|Krusty
1|How many "secret" herbs and spices does KFC use?|11|7|21|3
1|What colour are McDonald's arches?|Golden yellow|Red|Green|White
2|How many patties are in a Big Mac?|Two|One|Three|Four|Plus three bits of bun.
2|What is the fish burger at McDonald's called?|Filet-O-Fish|McCod|Fishy McFishface|Prawn Royale|It was invented for Catholics who skipped meat on Fridays.
2|What are McDonald's chicken nuggets NOT shaped like?|The star|The bell|The boot|The bow tie|The four official shapes are bell, boot, ball and bow tie.
2|What is a "Quarter Pounder with Cheese" called in Paris, according to Pulp Fiction?|Royale with Cheese|Le Big Mac|Burger Napoleon|The Metric Burger
2|Which country did Burger King have to rename itself Hungry Jack's in?|Australia|Canada|Ireland|South Africa
2|Which fast food chain sells footlongs?|Subway|Greggs|Five Guys|Nando's
2|Which fast food chain gives you far too many chips in a paper bag?|Five Guys|KFC|Subway|Wendy's
2|What does Five Guys give you for free while you wait?|Peanuts|Popcorn|Pickles|Mints
2|What animal is on Nando's logo?|A cockerel|A bull|A pig|A shark
2|What was Greggs' first shop's home city?|Newcastle|Leeds|Liverpool|Glasgow
2|What launched at Greggs in 2019 that made headlines?|The vegan sausage roll|The pizza pasty|A gold-plated steak bake|A salad
2|Which pizza company delivered a pizza to space in 2001?|Pizza Hut|Domino's|Papa Johns|Pizza Express
2|What is the logo of Domino's?|A domino with three dots|A slice of pizza|A chef's hat|A scooter
2|Which country invented the Hawaiian pizza?|Canada|Hawaii|Italy|Australia|A Greek man in Ontario did it in 1962.
2|What fruit goes on a Hawaiian pizza?|Pineapple|Mango|Banana|Coconut
2|What topping is on a classic Margherita?|Tomato, mozzarella and basil|Pepperoni|Mushroom and ham|Anchovies
2|What is the best-selling pizza topping in the world?|Pepperoni|Pineapple|Mushroom|Tuna
2|Which came first?|McDonald's|KFC|Burger King|Subway|1940, 1952, 1953 and 1965.
2|Where did chicken tikka masala probably get invented?|Glasgow|Delhi|Mumbai|London|A customer said his chicken was too dry, says the story.
2|What is wrapped round a Scotch egg?|Sausage meat|Bacon|Haggis|Pastry
2|What fast food did Ancient Romans have, sort of?|Snack bars called thermopolia|Drive-through chariots|Pizza Hut|Kebab vans
2|What is traditionally wrapped in newspaper in Britain?|Fish and chips|Sandwiches|Doughnuts|Pork pies
2|What is a "parmo" from Middlesbrough?|Breaded chicken with béchamel and cheese|A cheese sandwich|A sweet pie|A parmesan ice cream
2|What does "BLT" stand for?|Bacon, lettuce and tomato|Beef, lettuce and turkey|Bread, lard and trifle|Butter, lemon and tuna
2|Which burger comes with "special sauce"?|Big Mac|Whopper Junior|Filet-O-Fish|Cheeseburger
3|What was McDonald's first ever menu mainly known for before burgers?|Barbecue|Pizza|Fried fish|Pancakes
3|In which decade did the first UK McDonald's open?|1970s|1950s|1960s|1980s|Woolwich, 1974.
3|What colour is McDonald's logo in Sedona, Arizona, to match the desert?|Turquoise|Pink|Black|Orange
3|What was the original name of Pepsi?|Brad's Drink|Fizzy Pop|Cola Kid|Pepe`);
  Bank.lines('food', 'mix', `1|What do you put on toast that is made from yeast and that people love or hate?|Marmite|Jam|Peanut butter|Nutella
1|What nut is in marzipan?|Almond|Walnut|Peanut|Cashew
1|What is the main ingredient of an omelette?|Eggs|Flour|Milk|Cheese
1|What vegetable makes you cry when you chop it?|Onion|Carrot|Leek|Potato
1|What is a chip called in America?|French fry|Crisp|Tater tot|Wedge
1|What are crisps called in America?|Chips|Fries|Crackers|Crispies
1|What colour is the inside of a kiwi fruit?|Green|Orange|Purple|Blue
1|Which fruit is known as the king of fruits and stinks of old socks?|Durian|Mango|Banana|Melon
1|Which meal is brunch squashed between?|Breakfast and lunch|Lunch and dinner|Dinner and supper|Tea and cake
1|What drink is made by squashing grapes and waiting?|Wine|Beer|Cola|Tea
2|What is the most expensive spice in the world by weight?|Saffron|Vanilla|Cinnamon|Paprika
2|What is the most popular flavour of ice cream in the world?|Vanilla|Chocolate|Strawberry|Mint choc chip
2|What are the three flavours of Neapolitan ice cream?|Chocolate, vanilla and strawberry|Mint, lemon and orange|Coffee, caramel and nut|Cola, cherry and lime
2|Which food never goes off and was found edible in Egyptian tombs?|Honey|Bread|Cheese|Dates
2|What does "al dente" mean when you cook pasta?|Still a bit firm|Very soft|With cheese|Burnt
2|What does "à la carte" mean?|From the menu|Off the trolley|With cream|On the house
2|What is the green paste served with sushi?|Wasabi|Pesto|Guacamole|Mint sauce
2|What is the pink stuff served with sushi?|Pickled ginger|Ham|Salmon skin|Bubble gum
2|What gives curry its yellow colour?|Turmeric|Mustard|Lemon|Custard
2|What is a "Bombay duck"?|A dried fish|A roast duck|A type of rice|A hot sauce
2|What is mock turtle soup usually made from?|A calf's head|Turtle|Seaweed|Mushrooms
2|What is in a Glamorgan sausage?|Cheese and leek|Pork|Beef|Lamb and mint
2|What is a Yorkshire pudding made from?|Flour, eggs and milk|Potatoes|Cheese|Suet
2|What is a vegetarian who also eats no eggs, milk or honey called?|Vegan|Pescatarian|Coeliac|Flexitarian
2|What does a pescatarian eat that a vegetarian doesn't?|Fish|Chicken|Eggs|Cheese
2|What does a sommelier know all about?|Wine|Cheese|Bread|Steak
2|Which country eats the most baked beans?|United Kingdom|United States|Ireland|Mexico
2|How many varieties does Heinz claim on its label?|57|11|101|24|They already had more than 60. He just liked the number.
2|What is a Carolina Reaper?|A super hot chilli|A strong cheese|A cocktail|A coffee
2|What should you drink to put out a chilli fire in your mouth?|Milk|Water|Cola|Hot tea
2|What do you call the holes in Swiss cheese?|Eyes|Ears|Craters|Windows
2|What is a baker's dozen?|13|12|10|20
2|What is a "full English"?|A cooked breakfast|A Sunday roast|A cup of tea|A bus tour
2|What meat goes in a traditional shepherd's pie?|Lamb|Beef|Pork|Shepherd
2|What meat goes in a cottage pie?|Beef|Lamb|Chicken|Pork
2|Which pancake day comes right before Lent?|Shrove Tuesday|Ash Wednesday|Good Friday|Easter Monday
2|Which nut is used to make Nutella?|Hazelnut|Almond|Peanut|Pecan
2|What is ghee?|Clarified butter|Goat's milk|Rice wine|Fried onion
2|What is the main ingredient in a Bloody Mary besides vodka?|Tomato juice|Cranberry juice|Beetroot|Blood orange
2|What type of pastry are profiteroles made from?|Choux|Filo|Puff|Shortcrust
2|What do you call food cooked in a water bath in a sealed bag?|Sous vide|Flambé|Poché|Julienne
2|Which chef is famous for shouting and swearing?|Gordon Ramsay|Mary Berry|Jamie Oliver|Nigella Lawson
2|Which chef tried to make school dinners healthier?|Jamie Oliver|Gordon Ramsay|Heston Blumenthal|Rick Stein
2|Which chef is known for bacon and egg ice cream?|Heston Blumenthal|Jamie Oliver|Delia Smith|Ainsley Harriott
3|How many calories are in a kilo of body fat, roughly?|7,700|1,000|3,500|20,000|We are walking batteries.
3|What is the world's most eaten meat, by weight?|Chicken|Pork|Beef|Lamb
3|What does "umami" mean?|Savouriness|Sweetness|Spiciness|Crunchiness
3|Which vitamin do carrots give you lots of?|Vitamin A|Vitamin C|Vitamin D|Vitamin E
3|What is casu marzu from Sardinia, the world's scariest cheese, full of?|Live maggots|Mould|Chilli|Glass
3|What is kopi luwak coffee made from?|Beans pooed out by a civet|Burnt acorns|Seaweed|Volcano water
3|What was the first food eaten in space by an American?|Apple sauce|A burger|Ice cream|Toast
3|Which fruit floats because a quarter of it is air?|Apple|Grape|Mango|Plum
3|What was ketchup sold as in the 1830s?|Medicine|Paint|Hair gel|Perfume
3|Which curry did a British politician call "a true British national dish" in 2001?|Chicken tikka masala|Lamb vindaloo|Prawn korma|Beef madras`);
  Bank.lines('food', 'sweet', `1|What do you get if you freeze flavoured water on a stick?|An ice lolly|Candyfloss|A toffee apple|A flapjack
1|What is candyfloss made of?|Sugar|Cotton|Marshmallow|Cloud
1|What is the hole in a doughnut for?|To help it cook evenly|To hang it up|To save money|To look through
1|What do you call a chocolate and marshmallow sandwich round a campfire?|S'more|Fudge|Brownie|Blondie
1|What flavour is a brownie?|Chocolate|Vanilla|Ginger|Lemon
2|What is Willy Wonka's everlasting sweet called?|Gobstopper|Humbug|Sherbet lemon|Bonbon
2|What is nougat mostly made of?|Egg white, sugar and nuts|Butter and flour|Gelatine and jam|Chocolate and cream
2|Which British city was home to Rowntree's and Terry's chocolate?|York|Bristol|Leeds|Norwich
2|Which village near Birmingham did Cadbury build for its workers?|Bournville|Saltaire|Port Sunlight|Chocolatetown
2|What was a Snickers called in Britain until 1990?|Marathon|Sprint|Nutty|Peanut Jim
2|What was Starburst called in Britain until 1998?|Opal Fruits|Fruit Bombs|Chewits|Tooty Fruities
2|What was printed inside the plastic lid of an old tube of Smarties?|A letter|A number|A smiley face|A joke
2|What is in the middle of a Jaffa Cake?|Orange jelly|Apricot jam|Marmalade cake|Toffee
2|Which of these is a famous after-dinner mint?|After Eight|Fizzy Cola Bottles|Refreshers|Black Jacks
2|What happens if you drop Mentos into Diet Coke?|It shoots up like a fountain|It turns green|It freezes|Nothing
2|What is the ice cream with a Flake in it called?|A 99|A 101|A Mr Frosty|A Feast
2|Which chocolate is eaten most at Easter in Britain?|Eggs|Coins|Santas|Bars
2|What is black and white, minty and sucked by grandads?|A humbug|A sherbet dip|A bonbon|A gobstopper
2|What do you dip in a Dip Dab?|A lolly|A biscuit|A finger of fudge|A strawberry lace
2|What is a Belgian truffle covered in?|Cocoa powder|Salt|Icing|Mushroom dust
2|What is brown sugar mixed with to be brown?|Molasses|Chocolate|Coffee|Gravy
3|What is the "jelly" in jelly beans often coated with?|Shellac, from insects|Beeswax only|Glue|Egg
3|What is baklava usually soaked in?|Honey or syrup|Rum|Coffee|Custard
3|What is marshmallow named after?|A plant|A person|A town|A cloud`);
  Bank.guess(`How many calories are in a Big Mac?|493|150|1200|calories|5
How heavy was the biggest burger ever made?|1164|50|5000|kg|10|Germany, 2017.
How many hot dogs did Joey Chestnut eat in 10 minutes at his best?|76|15|150|hot dogs|1|A true athlete.
How long was the longest pizza ever made?|1931|50|5000|metres|10|Nearly two kilometres of pizza, in California.
How many McDonald's restaurants are there in the world?|44000|5000|90000|restaurants|500
How many slices are cut from an average loaf of sliced bread?|20|5|50|slices|1
How many baked beans are in a normal tin, roughly?|465|50|1500|beans|5
How many licks does it take to finish a scoop of ice cream, on average?|50|5|300|licks|1
How heavy was the heaviest pumpkin ever grown?|1279|100|3000|kg|5|Heavier than a small car.
How hot is a Carolina Reaper, in millions of Scoville units?|1.6|0.1|5|million|0.1|A jalapeño is about 5,000.
How many grapes does it take to make one bottle of wine?|700|50|3000|grapes|10
How many cups of tea does the UK drink a day, in millions?|100|10|500|million cups|1
How many eggs were in the biggest omelette ever made?|145000|1000|500000|eggs|1000
How many sesame seeds are on a Big Mac bun, on average?|178|30|900|seeds|1
How many seconds did it take to eat a 12-inch pizza, for the world record?|23.62|5|120|seconds|1|With a knife and fork.
How many years can honey stay good for?|3000|10|10000|years|50|They found some in an Egyptian tomb.`);
  Bank.guess(`What year did Coca-Cola first go on sale?|1886|1800|1960||1
What year did the first McDonald's in Britain open?|1974|1950|2000||1
What year was the KitKat first sold?|1935|1880|1990||1
What year was the first Big Mac sold?|1967|1935|2000||1
What year was the first Greggs shop opened?|1951|1900|2000||1
What year was the first Domino's pizza shop opened?|1960|1920|2000||1`, true);
})();
