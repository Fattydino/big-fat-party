/* Songs, bands and singers. */
(() => {
  // song | who | year | tier | kind of act (m = man, w = woman, b = band/group)
  Bank.table('song', 'song who year tier kind also', `Billie Jean|Michael Jackson|1983|1|m
Thriller|Michael Jackson|1983|1|m
Beat It|Michael Jackson|1983|2|m
Smooth Criminal|Michael Jackson|1988|2|m
Bohemian Rhapsody|Queen|1975|1|b
We Will Rock You|Queen|1977|1|b
Another One Bites the Dust|Queen|1980|2|b
Don't Stop Me Now|Queen|1979|1|b
Dancing Queen|ABBA|1976|1|b
Mamma Mia|ABBA|1975|1|b
Waterloo|ABBA|1974|1|b
Hey Jude|The Beatles|1968|1|b
Yellow Submarine|The Beatles|1966|1|b
Let It Be|The Beatles|1970|1|b
Here Comes the Sun|The Beatles|1969|2|b
Twist and Shout|The Beatles|1963|2|b
Satisfaction|The Rolling Stones|1965|2|b
Paint It Black|The Rolling Stones|1966|2|b
Imagine|John Lennon|1971|1|m|Ariana Grande;The Beatles
Rocket Man|Elton John|1972|1|m
I'm Still Standing|Elton John|1983|1|m
Tiny Dancer|Elton John|1971|3|m
Space Oddity|David Bowie|1969|2|m
Let's Dance|David Bowie|1983|2|m
Jailhouse Rock|Elvis Presley|1957|1|m
Hound Dog|Elvis Presley|1956|2|m
Suspicious Minds|Elvis Presley|1969|2|m
Superstition|Stevie Wonder|1972|2|m
Respect|Aretha Franklin|1967|2|w
I Will Survive|Gloria Gaynor|1978|1|w
Stayin' Alive|Bee Gees|1977|1|b
Y.M.C.A.|Village People|1978|1|b
September|Earth, Wind & Fire|1978|2|b
Le Freak|Chic|1978|3|b
Hotel California|Eagles|1977|2|b
Stairway to Heaven|Led Zeppelin|1971|2|b
Another Brick in the Wall|Pink Floyd|1979|2|b
Go Your Own Way|Fleetwood Mac|1976|2|b
Dreams|Fleetwood Mac|1977|2|b|The Cranberries
Sweet Caroline|Neil Diamond|1969|1|m
Piano Man|Billy Joel|1973|2|m
Uptown Girl|Billy Joel|1983|2|m
Born to Run|Bruce Springsteen|1975|2|m
Born in the U.S.A.|Bruce Springsteen|1984|2|m
Livin' on a Prayer|Bon Jovi|1986|1|b
Sweet Child o' Mine|Guns N' Roses|1987|1|b
Highway to Hell|AC/DC|1979|1|b
Back in Black|AC/DC|1980|2|b
Thunderstruck|AC/DC|1990|2|b
Enter Sandman|Metallica|1991|2|b
Jump|Van Halen|1983|2|b|Madonna
The Final Countdown|Europe|1986|1|b
Eye of the Tiger|Survivor|1982|1|b
Don't Stop Believin'|Journey|1981|1|b
Africa|Toto|1982|1|b
Take On Me|a-ha|1985|1|b
Every Breath You Take|The Police|1983|2|b
Roxanne|The Police|1978|2|b
With or Without You|U2|1987|2|b
Beautiful Day|U2|2000|2|b
Girls Just Want to Have Fun|Cyndi Lauper|1983|1|w
Like a Virgin|Madonna|1984|1|w
Vogue|Madonna|1990|2|w
Papa Don't Preach|Madonna|1986|3|w
I Wanna Dance with Somebody|Whitney Houston|1987|1|w
I Will Always Love You|Whitney Houston|1992|1|w
Wake Me Up Before You Go-Go|Wham!|1984|1|b
Careless Whisper|George Michael|1984|1|m
Faith|George Michael|1987|2|m|Stevie Wonder;Ariana Grande
Never Gonna Give You Up|Rick Astley|1987|1|m
Purple Rain|Prince|1984|1|m
Kiss|Prince|1986|2|m
Karma Chameleon|Culture Club|1983|2|b
Don't You Want Me|The Human League|1981|3|b
Tainted Love|Soft Cell|1981|2|b
Total Eclipse of the Heart|Bonnie Tyler|1983|2|w
What's Love Got to Do with It|Tina Turner|1984|2|w
The Best|Tina Turner|1989|1|w
Our House|Madness|1982|2|b
Come On Eileen|Dexys Midnight Runners|1982|2|b
Walk Like an Egyptian|The Bangles|1986|2|b
Summer of '69|Bryan Adams|1985|1|m
(Everything I Do) I Do It for You|Bryan Adams|1991|2|m
U Can't Touch This|MC Hammer|1990|1|m
Ice Ice Baby|Vanilla Ice|1990|1|m
Smells Like Teen Spirit|Nirvana|1991|1|b
Losing My Religion|R.E.M.|1991|2|b
Creep|Radiohead|1992|2|b|TLC
What Is Love|Haddaway|1993|2|m
Zombie|The Cranberries|1994|2|b
Wonderwall|Oasis|1995|1|b
Don't Look Back in Anger|Oasis|1996|1|b
Champagne Supernova|Oasis|1995|3|b
Country House|Blur|1995|2|b
Song 2|Blur|1997|2|b
Parklife|Blur|1994|2|b
Common People|Pulp|1995|2|b
Wannabe|Spice Girls|1996|1|b
Spice Up Your Life|Spice Girls|1997|1|b
2 Become 1|Spice Girls|1996|2|b
Back for Good|Take That|1995|2|b
Never Forget|Take That|1995|3|b
Macarena|Los del Río|1995|2|b
Barbie Girl|Aqua|1997|1|b
Tubthumping|Chumbawamba|1997|2|b
Bitter Sweet Symphony|The Verve|1997|2|b
Angels|Robbie Williams|1997|1|m|The xx
Let Me Entertain You|Robbie Williams|1998|2|m
Rock DJ|Robbie Williams|2000|2|m
My Heart Will Go On|Celine Dion|1997|1|w
Man! I Feel Like a Woman!|Shania Twain|1997|1|w
That Don't Impress Me Much|Shania Twain|1998|2|w
Torn|Natalie Imbruglia|1997|2|w|Ariana Grande
Livin' la Vida Loca|Ricky Martin|1999|1|m
...Baby One More Time|Britney Spears|1998|1|w
Oops!... I Did It Again|Britney Spears|2000|1|w
Toxic|Britney Spears|2003|1|w
Genie in a Bottle|Christina Aguilera|1999|2|w
I Want It That Way|Backstreet Boys|1999|1|b
Bye Bye Bye|*NSYNC|2000|2|b
Say My Name|Destiny's Child|1999|2|b
Survivor|Destiny's Child|2001|2|b
No Scrubs|TLC|1999|2|b
Believe|Cher|1998|1|w
Smooth|Santana|1999|3|b
Mambo No. 5|Lou Bega|1999|1|m
Blue (Da Ba Dee)|Eiffel 65|1998|2|b
Who Let the Dogs Out|Baha Men|2000|1|b
The Real Slim Shady|Eminem|2000|1|m
Stan|Eminem|2000|2|m
Lose Yourself|Eminem|2002|1|m
Without Me|Eminem|2002|2|m
Yellow|Coldplay|2000|1|b
Clocks|Coldplay|2002|2|b
Viva la Vida|Coldplay|2008|1|b
Fix You|Coldplay|2005|1|b
Can't Get You Out of My Head|Kylie Minogue|2001|1|w
The Loco-Motion|Kylie Minogue|1988|3|w
Murder on the Dancefloor|Sophie Ellis-Bextor|2001|2|w
It Wasn't Me|Shaggy|2000|2|m
Asereje (The Ketchup Song)|Las Ketchup|2002|2|b
Whenever, Wherever|Shakira|2001|2|w
Hips Don't Lie|Shakira|2006|1|w
Waka Waka|Shakira|2010|1|w
In da Club|50 Cent|2003|1|m
Hot in Herre|Nelly|2002|2|m
Yeah!|Usher|2004|2|m
Crazy in Love|Beyoncé|2003|1|w
Single Ladies|Beyoncé|2008|1|w
Halo|Beyoncé|2008|2|w
Texas Hold 'Em|Beyoncé|2024|1|w
Hey Ya!|OutKast|2003|1|b
Seven Nation Army|The White Stripes|2003|1|b
Mr. Brightside|The Killers|2003|1|b
Somebody Told Me|The Killers|2004|2|b
Where Is the Love?|Black Eyed Peas|2003|2|b
I Gotta Feeling|Black Eyed Peas|2009|1|b
American Idiot|Green Day|2004|2|b
Boulevard of Broken Dreams|Green Day|2004|2|b
In the End|Linkin Park|2001|2|b
Numb|Linkin Park|2003|2|b|U2
How You Remind Me|Nickelback|2001|2|b
All the Small Things|Blink-182|1999|2|b
Take Me Out|Franz Ferdinand|2004|2|b
I Bet You Look Good on the Dancefloor|Arctic Monkeys|2005|1|b
Do I Wanna Know?|Arctic Monkeys|2013|2|b
Chelsea Dagger|The Fratellis|2006|2|b
Naïve|The Kooks|2006|3|b
Ruby|Kaiser Chiefs|2007|2|b
You're Beautiful|James Blunt|2005|1|m
Bad Day|Daniel Powter|2005|2|m|R.E.M.;Justin Bieber
Crazy|Gnarls Barkley|2006|2|b|Britney Spears;Aerosmith
Crazy Frog's Axel F|Crazy Frog|2005|1|m
Umbrella|Rihanna|2007|1|w
We Found Love|Rihanna|2011|1|w
Diamonds|Rihanna|2012|1|w
Rehab|Amy Winehouse|2006|1|w
Back to Black|Amy Winehouse|2006|2|w
Valerie|Amy Winehouse and Mark Ronson|2007|1|w
Gold Digger|Kanye West|2005|2|m
Stronger|Kanye West|2007|2|m|Britney Spears
Bleeding Love|Leona Lewis|2007|2|w
Hot n Cold|Katy Perry|2008|2|w
I Kissed a Girl|Katy Perry|2008|1|w
Firework|Katy Perry|2010|1|w
Roar|Katy Perry|2013|1|w
Poker Face|Lady Gaga|2008|1|w
Bad Romance|Lady Gaga|2009|1|w
Shallow|Lady Gaga and Bradley Cooper|2018|1|w
Low|Flo Rida|2007|2|m
Sex on Fire|Kings of Leon|2008|1|b
Use Somebody|Kings of Leon|2008|2|b
Dog Days Are Over|Florence + the Machine|2008|2|b
You've Got the Love|Florence + the Machine|2009|2|b
Bonkers|Dizzee Rascal|2009|2|m
Dance wiv Me|Dizzee Rascal|2008|3|m
Tik Tok|Kesha|2009|1|w
Fireflies|Owl City|2009|2|m
Party in the U.S.A.|Miley Cyrus|2009|1|w
Wrecking Ball|Miley Cyrus|2013|1|w
Flowers|Miley Cyrus|2023|1|w
Baby|Justin Bieber|2010|1|m
Sorry|Justin Bieber|2015|1|m|Madonna
Love Yourself|Justin Bieber|2015|1|m
Rolling in the Deep|Adele|2010|1|w
Someone Like You|Adele|2011|1|w
Skyfall|Adele|2012|1|w
Hello|Adele|2015|1|w|Oasis
Party Rock Anthem|LMFAO|2011|1|b
Moves like Jagger|Maroon 5|2011|1|b
Sugar|Maroon 5|2015|2|b
Price Tag|Jessie J|2011|2|w
Somebody That I Used to Know|Gotye|2011|1|m
Call Me Maybe|Carly Rae Jepsen|2011|1|w
Gangnam Style|Psy|2012|1|m
Some Nights|fun.|2012|3|b
Little Talks|Of Monsters and Men|2011|3|b
Ho Hey|The Lumineers|2012|2|b
Radioactive|Imagine Dragons|2012|2|b|Kings of Leon
Believer|Imagine Dragons|2017|1|b
Thunder|Imagine Dragons|2017|2|b
What Makes You Beautiful|One Direction|2011|1|b
Story of My Life|One Direction|2013|1|b
Best Song Ever|One Direction|2013|2|b
Black Magic|Little Mix|2015|2|b
Get Lucky|Daft Punk|2013|1|b
Around the World|Daft Punk|1997|2|b
One More Time|Daft Punk|2000|1|b
Blurred Lines|Robin Thicke|2013|2|m
Wake Me Up|Avicii|2013|1|m
Levels|Avicii|2011|2|m
Happy|Pharrell Williams|2013|1|m
Royals|Lorde|2013|2|w
Pompeii|Bastille|2013|2|b
The Fox (What Does the Fox Say?)|Ylvis|2013|1|b
All of Me|John Legend|2013|1|m
Stay with Me|Sam Smith|2014|1|
Rather Be|Clean Bandit|2014|1|b
Rockabye|Clean Bandit|2016|2|b
All About That Bass|Meghan Trainor|2014|1|w
Chandelier|Sia|2014|1|w
Cheap Thrills|Sia|2016|2|w
Take Me to Church|Hozier|2013|2|m
Budapest|George Ezra|2014|2|m
Shotgun|George Ezra|2018|1|m
Uptown Funk|Mark Ronson and Bruno Mars|2014|1|m
Grenade|Bruno Mars|2010|2|m
24K Magic|Bruno Mars|2016|1|m
Shake It Off|Taylor Swift|2014|1|w
Blank Space|Taylor Swift|2014|1|w
Love Story|Taylor Swift|2008|1|w
Anti-Hero|Taylor Swift|2022|1|w
Cruel Summer|Taylor Swift|2019|1|w
The A Team|Ed Sheeran|2011|2|m
Thinking Out Loud|Ed Sheeran|2014|1|m
Shape of You|Ed Sheeran|2017|1|m
Perfect|Ed Sheeran|2017|1|m|One Direction
Galway Girl|Ed Sheeran|2017|2|m
Bad Habits|Ed Sheeran|2021|1|m
Hotline Bling|Drake|2015|1|m
One Dance|Drake|2016|1|m
God's Plan|Drake|2018|1|m
Can't Feel My Face|The Weeknd|2015|2|m
Starboy|The Weeknd|2016|2|m
Blinding Lights|The Weeknd|2019|1|m
7 Years|Lukas Graham|2015|2|b
Lush Life|Zara Larsson|2015|2|w
This Girl|Kungs|2016|3|m
Despacito|Luis Fonsi and Daddy Yankee|2017|1|m
New Rules|Dua Lipa|2017|1|w
Don't Start Now|Dua Lipa|2019|1|w
Levitating|Dua Lipa|2020|1|w
Havana|Camila Cabello|2017|1|w
Señorita|Shawn Mendes and Camila Cabello|2019|2|m
Man's Not Hot|Big Shaq|2017|1|m
Shape of My Heart|Sting|1993|3|m|Backstreet Boys
Thank U, Next|Ariana Grande|2018|1|w
7 Rings|Ariana Grande|2019|1|w
Problem|Ariana Grande|2014|2|w
Someone You Loved|Lewis Capaldi|2018|1|m
Before You Go|Lewis Capaldi|2019|2|m
Bad Guy|Billie Eilish|2019|1|w
Birds of a Feather|Billie Eilish|2024|1|w
What Was I Made For?|Billie Eilish|2023|2|w
Old Town Road|Lil Nas X|2019|1|m
Montero|Lil Nas X|2021|2|m
Dance Monkey|Tones and I|2019|1|w
Vossi Bop|Stormzy|2019|2|m
Shut Up|Stormzy|2015|2|m|Black Eyed Peas
Location|Dave|2019|2|m
Sprinter|Dave and Central Cee|2023|1|m
Circles|Post Malone|2019|2|m
Rockstar|Post Malone|2017|2|m|Nickelback
Watermelon Sugar|Harry Styles|2019|1|m
As It Was|Harry Styles|2022|1|m
Adore You|Harry Styles|2019|2|m
Savage Love|Jawsh 685 and Jason Derulo|2020|3|m
Say So|Doja Cat|2020|2|w
Dynamite|BTS|2020|1|b
Butter|BTS|2021|2|b
How You Like That|BLACKPINK|2020|2|b
Drivers License|Olivia Rodrigo|2021|1|w
Good 4 U|Olivia Rodrigo|2021|1|w
Vampire|Olivia Rodrigo|2023|2|w
Heat Waves|Glass Animals|2020|1|b
Stay|The Kid LAROI and Justin Bieber|2021|2|m|Rihanna
Easy on Me|Adele|2021|1|w
Industry Baby|Lil Nas X|2021|3|m
About Damn Time|Lizzo|2022|1|w
Good as Hell|Lizzo|2016|2|w
Running Up That Hill|Kate Bush|1985|1|w
Wuthering Heights|Kate Bush|1978|2|w
Break My Soul|Beyoncé|2022|3|w
Unholy|Sam Smith and Kim Petras|2022|2|
Calm Down|Rema|2022|2|m
Escapism|RAYE|2022|2|w
Padam Padam|Kylie Minogue|2023|1|w
Dance the Night|Dua Lipa|2023|1|w
Paint the Town Red|Doja Cat|2023|2|w
Stick Season|Noah Kahan|2022|2|m
Lose Control|Teddy Swims|2023|2|m
Beautiful Things|Benson Boone|2024|1|m
Espresso|Sabrina Carpenter|2024|1|w
Please Please Please|Sabrina Carpenter|2024|2|w
Good Luck, Babe!|Chappell Roan|2024|1|w
Pink Pony Club|Chappell Roan|2020|2|w
Not Like Us|Kendrick Lamar|2024|1|m
HUMBLE.|Kendrick Lamar|2017|2|m
APT.|Rosé and Bruno Mars|2024|1|w
A Bar Song (Tipsy)|Shaboozey|2024|2|m
Golden|HUNTR/X|2025|1|b|Harry Styles
Ordinary|Alex Warren|2025|2|m
Abracadabra|Lady Gaga|2025|2|w`, [
    { t: 'song', s: 'who', d: 'tier', a: 'who', k: 'song', near: 'kind', q: ['Who had a hit with "{song}"?', 'Who sings "{song}"?', '"{song}" comes on at the chip shop. Whose song is it?'] },
    { t: 'song', s: 'who', d: 'tier', a: 'song', k: 'who', q: ['Which of these songs is by {who}?', 'You are at a gig by {who}. Which song do you hear?'] },
    { t: 'song', s: 'when', d: 'tier', dd: 1, a: 'year', year: 4, q: ['What year did "{song}" by {who} come out?', 'When was "{song}" by {who} released?'] }
  ]);
  // more than one real song or a famous cover: ask only the safe way round
  Bank.lines('song', 'mix', `1|Who sang the original "Hallelujah" before all the famous covers?|Leonard Cohen|Jeff Buckley|Bob Dylan|Elton John
2|Who wrote "I Will Always Love You" before Whitney Houston sang it?|Dolly Parton|Cher|Diana Ross|Barbra Streisand
2|"Valerie" was first recorded by which Liverpool band?|The Zutons|The Wombats|The Coral|The La's|Then Amy Winehouse made it a karaoke classic.
2|The video for "Take On Me" turns into what?|A pencil-drawn comic|A cartoon jungle|An oil painting|A video game`);

  // band | singer | from | guitarist or other | tier
  Bank.table('band', 'band front from tier size', `Queen|Freddie Mercury|London|1|4
Oasis|Liam Gallagher|Manchester|1|
Coldplay|Chris Martin|London|1|4
U2|Bono|Dublin|1|4
The Rolling Stones|Mick Jagger|London|1|
Nirvana|Kurt Cobain|Aberdeen, Washington|1|3
Foo Fighters|Dave Grohl|Seattle|1|
Green Day|Billie Joe Armstrong|California|2|3
Arctic Monkeys|Alex Turner|Sheffield|1|4
Blur|Damon Albarn|London|2|4
Radiohead|Thom Yorke|Oxfordshire|2|5
Pulp|Jarvis Cocker|Sheffield|2|
The Killers|Brandon Flowers|Las Vegas|2|4
Maroon 5|Adam Levine|Los Angeles|2|
Muse|Matt Bellamy|Devon|2|3
Aerosmith|Steven Tyler|Boston|2|5
Guns N' Roses|Axl Rose|Los Angeles|2|
AC/DC|Brian Johnson|Sydney|2|5
Metallica|James Hetfield|California|2|4
Iron Maiden|Bruce Dickinson|London|3|6
Black Sabbath|Ozzy Osbourne|Birmingham|1|4
Led Zeppelin|Robert Plant|London|2|4
The Who|Roger Daltrey|London|2|4
The Doors|Jim Morrison|Los Angeles|2|4
The Police|Sting|London|2|3
Blondie|Debbie Harry|New York|1|
No Doubt|Gwen Stefani|California|2|4
Paramore|Hayley Williams|Tennessee|2|
Florence + the Machine|Florence Welch|London|1|
The Smiths|Morrissey|Manchester|2|4
Joy Division|Ian Curtis|Greater Manchester|3|4
The Stone Roses|Ian Brown|Manchester|3|4
Simply Red|Mick Hucknall|Manchester|2|
Duran Duran|Simon Le Bon|Birmingham|2|5
Bon Jovi|Jon Bon Jovi|New Jersey|1|
Red Hot Chili Peppers|Anthony Kiedis|Los Angeles|2|4
Linkin Park|Chester Bennington|California|2|6
Imagine Dragons|Dan Reynolds|Las Vegas|2|
The 1975|Matty Healy|Cheshire|2|4
Elbow|Guy Garvey|Greater Manchester|3|
Kaiser Chiefs|Ricky Wilson|Leeds|2|5
Stereophonics|Kelly Jones|Wales|2|4
Manic Street Preachers|James Dean Bradfield|Wales|3|3
Snow Patrol|Gary Lightbody|Northern Ireland and Scotland|3|5
Westlife|Shane Filan|Ireland|2|
Boyzone|Ronan Keating|Dublin|1|5
The Cranberries|Dolores O'Riordan|Limerick|2|4
Culture Club|Boy George|London|1|4
Eurythmics|Annie Lennox|London|2|2
Fall Out Boy|Patrick Stump|Chicago|3|4
My Chemical Romance|Gerard Way|New Jersey|2|
Bastille|Dan Smith|London|3|4
Kasabian|Tom Meighan|Leicester|3|
Fontaines D.C.|Grian Chatten|Dublin|3|5
Pearl Jam|Eddie Vedder|Seattle|3|
R.E.M.|Michael Stipe|Georgia, USA|2|4
Genesis|Phil Collins|Surrey|2|
Mumford & Sons|Marcus Mumford|London|2|`, [
    { t: 'song', s: 'band', d: 'tier', a: 'front', k: 'band', q: ['Who is the famous lead singer of {band}?', 'Whose voice do you hear at the front of {band}?'] },
    { t: 'song', s: 'band', d: 'tier', a: 'band', k: 'front', q: ['{front} sang lead vocals in which band?'] }
  ]);
  Bank.table('bandhome', 'band town tier', `The Beatles|Liverpool|1
Oasis|Manchester|1
Arctic Monkeys|Sheffield|1
Black Sabbath|Birmingham|2
Duran Duran|Birmingham|3
Kaiser Chiefs|Leeds|2
Boyzone|Dublin|2
U2|Dublin|1
ABBA|Stockholm|1
Nirvana|Aberdeen, Washington|2
The Beach Boys|California|1
The Proclaimers|Scotland|2
Kasabian|Leicester|3
Massive Attack|Bristol|3
Blossoms|Stockport|3
The Specials|Coventry|3
Simple Minds|Glasgow|3
Franz Ferdinand|Glasgow|3
Stereophonics|Wales|2
Run-DMC|New York|3
Daft Punk|Paris|2
Kraftwerk|Düsseldorf|3
Rammstein|Berlin|3
AC/DC|Sydney|2`, [{ t: 'song', s: 'band', d: 'tier', a: 'town', k: 'band', q: ['Where are {band} from?', 'If you visited the home of {band}, where would you be?'] }]);
  Bank.table('group', 'who band tier', `Harry Styles|One Direction|1
Niall Horan|One Direction|1
Zayn Malik|One Direction|1
Beyoncé|Destiny's Child|1
Kelly Rowland|Destiny's Child|2
Justin Timberlake|*NSYNC|2
Nick Carter|Backstreet Boys|3
Robbie Williams|Take That|1
Gary Barlow|Take That|1
Victoria Beckham|Spice Girls|1
Geri Halliwell|Spice Girls|1
Mel B|Spice Girls|1
Cheryl|Girls Aloud|2
Jade Thirlwall|Little Mix|2
Perrie Edwards|Little Mix|2
Ringo Starr|The Beatles|1
George Harrison|The Beatles|1
Paul McCartney|The Beatles|1
Keith Richards|The Rolling Stones|1
Charlie Watts|The Rolling Stones|2
Brian May|Queen|1
Roger Taylor|Queen|2
Noel Gallagher|Oasis|1
George Michael|Wham!|1
Andrew Ridgeley|Wham!|2
Phil Collins|Genesis|2
Slash|Guns N' Roses|1
Jimmy Page|Led Zeppelin|2
Dave Grohl (on drums)|Nirvana|2
Flea|Red Hot Chili Peppers|2
The Edge|U2|2
Fergie|Black Eyed Peas|2
will.i.am|Black Eyed Peas|1
Camila Cabello|Fifth Harmony|2
Agnetha Fältskog|ABBA|2
Björn Ulvaeus|ABBA|2
Diana Ross|The Supremes|2
Lisa|BLACKPINK|2
Jungkook|BTS|2
Lauryn Hill|Fugees|3
Stevie Nicks|Fleetwood Mac|2
David Gilmour|Pink Floyd|3
Danny Jones|McFly|2
Dougie Poynter|McFly|3
Charlie Simpson|Busted|2
Matt Willis|Busted|2
Aston Merrygold|JLS|2
JB Gill|JLS|3
Myleene Klass|Hear'Say|3
Lee Ryan|Blue|3
Duncan James|Blue|2
Rachel Stevens|S Club 7|2
Ian "H" Watkins|Steps|2
Brian McFadden|Westlife|2
Tulisa|N-Dubz|2
Dappy|N-Dubz|2
Kerry Katona|Atomic Kitten|2`, [
    { t: 'song', s: 'band', d: 'tier', a: 'band', k: 'who', q: ['Which group was {who} in?', '{who} found fame in which group?'] },
    { t: 'song', s: 'band', d: 'tier', a: 'who', k: 'band', q: ['Who was a member of {band}?'] }
  ]);
  // album | artist
  Bank.table('album', 'album who year tier', `Thriller|Michael Jackson|1982|1
The Dark Side of the Moon|Pink Floyd|1973|2
Abbey Road|The Beatles|1969|1
Sgt. Pepper's Lonely Hearts Club Band|The Beatles|1967|1
Rumours|Fleetwood Mac|1977|2
(What's the Story) Morning Glory?|Oasis|1995|1
Definitely Maybe|Oasis|1994|2
Parklife|Blur|1994|2
Nevermind|Nirvana|1991|2
OK Computer|Radiohead|1997|2
Back in Black|AC/DC|1980|2
Bad|Michael Jackson|1987|1
Purple Rain|Prince|1984|1
The Joshua Tree|U2|1987|2
Brothers in Arms|Dire Straits|1985|3
Urban Hymns|The Verve|1997|3
Jagged Little Pill|Alanis Morissette|1995|3
A Rush of Blood to the Head|Coldplay|2002|3
Parachutes|Coldplay|2000|2
Back to Black|Amy Winehouse|2006|1
21|Adele|2011|1
25|Adele|2015|1
The Fame|Lady Gaga|2008|2
Lemonade|Beyoncé|2016|2
Cowboy Carter|Beyoncé|2024|2
1989|Taylor Swift|2014|1
Folklore|Taylor Swift|2020|1
Midnights|Taylor Swift|2022|1
Fearless|Taylor Swift|2008|2
÷ (Divide)|Ed Sheeran|2017|1
The Marshall Mathers LP|Eminem|2000|1
The College Dropout|Kanye West|2004|3
Get Rich or Die Tryin'|50 Cent|2003|2
After Hours|The Weeknd|2020|2
Future Nostalgia|Dua Lipa|2020|2
Sour|Olivia Rodrigo|2021|1
Guts|Olivia Rodrigo|2023|2
Brat|Charli xcx|2024|1
Short n' Sweet|Sabrina Carpenter|2024|2
Whatever People Say I Am, That's What I'm Not|Arctic Monkeys|2006|2
AM|Arctic Monkeys|2013|2
American Idiot|Green Day|2004|2
Hot Fuss|The Killers|2004|2
Hybrid Theory|Linkin Park|2000|3
Blood on the Dance Floor|Michael Jackson|1997|3
Ziggy Stardust and the Spiders from Mars|David Bowie|1972|2
Born to Die|Lana Del Rey|2012|2
When We All Fall Asleep, Where Do We Go?|Billie Eilish|2019|1
Bat Out of Hell|Meat Loaf|1977|2
DAMN.|Kendrick Lamar|2017|3
Boy in da Corner|Dizzee Rascal|2003|3
Spiceworld|Spice Girls|1997|1
Fine Line|Harry Styles|2019|2
Harry's House|Harry Styles|2022|1`, [
    { t: 'song', s: 'who', d: 'tier', a: 'who', k: 'album', q: ['Which act made the album "{album}"?', 'Whose album is "{album}"?'] },
    { t: 'song', s: 'who', d: 'tier', a: 'album', k: 'who', q: ['Which of these is an album by {who}?'] },
    { t: 'song', s: 'when', d: 3, a: 'year', year: 4, q: ['What year did the album "{album}" by {who} come out?'] }
  ]);
  // missing word in a famous title: short and quick
  Bank.table('gap', 'title word who tier kind', `___ Rhapsody|Bohemian|Queen|1|x
Don't Look Back in ___|Anger|Oasis|1|x
Sweet ___|Caroline|Neil Diamond|1|x
Livin' on a ___|Prayer|Bon Jovi|1|x
Dancing ___|Queen|ABBA|1|x
Purple ___|Rain|Prince|1|x
Eye of the ___|Tiger|Survivor|1|a
Karma ___|Chameleon|Culture Club|1|a
Hungry Like the ___|Wolf|Duran Duran|2|a
Crocodile ___|Rock|Elton John|1|x
Watermelon ___|Sugar|Harry Styles|1|f
Raspberry ___|Beret|Prince|2|x
Strawberry Fields ___|Forever|The Beatles|1|x
American ___|Pie|Don McLean|1|f
Pour Some ___ on Me|Sugar|Def Leppard|2|f
Brown Eyed ___|Girl|Van Morrison|1|x
Mr. ___|Brightside|The Killers|1|x
Total Eclipse of the ___|Heart|Bonnie Tyler|1|x
Another ___ in the Wall|Brick|Pink Floyd|1|x
Welcome to the ___|Jungle|Guns N' Roses|1|x
Under the ___|Bridge|Red Hot Chili Peppers|2|x
Seven ___ Army|Nation|The White Stripes|1|x
Wrecking ___|Ball|Miley Cyrus|1|x
Teenage ___|Dream|Katy Perry|1|x
Highway to ___|Hell|AC/DC|1|x
I Bet You Look Good on the ___|Dancefloor|Arctic Monkeys|1|x
Hit the Road ___|Jack|Ray Charles|1|x
Blue Suede ___|Shoes|Elvis Presley|1|x
Smells Like Teen ___|Spirit|Nirvana|1|x
Ring of ___|Fire|Johnny Cash|1|x
Hotel ___|California|Eagles|1|x
Ice Ice ___|Baby|Vanilla Ice|1|x
Party Rock ___|Anthem|LMFAO|1|x
Vossi ___|Bop|Stormzy|2|x
Bad ___|Guy|Billie Eilish|1|x
Shut Up and ___|Dance|Walk the Moon|2|x
Blinding ___|Lights|The Weeknd|1|x
Old Town ___|Road|Lil Nas X|1|x
We Built This ___|City|Starship|2|x
Walking on ___|Sunshine|Katrina and the Waves|1|x
Rock ___|Lobster|The B-52's|3|a
Common ___|People|Pulp|2|x
Bitter Sweet ___|Symphony|The Verve|2|x
Lucy in the Sky with ___|Diamonds|The Beatles|1|x
Every ___ You Take|Breath|The Police|1|x
Super ___|Trouper|ABBA|1|x
Gimme! Gimme! Gimme! (A Man After ___)|Midnight|ABBA|1|x
Don't Go Breaking My ___|Heart|Elton John and Kiki Dee|1|x
Stairway to ___|Heaven|Led Zeppelin|1|x
Pumped Up ___|Kicks|Foster the People|2|x`, [{ t: 'song', s: 'mix', d: 'tier', a: 'word', k: 'title', near: 'kind', q: ['Fill in the missing word: "{title}" by {who}.', '"{title}" by {who}. What is the missing word?'] }]);

  // composers and classical, instruments
  Bank.table('classic', 'piece who tier', `The Four Seasons|Vivaldi|1
The Nutcracker|Tchaikovsky|1
Swan Lake|Tchaikovsky|1
The 1812 Overture|Tchaikovsky|2
The Magic Flute|Mozart|1
Eine kleine Nachtmusik|Mozart|2
The Marriage of Figaro|Mozart|2
Moonlight Sonata|Beethoven|1
Für Elise|Beethoven|1
Ode to Joy|Beethoven|1
The Planets|Holst|2
Messiah|Handel|2
Water Music|Handel|3
The Blue Danube|Johann Strauss II|2
Clair de lune|Debussy|2
Boléro|Ravel|3
Carmen|Bizet|2
The Barber of Seville|Rossini|2
William Tell|Rossini|3
In the Hall of the Mountain King|Grieg|2
Ride of the Valkyries|Wagner|2
La Traviata|Verdi|3
Madama Butterfly|Puccini|3
Nessun dorma|Puccini|2
Toccata and Fugue in D minor|Bach|2
Flight of the Bumblebee|Rimsky-Korsakov|3
Peter and the Wolf|Prokofiev|3
Pomp and Circumstance (Land of Hope and Glory)|Elgar|2
Can-Can music from Orpheus in the Underworld|Offenbach|3
The Carnival of the Animals|Saint-Saëns|3
Rhapsody in Blue|Gershwin|3`, [{ t: 'song', s: 'mix', d: 'tier', dd: 1, a: 'who', k: 'piece', q: ['Who composed "{piece}"?'] }]);
  Bank.table('musical', 'show song tier', `Les Misérables|I Dreamed a Dream|1
The Phantom of the Opera|The Music of the Night|2
Cats|Memory|1
Grease|Summer Nights|1
Mamma Mia!|Dancing Queen|1
Evita|Don't Cry for Me Argentina|2
Annie|Tomorrow|1
Oliver!|Food, Glorious Food|1
The Sound of Music|Do-Re-Mi|1
Mary Poppins|Supercalifragilisticexpialidocious|1
Wicked|Defying Gravity|1
Hamilton|My Shot|2
Chicago|All That Jazz|2
Hairspray|You Can't Stop the Beat|2
The Lion King|Circle of Life|1
Frozen|Let It Go|1
The Greatest Showman|This Is Me|1
West Side Story|Maria|2
Dear Evan Hansen|You Will Be Found|3
Rent|Seasons of Love|3
Singin' in the Rain|Make 'Em Laugh|3
Matilda the Musical|Revolting Children|2
The Rocky Horror Show|Time Warp|1
Cabaret|Maybe This Time|3
Six|Ex-Wives|2
Joseph and the Amazing Technicolor Dreamcoat|Any Dream Will Do|2
Encanto|We Don't Talk About Bruno|1
Moana|How Far I'll Go|1
Aladdin|A Whole New World|1
The Jungle Book|The Bare Necessities|1
Beauty and the Beast|Be Our Guest|1
Mulan|I'll Make a Man Out of You|1
Hercules|Zero to Hero|2
The Little Mermaid|Under the Sea|1
Pinocchio|When You Wish Upon a Star|2
Trolls|Can't Stop the Feeling!|1
Shrek|All Star|1
Toy Story|You've Got a Friend in Me|1
KPop Demon Hunters|Golden|1`, [
    { t: 'song', s: 'mix', d: 'tier', a: 'show', k: 'song', q: ['"{song}" is from which show or film?', 'Which show or film would you be singing "{song}" from?'] },
    { t: 'song', s: 'mix', d: 'tier', a: 'song', k: 'show', q: ['Which of these songs is from {show}?'] }
  ]);
  Bank.set('song', 'mix', 1, 'a brass instrument', 'Trumpet, Trombone, Tuba, French horn, Cornet, Euphonium, Flugelhorn', 'Clarinet, Flute, Oboe, Bassoon, Piccolo, Violin, Bagpipes, Recorder', 'The tuba is the official instrument of our waddling.');
  Bank.set('song', 'mix', 2, 'played by plucking or bowing strings', 'Violin, Cello, Harp, Guitar, Banjo, Ukulele, Double bass, Mandolin, Sitar', 'Oboe, Bongos, Trumpet, Tambourine, Accordion, Clarinet, Xylophone, Tuba');
  Bank.set('song', 'mix', 2, 'hit with something to make a sound', 'Drum, Xylophone, Triangle, Gong, Cymbal, Glockenspiel, Timpani', 'Harp, Flute, Violin, Kazoo, Accordion, Bagpipes, Trombone, Harmonica');
  Bank.set('song', 'band', 1, 'one of the Beatles', 'John, Paul, George, Ringo', 'Mick, Keith, Freddie, Roger, Pete, Eric, Davy, Brian');
  Bank.set('song', 'band', 1, 'one of the Spice Girls', 'Scary, Sporty, Baby, Ginger, Posh', 'Grumpy, Funky, Curry, Lucky, Spooky, Cheeky, Pepper, Sleepy');
  Bank.set('song', 'band', 2, '!acts has won the Eurovision Song Contest', 'ABBA, Loreen, Måneskin, Conchita Wurst, Bucks Fizz, Celine Dion, Lordi, Katrina and the Waves', 'Take That, Westlife, Blondie, Aqua, Roxette, a-ha, Cliff Richard, Jedward, The Corrs');
  Bank.set('song', 'mix', 2, 'a rapper', 'Stormzy, Eminem, Drake, Kendrick Lamar, Dave, Central Cee, Little Simz, Nicki Minaj, Snoop Dogg, Tinie Tempah', 'Ed Sheeran, Adele, Lewis Capaldi, George Ezra, Sam Fender, Rod Stewart, Michael Bublé, Tom Jones, Paloma Faith');
  Bank.lines('song', 'mix', `1|Which singer wears a sparkly white jumpsuit and says "Thank you very much"?|Elvis Presley|Elton John|Tom Jones|Prince
1|What did Freddie Mercury famously have on his face?|A moustache|A monocle|A scar|Ketchup
1|Which singer is famous for enormous glasses and a piano?|Elton John|Billy Joel|Stevie Wonder|John Legend
1|How many strings does a normal guitar have?|6|4|5|8
1|How many strings does a violin have?|4|6|5|8
1|How many keys are there on a full-size piano?|88|66|72|100
2|How many black keys are on a full-size piano?|36|24|44|52
1|Which instrument do you squeeze in and out?|Accordion|Trombone|Cello|Tuba
1|Which instrument has a slide instead of buttons?|Trombone|Trumpet|French horn|Clarinet
1|Which country are bagpipes most famously from?|Scotland|Spain|Germany|Sweden
1|Which dance starts with putting your left arm in?|The Hokey Cokey|The Macarena|The Conga|The Birdie Song
1|What dance do people do in a long line, holding the person in front?|The Conga|The Tango|The Waltz|The Twist
2|What nationality are ABBA?|Swedish|Norwegian|Danish|Finnish
2|Which song contest did ABBA win in 1974?|Eurovision|The X Factor|The Voice|Pop Idol
2|Which pop star had a pet monkey called Bubbles?|Michael Jackson|Prince|Elvis Presley|Madonna|And later Justin Bieber's monkey was taken by German customs.
2|Which singer bit the head off a bat on stage?|Ozzy Osbourne|Alice Cooper|Marilyn Manson|Gene Simmons|He thought it was rubber.
2|Which singer once wore a dress made of raw meat?|Lady Gaga|Madonna|Katy Perry|Björk|We were not allowed near it.
2|Who is known as the King of Pop?|Michael Jackson|Elvis Presley|Prince|Justin Timberlake
2|Who is known as the Queen of Soul?|Aretha Franklin|Tina Turner|Whitney Houston|Diana Ross
2|Which Spice Girl married David Beckham?|Posh|Sporty|Scary|Ginger
2|Which band is made up of brothers Liam and Noel Gallagher?|Oasis|Blur|Pulp|Travis
2|What was Oasis's big rival band in the 1990s?|Blur|Pulp|Suede|The Verve
2|What kind of animal is on the cover of Pink Floyd's "Atom Heart Mother"?|A cow|A pig|A dog|A sheep
2|What are the Beatles doing on the cover of Abbey Road?|Crossing the road|Riding bikes|Climbing a wall|Eating lunch
2|Which country gave the world the song about what the fox says?|Norway|Sweden|Iceland|Finland
2|What did Prince change his name to in 1993?|A symbol|A number|King|Purple
2|Which singer is called "The Boss"?|Bruce Springsteen|Bon Jovi|Phil Collins|Billy Joel
2|Which festival takes place on a farm in Somerset?|Glastonbury|Reading|Latitude|Download
2|What animal is on the farm where Glastonbury happens, usually?|Cows|Llamas|Ostriches|Pigs
2|What does DJ stand for?|Disc jockey|Dance job|Digital jukebox|Double jam
2|What does "R&B" stand for?|Rhythm and blues|Rock and bass|Rap and beats|Rhythm and beats
2|How many people are in a quartet?|Four|Three|Five|Eight
2|What do you call a group of singers without instruments?|A cappella|Acoustic|Allegro|Alto
2|Which Colombian singer's hips do not lie?|Shakira|Karol G|Camila Cabello|Jennifer Lopez
2|Which singer performed "My Heart Will Go On" for Titanic?|Celine Dion|Mariah Carey|Whitney Houston|Cher
2|What instrument does Lizzo famously play?|Flute|Drums|Harp|Violin
2|Which Beatle was the drummer?|Ringo Starr|Paul McCartney|John Lennon|George Harrison
2|Which city is famous as the home of country music?|Nashville|Dallas|Miami|Chicago
2|Which city is the home of jazz?|New Orleans|New York|Las Vegas|Seattle
2|Where does reggae come from?|Jamaica|Cuba|Brazil|Trinidad
2|Which reggae legend sang "Three Little Birds" and "One Love"?|Bob Marley|Jimmy Cliff|Shaggy|Sean Paul
2|What is the name of the Korean band whose fans are called the ARMY?|BTS|BLACKPINK|Stray Kids|EXO
2|What are Taylor Swift's fans called?|Swifties|Taylorites|Swifters|Tay-Tays
2|What are Lady Gaga's fans called?|Little Monsters|Gaga Goblins|Poker Faces|The Meat Pack
2|What are Justin Bieber's fans called?|Beliebers|Biebheads|Justinators|The Babies
2|What did fans swap at Taylor Swift's Eras Tour?|Friendship bracelets|Hats|Sandwiches|Stickers
2|Which singer did the half-time Super Bowl show floating on platforms while pregnant in 2023?|Rihanna|Beyoncé|Shakira|Lady Gaga
3|Who has won the most Grammys ever?|Beyoncé|Taylor Swift|Michael Jackson|Adele
3|Which Beatles song is said to have had the working title "Scrambled Eggs"?|Yesterday|Let It Be|Help!|Blackbird|"Scrambled eggs, oh my baby how I love your legs."
3|Which composer went deaf and kept on composing?|Beethoven|Mozart|Bach|Chopin
3|How old was Mozart when he started composing?|5|10|15|20
2|What is the high female singing voice called?|Soprano|Alto|Tenor|Bass
2|What is the lowest male singing voice called?|Bass|Tenor|Baritone|Alto
3|What does "forte" mean in music?|Loud|Soft|Fast|Slow
3|What does "piano" mean in music, apart from the big thing with keys?|Quiet|Loud|Fast|Slow
2|What do you call the person waving a stick in front of an orchestra?|Conductor|Composer|Captain|Director
2|Which instrument is the biggest in a normal string section?|Double bass|Cello|Viola|Violin
2|What does Baby Shark's song repeat all the time?|Doo doo doo doo doo doo|La la la la la|Chomp chomp chomp|Splash splash splash
2|What is the most-watched video ever on YouTube?|Baby Shark Dance|Despacito|Gangnam Style|Shape of You`);
  Bank.guess(`What year was Glastonbury Festival first held?|1970|1945|2000||1
What year did One Direction get put together on The X Factor?|2010|1998|2020||1`, true);
  Bank.guess(`How long is "Bohemian Rhapsody", in seconds?|355|150|700|seconds|5
How many strings does a full-size concert harp have?|47|10|100|strings|1
How many weeks was "Everything I Do (I Do It for You)" at number one in the UK in a row?|16|2|40|weeks|1
How long would a tuba be if you uncoiled the main tube?|5.5|1|15|metres|0.1|That is a lot of spit.`);
})();
