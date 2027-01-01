// The full buyout model shown in the expert view.

function expertView(o, R, path, T, exitS) {
  const C = BUSINESSES[o.co];
  const E0 = C.E0;
  const LIM = C.lim;
  const U = unitOf(o.co);
  const Z = stepScale(o.co);
  const f = (x) =>
    (x < 0 ? '(' : '') +
    Math.abs(x * U.k).toLocaleString('en-US', {
      minimumFractionDigits: U.d,
      maximumFractionDigits: U.d,
    }) +
    (x < 0 ? ')' : '');
  const x1 = (v) => (isFinite(v) && v >= 0 ? v.toFixed(1) + 'x' : 'n/m');
  const p1 = (v) =>
    v <= -1
      ? '(100.0%)'
      : (v < 0 ? '(' : '') + Math.abs(v * 100).toFixed(1) + '%' + (v < 0 ? ')' : '');
  const sec = (h, w, b) => `<section><h3>${h}</h3><p class="soft sm">${w}</p>${b}</section>`;
  const row = (l, a, k = '') =>
    `<tr class="${k}"><td>${l}</td>${a.map((v) => `<td>${v}</td>`).join('')}</tr>`;
  const last = path[T];
  const dead = last.dead;
  const yrs = path.slice(1, (dead || T) + 1);

  const su = `<table><tbody>${row('Senior debt', [f(R.D0), x1(o.d)])}${row('Sponsor equity', [f(R.eq), x1(R.eq / E0)])}${row('Total sources', [f(R.ev + R.fee), x1((R.ev + R.fee) / E0)], 'sum')}${row('Purchase price', [f(R.ev), x1(o.m)])}${row('Transaction fees, 2%', [f(R.fee), x1(R.fee / E0)])}${row('Total uses', [f(R.ev + R.fee), x1((R.ev + R.fee) / E0)], 'sum')}${o.trap === 'earnings' ? row('Price ÷ adjusted EBITDA of ' + f(0.9 * E0), ['', x1(R.ev / (0.9 * E0))]) : ''}</tbody></table>`;

  const L = (l, g, k) => row(l, yrs.map(g), k);
  const prev = (i) => (i ? yrs[i - 1] : { rev: C.rev, E: E0, D: R.D0 });
  const op = `<div class="wide"><table><thead><tr><th>${U.l}</th>${yrs.map((_, i) => `<th>Year ${i + 1}</th>`).join('')}</tr></thead><tbody>${L('Revenue', (a) => f(a.rev))}${L('growth', (a, i) => p1(a.rev / prev(i).rev - 1), 'sub')}${L('EBITDA', (a) => f(a.E))}${L('margin', (a) => p1(a.E / a.rev), 'sub')}${L('Cash interest', (a) => f(-a.int))}${L('Cash tax, 25%', (a) => f(-a.tax))}${L('Maintenance capex', (a) => f(-a.mnt))}${L('Growth capex and one offs', (a) => f(-a.inv))}${L('Free cash flow to debt', (a) => f(a.F), 'sum')}${L('Closing debt', (a) => f(a.D))}${L('Debt ÷ EBITDA', (a) => x1(a.D / a.E))}${L('EBITDA ÷ interest', (a) => x1(a.E / a.int))}${L('EBITDA cushion before breach', (a) => (a.D > 0 ? p1(1 - a.D / LIM / a.E) : 'n/a'))}</tbody></table></div>`;

  const X = C.exit[exitS] * (o.xm || 1);
  const ev = last.E * X;
  const eq = Math.max(0, ev - last.D);
  const ret = dead
    ? `<p>Covenant breached in year ${dead}. Equity is wiped out: 0.00x, IRR (100.0%).</p>`
    : `<table><tbody>${row('Exit EBITDA', [f(last.E)])}${row('Exit multiple', [x1(X)])}${row('Exit enterprise value', [f(ev)], 'sum')}${row('Less closing debt', [f(-last.D)])}${row('Exit equity', [f(eq)], 'sum')}${row('MOIC', [(eq / R.eq).toFixed(2) + 'x'])}${row('IRR', [p1(irr(eq / R.eq, T))])}</tbody></table>`;

  const q = (R0, p) => {
    const z = R0.L[5].filter((a) => a.w > 0).sort((a, b) => a.moic - b.moic);
    let c = 0;
    for (const a of z) {
      c += a.w;
      if (c >= p - 1e-9) {
        return a.moic;
      }
    }
    return z[z.length - 1].moic;
  };
  const avg = R.L[5].reduce((s, a) => s + a.w * a.moic, 0);
  const ds = `<table><tbody>${row('Probability weighted MOIC', [avg.toFixed(2) + 'x'])}${row('10th, 50th and 90th percentile MOIC', [[0.1, 0.5, 0.9].map((p) => q(R, p).toFixed(2) + 'x').join(', ')])}${row('Chance of 20% IRR or better', [p1(R.win)])}${row('Chance of losing capital', [p1(R.lose)])}${row('Chance of covenant breach', [p1(R.dead)])}</tbody></table>`;

  const ds2 = [
    ...new Set(
      [-0.16, -0.08, 0, 0.08, 0.16].map(
        (k) => +Math.min(maxDebt(o.co), Math.max(minDebt(o.co), o.d + k * C.lim)).toFixed(1),
      ),
    ),
  ];
  const ms = [-1, -0.5, 0, 0.5, 1].map((k) => +(o.m + k * Z).toFixed(2));
  const sens = `<div class="wide"><table class="sens"><thead><tr><th>Price ↓ Debt →</th>${ds2.map((d) => `<th>${d.toFixed(1)}x</th>`).join('')}</tr></thead><tbody>${ms
    .map((m) =>
      row(
        m.toFixed(1) + 'x',
        ds2.map((d) => {
          const r = simulate({ ...o, m, d });
          const c = r.irr >= 0.2 ? 'g' : r.irr >= 0 ? 'o' : 'r';
          return `<span class="${c} ${m === +o.m.toFixed(2) && d === +o.d.toFixed(1) ? 'me' : ''}">${p1(r.irr)}<small>${Math.round(r.lose * 100)}% loss</small></span>`;
        }),
      ),
    )
    .join('')}</tbody></table></div>`;
  return `<div class="xp">${sec('Sources and uses', 'Where the money to buy the company comes from, and where it goes. The two totals always match.', su)}${sec('Exit and returns', 'What your share is worth after the lenders are paid.', ret)}${sec('Operating model and debt schedule', 'This one universe, year by year. Spare cash pays down the loan, which is called a cash sweep.', op)}${sec('Return distribution', 'All 1,024 universes at once, each weighted by how likely it is.', ds)}${sec('Sensitivity table', "The middle return a year if you'd paid a different price or borrowed a different amount. Your deal is outlined.", sens)}<p class="soft sm">Simplified on purpose: one loan with a full cash sweep, one covenant at ${LIM.toFixed(1)}x, yearly periods, interest that rises once debt passes 57% of the limit, tax at 25% with interest deductions capped at 30% of EBITDA, no working capital, no fund fees, and no management options. Each year's luck is independent, so this understates long recessions. A covenant breach wipes out the equity here. Real lenders often renegotiate first.</p></div>`;
}
