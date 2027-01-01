// Player accounts, money and the places it unlocks.

const TIERS = [
  {
    id: 'dump',
    at: 0,
    rank: 'Dumpster diver',
    up: '',
    down: 'Back where it started. The trash can is still warm.',
  },
  {
    id: 'garage',
    at: 150,
    rank: 'Garage dreamer',
    up: 'It smells like motor oil, but it has a roof.',
    down: 'Your mom says you can have the garage again.',
  },
  {
    id: 'diner',
    at: 1500,
    rank: 'Booth regular',
    up: "Free refills and a table that's almost yours.",
    down: "Hope you like pancakes. They're all you can expense.",
  },
  {
    id: 'cubes',
    at: 15e3,
    rank: 'Middle manager',
    up: 'A real office. With carpet. And a printer that hates you.',
    down: 'Your key card only works on the second floor now.',
  },
  {
    id: 'night',
    at: 2e5,
    rank: 'Corner office',
    up: 'Forty floors up. People return your calls now.',
    down: 'The penthouse is gone. At least you kept a window.',
  },
  {
    id: 'sunset',
    at: 3e6,
    rank: 'Penthouse player',
    up: 'The whole roof is yours. So is the flamingo.',
    down: 'The casino showed you the door. The pool will do.',
  },
  {
    id: 'casino',
    at: 4e7,
    rank: 'High roller',
    up: 'You broke the bank, so they gave you the bank.',
    down: 'The jet is grounded. The tables still know your name.',
  },
  {
    id: 'jet',
    at: 5e8,
    rank: 'Jet setter',
    up: "You don't miss flights anymore. They wait for you.",
    down: 'The yacht went to the Hawk. You kept the jet.',
  },
  {
    id: 'yacht',
    at: 5e9,
    rank: 'Billionaire',
    up: 'Fireworks, penguins and a harbor with your name on it.',
    down: '',
  },
];
const START = 20;
const FLOOR = 5;
const ALLIN = 10;
const OLD = [0, 5e4, 15e4, 5e5, 2e6, 1e7, 4e7, 15e7, 1e9];
const upgrade = (p) => {
  if (p.eco === 2) {
    return p;
  }
  const lv = (x) => {
    let i = 0;
    while (i < 8 && x >= OLD[i + 1]) {
      i++;
    }
    return i;
  };
  const to = (x) => Math.max(START, Math.round(TIERS[lv(x)].at * 1.3));
  return Object.assign(p, {
    cash: to(p.cash),
    best: to(p.best || p.cash),
    game: null,
    hist: [],
    eco: 2,
  });
};

const MODES = {
  pocket: {
    name: 'Pocket change',
    pct: 0.15,
    files: 3,
    rew: 3,
    off: 14,
    pays: 3,
    say: "Good if you're still learning. You risk 15% of your money and gains count 3 times. The rivals are easier, you can ask for hints and you get 3 rewinds.",
  },
  league: {
    name: 'Big league',
    pct: 0.35,
    files: 3,
    rew: 1,
    off: 4,
    pays: 5,
    say: 'You risk 35% of your money and gains count 5 times. The rivals are harder. You can still ask for hints but you only get 1 rewind.',
  },
  allin: {
    name: 'All in',
    pct: 0.75,
    files: 2,
    rew: 0,
    off: 0,
    pays: 6,
    say: 'You risk 75% of your money and gains count 6 times. The Hawk plays as well as he can, you only see two files, and there are no hints or rewinds.',
  },
  match: { name: 'Match', pct: 0, files: 3, rew: 0, off: 4, pays: 1, hidden: 1, say: '' },
  daily: { name: 'Daily deal', pct: 0.2, files: 3, rew: 0, off: 4, pays: 5, hidden: 1, say: '' },
};
const tierOf = (c) => {
  let i = 0;
  while (i < TIERS.length - 1 && c >= TIERS[i + 1].at) {
    i++;
  }
  return i;
};
const cents = (x) => Math.round(x * 100) / 100;
const cashF = (x) => {
  const a = Math.abs(x);
  const f = (v, u) => '$' + (v >= 100 ? Math.round(v) : v.toFixed(1).replace('.0', '')) + u;
  return (
    (x < 0 ? '−' : '') +
    (a >= 999.5e9
      ? f(a / 1e12, 'T')
      : a >= 999.5e6
        ? f(a / 1e9, 'B')
        : a >= 999500
          ? f(a / 1e6, 'M')
          : a >= 1000
            ? f(a / 1e3, 'K')
            : a < 100 && a % 1
              ? '$' + a.toFixed(2)
              : '$' + Math.round(a))
  );
};

function payout(cash, stake, z, pays = 1, known = false) {
  const own = z.kind === 'own';
  const base = own
    ? z.moic >= 1
      ? stake * (z.moic - 1) * pays
      : Math.max(-stake, stake * (z.moic - 1))
    : 0;
  const beat = own && z.moic >= 1 && z.moic > z.hawk + 0.005 ? stake : 0;
  const dodge = !own && z.them < 1 ? stake * 0.4 : 0;
  const sharp = known ? stake * 0.25 : 0;
  const raw = cash + base + beat + dodge + sharp;
  const after = Math.max(FLOOR, cents(raw));
  return {
    before: cash,
    after,
    stake,
    base: cents(base),
    beat: cents(beat),
    dodge: cents(dodge),
    sharp: cents(sharp),
    loan: raw < FLOOR,
  };
}
const okName = (n) => /^[A-Za-z0-9_-]{3,16}$/.test(n) && !/^__/.test(n);
function makeStore() {
  const KEY = 'pub-players';
  const within = (p, ms) =>
    Promise.race([p, new Promise((_, j) => setTimeout(() => j(Error('timeout')), ms))]);
  let db = null;
  let id = null;
  let all = Object.create(null);
  let queue = Promise.resolve();
  let next = {};
  const local = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '{}');
    } catch (e) {
      return {};
    }
  };
  const keepLocal = (k, o) => {
    try {
      const cur = local();
      if (all[k]) {
        cur[k] = all[k];
      } else {
        delete cur[k];
      }
      localStorage.setItem(KEY, JSON.stringify(cur));
      o.err = '';
    } catch (e) {
      o.err = "This browser isn't letting the game save, so your progress may be lost.";
    }
  };

  const nodb = () => {
    try {
      return localStorage.getItem('pub-nodb') === '1';
    } catch (e) {
      return false;
    }
  };
  const good = (p) => p && okName(p.name || '') && isFinite(p.cash);
  return {
    where: 'device',
    ready: false,
    async open() {
      all = Object.create(null);
      for (const [k, p] of Object.entries(local())) {
        if (good(p)) {
          all[k] = upgrade(p);
        }
      }
      try {
        if (window.claude?.use && !nodb()) {
          const [d, u] = await within(
            Promise.all([window.claude.use('db'), window.claude.use('user')]),
            9000,
          );
          if (d && u) {
            const me = await within(u.id(), 6000);
            if (me) {
              const s = await within(d.collection('data/users/' + me).get(), 9000);
              db = d;
              id = me;
              this.where = 'account';
              all = Object.create(null);
              s.docs.forEach((x) => {
                const p = x.data();
                if (good(p)) {
                  all[x.id] = upgrade(JSON.parse(JSON.stringify(p)));
                }
              });
            }
          }
        }
      } catch (e) {
        db = null;
        this.where = 'device';
      }
      this.ready = true;
      return this;
    },
    list() {
      return Object.values(all).sort((a, b) => (b.seen || 0) - (a.seen || 0));
    },
    async load(name) {
      const k = name.toLowerCase();
      if (db) {
        try {
          const s = await within(db.doc('data/users/' + id + '/' + k).get(), 7000);
          if (s.exists && good(s.data())) {
            return (all[k] = upgrade(JSON.parse(JSON.stringify(s.data()))));
          }
        } catch (e) {}
      }
      return all[k] || null;
    },
    save(p) {
      const k = p.name.toLowerCase();
      all[k] = p;
      if (!db) {
        keepLocal(k, this);
        return;
      }
      const fresh = !next[k];
      next[k] = JSON.parse(JSON.stringify(p));
      if (!fresh) {
        return;
      }
      queue = queue.then(async () => {
        const v = next[k];
        delete next[k];
        try {
          await within(db.doc('data/users/' + id + '/' + k).set(v), 9000);
          this.err = '';
        } catch (e) {
          if (e?.code === 'invalid_argument') {
            db = null;
            this.where = 'device';
            try {
              localStorage.setItem('pub-nodb', '1');
            } catch (x) {}
            for (const n in all) {
              keepLocal(n, this);
            }
            return;
          }
          this.err = "Your last change hasn't been saved yet.";
        }
      });
    },
    remove(p) {
      const k = p.name.toLowerCase();
      delete all[k];
      if (!db) {
        keepLocal(k, this);
        return;
      }
      queue = queue.then(() => db.doc('data/users/' + id + '/' + k).delete()).catch(() => {});
    },
  };
}
if (typeof module !== 'undefined') {
  module.exports = { TIERS, MODES, START, FLOOR, tierOf, cashF, payout, okName };
}
