// Finance words and explanations for new players.

const big = money;
const low = (c) => c.name.replace(/^The /, 'the ');
const debtOf = (c) => +(0.72 * Math.min(0.93 * c.lim, 0.75 * c.B)).toFixed(1);
const WORDS = {
  pe: [
    'Private equity',
    'A fund takes money from investors and buys entire companies with it. They try to fix the company up and then sell it a few years later.',
    () => 'You run one of these funds. So does the Hawk.',
  ],
  lbo: [
    'Leveraged buyout (LBO)',
    "Buying a company with a lot of borrowed money. It's kind of like a mortgage. You put some money down and then the business pays off the loan for you.",
    (c) =>
      `You could buy ${low(c)} for about ${big(c.B * c.E0)} and borrow ${big(debtOf(c) * c.E0)} of it.`,
  ],
  ebitda: [
    'EBITDA',
    'What the business makes in a year before you take out loan interest, taxes and wear on the equipment. When this game says profit, this is what it means.',
    (c) => `${c.name} made ${big(c.E0)} last year.`,
  ],
  multiple: [
    'Multiple',
    "How many years of profit you're paying for something. You get it by dividing the price by one year of profit. It makes it easy to compare a tiny company to a huge one.",
    (c) =>
      `${big(c.B * c.E0)} for a company that makes ${big(c.E0)} a year is ${c.B.toFixed(1)}x, or ${c.B.toFixed(1)} years of profit.`,
  ],
  equity: [
    'Equity',
    "The part of the price that isn't borrowed, like a down payment on a house. When you sell, the lenders get paid back first and the rest is yours.",
    () =>
      'Pay $100M, borrow $60M, and your equity is $40M. Sell for $120M with the same debt, and your $40M has become $60M.',
  ],
  leverage: [
    'Leverage',
    "How much you owe compared to what you make in a year. If you borrow more you don't have to put in as much yourself, so you can win bigger, but you can lose bigger too.",
    (c) =>
      `Owing ${big(debtOf(c) * c.E0)} while making ${big(c.E0)} a year is ${debtOf(c)}x leverage.`,
  ],
  covenant: [
    'Covenant',
    "A promise you make to the people lending you money. In this game you promise your debt won't go past a certain number of years of profit. If it does they take the company.",
    (c) =>
      `The limit here is ${c.lim}. If you owe ${big(debtOf(c) * c.E0)}, profit has to stay above ${big((debtOf(c) * c.E0) / c.lim)}.`,
  ],
  dd: [
    'Due diligence',
    "Going through a company's records before you buy it to see if anything is wrong. The files are usually kept in something called a data room.",
    () => "It's like having a mechanic look at a used car before you pay for it.",
  ],
  oneoff: [
    'One time gain',
    "Money that only came in once. You shouldn't count it as profit because you won't get it again next year.",
    () => "Sell your bike for $200 and you had a good month. You didn't get a raise.",
  ],
  adj: [
    'Adjusted EBITDA',
    'Profit after you take out anything that only happened once. This is the number you want to use when you figure out what to pay.',
    (c) =>
      `If ${big(0.1 * c.E0)} of ${low(c)}'s ${big(c.E0)} came from selling buildings, adjusted EBITDA is ${big(0.9 * c.E0)}.`,
  ],
  churn: [
    'Churn',
    'How many customers leave. The opposite is retention, which is how many stay.',
    () =>
      'If 100 people join a gym and 70 are still there a year later, churn is 30% and retention is 70%.',
  ],
  capex: [
    'Capex',
    "Short for capital expenditure. It's money you spend on stuff that lasts a long time like buildings and equipment. If you stop spending it your profit looks great until everything breaks.",
    () => "Never changing your car's oil saves money right up until the engine dies.",
  ],
  fixed: [
    'Fixed costs',
    "Bills you have to pay no matter how business is going, like rent. They're what makes a bad year really hurt.",
    (c) => `${c.name} has about ${big(c.fix)} of them every year.`,
  ],
  irr: [
    'IRR',
    'How much you made per year, as a percent. It lets you compare a deal that took two years to one that took six. A lot of private equity funds want 20% or more.',
    () =>
      'Doubling your money in five years works out to about 15% a year. Making 2.5 times your money is about 20%.',
  ],
  moic: [
    'MOIC',
    'How many times your money you got back. It stands for multiple on invested capital.',
    () => "If you put in $100M and got back $250M that's 2.5x. If it's under 1x you lost money.",
  ],
  reserve: [
    'Reserve price',
    "The lowest price a seller will take. They usually don't tell you what it is.",
    () => 'The Owl has one. If every offer is below it, nobody gets the company.',
  ],
  curse: [
    "Winner's curse",
    'When you win an auction because you paid more than it was worth. A lot of the time the winner is just the person who guessed too high.',
    () => "If you beat everybody by a lot, they might have known something you didn't.",
  ],
  committee: [
    'Investment committee',
    'The people in charge at a fund. They have to say yes before you can spend the money, and they mostly look for what could go wrong.',
    () => 'The Bear worries about debt, the Ram about price, and the Stag about growth.',
  ],
  budget: [
    'Budget vs actual',
    "Looking at what you thought would happen next to what did happen and figuring out why it's different. People who work in FP&A do this all the time.",
    () =>
      "You thought you'd make $75M and you made $70M. Now you have to figure out what happened.",
  ],
  stress: [
    'Stress test',
    'Checking if your plan would still work if things went really badly.',
    () => 'Could you still pay your rent if you lost your job for three months?',
  ],
  carry: [
    'Carry',
    'Short for carried interest. Your investors pay for most of the deal, and if it makes money you get to keep some of their profit. This is how people who run funds get so rich.',
    () =>
      'Your investors put in $100 and it becomes $200. You might keep $20 of their $100 profit, on top of what your own money made.',
  ],
  synergy: [
    'Synergy',
    'Extra money you make or save because two companies are combined. People usually expect more of it than they get.',
    () => 'Two companies each have a payroll team. Joined together, they need one.',
  ],
  rollup: [
    'Roll up',
    'Buying a bunch of small businesses that do the same thing and turning them into one big one. It works because big companies sell for more years of profit than small ones.',
    () => 'Ten shops bought for 4 years of profit each might sell together for 7.',
  ],
  turnover: [
    'Staff turnover',
    'How many of your workers leave in a year. Every time somebody quits you have to pay to find and train someone new.',
    () => 'If you have 10 workers and 5 quit during the year, turnover is 50%.',
  ],
  margin: [
    'Margin',
    'How much of every dollar you bring in ends up as profit.',
    (c) => `${c.name} keeps about ${Math.round((c.E0 / c.rev) * 100)} cents of every dollar.`,
  ],
  liability: [
    'Liability',
    'Money you owe or probably will owe. The ones you have to watch out for are the ones nobody mentions.',
    () => 'Your friend\'s "I\'ll pay you back later" is his liability.',
  ],
  deferred: [
    'Deferred revenue',
    "Money people already paid you for something you haven't given them yet.",
    () => 'You sell a $50 gift card. You have the $50 now but you still owe somebody $50 of stuff.',
  ],
  exit: [
    'Exit',
    "When you sell the company. You haven't really made anything until you do this.",
    (c) =>
      `Buyers might pay ${c.exit[0].toFixed(1)}x profit for ${low(c)} in a great year, and only ${c.exit[3].toFixed(1)}x in a terrible one.`,
  ],
};

const term = (k, label) =>
  `<button type="button" class="tm" data-a="term" data-v="${k}">${label || WORDS[k][0].replace(/^[A-Z](?=[a-z])/, (x) => x.toLowerCase())}</button>`;

function effects(fx, c) {
  const L = [];
  const p = (x) => {
    const v = Math.abs(x * 100);
    return (v < 0.1 ? v.toFixed(2) : v < 1 ? v.toFixed(1) : Math.round(v * 10) / 10) + '%';
  };
  const m = (x) => money(Math.abs(x));
  if (fx.cash) {
    L.push(fx.cash > 0 ? `costs ${m(fx.cash * c.E0)} now` : `brings in ${m(fx.cash * c.E0)} now`);
  }
  if (fx.vol) {
    L.push(
      fx.vol > 0 ? `brings in ${p(fx.vol)} more customers` : `loses ${p(fx.vol)} of customers`,
    );
  }
  if (fx.fix) {
    L.push(
      fx.fix < 0
        ? `cuts yearly costs by ${m(fx.fix * c.fix)}`
        : `adds ${m(fx.fix * c.fix)} to yearly costs`,
    );
  }
  if (fx.vr) {
    L.push(
      fx.vr < 0 ? `makes supplies ${p(fx.vr)} cheaper` : `makes supplies cost ${p(fx.vr)} more`,
    );
  }
  if (fx.pr) {
    L.push(`${fx.pr < 0 ? 'lowers' : 'raises'} your prices ${p(fx.pr)}`);
  }
  if (fx.rt) {
    L.push(`cuts your loan's interest rate by ${p(fx.rt)}`);
  }
  return L.length
    ? L.join(', ').replace(/^./, (x) => x.toUpperCase())
    : 'Costs nothing and changes nothing';
}

const COACH = {
  deals: () =>
    `You run a ${term('pe')} fund. Basically you buy a company with mostly borrowed money, run it for five years and then sell it. That's a ${term('lbo', 'leveraged buyout')}. The Hawk is doing the same thing in another universe and you're trying to beat him. Your investors pay for most of it, and when a deal goes well they give you a cut of what they made. That cut is called ${term('carry')}.`,
  room: () =>
    `The seller isn't going to tell you what's wrong, so you have to look. People call this ${term('dd', 'due diligence')}. Look for a number that seems off compared to the others. If you find the problem, the seller either pays for half of it or drops the price.`,
  bid1: (c) =>
    `If you go too low you lose it, and if you go too high you can win and still lose money. That second one is called the ${term('curse', "winner's curse")}. You can borrow more so you don't have to put in as much, but if your debt ever gets past ${c.lim} years of profit the lenders take the company.`,
  bid2: () =>
    `Now you know what everybody offered first. You get one trick before the last round. Keep in mind the Owl has a ${term('reserve', "lowest price she'll take")}, so you can beat the other two and still not get it.`,
  bid3: () =>
    `This is the last offer and nobody sees yours until it's too late. Try to win by a little. Anything extra you pay now comes out of what you make later.`,
  board: () =>
    `Your own investors have to say yes before you can spend their money. In real life this is the ${term('committee', 'investment committee')}. You don't have to sound smart. They just want to know you thought about what could go wrong.`,
  run: () =>
    `Every year you deal with one problem, decide how much to raise prices, and decide how fast to grow. After that it's luck. If there's cash left over it goes to paying off your loan.`,
};
