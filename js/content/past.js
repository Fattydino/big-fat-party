/* History: kings, battles, dates, famous people, the ancient world. */
(() => {
  // name | house | start | known for | tier
  Bank.table('monarch', 'who house start fame tier', `William the Conqueror|Norman|1066|winning the Battle of Hastings|1
William II (Rufus)|Norman|1087|being shot by an arrow while hunting|3
Henry I|Norman|1100|supposedly dying after eating too many lampreys, a slimy eel-like fish|3
Richard the Lionheart|Plantagenet|1189|spending almost his whole reign off fighting crusades|2
King John|Plantagenet|1199|being forced to agree to Magna Carta|1
Edward I|Plantagenet|1272|the nickname "Longshanks" and hammering the Scots|2
Edward III|Plantagenet|1327|starting the Hundred Years' War|3
Richard II|Plantagenet|1377|facing the Peasants' Revolt as a teenager|3
Henry V|Lancaster|1413|winning the Battle of Agincourt|2
Richard III|York|1483|being found under a car park in Leicester|1
Henry VII|Tudor|1485|ending the Wars of the Roses|2
Henry VIII|Tudor|1509|having six wives|1
Edward VI|Tudor|1547|becoming king at the age of nine|2
Mary I|Tudor|1553|the nickname "Bloody Mary"|1
Elizabeth I|Tudor|1558|being called the Virgin Queen|1
James I|Stuart|1603|surviving the Gunpowder Plot|1
Charles I|Stuart|1625|having his head chopped off|1
Charles II|Stuart|1660|bringing the monarchy back after Cromwell and partying a lot|2
Queen Anne|Stuart|1702|being the first monarch of Great Britain after the union with Scotland|3
George III|Hanover|1760|losing the American colonies and going "mad"|1
George IV|Hanover|1820|being enormously fat and building the Brighton Pavilion|2
Queen Victoria|Hanover|1837|saying "We are not amused" and ruling for 63 years|1
Edward VII|Saxe-Coburg and Gotha|1901|eating twelve-course dinners and following Queen Victoria|2
George V|Windsor|1910|changing the family name to Windsor|2
Edward VIII|Windsor|1936|giving up the throne to marry Wallis Simpson|1
George VI|Windsor|1936|having a stammer, as shown in The King's Speech|1
Elizabeth II|Windsor|1952|reigning longer than any other British monarch|1
Charles III|Windsor|2022|waiting over 70 years to be king|1`, [
    { t: 'hist', s: 'crown', d: 'tier', a: 'who', k: 'fame', loose: 1, q: ['Which monarch is known for {fame}?', 'Who is remembered for {fame}?'] },
    { t: 'hist', s: 'crown', d: 'tier', dd: 1, a: 'house', k: 'who', loose: 1, opts: ['Norman', 'Plantagenet', 'Tudor', 'Stuart', 'Hanover', 'Windsor'], need: 'plain', q: ['Which royal house did {who} belong to?'] },
    { t: 'hist', s: 'crown', d: 'tier', dd: 1, a: 'start', year: 30, q: ['What year did {who} take the throne?', 'When did the reign of {who} begin?'] }
  ]);
  Bank.table('house', 'who house tier', `William the Conqueror|Norman|2
Richard the Lionheart|Plantagenet|2
King John|Plantagenet|2
Henry VIII|Tudor|1
Elizabeth I|Tudor|1
Mary I|Tudor|1
Henry VII|Tudor|2
Charles I|Stuart|2
Charles II|Stuart|2
Queen Anne|Stuart|3
George III|Hanover|2
Queen Victoria|Hanover|3
George VI|Windsor|2
Elizabeth II|Windsor|1`, [{ t: 'hist', s: 'crown', d: 'tier', a: 'house', k: 'who', loose: 1, opts: ['Norman', 'Plantagenet', 'Tudor', 'Stuart', 'Hanover', 'Windsor'], q: ['Which royal house did {who} belong to?'] }]);
  Bank.table('wives', 'wife fate tier', `Catherine of Aragon|divorced first|1
Anne Boleyn|beheaded in 1536|1
Jane Seymour|died after having a baby|2
Anne of Cleves|divorced after six months|2
Catherine Howard|beheaded in 1542|2
Catherine Parr|survived him|1`, [{ t: 'hist', s: 'eng', d: 'tier', a: 'fate', k: 'wife', q: ['What happened to {wife}, wife of Henry VIII?'] }, { t: 'hist', s: 'eng', d: 'tier', dd: 1, a: 'wife', k: 'fate', q: ["Which of Henry VIII's wives {fate}?"], need: 'x' }]);

  // event | year | tier | sub | how far apart the wrong years are
  const EV = `The Battle of Hastings|1066|1|eng|40
Magna Carta was sealed|1215|2|eng|40
The Black Death reached England|1348|2|eng|40
The Peasants' Revolt|1381|3|eng|30
The Battle of Agincourt|1415|3|war|30
The Battle of Bosworth|1485|3|war|30
Columbus reached the Americas|1492|1|world|25
The Mary Rose sank|1545|3|eng|25
The Spanish Armada was defeated|1588|2|war|25
The Gunpowder Plot|1605|1|eng|25
The Mayflower sailed to America|1620|2|world|25
The English Civil War began|1642|2|war|25
The Great Plague of London|1665|2|eng|20
The Great Fire of London|1666|1|eng|20
England and Scotland joined to make Great Britain|1707|2|eng|20
The American Declaration of Independence|1776|1|world|15
The French Revolution began|1789|1|world|15
The Battle of Trafalgar|1805|1|war|12
The Battle of Waterloo|1815|1|war|12
Queen Victoria became queen|1837|2|crown|12
The first postage stamp, the Penny Black|1840|3|eng|12
The Great Exhibition in Crystal Palace|1851|3|eng|10
Darwin published On the Origin of Species|1859|3|world|10
The American Civil War ended|1865|2|war|10
The first Tube train ran in London|1863|3|eng|10
The first telephone call|1876|2|world|10
The first FA Cup final|1872|3|eng|10
The Eiffel Tower opened|1889|2|world|10
The first modern Olympic Games|1896|2|world|8
The Wright brothers' first flight|1903|2|world|7
The Titanic sank|1912|1|world|6
The First World War began|1914|1|war|6
The First World War ended|1918|1|war|6
The Russian Revolution|1917|2|world|6
Some women in Britain first got the vote|1918|2|eng|6
All women in Britain got the vote on the same terms as men|1928|3|eng|6
Tutankhamun's tomb was discovered|1922|2|old|6
The BBC was founded|1922|2|eng|6
Penicillin was discovered|1928|2|world|6
The Wall Street Crash|1929|2|world|6
The Second World War began|1939|1|war|5
The Battle of Britain|1940|2|war|5
Pearl Harbor was attacked|1941|2|war|5
D-Day|1944|1|war|5
The Second World War ended|1945|1|war|5
India became independent from Britain|1947|2|world|5
The NHS was founded|1948|2|eng|5
Queen Elizabeth II was crowned|1953|2|crown|5
Everest was climbed for the first time|1953|2|world|5
Sputnik, the first satellite, was launched|1957|3|world|5
The first human went into space|1961|2|world|5
The Berlin Wall went up|1961|2|world|5
President Kennedy was assassinated|1963|1|world|5
England won the World Cup|1966|1|eng|5
The first Moon landing|1969|1|world|5
Britain switched to decimal money|1971|3|eng|5
The Watergate scandal ended with Nixon resigning|1974|3|world|5
Margaret Thatcher became Prime Minister|1979|1|eng|5
Charles and Diana got married|1981|2|crown|5
The Falklands War|1982|2|war|5
The Chernobyl disaster|1986|2|world|5
The Berlin Wall came down|1989|1|world|5
Nelson Mandela was freed from prison|1990|2|world|5
The Channel Tunnel opened|1994|2|eng|5
Dolly the sheep was cloned|1996|3|world|5
Princess Diana died|1997|1|eng|5
Hong Kong was handed back to China|1997|3|world|5
The September 11 attacks|2001|1|world|4
The Euro coins and notes arrived|2002|3|world|4
The London Olympics|2012|1|eng|4
The Brexit vote|2016|1|eng|4
Barack Obama became US President|2009|2|world|4
Facebook was launched|2004|2|world|4
The first iPhone went on sale|2007|2|world|4
YouTube was launched|2005|2|world|4
Prince William married Kate Middleton|2011|2|crown|4
Prince Harry married Meghan Markle|2018|2|crown|3
The first Covid lockdown in the UK|2020|1|eng|3
Queen Elizabeth II died|2022|1|crown|3
King Charles III was crowned|2023|2|crown|3
The Fall of the Western Roman Empire|476|3|old|60
The Romans invaded Britain for good|43|3|old|50
Mount Vesuvius buried Pompeii|79|2|old|50
The Vikings raided Lindisfarne|793|3|eng|50
Constantinople fell to the Ottomans|1453|3|world|30
The printing press arrived in Europe with Gutenberg, roughly|1440|3|world|40
Slavery was abolished across most of the British Empire|1833|3|world|12
The Battle of the Somme|1916|2|war|6
The Battle of Stalingrad ended|1943|3|war|5
The Vietnam War ended|1975|3|war|5
The first Gulf War|1991|3|war|5
The first heart transplant|1967|3|world|5
The first test-tube baby was born|1978|3|world|5
Concorde made its final flight|2003|3|world|4`;
  for (const l of EV.split('\n')) { const [e, y, d, s, st] = l.split('|'); Bank.table('ev' + e.slice(0, 26), 'e year', e + '|' + y, [{ t: 'hist', s: s === 'eng' || s === 'war' || s === 'crown' || s === 'old' ? s : 'world', d: Math.min(3, +d + (y < 1800 && d > 1 ? 1 : 0)), a: 'year', year: +st, q: /^(The (Great Fire|Great Plague|Battle|Peasants|Gunpowder|Russian|Falklands|Chernobyl|London Olympics|Brexit|first Covid|September|Wall|first Moon|American Dec|Fall|Great Exh|first FA|first modern|Wright|first tel)|D-Day)/.test(e) ? ['What year was ' + e.replace(/^The /, 'the ') + '?'] : ['What year was it when ' + e.replace(/^(The|All|Some) /, x => x.toLowerCase()) + '?'] }, { t: 'hist', s: 'when', d: Math.min(3, +d + 1), a: 'year', year: +st, q: ['Pick the year: ' + e + '.'], need: 'nope' }]); }
  // the same dates the other way round
  Bank.table('evwhat', 'e year age tier', EV.split('\n').map(l => { const p = l.split('|'); return `${p[0]}|${p[1]}|${p[1] < 1000 ? 'a' : p[1] < 1700 ? 'b' : p[1] < 1900 ? 'c' : p[1] < 1960 ? 'd' : 'e'}|${p[2]}`; }).join('\n'), [{ t: 'hist', s: 'when', d: 'tier', a: 'e', k: 'year', near: 'age', q: ['Which of these happened in {year}?', 'It is {year}. What just happened?'] }]);
  Bank.most('evfirst', { t: 'hist', s: 'when', d: 2, q: 'Which of these happened most recently?', low: 'Which of these happened first?', gap: 1.0015 }, `The Great Pyramid of Giza was built|-2560
Stonehenge was started|-3000
Julius Caesar was murdered|-44
Pompeii was buried by a volcano|79
The Battle of Hastings|1066
Magna Carta|1215
Columbus reached the Americas|1492
The Spanish Armada|1588
The Gunpowder Plot|1605
The Great Fire of London|1666
American Independence|1776
The French Revolution|1789
The Battle of Waterloo|1815
The first telephone|1876
The Eiffel Tower opened|1889
The first powered flight|1903
The Titanic sank|1912
The First World War ended|1918
The Second World War ended|1945
Everest was first climbed|1953
England won the World Cup|1966
The first Moon landing|1969
The Berlin Wall came down|1989
The London Olympics|2012
The first iPhone|2007`.split('\n').filter(l => +l.split('|')[1] > 0).join('\n'));

  // battle | war | who won | tier
  Bank.table('battle', 'fight war win tier', `Hastings|the Norman Conquest|The Normans|1
Agincourt|the Hundred Years' War|England|2
Crécy|the Hundred Years' War|England|3
Bannockburn|the Scottish Wars of Independence|Scotland|2
Stirling Bridge|the Scottish Wars of Independence|Scotland|3
Bosworth|the Wars of the Roses|Henry Tudor|2
Towton|the Wars of the Roses|The Yorkists|3
Naseby|the English Civil War|Parliament|2
Marston Moor|the English Civil War|Parliament|3
Trafalgar|the Napoleonic Wars|Britain|1
Waterloo|the Napoleonic Wars|Britain and Prussia|1
Balaclava|the Crimean War||3
Rorke's Drift|the Anglo-Zulu War|Britain|2
Gettysburg|the American Civil War|The Union|2
The Somme|the First World War||1
Ypres|the First World War||2
Verdun|the First World War|France|3
Gallipoli|the First World War|The Ottoman Empire|2
Jutland|the First World War||3
Dunkirk|the Second World War||1
El Alamein|the Second World War|Britain and its allies|2
Stalingrad|the Second World War|The Soviet Union|2
Midway|the Second World War|The United States|2
Iwo Jima|the Second World War|The United States|2
The Bulge|the Second World War|The Allies|2
Goose Green|the Falklands War|Britain|3
Thermopylae|the Greco-Persian Wars|Persia|3
Culloden|the Jacobite Rising|The government army|3
Yorktown|the American War of Independence|America and France|3
Bunker Hill|the American War of Independence||3
Little Bighorn|the Great Sioux War|The Lakota and their allies|2`, [
    { t: 'hist', s: 'war', d: 'tier', a: 'war', k: 'fight', low: 1, q: ['The Battle of {fight} was part of which war?', 'Which war had the Battle of {fight}?'] },
    { t: 'hist', s: 'war', d: 'tier', dd: 1, a: 'win', k: 'fight', low: 1, q: ['Who won the Battle of {fight}?'] }
  ]);

  // person | known for | country | tier
  Bank.table('person', 'who fame land tier job', `Florence Nightingale|nursing soldiers in the Crimean War|Britain|1|x
Mary Seacole|nursing in the Crimean War after coming from Jamaica|Jamaica|2|x
Isaac Newton|working out gravity|England|1|s
Albert Einstein|the theory of relativity|Germany|1|s
Marie Curie|discovering radium|Poland|1|s
Charles Darwin|the theory of evolution|England|1|s
Galileo Galilei|pointing a telescope at Jupiter's moons|Italy|2|s
Alexander Fleming|discovering penicillin|Scotland|1|s
Edward Jenner|the first vaccine|England|2|s
Stephen Hawking|black holes and A Brief History of Time|England|1|s
Rosalind Franklin|taking the photo that helped reveal DNA's shape|England|3|s
Alan Turing|cracking the Enigma code|England|1|s
Ada Lovelace|writing the first computer program|England|2|s
Rosa Parks|refusing to give up her seat on a bus|United States|1|l
Martin Luther King Jr.|the "I have a dream" speech|United States|1|l
Nelson Mandela|ending apartheid after 27 years in prison|South Africa|1|l
Mahatma Gandhi|leading India to independence peacefully|India|1|l
Emmeline Pankhurst|leading the suffragettes|England|1|l
Emily Davison|being hit by the King's horse at the Derby|England|2|l
Winston Churchill|leading Britain through the Second World War|Britain|1|l
Margaret Thatcher|being Britain's first female Prime Minister|Britain|1|l
Abraham Lincoln|ending slavery in the USA and a very tall hat|United States|1|l
George Washington|being the first US President|United States|1|l
John F. Kennedy|being shot in Dallas in 1963|United States|1|l
Napoleon Bonaparte|conquering much of Europe and losing at Waterloo|France|1|m
Horatio Nelson|winning at Trafalgar with one arm|England|1|m
The Duke of Wellington|beating Napoleon and having boots named after him|Britain|2|m
Joan of Arc|leading French armies as a teenager|France|1|m
Genghis Khan|building the Mongol Empire|Mongolia|1|m
Attila|leading the Huns|the Hunnic Empire|2|m
Alexander the Great|conquering an empire before he was 33|Macedon|2|m
Hannibal|crossing the Alps with elephants|Carthage|2|m
Boudicca|leading a revolt against the Romans in Britain|the Iceni|1|m
Julius Caesar|being stabbed on the Ides of March|Rome|1|m
Cleopatra|being the last queen of ancient Egypt|Egypt|1|m
Tutankhamun|being a boy pharaoh with a golden mask|Egypt|1|m
Spartacus|leading a slave revolt against Rome|Thrace|2|m
William Wallace|fighting the English in a Scottish rebellion|Scotland|1|m
Robert the Bruce|winning at Bannockburn, inspired by a spider in legend|Scotland|2|m
Oliver Cromwell|ruling England without a king|England|1|l
Guy Fawkes|trying to blow up Parliament|England|1|v
Dick Turpin|highway robbery|England|2|v
Al Capone|running crime in Chicago and being jailed over tax|United States|1|v
Blackbeard|being a pirate with a smoking beard|England|1|v
Francis Drake|sailing round the world and playing bowls|England|2|e
Walter Raleigh|laying his cloak over a puddle, says the legend|England|2|e
Christopher Columbus|reaching the Americas by accident|Italy|1|e
Marco Polo|travelling to China in the 1200s|Italy|2|e
Captain James Cook|mapping New Zealand and Australia's east coast|England|1|e
Captain Scott|reaching the South Pole second|England|2|e
Roald Amundsen|reaching the South Pole first|Norway|2|e
Ernest Shackleton|saving his whole crew after his ship was crushed by ice|Ireland|2|e
Edmund Hillary and Tenzing Norgay|climbing Everest first|New Zealand and Nepal|1|e
Neil Armstrong|walking on the Moon first|United States|1|e
Buzz Aldrin|walking on the Moon second|United States|1|e
Yuri Gagarin|being the first person in space|Russia|1|e
Valentina Tereshkova|being the first woman in space|Russia|2|e
Tim Peake|living on the International Space Station and running a marathon there|England|2|e
Amelia Earhart|flying solo across the Atlantic and then vanishing|United States|1|e
Amy Johnson|flying solo from England to Australia|England|3|e
The Wright brothers|making the first powered aeroplane flight|United States|1|i
Alexander Graham Bell|the telephone|Scotland|1|i
Thomas Edison|the light bulb you could actually sell|United States|1|i
Isambard Kingdom Brunel|railways, bridges and a very tall hat|England|1|i
James Watt|making steam engines much better|Scotland|2|i
George Stephenson|building the Rocket steam train|England|2|i
Tim Berners-Lee|inventing the World Wide Web|England|1|i
John Logie Baird|showing off the first working television|Scotland|1|i
Louis Braille|a way of reading with your fingertips|France|1|i
Johannes Gutenberg|bringing the printing press to Europe|Germany|2|i
Anne Frank|writing a diary while in hiding|the Netherlands|1|x
Marie Antoinette|supposedly saying "Let them eat cake"|France|1|x
Rasputin|being very, very hard to kill|Russia|1|x
Christopher Wren|designing St Paul's Cathedral|England|2|i
Samuel Pepys|keeping a diary of the Great Fire of London|England|2|x
Karl Marx|writing The Communist Manifesto|Germany|2|l
Harry Houdini|escaping from chains and boxes|Hungary|1|x
Lady Godiva|riding through Coventry with no clothes on, says the legend|England|2|x
Henry Ford|making cars on a moving assembly line|United States|1|i
Edith Cavell|being a nurse shot for helping soldiers escape|England|3|x
Grace Darling|rowing out to rescue shipwrecked sailors|England|3|x
Sigmund Freud|founding psychoanalysis|Austria|2|s
Archimedes|shouting "Eureka!" in the bath|Greece|1|s
Pythagoras|a theorem about triangles|Greece|1|s
Louis Pasteur|proving that germs cause disease and treating milk with heat|France|2|s`, [
    { t: 'hist', s: 'who', d: 'tier', a: 'who', k: 'fame', near: 'job', loose: 1, q: ['Who is famous for {fame}?', 'Which person from history is known for {fame}?'] },
    { t: 'hist', s: 'who', d: 'tier', a: 'fame', k: 'who', near: 'job', loose: 1, q: ['What is {who} famous for?'], need: 'short' }
  ]);

  Bank.set('hist', 'eng', 1, 'one of Henry VIII\'s wives', 'Anne Boleyn, Jane Seymour, Catherine of Aragon, Anne of Cleves, Catherine Howard, Catherine Parr', 'Lady Jane Grey, Mary Queen of Scots, Nell Gwyn, Margaret Beaufort, Elizabeth Woodville, Lady Godiva');
  Bank.set('hist', 'crown', 2, '!names has belonged to a King of England', 'Edward, Henry, William, George, John, Stephen, Richard, Charles, James', 'Peter, David, Thomas, Simon, Philip the Great, Oliver, Robert, Arthur the Fat, Nigel');
  Bank.set('hist', 'old', 1, 'an ancient Egyptian thing', 'Pharaoh, Mummy, Sphinx, Hieroglyphics, Sarcophagus, Pyramid, Papyrus, Scarab', 'Gladiator, Longship, Samurai, Igloo, Totem pole, Drawbridge, Catapult, Toga');
  Bank.set('hist', 'world', 2, 'Which of these was a US President?//Which of these was never a US President?', 'Lincoln, Washington, Roosevelt, Kennedy, Reagan, Clinton, Obama, Jefferson, Nixon, Carter', 'Franklin, Rockefeller, Hamilton, Edison, Vanderbilt, Hemingway, Armstrong, Capone, Custer');
  Bank.set('hist', 'eng', 2, 'Which of these people has been Prime Minister of the UK?//Which of these people has NEVER been Prime Minister of the UK?', 'Tony Blair, David Cameron, Winston Churchill, Clement Attlee, Harold Wilson, John Major, Gordon Brown, Edward Heath, William Gladstone, Theresa May', 'Nigel Farage, Ed Miliband, Neil Kinnock, Nick Clegg, William Hague, Horatio Nelson, Boris Becker, Alan Sugar');
  Bank.set('hist', 'old', 2, 'one of the Seven Wonders of the Ancient World', 'The Great Pyramid of Giza, The Hanging Gardens of Babylon, The Colossus of Rhodes, The Lighthouse of Alexandria, The Temple of Artemis, The Statue of Zeus', 'Stonehenge, The Colosseum, Machu Picchu, The Great Wall of China, The Parthenon, The Taj Mahal, Petra');

  Bank.lines('hist', 'eng', `1|What did people throw their toilet buckets out of in old London?|The window|The chimney|The front door only|A cannon|They shouted "gardyloo!" first. Sometimes.
1|What was the Great Plague spread by?|Fleas on rats|Bad soup|Pigeons|Wet socks
1|Where did the Great Fire of London start?|A bakery|A pub|A palace|A candle shop|On Pudding Lane, of all places.
1|What street did the Great Fire of London start on?|Pudding Lane|Drury Lane|Baker Street|Fleet Street
1|What night do we remember Guy Fawkes?|5 November|31 October|1 April|25 December
2|How many barrels of gunpowder did Guy Fawkes guard?|36|12|100|3
2|Which English king was so big in later life that he needed to be moved around by carrying chair?|Henry VIII|Henry V|Edward VI|Charles I|His waist reached about 52 inches. An inspiration.
2|What was Henry VIII's favourite warship called?|The Mary Rose|The Victory|The Golden Hind|The Belfast
2|What was the name of Nelson's ship at Trafalgar?|HMS Victory|HMS Belfast|HMS Beagle|The Mary Rose
2|What was the name of Darwin's ship?|HMS Beagle|HMS Victory|HMS Bounty|HMS Endeavour
2|What was Captain Cook's most famous ship?|HMS Endeavour|HMS Beagle|HMS Bounty|HMS Victory
2|What did the Romans build to keep out the northern tribes?|Hadrian's Wall|Offa's Dyke|The M25|The Tower of London
2|What did the Romans call London?|Londinium|Eboracum|Camelot|Aquae Sulis
2|What did the Romans call York?|Eboracum|Londinium|Deva|Mamucium
2|Which tapestry shows the Battle of Hastings?|The Bayeux Tapestry|The London Tapestry|The Norman Rug|The Hastings Quilt
2|How did King Harold supposedly die at Hastings?|An arrow in the eye|He drowned|He fell off his horse|Too much pie
1|What did William the Conqueror have made that listed everyone's land and pigs?|The Domesday Book|Magna Carta|The Yellow Pages|The Bayeux Tapestry
2|What do we call the police force Robert Peel started in 1829?|Bobbies|Beefeaters|Busbies|Bow ties|They were called Peelers too.
2|What did children do in Victorian chimneys?|Swept them|Slept in them|Hid sweets in them|Painted them
2|Which queen's husband Albert made Christmas trees popular in Britain?|Queen Victoria|Queen Anne|Elizabeth I|Mary I
2|Who was the serial killer who scared Victorian London in 1888?|Jack the Ripper|Sweeney Todd|Dick Turpin|Dr Crippen
2|Which city was the Peaky Blinders gang from?|Birmingham|Manchester|London|Leeds
2|What were people given in the war so everyone got a fair share of food?|Ration books|Lunch vouchers|Food stamps|Free school dinners
2|What finally came off the ration in February 1953, starting a stampede?|Sweets|Carrots|Toothpaste|Bananas
2|What did British people hide in during bombing raids?|Air raid shelters|Lighthouses|Bathtubs|Beer barrels
2|What was the name given to the German bombing of British cities?|The Blitz|The Bang|The Storm|The Siege
2|Where did top-secret codebreakers work in the Second World War?|Bletchley Park|Hyde Park|Buckingham Palace|Windsor Castle
2|Which wars were fought between the houses of York and Lancaster?|The Wars of the Roses|The Hundred Years' War|The Civil War|The Crusades
2|What were Oliver Cromwell's soldiers nicknamed because of their haircuts?|Roundheads|Skinheads|Cavaliers|Mullets
2|Who were the Cavaliers fighting for?|The King|Parliament|France|Themselves
2|What did Oliver Cromwell's government do to Christmas parties?|Banned them|Made them longer|Moved them to July|Paid for them
2|What was a "gong farmer" in Tudor times?|Someone who emptied toilets|Someone who rang bells|Someone who grew bananas|A drummer
2|What did rich Tudors use to show off at dinner?|Sugar|Broccoli|Tap water|Paper plates|Rotten black teeth became fashionable. People faked them.
3|What was the "South Sea Bubble"?|A financial crash|A giant whale|A fizzy drink|A weather disaster
3|How long did Lady Jane Grey reign?|Nine days|Nine months|Nine years|One day
2|Who burned the cakes, according to legend?|King Alfred|King Arthur|King John|Mary Berry
2|Which outlaw robbed the rich to give to the poor?|Robin Hood|Dick Turpin|Ned Kelly|Blackbeard
2|Who was Robin Hood's enemy?|The Sheriff of Nottingham|The Mayor of London|The Duke of York|The Earl of Sandwich
2|Why did the Earl of Sandwich supposedly order meat between two slices of bread?|So he could keep playing cards|Because he lost his plate|To win a bet|To hide it from his wife|A visionary.
2|Which famous ship was found off Portsmouth and raised in 1982?|The Mary Rose|The Titanic|The Cutty Sark|HMS Hood
2|Which London prison and palace has ravens living in it?|The Tower of London|Newgate|Buckingham Palace|The Clink
2|What will supposedly happen if the ravens leave the Tower?|The kingdom will fall|It will snow|The bells will ring|Nothing at all`);
  Bank.lines('hist', 'crown', `1|How many wives did Henry VIII have?|6|4|8|2
1|Which queen reigned for 70 years?|Elizabeth II|Victoria|Elizabeth I|Anne
1|Who was Elizabeth II's husband?|Prince Philip|Prince Albert|Prince Charles|Prince Andrew
1|What breed of dog did Elizabeth II adore?|Corgi|Poodle|Bulldog|Pug|She owned more than 30.
2|Who was Queen Victoria's husband?|Albert|Philip|George|Edward
2|How many children did Queen Victoria have?|9|4|2|13
2|Who was the mother of Elizabeth I?|Anne Boleyn|Jane Seymour|Catherine of Aragon|Mary Tudor
2|What was Elizabeth II's father called?|George VI|George V|Edward VIII|Charles II
2|Which royal house was named after a castle in 1917?|Windsor|Tudor|Stuart|Balmoral
2|Where are British monarchs crowned?|Westminster Abbey|St Paul's Cathedral|Windsor Castle|Buckingham Palace
2|Where is the main London home of the monarch?|Buckingham Palace|Kensington Palace|Hampton Court|Downing Street
2|What is the King's home in the Scottish Highlands?|Balmoral|Sandringham|Holyrood|Highgrove
2|Who comes first in line to the throne after King Charles III?|Prince William|Prince Harry|Prince George|Princess Anne
2|Which king had his tooth-rotting feasts with swan, peacock and porpoise?|Henry VIII|Edward VIII|George VI|William IV
2|Who was executed on the orders of Elizabeth I?|Mary, Queen of Scots|Anne Boleyn|Lady Jane Grey|Catherine Howard
3|Which king was called "the Unready"?|Æthelred|Alfred|Edmund|Harold
3|Which king and queen ruled England together from 1689?|William and Mary|Victoria and Albert|George and Charlotte|Philip and Mary
3|Which French king was called the Sun King?|Louis XIV|Louis XVI|Charles X|Henry IV
2|Which French queen lost her head in 1793?|Marie Antoinette|Josephine|Catherine de' Medici|Joan of Arc
2|What were Russian emperors called?|Tsars|Kaisers|Shahs|Sultans
2|What were German emperors called?|Kaisers|Tsars|Khans|Doges
2|Who was the last Tsar of Russia?|Nicholas II|Ivan the Terrible|Peter the Great|Alexander III
2|What were rulers of ancient Egypt called?|Pharaohs|Caesars|Moguls|Shoguns`);
  Bank.lines('hist', 'war', `1|Which country did Britain declare war on in September 1939?|Germany|Italy|Japan|Russia
1|Who was the leader of Nazi Germany?|Adolf Hitler|Joseph Stalin|Benito Mussolini|Kaiser Wilhelm
1|Who was Britain's Prime Minister for most of the Second World War?|Winston Churchill|Neville Chamberlain|Clement Attlee|Anthony Eden
2|Who was Prime Minister when the Second World War began?|Neville Chamberlain|Winston Churchill|Stanley Baldwin|David Lloyd George
2|Who led Italy in the Second World War?|Benito Mussolini|Giuseppe Garibaldi|Francisco Franco|Silvio Berlusconi
2|Whose assassination set off the First World War?|Archduke Franz Ferdinand|Tsar Nicholas II|Abraham Lincoln|Kaiser Wilhelm II
2|In which city was Archduke Franz Ferdinand shot?|Sarajevo|Vienna|Berlin|Belgrade
2|What did British and German soldiers famously play in the 1914 Christmas truce?|Football|Cricket|Chess|Rugby
2|What did soldiers live in on the Western Front?|Trenches|Tents|Castles|Submarines
2|Which plane was the star of the Battle of Britain, along with the Hurricane?|Spitfire|Lancaster|Concorde|Red Baron
2|What was the German air force called?|Luftwaffe|Wehrmacht|Blitzkrieg|Gestapo
2|In which part of France did the Allies land on D-Day?|Normandy|Brittany|Provence|Alsace
2|Which of these was NOT a D-Day beach?|Bondi|Omaha|Utah|Sword
2|What bird carried messages in both World Wars?|Pigeon|Parrot|Eagle|Owl
2|On which two cities were atomic bombs dropped in 1945?|Hiroshima and Nagasaki|Tokyo and Osaka|Kyoto and Kobe|Berlin and Dresden
2|How long did the Hundred Years' War last?|116 years|100 years|99 years|72 years
3|How long did the shortest war in history last?|About 40 minutes|About 3 days|About a week|About 5 hours|Britain against Zanzibar, 1896.
3|What did Australia go to war against in 1932, and lose?|Emus|Kangaroos|Rabbits|New Zealand|The Great Emu War. The birds were too quick.
2|Who fought in the Cold War?|The USA and the Soviet Union|Britain and Iceland|Canada and Norway|China and Japan
2|What did Britain and Iceland fight the "Cod Wars" about?|Fish|Chips|Ice|Boats
2|What do we wear in November to remember soldiers who died?|A poppy|A rose|A daisy|A thistle
2|What nickname did British soldiers have in the First World War?|Tommies|Bobbies|Jimmies|Limeys
2|What do you call a soldier on a horse?|Cavalry|Infantry|Artillery|Navy
2|What does a medieval trebuchet do?|Throws rocks|Digs tunnels|Shoots arrows|Boils oil`);
  Bank.lines('hist', 'old', `1|What did ancient Egyptians turn their dead kings into?|Mummies|Statues|Soup|Fossils
1|What did the ancient Egyptians build for their dead kings?|Pyramids|Castles|Igloos|Lighthouses
1|What animal did the ancient Egyptians treat as holy?|Cats|Pigs|Chickens|Hamsters
1|Who fought lions and each other in the Colosseum?|Gladiators|Vikings|Knights|Ninjas
2|What did the Romans use as a loo roll?|A sponge on a stick|Leaves|Paper|Their togas|And they shared it.
2|What language did the Romans speak?|Latin|Greek|Italian|Roman
2|What was a Roman hot-air heating system called?|Hypocaust|Aqueduct|Vomitorium|Forum
2|What did the Romans build to carry water?|Aqueducts|Pyramids|Canoes|Trebuchets
2|Who was Rome's first emperor?|Augustus|Julius Caesar|Nero|Caligula|Julius Caesar was never actually emperor.
2|Which Roman emperor supposedly played music while Rome burned?|Nero|Augustus|Hadrian|Claudius
2|Which Roman emperor supposedly wanted to make his horse a consul?|Caligula|Nero|Trajan|Titus
2|According to legend, which animal raised Romulus and Remus?|A wolf|A bear|A goat|A lion
2|Which Greek city was famous for its very tough warriors?|Sparta|Athens|Corinth|Troy
2|How did the Greeks sneak into Troy?|In a wooden horse|In a tunnel|Dressed as nuns|In baskets of bread
2|What did Greek athletes wear at the ancient Olympics?|Nothing at all|Togas|Leather shorts|Armour
2|What were Viking ships called?|Longships|Galleons|Triremes|Junks
2|Did real Vikings wear horns on their helmets?|No, that is a myth|Yes, always|Only the women|Only on Fridays
2|What do we call Egyptian picture writing?|Hieroglyphics|Cuneiform|Runes|Emoji
2|What stone helped people finally read Egyptian writing?|The Rosetta Stone|The Blarney Stone|The Sphinx Stone|The Rolling Stone
2|How did the Egyptians get the brain out of a mummy?|Through the nose with a hook|Through the ear|They cut the head off|They left it in
2|What did ancient Romans put on their food like we put ketchup?|Fermented fish sauce|Mustard|Chocolate|Honey mayo|It was called garum. It stank.
3|Which people built Machu Picchu?|The Incas|The Aztecs|The Maya|The Olmecs
3|Which people built Tenochtitlan, now Mexico City?|The Aztecs|The Incas|The Maya|The Spanish
3|Which empire did Cyrus the Great build?|Persian|Roman|Ottoman|Mongol
3|What did the Aztecs use as money?|Cocoa beans|Feathers|Seashells|Potatoes|Chocolate money. Actual chocolate money.
2|Which came first?|The Stone Age|The Iron Age|The Bronze Age|The Ice Cream Age
2|Which of these is the oldest?|Stonehenge|The Colosseum|The Tower of London|The Taj Mahal
3|Cleopatra lived closer in time to which of these?|The first Moon landing|The building of the Great Pyramid|The first Egyptian pharaoh|The Stone Age|By about 500 years!
2|What did Pompeii's people get buried under?|Volcanic ash|Snow|Sand|Mud
2|Which day is the "Ides of March"?|15 March|1 March|31 March|12 March
2|What were Japan's warriors called?|Samurai|Shoguns|Sumo|Ninjas`);
  Bank.lines('hist', 'world', `1|Who was the first person to walk on the Moon?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin|Michael Collins
1|What did the Titanic hit?|An iceberg|A rock|Another ship|A whale
1|Which country was split in two by the Berlin Wall?|Germany|France|Austria|Poland
2|Which country did the Titanic set off from?|England|Ireland|France|Scotland|From Southampton. It was built in Belfast.
2|Who was the first President of the United States?|George Washington|Abraham Lincoln|Thomas Jefferson|John Adams
2|Who was the 16th President of the United States?|Abraham Lincoln|George Washington|Theodore Roosevelt|Ulysses S. Grant
2|How many US Presidents have been assassinated?|4|1|2|7
2|What were George Washington's false teeth really made of?|Ivory and human teeth|Wood|Gold|Chalk
2|Which President was the tallest?|Abraham Lincoln|Donald Trump|Barack Obama|George Washington
3|Which US President supposedly got stuck in the bath?|William Howard Taft|Theodore Roosevelt|John Adams|Grover Cleveland|He weighed over 24 stone. One of our own.
2|What did protesters throw into the harbour in Boston in 1773?|Tea|Coffee|Sugar|Fish
2|What did the French use to chop off heads in the Revolution?|The guillotine|The axe|The sword|The cheese wire
2|Which building did the French Revolution begin by storming?|The Bastille|The Louvre|Versailles|Notre-Dame
2|What was the ship that took the Pilgrims to America?|The Mayflower|The Santa Maria|The Golden Hind|The Endeavour
2|Which prison held Nelson Mandela for 18 years?|Robben Island|Alcatraz|Devil's Island|Dartmoor
2|What was apartheid?|Racial segregation in South Africa|A type of ship|A Dutch painting style|A Russian dance
2|Which country gave women the vote first, in 1893?|New Zealand|Britain|France|United States
2|What was the Soviet Union's first dog in space called?|Laika|Belka|Rex|Strelka
3|What wall divided East and West from 1961 to 1989?|The Berlin Wall|The Iron Wall|Hadrian's Wall|The Moscow Wall
2|What was dug up in California in 1849 that made everyone rush there?|Gold|Oil|Diamonds|Dinosaurs
2|What nickname was given to the 1920s in America?|The Roaring Twenties|The Boring Twenties|The Golden Oldies|The Swinging Twenties
2|What was banned in the USA from 1920 to 1933?|Alcohol|Chocolate|Dancing|Smoking
2|Which ancient route brought silk from China to Europe?|The Silk Road|Route 66|The Spice Path|The Orient Express
2|Which country built a great wall to keep out invaders from the north?|China|India|Japan|Russia
2|Which disease killed around a third of Europe in the 1300s?|The Black Death|Smallpox|Cholera|Spanish flu
2|Which country has been split into North and South since the 1940s?|Korea|Japan|China|Thailand
3|What strange illness struck Strasbourg in 1518?|People couldn't stop dancing|People turned blue|People barked like dogs|People fell asleep for days
3|What did Boston get flooded with in 1919, killing 21 people?|Molasses|Beer|Milk|Soup|A giant wave of sticky treacle at 35 mph.
3|What flooded London streets in 1814 from a burst vat?|Beer|Gravy|Milk|Custard|The London Beer Flood.
2|Where did the potato come from before it came to Europe?|South America|Ireland|China|Russia
2|What did people in the past use to clean clothes that sounds disgusting?|Old wee|Fish heads|Mashed worms|Cow burps|Stale urine has ammonia in it.`);
  Bank.guess(`What year did the Titanic sink?|1912|1850|1960||1
What year did a human first walk on the Moon?|1969|1940|1990||1
What year was Queen Elizabeth II born?|1926|1890|1950||1
What year was the first powered aeroplane flight?|1903|1850|1945||1
What year did Britain get its first motorway, the Preston Bypass?|1958|1920|1990||1
What year was the first email sent?|1971|1950|2000||1
What year did the first McDonald's open?|1940|1900|1990||1
What year was sliced bread first sold?|1928|1800|1980||1|Everything since has been the greatest thing since this.
What year was the first text message sent?|1992|1970|2008||1|It said "Merry Christmas".
What year was the first ever YouTube video uploaded?|2005|1995|2014||1|A man at a zoo talking about elephants.
What year was the Tower of London started?|1078|800|1500||1`, true);
  Bank.guess(`How many years did Queen Elizabeth II reign?|70|40|90|years|1
How old was Tutankhamun when he became pharaoh?|9|3|40|years old|1|Eight or nine. Imagine him in charge of bedtime.
How many people died in the actual Great Fire of London, officially recorded?|6|0|500|people|1|The real number was probably much higher.
How big was Henry VIII's waist at his biggest, in inches?|52|30|80|inches|1
How many days did it take Magellan's ship to sail round the world first?|1082|100|2500|days|5
How long did the first aeroplane flight last?|12|3|120|seconds|1
How many people were on board the Titanic?|2224|500|5000|people|10
About how many blocks is the Great Pyramid of Giza made of?|2300000|100000|6000000|blocks|50000
How long was the Titanic?|269|80|500|metres|1`);
})();
