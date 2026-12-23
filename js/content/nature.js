/* Science, space, the body, animals and dinosaurs. */
(() => {
  Bank.table('element', 'name sym num fact tier', `Hydrogen|H|1|is the lightest of all|1
Helium|He|2|makes balloons float and voices squeaky|1
Lithium|Li|3|is inside phone batteries|2
Carbon|C|6|makes both diamonds and pencil leads|1
Nitrogen|N|7|makes up most of the air we breathe|2
Oxygen|O|8|is the part of the air we need to stay alive|1
Fluorine|F|9|is behind the tooth-protecting stuff in toothpaste|3
Neon|Ne|10|glows in bright shop signs|1
Sodium|Na|11|makes table salt when it joins with chlorine|2
Magnesium|Mg|12|burns with a blinding white light|2
Aluminium|Al|13|is used to make drinks cans and kitchen foil|1
Silicon|Si|14|is used to make computer chips|2
Sulphur|S|16|is yellow and gives rotten eggs their smell|2
Chlorine|Cl|17|keeps swimming pools clean|1
Potassium|K|19|is in bananas but explodes in water on its own|2
Calcium|Ca|20|is the one your bones and teeth need most|1
Titanium|Ti|22|is a light, super strong metal used for hip replacements|2
Iron|Fe|26|rusts, and makes your blood red|1
Nickel|Ni|28|gives the US five-cent coin its name|3
Copper|Cu|29|is the orange-coloured metal in wires|1
Zinc|Zn|30|is added to copper to make brass|3
Silver|Ag|47|is the metal you get for coming second|1
Tin|Sn|50|is mixed with copper to make bronze|3
Iodine|I|53|is purple-black and was used on cuts as an antiseptic|3
Tungsten|W|74|has the highest melting point of any metal and glowed in old light bulbs|3
Platinum|Pt|78|is a precious metal used in catalytic converters|3
Gold|Au|79|is the metal you get for winning|1
Mercury|Hg|80|is the only metal that is liquid at room temperature|2
Lead|Pb|82|is a heavy, poisonous metal once used for water pipes|2
Uranium|U|92|is used as fuel in nuclear power stations|2
Plutonium|Pu|94|is radioactive and named after a dwarf planet|3`, [
    { t: 'sci', s: 'chem', d: 'tier', dd: 1, a: 'name', k: 'sym', loose: 1, q: ['Which element has the symbol {sym}?', 'On the periodic table, what does {sym} stand for?'] },
    { t: 'sci', s: 'chem', d: 'tier', dd: 1, a: 'sym', k: 'name', loose: 1, q: ['What is the chemical symbol for {name}?'] },
    { t: 'sci', s: 'chem', d: 'tier', a: 'name', k: 'fact', loose: 1, q: ['Which element {fact}?'] }
  ]);
  Bank.table('formula', 'thing what tier', `H₂O|Water|1
CO₂|Carbon dioxide|1
NaCl|Table salt|2
O₃|Ozone|3
CH₄|Methane (cow burps)|3
H₂SO₄|Sulphuric acid|3
NH₃|Ammonia|3
HCl|Hydrochloric acid (it's in your stomach)|3
N₂O|Laughing gas|3
C₆H₁₂O₆|Glucose, a sugar|3
Fe₂O₃|Rust|3
H₂O₂|Hydrogen peroxide|3`, [{ t: 'sci', s: 'chem', d: 'tier', a: 'what', k: 'thing', q: ['What is {thing}?'] }]);
  Bank.table('inventor', 'thing who tier', `the telephone|Alexander Graham Bell|1
the World Wide Web|Tim Berners-Lee|1
dynamite|Alfred Nobel|2
penicillin|Alexander Fleming|1
the hovercraft|Christopher Cockerell|3
the bagless vacuum cleaner|James Dyson|1
the clockwork radio|Trevor Baylis|3
the jet engine|Frank Whittle|2
cat's eyes on the road|Percy Shaw|3
the first practical steam train on public railways|George Stephenson|2
the pneumatic tyre|John Boyd Dunlop|2
radio messages across the Atlantic|Guglielmo Marconi|2
the hot air balloon|The Montgolfier brothers|2
the lightning rod|Benjamin Franklin|2
the electric battery|Alessandro Volta|2
the bouncing bomb|Barnes Wallis|2
the Rubik's Cube|Ernő Rubik|1
the light bulb that lasted|Thomas Edison|1
the smallpox vaccine|Edward Jenner|2
the first working television demonstration|John Logie Baird|1
the periodic table|Dmitri Mendeleev|2
the flushing toilet made for Queen Elizabeth I|John Harington|3
the first steam locomotive|Richard Trevithick|3
the spinning jenny|James Hargreaves|3
the seed drill|Jethro Tull|3
the miner's safety lamp|Humphry Davy|3
the first design for a computer, the Analytical Engine|Charles Babbage|2
windscreen wipers|Mary Anderson|3
bulletproof Kevlar|Stephanie Kwolek|3
the chocolate chip cookie|Ruth Wakefield|3
the Super Soaker water gun|Lonnie Johnson|3
quick-frozen food, including fish fingers|Clarence Birdseye|2
the modern ballpoint pen|László Bíró|2
dots and dashes for sending messages|Samuel Morse|1
the iPhone|Steve Jobs and Apple|1
the Model T, the first car most people could afford|Henry Ford|1`, [
    { t: 'sci', s: 'inv', d: 'tier', a: 'who', k: 'thing', q: ['Who gave us {thing}?', 'Who is behind {thing}?'] },
    { t: 'sci', s: 'inv', d: 'tier', a: 'thing', k: 'who', q: ['What did {who} give the world?'], need: 'who' }
  ]);
  Bank.table('study', 'job thing tier', `Astronomer|stars and planets|1
Botanist|plants|1
Zoologist|animals|1
Geologist|rocks|1
Palaeontologist|fossils and dinosaurs|1
Entomologist|insects|2
Ornithologist|birds|2
Meteorologist|the weather|1
Cardiologist|hearts|1
Dermatologist|skin|1
Neurologist|brains and nerves|2
Volcanologist|volcanoes|1
Archaeologist|things people left behind long ago|1
Marine biologist|life in the sea|1
Podiatrist|feet|2
Proctologist|bottoms|2
Oncologist|cancer|2
Egyptologist|ancient Egypt|1
Etymologist|where words come from|3
Herpetologist|reptiles|3
Mycologist|mushrooms and fungi|3
Graphologist|handwriting|3
Oologist|birds' eggs|3
Urologist|wee and where it comes from|2
Haematologist|blood|3
Rheumatologist|joints|3
Ophthalmologist|eyes|2
Ichthyologist|fish|3
Cetologist|whales|3
Gastroenterologist|stomachs and guts|2
Primatologist|monkeys and apes|2
Vexillologist|flags|3
Oenologist|wine|3
Campanologist|bell ringing|3
Tribologist|friction|3
Speleologist|caves|3`, [
    { t: 'sci', s: 'mix', d: 'tier', a: 'thing', k: 'job', loose: 1, q: ['Job title: {job}. What do they know all about?', '"{job}" is on the business card. What are they an expert in?'] },
    { t: 'sci', s: 'mix', d: 'tier', a: 'job', k: 'thing', loose: 1, q: ['Which expert knows all about {thing}?', 'Who do you call if it is about {thing}?'] }
  ]);
  Bank.set('sci', 'mix', 1, 'a metal', 'Iron, Copper, Gold, Silver, Tin, Lead, Zinc, Aluminium, Nickel, Mercury', 'Oxygen, Glass, Neon, Carbon, Plastic, Sulphur, Granite, Helium, Rubber', 'Mercury is a metal, even though it is runny.');
  Bank.set('sci', 'mix', 2, 'a type of rock', 'Granite, Limestone, Marble, Slate, Chalk, Sandstone, Basalt, Pumice, Obsidian', 'Bronze, Amber, Steel, Plutonium, Ivory, Coral, Brass, Pewter');
  Bank.set('sci', 'mix', 2, 'a unit of measurement', 'Watt, Volt, Joule, Amp, Newton, Hertz, Kelvin, Decibel, Pascal, Ohm', 'Dalek, Darwin, Einstein, Nobel, Vector, Prism, Isotope, Atom, Quark');
  Bank.set('sci', 'mix', 2, 'a colour of the rainbow', 'Red, Orange, Yellow, Green, Blue, Indigo, Violet', 'Pink, Brown, Turquoise, Black, Gold, Cream, Grey, Beige');
  Bank.lines('sci', 'mix', `1|What force pulls you back down when you jump?|Gravity|Magnetism|Friction|Laziness
1|What does H₂O stand for?|Water|Salt|Air|Cola
1|At what temperature does water boil?|100°C|50°C|90°C|200°C
1|At what temperature does water freeze?|0°C|10°C|-10°C|32°C
1|What gas do plants breathe in?|Carbon dioxide|Oxygen|Helium|Nitrogen
1|What gas do plants give out?|Oxygen|Carbon dioxide|Methane|Hydrogen
1|How many colours are there in a rainbow?|7|5|6|9
1|What do bees make?|Honey|Milk|Silk|Jam
1|What is frozen water called?|Ice|Steam|Slush puppy|Dew
2|What travels faster?|Light|Sound|A jet plane|A bullet
2|What is the hardest natural material on Earth?|Diamond|Granite|Steel|Dried cereal on a bowl
2|What is the centre of an atom called?|Nucleus|Core|Pip|Electron
2|Which part of an atom has a negative charge?|Electron|Proton|Neutron|Nucleus
2|What does DNA look like?|A twisted ladder|A ball|A star|A chain of beads
2|Which famous scale was used to measure earthquakes?|Richter|Beaufort|Scoville|Kelvin
2|What does the Beaufort scale measure?|Wind|Earthquakes|Heat|Loudness
2|What does the Scoville scale measure?|How hot a chilli is|How loud a burp is|How strong wind is|How salty the sea is
2|What does a thermometer measure?|Temperature|Pressure|Speed|Weight
2|What does a barometer measure?|Air pressure|Temperature|Rain|Height
2|What does pH measure?|How acidic something is|How heavy something is|How fast something is|How old something is
2|What is the most common gas in the air?|Nitrogen|Oxygen|Carbon dioxide|Hydrogen|About 78% of it.
2|What is the process plants use to make food from sunlight?|Photosynthesis|Digestion|Osmosis|Evaporation
2|What is it called when a liquid turns into a gas?|Evaporation|Condensation|Freezing|Melting
2|What do you call an animal that eats only plants?|Herbivore|Carnivore|Omnivore|Boring
2|What do you call an animal that eats plants and meat?|Omnivore|Herbivore|Carnivore|Gluttonivore
2|What does a magnet have at each end?|A pole|A plug|A ring|A bulb
2|Which of these will a magnet pick up?|Iron|Gold|Aluminium|Wood
2|What sort of energy does a stretched elastic band have?|Potential|Nuclear|Heat|Sound
2|What does LED stand for?|Light-emitting diode|Low energy device|Laser electric display|Long electric dash
2|What does CPU stand for in a computer?|Central processing unit|Computer power unit|Core program user|Central plug unit
2|How many bits are in a byte?|8|2|10|16
2|What are the two digits in binary code?|0 and 1|1 and 2|5 and 10|A and B
2|How many sides does a hexagon have?|6|5|7|8
2|How many degrees are there in a circle?|360|180|90|100
2|What is the value of pi, roughly?|3.14|2.71|1.62|9.81
2|What planet's gravity would make you weigh the least?|Mars|Jupiter|Earth|Neptune
2|What do you get if you mix blue and yellow paint?|Green|Purple|Orange|Brown
2|What do you get if you mix red and yellow paint?|Orange|Green|Purple|Pink
2|What makes bread rise?|Yeast|Salt|Butter|Steam from the toaster
2|What makes fizzy drinks fizzy?|Carbon dioxide|Oxygen|Helium|Sugar
2|Why do your fingers go wrinkly in the bath?|To help you grip|They fill with water|They get cold|They are shy|It is your nervous system doing it on purpose.
2|What is the study of living things called?|Biology|Chemistry|Physics|Geology
2|What are clouds made of?|Tiny water droplets|Smoke|Cotton wool|Steam only
2|What do you hear after lightning?|Thunder|An echo|Hail|A siren
2|Why do we see lightning before we hear thunder?|Light is faster than sound|Thunder happens later|Our ears are slow|The clouds are in the way
2|What is a baby plant inside a seed waiting for most?|Water|Music|Darkness only|Wind
3|What is the smallest unit of life?|A cell|An atom|A gene|A bug
3|What is the powerhouse of the cell?|Mitochondria|Nucleus|Ribosome|Membrane
3|What is absolute zero?|-273°C|0°C|-100°C|-459°C
3|What is the only letter that isn't in the periodic table?|J|Q|X|Z
3|What gas is known for smelling like rotten eggs?|Hydrogen sulphide|Methane|Ammonia|Ozone
3|In E=mc², what is the "c"?|The speed of light|Carbon|Heat|Charge
3|Which scientist supposedly had an apple fall near him?|Isaac Newton|Albert Einstein|Galileo|Charles Darwin
3|What is the study of fungi called?|Mycology|Botany|Ecology|Fungonomics
3|How many elements are in the periodic table?|118|92|100|150
3|What is dry ice made of?|Frozen carbon dioxide|Frozen salt water|Frozen nitrogen|Frozen alcohol
3|What is the chemical name for laughing gas?|Nitrous oxide|Carbon monoxide|Helium|Methane
3|What makes a flamingo pink?|What it eats|Sunburn|Its blood|Paint
2|What does a Geiger counter detect?|Radiation|Ghosts|Metal|Sound
2|Which light can give you sunburn?|Ultraviolet|Infrared|X-ray|Microwave
2|What do microwaves make jiggle to heat up your food?|Water molecules|Air bubbles|Salt|Metal
2|What is the name of the scale where 0 is freezing water?|Celsius|Kelvin|Fahrenheit|Richter`);

  // ---- space -----------------------------------------------------------------------------------
  Bank.table('planet', 'name fact order moons tier', `Mercury|the smallest planet and the closest to the Sun|1st|0|1
Venus|the hottest planet, and it spins backwards|2nd|0|1
Earth|the only planet with burger vans|3rd|1|1
Mars|the Red Planet|4th|2|1
Jupiter|the biggest planet, with a Great Red Spot|5th||1
Saturn|the one most famous for its rings|6th||1
Uranus|the one that spins on its side and smells of rotten eggs|7th||1
Neptune|the windiest and furthest planet from the Sun|8th||1`, [
    { t: 'space', s: 'planet', d: 'tier', a: 'name', k: 'fact', loose: 1, q: ['Which planet is {fact}?'] },
    { t: 'space', s: 'planet', d: 2, a: 'name', k: 'order', loose: 1, q: ['Which planet is {order} from the Sun?'] },
    { t: 'space', s: 'planet', d: 2, a: 'order', k: 'name', loose: 1, q: ['Counting out from the Sun, {name} is which planet?'] }
  ]);
  Bank.most('planetsize', { t: 'space', s: 'planet', d: 2, q: 'Which of these is the biggest?', low: 'Which of these is the smallest?', unit: 'km across', gap: 1.03, ask: 'Guess how wide it is', per: 'km' }, `The Sun|1392000
Jupiter|142984
Saturn|120536
Uranus|51118
Neptune|49528
Earth|12756
Venus|12104
Mars|6792
Mercury|4879
The Moon|3475
Pluto|2377`);
  Bank.most('sundist', { t: 'space', s: 'planet', d: 2, q: 'Which of these is furthest from the Sun?', low: 'Which of these is closest to the Sun?', gap: 1.05 }, `Mercury|58
Venus|108
Earth|150
Mars|228
Jupiter|778
Saturn|1434
Uranus|2871
Neptune|4495
Pluto|5906`);
  Bank.table('moonof', 'moon planet tier', `Titan|Saturn|2
Enceladus|Saturn|3
Europa|Jupiter|2
Ganymede|Jupiter|2
Io|Jupiter|2
Callisto|Jupiter|3
Phobos|Mars|3
Deimos|Mars|3
Triton|Neptune|3
Miranda|Uranus|3
Titania|Uranus|3
Charon|Pluto|3`, [{ t: 'space', s: 'mix', d: 'tier', a: 'planet', k: 'moon', q: ['{moon} is a moon of which world?'] }]);
  Bank.set('space', 'planet', 1, 'a planet in our solar system', 'Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune, Earth', 'Pluto, Krypton, Titan, Vulcan, Tatooine, Ceres, Europa, Orion, Pandora', 'Sorry, Pluto. We still love you.');
  Bank.set('space', 'mix', 2, 'a real constellation', 'Orion, Ursa Major, Cassiopeia, Pegasus, Draco, Aquila, Hercules, Andromeda, Gemini', 'Kevinus, Burgerion, Magellan, Pharaoh, Excalibur, Atlantis, Endeavour, Hubble, Voyager');
  Bank.lines('space', 'mix', `1|What is at the centre of our solar system?|The Sun|The Earth|The Moon|A big cheese
1|What does the Moon go round?|The Earth|Mars|The Sun only|Jupiter
1|How long does the Earth take to go round the Sun?|One year|One month|One day|Ten years
1|How long does the Earth take to spin once?|24 hours|12 hours|One week|One year
1|What is the name of our galaxy?|The Milky Way|Andromeda|The Mars Bar|The Black Hole
1|What do you call someone who goes into space?|Astronaut|Aeronaut|Pilot|Spaceman Steve
1|Which planet are humans planning to visit next?|Mars|Venus|Jupiter|Saturn
1|What is the closest star to Earth?|The Sun|The North Star|Sirius|Alpha Centauri
2|What do Russians call their astronauts?|Cosmonauts|Taikonauts|Starmen|Rocketeers
2|What would you hear in space if you screamed?|Nothing|A very quiet scream|An echo|A whistle|Sound needs air to travel through.
2|What happens to astronauts' height in space?|They get a bit taller|They shrink|Nothing|They double|Their backs stretch by up to 5 cm.
2|What do astronauts do with their wee?|Recycle it into drinking water|Throw it at the Moon|Bring it home|Freeze it forever|"Today's coffee is tomorrow's coffee."
2|What was the first animal to orbit the Earth?|A dog|A monkey|A cat|A mouse|Her name was Laika.
2|What is a shooting star really?|A bit of space rock burning up|A dying star|A comet's tail|A satellite
2|What is a light-year?|A distance|A length of time|A diet year|A speed|About 9.5 trillion kilometres.
2|What did the first astronauts leave on the Moon that you could still see today?|Footprints|A burger van|A house|A car park|No wind, so they could last millions of years.
2|What was the first mission to land people on the Moon?|Apollo 11|Apollo 13|Gemini 4|Voyager 1
2|Who stayed in orbit while Armstrong and Aldrin walked on the Moon?|Michael Collins|Jim Lovell|John Glenn|Alan Shepard
2|What sport did Alan Shepard play on the Moon?|Golf|Football|Tennis|Darts|He hit the ball "miles and miles and miles".
2|How many people have walked on the Moon?|12|1|2|30
2|What is a black hole?|A place with gravity so strong light can't escape|A hole in a planet|A dark planet|An empty bit of space
2|What are Saturn's rings made of?|Ice and rock|Gas|Solid metal|Onion
2|What is the Great Red Spot on Jupiter?|A giant storm|A volcano|A desert|Ketchup
2|Which planet has the most moons?|Saturn|Jupiter|Uranus|Neptune|More than 270 at the last count.
2|What do you call a lump of ice and dust with a long tail?|Comet|Asteroid|Meteorite|Planet
2|Which comet comes back about every 76 years?|Halley's Comet|Harry's Comet|Hubble's Comet|Newton's Comet|It is due back in 2061.
2|What do you call a big group of stars held together by gravity?|A galaxy|A solar system|A universe|A bunch
2|What is the name of the telescope launched into space in 1990?|Hubble|Kepler|James Webb|Galileo
2|What was demoted from being a planet in 2006?|Pluto|Neptune|Ceres|Mercury
2|What shape is the Milky Way?|A spiral|A square|A ball|A doughnut
2|How long does light from the Sun take to reach us?|About 8 minutes|About 8 seconds|About 8 hours|About 8 days
2|What sort of weather would you NOT get on the Moon?|Any at all|Only snow|Only sunshine|Only fog|No air, no weather.
2|Which company did Elon Musk start to build rockets?|SpaceX|Blue Origin|Virgin Galactic|Rocket Lab
2|What is the name of Jeff Bezos's rocket company?|Blue Origin|SpaceX|Amazon Prime Space|Virgin Orbit
2|What is the name of the rover that landed on Mars in 2021?|Perseverance|Curiosity|Beagle|Sputnik
3|What planet rains diamonds, scientists think?|Neptune|Mars|Venus|Mercury
3|On which planet is a day longer than its year?|Venus|Saturn|Mars|Jupiter
3|Which is the largest volcano in the solar system?|Olympus Mons|Mauna Loa|Mount Doom|Krakatoa|It is on Mars and about 22 km high.
3|What does Uranus smell of, according to scientists?|Rotten eggs|Strawberries|Petrol|Nothing at all|Go on, get the giggles out.
3|What metal is behind Mars's red colour?|Iron|Copper|Gold|Lead
3|What was the first British satellite called?|Ariel 1|Sputnik|Skylab|Britannia
3|What is the furthest human-made object from Earth?|Voyager 1|Hubble|The ISS|New Horizons
3|Who was the first British person in space?|Helen Sharman|Tim Peake|Piers Sellers|Richard Branson
3|What did astronaut John Young smuggle into space in 1965?|A corned beef sandwich|A cat|A guitar|A bottle of whisky|NASA was not amused. The crumbs went everywhere.`);
  Bank.guess(`How far away is the Moon?|384400|50000|900000|km|1000
How many moons does Mars have?|2|0|20|moons|1
How many Earths would fit inside the Sun?|1300000|10000|3000000|Earths|10000
How many days did Apollo 11 take, there and back?|8|2|40|days|1
How hot is the surface of Venus?|465|50|1200|°C|5
How fast does the International Space Station go?|28000|1000|90000|km/h|500
How many days does Mars take to go round the Sun?|687|100|1500|days|1`);

  // ---- body ------------------------------------------------------------------------------------------
  Bank.table('bone2', 'bone where tier', `skull|Head|1
mandible|Jaw|2
clavicle|Shoulder|2
scapula|Back of the shoulder|2
sternum|Chest|2
humerus|Upper arm|2
femur|Thigh|1
patella|Knee|1
tibia|Shin|1
pelvis|Hips|1
coccyx|Bottom of the spine|2
radius|Forearm|2`, [{ t: 'body', s: 'bone', d: 'tier', a: 'where', k: 'bone', q: ['Where in your body is the {bone}?', 'If you broke your {bone}, where would it hurt?'] }]);
  Bank.table('bone3', 'common proper tier', `kneecap|Patella|1
collarbone|Clavicle|2
shoulder blade|Scapula|2
jawbone|Mandible|2
breastbone|Sternum|2
thigh bone|Femur|1
shin bone|Tibia|1
tailbone|Coccyx|2
funny bone|Humerus|2
backbone|Vertebral column|2
finger bones|Phalanges|2
belly button|Umbilicus|2
armpit|Axilla|3
big toe|Hallux|3
windpipe|Trachea|2
food pipe|Oesophagus|2
eardrum|Tympanic membrane|3
calf muscle|Gastrocnemius|3
bottom muscle (the biggest one)|Gluteus maximus|1
voice box|Larynx|2
womb|Uterus|2
nostrils|Nares|3
tummy muscles|Abdominals|1
upper arm muscle|Biceps|1
chest muscles|Pectorals|1
poo|Faeces|1
wee|Urine|1
burp|Eructation|3
fart|Flatus|2
sneeze|Sternutation|3
hiccups|Singultus|3
tummy rumble|Borborygmus|3
goosebumps|Horripilation|3
pins and needles|Paraesthesia|3
ice cream headache|Sphenopalatine ganglioneuralgia|3`, [
    { t: 'body', s: 'bone', d: 'tier', a: 'proper', k: 'common', q: ['What is the proper medical name for this: {common}?'] },
    { t: 'body', s: 'bone', d: 'tier', a: 'common', k: 'proper', q: ['A doctor says "{proper}". What do they mean?', 'In plain English, what is "{proper}"?'] }
  ]);
  Bank.set('body', 'mix', 2, 'one of the five basic tastes', 'Sweet, Sour, Salty, Bitter, Umami', 'Spicy, Fatty, Cheesy, Minty, Smoky, Crunchy, Greasy, Fizzy');
  Bank.set('body', 'mix', 2, 'one of the four main blood groups', 'A, B, AB, O', 'C, D, X, Z, E, ABC, BB');
  Bank.set('body', 'mix', 1, 'inside your body', 'Liver, Kidney, Spleen, Lungs, Heart, Stomach, Pancreas, Bladder', 'Elbow, Eyebrow, Moustache, Toenail, Freckle, Belly button fluff, Earlobe, Kneecap skin');
  Bank.lines('body', 'mix', `1|How many bones are in an adult human body?|206|106|306|96
1|What is the biggest organ in the human body?|Skin|Liver|Belly|Brain
1|What does your heart pump round your body?|Blood|Air|Water|Gravy
1|How many teeth does an adult usually have, with wisdom teeth?|32|28|24|40
1|Which part of the body do you use to smell?|Nose|Ear|Tongue|Armpit
1|How many fingers and thumbs do most people have?|10|8|12|20
1|What do your lungs do?|Breathe|Digest food|Pump blood|Think
1|Where does your food go after you swallow it?|Your stomach|Your lungs|Your heart|Your knees
1|What is the coloured part of your eye called?|Iris|Pupil|Lens|Lash
2|What is the black dot in the middle of your eye called?|Pupil|Iris|Retina|Cornea
2|What is the longest bone in your body?|The femur (thigh)|The spine|The shin|The arm bone
2|Where is the smallest bone in your body?|Ear|Toe|Nose|Finger
2|How many ribs do most people have?|24|12|20|30
2|Which organ cleans your blood and makes wee?|Kidneys|Liver|Lungs|Spleen
2|Which organ can grow back if part of it is removed?|Liver|Heart|Brain|Kidney
2|Which organ can you live without quite happily?|Appendix|Heart|Liver|Brain|Some people test this with the brain too.
2|What is the main thing sweat is made of?|Water|Oil|Salt|Blood
2|What makes armpits smell?|Bacteria|Hair|Sweat on its own|Deodorant|Sweat itself hardly smells of anything.
2|What is the hardest thing in your body?|Tooth enamel|Bone|Toenails|Skull
2|What carries oxygen in your blood?|Red blood cells|White blood cells|Platelets|Tiny bubbles
2|What do white blood cells do?|Fight germs|Carry oxygen|Make you pale|Digest food
2|What is a baby born with more of than an adult?|Bones|Teeth|Hair|Blood|About 300. Some join up as you grow.
2|Which side of the brain controls your left hand?|The right side|The left side|Both|Neither
2|Which vitamin do you get from sunshine?|Vitamin D|Vitamin C|Vitamin A|Vitamin K
2|Which vitamin is in oranges and stops scurvy?|Vitamin C|Vitamin D|Vitamin B12|Vitamin E
2|What do you call the doctor who looks after teeth?|Dentist|Optician|Surgeon|Chiropodist
2|What joins muscles to bones?|Tendons|Ligaments|Glue|Veins
2|What joins bones to other bones?|Ligaments|Tendons|Muscles|Nerves
2|What is a hiccup?|Your diaphragm twitching|Your stomach shouting|Air in your nose|A tiny burp
2|What is the medical name for a heart attack?|Myocardial infarction|Cerebral haemorrhage|Cardiac pause|Angina pectoris
2|What does a dermatologist look after?|Skin|Feet|Teeth|Ears
2|What is the name of the bacteria-filled gunk on your teeth?|Plaque|Enamel|Gum|Tartar sauce
2|What colour is your blood inside your body?|Red|Blue|Purple|Clear|It never turns blue. That's a myth.
2|What is your belly button?|Where your umbilical cord was|An old mouth|An air valve|A birthmark
2|What do you call a person who is good with both hands?|Ambidextrous|Bilingual|Double-jointed|Bipedal
2|What do people with arachnophobia go wobbly about?|Spiders|Heights|Clowns|Needles
2|Which part of the body has the most sweat glands?|The feet|The armpits|The back|The forehead|About 250,000 of them. In your socks. Right now.
3|How long is your small intestine, roughly?|6 metres|1 metre|60 centimetres|20 metres
3|Which muscle works the hardest over your life?|Heart|Tongue|Jaw|Thigh
3|What is the only bone in your body not joined to another bone?|Hyoid|Patella|Stirrup|Coccyx
3|What is the name of the gap between nerve cells?|Synapse|Axon|Cornea|Hiatus
3|What is the name of the muscle that helps you breathe?|Diaphragm|Bicep|Trapezius|Glute
3|What hormone controls your blood sugar?|Insulin|Adrenaline|Melatonin|Testosterone
3|What does the pancreas make?|Insulin|Blood|Wee|Bile
3|What is the fear chemical that makes your heart race?|Adrenaline|Serotonin|Insulin|Melatonin
3|Which blood group can be given to almost anyone?|O negative|AB positive|A positive|B negative
3|How many chambers does a human heart have?|4|2|3|6
3|How much of your body is water, roughly?|60%|20%|40%|90%`);
  Bank.guess(`How many bones does a baby have when it is born?|300|100|500|bones|5
How many litres of blood are in an average adult?|5|1|20|litres|0.5
How many times does a heart beat in a day, on average?|100000|10000|300000|beats|1000
How many muscles are in the human body?|650|100|2000|muscles|10
How many litres of spit do you make in a day?|1|0.1|6|litres|0.1|Nearly two swimming pools' worth in a lifetime.
How long was the longest single nail ever grown on a hand?|197.8|20|400|cm|1|It was a thumbnail, uncut since 1952.
How heavy is an average human brain?|1.4|0.2|5|kg|0.1
How far does a sneeze travel?|8|1|30|metres|0.5|Cover your mouth.
How many hairs are on an average human head?|100000|10000|500000|hairs|1000
How many farts does an average person do in a day?|14|1|60|farts|1|Some of us are well above average.
How tall was the tallest man ever measured?|272|190|350|cm|1|Robert Wadlow, 8 feet 11 inches.
How heavy was the heaviest man ever recorded?|635|200|1200|kg|5|Jon Brower Minnoch. That's 100 stone.
How many tastebuds do you have, roughly?|10000|500|50000|tastebuds|100
How many bones are in one human hand?|27|10|60|bones|1
How many times do you blink in a minute?|15|2|60|times|1`);

  // ---- animals ----------------------------------------------------------------------------------------
  Bank.table('beast', 'name baby group male female home tier also', `dog|Puppy||Dog|Bitch|Kennel|1|Pup
cat|Kitten||Tom|Queen||1|Kit
cow|Calf|Herd|Bull|Cow|Byre|1
horse|Foal||Stallion|Mare|Stable|1
sheep|Lamb|Flock|Ram|Ewe||1|Kid
pig|Piglet||Boar|Sow|Sty|1
goat|Kid||Billy|Nanny||1
chicken|Chick||Cockerel|Hen|Coop|1
duck|Duckling||Drake|Duck||1|Chick
goose|Gosling|Gaggle|Gander|Goose||1|Chick
swan|Cygnet||Cob|Pen||2|Chick
deer|Fawn|Herd|Stag|Doe||1|Kid;Calf
rabbit|Kit||Buck|Doe|Warren|2|Kitten;Bunny
hare|Leveret||Jack|Jill|Form|3
fox|Cub||Dog|Vixen|Den|2|Kit;Pup
badger|Cub||Boar|Sow|Sett|2|Kit
lion|Cub|Pride|Lion|Lioness|Den|1|Kitten
kangaroo|Joey|Mob|Boomer|Flyer||2
frog|Tadpole|Army||||1
butterfly|Caterpillar|||||1
owl|Owlet|Parliament||||2|Chick
eagle|Eaglet||||Eyrie|2|Chick
eel|Elver|||||3
pigeon|Squab|||||3|Chick
whale|Calf|Pod|Bull|Cow||2
wolf|Pup|Pack|||Den|1|Cub
hedgehog|Hoglet|Prickle||||2|Pup;Piglet
otter|Pup||||Holt|3|Kit;Kitten;Cub
squirrel|||||Drey|3
beaver|Kit||||Lodge|2|Kitten;Pup
llama|Cria|||||3|Foal
platypus|Puggle|||||3
spider|Spiderling||||Web|2
turkey|Poult||Stag|Hen||3|Chick
elephant|Calf|Herd|Bull|Cow||1
bear|Cub||Boar|Sow|Den|1
donkey|Foal||Jack|Jenny||2|Calf`, [
    { t: 'animal', s: 'baby', d: 'tier', a: 'baby', k: 'name', q: ['What is a baby {name} called?', 'What do you call a baby {name}?'] },
    { t: 'animal', s: 'baby', d: 'tier', dd: 1, a: 'male', k: 'name', q: ['What do you call a male {name}?'] },
    { t: 'animal', s: 'baby', d: 'tier', dd: 1, a: 'female', k: 'name', q: ['What do you call a female {name}?'] },
    { t: 'animal', s: 'mix', d: 'tier', dd: 1, a: 'home', k: 'name', q: ['What is the home of a {name} called?'] }
  ]);
  Bank.table('group', 'who word tier also', `lions|Pride|1|Pack
wolves|Pack|1
fish|School|1|Swarm
bees|Swarm|1|Flock
crows|Murder|1|Flock;Swarm
owls|Parliament|2|Flock;Swarm
geese on the ground|Gaggle|1|Flock
dolphins|Pod|1|School;Herd
flamingos|Flamboyance|2|Flock;Swarm
giraffes|Tower|2|Herd
hippos|Bloat|2|Pod;Herd
rhinos|Crash|2|Herd
zebras|Dazzle|2|Herd
jellyfish|Smack|3|Swarm;School
ravens|Unkindness|3|Flock;Swarm
cats|Clowder|3|Litter;Pack
crocodiles|Bask|3
kangaroos|Mob|2|Troop;Herd
penguins on land|Waddle|2|Flock
pugs|Grumble|2|Pack;Litter
hedgehogs|Prickle|2|Litter
ferrets|Business|3|Litter;Pack
lemurs|Conspiracy|3|Troop
starlings|Murmuration|2|Flock;Swarm
larks|Exaltation|3|Flock;Swarm
magpies|Tiding|3|Flock;Swarm
tigers|Ambush|3
porcupines|Prickle|3
parrots|Pandemonium|3|Flock;Swarm
peacocks|Ostentation|3|Flock;Swarm
frogs|Army|3|Swarm
buffalo|Obstinacy|3|Herd;Troop
elephants|Herd|1|Mob
monkeys|Troop|2|Pack
gorillas|Troop|3
sheep|Flock|1|Herd;Mob
puppies|Litter|1|Pack
squirrels|Scurry|3|Litter;Pack
swans in flight|Wedge|3|Flock
wombats|Wisdom|3|Mob
otters|Romp|3|Pack;Litter
sharks|Shiver|3|School;Pack
skunks|Surfeit|3|Pack;Litter
snakes|Nest|3
foxes|Skulk|3|Pack;Litter
eagles|Convocation|3|Flock;Swarm
moles|Labour|3
apes|Shrewdness|3|Troop`, [
    { t: 'animal', s: 'group', d: 'tier', a: 'word', k: 'who', q: ['What do you call a group of {who}?'] },
    { t: 'animal', s: 'group', d: 'tier', dd: 1, a: 'who', k: 'word', q: ['"{word}" is the word for a group of what?'] }
  ]);
  Bank.most('fast', { t: 'animal', s: 'big', d: 2, q: 'Which of these animals is the fastest at full speed?', low: 'Which of these animals is the slowest at full speed?', unit: 'km/h flat out, roughly', gap: 1.2, ask: 'Guess the top speed', per: 'km/h', from: 10 }, `Peregrine falcon (diving)|320
Cheetah|110
Pronghorn antelope|88
Ostrich|70
Racehorse|70
Greyhound|69
Lion|65
Kangaroo|56
Grizzly bear|55
House cat|48
Usain Bolt|44
Hippo|30
Elephant|40
Chicken|14
Pig|17
Penguin (swimming)|36
Giant tortoise|0.3
Snail|0.05
Sloth|0.24
House mouse|13
Camel|65
Rabbit|48
Warthog|48`);
  Bank.most('heavy', { t: 'animal', s: 'big', d: 2, q: 'Which of these animals is the heaviest?', low: 'Which of these animals is the lightest?', unit: 'kg, roughly', gap: 1.4, ask: 'Guess the weight', per: 'kg', from: 4 }, `Blue whale|150000
African elephant|6000
White rhino|2300
Hippo|1800
Giraffe|1200
Polar bear|450
Horse|500
Cow|700
Grizzly bear|300
Lion|190
Gorilla|160
Ostrich|120
Giant panda|110
Kangaroo|66
Wolf|40
Labrador|30
Beaver|22
Emperor penguin|30
Badger|10
House cat|4.5
Chicken|2.5
Hedgehog|0.9
Hamster|0.12
Hummingbird|0.004
Bumblebee|0.0002`);
  Bank.most('lifespan', { t: 'animal', s: 'big', d: 2, q: 'Which of these usually lives the longest?', low: 'Which of these usually has the shortest life?', unit: 'years, roughly', gap: 1.4, ask: 'Guess how long it lives', per: 'years', from: 5 }, `Greenland shark|272
Giant tortoise|120
Bowhead whale|200
Elephant|60
Parrot (macaw)|55
Chimpanzee|39
Horse|28
Lion|14
Dog|12
Cat|15
Rabbit|9
Hamster|2.5
Mouse|1.5
Housefly|0.08
Mayfly (adult)|0.003
Goldfish|10
Polar bear|25
Giraffe|25
Guinea pig|6
Squirrel|7`);
  Bank.most('legs', { t: 'animal', s: 'big', d: 1, q: 'Which of these has the most legs?', low: 'Which of these has the fewest legs?', gap: 1.01 }, `Snake|0
Human|2
Dog|4
Ant|6
Spider|8
Crab|10
Woodlouse|14
Centipede|100
Millipede|300`);
  Bank.set('animal', 'mix', 1, 'a mammal', 'Whale, Bat, Dolphin, Platypus, Hedgehog, Otter, Kangaroo, Elephant, Seal, Sloth', 'Penguin, Shark, Crocodile, Frog, Ostrich, Octopus, Tortoise, Salmon, Lizard', 'Mammals feed their babies milk.');
  Bank.set('animal', 'mix', 2, 'a reptile', 'Crocodile, Tortoise, Gecko, Python, Iguana, Chameleon, Komodo dragon, Cobra', 'Frog, Newt, Eel, Bat, Toad, Salamander, Shark, Armadillo');
  Bank.set('animal', 'mix', 2, 'a bird that cannot fly', 'Ostrich, Penguin, Emu, Kiwi, Cassowary, Rhea', 'Swan, Flamingo, Peacock, Pelican, Toucan, Turkey, Heron, Albatross');
  Bank.set('animal', 'mix', 1, 'a breed of dog', 'Poodle, Beagle, Boxer, Pug, Dachshund, Labrador, Husky, Corgi, Whippet, Rottweiler, Chihuahua', 'Siamese, Shetland, Persian, Friesian, Jersey, Maine Coon, Merino, Shire, Bengal, Angus');
  Bank.set('animal', 'mix', 2, 'a breed of cat', 'Siamese, Persian, Maine Coon, Bengal, Sphynx, Ragdoll, Burmese, British Shorthair', 'Beagle, Whippet, Pointer, Spaniel, Hereford, Dalmatian, Shetland, Chinchilla');
  Bank.set('animal', 'mix', 2, 'an animal with a pouch', 'Kangaroo, Koala, Wombat, Wallaby, Possum, Tasmanian devil', 'Meerkat, Platypus, Sloth, Otter, Beaver, Armadillo, Anteater, Raccoon');
  Bank.set('animal', 'mix', 1, 'an insect', 'Ant, Bee, Beetle, Butterfly, Grasshopper, Ladybird, Wasp, Dragonfly, Moth, Cockroach', 'Spider, Snail, Scorpion, Worm, Centipede, Slug, Woodlouse, Crab', 'Insects have six legs.');
  Bank.lines('animal', 'mix', `1|What is the largest animal that has ever lived?|Blue whale|Elephant|T. rex|Megalodon|Bigger than any dinosaur we know of.
1|What is the tallest animal in the world?|Giraffe|Elephant|Ostrich|Camel
1|What is the fastest land animal?|Cheetah|Lion|Horse|Ostrich
1|What do pandas mostly eat?|Bamboo|Fish|Honey|Leaves of any kind
1|What do koalas eat?|Eucalyptus leaves|Bamboo|Grass|Bananas
1|How many legs does a spider have?|8|6|10|12
1|How many legs does an insect have?|6|8|4|10
1|How many hearts does an octopus have?|3|1|2|8
1|What does a camel store in its hump?|Fat|Water|Air|Sandwiches|A creature after our own hearts.
1|Which animal is known as the king of the jungle?|Lion|Tiger|Gorilla|Elephant|Although lions mostly live on grassland.
1|What sound does a donkey make?|Hee-haw|Moo|Oink|Woof
1|Which animal has black and white stripes?|Zebra|Panda|Skunk|Penguin
2|What colour is a giraffe's tongue?|Dark purple|Bright red|Yellow|Green
2|What shape is a wombat's poo?|A cube|A ball|A star|A spiral|The only animal known to do square ones.
2|What is a polar bear's skin colour under all that fur?|Black|White|Pink|Blue
2|Which animal sleeps standing up?|Horse|Pig|Rabbit|Cat
2|Which bird lays the biggest egg?|Ostrich|Emu|Swan|Eagle
2|Which bird can fly backwards?|Hummingbird|Robin|Swift|Owl
2|Which mammal can truly fly?|Bat|Flying squirrel|Sugar glider|Lemur
2|Which mammal lays eggs?|Platypus|Otter|Beaver|Hedgehog
2|How many humps does a dromedary camel have?|One|Two|Three|None
2|How many humps does a Bactrian camel have?|Two|One|Three|Four
2|What do you call a scared hedgehog's trick?|Rolling into a ball|Playing dead|Squirting ink|Running up a tree|Some of us travel like that.
2|Which animal squirts ink to escape?|Octopus|Crab|Seahorse|Starfish
2|Which parent carries the babies in seahorses?|The dad|The mum|Both|Neither
2|How long is an elephant pregnant for?|About 22 months|About 9 months|About 6 months|About 3 years
2|What is an elephant's tusk made of?|Ivory|Bone|Horn|Stone
2|What is a rhino's horn made of?|Keratin, like your nails|Bone|Ivory|Rock
2|What do sharks NOT have?|Bones|Teeth|A tail|A nose|Their skeletons are made of cartilage.
2|What do you call a male bee?|Drone|Worker|King|Buzzer
2|What is a female fox called?|Vixen|Foxette|Bitch|Doe
2|Where do penguins live in the wild?|The southern half of the world|The North Pole|Canada|Russia|You would never see one next to a polar bear.
2|Which animal has fingerprints almost like ours?|Koala|Dog|Sloth|Rat
2|How long do sloths take to digest one meal?|Up to a month|An hour|A day|Three days
2|How often does a sloth go to the toilet?|About once a week|Ten times a day|Once a day|Once a year|It can lose a third of its weight in one go.
2|What does a skunk do when it is scared?|Sprays a terrible smell|Changes colour|Plays the drums|Digs a hole
2|What animal is a Komodo dragon?|A lizard|A snake|A bat|An actual dragon
2|What do you call the study of birds?|Ornithology|Entomology|Avionics|Birdology
2|What is the world's biggest fish?|Whale shark|Great white shark|Blue whale|Tuna
2|What is the world's biggest cat?|Tiger|Lion|Jaguar|A very lazy Persian
2|What is the biggest snake in the world by weight?|Green anaconda|King cobra|Python|Rattlesnake
2|How many arms does a normal starfish have?|5|6|8|4
2|What do vampire bats drink?|Blood|Nectar|Milk|Tomato juice
2|What do cows have four of in their stomach?|Chambers|Teeth|Hearts|Valves
2|Which animal spends almost all day in water and is one of Africa's deadliest?|Hippo|Zebra|Giraffe|Flamingo
2|What do hippos do to mark their territory?|Spin their tail while pooing|Sing|Dig ditches|Dance|It sprays everywhere. Stand back.
2|What does a pufferfish do when it is frightened?|Blows up like a balloon|Turns invisible|Bites its tail|Screams
2|Which bird is famous for its huge colourful tail?|Peacock|Pigeon|Penguin|Puffin
2|Which bird is known for hammering on trees?|Woodpecker|Owl|Kingfisher|Magpie
2|What do caterpillars turn into?|Butterflies and moths|Worms|Beetles|Snakes
2|Which sea creature can grow back an arm it loses?|Starfish|Seal|Dolphin|Shark
2|What sleeps up to 20 hours a day?|Koala|Giraffe|Elephant|Horse|Living the dream.
3|What is a baby puffin called?|Puffling|Puffinet|Chickin|Pufflet
3|What is the only bird with nostrils at the end of its beak?|Kiwi|Toucan|Pelican|Puffin
3|What colour is a hippo's sweat?|Reddish|Green|Blue|White|It works as sun cream.
3|What colour is an octopus's blood?|Blue|Red|Green|Yellow
3|How many eyes does a bee have?|5|2|4|8
3|How many teeth does a snail have, roughly?|Thousands|None|Two|Thirty-two
3|Which animal can turn its stomach inside out?|Starfish|Cat|Snake|Hamster
3|Which animal's bite is the strongest ever measured?|Saltwater crocodile|Lion|Great white shark|Bulldog
3|What animal is known as a "sea cow"?|Manatee|Walrus|Seal|Whale|Round, slow, always eating. We respect it.
3|Which bird travels the furthest each year?|Arctic tern|Swallow|Goose|Albatross
3|What is a mule's mum and dad?|A horse and a donkey|A horse and a zebra|A donkey and a cow|Two mules
3|What is a "liger"?|A lion and tiger mix|A small lion|A spotted tiger|A type of lizard
3|Which animals can get leprosy, like humans?|Armadillos|Cats|Pigs|Horses`);
  Bank.guess(`How long is a blue whale at its biggest?|30|8|80|metres|1
How long is a giraffe's tongue?|45|5|150|cm|1
How many hours a day does a koala sleep?|20|5|24|hours|1
How heavy is an ostrich egg?|1.4|0.2|8|kg|0.1
How many times does a hummingbird flap its wings in a second?|50|5|300|flaps|1
How many eggs does a hen lay in a year?|300|50|900|eggs|5
How long does an elephant's pregnancy last?|645|100|1200|days|5
How fast can a cheetah run?|110|40|250|km/h|1
How many teeth does a great white shark have at one time?|300|30|1200|teeth|5
How heavy is a fully grown male hippo?|1800|300|6000|kg|25
How much bamboo does a giant panda eat in a day, at most?|38|2|100|kg|1|Legend.
How many bones does a shark have?|0|0|500|bones|1|None. It is all cartilage.
How old was the oldest cat ever?|38|18|70|years old|1|Creme Puff from Texas.
How many flowers does a bee visit to make one jar of honey?|2000000|10000|5000000|flowers|10000
How far can a flea jump, in body lengths?|200|5|600|times its own length|5
How many muscles are in an elephant's trunk?|40000|100|100000|muscles|500`);

  // ---- dinosaurs ----------------------------------------------------------------------------------------------
  Bank.table('dino', 'name fact diet tier', `Tyrannosaurus rex|having huge jaws and tiny arms|meat|1
Triceratops|having three horns and a big frill|plants|1
Stegosaurus|the plates on its back and spikes on its tail|plants|1
Diplodocus|an incredibly long neck and whip-like tail|plants|1
Velociraptor|being a clever feathered hunter the size of a turkey|meat|1
Ankylosaurus|armour all over and a club for a tail|plants|2
Brachiosaurus|front legs longer than its back legs and a giraffe-like neck|plants|2
Spinosaurus|a giant sail on its back and a taste for fish|meat|2
Pachycephalosaurus|a very thick skull for head-butting|plants|3
Parasaurolophus|a long hollow crest it may have honked with|plants|3
Iguanodon|a spike for a thumb|plants|2
Allosaurus|being the big hunter of the Jurassic|meat|2
Therizinosaurus|claws up to a metre long|plants|3
Compsognathus|being about the size of a chicken|meat|3
Dilophosaurus|having two crests on its head|meat|3`, [
    { t: 'dino', s: 'mix', d: 'tier', a: 'name', k: 'fact', loose: 1, q: ['Which dinosaur is famous for {fact}?', 'Which dinosaur is known for {fact}?'] },
    { t: 'dino', s: 'mix', d: 'tier', dd: 1, a: 'name', k: 'diet', q: ['Which of these dinosaurs ate {diet}?'] }
  ]);
  Bank.set('dino', 'mix', 2, 'a real dinosaur', 'Triceratops, Stegosaurus, Allosaurus, Iguanodon, Spinosaurus, Diplodocus, Gallimimus, Megalosaurus, Baryonyx, Protoceratops', 'Burgeraptor, Woolly mammoth, Sabre-toothed cat, Pterodactyl, Plesiosaur, Chubbyosaurus, Megalodon, Snackosaurus, Dodo', 'Pterodactyls and plesiosaurs were cousins, but not dinosaurs.');
  Bank.lines('dino', 'mix', `1|What does the word "dinosaur" mean?|Terrible lizard|Big bird|Old monster|Hungry beast
1|What probably wiped out the dinosaurs?|A giant asteroid|A flood|Cavemen|Bad burgers
1|What do we call the remains of dinosaurs in rock?|Fossils|Statues|Skeletons only|Pebbles
1|What did baby dinosaurs hatch from?|Eggs|Pods|Shells on the beach|Their mum's mouth
1|What does the "rex" in T. rex mean?|King|Teeth|Lizard|Killer
1|Did people and dinosaurs live at the same time?|No, about 65 million years apart|Yes, in caves|Yes, but only in Africa|Only on Tuesdays
2|What living animals come from dinosaurs?|Birds|Crocodiles|Lizards|Elephants|A chicken is a dinosaur. A nugget is a dinosaur. Think about it.
2|In which period did T. rex live?|Cretaceous|Jurassic|Triassic|Ice Age
2|Which came first?|Triassic|Jurassic|Cretaceous|The Ice Age
2|Which period is a famous dinosaur film named after?|Jurassic|Triassic|Cretaceous|Permian
2|What did Diplodocus eat?|Plants|Meat|Fish|Other Diplodocuses
2|What does "Triceratops" mean?|Three-horned face|Three big feet|Triangle head|Third lizard
2|What is a pterodactyl, if it is not a dinosaur?|A flying reptile|A bat|A bird|A dragon
2|What gives us most information about what dinosaurs ate?|Their teeth and poo|Their feathers|Cave paintings|Their eggs|Fossil poo is called coprolite.
2|What is fossilised dinosaur poo called?|Coprolite|Amber|Dinodung|Limestone
2|In Jurassic Park, what were the mosquitoes trapped in?|Amber|Ice|Mud|Jam
2|Which British coast is famous for fossils?|The Jurassic Coast in Dorset|Blackpool beach|The White Cliffs of Dover|Brighton
2|Which woman became famous for finding fossils at Lyme Regis?|Mary Anning|Ada Lovelace|Jane Goodall|Mary Seacole
2|What did many dinosaurs like Velociraptor have on their skin?|Feathers|Fur|Slime|Shells
2|Which animal lived closer in time to us than to Stegosaurus?|T. rex|Diplodocus|Allosaurus|Brachiosaurus|Stegosaurus was already 80 million years gone.
3|What was the first dinosaur ever given a scientific name?|Megalosaurus|T. rex|Iguanodon|Triceratops
3|Where is the crater from the asteroid that probably killed the dinosaurs?|Mexico|Russia|Australia|Egypt
3|What is the name of the T. rex skeleton in Chicago?|Sue|Rex|Barney|Doris
3|What was the name of the Diplodocus that stood in London's Natural History Museum?|Dippy|Dino|Doris|Long Neck Larry
2|What colour is Barney the dinosaur?|Purple|Green|Orange|Blue
2|What is the name of Super Mario's dinosaur friend?|Yoshi|Bowser|Toad|Rex`);
  Bank.guess(`How many millions of years ago did the dinosaurs die out?|66|5|300|million years|1
How long was a T. rex, nose to tail?|12|3|40|metres|0.5
How heavy was a T. rex?|8|1|40|tonnes|0.5
How many teeth did a T. rex have?|60|10|300|teeth|1
How long was Diplodocus?|26|8|80|metres|1`);
})();
