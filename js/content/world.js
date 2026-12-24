/* Geography. Facts first, questions made from them afterwards. */
(() => {
  // country | capital (blank if it is an argument) | continent | code | how well known 1-3 | money
  const C = `France|Paris|Europe|FR|1|Euro
Spain|Madrid|Europe|ES|1|Euro
Italy|Rome|Europe|IT|1|Euro
Germany|Berlin|Europe|DE|1|Euro
Portugal|Lisbon|Europe|PT|1|Euro
Ireland|Dublin|Europe|IE|1|Euro
United Kingdom|London|Europe|GB|1|Pound sterling
Netherlands|Amsterdam|Europe|NL|1|Euro
Belgium|Brussels|Europe|BE|1|Euro
Switzerland|Bern|Europe|CH|2|Swiss franc
Austria|Vienna|Europe|AT|2|Euro
Greece|Athens|Europe|GR|1|Euro
Sweden|Stockholm|Europe|SE|1|Swedish krona
Norway|Oslo|Europe|NO|1|Norwegian krone
Denmark|Copenhagen|Europe|DK|1|Danish krone
Finland|Helsinki|Europe|FI|2|Euro
Iceland|Reykjavik|Europe|IS|2|Icelandic krona
Poland|Warsaw|Europe|PL|1|Zloty
Czech Republic|Prague|Europe|CZ|2|Koruna
Hungary|Budapest|Europe|HU|2|Forint
Romania|Bucharest|Europe|RO|2|Leu
Bulgaria|Sofia|Europe|BG|2|
Croatia|Zagreb|Europe|HR|2|Euro
Serbia|Belgrade|Europe|RS|2|Serbian dinar
Slovenia|Ljubljana|Europe|SI|3|Euro
Slovakia|Bratislava|Europe|SK|3|Euro
Bosnia and Herzegovina|Sarajevo|Europe|BA|3|Convertible mark
Montenegro|Podgorica|Europe|ME|3|Euro
North Macedonia|Skopje|Europe|MK|3|Denar
Albania|Tirana|Europe|AL|3|Lek
Ukraine|Kyiv|Europe|UA|1|Hryvnia
Russia|Moscow|Europe|RU|1|Rouble
Belarus|Minsk|Europe|BY|3|Belarusian rouble
Moldova|Chisinau|Europe|MD|3|Moldovan leu
Lithuania|Vilnius|Europe|LT|3|Euro
Latvia|Riga|Europe|LV|3|Euro
Estonia|Tallinn|Europe|EE|3|Euro
Malta|Valletta|Europe|MT|2|Euro
Cyprus|Nicosia|Europe|CY|2|Euro
Luxembourg|Luxembourg City|Europe|LU|2|Euro
Andorra|Andorra la Vella|Europe|AD|3|Euro
San Marino|San Marino|Europe|SM|3|Euro
Liechtenstein|Vaduz|Europe|LI|3|Swiss franc
Turkey|Ankara|Asia|TR|2|Lira
United States|Washington, D.C.|North America|US|1|US dollar
Canada|Ottawa|North America|CA|1|Canadian dollar
Mexico|Mexico City|North America|MX|1|Peso
Cuba|Havana|North America|CU|2|Cuban peso
Jamaica|Kingston|North America|JM|1|Jamaican dollar
Haiti|Port-au-Prince|North America|HT|2|Gourde
Dominican Republic|Santo Domingo|North America|DO|2|Dominican peso
Bahamas|Nassau|North America|BS|2|Bahamian dollar
Barbados|Bridgetown|North America|BB|2|Barbadian dollar
Trinidad and Tobago|Port of Spain|North America|TT|3|Trinidad dollar
Panama|Panama City|North America|PA|2|Balboa
Costa Rica|San José|North America|CR|2|Colón
Nicaragua|Managua|North America|NI|3|Córdoba
Honduras|Tegucigalpa|North America|HN|3|Lempira
El Salvador|San Salvador|North America|SV|3|
Guatemala|Guatemala City|North America|GT|3|Quetzal
Belize|Belmopan|North America|BZ|3|Belize dollar
Saint Lucia|Castries|North America|LC|3|
Grenada|St George's|North America|GD|3|
Antigua and Barbuda|St John's|North America|AG|3|
Brazil|Brasília|South America|BR|1|Real
Argentina|Buenos Aires|South America|AR|1|Argentine peso
Chile|Santiago|South America|CL|2|Chilean peso
Peru|Lima|South America|PE|2|Sol
Colombia|Bogotá|South America|CO|2|Colombian peso
Venezuela|Caracas|South America|VE|2|Bolívar
Ecuador|Quito|South America|EC|2|US dollar
Bolivia||South America|BO|2|Boliviano
Paraguay|Asunción|South America|PY|3|Guaraní
Uruguay|Montevideo|South America|UY|2|Uruguayan peso
Guyana|Georgetown|South America|GY|3|Guyanese dollar
Suriname|Paramaribo|South America|SR|3|Surinamese dollar
Japan|Tokyo|Asia|JP|1|Yen
China|Beijing|Asia|CN|1|Yuan (renminbi)
India|New Delhi|Asia|IN|1|Indian rupee
South Korea|Seoul|Asia|KR|1|Won
North Korea|Pyongyang|Asia|KP|2|North Korean won
Thailand|Bangkok|Asia|TH|1|Baht
Vietnam|Hanoi|Asia|VN|2|Dong
Cambodia|Phnom Penh|Asia|KH|3|Riel
Laos|Vientiane|Asia|LA|3|Kip
Myanmar|Naypyidaw|Asia|MM|3|Kyat
Malaysia|Kuala Lumpur|Asia|MY|2|Ringgit
Singapore|Singapore|Asia|SG|1|Singapore dollar
Indonesia||Asia|ID|2|Rupiah
Philippines|Manila|Asia|PH|2|Philippine peso
Mongolia|Ulaanbaatar|Asia|MN|3|Tugrik
Nepal|Kathmandu|Asia|NP|2|Nepalese rupee
Bhutan|Thimphu|Asia|BT|3|Ngultrum
Bangladesh|Dhaka|Asia|BD|2|Taka
Sri Lanka||Asia|LK|2|Sri Lankan rupee
Maldives|Malé|Asia|MV|3|Rufiyaa
Pakistan|Islamabad|Asia|PK|2|Pakistani rupee
Afghanistan|Kabul|Asia|AF|2|Afghani
Iran|Tehran|Asia|IR|2|
Iraq|Baghdad|Asia|IQ|1|Iraqi dinar
Saudi Arabia|Riyadh|Asia|SA|2|Riyal
United Arab Emirates|Abu Dhabi|Asia|AE|2|Dirham
Qatar|Doha|Asia|QA|2|Qatari riyal
Kuwait|Kuwait City|Asia|KW|2|Kuwaiti dinar
Bahrain|Manama|Asia|BH|3|Bahraini dinar
Oman|Muscat|Asia|OM|3|Omani rial
Yemen|Sana'a|Asia|YE|3|Yemeni rial
Jordan|Amman|Asia|JO|2|Jordanian dinar
Lebanon|Beirut|Asia|LB|2|Lebanese pound
Syria|Damascus|Asia|SY|2|Syrian pound
Georgia|Tbilisi|Asia|GE|3|Lari
Armenia|Yerevan|Asia|AM|3|Dram
Azerbaijan|Baku|Asia|AZ|3|Manat
Kazakhstan|Astana|Asia|KZ|3|Tenge
Uzbekistan|Tashkent|Asia|UZ|3|Som
Turkmenistan|Ashgabat|Asia|TM|3|
Kyrgyzstan|Bishkek|Asia|KG|3|
Tajikistan|Dushanbe|Asia|TJ|3|Somoni
Brunei|Bandar Seri Begawan|Asia|BN|3|
Egypt|Cairo|Africa|EG|1|Egyptian pound
Morocco|Rabat|Africa|MA|2|Moroccan dirham
Algeria|Algiers|Africa|DZ|2|Algerian dinar
Tunisia|Tunis|Africa|TN|2|Tunisian dinar
Libya|Tripoli|Africa|LY|2|Libyan dinar
Sudan|Khartoum|Africa|SD|2|Sudanese pound
South Africa||Africa|ZA|1|Rand
Nigeria|Abuja|Africa|NG|2|Naira
Kenya|Nairobi|Africa|KE|1|Kenyan shilling
Ghana|Accra|Africa|GH|2|Cedi
Ethiopia|Addis Ababa|Africa|ET|2|Birr
Senegal|Dakar|Africa|SN|2|
Ivory Coast|Yamoussoukro|Africa|CI|3|
Cameroon|Yaoundé|Africa|CM|3|
Mali|Bamako|Africa|ML|3|
Zimbabwe|Harare|Africa|ZW|2|
Zambia|Lusaka|Africa|ZM|3|Kwacha
Uganda|Kampala|Africa|UG|2|Ugandan shilling
Rwanda|Kigali|Africa|RW|3|
Tanzania|Dodoma|Africa|TZ|3|Tanzanian shilling
Mozambique|Maputo|Africa|MZ|3|Metical
Madagascar|Antananarivo|Africa|MG|3|Ariary
Angola|Luanda|Africa|AO|3|Kwanza
Namibia|Windhoek|Africa|NA|3|Namibian dollar
Botswana|Gaborone|Africa|BW|3|Pula
Democratic Republic of the Congo|Kinshasa|Africa|CD|3|
Somalia|Mogadishu|Africa|SO|3|Somali shilling
Mauritius|Port Louis|Africa|MU|3|Mauritian rupee
Seychelles|Victoria|Africa|SC|3|
Gambia|Banjul|Africa|GM|3|Dalasi
Sierra Leone|Freetown|Africa|SL|3|Leone
Liberia|Monrovia|Africa|LR|3|
Guinea|Conakry|Africa|GN|3|
Burkina Faso|Ouagadougou|Africa|BF|3|
Niger|Niamey|Africa|NE|3|
Chad|N'Djamena|Africa||3|
Gabon|Libreville|Africa|GA|3|
Togo|Lomé|Africa|TG|3|
Benin|Porto-Novo|Africa|BJ|3|
Malawi|Lilongwe|Africa|MW|3|
Lesotho|Maseru|Africa|LS|3|Loti
Eswatini|Mbabane|Africa|SZ|3|
Eritrea|Asmara|Africa|ER|3|Nakfa
Djibouti|Djibouti City|Africa|DJ|3|
Cape Verde|Praia|Africa|CV|3|
Australia|Canberra|Oceania|AU|1|Australian dollar
New Zealand|Wellington|Oceania|NZ|1|New Zealand dollar
Fiji|Suva|Oceania|FJ|2|Fijian dollar
Papua New Guinea|Port Moresby|Oceania|PG|3|Kina
Samoa|Apia|Oceania|WS|3|Tala
Tonga|Nuku'alofa|Oceania|TO|3|Pa'anga
Vanuatu|Port Vila|Oceania|VU|3|Vatu
Solomon Islands|Honiara|Oceania|SB|3|`;
  const flag = c => c ? String.fromCodePoint(...[...c].map(x => 127397 + x.charCodeAt(0))) : '';
  const rows = C.split('\n').map(l => { const p = l.split('|'); return [...p.slice(0, 6), flag(p[3]), ({ GB: 'the UK', US: 'the USA', NL: 'the Netherlands', PH: 'the Philippines', AE: 'the United Arab Emirates', CZ: 'the Czech Republic', BS: 'the Bahamas', DO: 'the Dominican Republic', MV: 'the Maldives', CD: 'the Democratic Republic of the Congo', SC: 'the Seychelles', GM: 'the Gambia', SB: 'the Solomon Islands' })[p[3]] || p[0]].join('|'); }).join('\n');
  const conts = ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'];
  Bank.table('land', 'country cap cont iso tier cur em the', rows, [
    { t: 'geo', s: 'cap', d: 'tier', a: 'cap', k: 'country', near: 'cont', q: ['What is the capital of {the}?', 'Which city is the capital of {the}?', 'Name the capital city of {the}.'] },
    { t: 'geo', s: 'cap', d: 'tier', a: 'country', k: 'cap', near: 'cont', q: ['{cap} is the capital of which country?', 'Your plane lands in {cap}, the capital city. Which country are you in?', 'If you ordered a kebab in {cap}, which country would you be in?'] },
    { t: 'geo', s: 'flag', d: 'tier', a: 'country', k: 'iso', near: 'cont', pic: 'flag:{em}', q: ['Whose flag is this?', 'Which country does this flag belong to?'] },
    { t: 'geo', s: 'flag', d: 'tier', a: 'em', k: 'country', near: 'cont', big: 1, q: ['Which one is the flag of {the}?', 'Spot the flag of {the}.'] },
    { t: 'geo', s: 'world', d: 'tier', a: 'cont', k: 'country', opts: conts, q: ['Which continent is {the} in?'], need: 'far' },
    { t: 'geo', s: 'world', d: 'tier', a: 'cur', k: 'country', near: 'cont', q: ['What money do people spend in {the}?', 'What is the currency of {the}?', 'You buy a burger in {the}. What do you pay with?'] }
  ]);
  // Continents: only the ones that are worth asking.
  Bank.table('cont', 'country cont tier', `Egypt|Africa|1
Suriname|South America|3
Mongolia|Asia|2
Madagascar|Africa|1
Paraguay|South America|2
Fiji|Oceania|2
Cuba|North America|2
Panama|North America|2
Honduras|North America|3
Laos|Asia|2
Oman|Asia|2
Yemen|Asia|2
Gabon|Africa|2
Malta|Europe|1
Moldova|Europe|2
Guyana|South America|3
Benin|Africa|2
Bhutan|Asia|2
Tonga|Oceania|2
Vanuatu|Oceania|3
Iceland|Europe|1
Jamaica|North America|2
Greenland|North America|2
Morocco|Africa|1
Uruguay|South America|1
Nepal|Asia|1
Eritrea|Africa|3
Belize|North America|3
Kazakhstan|Asia|2
Tunisia|Africa|1
Ecuador|South America|1
Samoa|Oceania|2`, [{ t: 'geo', s: 'world', d: 'tier', a: 'cont', k: 'country', opts: conts, q: ['Which continent is {country} in?', 'You are lost in {country}. Which continent are you on?'] }]);

  // landmark | country | city or area | tier
  Bank.table('place', 'what country city tier', `The Eiffel Tower|France|Paris|1
The Colosseum|Italy|Rome|1
The Leaning Tower|Italy|Pisa|1
The Taj Mahal|India|Agra|1
Big Ben|England|London|1
The Statue of Liberty|United States|New York|1
The Sagrada Família|Spain|Barcelona|1
The Acropolis|Greece|Athens|1
The Brandenburg Gate|Germany|Berlin|1
The Burj Khalifa|United Arab Emirates|Dubai|1
Christ the Redeemer|Brazil|Rio de Janeiro|1
Machu Picchu|Peru|the Andes|1
Petra|Jordan|the desert|2
Chichén Itzá|Mexico|Yucatán|2
The Great Sphinx|Egypt|Giza|1
Angkor Wat|Cambodia|Siem Reap|2
The Forbidden City|China|Beijing|1
The Blue Mosque|Turkey|Istanbul|2
The Hagia Sophia|Turkey|Istanbul|2
St Basil's Cathedral|Russia|Moscow|2
The Little Mermaid statue|Denmark|Copenhagen|2
The Atomium|Belgium|Brussels|2
The Manneken Pis (a statue having a wee)|Belgium|Brussels|2
The Golden Gate Bridge|United States|San Francisco|1
The Gateway Arch|United States|St Louis|3
Mount Rushmore|United States|South Dakota|2
The Space Needle|United States|Seattle|2
The CN Tower|Canada|Toronto|2
The Sydney Opera House|Australia|Sydney|1
Uluru|Australia|the outback|1
The Petronas Towers|Malaysia|Kuala Lumpur|2
Marina Bay Sands|Singapore|Marina Bay|2
The Charles Bridge|Czech Republic|Prague|2
The Alhambra|Spain|Granada|2
The Trevi Fountain|Italy|Rome|1
The Louvre|France|Paris|1
The Rijksmuseum|Netherlands|Amsterdam|2
Neuschwanstein Castle|Germany|Bavaria|2
Stonehenge|England|Wiltshire|1
Edinburgh Castle|Scotland|Edinburgh|1
The Giant's Causeway|Northern Ireland|County Antrim|2
The Cliffs of Moher|Ireland|County Clare|2
The Blarney Stone|Ireland|Cork|2
Dracula's Castle (Bran Castle)|Romania|Transylvania|2
The Moai (giant stone heads)|Chile|Easter Island|2
The Great Pyramid|Egypt|Giza|1
The Terracotta Army|China|Xi'an|2
The Shwedagon Pagoda|Myanmar|Yangon|3
The Merlion|Singapore|Marina Bay|3
Table Mountain|South Africa|Cape Town|2
The Hermitage Museum|Russia|St Petersburg|3
The Uffizi Gallery|Italy|Florence|3
The Parthenon|Greece|Athens|1
The Prado Museum|Spain|Madrid|3
Tower Bridge|England|London|1
The Hollywood Sign|United States|Los Angeles|1
Alcatraz|United States|San Francisco|2
Pompeii|Italy|near Naples|1
The Jemaa el-Fnaa square|Morocco|Marrakesh|3
Mount Fuji|Japan|Honshu|1
The Golden Temple|India|Amritsar|3
Osaka Castle|Japan|Osaka|2
The Panama Canal|Panama|Central America|1
The Blue Lagoon hot springs|Iceland|Reykjanes|2
Legoland's very first park|Denmark|Billund|2
The Matterhorn|Switzerland|Zermatt|2`, [
    { t: 'geo', s: 'place', d: 'tier', low: 1, a: 'country', k: 'what', q: ['Which country would you visit to see {what}?', 'Which country is home to {what}?', 'Where in the world is {what}?'] },
    { t: 'geo', s: 'place', d: 'tier', dd: 1, a: 'what', k: 'country', q: ['Which of these would you find in {country}?', 'You are on holiday in {country}. Which of these could you visit?'] }
  ]);
  Bank.table('citymark', 'what city tier', `The Eiffel Tower|Paris|1
The Colosseum|Rome|1
Buckingham Palace|London|1
Times Square|New York|1
The Sagrada Família|Barcelona|1
The Burj Khalifa|Dubai|1
Christ the Redeemer|Rio de Janeiro|1
The Space Needle|Seattle|2
The CN Tower|Toronto|2
The Little Mermaid|Copenhagen|2
The Atomium|Brussels|2
The Anne Frank House|Amsterdam|1
Checkpoint Charlie|Berlin|2
The Hagia Sophia|Istanbul|2
The Kremlin|Moscow|1
The Petronas Towers|Kuala Lumpur|2
Table Mountain|Cape Town|2
The Grand Canal and its gondolas|Venice|1
The Uffizi Gallery|Florence|3
The Shibuya Crossing|Tokyo|2
The Bund|Shanghai|3
Bondi Beach|Sydney|1
The Beatles' Cavern Club|Liverpool|1
The Royal Mile|Edinburgh|2
The Angel of the North|Gateshead|2
The Royal Pavilion|Brighton|2
The Clifton Suspension Bridge|Bristol|2
The Hollywood Walk of Fame|Los Angeles|1
Fisherman's Wharf|San Francisco|2
The French Quarter|New Orleans|2`, [{ t: 'geo', s: 'place', d: 'tier', low: 1, a: 'city', k: 'what', q: ['Which city is home to {what}?', 'In which city would you find {what}?'] }]);

  // places people actually know: city | country
  Bank.table('city', 'city country tier', `Barcelona|Spain|1
Milan|Italy|1
Munich|Germany|1
Marseille|France|1
Porto|Portugal|2
Rotterdam|Netherlands|2
Antwerp|Belgium|2
Zurich|Switzerland|1
Geneva|Switzerland|2
Salzburg|Austria|2
Krakow|Poland|2
Dubrovnik|Croatia|2
Gothenburg|Sweden|2
Bergen|Norway|3
Istanbul|Turkey|1
St Petersburg|Russia|1
Toronto|Canada|1
Vancouver|Canada|1
Melbourne|Australia|1
Perth|Australia|2
Auckland|New Zealand|1
Cape Town|South Africa|1
Casablanca|Morocco|2
Alexandria|Egypt|2
Lagos|Nigeria|2
Mombasa|Kenya|3
Zanzibar City|Tanzania|2
Mumbai|India|1
Kolkata|India|2
Karachi|Pakistan|2
Dubai|United Arab Emirates|1
Osaka|Japan|1
Kyoto|Japan|2
Busan|South Korea|2
Shanghai|China|1
Chiang Mai|Thailand|3
Ho Chi Minh City|Vietnam|2
Rio de Janeiro|Brazil|1
São Paulo|Brazil|2
Cancún|Mexico|1
Tijuana|Mexico|2
Medellín|Colombia|2
Cusco|Peru|3
Guayaquil|Ecuador|3
Odesa|Ukraine|2
Lviv|Ukraine|3
Split|Croatia|3
Thessaloniki|Greece|3
Cork|Ireland|1
Galway|Ireland|2
Seville|Spain|1
Naples|Italy|1
Hamburg|Germany|1
Lyon|France|1
Marrakesh|Morocco|1
Timbuktu|Mali|3
Aarhus|Denmark|3
Gdansk|Poland|2`, [{ t: 'geo', s: 'world', d: 'tier', a: 'country', k: 'city', q: ['Which country is {city} in?', 'You wake up in {city}. Which country are you in?'] }, { t: 'geo', s: 'world', d: 'tier', a: 'city', k: 'country', q: ['Which of these cities is in {country}?'] }]);

  // nature: thing | kind | where | tier
  Bank.table('nature', 'what kind where tier also', `The Nile|river|Africa|1|Tanzania
The Amazon|river|South America|1|Peru and Bolivia;Argentina and Brazil;Ecuador;Venezuela
The Thames|river|England|1
The Seine|river|France|1
The Mississippi|river|United States|1|Canada and the USA
The Ganges|river|India|1
The Yangtze|river|China|1
The Zambezi|river|Africa|2|Zambia and Zimbabwe;southern Africa
The Volga|river|Russia|2
The Murray|river|Australia|2
The Tiber|river|Italy|2
The Shannon|river|Ireland|2
The Tagus|river|Spain and Portugal|3
The Spree|river|Germany|3|Czech Republic
The Vltava|river|Czech Republic|3
The Sahara|desert|Africa|1
The Gobi|desert|Mongolia and China|1
The Atacama|desert|Chile|2|South America;Peru and Bolivia
The Kalahari|desert|southern Africa|2|Africa;Zambia and Zimbabwe
The Mojave|desert|United States|2|Canada and the USA
Mount Everest|mountain|Nepal and China|1
Kilimanjaro|mountain|Tanzania|1|Africa
Mont Blanc|mountain|France and Italy|1
Ben Nevis|mountain|Scotland|1
Snowdon (Yr Wyddfa)|mountain|Wales|1
Mount Vesuvius|volcano|Italy|1
Mount Etna|volcano|Sicily|1|Italy
Krakatoa|volcano|Indonesia|2
Mount St Helens|volcano|United States|2|Canada and the USA
Popocatépetl|volcano|Mexico|3
Cotopaxi|volcano|Ecuador|3|South America
Eyjafjallajökull|volcano|Iceland|2
Niagara Falls|waterfall|Canada and the USA|1|United States
Victoria Falls|waterfall|Zambia and Zimbabwe|1|Africa;southern Africa
Angel Falls|waterfall|Venezuela|2|South America
Iguazu Falls|waterfall|Argentina and Brazil|2|South America
Loch Ness|lake|Scotland|1
Lake Como|lake|Italy|2
Lake Titicaca|lake|Peru and Bolivia|1|South America
Lake Baikal|lake|Russia|2
Lake Garda|lake|Italy|2
Windermere|lake|England|1
The Great Barrier Reef|reef|Australia|1
The Black Forest|forest|Germany|2
Sherwood Forest|forest|England|1
The Grand Canyon|canyon|United States|1|Canada and the USA`, [
    { t: 'geo', s: 'nature', d: 'tier', low: 1, a: 'where', k: 'what', q: ['Where would you find {what}?', 'Where in the world is {what}?'] },
    { t: 'geo', s: 'nature', d: 2, a: 'kind', k: 'what', need: 'ask', q: ['What kind of thing is {what}?'] }
  ]);
  Bank.most('riverlen', { t: 'geo', s: 'nature', d: 3, q: 'Which of these rivers is the longest?', unit: 'km long', gap: 1.12, ask: 'Guess how long this river is', per: 'km' }, `Nile|6650
Amazon|6400
Yangtze|6300
Yellow River|5464
Congo|4700
Mekong|4350
Niger|4180
Volga|3530
Danube|2850
Ganges|2525
Rhine|1230
Loire|1006
Tagus|1007
Seine|775
Shannon|360
Severn|354
Thames|346`);
  Bank.most('mount', { t: 'geo', s: 'nature', d: 2, q: 'Which of these mountains is the tallest?', low: 'Which of these mountains is the smallest?', unit: 'metres high', gap: 1.08, ask: 'Guess the height', per: 'metres' }, `Mount Everest|8849
K2|8611
Kilimanjaro|5895
Mont Blanc|4806
Matterhorn|4478
Mount Fuji|3776
Mount Etna|3400
Zugspitze|2962
Mount Olympus|2918
Ben Nevis|1345
Snowdon (Yr Wyddfa)|1085
Table Mountain|1085
Slieve Donard|850
Vesuvius|1281
Aconcagua|6961
Denali|6190`);
  Bank.most('landarea', { t: 'geo', s: 'world', d: 2, q: 'Which of these countries is the biggest?', low: 'Which of these countries is the smallest?', unit: 'square kilometres', gap: 1.25 }, `Russia|17098000
Canada|9985000
United States|9834000
China|9597000
Brazil|8516000
Australia|7692000
India|3287000
Argentina|2780000
Algeria|2382000
Mexico|1964000
Egypt|1002000
Nigeria|924000
Turkey|784000
France|552000
Spain|506000
Sweden|450000
Germany|358000
Japan|378000
Italy|301000
New Zealand|268000
United Kingdom|244000
Greece|132000
Portugal|92000
Ireland|70000
Switzerland|41000
Belgium|30500
Jamaica|11000
Luxembourg|2586
Singapore|735
Malta|316
Liechtenstein|160
San Marino|61
Monaco|2
Vatican City|0.5`);
  Bank.most('building', { t: 'geo', s: 'place', d: 2, q: 'Which of these is the tallest?', low: 'Which of these is the shortest?', unit: 'metres tall', gap: 1.08, ask: 'Guess the height', per: 'metres' }, `Burj Khalifa|828
Shanghai Tower|632
Empire State Building|443
CN Tower|553
Petronas Towers|452
Eiffel Tower|330
The Shard|310
Blackpool Tower|158
The London Eye|135
Great Pyramid of Giza|139
Statue of Liberty (with its base)|93
Big Ben's tower|96
Leaning Tower of Pisa|57
Nelson's Column|52
Angel of the North|20
Christ the Redeemer (with its base)|38`);

  // Britain and Ireland
  Bank.table('uktown', 'town county tier', `Brighton|East Sussex|1
Southend-on-Sea|Essex|2
Blackpool|Lancashire|1
Scarborough|North Yorkshire|2
Bournemouth|Dorset|2
Norwich|Norfolk|1
Ipswich|Suffolk|2
Canterbury|Kent|1
Newquay|Cornwall|1
Penzance|Cornwall|2
Exeter|Devon|1
Torquay|Devon|2
Windsor|Berkshire|1
Guildford|Surrey|2
Watford|Hertfordshire|2
Stoke-on-Trent|Staffordshire|2
Stratford-upon-Avon|Warwickshire|2
Salisbury|Wiltshire|2
Cheltenham|Gloucestershire|2
Great Yarmouth|Norfolk|2
Skegness|Lincolnshire|2
Whitby|North Yorkshire|2
Matlock|Derbyshire|3
Bletchley|Buckinghamshire|3
Winchester|Hampshire|2
Colchester|Essex|2
Durham|County Durham|1
Carlisle|Cumbria|2`, [{ t: 'geo', s: 'uk', d: 'tier', dd: 1, a: 'county', k: 'town', q: ['Which county is {town} in?', 'You are eating chips in {town}. Which county are you in?'] }]);
  Bank.table('ukriver', 'city river tier', `London|Thames|1
Newcastle|Tyne|1
Liverpool|Mersey|1
Glasgow|Clyde|1
Cardiff|Taff|2
Bristol|Avon|2
Dublin|Liffey|2
Belfast|Lagan|3
York|Ouse|2
Sheffield|Don|3
Norwich|Wensum|3
Leeds|Aire|3
Exeter|Exe|2
Durham|Wear|3
Nottingham|Trent|2
Shrewsbury|Severn|3
Manchester|Irwell|3`, [{ t: 'geo', s: 'uk', d: 'tier', dd: 1, a: 'river', k: 'city', q: ['Which river runs through {city}?'] }]);
  Bank.table('accent', 'who place tier', `Geordies|Newcastle|1
Scousers|Liverpool|1
Brummies|Birmingham|1
Mancunians|Manchester|1
Glaswegians|Glasgow|1
Cockneys|the East End of London|1
Aberdonians|Aberdeen|2
Mackems|Sunderland|2
Loiners|Leeds|3
Novocastrians|Newcastle|3
Dubliners|Dublin|1
Bristolians|Bristol|1`, [{ t: 'geo', s: 'uk', d: 'tier', a: 'place', k: 'who', q: ['Where do {who} come from?', 'If you met a gang of {who}, where would they be from?'] }]);
  Bank.set('geo', 'uk', 1, 'in Scotland', 'Aberdeen, Dundee, Inverness, Stirling, Perth, Falkirk, Kilmarnock, Fort William', 'Swansea, Durham, Bangor, Carlisle, Wrexham, Sunderland, Londonderry, Hartlepool');
  Bank.set('geo', 'uk', 2, 'in Wales', 'Swansea, Wrexham, Llandudno, Aberystwyth, Newport, Barry, Tenby, Merthyr Tydfil', 'Hereford, Shrewsbury, Chester, Bristol, Inverness, Torquay, Ludlow, Telford');
  Bank.set('geo', 'uk', 2, 'a real place in Britain', 'Barton in the Beans, Great Snoring, Nether Wallop, Upton Snodsbury, Westward Ho!, Pity Me, Ugley, Giggleswick, Matching Tye, Wetwang, Droop, Loose Bottom', 'Lower Trumpton, Greater Burping, Soggy Trousers, Upper Biscuit, Little Kebabbing, Nether Blubber, Wobble-on-Sea, Much Sweating');
  Bank.set('geo', 'uk', 1, 'a London Underground line', 'Bakerloo, Central, Jubilee, Piccadilly, Victoria, Northern, District, Circle, Metropolitan', 'Trafalgar, Chelsea, Olympic, Kensington, Wembley, Camden, Regent, Paddington');
  Bank.set('geo', 'nature', 2, 'one of the seven continents', 'Africa, Asia, Europe, Antarctica, North America, South America, Australia', 'The Arctic, Greenland, Scandinavia, India, The Caribbean, The Middle East');
  Bank.set('geo', 'world', 2, 'an island', 'Cyprus, Sri Lanka, Madagascar, Iceland, Jamaica, Malta, Cuba, Ireland, Taiwan, Tasmania, Sicily, Corsica', 'Portugal, Panama, Qatar, Denmark, Belize, Monaco, Gibraltar, Italy');
  Bank.set('geo', 'world', 3, 'a landlocked country (no sea at all)', 'Switzerland, Austria, Nepal, Bolivia, Mongolia, Hungary, Paraguay, Chad, Laos, Zambia, Czech Republic, Slovakia', 'Belgium, Slovenia, Croatia, Ecuador, Peru, Germany, Poland, Kenya, Cambodia, Romania');
  Bank.set('geo', 'world', 2, 'in Scandinavia', 'Norway, Sweden, Denmark', 'Estonia, Belgium, Poland, Switzerland, Latvia, Austria');
  Bank.set('geo', 'world', 2, 'a US state', 'Ohio, Texas, Nevada, Utah, Maine, Florida, Kansas, Idaho, Oregon, Alaska, Hawaii, Delaware, Montana', 'Ontario, Chicago, Las Vegas, Boston, Toronto, Detroit, Seattle, Houston, Alberta, Miami');
  Bank.set('geo', 'world', 2, 'a Greek island', 'Crete, Rhodes, Corfu, Santorini, Mykonos, Kos, Zante, Kefalonia', 'Ibiza, Malta, Capri, Sardinia, Menorca, Madeira, Elba, Lanzarote');
  Bank.set('geo', 'world', 2, 'one of the Canary Islands', 'Tenerife, Lanzarote, Fuerteventura, Gran Canaria, La Gomera, La Palma', 'Majorca, Ibiza, Madeira, Menorca, Corsica, Zante, Malta');
  Bank.set('geo', 'flag', 2, '!countries has a flag with no red on it', 'Jamaica, Greece, Finland, Sweden, Ukraine, Argentina, Brazil, Kazakhstan, Nigeria, Ireland', 'Norway, France, Portugal, Canada, Japan, Turkey, Spain, Peru, Denmark, China, Vietnam');
  Bank.set('geo', 'flag', 2, '!countries has a star on its flag', 'Australia, China, Vietnam, Cuba, Chile, Somalia, Morocco, Senegal, Ghana, Turkey', 'Canada, Jamaica, South Africa, Kenya, Greece, Sweden, Japan, Argentina, India, Lebanon');

  Bank.table('state', 'state cap nick tier', `California|Sacramento|The Golden State|2
Texas|Austin|The Lone Star State|2
Florida|Tallahassee|The Sunshine State|2
New York|Albany|The Empire State|2
Hawaii|Honolulu|The Aloha State|1
Alaska|Juneau|The Last Frontier|2
Nevada|Carson City|The Silver State|3
Georgia|Atlanta|The Peach State|2
Massachusetts|Boston|The Bay State|2
Colorado|Denver|The Centennial State|2
Arizona|Phoenix|The Grand Canyon State|1
Tennessee|Nashville|The Volunteer State|2
Utah|Salt Lake City|The Beehive State|2
Illinois|Springfield|The Prairie State|3
Louisiana|Baton Rouge|The Pelican State|3
Idaho|Boise|The Gem State|3
Ohio|Columbus|The Buckeye State|3
Wisconsin|Madison|The Badger State|3
Oregon|Salem|The Beaver State|3
Washington|Olympia|The Evergreen State|3`, [
    { t: 'geo', s: 'cap', d: 3, a: 'cap', k: 'state', q: ['What is the capital of the US state of {state}?'] },
    { t: 'geo', s: 'world', d: 'tier', a: 'state', k: 'nick', q: ['Which US state is nicknamed "{nick}"?'] }
  ]);
  Bank.table('emblem', 'country beast tier', `Australia|Kangaroo|1
New Zealand|Kiwi|1
Scotland|Unicorn|2
Wales|Red dragon|1
China|Giant panda|1
India|Bengal tiger|1
Canada|Beaver|1
United States|Bald eagle|1
Russia|Brown bear|1
France|Cockerel|2
England|Lion|1
Spain|Bull|1
South Africa|Springbok|2
Thailand|Elephant|2
Mauritius|Dodo|2
Peru|Vicuña|3
Indonesia|Komodo dragon|2`, [{ t: 'geo', s: 'world', d: 'tier', a: 'beast', k: 'country', q: ['Which animal is a national symbol of {country}?'] }, { t: 'geo', s: 'world', d: 'tier', a: 'country', k: 'beast', q: ['Which country has the {beast} as a national animal?'] }]);

  Bank.lines('geo', 'world', `1|What is the largest ocean on Earth?|Pacific|Atlantic|Indian|Arctic|It covers about a third of the planet.
1|Which country is shaped like a boot?|Italy|Spain|Greece|Norway|And it looks like it is kicking Sicily.
1|Which country has the most people?|India|China|United States|Indonesia|India overtook China in 2023.
1|What is the smallest country in the world?|Vatican City|Monaco|San Marino|Malta|You could fit it inside a golf course.
1|What is the largest country in the world?|Russia|Canada|China|United States|It has eleven time zones.
2|Which language has the most native speakers?|Mandarin Chinese|English|Spanish|Hindi
2|What is the largest desert in the world?|Antarctica|The Sahara|The Gobi|The Kalahari|A desert is anywhere with hardly any rain or snow. Antarctica counts!
1|What is the largest hot desert in the world?|The Sahara|The Gobi|The Atacama|The Mojave
1|Which line runs round the middle of the Earth?|The Equator|The Prime Meridian|The Tropic of Cancer|The Date Line
2|How many time zones does China officially use?|1|3|5|9|The whole country runs on Beijing time.
2|Which country used to be called Siam?|Thailand|Vietnam|Cambodia|Laos
2|Which country used to be called Ceylon?|Sri Lanka|Maldives|Myanmar|Bangladesh
3|Which country used to be called Upper Volta?|Burkina Faso|Mali|Ghana|Togo
2|What was Istanbul called before it was Istanbul?|Constantinople|Carthage|Alexandria|Troy
2|Which city is in both Europe and Asia?|Istanbul|Moscow|Athens|Cairo
2|Which two countries share the longest border in the world?|Canada and the USA|Russia and China|Chile and Argentina|India and Bangladesh
3|Which country has the most pyramids?|Sudan|Egypt|Mexico|Peru|Sudan has more than 200, about twice as many as Egypt.
2|Which country has the most islands?|Sweden|Indonesia|Greece|Philippines|Sweden counts over 260,000 of them. Most have nobody on them.
2|Which country has the longest coastline?|Canada|Australia|Norway|Russia
2|What colour is the "Black Box" on a plane?|Orange|Black|Yellow|Silver|Bright orange, so it is easy to find.
1|In which country would you find the city of Las Vegas?|United States|Mexico|Spain|Argentina
2|Which African country was never colonised, apart from a short Italian occupation?|Ethiopia|Kenya|Ghana|Nigeria
2|Which European country has no army?|Iceland|Belgium|Portugal|Finland
3|What is the only country whose flag is not a rectangle or a square?|Nepal|Bhutan|Switzerland|Qatar|It is made of two stacked triangles.
2|Which country gave the Statue of Liberty to the USA?|France|Britain|Italy|Spain
2|Mount Everest is in which mountain range?|The Himalayas|The Andes|The Alps|The Rockies
2|Which ocean is the Bermuda Triangle in?|Atlantic|Pacific|Indian|Southern
2|Which sea is so salty that you float like a beach ball?|The Dead Sea|The Red Sea|The Black Sea|The North Sea|It is nearly ten times saltier than the ocean.
1|Which country has a maple leaf on its flag?|Canada|Lebanon|Austria|Switzerland
2|Which country has a cedar tree on its flag?|Lebanon|Cyprus|Israel|Canada
2|What are the two colours of the Swiss flag?|Red and white|Blue and white|Red and yellow|Green and white
2|Which city is known as the Big Apple?|New York|Chicago|Los Angeles|Boston
2|Which city is known as the Eternal City?|Rome|Paris|Athens|Cairo
2|Which is the only continent with no snakes at all?|Antarctica|Europe|Australia|South America
3|Which country produces the most coffee?|Brazil|Colombia|Italy|Ethiopia
2|Which country drinks the most tea per person?|Turkey|United Kingdom|China|India|Turks get through several little glasses a day each. The UK is close behind.
2|Bondi, Copacabana and Waikiki are all famous what?|Beaches|Dances|Cocktails|Mountains
3|What is the driest inhabited continent?|Australia|Africa|Asia|South America
2|Which country eats the most chocolate per person?|Switzerland|Belgium|United States|Italy|Close to nine kilos each, every year. Heroes.
3|Which country is made up of more than 7,000 islands and named after a Spanish king?|Philippines|Indonesia|Maldives|Fiji|King Philip II.
1|In which direction does the sun rise?|East|West|North|South`);
  Bank.lines('geo', 'uk', `1|What is the longest river in the UK?|The Severn|The Thames|The Trent|The Mersey|It beats the Thames by a few miles.
1|What is the tallest mountain in the UK?|Ben Nevis|Snowdon|Scafell Pike|Slieve Donard
2|What is the tallest mountain in England?|Scafell Pike|Snowdon|Helvellyn|Ben Nevis
1|What is the capital of Scotland?|Edinburgh|Glasgow|Aberdeen|Dundee
1|What is the capital of Wales?|Cardiff|Swansea|Newport|Bangor
1|What is the capital of Northern Ireland?|Belfast|Dublin|Derry|Newry
2|What is the smallest city in the UK?|St Davids|Ely|Wells|Truro|Fewer than 2,000 people live there.
2|Which British city has more miles of canal than Venice, or so it claims?|Birmingham|Manchester|London|Bristol
2|Which London station is home to a famous bear statue?|Paddington|Waterloo|Euston|King's Cross
2|In which county is Land's End?|Cornwall|Devon|Dorset|Kent
2|What is the largest lake in the UK by area?|Lough Neagh|Loch Ness|Windermere|Loch Lomond
2|Which sea is between Britain and Denmark?|The North Sea|The Irish Sea|The Baltic Sea|The Celtic Sea
2|Which island lies between England and Ireland and is famous for motorbike races?|Isle of Man|Isle of Wight|Anglesey|Jersey
2|Which British seaside town has a tower that looks like a small Eiffel Tower?|Blackpool|Brighton|Southport|Margate
2|What is a Cornish pasty's home county?|Cornwall|Devon|Somerset|Kent|The clue is in the pasty.
3|What is the village with the longest name in Britain in?|Wales|Scotland|Cornwall|Ireland|Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch, on Anglesey.
2|Which bridge opens in the middle to let tall ships through on the Thames?|Tower Bridge|London Bridge|Westminster Bridge|Millennium Bridge
1|What colour are London's most famous buses?|Red|Green|Blue|Yellow
2|What is the nearest city to Stonehenge?|Salisbury|Bath|Oxford|Bristol
2|Which English city is famous for its Roman baths?|Bath|York|Chester|Lincoln
2|How many countries make up the United Kingdom?|4|3|2|5`);
  Bank.lines('geo', 'nature', `1|What is the longest river in South America?|The Amazon|The Nile|The Orinoco|The Paraná
2|What is the deepest known part of the ocean?|The Mariana Trench|The Bermuda Triangle|The Puerto Rico Trench|The Great Blue Hole|Nearly 11 kilometres straight down.
2|What is the biggest island in the world?|Greenland|Australia|Madagascar|Borneo|Australia is counted as a continent.
2|Which mountains separate France and Spain?|The Pyrenees|The Alps|The Dolomites|The Carpathians
2|Which mountain range runs all the way down South America?|The Andes|The Rockies|The Himalayas|The Atlas
2|What do you call a piece of land with water on three sides?|Peninsula|Island|Isthmus|Lagoon
2|What is a tsunami?|A giant sea wave|A hot wind|A sand dune|A type of volcano
2|What is the hot stuff inside a volcano called before it comes out?|Magma|Lava|Ash|Gravy|It only becomes lava once it escapes.
2|What does a seismologist study?|Earthquakes|Clouds|Rivers|Caves
3|What is the saltiest of these?|The Dead Sea|The Atlantic Ocean|The Baltic Sea|The Caribbean Sea
2|Which of these is a real type of cloud?|Cumulonimbus|Fluffalus|Stratoblob|Nimbopuff
2|What do you call the point directly above an earthquake's starting place?|Epicentre|Eye|Crater|Summit
3|What is the world's largest lake by area?|The Caspian Sea|Lake Superior|Lake Victoria|Lake Baikal
3|What is the deepest lake in the world?|Lake Baikal|Lake Superior|Loch Ness|Lake Tanganyika
1|What do you call a mountain that can erupt?|Volcano|Glacier|Canyon|Iceberg
2|How much of an iceberg is usually hidden under the water?|About 90%|About 50%|About 25%|About 10%
2|What are stalactites?|Rock icicles hanging from a cave roof|Rock spikes growing up from a cave floor|Fossil teeth|Frozen waterfalls|Stalactites hold TIGHT to the ceiling.`);
  Bank.guess(`How tall is the Eiffel Tower, to the very top?|330|100|600|metres|1|About as tall as 165 very large men standing on each other's heads.
How many countries are in the United Nations?|193|80|260|countries|1
How many steps are there to the top of the Eiffel Tower?|1665|300|3000|steps|5|Most people take the lift. We would.
How deep is the deepest point in the ocean?|10935|3000|16000|metres|25|The Challenger Deep in the Mariana Trench.
How far is it from London to New York, in a straight line?|5570|2000|10000|km|20
How many islands make up Greece, counting every little one?|6000|200|12000|islands|50|Only about 227 have anyone living on them.
What is the hottest air temperature ever officially recorded on Earth?|56.7|35|80|°C|0.1|Death Valley, California, in 1913.
What is the coldest temperature ever recorded on the ground on Earth?|-89.2|-150|-30|°C|0.1|Vostok Station, Antarctica, in 1983.
How long is the Great Wall of China in total?|21196|2000|40000|km|50|That counts every branch and ruined bit.
How long is the Channel Tunnel?|50.5|10|120|km|0.5
How many windows does the Burj Khalifa have?|24348|3000|50000|windows|50|Imagine cleaning them.
How tall is the Statue of Liberty from her feet to her torch?|46|15|120|metres|1
How many letters are in the full name of the Welsh village Llanfairpwll...?|58|20|90|letters|1
How many people live in Vatican City, roughly?|800|50|5000|people|10
How far round is the Earth at the Equator?|40075|10000|80000|km|50
How many US states are there?|50|30|70|states|1
How many official languages does South Africa have?|12|1|25|languages|1|Sign language became the twelfth in 2023.`);
})();
