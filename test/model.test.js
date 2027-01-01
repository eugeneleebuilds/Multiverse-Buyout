const test = require('node:test');
const assert = require('node:assert/strict');
const model = require('../js/model.js');
const { BUSINESSES } = require('../js/businesses.js');

const { simulate, nodeAt, minDebt, maxDebt, startingDebt, eventsOf, eventFor, TRAPS, trapOf } = model;
const names = Object.keys(BUSINESSES);

function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 1103515245 + 12345) % 2147483648;
    return value / 2147483648;
  };
}

// Works out one five year path straight from the written rules, without using simulate().
function moneyMultiple({ business, multiple, debtMultiple, raise, openings, path }) {
  const c = BUSINESSES[business];
  const profit = c.E0;
  const equity = multiple * profit * 1.02 - debtMultiple * profit;
  const rate = 0.09 + (0.005 * Math.max(0, debtMultiple - 0.57 * c.lim) * 7) / c.lim;
  const r = raise / 100;
  const lost = 0.3 * r + c.k * Math.max(0, r - 0.03) ** 2;
  const share = Math.min(1, (2.1 * profit) / (c.rev - c.vr));
  const rush = c.nm > 2 ? 1 + 0.9 * Math.max(0, openings / c.nm - 0.45) : 1;
  let debt = debtMultiple * profit;
  let price = 1;
  let customers = 1;
  let sites = c.sites;
  let ebitda = profit;

  for (let year = 1; year <= 5; year++) {
    const inflation = 1.025 ** year;
    price *= 1 + 0.025 + (r - 0.025) * share;
    customers *= 1 + c.G[path[year - 1]] - lost;
    const volume = (customers * (sites + openings / 2)) / c.sites;
    sites += openings;
    const revenue = c.rev * volume * price;
    ebitda = revenue - c.vr * volume * inflation - ((c.fix * sites) / c.sites) * inflation;
    const interest = Math.max(0, debt) * rate;
    const deductible = Math.min(interest, 0.3 * Math.max(0, ebitda));
    const tax = 0.25 * Math.max(0, ebitda - c.da * revenue - deductible);
    const expansion = c.cost * openings * rush * inflation;
    debt -= ebitda - interest - tax - c.mx * revenue - expansion;
    if (ebitda <= 0 || debt / ebitda > c.lim) {
      return 0;
    }
  }
  return Math.max(0, (ebitda * c.exit[path[4]] - debt) / equity);
}

test('simulate matches a separate calculation on 400 random paths', () => {
  const random = seededRandom(7);
  for (let i = 0; i < 400; i++) {
    const business = names[Math.floor(random() * names.length)];
    const c = BUSINESSES[business];
    const low = minDebt(business);
    const deal = {
      business,
      multiple: c.B * (0.95 + random() * 0.15),
      debtMultiple: low + random() * (maxDebt(business) - low),
      raise: 2 + random() * 4,
      openings: Math.round(random() * c.nm * 0.6),
      path: Array.from({ length: 5 }, () => Math.floor(random() * 4)),
    };
    const result = simulate({
      co: business,
      m: deal.multiple,
      d: deal.debtMultiple,
      p: deal.raise,
      n: deal.openings,
    });
    const actual = result.L[5][nodeAt(deal.path)].moic;
    assert.ok(Math.abs(actual - moneyMultiple(deal)) < 1e-6, `${business} path ${deal.path}`);
  }
});

test('the chances of all 1,024 futures add up to 1', () => {
  for (const business of names) {
    const c = BUSINESSES[business];
    const result = simulate({ co: business, m: c.B, d: startingDebt(business), p: 3, n: c.n });
    const futures = result.L[5];
    assert.equal(futures.length, 1024);
    assert.ok(Math.abs(futures.reduce((sum, f) => sum + f.w, 0) - 1) < 1e-9);
  }
});

test('the same seed always gives the same deal', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const business = names[seed % names.length];
    assert.ok(TRAPS[trapOf(seed)]);
    assert.equal(new Set(eventsOf(seed, business)).size, 5);
    for (let year = 1; year <= 5; year++) {
      assert.deepEqual(eventFor(seed, year, business), eventFor(seed, year, business));
      assert.equal(eventFor(seed, year, business).o.length, 3);
    }
  }
});
