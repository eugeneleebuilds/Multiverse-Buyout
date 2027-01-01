// Deal rules and the five year buyout model. Money is in millions of dollars.

const NAMES = ['Easy money', 'Steady grind', 'Hard times', 'Nightmare'];
const TARGET = 1.2 ** 5;
if (typeof module !== 'undefined') {
  Object.assign(globalThis, require('./businesses.js'));
}

const poolOf = (lv) =>
  Object.keys(BUSINESSES).filter((k) => BUSINESSES[k].lv === lv && !BUSINESSES[k].merged);
const listing = (lv, n, seen = []) => {
  const all = poolOf(lv);
  const p = all.filter((k) => !seen.includes(k));
  const q = p.length >= 3 ? p : all;
  return q
    .map((k, i) => [rnd(n * 31 + lv * 7 + 1, i + 1), k])
    .sort((a, b) => a[0] - b[0])
    .slice(0, 3)
    .map((x) => x[1]);
};

const stepScale = (co) => BUSINESSES[co].B / 10.5;
const limOf = (co) => BUSINESSES[co].lim;
const maxDebt = (co) => +Math.min(0.93 * BUSINESSES[co].lim, 0.75 * BUSINESSES[co].B).toFixed(1);
const minDebt = (co) => +(0.4 * maxDebt(co)).toFixed(1);
const startingDebt = (co) => +(0.72 * maxDebt(co)).toFixed(1);
const hawkDebt = (co) => +(0.85 * maxDebt(co)).toFixed(1);

const swing = (co) => {
  const c = BUSINESSES[co];
  return Math.min(1, (2.1 * c.E0) / (c.rev - c.vr));
};
const money = (x) => {
  const a = Math.abs(x) * 1e6;
  const f =
    a >= 999.5e9
      ? '$' + (a / 1e12).toFixed(2) + 'T'
      : a >= 99.5e9
        ? '$' + Math.round(a / 1e9) + 'B'
        : a >= 9.995e9
          ? '$' + (a / 1e9).toFixed(1) + 'B'
          : a >= 999.5e6
            ? '$' + (a / 1e9).toFixed(2) + 'B'
            : a >= 19.95e6
              ? '$' + Math.round(a / 1e6) + 'M'
              : a >= 0.9995e6
                ? '$' + (a / 1e6).toFixed(2) + 'M'
                : a >= 9950
                  ? '$' + Math.round(a / 1e3) + 'K'
                  : a >= 99.5
                    ? '$' + Math.round(a).toLocaleString('en-US')
                    : '$' + a.toFixed(2);
  return (x < 0 && a > 0 ? '−' : '') + f;
};
const unitOf = (co) => {
  const e = BUSINESSES[co].E0;
  return e < 1e-4
    ? { k: 1e6, d: 2, l: 'In dollars' }
    : e < 0.005
      ? { k: 1e6, d: 0, l: 'In dollars' }
      : e < 1
        ? { k: 1000, d: 1, l: '$ thousands' }
        : e > 5000
          ? { k: 0.001, d: 1, l: '$ billions' }
          : { k: 1, d: 1, l: '$ millions' };
};
const TRAPS = {
  earnings: {
    y: 1,
    name: 'Inflated profit',
    say: 'They counted one time money as everyday profit.',
    word: 'oneoff',
    one: "Last year's profit included a one time sale. You can't sell the same thing twice, so that money won't come back.",
    clue: "Last year's profit included money from selling two buildings. You can only sell a building once, so that money won't come back.",
    hit: 'One time money had been counted as normal profit. Real profit is lower every year.',
  },
  lease: {
    y: 2,
    name: 'Rent jump',
    say: 'Cheap rent is about to end.',
    word: 'fixed',
    one: 'Your lease ends in year 2, and you pay 28% less than the shops next door. When it ends, the rent goes up.',
    clue: '43% of the leases end in year 2, and those locations pay 28% less than their neighbors. When the leases end, the rent goes up.',
    hit: 'The cheap leases ended, and the new rent is much higher. Your yearly costs go up for good.',
  },
  churn: {
    y: 2,
    name: 'Customers leaving',
    say: 'New customers quit faster than they used to.',
    word: 'churn',
    clue: "Of the people who joined four years ago, 78% stayed a full year. For the newest group, it's only 51%.",
    hit: 'Newer customers were quitting much faster than older ones. You serve fewer people this year.',
  },
  repairs: {
    y: 1,
    name: 'Skipped repairs',
    say: 'They stopped fixing things, and the bill is coming.',
    word: 'capex',
    clue: 'Spending on upkeep fell from 3.6% of sales to 0.7%, and equipment that lasts 12 years is already 11 years old.',
    hit: 'Years of skipped repairs came due at once. You paid for all of it this year.',
  },
  staff: {
    y: 1,
    name: 'Staff walking out',
    say: 'Workers are quitting much faster than normal.',
    word: 'turnover',
    clue: '84% of staff quit last year, when 49% is normal. Replacing them costs money every single year.',
    hit: 'People kept quitting, and hiring and training replacements costs more than anyone admitted. Your yearly costs are higher for good.',
  },
  supplier: {
    y: 2,
    name: 'Supplier price jump',
    say: 'A cheap supply deal is about to run out.',
    word: 'margin',
    clue: "The main supply deal ends in year 2, and it's 31% cheaper than what other companies pay. After that, you pay full price.",
    hit: 'The cheap supply deal ran out, and the new price is much higher. Your yearly costs go up for good.',
  },
  lawsuit: {
    y: 2,
    name: 'Hidden lawsuit',
    say: 'A big legal bill is on its way.',
    word: 'liability',
    clue: 'One claim was listed as "being discussed" for a huge amount, and the company hadn\'t set aside any money for it.',
    hit: 'The lawsuit settled, and you got the bill.',
  },
  presold: {
    y: 1,
    name: 'Borrowed sales',
    say: "They sold next year's business early to look good.",
    word: 'deferred',
    clue: 'In December they sold a mountain of half price gift cards. They already spent the cash, and you have to honor every card.',
    hit: 'Customers showed up with all those half price gift cards, and you had to serve them for free.',
  },
};
const EVENTS = [
  {
    t: 'Staff want a raise',
    q: 'Good people are leaving for better pay. What do you do?',
    o: [
      ["Raise everyone's pay", { fix: 0.0627, vol: 0.0366 }],
      ['Give bonuses in good years', { cash: 0.139, vol: 0.008 }],
      ['Say no', { vol: -0.0031 }],
    ],
  },
  {
    t: 'A rival opens next door',
    q: 'A rival with lots of money is opening right near you.',
    o: [
      ['Run an ad campaign', { cash: 0.187, vol: -0.002 }],
      ['Cut prices nearby', { pr: -0.0094 }],
      ['Ignore them', { vol: -0.017 }],
    ],
  },
  {
    t: 'New scheduling software',
    q: 'A software company says it can cut wasted staff hours.',
    o: [
      ['Use it everywhere', { cash: 0.298, fix: -0.016 }],
      ['Test it in a few places', { cash: 0.103, fix: -0.006 }],
      ['Skip it', {}],
    ],
  },
  {
    t: 'Your supplier deal is ending',
    q: 'Your biggest supplier wants to sign a new deal.',
    o: [
      ['Sign a long contract', { cash: 0.04, vr: -0.004 }],
      ['Switch to a cheaper supplier', { vr: -0.015, vol: -0.012 }],
      ['Keep things as they are', {}],
    ],
  },
  {
    t: 'A small competitor is for sale',
    q: 'The owner is retiring and wants a quick cash sale.',
    o: [
      ['Buy it', { cash: 0.173, vol: 0.03, fix: 0.025 }],
      ['Hire their best people', { cash: 0.049, vol: 0.004 }],
      ['Pass', {}],
    ],
  },
  {
    t: 'The bank offers a cheaper loan',
    q: "Pay a fee today and they'll lower your interest rate.",
    o: [
      ['Pay for the bigger discount', { cash: 0.05, rt: -0.01 }],
      ['Pay for the smaller discount', { cash: 0.02, rt: -0.004 }],
      ['Keep the loan you have', {}],
    ],
  },
  {
    t: 'Storm damage',
    q: 'A storm damaged several locations.',
    o: [
      ['Repair them properly', { cash: 0.268 }],
      ['Patch them up', { cash: 0.118, vol: -0.005 }],
      ['Close the worst ones', { vol: -0.0184, fix: -0.012 }],
    ],
  },
  {
    t: 'Loyalty program',
    q: 'Your team wants to reward customers who keep coming back.',
    o: [
      ['Launch it big', { cash: 0.141, vol: 0.012 }],
      ['Start small', { cash: 0.054, vol: 0.0046 }],
      ['Not now', {}],
    ],
  },
  {
    t: 'The CEO quits',
    q: 'The person running the company leaves in 30 days, and nobody is ready to replace her.',
    o: [
      ['Hire a star from outside', { cash: 0.204, vol: 0.001 }],
      ['Promote someone who already works here', { vol: -0.0078 }],
      ['Run it yourself for now', { vol: -0.01, fix: -0.004 }],
    ],
  },
  {
    t: 'Customer data leak',
    q: 'Hackers took customer records. Nobody outside knows yet.',
    o: [
      ['Tell customers and fix it', { cash: 0.174, vol: -0.004 }],
      ['Offer everyone a credit too', { cash: 0.241, vol: 0.001 }],
      ['Do only what the law requires', { cash: 0.115, vol: -0.009 }],
    ],
  },
  {
    t: 'The power bill doubled',
    q: "Electricity got expensive, and it's staying that way.",
    o: [
      ['Put solar panels on the roof', { cash: 0.178, fix: -0.014 }],
      ['Open fewer hours', { vol: -0.0147, fix: -0.014 }],
      ['Just pay it', { fix: 0.0087 }],
    ],
  },
  {
    t: 'A famous influencer visits',
    q: "She has nine million followers, and she's standing in your lobby.",
    o: [
      ['Pay her for a video', { cash: 0.085, vol: 0.0075 }],
      ['Offer her a free visit', { cash: 0.023, vol: 0.002 }],
      ['Treat her like anyone else', {}],
    ],
  },
  {
    t: 'Nobody wants the late shift',
    q: 'The evening schedule is half empty.',
    o: [
      ['Pay extra for evenings', { fix: 0.0097 }],
      ['Close earlier', { vol: -0.0115, fix: -0.009 }],
      ['Make managers cover it', { vol: -0.0058 }],
    ],
  },
  {
    t: 'The website keeps crashing',
    q: "Customers can't book or pay online half the time.",
    o: [
      ['Build a new one', { cash: 0.161, vol: 0.002 }],
      ['Patch the old one', { cash: 0.099, vol: -0.0035 }],
      ['Tell people to call instead', { vol: -0.0116 }],
    ],
  },
  {
    t: 'Someone wants your buildings',
    q: 'An investor will buy the buildings you own and rent them back to you.',
    o: [
      ['Sell them all', { cash: -0.478, fix: 0.025 }],
      ['Sell a few', { cash: -0.157, fix: 0.0078 }],
      ['Keep them', {}],
    ],
  },
  {
    t: 'A bad review goes viral',
    q: "The video has four million views, and it isn't flattering.",
    o: [
      ['Apologize and give refunds', { cash: 0.083, vol: -0.002 }],
      ['Answer with a joke', { vol: -0.0089 }],
      ['Wait for it to pass', { vol: -0.0087 }],
    ],
  },
  {
    t: 'New safety rules',
    q: 'Every location has to meet a stricter standard.',
    o: [
      ['Upgrade everything now', { cash: 0.24 }],
      ['Do it slowly', { cash: 0.111, fix: 0.0068 }],
      ['Close the ones that fail', { vol: -0.0178, fix: -0.013 }],
    ],
  },
  {
    t: 'A big company wants a discount',
    q: "They'll send you all their employees if you lower your prices for them.",
    o: [
      ['Sign the deal', { pr: -0.011, vol: 0.0168 }],
      ['Try it with one office', { pr: -0.0035, vol: 0.0078 }],
      ['Turn them down', {}],
    ],
  },
  {
    t: 'Cheap space opens up',
    q: "A landlord has empty space he's desperate to fill.",
    o: [
      ['Take all of it', { cash: 0.086, vol: 0.012, fix: 0.0078 }],
      ['Take the best one', { cash: 0.042, vol: 0.005, fix: 0.0025 }],
      ['Pass', {}],
    ],
  },
  {
    t: 'A surprise refund',
    q: 'The government says you overpaid your taxes. The check is real.',
    o: [
      ['Pay down the loan', { cash: -0.1137 }],
      ['Spend it on ads', { vol: 0.0091 }],
      ['Split it with your staff', { cash: -0.062, vol: 0.0042 }],
    ],
  },
  {
    t: 'The machines are wearing out',
    q: 'Something breaks every week, and customers have noticed.',
    o: [
      ['Replace them all', { cash: 0.191, fix: -0.006 }],
      ['Fix only the worst ones', { cash: 0.115, vol: -0.002 }],
      ['Run them until they die', { vol: -0.0119 }],
    ],
  },
  {
    t: 'The busiest summer ever',
    q: 'A new attraction opened in town, and tourists are everywhere.',
    o: [
      ['Stay open late', { vol: 0.0166, fix: 0.0221 }],
      ['Raise prices for the season', { pr: 0.0032, vol: -0.003 }],
      ['Carry on as normal', { vol: 0.0028 }],
    ],
  },
  {
    t: 'Money is going missing',
    q: 'The cash registers come up short at a few locations.',
    o: [
      ['Install cameras', { cash: 0.116, fix: -0.002 }],
      ['Check the books and fire the thief', { cash: 0.053, vol: -0.001 }],
      ['Ignore it', { fix: 0.0042 }],
    ],
  },
  {
    t: 'Your best manager gets an offer',
    q: 'The Bull wants to hire her away from you.',
    o: [
      ['Match the salary', { fix: 0.0127 }],
      ['Give her a one time bonus', { cash: 0.094 }],
      ['Wish her luck', { vol: -0.0075 }],
    ],
  },
  {
    t: 'Supplies cost more',
    q: 'Prices jumped all over the world, and everyone pays more.',
    o: [
      ['Pass it on to customers', { pr: 0.0033, vol: -0.014 }],
      ['Absorb the cost', { vr: 0.0096 }],
      ['Stock up before it gets worse', { cash: 0.108 }],
    ],
  },
];

const STREETS = {
  0: {
    t: 'The guy who watches your stuff wants more',
    q: 'He says another alley pays better.',
    o: [
      ['Pay him more', { fix: 0.0081, vol: 0.0048 }],
      ['Promise a cut of good days', { cash: 0.033, vol: 0.008 }],
      ['Say no', { vol: -0.0015 }],
    ],
  },
  1: {
    t: 'Someone set up right next to you',
    q: 'Same idea, shinier sign.',
    o: [
      ['Make a bigger sign', { cash: 0.113, vol: -0.002 }],
      ['Cut your prices', { pr: -0.0152 }],
      ['Ignore them', { vol: -0.0218 }],
    ],
  },
  3: {
    t: 'Your source is drying up',
    q: 'The kid who finds your supplies wants a new deal.',
    o: [
      ['Shake on a long deal', { cash: 0.02, vr: -0.004 }],
      ['Find somebody cheaper', { vr: -0.021, vol: -0.012 }],
      ['Keep things as they are', {}],
    ],
  },
  4: {
    t: 'A rival is moving out of town',
    q: "He'll sell you his whole setup, today only.",
    o: [
      ['Buy it', { cash: 0.131, vol: 0.03, fix: 0.025 }],
      ['Just hire his cousin', { cash: 0.023, vol: 0.004 }],
      ['Pass', {}],
    ],
  },
  5: {
    t: 'The lender is in a good mood',
    q: "Pay a little today and he'll lower your interest rate.",
    o: [
      ['Pay for the bigger discount', { cash: 0.021, rt: -0.01 }],
      ['Pay for the smaller discount', { cash: 0.02, rt: -0.004 }],
      ['Keep the loan you have', {}],
    ],
  },
  7: {
    t: 'Regulars want a punch card',
    q: 'Buy nine, get one free.',
    o: [
      ['Print a big stack', { cash: 0.069, vol: 0.012 }],
      ['Draw a few by hand', { cash: 0.026, vol: 0.0046 }],
      ['Not now', {}],
    ],
  },
  9: {
    t: 'A raccoon ate your IOU book',
    q: 'Nobody knows who owes you what.',
    o: [
      ['Ask around nicely', { cash: 0.175, vol: -0.004 }],
      ["Forgive everyone's debts", { cash: 0.204, vol: 0.001 }],
      ['Guess and hope', { cash: 0.15, vol: -0.009 }],
    ],
  },
  10: {
    t: 'Your extension cord got unplugged',
    q: 'The neighbor wants twice as much for the outlet.',
    o: [
      ['Find your own battery', { cash: 0.073, fix: -0.014 }],
      ['Open fewer hours', { vol: -0.0128, fix: -0.014 }],
      ['Just pay him', { fix: 0.0314 }],
    ],
  },
  11: {
    t: 'A kid with nine followers is filming you',
    q: "She says she's about to blow up.",
    o: [
      ['Pay her for a video', { cash: 0.04, vol: 0.0075 }],
      ['Offer her a freebie', { cash: 0.02, vol: 0.002 }],
      ['Treat her like anyone else', {}],
    ],
  },
  12: {
    t: "It's freezing after dark",
    q: 'Nobody wants to stand out there at night.',
    o: [
      ['Pay extra for evenings', { fix: 0.0183 }],
      ['Close earlier', { vol: -0.0075, fix: -0.009 }],
      ['Do it yourself', { vol: -0.005 }],
    ],
  },
  13: {
    t: 'Your cardboard sign fell apart',
    q: 'It rained, and now it says "OPE".',
    o: [
      ['Get a real sign made', { cash: 0.119, vol: 0.002 }],
      ['Tape it back together', { cash: 0.089, vol: -0.0035 }],
      ['Just yell instead', { vol: -0.0195 }],
    ],
  },
  15: {
    t: 'Someone is telling everyone you stink',
    q: "He's loud, and he's standing on the corner.",
    o: [
      ['Apologize and give refunds', { cash: 0.054, vol: -0.002 }],
      ['Yell back something funny', { vol: -0.0116 }],
      ['Wait for him to get tired', { vol: -0.0113 }],
    ],
  },
  17: {
    t: 'The bus driver wants a group deal',
    q: "He'll bring everyone on his route if you charge them less.",
    o: [
      ['Shake on it', { pr: -0.011, vol: 0.0166 }],
      ['Try it with one bus', { pr: -0.0035, vol: 0.0052 }],
      ['Turn him down', {}],
    ],
  },
  18: {
    t: 'The next spot over is free',
    q: 'Nobody is using that patch of sidewalk.',
    o: [
      ['Take all of it', { cash: 0.056, vol: 0.012, fix: 0.0078 }],
      ['Take half', { cash: 0.024, vol: 0.005, fix: 0.0025 }],
      ['Pass', {}],
    ],
  },
  19: {
    t: 'You found money in an old coat',
    q: 'Real money. In your own coat.',
    o: [
      ['Pay down the loan', { cash: -0.0813 }],
      ['Spend it on flyers', { vol: 0.0148 }],
      ['Split it with your helper', { cash: -0.061, vol: 0.0042 }],
    ],
  },
  20: {
    t: 'Everything you own is falling apart',
    q: 'The good wheel is now the bad wheel.',
    o: [
      ['Replace it all', { cash: 0.127, fix: -0.006 }],
      ['Fix only the worst part', { cash: 0.105, vol: -0.002 }],
      ['Use it until it dies', { vol: -0.0218 }],
    ],
  },
  21: {
    t: 'The circus is in town',
    q: 'Crowds everywhere, and they all have change.',
    o: [
      ['Stay open late', { vol: 0.0064, fix: 0.0086 }],
      ['Raise prices for the week', { pr: 0.0085, vol: -0.0079 }],
      ['Carry on as normal', { vol: 0.004 }],
    ],
  },
  23: {
    t: 'The Bull wants your helper',
    q: 'He offered her a sandwich. Every day.',
    o: [
      ['Offer two sandwiches', { fix: 0.0304 }],
      ['Give her a one time gift', { cash: 0.045 }],
      ['Wish her luck', { vol: -0.0079 }],
    ],
  },
  24: {
    t: 'Everything costs more this year',
    q: 'Even the free stuff.',
    o: [
      ['Pass it on to customers', { pr: 0.0035, vol: -0.015 }],
      ['Absorb the cost', { vr: 0.0186 }],
      ['Stock up before it gets worse', { cash: 0.061 }],
    ],
  },
};
const rnd = (seed, k) => {
  const x = Math.sin(seed * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const irr = (x, t = 5) => (x <= 0 ? -1 : x ** (1 / t) - 1);

const openCost = (C, n) => C.cost * n * (C.nm > 2 ? 1 + 0.9 * Math.max(0, n / C.nm - 0.45) : 1);
const nodeAt = (done, t = done.length) => {
  let i = 0;
  for (let k = 0; k < t; k++) {
    i = i * 4 + done[k];
  }
  return i;
};

function simulate(deal) {
  const company = BUSINESSES[deal.co];
  const startProfit = company.E0;
  const price = deal.m * startProfit;
  const fees = 0.02 * price;
  const startDebt = deal.d * startProfit;
  const equity = price + fees - startDebt;
  const done = deal.done || [];
  const shareOfProblem = deal.guard ? 0.5 : 1;
  const problem = deal.trap;
  let paths = [{ w: 1, vol: 1, D: startDebt, E: startProfit, moic: 1, dead: 0 }];
  const levels = [paths];
  const costToExpand = (n) => openCost(company, n);
  const passThrough = swing(deal.co);
  const exitBonus = deal.xm || 1;
  let priceIndex = 1;
  let locations = company.sites;
  let fixedIndex = 1;
  let variableIndex = 1;
  let rate = rateOf(deal);
  for (let year = 1; year <= 5; year++) {
    const plan = (deal.plan && deal.plan[year]) || { p: deal.p, n: deal.n };
    const effects = plan.fx || {};
    const priceRaise = plan.p / 100;
    const customersLost = 0.3 * priceRaise + company.k * Math.max(0, priceRaise - 0.03) ** 2;
    const realRaise = 0.025 + (priceRaise - 0.025) * passThrough;
    let odds = company.P;
    let growth = company.G;
    let now = done.length + 1;
    if (deal.stress === 'credit' && year >= now) {
      if (year === now) {
        odds = [0, 0.1, 0.35, 0.55];
        rate += 0.02;
      }
    }
    if (deal.stress === 'war' && year === now) {
      growth = growth.map((x) => x - 0.08);
    }
    if (year <= done.length) {
      odds = [0, 1, 2, 3].map((state) => (state === done[year - 1] ? 1 : 0));
    }
    priceIndex *= 1 + realRaise + (effects.pr || 0);
    fixedIndex *= 1 + (effects.fix || 0);
    variableIndex *= 1 + (effects.vr || 0);
    rate += effects.rt || 0;
    const inflation = 1.025 ** year;
    const locationsBefore = locations;
    locations += plan.n;
    let extraCost = 0;
    let cash = (effects.cash || 0) * startProfit;
    let volumeChange = (effects.vol || 0) - customersLost;
    if (problem === 'earnings') {
      extraCost = 0.1 * startProfit;
    }
    if ((problem === 'lease' || problem === 'supplier') && year >= 2) {
      extraCost = 0.11 * startProfit * shareOfProblem;
    }
    if (problem === 'staff') {
      extraCost = 0.09 * startProfit * shareOfProblem;
    }
    if (problem === 'churn' && year === 2) {
      volumeChange -= 0.07 * shareOfProblem * swing(deal.co);
    }
    if ((problem === 'repairs' && year === 1) || (problem === 'lawsuit' && year === 2)) {
      cash += 0.45 * startProfit * shareOfProblem;
    }
    if (problem === 'presold' && year === 1) {
      cash += 0.34 * startProfit * shareOfProblem;
      volumeChange -= 0.01 * shareOfProblem;
    }
    if (deal.promise && year === 1) {
      cash += 0.12 * startProfit;
    }
    const next = [];
    for (const path of paths) {
      for (let state = 0; state < 4; state++) {
        const chance = path.w * odds[state];
        if (path.dead) {
          next.push({ ...path, w: chance });
          continue;
        }
        const customers = path.vol * (1 + growth[state] + volumeChange);
        const volume = (customers * (locationsBefore + plan.n / 2)) / company.sites;
        const revenue = company.rev * volume * priceIndex;
        const ebitda =
          revenue -
          company.vr * volume * inflation * variableIndex -
          company.fix * (locations / company.sites) * inflation * fixedIndex -
          extraCost;
        const interest = Math.max(0, path.D) * rate;
        const tax =
          0.25 *
          Math.max(
            0,
            ebitda - company.da * revenue - Math.min(interest, 0.3 * Math.max(0, ebitda)),
          );
        const freeCash =
          ebitda - interest - tax - company.mx * revenue - costToExpand(plan.n) * inflation - cash;
        const debt = path.D - freeCash;
        const dead = ebitda <= 0 || debt / ebitda > company.lim ? year : 0;
        next.push({
          w: chance,
          vol: customers,
          sites: locations,
          rev: revenue,
          E: ebitda,
          D: debt,
          F: freeCash,
          int: interest,
          tax,
          mnt: company.mx * revenue,
          inv: costToExpand(plan.n) * inflation + cash,
          dead,
          moic: dead ? 0 : Math.max(0, (ebitda * company.exit[state] * exitBonus - debt) / equity),
        });
      }
    }
    paths = next;
    levels.push(paths);
  }
  const ranked = paths
    .map((path, i) => i)
    .filter((i) => paths[i].w > 0)
    .sort((path, b) => paths[path].moic - paths[b].moic);
  let running = 0;
  let mid = ranked[ranked.length - 1];
  for (const i of ranked) {
    running += paths[i].w;
    if (running >= 0.5 - 1e-9) {
      mid = i;
      break;
    }
  }
  const chanceOf = (effects) => paths.reduce((x, path) => x + (effects(path) ? path.w : 0), 0);
  return {
    L: levels,
    ev: price,
    fee: fees,
    D0: startDebt,
    eq: equity,
    mid,
    best: ranked[ranked.length - 1],
    worst: ranked[0],
    irr: irr(paths[mid].moic),
    win: chanceOf((path) => path.moic >= TARGET),
    lose: chanceOf((path) => path.moic < 1),
    dead: chanceOf((path) => path.dead),
  };
}
function secrets(S) {
  const B = BUSINESSES[S.co].B;
  const z = stepScale(S.co);
  return {
    H: B + z * (-0.2 + rnd(S.seed, 1) * 1.7),
    N: B + z * (-0.5 + rnd(S.seed, 2) * 2.4),
    R:
      B +
      z *
        (-0.3 + rnd(S.seed, 3) * 0.8 - (S.guard ? (trapOf(S.seed) === 'earnings' ? 0.9 : 0.3) : 0)),
  };
}
const trapOf = (seed) => Object.keys(TRAPS)[Math.floor(rnd(seed, 21) * 8)];

const suspectsOf = (seed) => {
  const T = trapOf(seed);
  return [
    T,
    ...Object.keys(TRAPS)
      .filter((k) => k !== T)
      .map((k, i) => [rnd(seed, 120 + i), k])
      .sort((a, b) => a[0] - b[0])
      .slice(0, 3)
      .map((x) => x[1]),
  ].sort((a, b) => Object.keys(TRAPS).indexOf(a) - Object.keys(TRAPS).indexOf(b));
};
const filesOf = (seed) => {
  const s = suspectsOf(seed);
  const rest = Object.keys(TRAPS).filter((k) => !s.includes(k));
  return [...s, rest[Math.floor(rnd(seed, 130) * rest.length)]]
    .map((k, i) => [rnd(seed, 131 + i), k])
    .sort((a, b) => a[0] - b[0])
    .map((x) => x[1]);
};

const clueOf = (S) => {
  const t = TRAPS[trapOf(S.seed)];
  return (BUSINESSES[S.co].one && t.one) || t.clue;
};
const adjustedEbitda = (S) =>
  BUSINESSES[S.co].E0 * (S.known && trapOf(S.seed) === 'earnings' ? 0.9 : 1);

const CHAIN = /software|CEO quits|Storm|buildings|safety rules|going missing/;
const eventsOf = (seed, co) =>
  EVENTS.map((e, i) => [rnd(seed, 40 + i), i])
    .filter((x) => !(BUSINESSES[co].one && CHAIN.test(EVENTS[x[1]].t)))
    .sort((a, b) => a[0] - b[0])
    .slice(0, 5)
    .map((x) => x[1])
    .sort((a, b) => (b === 5) - (a === 5) || 0);

const eventFor = (seed, t, co) => {
  const w = swing(co);
  const ei = eventsOf(seed, co)[t - 1];
  const e = (BUSINESSES[co].lv < 2 && STREETS[ei]) || EVENTS[ei];
  const k = Math.floor(rnd(seed, 80 + t) * 3);
  const o = e.o.map(([l, fx], i) => {
    const j = /software|cheaper loan|Loyalty|your buildings|a discount|Cheap space|influencer/.test(
      EVENTS[ei].t,
    )
      ? 0
      : i;
    const a = 0.42 + rnd(seed, 200 + t * 10 + j) * 1.6;
    const b = 0.4 + rnd(seed, 300 + t * 10 + j) * 1.3;
    const r = {};
    for (const q in fx) {
      r[q] = +(fx[q] * 1.4 * (q === 'cash' ? a : q === 'rt' ? b : b * w)).toFixed(4);
    }
    return [l, r];
  });
  return { ...e, o: o.map((_, i) => o[(i + k) % 3]) };
};

const rateOf = (o) =>
  (o.rate || 0.09) + (0.005 * Math.max(0, o.d - 0.57 * limOf(o.co)) * 7) / limOf(o.co);
const luckOf = (seed, t) => 0.5 + rnd(seed, 60 + t);
function stateOf(S, t) {
  let x = rnd(S.seed, 70 + t);
  let i = 0;
  const P = BUSINESSES[S.co].P;
  while (i < 3 && x >= P[i]) {
    x -= P[i++];
  }
  return i;
}
const real = (fx, luck) => {
  const r = { ...fx };
  for (const k of ['vol', 'fix', 'vr']) {
    if (r[k]) {
      r[k] *= r[k] > 0 === (k === 'vol') ? luck : 2 - luck;
    }
  }
  return r;
};

const moveGrid = (co) => {
  const c = BUSINESSES[co];
  return c.nm < 4
    ? [0, 1, 2].filter((n) => n <= c.nm)
    : [0, 0.3, 0.6, 0.9].map((f) => Math.round((f * c.nm) / c.ns) * c.ns);
};
function bestMoves(o, t, opts) {
  const r = [];
  opts.forEach((x, i) => {
    for (const p of [2, 3, 4, 5, 6]) {
      for (const n of moveGrid(o.co)) {
        const q = simulate({ ...o, p, n, plan: { ...o.plan, [t]: { p, n, fx: x[1] } } });
        r.push({
          i,
          p,
          n,
          avg: q.L[5].reduce((s, a) => s + a.w * a.moic, 0),
          lose: q.lose,
          dead: q.dead,
        });
      }
    }
  });
  return r.sort((a, b) => b.avg - a.avg);
}

const dailyOf = (day) => {
  let h = 7;
  for (const c of day) {
    h = (h * 31 + c.charCodeAt(0)) % 99991;
  }
  const r = rnd(h, 5);
  return {
    seed: (h % 99998) + 1,
    co: ((p) => p[Math.floor(r * p.length)])(
      Object.keys(BUSINESSES).filter((k) => BUSINESSES[k].lv > 2 && BUSINESSES[k].goal > 0.1),
    ),
  };
};

const PERKS = {
  dump: ['Dig through the trash', 'You can open one more file here.'],
  garage: [
    'Ping pong',
    "You can play the Hawk before the last offers. If you win he can't bid as high.",
  ],
  diner: ['The regular', 'The guy at the counter knows about how low the Owl will go.'],
  cubes: [
    'Jam the printer',
    "If you don't like a problem you can lose the memo and get a different one. You can do it once.",
  ],
  night: [
    'The telescope',
    "The Hawk works across the street. You can see what he's about to do two times.",
  ],
  sunset: ['Pool party', "Push one of your investors in the pool and he'll say yes to anything."],
  casino: ['Red or black', "You can bet some of the company's money on the wheel, one time."],
  jet: [
    'Find a buyer overseas',
    "After two years you can fly out and look for somebody who'll pay more. The gas costs you either way.",
  ],
  yacht: ['Mergers', 'You can buy two companies together and combine them.'],
};

const mergeKey = (a, b) => 'm~' + a + '~' + b;
function ensureCo(key) {
  if (BUSINESSES[key] || !/^m~/.test(key || '')) {
    return !!BUSINESSES[key];
  }
  const [, i, j] = key.split('~');
  const a = BUSINESSES[i];
  const b = BUSINESSES[j];
  if (!a || !b || i === j) {
    return false;
  }
  const E0 = a.E0 + b.E0;
  const w = a.E0 / E0;
  const mx = (x, y) => x * w + y * (1 - w);
  const B = +mx(a.B, b.B).toFixed(2);
  const arr = (k) => a[k].map((v, n) => +mx(v, b[k][n]).toFixed(4));
  const rw = a.rev / (a.rev + b.rev);
  const each = (c) => (c.cost * c.sites) / 100;
  BUSINESSES[key] = {
    name: a.name + ' and ' + b.name.replace(/^The /, 'the '),
    unit: 'percent',
    pct: 1,
    lv: 8,
    merged: 1,
    of: [i, j],
    sites: 100,
    rev: a.rev + b.rev,
    vr: a.vr + b.vr,
    fix: a.fix + b.fix,
    E0,
    B,
    exit: arr('exit'),
    P: a.P,
    G: arr('G'),
    cost: each(a) + each(b),
    mx: a.mx * rw + b.mx * (1 - rw),
    da: a.da * rw + b.da * (1 - rw),
    k: mx(a.k, b.k),
    n: Math.min(4, Math.round(mx(a.pct ? a.n : 4, b.pct ? b.n : 4))),
    nm: 12,
    ns: 1,
    lim: +Math.min(7, 0.78 * B + 0.95).toFixed(1),
    goal: 0,
    tag: 'Two companies, one owner',
    about: 'Two companies, one owner. Joining them can cut a lot of cost, or go badly wrong.',
    src: '',
    url: '',
    real: '',
  };
  return true;
}

const MERGE = [
  ['Join them fast', { cash: 0.35, fix: -0.052, vol: -0.024 }],
  ['Join them slowly', { cash: 0.12, fix: -0.023, vol: -0.005 }],
  ['Keep them separate', {}],
];
const combineEffects = (a, b) => {
  const r = { ...a };
  for (const k in b || {}) {
    r[k] = (r[k] || 0) + b[k];
  }
  return r;
};

const swapSeed = (seed, t, co) => {
  const five = [1, 2, 3, 4, 5].map((y) => eventFor(seed, y, co).t);
  for (let i = 1; i < 60; i++) {
    if (!five.includes(eventFor(seed + i * 7919, t, co).t)) {
      return seed + i * 7919;
    }
  }
  return seed;
};
const BET = 0.3;
const WHEEL = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14,
  31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26,
];
const REDS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];

const flyTo = (seed) => {
  const r = rnd(seed, 410);
  return r < 0.35
    ? ['They flew you there to say no. You sell at home for the normal price.', 0.99]
    : r < 0.75
      ? ["A rival chain wants in. They'll pay 5% more than anyone at home.", 1.04]
      : ["A billionaire fell in love with it. He'll pay 11% more than anyone at home.", 1.1];
};
const priceText = (S, x) => money(x * BUSINESSES[S.co].E0);

const roundPrice = (x) => Math.round(x * 100) / 100;
const limitOf = (S, k) =>
  roundPrice(
    secrets(S)[k] +
      stepScale(S.co) *
        (((S.adj || {})[k] || 0) +
          ((k === 'H' && S.pong) || 0) +
          ({ pocket: -0.3, allin: 0.2 }[S.mode] || 0)),
  );
const needOf = (S) => secrets(S).R + (S.d > 0.86 * limOf(S.co) ? 0.4 * stepScale(S.co) : 0);
const openBid = (S, k) =>
  roundPrice(
    Math.max(
      BUSINESSES[S.co].B - 1.2 * stepScale(S.co),
      limitOf(S, k) - stepScale(S.co) * (0.5 + rnd(S.seed, k === 'H' ? 11 : 12) * 0.5),
    ),
  );
const lastBid = (S, k) =>
  roundPrice(
    Math.max(
      (S.first || {})[k] || 0,
      limitOf(S, k) - stepScale(S.co) * rnd(S.seed, k === 'H' ? 13 : 14) * 0.35,
    ),
  );
const TACTICS = {
  bluff: [
    'Bluff',
    "Hint that you can go much higher. A rival who believes you gets scared and lowers his limit. One who doesn't raises it. Works better if you're in the lead.",
  ],
  hawk: [
    "Question the Hawk's loans",
    "Ask, in front of everyone, how he'll pay for it. His bank gets careful, and his limit always drops.",
  ],
  bull: [
    "Question the Bull's plan",
    "Ask whether his investors know how high he's going. His limit always drops.",
  ],
  owl: [
    'Win over the Owl',
    "Promise to protect jobs. She'll treat your last offer as a bit higher than it is, but the promise costs you money in year 1.",
  ],
  fox: ['Send in the Fox', 'She finds out roughly how high each rival can go.'],
};
function useTactic(S, v) {
  const adj = { ...S.adj };
  const cred = { ...S.cred };
  const say = [];
  let intel = null;
  let promise = S.promise;
  if (v === 'hawk') {
    adj.H = -0.5;
    say.push("The Hawk's bank gets nervous, and his limit drops.");
  }
  if (v === 'bull') {
    adj.N = -0.5;
    say.push("The Bull's investors push back, and his limit drops.");
  }
  if (v === 'owl') {
    cred.you += 0.4;
    promise = true;
    say.push('The Owl likes your promise. Your final offer will count for more.');
  }
  if (v === 'bluff') {
    const lead = S.first.you >= Math.max(S.first.H, S.first.N);
    for (const [k, n, p] of [
      ['H', 'The Hawk', 0.4],
      ['N', 'The Bull', 0.6],
    ]) {
      const ok =
        rnd(S.seed, k === 'H' ? 31 : 32) < p + (lead ? 0.2 : 0) - (S.mem && S.mem.bluff ? 0.2 : 0);
      adj[k] = ok ? -0.45 : 0.25;
      say.push(
        ok
          ? `${n} believed your bluff and lowered his limit.`
          : `${n} saw through your bluff and raised his limit.`,
      );
    }
  }
  if (v === 'fox') {
    intel = {};
    for (const k of ['H', 'N']) {
      const z = stepScale(S.co);
      const lo = limitOf(S, k) - z * (0.1 + rnd(S.seed, k === 'H' ? 33 : 34) * 0.3);
      intel[k] = [lo, lo + 0.5 * z];
    }
    say.push('The Fox comes back with numbers.');
  }
  return { adj, cred, intel, promise, say };
}
function settle(S, last) {
  const z = stepScale(S.co);
  const v = { you: S.m + z * S.cred.you };
  for (const k in last) {
    v[k] = last[k] + z * S.cred[k];
  }
  let w = 'you';
  for (const k in last) {
    if (v[k] > v[w] + 1e-6) {
      w = k;
    }
  }
  const rest = Object.keys(v)
    .filter((k) => k !== w)
    .sort((a, b) => v[b] - v[a])[0];
  const ok = v[w] >= needOf(S) - 1e-6;
  return {
    win: w,
    over: !ok ? 'pulled' : w === 'you' ? 'win' : 'lost',
    second: rest,
    gap: rest ? v[w] - v[rest] : null,
  };
}

function withoutYou(S) {
  const f = S.first ? S : { ...S, first: { H: 0, N: 0 } };
  const r = ['H', 'N']
    .filter((k) => !(S.out || {})[k])
    .map((k) => [k, lastBid(f, k)])
    .filter(([k, b]) => b + stepScale(S.co) * ((S.cred || {})[k] || 0) >= needOf(S) - 1e-6)
    .sort((x, y) => y[1] - x[1]);
  return r[0] || null;
}
if (typeof module !== 'undefined') {
  module.exports = {
    PERKS,
    mergeKey,
    ensureCo,
    MERGE,
    combineEffects,
    swapSeed,
    flyTo,
    BET,
    WHEEL,
    REDS,
    STREETS,
    listing,
    poolOf,
    stepScale,
    limOf,
    maxDebt,
    minDebt,
    startingDebt,
    hawkDebt,
    swing,
    money,
    unitOf,
    moveGrid,
    clueOf,
    suspectsOf,
    filesOf,
    dailyOf,
    adjustedEbitda,
    eventFor,
    rateOf,
    openCost,
    withoutYou,
    BUSINESSES,
    TRAPS,
    EVENTS,
    simulate,
    secrets,
    trapOf,
    eventsOf,
    luckOf,
    stateOf,
    real,
    openBid,
    lastBid,
    limitOf,
    needOf,
    useTactic,
    settle,
    TACTICS,
    bestMoves,
    nodeAt,
    irr,
    TARGET,
  };
}
