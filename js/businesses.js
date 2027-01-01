// The list of businesses. Money is in millions of dollars.

const BBS = 'https://www.bizbuysell.com/learning-center/industry-valuation-multiples';
const OWNER = 0.45;

const GROUP = {
  food: [0.5, 0.85, 0.03, 0.015],
  service: [0.5, 0.6, 0.02, 0.012],
  retail: [0.65, 0.7, 0.02, 0.012],
  steady: [0.4, 0.4, 0.05, 0.02],
  fun: [0.38, 1, 0.06, 0.03],
  maker: [0.6, 0.8, 0.03, 0.02],
  health: [0.5, 0.4, 0.02, 0.012],
  tech: [0.35, 0.7, 0.02, 0.01],
  street: [0.4, 2.3, 0, 0.01],
  big: [0.5, 0.5, 0.04, 0.045],
  brand: [0.42, 0.5, 0.03, 0.03],
};

const STREET = [
  `The half can of beans|cans|6|3|.5|Still warm, technically|You rent it out by the spoonful. Demand is strong around dinnertime.
The shopping cart of cans|carts|18|3.6|.45|Five cents at a time|You collect empties and cash them in. The good wheel is on the left.
The excellent cardboard box|boxes|9|4|.6|Waterproof on three sides|Naps are fifty cents. It has a window.
The warm spot by the trash can|warm spots|25|5|.7|Prime real estate|You charge people to stand there. Winter is your busy season.
The squeegee and bucket|squeegees|22|3.4|.5|Drivers love you, or roll up the window|You clean windshields at the red light whether people ask or not.
The mystery sandwich stand|sandwich stands|14|2.8|.35|Don't ask what's in it|Every sandwich is different. Nobody has come back twice to compare.
The one wheeled skateboard|skateboards|11|3|.5|It builds character|You rent it out for five minutes at a time. That's as long as anyone lasts.
The pigeon show|pigeons|20|3.8|.55|Three trained birds, one star|They walk in a circle on command. Tips go in the hat.
The box of left shoes|left shoes|8|2.6|.45|Half the price, half the pair|Someone out there needs exactly one of these.
The two string guitar|guitars|30|4.2|.6|It knows one song|You play outside the train station. People pay you to start, and sometimes to stop.
The umbrella repair corner|umbrellas|16|3.2|.5|Business is best in a storm|You fix broken umbrellas with tape and confidence.
The jar of loose buttons|jars|5|2.5|.5|There's always one that matches|A button costs a nickel. Sewing it on costs a dollar.
The dented soup pot|soup pots|28|4|.4|The secret ingredient is water|You sell hot soup by the cup. The line starts before you do.
The found key collection|keys|7|2.8|.6|One of them opens something|People pay to try a key in their lock. It has never worked.
The bench with a view|benches|35|4.8|.7|It faces the fancy part of town|You charge for the good half.
The broken vending machine|vending machines|40|3.6|.5|It gives out two of everything|You found it behind the gas station. It only takes dimes.`,
  `The lemonade stand|stands|120|3|.5|Mom supplies the sugar|The corner lot gets joggers in the morning and thirsty dads in the afternoon.
The lawn mowing route|routes|650|3.2|.45|Eleven lawns and one angry goose|You mow the same yards every week. The mower starts on the third pull.
The dog walking route|routes|480|3.4|.6|Six dogs, one leash arm|The owners pay weekly. The dogs pay in sticks.
The bike repair garage|garages|900|3.3|.45|Flat tires are good news|Neighborhood kids bring you bikes, and sometimes just a pedal.
The sneaker flipping closet|closets|1400|2.9|.3|Size 9 or nothing|You buy sneakers on release day and sell them a week later.
The trading card binder|binders|1100|2.7|.35|Mint condition, mostly|You buy boxes, pull the good ones, and sell them online.
The garage band|bands|750|3.8|.5|Loud, and available for birthdays|Three chords, four members and one amp that smells like smoke.
The cookie delivery service|cookie routes|380|3.1|.4|Still warm or it's free|Your grandma's recipe. She wants a cut.
The babysitting club|clubs|560|3.6|.65|Bedtime is a suggestion|Five sitters and a shared calendar. Friday nights are booked through spring.
The driveway car wash|driveways|420|3|.5|Two buckets and a hose|You wash cars for people who don't want to drive to the real one.
The homemade candle shop|candle shops|820|2.9|.4|Smells like ambition|You pour them in the kitchen and sell them at the farmers market.
The keychain printer farm|printers|1900|3.5|.45|It prints keychains all night|Three printers in the laundry room, and a website that mostly works.
The used video game shelf|shelves|700|2.8|.35|Blow on the cartridge first|You buy old games at garage sales and sell them to people who miss being nine.
The holiday light crew|crews|1600|3.4|.45|Busy for exactly seven weeks|You climb ladders so other people don't have to.`,
  `The hot dog cart|carts|9500|3|.35|Extra mustard, no questions|It has a permit, an umbrella and a loyal lunch crowd.
The gumball machine route|machines|4200|3.8|.5|Forty machines, all quarters|You drive around once a week with a bag of gumballs and come back with a bag of change.
The flea market stall|stalls|3100|2.8|.3|Everything must go, every weekend|You sell lamps, records, and one very haunted doll.
The window washing route|routes|12000|3.1|.45|The view is free|Storefronts pay monthly, and bird traffic keeps you in business.
The pressure washing van|vans|18000|3.2|.4|Oddly satisfying|You blast driveways clean. Half your customers find you from videos.
The photo booth rental|booths|14000|3|.4|Weddings, proms and one funeral|You drop it off, and people make faces at it for four hours.
The taco tent|tents|22000|2.9|.3|The line is the advertising|Open Thursday to Sunday in a parking lot everyone knows.
The mobile dog wash|vans|27000|3.3|.4|The dogs are not fans|You wash dogs in the driveway, so the owner's bathroom survives.
The balloon business|balloon kits|5600|2.7|.45|It goes up, then it pops|Arches, animals and one very large number 50.
The pinball route|machines|31000|3.9|.5|Somebody always hits tilt|Eighteen machines in bars and pizza places. You split the coins with the owners.
The tutoring service|tutors|16500|3|.55|Algebra pays the rent|Six tutors and a waiting list that doubles every finals week.
The bounce house company|bounce houses|24000|2.9|.45|Shoes off|You rent out castles by the hour. Windy days are a problem.`,
];

const SHOPS = `The vending machine route|routes|1.19|2.30|48000|steady|Snacks while you sleep
The food truck|food trucks|.55|2.03|78000|food|Lunch follows you home
The dollar store|stores|.35|1.46|79000|retail|Nothing costs a dollar anymore
The hair salon|salons|.52|2.10|117375|service|The stylists are the business
The delivery route|routes|.63|1.75|120000|service|Bread, chips and a very early alarm
The tanning salon|salons|.52|2.24|125000|fun|Sunny all year, for a fee
The juice bar|juice bars|.45|2.16|135000|food|Kale, but make it expensive
The smoke shop|shops|.48|2.00|146250|retail|Regulars, and plenty of them
The nail salon|salons|.41|1.74|149000|service|Booked solid before every wedding
The coffee shop|shops|.47|2.27|150000|food|Someone has been here with one latte since noon
The phone repair shop|shops|.47|1.88|150000|service|Cracked screens never go out of style
The yoga studio|studios|.66|2.16|150000|fun|Breathe in, pay rent, breathe out
The pet groomer|groomers|.63|2.30|152500|service|Every dog leaves with a bow
The check cashing shop|shops|.87|1.76|158000|service|Small fees, long lines
The ice cream shop|shops|.57|2.48|166500|fun|Summer pays for winter
The donut shop|shops|.51|2.02|180000|food|Work starts at 2 a.m.
The local casino|casinos|1.87|2.89|198000|fun|The house usually wins. Usually
The flower shop|shops|.48|2.04|199844|retail|Two holidays carry the whole year
The clothing boutique|boutiques|.53|2.32|200000|retail|Everything is almost your size
The town newspaper|newspapers|.74|2.23|200000|maker|Read mostly for the police blotter
The bakery|bakeries|.51|2.44|200963|food|The smell does the selling
The jewelry store|stores|.57|2.13|202257|retail|Small boxes, big decisions
The neighborhood gym|gyms|.70|2.54|204000|fun|Packed in January, quiet by March
The convenience store|stores|.40|2.41|209000|retail|Open when you need it
The art gallery|galleries|.58|2.07|210000|fun|That one is upside down, we think
The family restaurant|restaurants|.39|2.18|220000|food|The pie is why people come
The massage studio|studios|.48|2.21|235000|service|Everyone's shoulders are terrible
The laundromat|laundromats|1.33|3.70|250000|steady|Everyone has dirty socks
The day spa|spas|.63|2.31|250500|service|Cucumber water is included
The pest control company|branches|1.01|2.46|250000|steady|Business crawls right to you
The dry cleaner|dry cleaners|.77|2.11|253500|service|That stain will probably come out
The bike shop|shops|.45|2.65|257280|retail|Half sales, half flat tires
The commercial laundry|plants|1.21|2.94|280000|steady|Every hotel towel in town
The cleaning company|branches|.72|2.25|281500|service|Offices sparkle by sunrise
The packaging maker|plants|.65|2.85|287250|maker|It makes the box the box came in
The corner bar|bars|.51|2.76|296500|fun|Everybody knows your tab
The locksmith|locksmiths|.75|2.35|300000|service|Your worst moment is his best customer
The snack maker|factories|.63|2.70|329000|maker|Crunchy, salty, shelf stable
The private school|schools|.85|2.63|333000|steady|Tuition is due in August
The pet store|stores|.50|2.63|347500|retail|The fish are on sale
The dental practice|practices|.76|2.75|350000|health|Nobody skips a toothache
The banquet hall|halls|.96|2.75|350000|fun|Chicken or fish?
The brewery|breweries|.52|3.34|350000|food|Forty taps, thirty eight of them hoppy
The moving company|branches|.63|2.52|350000|service|The couch will fit. It has to
The pawn shop|shops|.81|2.63|350000|retail|Does better when times are bad
The T shirt factory|factories|.56|2.76|350000|maker|Every charity run in the state
The daycare|daycares|.88|3.28|380000|steady|The waiting list has a waiting list
The corner grocery|groceries|.35|2.68|390000|retail|Tiny profits on a lot of milk
The neighborhood pharmacy|pharmacies|.41|2.85|395000|retail|Busy every single flu season
The property manager|offices|.92|2.66|400000|steady|Yes, they got your email about the sink
The dog hotel|dog hotels|1.08|3.27|412500|steady|Better reviews than most human ones
The print shop|shops|.61|2.59|415000|maker|The big printer has a name, and it's Linda
The catering company|kitchens|.45|2.07|416000|food|Three weddings a weekend
The liquor store|stores|.50|3.39|425000|retail|Good year or bad year, people stop by
The auto repair shop|shops|.65|2.85|430000|service|That noise? It's always something
The preschool|preschools|.89|3.09|442500|steady|Glitter is a permanent condition
The landscaping company|crews|.72|2.49|449950|service|Mows in summer, plows in winter
The accounting firm|offices|1.08|2.27|450000|steady|April is a lifestyle
The sign maker|shops|.65|2.61|450000|maker|Spelling matters here
The furniture store|stores|.57|2.82|454000|retail|The going out of business sale never ends
The limo company|garages|.81|2.49|474950|fun|Prom season is war
The boat shop|boat shops|.68|2.94|499500|fun|The two happiest days are buying and selling
The insurance agency|agencies|1.52|2.87|500000|steady|People pay monthly and hope to never call
The medical clinic|clinics|.73|2.39|500000|health|The waiting room is always full
The law office|offices|.77|1.97|500000|service|It bills in six minute slices
The recycling company|yards|.93|3.25|500000|steady|Other people's trash, by the ton
The film crew|studios|1.24|2.71|535000|fun|Mostly commercials for mattresses
The golf course|courses|.83|3.03|550000|fun|Nine holes and a very good sandwich
The web design studio|studios|1.05|2.72|567500|tech|Can you make the logo bigger?
The marina|marinas|1.03|3.83|589500|fun|Parking, but for boats
The nursing home|homes|1.35|4.30|610000|health|Full, with families calling every week
The gas station|stations|.52|3.78|630000|retail|It makes more on candy than on gas
The garden center|garden centers|.71|3.28|630000|retail|April is everything
The staffing agency|offices|.66|2.66|650000|service|Needs people who need people
The app studio|studios|1.66|3.25|650000|tech|One hit and eleven misses
The nightclub|nightclubs|.77|3.83|655000|fun|Nobody arrives before eleven
The boat builder|yards|.79|3.44|675000|maker|Each one takes four months
The medical device maker|plants|.84|3.01|685000|maker|It makes one very specific screw
The home care company|branches|.63|3.00|692000|health|Kind people who show up every morning
The plumbing company|branches|.69|2.61|699000|service|Emergencies pay double
The software support company|offices|1.08|3.22|726800|tech|Have you tried turning it off and on?
The heating and cooling company|branches|.60|2.83|750000|service|July is a stampede
The concrete company|yards|.61|2.54|780000|maker|It sets by Thursday
The architecture firm|offices|.76|2.63|794000|service|Beautiful drawings, late permits
The car wash|car washes|1.96|4.87|800000|steady|Pollen is a growth strategy
The tool rental yard|yards|.91|3.17|805000|service|Everyone needs a tiny excavator once
The hardware store|stores|.59|3.28|881750|retail|Someone in aisle six knows everything
The security company|branches|.87|2.86|899500|service|Mostly watching parking lots
The glass factory|factories|.60|2.86|900000|maker|Handle everything twice as gently
The machine shop|shops|.89|3.51|900000|maker|Within a thousandth of an inch
The online store|online stores|1.06|3.37|900000|tech|It sells one thing extremely well
The junkyard|junkyards|1.07|4.11|921000|steady|Every part of the car but the smell
The storage facility|facilities|.99|3.41|970000|steady|People pay monthly to forget things
The construction company|crews|.62|2.78|1000000|maker|Two weeks, which means six
The electrical contractor|branches|.63|2.77|1009000|service|Don't touch that one
The used car dealership|dealerships|.41|2.98|1087500|retail|Driven only on Sundays
The trucking company|depots|.66|3.00|1100000|service|If you bought it, a truck brought it
The chemical plant|plants|.98|3.36|1140095|maker|It makes the stuff in the stuff
The medical billing company|offices|1.37|3.92|1150000|health|It speaks fluent insurance
The sawmill|sawmills|.64|3.29|1200000|maker|It smells amazing
The towing company|lots|.95|3.28|1250000|service|Nobody is ever happy to see you
The metal works|plants|.80|3.27|1253099|maker|Sparks are normal
The plastics factory|factories|1.01|4.24|1300000|maker|Millions of tiny caps
The bowling alley|bowling alleys|1.08|4.07|1465000|fun|The nachos are structurally unsound
The funeral home|funeral homes|1.67|4.28|1500000|steady|A steady business. Very steady
The small bank|banks|.78|2.54|1500000|service|It still has pens on chains
The truck stop|truck stops|.71|3.69|5250000|retail|Showers, diesel and pie at 4 a.m.`;

const CHAINS = `The coffee shop chain|The coffee shop|30|1.25|Thirty shops, one spelling of your name
The laundromat empire|The laundromat|24|1.2|Nine hundred machines, always spinning
The dentist group|The dental practice|20|1.45|Twenty offices that share one billing team
The car wash group|The car wash|12|1.3|Twelve tunnels and a monthly pass
The funeral home group|The funeral home|10|1.3|Calm, respectful, and growing
The truck stop chain|The truck stop|3|1.15|Three exits nobody skips
The daycare group|The daycare|140|1.5|Nap time at one hundred forty locations
The dental empire|The dental practice|220|1.9|This is how real private equity firms buy dentists
The storage kingdom|The storage facility|110|1.7|Ten thousand doors, mostly holding couches
The heating and cooling group|The heating and cooling company|160|1.8|One hundred sixty towns, one phone number
The plumbing group|The plumbing company|130|1.75|Somebody, somewhere, has a leak
The dog hotel chain|The dog hotel|90|1.6|Ninety locations and one webcam per dog
The car wash chain|The car wash|180|1.5|The bubbles are trademarked
The pest control group|The pest control company|300|1.9|Customers pay monthly and never look inside
The bowling alley chain|The bowling alley|70|1.35|League night, seventy times over
The truck stop empire|The truck stop|45|1.5|Coast to coast, one very long pie menu
The nursing home group|The nursing home|120|1.4|One hundred twenty homes that are always full
The bakery chain|The bakery|400|1.5|Four hundred ovens on by 4 a.m.
The repair shop chain|The auto repair shop|250|1.6|Two hundred fifty garages and one honest estimate
The funeral empire|The funeral home|150|1.7|People plan ahead, and so do you
The accounting roll up|The accounting firm|280|1.8|One very big April`;

const REAL = `Domino's|4940|954|11842|food|Thirty minutes or so|Most stores belong to franchise owners, who buy their dough from Domino's. That's a second business hiding inside the first.
Chipotle|11926|1936|46936|food|Guac is extra, and so is the price|It owns almost all of its restaurants, so it keeps the profit and the headaches.
Yum! Brands|8214|2574|45161|food|KFC, Taco Bell and Pizza Hut|One company behind three drive throughs. It makes its money from franchise fees.
Darden|13211|1583|25690|food|It owns Olive Garden|Unlimited breadsticks turn out to be a serious business.
Ulta Beauty|12393|1533|25167|retail|Makeup survives every recession|Millions of loyalty members who came in for one thing.
Deckers|5472|1263|9742|brand|UGG and HOKA|Two shoe brands, one cozy and one for running. Fashion can change fast.
Tractor Supply|15524|1467|17792|retail|Everything for your chickens|Small town stores that sell feed, fences and boots to very loyal customers.
Hershey|11693|1442|34838|brand|Kisses and Reese's|Everyone buys candy, and the price of cocoa decides how good the year is.
eBay|11100|2277|44019|tech|Someone is bidding right now|It owns no inventory. It just takes a small cut of everyone else's closet.
Lululemon|11103|2211|9300|brand|Cheap, for once|The leggings company still earns a lot, but investors stopped believing in its growth. That's either a warning or a bargain.
Tapestry|8004|1914|23114|brand|It owns Coach|Handbags with very high profit on each one.
Ralph Lauren|8114|1179|22234|brand|The little horse|Sixty years of polo shirts, and the logo does most of the work.
Dollar General|42724|2204|29965|retail|More stores than you'd think|It builds small stores in small towns where nobody else will.
Dollar Tree|19412|1653|26481|retail|Most things cost more than a dollar|People trade down to it when money gets tight.
Delta Air Lines|63364|5822|52876|fun|Your seat is upright|One storm or one fuel spike can wipe out a good quarter.
United Airlines|59070|4713|35098|fun|Now boarding group seven|Airplanes cost the same to fly full or half empty.
MGM Resorts|17538|1002|8261|fun|The house, literally|It runs some of the biggest casinos in Las Vegas.
Wynn Resorts|7138|1118|8384|fun|Fancier carpet|Luxury casinos in Las Vegas, Boston and Macau.
Las Vegas Sands|13017|2818|22860|fun|No longer in Las Vegas|All of its casinos are in Macau and Singapore now.
Constellation Brands|9139|2721|23815|brand|It sells Modelo and Corona|The beer is Mexican, and the American rights are worth billions.
Expedia|14733|1871|27120|tech|Three tabs open, same hotel|It owns Expedia, Hotels.com and Vrbo, and earns a cut of every trip.
Garmin|7246|1876|52236|tech|It counts your steps|It makes watches for runners and screens for airplane cockpits.
Norwegian Cruise Line|9828|1561|8150|fun|The buffet never closes|Ships are paid for with enormous loans, so calm seas matter in more ways than one.
Carnival|26622|4483|38093|fun|The world's biggest cruise line|It nearly sank in debt when nobody could travel, and it has been paying it back ever since.
Hormel|12063|747|10322|brand|Yes, it makes Spam|It also makes Skippy and Applegate. Meat prices decide the year.
McCormick|6840|1071|12920|brand|Check your spice rack|It's probably in your kitchen twice.
Keurig Dr Pepper|16603|3575|46083|brand|Coffee pods and Dr Pepper|Two drinks that have nothing to do with each other, except the owner.
AutoZone|20339|3723|47513|retail|That light is still on|People fix old cars when they can't afford new ones.
Williams-Sonoma|7807|1416|20666|retail|A very nice pan|It also owns Pottery Barn and West Elm.
Extra Space Storage|3378|1413|31844|steady|Full of things people forgot|Almost half of every dollar is profit, and the building just sits there.
Rollins|3761|726|17458|steady|It owns Orkin|Bugs don't care about the economy.
Paychex|6512|2510|37862|tech|Payday is every other Friday|It runs payroll for small businesses, which almost never switch.
Ross Stores|22751|2707|61239|retail|The hunt is the fun part|It buys what other stores couldn't sell.
O'Reilly Auto Parts|17782|3461|68840|retail|You hummed the jingle|Thousands of stores that keep old cars alive.
Hilton|12039|2693|78224|brand|It owns very few hotels|Other people own the buildings. Hilton rents them the name.
Marriott|26186|4141|102484|brand|Thirty brands, one points card|The biggest hotel company in the world, and it owns almost no hotels.
Kimberly-Clark|16447|2351|63607|brand|Kleenex and Huggies|People cut back on a lot of things, but not toilet paper.
Monster Beverage|8294|2419|84927|brand|Claw marks on a can|It doesn't own many factories. It sells a flavor and a mood.
Royal Caribbean|17935|4910|82802|fun|The ship has a water park|The biggest ships in the world, booked months ahead.
Target|104780|5117|71818|retail|You went in for one thing|You left with eleven.
Starbucks|37911|3691|117316|food|Your name is spelled wrong|It sells about $38 billion of coffee a year, and investors pay a lot for each dollar of profit.
Disney|102344|19728|221549|fun|The mouse has a big house|Movies, parks, cruises and streaming, all selling the same characters.
Costco|303154|11685|449022|retail|The hot dog is still $1.50|It barely makes money on what it sells. The membership fee is the real business.
Walmart|713163|29825|952988|retail|The biggest store on Earth|It sells more than $700 billion a year and keeps about four cents of each dollar.
Home Depot|164683|20890|329621|retail|One more trip|Nobody has ever finished a project in a single visit.
Lowe's|86286|10153|121604|retail|The other one|Same aisle of paint, different color apron.
Coca-Cola|47941|13762|401626|brand|The recipe is in a vault|It mostly sells syrup. Bottling companies do the heavy lifting.
PepsiCo|93925|11498|189331|brand|Also Doritos|More than half of it is snacks.
Procter & Gamble|87032|19748|398381|brand|Look under your sink|Tide, Pampers, Gillette and Crest, all from one company.
Netflix|45183|13327|240425|tech|Are you still watching?|It spends billions on shows, hoping you never cancel.
Apple|478834|158063|4761179|tech|The phone in your hand|One of the most valuable companies in history. No private equity fund on Earth could buy it.
Microsoft|331839|155237|3136156|tech|Every office runs on it|Nearly half of every dollar it takes in is profit.
Google's owner, Alphabet|402836|129039|3225946|tech|You already searched for it|Search ads pay for almost everything else.
Amazon|716924|79975|2712584|tech|It's already on your porch|The store is huge, but renting out computers makes much of the profit.
Meta|200966|83276|1681547|tech|Instagram, Facebook and WhatsApp|You don't pay for it. Advertisers do.
Visa|45903|28110|751937|tech|A tiny slice of every swipe|It doesn't lend you money. It just runs the road the money travels on.
Mastercard|32791|18897|557688|tech|The other tiny slice|More than half of its sales are profit.
Booking.com's owner|26917|8825|108960|tech|Free cancellation, usually|It earns a cut when someone sleeps somewhere new.
Uber|52017|5565|117644|tech|Your driver is two minutes away|It lost money for years before it made any.
Colgate|20382|3306|75311|brand|Twice a day, every day|It's hard to think of a more repeatable sale.
Mondelez|38537|3548|80140|brand|It owns Oreo|It also makes Ritz, Chips Ahoy and Cadbury.
UPS|88661|7867|91269|service|Sorry we missed you|Brown trucks, thin margins and a very busy December.
FedEx|94720|5463|67876|service|It absolutely has to get there|It flies packages around the world overnight.`;

const DEALS = `Mister Car Wash|car washes|548|1051.7|345.4|3100|steady|Somebody really bought this one|The biggest car wash chain in America. Members pay every month, so money keeps coming in even when it rains.|2025 results, and the price a real buyer paid in 2026|https://ir.mistercarwash.com/news-releases/news-release-details/mister-car-wash-announces-fourth-quarter-and-full-year-2025|The private equity firm Leonard Green finished buying Mister Car Wash in May 2026, at a total value of $3.1 billion. You just played the same deal.
Planet Fitness|gyms|2896|1324|551.6|6710|fun|Twenty million members|Most of its gyms are run by franchise owners who pay it a share, so its profit is steadier than a normal gym's.|2025 results, and its stock value plus debt in December 2026|https://www.sec.gov/Archives/edgar/data/1637207/000163720726000011/plnt-20251231.htm|
KinderCare|centers|2754|2733.3|300|2540|steady|Teachers are the biggest cost|Daycare centers and after school programs in 41 states. Only 11 cents of each dollar is left as profit, so empty seats hurt.|2025 results, and its stock value plus debt in October 2026|https://www.sec.gov/Archives/edgar/data/1873529/000119312526104145/klc-ex99_1.htm|
Lucky Strike|locations|366|1245.3|333.2|3730|fun|Bowling, and a lot of debt|The bowling company once called Bowlero. People love it in good years and skip it in bad ones.|fiscal 2026 results, and its stock value plus debt in December 2026|https://www.sec.gov/Archives/edgar/data/0001840572/000162828026059178/pressreleaseq4fy-26.htm|
Denny's|restaurants|1459|452.3|81.4|620|food|Pancakes at 3 a.m.|The diner chain that never closes. Most restaurants are run by franchise owners, and people have been eating out less.|2024 results, its last full year before the sale, and the price real buyers paid in 2026|https://www.sec.gov/Archives/edgar/data/852772/000085277225000044/q42024ex991earningspressre.htm|A group led by the investment firm TriArtisan bought Denny's in early 2026 for $620 million, including its debt. You just played the same deal.
McDonald's|restaurants|45356|27780|15080|254240|brand|Great company, scary price|It makes more profit than almost any restaurant company ever, and the price already knows it.|the 12 months before December 2026, and its stock value plus debt|https://stockanalysis.com/stocks/mcd/statistics/|At about $254 billion, McDonald's costs several times more than the biggest private equity buyout ever done.
Bowlin Travel Centers|stops|10|31.86|1.21|11.6|retail|Home of The Thing|Ten roadside stops in the New Mexico and Arizona desert, selling gas, Dairy Queen and souvenirs. One has a famous mystery attraction called The Thing.|its annual report for the year ending January 2026, and its stock value plus debt, minus cash|https://www.otcmarkets.com/file/company/financial-report/555714/content|Bowlin is a real public company that most investors have never heard of. Its stock was worth about $14 million in 2026.`;
const FILED = 'https://github.com/datasets/s-and-p-500-companies-financials';
const CAL = {
  half_can_of_beans: [-0.0575, 36.1],
  shopping_cart_of_cans: [-0.0324, 37.3],
  excellent_cardboard_box: [-0.0174, 33],
  warm_spot_by_the_trash_can: [-0.0106, 28.4],
  squeegee_and_bucket: [-0.0302, 37.3],
  mystery_sandwich_stand: [-0.0355, 37.8],
  one_wheeled_skateboard: [-0.0591, 36.1],
  pigeon_show: [-0.026, 35.4],
  box_of_left_shoes: [-0.0528, 36.3],
  two_string_guitar: [-0.0231, 32.8],
  umbrella_repair_corner: [-0.044, 36.6],
  jar_of_loose_buttons: [-0.0675, 35.6],
  dented_soup_pot: [-0.016, 38],
  found_key_collection: [-0.0695, 30.7],
  bench_with_a_view: [-0.014, 28.2],
  broken_vending_machine: [-0.0322, 37.3],
  lemonade_stand: [-0.0537, 36.3],
  lawn_mowing_route: [-0.039, 36.8],
  dog_walking_route: [-0.0344, 32.1],
  bike_repair_garage: [-0.0326, 37],
  sneaker_flipping_closet: [-0.0259, 38.3],
  trading_card_binder: [-0.0386, 33],
  garage_band: [-0.0313, 37.3],
  cookie_delivery_service: [-0.03, 37.5],
  babysitting_club: [-0.0297, 29.9],
  driveway_car_wash: [-0.0537, 36.3],
  homemade_candle_shop: [-0.0412, 37],
  keychain_printer_farm: [-0.0292, 37.3],
  used_video_game_shelf: [-0.0295, 38],
  holiday_light_crew: [-0.0307, 37.3],
  hot_dog_cart: [-0.0275, 38],
  gumball_machine_route: [-0.0212, 37.8],
  flea_market_stall: [-0.0266, 38.3],
  window_washing_route: [-0.0461, 36.6],
  pressure_washing_van: [-0.0291, 37.5],
  photo_booth_rental: [-0.0358, 37.3],
  taco_tent: [-0.0216, 38],
  mobile_dog_wash: [-0.0241, 37.8],
  balloon_business: [-0.0546, 36.3],
  pinball_route: [-0.0308, 37.3],
  tutoring_service: [-0.0544, 34.3],
  bounce_house_company: [-0.0516, 36.3],
  vending_machine_route: [-0.019, 38],
  food_truck: [-0.0097, 27.2],
  dollar_store: [-0.0313, 51.2],
  hair_salon: [-0.0087, 24.2],
  delivery_route: [-0.0222, 37.5],
  tanning_salon: [0.002, 11.7],
  juice_bar: [-0.0008, 19.3],
  smoke_shop: [-0.0207, 51.8],
  nail_salon: [-0.0096, 22.7],
  coffee_shop: [-0.0011, 19],
  phone_repair_shop: [-0.009, 24.5],
  yoga_studio: [-0.0008, 18.2],
  pet_groomer: [-0.0068, 27.5],
  check_cashing_shop: [-0.0357, 45.6],
  ice_cream_shop: [0.0029, 11.5],
  donut_shop: [-0.0093, 24.8],
  local_casino: [-0.001, 37.8],
  flower_shop: [-0.0169, 50.8],
  clothing_boutique: [-0.0097, 49.9],
  town_newspaper: [-0.0143, 55.7],
  bakery: [0.0018, 19.4],
  jewelry_store: [-0.0181, 57.9],
  neighborhood_gym: [0.0043, 15.7],
  convenience_store: [-0.0049, 35.2],
  art_gallery: [0.0005, 16],
  family_restaurant: [-0.0011, 15.4],
  massage_studio: [-0.0011, 20.4],
  laundromat: [0.0065, 25.1],
  day_spa: [-0.0052, 27.5],
  pest_control_company: [-0.0068, 29.4],
  dry_cleaner: [-0.0155, 38.5],
  bike_shop: [-0.0023, 36.3],
  commercial_laundry: [-0.0018, 29.5],
  cleaning_company: [-0.007, 33.4],
  packaging_maker: [-0.0014, 37.8],
  corner_bar: [0.0083, 7.6],
  locksmith: [-0.0089, 33.2],
  snack_maker: [0.0002, 38.8],
  private_school: [-0.0039, 21.5],
  pet_store: [-0.0051, 41.1],
  dental_practice: [-0.0015, 28.1],
  banquet_hall: [0.0005, 21.9],
  brewery: [0.0077, 12.3],
  moving_company: [-0.0011, 24.6],
  pawn_shop: [-0.0166, 65.4],
  t_shirt_factory: [0.0026, 33.2],
  daycare: [0.0029, 16.5],
  corner_grocery: [0.0021, 26.6],
  neighborhood_pharmacy: [0.0001, 29.9],
  property_manager: [-0.0021, 23.6],
  dog_hotel: [0.0011, 22.2],
  print_shop: [-0.0042, 39],
  catering_company: [-0.0048, 20.3],
  liquor_store: [0.0027, 30.9],
  auto_repair_shop: [0.0005, 21.8],
  preschool: [0.0021, 18.3],
  landscaping_company: [-0.0045, 29.5],
  accounting_firm: [-0.0168, 34.7],
  sign_maker: [-0.0037, 41.6],
  furniture_store: [-0.0042, 43.8],
  limo_company: [-0.0005, 19.9],
  boat_shop: [0.0087, 11.8],
  insurance_agency: [-0.0048, 39],
  medical_clinic: [-0.01, 31.5],
  law_office: [-0.0178, 41.6],
  recycling_company: [0.0042, 18.2],
  film_crew: [-0.0015, 31.1],
  golf_course: [0.0051, 15.4],
  web_design_studio: [0.0004, 22.1],
  marina: [0.009, 15.2],
  nursing_home: [0.004, 33],
  gas_station: [0.0045, 28.4],
  garden_center: [-0.0024, 47.4],
  staffing_agency: [-0.0005, 24.5],
  app_studio: [0.0021, 31.9],
  nightclub: [0.0114, 9],
  boat_builder: [0.0018, 38.3],
  medical_device_maker: [-0.0031, 47.1],
  home_care_company: [0.0008, 19.5],
  plumbing_company: [-0.0029, 26.5],
  software_support_company: [0.0043, 18.2],
  heating_and_cooling_company: [0.003, 19.8],
  concrete_company: [-0.0049, 40],
  architecture_firm: [-0.0046, 29.5],
  car_wash: [0.0111, 29.2],
  tool_rental_yard: [0.0031, 29.5],
  hardware_store: [-0.0007, 38.8],
  security_company: [-0.0036, 31.5],
  glass_factory: [-0.0005, 34.3],
  machine_shop: [0.004, 42.7],
  online_store: [0.0064, 16.6],
  junkyard: [0.0064, 15.9],
  storage_facility: [0.0021, 18.5],
  construction_company: [-0.0018, 36.8],
  electrical_contractor: [0.0007, 21.8],
  used_car_dealership: [0.0023, 28.4],
  trucking_company: [0.0012, 20.8],
  chemical_plant: [-0.001, 49.2],
  medical_billing_company: [0.0055, 37.5],
  sawmill: [0.0056, 31.5],
  towing_company: [0.0033, 29.9],
  metal_works: [0.0027, 41.1],
  plastics_factory: [0.0077, 40],
  bowling_alley: [0.0125, 14.9],
  funeral_home: [0.009, 28.1],
  small_bank: [-0.0064, 31.7],
  truck_stop: [0.0036, 41.9],
  coffee_shop_chain: [0.0052, 19.3],
  laundromat_empire: [0.0046, 25],
  dentist_group: [0.0065, 28.4],
  car_wash_group: [0.0125, 29.2],
  funeral_home_group: [0.0135, 28.1],
  truck_stop_chain: [0.0061, 41.9],
  daycare_group: [0.0111, 16.7],
  dental_empire: [0.009, 28.4],
  storage_kingdom: [0.0102, 18.8],
  heating_and_cooling_group: [0.0121, 20],
  plumbing_group: [0.0097, 26.8],
  dog_hotel_chain: [0.0108, 22.5],
  car_wash_chain: [0.009, 29],
  pest_control_group: [0.0078, 29.7],
  bowling_alley_chain: [0.0149, 14.9],
  truck_stop_empire: [0.009, 41.9],
  nursing_home_group: [0.0119, 33.2],
  bakery_chain: [0.007, 19.5],
  repair_shop_chain: [0.0092, 22.1],
  funeral_empire: [0.009, 27.9],
  accounting_roll_up: [-0.0001, 35.2],
  domino_s: [0.0146, 38],
  chipotle: [0.0131, 30.9],
  yum_brands: [0.0053, 47.4],
  darden: [0.0105, 20.7],
  ulta_beauty: [0.0017, 49.2],
  deckers: [0.0078, 33.4],
  tractor_supply: [0.0068, 36.8],
  hershey: [0.013, 14],
  ebay: [0.0102, 21.4],
  lululemon: [-0.0048, 27.5],
  tapestry: [0.0103, 34.7],
  ralph_lauren: [0.0102, 18.1],
  dollar_general: [0.0127, 17.1],
  dollar_tree: [0.0062, 32.5],
  delta_air_lines: [0.0152, 6],
  united_airlines: [0.0134, 3.9],
  mgm_resorts: [0.0155, 2],
  wynn_resorts: [0.0116, 16.6],
  las_vegas_sands: [0.0105, 26],
  constellation_brands: [0.01, 41.1],
  expedia: [0.0138, 9.9],
  garmin: [0.0144, 29.2],
  norwegian_cruise_line: [0.0067, 16.8],
  carnival: [0.0119, 18.5],
  hormel: [0.0153, 2.4],
  mccormick: [0.0162, 20.3],
  keurig_dr_pepper: [0.0163, 30.9],
  autozone: [0.0089, 66.7],
  williams_sonoma: [0.0033, 66.3],
  extra_space_storage: [0.0128, 39.5],
  rollins: [0.0112, 24.3],
  paychex: [0.0067, 35.9],
  ross_stores: [0.0058, 47.7],
  o_reilly_auto_parts: [-0.0034, 65.4],
  hilton: [0.0121, 31.9],
  marriott: [0.0135, 20.4],
  kimberly_clark: [0.0119, 17.6],
  monster_beverage: [0.0197, 41.3],
  royal_caribbean: [0.0118, 34.9],
  target: [0.0125, 15.7],
  starbucks: [0.0153, 15.4],
  disney: [0.0149, 22.5],
  costco: [0.0168, 10.6],
  walmart: [0.0135, 12.2],
  home_depot: [0.0014, 50.2],
  lowe_s: [0.0061, 46.7],
  coca_cola: [0.0125, 41.1],
  pepsico: [0.0108, 13.9],
  procter_gamble: [0.0124, 32.5],
  netflix: [0.0065, 33.8],
  apple: [0.0141, 36.3],
  microsoft: [0.0087, 36.1],
  google_s_owner_alphabet: [0.0089, 35.9],
  amazon: [0.0171, 7.6],
  meta: [0.013, 36.1],
  visa: [0.0207, 34.1],
  mastercard: [0.0279, 36.6],
  booking_com_s_owner: [0.0128, 36.3],
  uber: [0.0122, 6.9],
  colgate: [0.0105, 21.1],
  mondelez: [0.0141, 8.2],
  ups: [0.0114, 13.2],
  fedex: [0.0127, 5.3],
  mister_car_wash: [0.0061, 39.3],
  planet_fitness: [0.0114, 38.3],
  kindercare: [0.0099, 10.1],
  lucky_strike: [0.0124, 34.1],
  denny_s: [0.008, 34.7],
  mcdonald_s: [0.0007, 37.5],
  bowlin_travel_centers: [0.0112, 10.2],
};
const BUSINESSES = (() => {
  const out = {};
  const sig = (x) => +x.toPrecision(6);
  const hash = (s) => {
    let h = 5;
    for (const c of s) {
      h = (h * 33 + c.charCodeAt(0)) % 9973;
    }
    return h / 9973;
  };
  const key = (s) =>
    s
      .toLowerCase()
      .replace(/^the /, '')
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_|_$/g, '');

  const level = (p) =>
    p < 0.09 ? 2 : p < 0.749 ? 3 : p < 22 ? 4 : p < 1000 ? 5 : p < 12000 ? 6 : p < 60000 ? 7 : 8;
  const add = (name, o) => {
    let k = key(name);
    const [v, vol, da, mx] = GROUP[o.g];
    const E0 = sig(o.E0);
    const B = +(o.price / o.E0).toFixed(2);
    const vs = Math.min(v, 0.92 - E0 / o.rev);
    const vr = sig(o.rev * vs);
    const thin = o.g === 'street' ? 1 : Math.max(0.3, Math.min(1, (2.6 * E0) / (o.rev - vr)));
    const t = CAL[k] || [0, 30];
    const one = o.sites === 1;
    const nm = one ? 1 : o.pct ? 12 : o.sites < 15 ? 2 : +(o.sites * 0.12).toPrecision(1);
    const st = nm < 60 ? 1 : nm < 300 ? 5 : nm < 1000 ? 10 : 100;
    out[k] = {
      name,
      unit: o.unit,
      lv: o.lv ?? level(o.price),
      sites: o.sites,
      rev: sig(o.rev),
      vr,
      fix: sig(o.rev - vr - E0),
      E0,
      B,
      exit: [1.1, 1, 0.9, 0.74].map((x) => +(B * x).toFixed(2)),
      P: [0.2, 0.46, 0.24, 0.1],
      G: [0.045, 0.005, -0.03, -0.085].map(
        (x) => +(t[0] + x * vol * thin * (o.price < 1000 ? 1.4 : 1)).toFixed(4),
      ),
      cost: sig((0.7 * o.price) / o.sites),
      mx,
      da,
      k: t[1],
      n: one || nm === 2 ? 0 : Math.round((nm * 0.3) / st) * st,
      nm,
      ns: st,
      lim: +Math.min(7, 0.78 * B + 0.95).toFixed(1),
      goal: +(Math.max(0.07, Math.min(0.24, 0.25 - 0.0105 * B)) + (hash(k) - 0.5) * 0.03).toFixed(
        3,
      ),
      tag: o.tag,
      about: o.about,
      src: o.src || '',
      url: o.url || '',
      real: o.real || '',
      ...(one ? { one: 1 } : {}),
      ...(o.pct ? { pct: 1 } : {}),
    };
  };
  const rows = (s) => s.split('\n').map((r) => r.split('|'));
  const pc = (x) => x.replace(/^The /, '');
  STREET.forEach((s, lv) =>
    rows(s).forEach(([n, u, p, b, mg, tag, about]) =>
      add(n, {
        unit: u,
        lv,
        sites: 1,
        price: p / 1e6,
        E0: p / 1e6 / b,
        rev: p / 1e6 / b / mg,
        g: 'street',
        tag,
        about,
      }),
    ),
  );
  const shop = {};
  rows(SHOPS).forEach(([n, u, rm, em, p, g, tag]) => {
    const price = p / 1e6;
    const o = (shop[n] = {
      unit: u,
      sites: 1,
      price,
      rev: price / rm,
      E0: (price / em) * (1 - OWNER),
      g,
      tag,
      src: 'typical sale prices and earnings of real ones sold from 2021 to 2026, collected by BizBuySell',
      url: BBS,
    });
    add(n, {
      ...o,
      about: `A typical ${pc(n)}, built from the prices and earnings of real ones that sold.`,
      real: `Real businesses like this one sold for a typical price of $${Number(p).toLocaleString('en-US')}.`,
    });
  });
  rows(CHAINS).forEach(([n, s, N, up, tag]) => {
    const o = shop[s];
    const k = +N;
    add(n, {
      ...o,
      sites: k,
      price: o.price * k * up,
      rev: o.rev * k,
      E0: o.E0 * k,
      tag,
      about: `${k} ${o.unit} bought one at a time and joined together. Each location uses the numbers of a typical real one.`,
      src: `an invented group, where each location uses BizBuySell's typical numbers for a real ${pc(s)}`,
      real: "Private equity firms really do this. They buy lots of small shops and join them, because buyers pay more for one big company than for many little ones. It's called a roll up.",
    });
  });
  rows(REAL).forEach(([n, rev, e, p, g, tag, about]) =>
    add(n, {
      unit: 'percent',
      sites: 100,
      pct: 1,
      rev: +rev,
      E0: +e,
      price: +p,
      g,
      tag,
      about,
      src: 'its latest yearly filing with the SEC, and its stock market value in late 2026. Profit here is operating profit, and the price leaves out its debt',
      url: FILED,
    }),
  );
  rows(DEALS).forEach(([n, u, s, rev, e, p, g, tag, about, src, url, real]) =>
    add(n, { unit: u, sites: +s, rev: +rev, E0: +e, price: +p, g, tag, about, src, url, real }),
  );
  return out;
})();
if (typeof module !== 'undefined') {
  module.exports = { BUSINESSES };
}
