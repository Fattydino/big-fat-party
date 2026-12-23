/* Football, other sport, video games, toys, cars and planes. */
(() => {
  // ---- football ---------------------------------------------------------------------------------
  Bank.table('club', 'club ground nick city tier also', `Manchester United|Old Trafford|The Red Devils|Manchester|1|The Reds
Manchester City|The Etihad Stadium|The Citizens|Manchester|1|The Sky Blues;The Blues
Liverpool|Anfield|The Reds|Liverpool|1
Everton|Hill Dickinson Stadium|The Toffees|Liverpool|2|The Blues
Arsenal|The Emirates Stadium|The Gunners|London|1
Chelsea|Stamford Bridge|The Blues|London|1
Tottenham Hotspur|Tottenham Hotspur Stadium|Spurs|London|1
West Ham United|The London Stadium|The Hammers|London|1
Crystal Palace|Selhurst Park|The Eagles|London|1
Fulham|Craven Cottage|The Cottagers|London|2|The Whites
Brentford|Gtech Community Stadium|The Bees|London|2
Millwall|The Den|The Lions|London|2
Charlton Athletic|The Valley|The Addicks|London|3
Queens Park Rangers|Loftus Road|The Hoops|London|2
Newcastle United|St James' Park|The Magpies|Newcastle|1
Sunderland|The Stadium of Light|The Black Cats|Sunderland|2
Middlesbrough|The Riverside Stadium|Boro|Middlesbrough|2
Leeds United|Elland Road|The Whites|Leeds|1
Aston Villa|Villa Park|The Villans|Birmingham|1
Birmingham City|St Andrew's|The Blues|Birmingham|2
West Bromwich Albion|The Hawthorns|The Baggies|West Bromwich|2
Wolverhampton Wanderers|Molineux|Wolves|Wolverhampton|1|The Wanderers
Leicester City|King Power Stadium|The Foxes|Leicester|1
Nottingham Forest|The City Ground|The Tricky Trees|Nottingham|1|The Reds
Notts County|Meadow Lane|The Magpies|Nottingham|3
Derby County|Pride Park|The Rams|Derby|2
Stoke City|bet365 Stadium|The Potters|Stoke-on-Trent|2
Southampton|St Mary's Stadium|The Saints|Southampton|1
Portsmouth|Fratton Park|Pompey|Portsmouth|2|The Blues
Brighton & Hove Albion|The Amex Stadium|The Seagulls|Brighton|1
Bournemouth|Vitality Stadium|The Cherries|Bournemouth|2
Norwich City|Carrow Road|The Canaries|Norwich|1
Ipswich Town|Portman Road|The Tractor Boys|Ipswich|2|The Blues
Sheffield United|Bramall Lane|The Blades|Sheffield|2
Sheffield Wednesday|Hillsborough|The Owls|Sheffield|2
Burnley|Turf Moor|The Clarets|Burnley|2
Blackburn Rovers|Ewood Park|Rovers|Blackburn|2
Blackpool|Bloomfield Road|The Seasiders|Blackpool|3
Preston North End|Deepdale|The Lilywhites|Preston|3|The Whites
Huddersfield Town||The Terriers|Huddersfield|3
Hull City|MKM Stadium|The Tigers|Hull|3
Coventry City|Coventry Building Society Arena|The Sky Blues|Coventry|3
Luton Town|Kenilworth Road|The Hatters|Luton|3
Watford|Vicarage Road|The Hornets|Watford|2
Reading||The Royals|Reading|3
Swansea City|Swansea.com Stadium|The Swans|Swansea|2|The Whites
Cardiff City|Cardiff City Stadium|The Bluebirds|Cardiff|2
Wrexham|The Racecourse Ground|The Red Dragons|Wrexham|1
Celtic|Celtic Park|The Bhoys|Glasgow|1
Rangers|Ibrox|The Gers|Glasgow|1|The Blues
Hearts|Tynecastle|The Jambos|Edinburgh|3
Hibernian|Easter Road|Hibs|Edinburgh|3
Aberdeen|Pittodrie|The Dons|Aberdeen|3|The Reds
Shrewsbury Town||The Shrews|Shrewsbury|3
Grimsby Town|Blundell Park|The Mariners||3
Forest Green Rovers|The New Lawn|The Green|Nailsworth|3
Real Madrid|The Santiago Bernabéu|Los Blancos|Madrid|1
Barcelona|Camp Nou|Blaugrana|Barcelona|1
Atlético Madrid|The Metropolitano|Los Colchoneros|Madrid|3
Bayern Munich|The Allianz Arena|Die Roten|Munich|1
Borussia Dortmund|Signal Iduna Park|Die Schwarzgelben|Dortmund|2
Juventus|Allianz Stadium|The Old Lady|Turin|2
AC Milan|The San Siro|The Rossoneri|Milan|1
Napoli|Stadio Diego Armando Maradona|Gli Azzurri|Naples|2
Paris Saint-Germain|Parc des Princes|Les Parisiens|Paris|1
Ajax|The Johan Cruyff Arena|The Sons of the Gods|Amsterdam|2
Benfica|Estádio da Luz|The Eagles|Lisbon|2
Porto|Estádio do Dragão|The Dragons|Porto|2
Galatasaray|Rams Park|Cimbom|Istanbul|3`, [
    { t: 'foot', s: 'club', d: 'tier', a: 'ground', k: 'club', q: ['Where do {club} play their home games?', 'What is the home ground of {club}?'] },
    { t: 'foot', s: 'club', d: 'tier', a: 'club', k: 'ground', q: ['Which club plays at {ground}?'] },
    { t: 'foot', s: 'club', d: 'tier', a: 'nick', k: 'club', q: ['What is the nickname of {club}?'] },
    { t: 'foot', s: 'club', d: 'tier', dd: 1, a: 'club', k: 'nick', q: ['Which club is nicknamed "{nick}"?'] },
    { t: 'foot', s: 'club', d: 'tier', a: 'city', k: 'club', q: ['Which city or town are {club} from?'] }
  ]);
  Bank.table('footballer', 'who land pos tier', `Lionel Messi|Argentina|x|1
Diego Maradona|Argentina|x|1
Cristiano Ronaldo|Portugal|x|1
Eusébio|Portugal|x|3
Pelé|Brazil|x|1
Neymar|Brazil|x|1
Ronaldinho|Brazil|x|1
Vinícius Júnior|Brazil|x|2
Kylian Mbappé|France|x|1
Zinedine Zidane|France|x|1
Thierry Henry|France|x|1
Eric Cantona|France|x|1
Paul Pogba|France|x|1
N'Golo Kanté|France|x|2
Ousmane Dembélé|France|x|2
Harry Kane|England|x|1
David Beckham|England|x|1
Wayne Rooney|England|x|1
Jude Bellingham|England|x|1
Bukayo Saka|England|x|1
Declan Rice|England|x|1
Alan Shearer|England|x|1
Gary Lineker|England|x|1
Peter Crouch|England|x|1
Leah Williamson|England|x|1
Gareth Bale|Wales|x|1
Ryan Giggs|Wales|x|1
Aaron Ramsey|Wales|x|2
Andy Robertson|Scotland|x|1
Scott McTominay|Scotland|x|1
Kenny Dalglish|Scotland|x|2
George Best|Northern Ireland|x|1
Roy Keane|Republic of Ireland|x|1
Robbie Keane|Republic of Ireland|x|2
Mohamed Salah|Egypt|x|1
Sadio Mané|Senegal|x|1
Didier Drogba|Ivory Coast|x|1
Yaya Touré|Ivory Coast|x|2
Samuel Eto'o|Cameroon|x|2
Jay-Jay Okocha|Nigeria|x|2
Victor Osimhen|Nigeria|x|2
George Weah|Liberia|x|3
Riyad Mahrez|Algeria|x|2
Achraf Hakimi|Morocco|x|2
Son Heung-min|South Korea|x|1
Park Ji-sung|South Korea|x|2
Erling Haaland|Norway|x|1
Martin Ødegaard|Norway|x|1
Ole Gunnar Solskjær|Norway|x|2
Zlatan Ibrahimović|Sweden|x|1
Alexander Isak|Sweden|x|2
Peter Schmeichel|Denmark|x|2
Christian Eriksen|Denmark|x|1
Robert Lewandowski|Poland|x|1
Luka Modrić|Croatia|x|1
Kevin De Bruyne|Belgium|x|1
Eden Hazard|Belgium|x|1
Romelu Lukaku|Belgium|x|1
Virgil van Dijk|Netherlands|x|1
Johan Cruyff|Netherlands|x|2
Dennis Bergkamp|Netherlands|x|2
Arjen Robben|Netherlands|x|2
Franz Beckenbauer|Germany|x|2
Manuel Neuer|Germany|x|1
Jürgen Klinsmann|Germany|x|2
Florian Wirtz|Germany|x|2
Andrés Iniesta|Spain|x|1
Sergio Ramos|Spain|x|1
Lamine Yamal|Spain|x|1
Rodri|Spain|x|1
Paolo Maldini|Italy|x|2
Andrea Pirlo|Italy|x|2
Gianluigi Buffon|Italy|x|1
Luis Suárez|Uruguay|x|1
Darwin Núñez|Uruguay|x|2
Moisés Caicedo|Ecuador|x|2
Alexis Sánchez|Chile|x|2
James Rodríguez|Colombia|x|2
Luis Díaz|Colombia|x|2
Christian Pulisic|United States|x|2
Keylor Navas|Costa Rica|x|3
Khvicha Kvaratskhelia|Georgia|x|3
Viktor Gyökeres|Sweden|x|2
Dwight Yorke|Trinidad and Tobago|x|3`, [
    { t: 'foot', s: 'star', d: 'tier', a: 'land', k: 'who', q: ['Which country did or does {who} play for?', 'What nationality is the footballer {who}? Pick the country.'].slice(0, 1) },
    { t: 'foot', s: 'star', d: 'tier', a: 'who', k: 'land', q: ['Which of these footballers has played for {land}?'] }
  ]);
  Bank.table('worldcup', 'year winner host tier', `1930|Uruguay|Uruguay|3
1934|Italy|Italy|3
1950|Uruguay|Brazil|3
1954|West Germany|Switzerland|3
1958|Brazil|Sweden|3
1962|Brazil|Chile|3
1966|England|England|1
1970|Brazil|Mexico|2
1974|West Germany|West Germany|3
1978|Argentina|Argentina|3
1982|Italy|Spain|3
1986|Argentina|Mexico|2
1990|West Germany|Italy|2
1994|Brazil|United States|2
1998|France|France|1
2002|Brazil|South Korea and Japan|1
2006|Italy|Germany|1
2010|Spain|South Africa|1
2014|Germany|Brazil|1
2018|France|Russia|1
2022|Argentina|Qatar|1`, [
    { t: 'foot', s: 'cup', d: 'tier', dd: 1, a: 'winner', k: 'year', q: ["Who won the men's World Cup in {year}?"] },
    { t: 'foot', s: 'cup', d: 'tier', dd: 1, a: 'host', k: 'year', q: ["Where was the men's World Cup held in {year}?"] },
    { t: 'foot', s: 'cup', d: 'tier', dd: 1, a: 'year', k: 'host', year: 4, q: ["What year did {host} host the men's World Cup?"], need: 'once' }
  ]);
  Bank.set('foot', 'cup', 2, "!countries has won the men's World Cup", 'Brazil, Germany, Italy, Argentina, France, Uruguay, England, Spain', 'Russia, Hungary, Greece, Chile, Nigeria, Cameroon, China, India, Peru, Wales');
  Bank.set('foot', 'club', 2, 'Which of these clubs has won the Premier League?//Which of these clubs has NEVER won the Premier League?', 'Manchester United, Manchester City, Liverpool, Arsenal, Chelsea, Blackburn Rovers, Leicester City', 'Tottenham Hotspur, Newcastle United, Everton, Aston Villa, Leeds United, West Ham United, Nottingham Forest, Southampton');
  Bank.set('foot', 'mix', 1, 'a real position in football', 'Goalkeeper, Striker, Left back, Winger, Centre back, Sweeper, False nine', 'Fly-half, Shortstop, Silly mid-off, Prop, Quarterback, Point guard, Hooker, Wicketkeeper');
  Bank.lines('foot', 'mix', `1|How many players does each football team start with?|11|10|12|15
1|How long is a football match, without extra time?|90 minutes|80 minutes|60 minutes|100 minutes
1|What colour card gets you sent off?|Red|Yellow|Blue|Green
1|What do you call three goals by one player?|A hat-trick|A treble top|A triple|A turkey
1|Which player is allowed to use their hands?|The goalkeeper|The captain|The striker|The referee's friend
1|How far is the penalty spot from the goal?|12 yards|10 yards|18 yards|6 yards
2|What does VAR stand for?|Video assistant referee|Very angry referee|Virtual action replay|Video action review
2|Which player is famous for the "Hand of God" goal?|Diego Maradona|Pelé|Thierry Henry|Luis Suárez
2|Who scored a hat-trick in the 1966 World Cup final?|Geoff Hurst|Bobby Charlton|Bobby Moore|Jimmy Greaves
2|Who was England's captain in the 1966 World Cup final?|Bobby Moore|Geoff Hurst|Gordon Banks|Bobby Charlton
2|Who has scored the most goals ever for the England men's team?|Harry Kane|Wayne Rooney|Bobby Charlton|Gary Lineker
2|Who is the Premier League's record goalscorer?|Alan Shearer|Harry Kane|Wayne Rooney|Sergio Agüero|260 goals.
2|Who won the Premier League without losing a match in 2003-04?|Arsenal|Manchester United|Chelsea|Liverpool|"The Invincibles".
2|Who shocked everyone by winning the Premier League in 2016 at 5,000 to 1?|Leicester City|Southampton|West Ham United|Burnley
2|Whose last-minute goal won Manchester City the title in 2012?|Sergio Agüero|Carlos Tevez|Mario Balotelli|Edin Džeko
2|Which player kicked a fan "kung-fu" style in 1995?|Eric Cantona|Roy Keane|Vinnie Jones|Paul Gascoigne
2|Which player bit an opponent at the 2014 World Cup?|Luis Suárez|Diego Costa|Pepe|Sergio Ramos|He'd skipped lunch.
2|Who headbutted an opponent in the 2006 World Cup final?|Zinedine Zidane|Cristiano Ronaldo|Marco Materazzi|Thierry Henry
2|Which manager led Manchester United for 26 years?|Sir Alex Ferguson|Matt Busby|José Mourinho|Louis van Gaal
2|Which manager called himself "The Special One"?|José Mourinho|Pep Guardiola|Jürgen Klopp|Arsène Wenger
2|Which England manager wore a famous waistcoat in 2018?|Gareth Southgate|Roy Hodgson|Sven-Göran Eriksson|Sam Allardyce
2|Which football manager is known as "Big Sam"?|Sam Allardyce|Sam Fender|Sam Smith|Sam Kerr
2|Which team won the Women's Euros in 2022 and 2025?|England|Germany|Spain|France
2|What is the England women's team nicknamed?|The Lionesses|The Roses|The Three Tigers|The Queens
2|Which football trophy has big ears?|The Champions League|The FA Cup|The World Cup|The League Cup
2|Which club has won the Champions League the most times?|Real Madrid|AC Milan|Liverpool|Bayern Munich
2|What animal is on the England football badge?|Lions|Eagles|Unicorns|Bears
2|What song says "Football's coming home"?|Three Lions|World in Motion|Vindaloo|Sweet Caroline
2|What was stolen in 1966 and found by a dog called Pickles?|The World Cup trophy|The FA Cup|The match ball|The England team bus
2|Which animal "predicted" World Cup results in 2010?|Paul the Octopus|Gary the Goat|Nelson the Elephant|Pickles the Dog
2|Which goalkeeper was filmed eating a pie on the bench in a 2017 FA Cup match?|Wayne Shaw of Sutton United|Joe Hart|Peter Schmeichel|Jordan Pickford|He was playing Arsenal in the FA Cup, and weighed 23 stone. A hero.
2|Which chant do people sing at a large goalkeeper?|Who ate all the pies?|You'll Never Walk Alone|Blue Moon|Three Lions
2|What is Liverpool's famous song?|You'll Never Walk Alone|Blue Moon|I'm Forever Blowing Bubbles|Glory Glory Man United
2|What song do West Ham fans sing?|I'm Forever Blowing Bubbles|Blue Moon|You'll Never Walk Alone|Delilah
2|What song do Manchester City fans sing?|Blue Moon|Glory Glory|Sweet Caroline|Marching On Together
2|Which two actors bought Wrexham football club?|Ryan Reynolds and Rob Mac|Brad Pitt and Tom Cruise|Hugh Jackman and Ryan Reynolds|Matt Damon and Ben Affleck|Rob was called Rob McElhenney at the time.
2|What does FIFA run?|World football|World rugby|The Olympics|Formula 1
2|How many teams are in the Premier League?|20|18|22|24
2|How many teams get relegated from the Premier League each season?|3|2|4|1
3|Who won the first Premier League title in 1993?|Manchester United|Leeds United|Arsenal|Blackburn Rovers
3|Which English club was the first to win the European Cup, in 1968?|Manchester United|Liverpool|Aston Villa|Nottingham Forest
3|Which Scottish club won the European Cup in 1967?|Celtic|Rangers|Aberdeen|Hibernian
3|Which country won the first ever Euros in 1960?|Soviet Union|Spain|France|Italy
3|Who scored the fastest Premier League goal, after 7.69 seconds?|Shane Long|Alan Shearer|Ledley King|Christian Eriksen
3|Who saved Pelé's header in 1970 with the "save of the century"?|Gordon Banks|Peter Shilton|Lev Yashin|David Seaman
3|Which goalkeeper did the "scorpion kick" at Wembley?|René Higuita|Jorge Campos|Bruce Grobbelaar|Fabien Barthez
3|Which three countries hosted the 2026 World Cup?|USA, Canada and Mexico|USA, Brazil and Argentina|Spain, Portugal and Morocco|Canada, USA and Cuba`);

  // ---- other sport ------------------------------------------------------------------------------------
  Bank.table('f1champ', 'who land tier also', `Lewis Hamilton|Britain|1
Max Verstappen|Netherlands|1
Michael Schumacher|Germany|1
Sebastian Vettel|Germany|1
Lando Norris|Britain|1
Fernando Alonso|Spain|1
Kimi Räikkönen|Finland|2
Nico Rosberg|Germany|2
Jenson Button|Britain|1
Ayrton Senna|Brazil|1
Alain Prost|France|2
Nigel Mansell|Britain|2
Damon Hill|Britain|2
Niki Lauda|Austria|2
James Hunt|Britain|2
Mika Häkkinen|Finland|3
Jacques Villeneuve|Canada|3
Jackie Stewart|Britain|3
Nelson Piquet|Brazil|3
Juan Manuel Fangio|Argentina|3
Emerson Fittipaldi|Brazil|3
Mario Andretti|United States|3`, [{ t: 'sport', s: 'f1', d: 'tier', a: 'land', k: 'who', q: ['Which country does Formula 1 champion {who} race for or come from?'] }, { t: 'sport', s: 'f1', d: 'tier', a: 'who', k: 'land', q: ['Which of these Formula 1 champions is from {land}?'] }]);
  Bank.table('circuit', 'track land tier', `Silverstone|Britain|1
Monza|Italy|1
Imola|Italy|2
Monte Carlo|Monaco|1
Spa-Francorchamps|Belgium|1
Suzuka|Japan|1
Interlagos|Brazil|2
Zandvoort|Netherlands|2
Red Bull Ring|Austria|2
Hungaroring|Hungary|1
Yas Marina|Abu Dhabi|2
Albert Park|Australia|2
Marina Bay|Singapore|2
Circuit of the Americas|United States|2
Gilles Villeneuve|Canada|3
Losail|Qatar|3
Jeddah Corniche|Saudi Arabia|2
Nürburgring|Germany|2
Baku City Circuit|Azerbaijan|2`, [{ t: 'sport', s: 'f1', d: 'tier', a: 'land', k: 'track', q: ['Where is the {track} racing circuit?', 'Formula 1 cars race at {track}. Where is that?'] }]);
  Bank.set('sport', 'f1', 1, 'Which of these teams has raced in Formula 1?//Which of these has never been a Formula 1 team?', 'Ferrari, McLaren, Mercedes, Williams, Red Bull, Alpine, Haas, Aston Martin, Sauber, Lotus', 'Skoda, Volvo, Kia, Bentley, Vauxhall, Suzuki, Dacia, Land Rover, Mini');
  Bank.lines('sport', 'f1', `1|What colour are Ferrari's Formula 1 cars famous for?|Red|Blue|Green|Yellow
1|What flag means the race is over?|Chequered|Red|White|Pirate
2|What does a yellow flag mean in Formula 1?|Danger, slow down|Last lap|Go faster|The race is over
2|What does a red flag mean in Formula 1?|The race is stopped|Last lap|Overtake now|Fastest lap
2|What did DRS help a Formula 1 car do?|Go faster down the straights|Stop quicker|Turn left|Save fuel
2|How many wheels are changed in a normal Formula 1 pit stop?|4|2|1|3
2|Which two drivers were the first to win seven world titles?|Hamilton and Schumacher|Senna and Prost|Vettel and Verstappen|Fangio and Hamilton
2|Which team did Lewis Hamilton join in 2025?|Ferrari|McLaren|Red Bull|Aston Martin
2|What do winning drivers spray on the podium?|Champagne|Cola|Water|Petrol
2|What is the colour of soft tyres in Formula 1?|Red|Yellow|White|Blue
2|Which team is Max Verstappen famous for winning titles with?|Red Bull|Ferrari|Mercedes|McLaren
2|What is the first place on the starting grid called?|Pole position|Gold spot|The peak|First post
3|How many points does a Formula 1 winner get?|25|10|20|50
3|In which year was the first Formula 1 World Championship?|1950|1930|1965|1978
3|What was the closest Formula 1 rivalry made into the film Rush?|Hunt and Lauda|Senna and Prost|Hamilton and Rosberg|Mansell and Piquet
3|Which Netflix show made lots of people love Formula 1?|Drive to Survive|Fast and Furious|Pole Position|The Pit Crew`);
  Bank.table('olympic', 'year city tier', `1936|Berlin|2
1948|London|3
1964|Tokyo|3
1968|Mexico City|3
1972|Munich|3
1976|Montreal|3
1980|Moscow|3
1984|Los Angeles|2
1988|Seoul|3
1992|Barcelona|2
1996|Atlanta|2
2000|Sydney|1
2004|Athens|1
2008|Beijing|1
2012|London|1
2016|Rio de Janeiro|1
2024|Paris|1`, [{ t: 'sport', s: 'olym', d: 'tier', dd: 1, a: 'city', k: 'year', q: ['Where were the Summer Olympics in {year}?', 'Which city hosted the {year} Summer Olympics?'] }]);
  Bank.set('sport', 'olym', 2, 'a sport in the Summer Olympics', 'Archery, Badminton, Fencing, Judo, Handball, Rowing, Table tennis, Trampoline, Water polo, Skateboarding', 'Darts, Snooker, Curling, Bobsleigh, Chess, Tug of war, Netball, Pie eating, Ten-pin bowling, Luge', 'Tug of war was an Olympic sport until 1920, though.');
  Bank.set('sport', 'olym', 2, 'a Winter Olympic sport', 'Curling, Luge, Bobsleigh, Biathlon, Ski jumping, Skeleton, Ice hockey, Snowboarding, Figure skating', 'Water polo, Rowing, Snowball fighting, Judo, Archery, Fencing, Ice cream eating, Handball');
  Bank.set('sport', 'olym', 2, 'one of the seven events in a heptathlon', '100 metres hurdles, High jump, Shot put, 200 metres, Long jump, Javelin, 800 metres', 'Pole vault, Discus, Hammer, Marathon, Triple jump, 1500 metres, Relay');
  Bank.lines('sport', 'olym', `1|How many rings are there on the Olympic flag?|5|4|6|7
1|What does an Olympic winner get?|A gold medal|A cup|A crown|A pie
1|How often are the Summer Olympics held?|Every 4 years|Every 2 years|Every year|Every 5 years
2|In which country did the Olympics begin?|Greece|Italy|Egypt|France
2|Who is the fastest man ever over 100 metres?|Usain Bolt|Carl Lewis|Tyson Gay|Mo Farah
2|Which swimmer has won the most Olympic medals ever?|Michael Phelps|Mark Spitz|Adam Peaty|Ian Thorpe|28 medals, 23 of them gold.
2|What pose did Mo Farah do when he won?|The Mobot|The Lightning Bolt|The Robot|The Dab
2|Which gymnast has a whole load of moves named after her?|Simone Biles|Beth Tweddle|Nadia Comăneci|Becky Downie
2|What is the first event in a triathlon?|Swimming|Cycling|Running|Eating
2|What does an athlete jump over with a long bendy pole?|A high bar|A hurdle|A river|A sandpit
2|What did Tom Daley become famous for knitting between?|His dives|His races|His matches|His fights
3|Who was the first gymnast to score a perfect 10 at the Olympics?|Nadia Comăneci|Olga Korbut|Simone Biles|Mary Lou Retton
3|Which country has won the most Olympic medals of all time?|United States|China|Russia|Great Britain
3|What were ancient Olympic winners given?|A crown of olive leaves|A gold medal|A goat|A sword
3|Which British rower won gold at five Olympics in a row?|Steve Redgrave|Matthew Pinsent|James Cracknell|Mark Hunter
3|How long is a marathon?|26.2 miles|20 miles|24.6 miles|30 miles`);
  Bank.table('sporter', 'who sport tier', `Roger Federer|Tennis|1
Serena Williams|Tennis|1
Andy Murray|Tennis|1
Emma Raducanu|Tennis|1
Rafael Nadal|Tennis|1
Novak Djokovic|Tennis|1
Carlos Alcaraz|Tennis|1
Billie Jean King|Tennis|2
Tiger Woods|Golf|1
Rory McIlroy|Golf|1
Jack Nicklaus|Golf|2
Muhammad Ali|Boxing|1
Mike Tyson|Boxing|1
Tyson Fury|Boxing|1
Anthony Joshua|Boxing|1
Oleksandr Usyk|Boxing|2
Floyd Mayweather|Boxing|1
Nicola Adams|Boxing|2
Conor McGregor|Mixed martial arts|1
Michael Jordan|Basketball|1
LeBron James|Basketball|1
Kobe Bryant|Basketball|1
Shaquille O'Neal|Basketball|1
Steph Curry|Basketball|1
Tom Brady|American football|1
Patrick Mahomes|American football|2
Babe Ruth|Baseball|2
Shohei Ohtani|Baseball|2
Usain Bolt|Sprinting|1
Dina Asher-Smith|Sprinting|2
Mo Farah|Long-distance running|1
Jessica Ennis-Hill|Heptathlon|2
Simone Biles|Gymnastics|1
Max Whitlock|Gymnastics|2
Adam Peaty|Swimming|2
Michael Phelps|Swimming|1
Tom Daley|Diving|1
Bradley Wiggins|Cycling|1
Chris Hoy|Cycling|1
Laura Kenny|Cycling|2
Lance Armstrong|Cycling|2
Ben Stokes|Cricket|1
Shane Warne|Cricket|1
Sachin Tendulkar|Cricket|2
Freddie Flintoff|Cricket|1
W. G. Grace|Cricket|3
Jonny Wilkinson|Rugby|1
Jonah Lomu|Rugby|2
Antoine Dupont|Rugby|2
Ilona Maher|Rugby|2
Ronnie O'Sullivan|Snooker|1
Steve Davis|Snooker|2
Phil "The Power" Taylor|Darts|1
Luke Littler|Darts|1
Michael van Gerwen|Darts|2
Tony Hawk|Skateboarding|1
Sky Brown|Skateboarding|2
Kelly Slater|Surfing|2
Lewis Hamilton|Motor racing|1
Valentino Rossi|Motorcycle racing|2
Frankie Dettori|Horse racing|2
Eddie "The Eagle" Edwards|Ski jumping|2
Torvill and Dean|Ice dancing|2
Magnus Carlsen|Chess|2
Garry Kasparov|Chess|2
Eric Bristow|Darts|3
Wayne Gretzky|Ice hockey|2
The Undertaker|Wrestling|1
John Cena|Wrestling|1
Yokozuna|Wrestling|3`, [{ t: 'sport', s: 'star', d: 'tier', a: 'sport', k: 'who', q: ['What sport or game is {who} famous for?'] }, { t: 'sport', s: 'star', d: 'tier', a: 'who', k: 'sport', lc: /^American/, q: ['Who is famous for {sport}?', 'Which of these is a big name in {sport}?'] }]);
  Bank.table('perteam', 'sport n tier', `football|11|1
rugby union|15|1
rugby league|13|2
netball|7|1
basketball|5|1
cricket|11|1
ice hockey|6|3
volleyball|6|2
water polo|7|3
baseball|9|2
polo|4|3
handball|7|3
beach volleyball|2|2
hockey|11|2
American football|11|2`, [{ t: 'sport', s: 'mix', d: 'tier', a: 'n', k: 'sport', q: ['How many players from one team are on the pitch or court at once in {sport}?'] }]);
  Bank.table('term', 'word sport tier', `Love|Tennis|1
Googly|Cricket|1
Birdie|Golf|1
Bogey|Golf|2
Slam dunk|Basketball|1
Touchdown|American football|1
Home run|Baseball|1
Scrum|Rugby|1
Checkmate|Chess|1
Oche|Darts|2
Deuce|Tennis|1
Leg before wicket|Cricket|1
Butterfly|Swimming|1
Knockout|Boxing|1
Peloton|Cycling|2
Corner kick|Football|1
Triple twenty|Darts|1
Silly mid-off|Cricket|2
Spare|Ten-pin bowling|1
Potting the black|Snooker|1
Parry|Fencing|2
Piste|Skiing|2
Ollie|Skateboarding|2
Puck|Ice hockey|1
Goal defence|Netball|2
Coxswain|Rowing|2
Shuttlecock|Badminton|1
Dohyo|Sumo wrestling|3
Mawashi (the giant nappy)|Sumo wrestling|2
Jockey|Horse racing|1
Dressage|Horse riding|2
Haka|Rugby|1
Chukka|Polo|3
Quarterback|American football|1`, [{ t: 'sport', s: 'mix', d: 'tier', a: 'sport', k: 'word', q: ['In which sport would you hear "{word}"?', '"{word}" belongs to which sport or game?'] }]);
  Bank.lines('sport', 'mix', `1|What is the maximum score with three darts?|180|150|120|200
1|What do you hit in badminton?|A shuttlecock|A ball|A puck|A pigeon
1|What sport is played at Wimbledon?|Tennis|Cricket|Rugby|Golf
1|What do they famously eat at Wimbledon?|Strawberries and cream|Pie and mash|Hot dogs|Fish and chips
2|What colour ball is worth seven points in snooker?|Black|Pink|Blue|White
2|What is the highest normal break in snooker?|147|180|155|100
2|How many points is a try worth in rugby union?|5|3|4|7
2|How many points is a touchdown worth?|6|7|3|5
2|How many holes are on a full golf course?|18|9|12|21
2|What do you call knocking down all ten pins in one go?|A strike|A spare|A turkey|A full house
2|How many Grand Slam tennis tournaments are there each year?|4|3|5|2
2|Which Grand Slam is played on clay?|The French Open|Wimbledon|The US Open|The Australian Open
2|What colour jersey does the leader of the Tour de France wear?|Yellow|Green|Red|White
2|What colour belt is the highest in most karate clubs?|Black|Brown|Red|Gold
2|Which rugby team does the Haka?|New Zealand|Australia|Fiji|South Africa
2|What do sumo wrestlers throw into the ring before a fight?|Salt|Rice|Water|Flower petals
2|What do sumo wrestlers eat to get so gloriously big?|A stew called chanko nabe|Burgers|Cakes|Noodle sandwiches|Up to 10,000 calories a day.
2|How do you lose a sumo match?|Leave the ring or touch the floor|Fall asleep|Three slaps|Laugh
2|Which country invented sumo?|Japan|China|Mongolia|Korea
2|What do people chase down a hill in Gloucestershire every year?|A rolling cheese|A pig|A barrel of beer|A man in a cow suit
2|What trophy do England and Australia fight for in cricket?|The Ashes|The Urn Cup|The Bails|The Six Nations
2|What race do horses run at Aintree every year?|The Grand National|The Derby|The Gold Cup|The Oaks
2|How many red balls start on a snooker table?|15|10|12|21
2|In which sport do teams sweep the ice with brooms?|Curling|Ice hockey|Bobsleigh|Luge
2|What do you call the person who carries a golfer's clubs?|Caddy|Butler|Jockey|Cox
2|What trophy does the winner of the Super Bowl get?|The Vince Lombardi Trophy|The Stanley Cup|The Ryder Cup|The Claret Jug
2|Which country hosts the famous running of the bulls?|Spain|Mexico|Portugal|France
3|Which chess piece can only move diagonally?|Bishop|Rook|Knight|Queen
3|Which chess piece can jump over others?|Knight|Bishop|Rook|Pawn
3|What is the national sport of Canada in summer?|Lacrosse|Ice hockey|Baseball|Curling
3|Who is the youngest world darts champion ever?|Luke Littler|Michael van Gerwen|Phil Taylor|Luke Humphries|He was 17, and he loves a kebab.
3|What is "bossaball"?|Volleyball on trampolines|Football for bosses|Ball games on ice|Golf with cows
3|What strange championship is held in Finland every year?|Wife carrying|Pie throwing|Bear hugging|Snow eating|The prize is your wife's weight in beer.`);

  // ---- video games --------------------------------------------------------------------------------------
  Bank.table('gamechar', 'who game maker tier', `Mario|Super Mario Bros.|Nintendo|1
Princess Peach|Super Mario Bros.|Nintendo|1
Bowser|Super Mario Bros.|Nintendo|1
Link|The Legend of Zelda|Nintendo|1
Ganondorf|The Legend of Zelda|Nintendo|2
Pikachu|Pokémon|Nintendo|1
Charizard|Pokémon|Nintendo|1
Donkey Kong|Donkey Kong|Nintendo|1
Kirby|Kirby|Nintendo|1
Samus Aran|Metroid|Nintendo|3
Tom Nook|Animal Crossing|Nintendo|2
Sonic|Sonic the Hedgehog|Sega|1
Dr. Robotnik (Eggman)|Sonic the Hedgehog|Sega|1
Tails|Sonic the Hedgehog|Sega|1
Lara Croft|Tomb Raider||1
Crash Bandicoot|Crash Bandicoot||1
Kratos|God of War|Sony|2
Nathan Drake|Uncharted|Sony|2
Ellie and Joel|The Last of Us|Sony|1
Ratchet and Clank|Ratchet & Clank|Sony|2
Spyro|Spyro the Dragon||2
Master Chief|Halo|Microsoft|1
Marcus Fenix|Gears of War|Microsoft|3
Steve and Alex|Minecraft|Mojang|1
The Creeper|Minecraft|Mojang|1
The Ender Dragon|Minecraft|Mojang|1
CJ (Carl Johnson)|Grand Theft Auto: San Andreas|Rockstar|2
Trevor Philips|Grand Theft Auto V|Rockstar|1
Lucia and Jason|Grand Theft Auto VI|Rockstar|2
Arthur Morgan|Red Dead Redemption 2|Rockstar|2
Ezio Auditore|Assassin's Creed II|Ubisoft|2
Solid Snake|Metal Gear Solid|Konami|2
Cloud Strife|Final Fantasy VII|Square Enix|3
Sub-Zero and Scorpion|Mortal Kombat||1
Ryu and Ken|Street Fighter|Capcom|1
Chun-Li|Street Fighter|Capcom|2
Leon S. Kennedy|Resident Evil|Capcom|3
Captain Price|Call of Duty|Activision|2
Tracer|Overwatch|Blizzard|2
GLaDOS|Portal|Valve|3
Gordon Freeman|Half-Life|Valve|3
Freddy Fazbear|Five Nights at Freddy's||1
Sans|Undertale||2
Huggy Wuggy|Poppy Playtime||2
Agent 47|Hitman||2
Geralt|The Witcher||2
Inky, Blinky, Pinky and Clyde|Pac-Man|Namco|1
Heihachi|Tekken|Namco|3
Peely the banana|Fortnite|Epic|1
Jonesy|Fortnite|Epic|2
Impostors|Among Us|Innersloth|1
The Huntress|Dead by Daylight||3
Cuphead and Mugman|Cuphead||2
A horrible goose|Untitled Goose Game||2
Simlish-speaking families|The Sims|EA|1
Red, Chuck and Bomb|Angry Birds|Rovio|1
Zombies and Peashooters|Plants vs. Zombies||1
Tiffi|Candy Crush Saga|King|3
Astarion|Baldur's Gate 3||3
Aloy|Horizon Zero Dawn|Sony|3
Sackboy|LittleBigPlanet|Sony|2`, [
    { t: 'game', s: 'who', d: 'tier', a: 'game', k: 'who', q: ['Which game would you find {who} in?', '{who}: which game?'] },
    { t: 'game', s: 'who', d: 'tier', a: 'who', k: 'game', q: ['Who turns up in {game}?'] }
  ]);
  Bank.table('gamemaker', 'game maker what year tier', `Minecraft|Mojang|building with blocks|2011|1
Fortnite|Epic Games|100 people, one winner, silly dances|2017|1
Roblox|Roblox Corporation|millions of games made by players|2006|2
Among Us|Innersloth|finding the impostor on a spaceship|2018|2
Grand Theft Auto V|Rockstar Games|crime, cars and chaos in Los Santos|2013|1
Call of Duty|Activision|soldiers shooting each other every single year|2003|1
The Sims|EA (Maxis)|looking after tiny people and removing the pool ladder|2000|1
Halo|Bungie|space marines fighting the Covenant|2001|2
Pac-Man|Namco|eating dots and running from ghosts|1980|1
Tetris|Alexey Pajitnov|falling blocks that fit together|1984|1
Space Invaders|Taito|rows of aliens marching down|1978|2
Pong|Atari|two bats and a square ball|1972|2
Angry Birds|Rovio|flinging birds at pigs|2009|1
Candy Crush Saga|King|matching sweets|2012|1
Flappy Bird|Dong Nguyen|a bird that hits pipes|2013|2
Wii Sports|Nintendo|swinging the controller at imaginary tennis balls|2006|1
Mario Kart 8|Nintendo|racing and blue shells|2014|1
Pokémon Go|Niantic|walking round town catching monsters|2016|1
Rocket League|Psyonix|football with rocket cars|2015|1
League of Legends|Riot Games|five against five in a fantasy arena|2009|2
Valorant|Riot Games|shooting with special powers|2020|2
Overwatch|Blizzard|heroes in teams with special powers|2016|2
World of Warcraft|Blizzard|elves and orcs in a giant online world|2004|2
Counter-Strike|Valve|terrorists against counter-terrorists|2000|2
The Last of Us|Naughty Dog|mushroom zombies and lots of crying|2013|2
Crash Bandicoot|Naughty Dog|a spinning marsupial smashing boxes|1996|2
Guitar Hero|Harmonix|pressing coloured buttons on a plastic guitar|2005|2
Just Dance|Ubisoft|copying dance moves in your living room|2009|1
Assassin's Creed|Ubisoft|hooded people jumping into hay|2007|2
Fall Guys|Mediatonic|jelly beans falling over on obstacle courses|2020|1
Elden Ring|FromSoftware|dying to the same boss 100 times|2022|2
Animal Crossing: New Horizons|Nintendo|owing money to a raccoon on an island|2020|2
Portal|Valve|making holes in walls while a computer promises cake|2007|2
Stardew Valley|ConcernedApe|running a little farm|2016|2
Subway Surfers|Kiloo and SYBO|running away along train tracks|2012|1
Clash of Clans|Supercell|building a village and raiding others|2012|1
Clash Royale|Supercell|tiny troops knocking down towers|2016|2
Lemmings|DMA Design|stopping little green-haired creatures walking off cliffs|1991|3
Worms|Team17|wriggly soldiers blowing each other up|1995|2
Football Manager|Sports Interactive|picking teams in spreadsheets until 3 am|2004|2
Snake|Nokia, on its phones|a line that eats and grows|1997|1
Wordle|Josh Wardle|guessing a five-letter word in six goes|2021|1`, [
    { t: 'game', s: 'make', d: 'tier', dd: 1, a: 'maker', k: 'game', q: ['Who made {game}?', 'Which company or person is behind {game}?'] },
    { t: 'game', s: 'mix', d: 'tier', a: 'game', k: 'what', loose: 1, q: ['Which game is all about {what}?', 'Name the game: {what}.'] },
    { t: 'game', s: 'make', d: 3, a: 'year', year: 4, q: ['What year did {game} first come out?'] }
  ]);
  Bank.table('console', 'box maker year tier', `PlayStation 2|Sony|2000|1
PlayStation 5|Sony|2020|1
Xbox 360|Microsoft|2005|1
Xbox Series X|Microsoft|2020|1
Wii|Nintendo|2006|1
Switch|Nintendo|2017|1
Switch 2|Nintendo|2025|1
Game Boy|Nintendo|1989|1
GameCube|Nintendo|2001|2
Mega Drive|Sega|1988|2
Dreamcast|Sega|1998|2
Master System|Sega|1985|3
ZX Spectrum|Sinclair|1982|3
2600|Atari|1977|3
Steam Deck|Valve|2022|2
Commodore 64|Commodore|1982|3`, [{ t: 'game', s: 'make', d: 'tier', a: 'maker', k: 'box', q: ['Which company makes or made the {box}?'] }, { t: 'game', s: 'make', d: 3, a: 'year', year: 4, q: ['What year was the {box} first launched?'] }]);
  Bank.set('game', 'who', 1, 'a real Pokémon', 'Bulbasaur, Snorlax, Jigglypuff, Gengar, Eevee, Squirtle, Psyduck, Mewtwo, Gyarados, Magikarp, Lucario', 'Blobasaur, Agumon, Chubbachu, Yoshi, Burgerchu, Toothless, Dragonite Rider, Stitch, Pizzamander, Gizmo', 'Snorlax sleeps, eats, and sleeps again. A role model.');
  Bank.set('game', 'who', 2, 'a playable character in Mario Kart', 'Yoshi, Toad, Bowser, Donkey Kong, Wario, Luigi, Princess Peach, Koopa Troopa, Waluigi', 'Sonic, Crash, Kirby, Pac-Man, Tails, Mega Man, Lara Croft, Pikachu');
  Bank.set('game', 'mix', 2, 'a block or item in Minecraft', 'Redstone, Obsidian, TNT, Glowstone, Netherrack, Crafting table, Ender pearl, Lapis lazuli', 'Kryptonite, Blue shell, Medkit, Vibranium, Portal gun, Star Piece, Master Ball, Slurp juice');
  Bank.lines('game', 'mix', `1|What job is Mario supposed to have?|Plumber|Electrician|Chef|Postman
1|What colour is Luigi's hat?|Green|Red|Yellow|Purple
1|What is the name of Mario's brother?|Luigi|Wario|Toad|Giuseppe
1|What does Pac-Man eat?|Dots|Coins|Apples only|Burgers
1|What does Sonic collect?|Rings|Coins|Stars|Doughnuts
1|What kind of meeting do you call in Among Us?|Emergency meeting|Coffee break|Red alert|Team huddle
1|What animal is Sonic?|A hedgehog|A fox|A cat|A rat
1|What makes Mario grow bigger?|A mushroom|A star|A burger|A coin
2|What does a blue shell do in Mario Kart?|Hits whoever is winning|Makes you faster|Gives you coins|Turns you small
2|In which game do you jump out of the Battle Bus?|Fortnite|Minecraft|Roblox|Apex Legends
2|What explodes when it gets near you in Minecraft?|A Creeper|A Skeleton|A Pig|An Enderman
2|What must you NOT do to an Enderman in Minecraft?|Look at it|Feed it|Name it|Hug it
2|What do you need to mine diamonds in Minecraft?|An iron pickaxe or better|A wooden pickaxe|A spoon|A shovel
2|What is the currency in Roblox?|Robux|V-Bucks|Gems|Rupees
2|What is the currency in Fortnite?|V-Bucks|Robux|Simoleons|Bells
2|What is the money called in The Sims?|Simoleons|Dollars|Simcoins|Credits
2|What is the money called in The Legend of Zelda?|Rupees|Bells|Rings|Gil
2|What type of Pokémon is Pikachu?|Electric|Fire|Water|Grass
2|What does Charmander turn into?|Charmeleon|Charizard straight away|Chimchar|Blastoise
2|What do you throw to catch a Pokémon?|A Poké Ball|A net|A burger|A frisbee
2|Which Pokémon blocks the road by sleeping on it?|Snorlax|Slowpoke|Munchlax|Ditto
2|Which city is Grand Theft Auto V set in?|Los Santos|Vice City|Liberty City|San Fierro
2|Which city is Grand Theft Auto: Vice City based on?|Miami|New York|Los Angeles|Las Vegas
2|What does "NPC" stand for?|Non-player character|New player code|Next playable chapter|Not particularly clever
2|What does "FPS" stand for as a kind of game?|First-person shooter|Fast-paced sport|Free play style|Final player standing
2|What does "GG" mean?|Good game|Get going|Go get it|Great goal
2|What does "AFK" mean?|Away from keyboard|A friendly kill|All for kicks|Always finding kebabs
2|What does "RPG" stand for?|Role-playing game|Really powerful gun|Random player group|Rapid puzzle game
2|What is the best-selling video game of all time?|Minecraft|Tetris|Grand Theft Auto V|Wii Sports
2|Which console was the world's best-seller for over 20 years?|PlayStation 2|Xbox 360|GameCube|Dreamcast
2|Which company did FIFA's video game series belong to, now called EA Sports FC?|Electronic Arts|Konami|Ubisoft|Sega
2|What famous cheat code starts up, up, down, down?|The Konami Code|The Mario Code|The Sega Secret|The Big Cheese
2|Which four symbols are on a PlayStation controller?|Triangle, circle, cross and square|A, B, X and Y|1, 2, 3 and 4|Red, blue, green and yellow
3|What did Nintendo make before video games?|Playing cards|Cars|Televisions|Socks
3|What was Mario called in the first Donkey Kong game?|Jumpman|Mr. Moustache|Luigi|Plumberman
3|What country was Tetris invented in?|The Soviet Union|Japan|The United States|Finland
3|What country does Minecraft come from?|Sweden|Finland|United States|Germany
3|Who created Minecraft?|Markus "Notch" Persson|Bill Gates|Shigeru Miyamoto|Gabe Newell
3|Who created Mario and Zelda?|Shigeru Miyamoto|Hideo Kojima|Satoru Iwata|Satoshi Tajiri
3|What is the name of Nintendo's fat yellow anti-hero?|Wario|Waluigi|Bowser Jr.|King Dedede
3|Which 1982 Atari game was so bad that copies were buried in the desert?|E.T.|Superman|Jaws|Pong`);

  // ---- toys, board games and being a kid -----------------------------------------------------------------
  Bank.table('toy', 'toy what tier', `Barbie|a doll with 200 careers and no wrinkles|1
Lego|the brick that hurts most when you step on it|1
Rubik's Cube|a colourful cube that sits unsolved in a drawer|1
Hot Wheels|tiny metal cars on orange track|1
Play-Doh|squishy modelling stuff that smells amazing and tastes awful|1
Etch A Sketch|drawing with two knobs and shaking to rub it out|1
Slinky|a spring that walks down stairs|1
Tamagotchi|an electronic pet that dies if you forget it|1
Furby|a furry creature that never shuts up at night|1
Nerf gun|foam darts all over the house|1
Super Soaker|soaking your cousin from the other side of the garden|1
Pogs|stacking little cardboard discs and hitting them|2
Beyblade|spinning tops that battle|1
Fidget spinner|a thing you spin on your finger instead of doing homework|1
Scalextric|little electric racing cars in slots|2
Action Man|a soldier doll that boys insisted was not a doll|2
Polly Pocket|a tiny doll in a tiny house in a tiny box|2
Sylvanian Families|woodland animals in waistcoats|2
Mr. Potato Head|a vegetable with a detachable face|1
Transformers|robots that turn into cars|1
Meccano|metal strips, nuts and bolts for building|2
Spirograph|drawing fancy patterns with plastic cogs|2
Space Hopper|bouncing about on an orange ball with ears|2
Yo-yo|a toy on a string that goes up and down|1
Build-A-Bear|stuffing your own teddy in a shop|1
Loom bands|making bracelets out of tiny rubber rings|2
Pop It|popping silicone bubbles over and over|2
Trolls|dolls with huge colourful sticky-up hair|1
Stretch Armstrong|a rubbery muscle man you can pull|2
Labubu|a fluffy grinning monster to hang on your bag|1
Squishmallows|very round, very soft cushions with faces|1
Hatchimals|a fluffy creature that hatches from an egg|3`, [{ t: 'toy', s: 'mix', d: 'tier', a: 'toy', k: 'what', loose: 1, q: ['Which toy is this? {what}.', 'Name the toy: {what}.'] }]);
  Bank.table('boardgame', 'game what tier', `Monopoly|buying streets, going to jail and family arguments|1
Cluedo|finding out who did it, where and with what|1
Scrabble|making words out of letter tiles|1
Operation|pulling out bones without touching the sides|1
Hungry Hippos|slapping a lever to eat marbles|1
Buckaroo!|loading up a grumpy mule until it kicks|1
Jenga|pulling blocks out of a wobbly tower|1
Twister|left foot red, right hand blue|1
Connect 4|getting four discs in a row|1
Guess Who?|asking if your person has a moustache|1
Battleships|shouting letters and numbers to sink a fleet|1
Snakes and Ladders|climbing up and sliding down|1
Mouse Trap|building a silly machine to catch a mouse|1
Risk|conquering the world with dice|2
Pictionary|drawing badly while people shout|1
Articulate!|describing words as fast as you can|2
Trivial Pursuit|collecting little cheeses for right answers|1
The Game of Life|spinning a wheel, getting a job and filling a car with children|2
Uno|getting rid of your cards and picking up four|1
Dobble|spotting the matching picture on round cards|2
Catan|swapping sheep for wood|2
Ticket to Ride|building train routes across a map|3
Kerplunk|pulling out sticks without dropping marbles|2
Pop-Up Pirate|sticking swords in a barrel|1
Top Trumps|comparing numbers on cards|1
Boggle|finding words in shaken letter cubes|2
Ludo|getting four counters home by rolling a six|2
Dominoes|matching the dots end to end|1
Exploding Kittens|picking up cards and hoping it's not the bad cat|2
Pie Face|getting whipped cream slapped in your face|2`, [{ t: 'toy', s: 'board', d: 'tier', a: 'game', k: 'what', loose: 1, q: ['Which game is all about {what}?', 'You are playing a game of {what}. What is it?'] }]);
  Bank.set('toy', 'board', 1, 'a weapon in Cluedo', 'Candlestick, Dagger, Lead piping, Revolver, Rope, Spanner', 'Frying pan, Poisoned pie, Axe, Chainsaw, Baseball bat, Crossbow, Handbag, Rolling pin');
  Bank.set('toy', 'board', 2, 'a street on the classic London Monopoly board', 'Mayfair, Park Lane, Old Kent Road, Pall Mall, Whitechapel Road, Bond Street, Oxford Street, Leicester Square, Trafalgar Square, Fleet Street', 'Baker Street, Carnaby Street, Downing Street, Camden High Street, Brick Lane, Abbey Road, Savile Row, Portobello Road');
  Bank.set('toy', 'board', 2, 'a classic Monopoly playing piece', 'Top hat, Racing car, Boot, Dog, Iron, Battleship, Thimble', 'Burger, Teapot, Bicycle, Cannonball run, Umbrella, Candlestick, Pig, Aeroplane');
  Bank.set('toy', 'board', 1, 'a suspect in Cluedo', 'Miss Scarlett, Colonel Mustard, Professor Plum, Reverend Green, Mrs Peacock', 'Doctor Ketchup, Lady Lavender, Captain Beetroot, Miss Marple, Major Mayo, Baron Brown, Madame Magenta');
  Bank.lines('toy', 'board', `1|How much do you collect for passing Go in Monopoly?|£200|£100|£50|£500
1|What do you shout when you have one card left in Uno?|Uno!|Last one!|Snap!|Bingo!
1|How many squares are on a chessboard?|64|49|100|81
2|What is the most expensive street on the London Monopoly board?|Mayfair|Park Lane|Bond Street|Oxford Street
2|What is the cheapest street on the London Monopoly board?|Old Kent Road|Whitechapel Road|Pall Mall|Euston Road
2|What are the two letters worth 10 points in Scrabble?|Q and Z|X and J|K and V|Q and X
2|How many cards are in a normal pack, without jokers?|52|48|54|56
2|How many dots are on a normal dice in total?|21|18|24|20
2|What do opposite sides of a dice always add up to?|7|6|8|5
2|How many pieces does each player start with in chess?|16|12|8|20
2|Which ace is known as the "death card"?|Spades|Hearts|Clubs|Diamonds
2|Which bone do you pull out of the elbow in Operation?|The funny bone|The wish bone|The Adam's apple|The charley horse
3|What is the victim called in British Cluedo?|Dr Black|Mr Boddy|Lord White|Sir Grey`);
  Bank.lines('toy', 'mix', `1|What are you playing if one person counts and everyone else vanishes?|Hide and seek|Tag|Musical chairs|Conkers
1|What do you do in musical chairs when the music stops?|Sit down fast|Freeze|Dance|Scream
1|What do you hit a piñata with?|A stick|A pillow|A fish|Your head
1|What falls out of a piñata?|Sweets|Socks|Money|Bees
1|Who lives in a pineapple with a snail called Gary?|SpongeBob SquarePants|Patrick Star|Bart Simpson|Shaggy
1|Which nursery rhyme egg fell off a wall?|Humpty Dumpty|Little Boy Blue|Georgie Porgie|Jack Horner
1|What did Jack and Jill go up the hill to fetch?|A pail of water|A bag of chips|A sheep|A ball
1|Who had their tails cut off by the farmer's wife in a nursery rhyme?|Three blind mice|Three little pigs|Three fat cats|Three French hens
1|What did the third little pig build his house from?|Bricks|Straw|Sticks|Cake
1|What did Goldilocks eat at the bears' house?|Porridge|Honey|Cereal|Pancakes
1|What did Jack swap his cow for?|Magic beans|A golden egg|A harp|A burger
1|What was Hansel and Gretel's witch's house made of?|Gingerbread and sweets|Bricks|Bones|Cheese|We would not have lasted either.
1|What does the tooth fairy take?|Your tooth|Your socks|Your money|Your sweets
2|What do you play conkers with?|Horse chestnuts|Marbles|Acorns|Walnuts
2|What is Paddington's favourite snack?|Marmalade sandwiches|Honey|Jam tarts|Fish fingers
2|What does the Very Hungry Caterpillar eat on Saturday, on top of cake, pickle and cheese?|Ice cream, salami, pie and more|Nothing|One leaf|Three plums|He got a stomach ache. Amateur.
2|What do the Gruffalo's eyes look like?|Orange|Green|Red|Purple
2|What did Postman Pat have as a pet?|A black and white cat|A dog|A parrot|A goat|Jess, of course.
2|What is Fireman Sam's town called?|Pontypandy|Greendale|Trumpton|Sodor
2|Which island does Thomas the Tank Engine live on?|Sodor|Craggy Island|Skye|Struay
2|What is the name of Bob the Builder's digger?|Scoop|Muck|Dizzy|Roley
2|What colour are the Smurfs?|Blue|Green|Yellow|Red
2|What colour is Mr. Greedy from the Mr. Men?|Pink|Green|Orange|Blue|And beautifully round.
2|What is Noddy's best friend called?|Big Ears|Long Legs|Mr Plod|Tubby Bear
2|Which 1990s toy had to be fed and cleaned up after on a tiny screen?|Tamagotchi|Furby|Game Boy|Pokédex
3|What does "Lego" mean, from Danish?|Play well|Small brick|Build it|Ouch
3|What was Barbie's full name?|Barbara Millicent Roberts|Barbara Ann Smith|Barbie Jane Doll|Barbara Sue Carson
3|What was Play-Doh first sold as?|Wallpaper cleaner|Chewing gum|Pizza dough|Toothpaste`);

  // ---- cars, trains, planes -----------------------------------------------------------------------------
  Bank.table('carfrom', 'make land tier', `Ferrari|Italy|1
Lamborghini|Italy|1
Fiat|Italy|1
Maserati|Italy|1
Alfa Romeo|Italy|2
BMW|Germany|1
Audi|Germany|1
Porsche|Germany|1
Volkswagen|Germany|1
Mercedes-Benz|Germany|1
Toyota|Japan|1
Honda|Japan|1
Nissan|Japan|1
Mazda|Japan|1
Subaru|Japan|2
Mitsubishi|Japan|2
Suzuki|Japan|2
Renault|France|1
Peugeot|France|1
Citroën|France|1
Ford|United States|1
Tesla|United States|1
Chevrolet|United States|1
Cadillac|United States|1
Jeep|United States|1
Volvo|Sweden|1
Koenigsegg|Sweden|3
Skoda|Czech Republic|1
SEAT|Spain|2
Kia|South Korea|1
Hyundai|South Korea|1
Aston Martin|Britain|1
Bentley|Britain|1
Rolls-Royce|Britain|1
Jaguar|Britain|1
Land Rover|Britain|1
Lotus|Britain|2
McLaren|Britain|1
Vauxhall|Britain|1
MG|Britain|2
Morgan|Britain|3
Dacia|Romania|2
BYD|China|2
Tata|India|2
Lada|Russia|2
Bugatti|France|2
Trabant|East Germany|3`, [{ t: 'car', s: 'make', d: 'tier', a: 'land', k: 'make', q: ['Which country is the car maker {make} from?'] }, { t: 'car', s: 'make', d: 'tier', a: 'make', k: 'land', q: ['Which of these car makers is from {land}?'] }]);
  Bank.table('carmodel', 'model make tier', `Mustang|Ford|1
Fiesta|Ford|1
Focus|Ford|1
Golf|Volkswagen|1
Polo|Volkswagen|1
Beetle|Volkswagen|1
Corsa|Vauxhall|1
Astra|Vauxhall|1
Clio|Renault|1
Civic|Honda|1
Jazz|Honda|2
Corolla|Toyota|1
Yaris|Toyota|2
Prius|Toyota|1
Micra|Nissan|1
Qashqai|Nissan|1
Skyline GT-R|Nissan|2
Panda|Fiat|1
Punto|Fiat|2
500|Fiat|2
911|Porsche|1
Cayenne|Porsche|2
Countach|Lamborghini|2
Huracán|Lamborghini|2
Urus|Lamborghini|2
Testarossa|Ferrari|2
Enzo|Ferrari|1
Phantom|Rolls-Royce|2
Continental GT|Bentley|2
DB5|Aston Martin|1
Model S|Tesla|1
Cybertruck|Tesla|1
E-Type|Jaguar|2
Defender|Land Rover|1
Sandero|Dacia|2
Octavia|Skoda|2
Picanto|Kia|2
Sportage|Kia|2
MX-5|Mazda|2
Corvette|Chevrolet|1
Camaro|Chevrolet|2
Wrangler|Jeep|2
Elise|Lotus|2
Impreza|Subaru|2
Veyron|Bugatti|1
Chiron|Bugatti|2
C3|Citroën|2
208|Peugeot|2
Ibiza|SEAT|2
A3|Audi|1
R8|Audi|2
XC90|Volvo|2
i10|Hyundai|2`, [{ t: 'car', s: 'make', d: 'tier', a: 'make', k: 'model', q: ['Who makes or made the {model}?'] }, { t: 'car', s: 'make', d: 'tier', a: 'model', k: 'make', q: ['Which of these is a {make}?'] }]);
  Bank.table('badge', 'make what tier also', `Ferrari|a prancing horse|1
Lamborghini|a raging bull|1
Peugeot|a lion|1
Audi|four rings|1
Mercedes-Benz|a three-pointed star|1
Toyota|three ovals|2
Volvo|a circle with an arrow|2
Mitsubishi|three diamonds|2|a diamond shape
Subaru|a cluster of stars|2
Maserati|a trident|2
Jaguar|a leaping cat|1
Citroën|two upside-down Vs|1
Vauxhall|a griffin|2
Porsche|a crest with a horse, for Stuttgart|2|a prancing horse
Skoda|a winged arrow|2
Renault|a diamond shape|1
Rolls-Royce|a little statue called the Spirit of Ecstasy|2
Chevrolet|a gold bow tie|2
Bentley|a B with wings|1`, [{ t: 'car', s: 'make', d: 'tier', a: 'make', k: 'what', loose: 1, q: ['Which car has {what} as its badge?', 'You spot {what} on the front of a car. What make is it?'] }]);
  Bank.most('speed', { t: 'car', s: 'mix', d: 2, q: 'Which of these can go the fastest?', low: 'Which of these is the slowest at top speed?', gap: 1.25, ask: 'Guess the top speed', per: 'km/h', from: 10, to: 3000 }, `Apollo spacecraft|39900
Space Shuttle|28000
Concorde|2180
Spitfire|595
Boeing 747|980
Bugatti Chiron|420
Eurostar train|300
Japanese bullet train|320
Formula 1 car|370
Hot air balloon|15
The Titanic|43
A London bus|80
Mobility scooter|13
Milk float|25
Tractor|40
Racing bicycle|75
Segway|20
Combine harvester|30
Golf buggy|24
Submarine|55`);
  Bank.lines('car', 'mix', `1|What colour means "stop" at traffic lights?|Red|Green|Amber|Blue
1|How many wheels does a tricycle have?|3|2|4|1
1|Which side of the road do people drive on in Britain?|Left|Right|The middle|Whichever they like
1|What vehicle goes underwater?|Submarine|Hovercraft|Canoe|Tractor
1|What do you call the person who flies a plane?|Pilot|Captain Bird|Driver|Conductor
1|What vehicle says "This vehicle is reversing"?|A lorry|A horse|A plane|A canoe
2|What was the supersonic passenger plane called?|Concorde|Spitfire|Jumbo|Airbus
2|What nickname does the Boeing 747 have?|Jumbo Jet|Big Bird|The Whale|Fat Boy
2|Which train went from Paris to Istanbul and had a famous murder in a book?|The Orient Express|The Flying Scotsman|The Hogwarts Express|The Bullet Train
2|What is the name of the famous steam engine that first hit 100 mph officially?|Flying Scotsman|Mallard|Rocket|Thomas
2|Which steam train holds the world speed record?|Mallard|Flying Scotsman|Rocket|Tornado|126 mph in 1938.
2|What is a hovercraft held up by?|A cushion of air|Magnets|Water jets|Balloons
2|What does "SUV" stand for?|Sport utility vehicle|Super urban van|Speedy uphill vehicle|Seriously unnecessary vehicle
2|What does "MPG" stand for?|Miles per gallon|Metres per gram|Motor power gauge|Many passing geese
2|What does a car's exhaust do?|Lets out gases|Cools the driver|Holds the petrol|Plays music
2|Which car did Mr Bean drive?|A Mini|A Fiat 500|A Reliant Robin|A Beetle
2|Which car does James Bond famously drive?|Aston Martin DB5|Ford Mustang|Mini Cooper|Fiat Panda
2|What car is Herbie?|A Volkswagen Beetle|A Mini|A Fiat 500|A Ferrari
2|Which car had only three wheels and fell over a lot on Top Gear?|Reliant Robin|Mini Metro|Smart car|Trabant
2|What kind of car is Lightning McQueen?|A racing car|A tow truck|A police car|A tractor
2|What is the London-to-Paris train called?|Eurostar|Eurotrain|Chunnel Express|TGV
2|What is the famous London black car for hire called?|A black cab|A minibus|A limo|A tuk-tuk
2|Which part of a car do you check with a dipstick?|The oil|The petrol|The brakes|The tyres
2|What do Americans call a car's boot?|The trunk|The hood|The rear|The hold
2|What do Americans call petrol?|Gas|Fuel juice|Diesel|Oil
2|What does Doc put in the DeLorean as fuel at the end of Back to the Future?|Rubbish|Water|Milk|Plutonium only
2|What was the airship that burst into flames in 1937?|The Hindenburg|The Titanic|The Zeppelin II|The Goodyear
2|What is the busiest airport in Britain?|Heathrow|Gatwick|Manchester|Stansted
2|What does "mayday" mean on a radio?|Help, emergency!|Hello|Happy spring|Landing now
3|What was the first motorway in Britain?|The M6 Preston Bypass|The M1|The M25|The M4
3|How long is the M25?|117 miles|50 miles|200 miles|300 miles
3|Which country has the world's fastest train in service, the maglev?|China|Japan|France|Germany
3|What was the name of the ship that got stuck in the Suez Canal in 2021?|Ever Given|Ever Stuck|Big Orange|Titanic II|Relatable.
3|What does "Volkswagen" mean?|People's car|Fast wagon|Wolf's car|Strong wheels
3|What does the "T" in Ford's Model T stand for?|Nothing much, it came after S|Turbo|Tin|Tough
3|Which year did seat belts become the law for UK drivers?|1983|1965|1999|1972
3|Who was the first person to break the sound barrier?|Chuck Yeager|Neil Armstrong|Amelia Earhart|Howard Hughes`);
  Bank.guess(`How many people can the biggest passenger plane, the Airbus A380, legally hold?|853|200|2000|people|1
How long is the longest car ever made?|30.5|8|80|metres|0.5|It has a swimming pool and a helipad.
How fast is the fastest car ever driven, on land?|1228|300|2500|km/h|5|Thrust SSC, driven by Andy Green, in 1997.
How many parts are in an average car?|30000|1000|100000|parts|500
How many miles long is the M25?|117|40|300|miles|1
How heavy is an empty Boeing 747?|183|30|600|tonnes|1
How many goals did Pelé score for Brazil?|77|20|200|goals|1
How fast was the fastest ever serve by a man in tennis?|263|120|400|km/h|1
How heavy was the heaviest sumo wrestler ever to compete?|293|120|500|kg|1|Orora, from Russia. What a unit.
What is Usain Bolt's 100 metres world record?|9.58|8|12|seconds|0.01
How many Pokémon were in the very first games?|151|50|500|Pokémon|1
How many copies of Minecraft have been sold, in millions, roughly?|350|20|700|million|5
How high did the world's best pole vaulter Mondo Duplantis clear in 2025?|6.3|4|10|metres|0.01
How many dimples are on a normal golf ball?|336|50|900|dimples|1
How many bricks did the biggest Lego set in shops have, the World Map?|11695|1000|40000|pieces|50
How long did the longest tennis match last?|11.1|2|30|hours|0.1|Isner against Mahut at Wimbledon, over three days.`);
  Bank.guess(`What year did the first Pokémon games come out in Japan?|1996|1980|2010||1
What year was the first PlayStation launched?|1994|1980|2010||1
What year did Pac-Man come out?|1980|1960|2000||1
What year was the first Barbie sold?|1959|1920|1990||1
What year was the first modern Lego brick sold?|1958|1900|1990||1
What year was the first Monopoly game sold by Parker Brothers?|1935|1890|1980||1
What year did the Premier League start?|1992|1960|2010||1
What year was the first FIFA World Cup?|1930|1890|1970||1
What year did the first London Marathon happen?|1981|1950|2005||1
What year did Concorde first carry passengers?|1976|1950|1995||1
What year was the first car made by Karl Benz?|1885|1820|1930||1`, true);
})();
