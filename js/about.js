// The How the game works page.

function aboutH() {
  const eq = (t, n, e) => `<div><dt><b>${t}</b>${n}</dt><dd>${e}</dd></div>`;
  const n = Object.values(BUSINESSES).filter((c) => !c.merged);
  const cnt = (f) => n.filter(f).length;

  const tree = (() => {
    const X = [30, 150, 290, 440, 600];
    const cols = ['#d9a400', '#4f83d6', '#7d6fa8', '#d1482f'];
    let s = '';
    for (let l = 0; l < 4; l++) {
      const a = 4 ** l;
      const b = 4 ** (l + 1);
      const y = (k, m) => 20 + ((k + 0.5) * 260) / m;
      for (let k = 0; k < b; k++) {
        s += `<path d="M${X[l]} ${y(Math.floor(k / 4), a)}C${(X[l] + X[l + 1]) / 2} ${y(Math.floor(k / 4), a)} ${(X[l] + X[l + 1]) / 2} ${y(k, b)} ${X[l + 1]} ${y(k, b)}" stroke="${cols[k % 4]}" stroke-width="${[2.4, 1.6, 1, 0.5][l]}" fill="none" opacity="${[1, 0.9, 0.75, 0.45][l]}"/>`;
      }
    }
    return `<svg viewBox="0 0 640 330" role="img" aria-label="One start splits into 4, then 16, then 64, then 256 and finally 1,024 futures"><circle cx="30" cy="150" r="7" fill="#16181c"/>${s}${['Today', '4', '16', '64', '256'].map((t, l) => `<text x="${X[l]}" y="316" text-anchor="${l ? 'middle' : 'start'}" ${l ? '' : 'dx="-22"'} font-size="17" font-weight="600" fill="#16181c">${t}</text>`).join('')}</svg>`;
  })();
  const tb = (h, r) =>
    `<table><thead><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map((q) => `<tr>${q.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return `<div class="ab"><h2>How the game works</h2>
<p class="ey">This is a game about private equity. You buy a company with borrowed money, try to run it well and sell it five years later.</p>
<p>I wanted to make something about buyouts that my friends could play even if they've never taken a finance class. I also didn't want the finance to be fake. When you move a slider the game recalculates all 1,024 ways the deal could go, and that's what the stars are. Each star is one of them.</p>

<h3>Try it</h3>
<div class="live"><p><b>${BUSINESSES.mister_car_wash.name}.</b> This uses its real size and profit. Taller bars mean it happens more often.</p>
<label for="abM">Price <output id="abMo"></output></label><input type="range" id="abM" data-ab="1" min="7.5" max="12" step=".05" value="9">
<label for="abD">Debt <output id="abDo"></output></label><input type="range" id="abD" data-ab="1" min="${minDebt('mister_car_wash')}" max="${maxDebt('mister_car_wash')}" step=".1" value="4.7">
<div id="abH"></div><p id="abT" role="status"></p></div>
<p>If you add debt the bars spread out, so the good outcomes get better and the bad ones get worse. If you pay more, everything slides left.</p>

<h3>Where 1,024 comes from</h3>${tree}
<p>Every year can go four ways, and there are five years. That's 4<sup>5</sup>, which is 1,024. The drawing only goes to year 4 because after that there are too many lines to see. A lot of models pick random examples and average them. There are only 1,024 here so the game just does every single one.</p>

<h3>Languages and tools</h3>
${tb(
  ['What', 'What it does'],
  [
    [
      '<b>JavaScript</b>',
      "Pretty much the whole game. The finance math, the rules, the rivals, saving and the sound. It's 13 files and I didn't use a framework.",
    ],
    ['<b>GLSL</b>', 'This runs on the graphics card. It makes the stars glow and twinkle.'],
    ['<b>HTML and CSS</b>', 'The menus, the newspaper, the memo and making it fit on a phone.'],
    [
      '<b>Three.js</b> and WebGL',
      "The 3D stuff. The rooms, the animals and the galaxy are all drawn with code. I didn't import any 3D models.",
    ],
    [
      '<b>Web Audio</b>',
      'The music and sound effects. Those are made with code too, so there are no sound files.',
    ],
    ['<b>Claude API</b>', 'The live AI that plays the rivals, the investors and the Fox.'],
    [
      '<b>Python, Node.js and Playwright</b>',
      'Testing. They play the game on their own and take screenshots so bugs are easier to find.',
    ],
    ['<b>jsPDF</b>', 'Turns the deal memo into a PDF.'],
  ],
)}

<h3>The finance math</h3>
<p>The game does all of this for every year of every path. The little t is the year and the little s is what kind of year it was.</p>
<dl>
${eq('Customers', 'Good years bring people in and bad years scare them off. Raising prices loses some too.', `V<sub>t</sub> = V<sub>t−1</sub> × (1 + g<sub>s</sub> + event − lost)`)}
${eq('Price sensitivity', 'A small raise loses a few people. Once you go over 3% it gets bad fast because that part is squared. The econ word for this is price elasticity.', `lost = 0.3p + k × max(0, p − 3%)<sup>2</sup>`)}
${eq('Prices', 'Costs go up 2.5% a year so prices have to keep up. Stores that barely make money on each sale only get to keep part of anything above that.', `price<sub>t</sub> = price<sub>t−1</sub> × (1 + 2.5% + share × (p − 2.5%))`)}
${eq('Revenue', "Last year's sales, adjusted for customers, size and prices.", `Rev<sub>t</sub> = Rev<sub>0</sub> × V<sub>t</sub> × size × price<sub>t</sub>`)}
${eq('EBITDA', "What the business makes before interest, taxes and wear. Fixed costs stay the same even if customers leave, and that's called operating leverage.", `EBITDA = Rev − variable costs − fixed costs − problems`)}
${eq('Interest rate', 'The more you borrow the more they charge you. L is your debt limit.', `rate = base + 0.5% × max(0, D − 0.57L) × 7 ÷ L`)}
${eq('Tax', "It's 25% of what's left after interest and depreciation. You can only deduct interest up to 30% of EBITDA.", `Tax = 25% × max(0, EBITDA − D&A − min(Int, 30% × EBITDA))`)}
${eq('Free cash flow', 'The cash you have left after paying for everything.', `FCF = EBITDA − Int − Tax − upkeep − expansion`)}
${eq('Debt', 'All of that leftover cash goes to the loan. This is called a cash sweep.', `Debt<sub>t</sub> = Debt<sub>t−1</sub> − FCF<sub>t</sub>`)}
${eq('Covenant', 'If this stops being true, the lenders take the company.', `Debt<sub>t</sub> ÷ EBITDA<sub>t</sub> ≤ L`)}
${eq('Sources and uses', 'You need the price plus 2% for fees. Part of it is borrowed and the rest is equity.', `Equity = EBITDA<sub>0</sub> × multiple × 1.02 − Debt<sub>0</sub>`)}
${eq('Exit', 'What you get when you sell. Buyers pay a better multiple in a good year.', `Equity<sub>exit</sub> = EBITDA<sub>t</sub> × multiple<sub>s</sub> − Debt<sub>t</sub>`)}
${eq('MOIC', 'How many times your money you got back.', `MOIC = Equity<sub>exit</sub> ÷ Equity`)}
${eq('IRR', 'The same thing but per year.', `IRR = MOIC<sup>1/t</sup> − 1`)}
${eq('Value bridge', 'Shows where the money came from. It can be more profit, a better multiple or paying off debt.', `Gain = ΔEBITDA × M<sub>0</sub> + EBITDA<sub>t</sub> × ΔM + debt paid − fees`)}
${eq('Merging two companies', 'You add the money together. The multiple is an average, and the company with more profit counts more.', `M = (M<sub>a</sub>E<sub>a</sub> + M<sub>b</sub>E<sub>b</sub>) ÷ (E<sub>a</sub> + E<sub>b</sub>)`)}
</dl>

<h3>Other math in the game</h3>
<dl>
${eq('Chance of each star', 'Multiply the chance of each year. If you add up all 1,024 you get 1.', `P(path) = p<sub>1</sub> × p<sub>2</sub> × p<sub>3</sub> × p<sub>4</sub> × p<sub>5</sub>`)}
${eq('Average result', 'This is called expected value. The Hawk uses it to rank his plans.', `E[MOIC] = Σ P<sub>i</sub> × MOIC<sub>i</sub>`)}
${eq('Middle result', "Line up every outcome from worst to best and stop when you've covered half the chance. That's a weighted median.", `Σ P<sub>i</sub> ≥ 50%`)}
${eq('Luck', "One number called a seed decides all the luck in a deal. That's how rewinding and the daily deal work. Frac means you only keep the part after the decimal.", `x = frac(sin(12.9898 × seed + 78.233 × k) × 43758.5453)`)}
${eq('Roulette', 'You win on 18 spots and lose on 19, so the house gets about 2.7% over time.', `E = 18/37 − 19/37 = −2.7%`)}
${eq('Who wins the auction', 'Your offer plus how much the Owl trusts you. It has to be at least her minimum.', `score = offer + trust`)}
${eq('Where each star goes', "The first year picks which arm of the galaxy it's on and the later years pick the spot. Stars that start the same way end up close together.", `i = 256a + 64b + 16c + 4d + e`)}
${eq('Music', 'Turns a note number into a pitch.', `f = 440 × 2<sup>(n − 69) ÷ 12</sup>`)}
</dl>

<h3>Finance topics in the game</h3>
${tb(
  ['Part', 'Topics'],
  [
    [
      'Looking through files',
      'Due diligence, quality of earnings, adjusted EBITDA, customer churn, deferred revenue, contingent liabilities, deferred capex',
    ],
    [
      'Bidding',
      "Valuation multiples, sealed bid auctions, reserve prices, the winner's curse, signaling",
    ],
    [
      'Getting approved',
      'Investment committees, downside cases, covenant headroom, sensitivity analysis',
    ],
    [
      'Running it',
      'Pricing power, fixed and variable costs, capital spending, budget vs actual, stress tests, refinancing, sale leasebacks, buying competitors',
    ],
    ['Selling', 'Multiple expansion, deleveraging, MOIC, IRR, value bridges, strategic buyers'],
    ['Your own money', 'Carried interest and how much to risk'],
    ['The yacht', 'Mergers, synergies and integration risk'],
  ],
)}

<h3>How the rivals work</h3>
<p>Claude decides what the rivals do and what they say. It doesn't do any of the math because AI can get math wrong, so the code does all of that.</p>
<p>Before the Hawk bids, the code figures out what the company is worth to him. Claude gets those numbers, what everyone has offered and how your last deal went, and picks a price. If it picks something over the Hawk's limit, the code brings it back down.</p>
<p>When he's running his company, the code tries up to 60 plans and gives Claude the best few to choose from. If the AI takes too long, a script plays for him so your game doesn't get stuck.</p>

<h3>Where the numbers come from</h3>
<p>There are ${n.length} businesses. ${cnt((c) => c.lv > 2 && !c.url.includes('bizbuysell'))} of them are real companies with the sales and profit they reported and what they were worth in late 2026. ${cnt((c) => c.lv > 2 && c.one && c.url.includes('bizbuysell'))} are small shops, and those use typical prices and profits from <a href="https://www.bizbuysell.com/learning-center/industry-valuation-multiples" target="_blank" rel="noopener">BizBuySell</a>, a site where people sell small businesses. ${cnt((c) => c.lv > 2 && !c.one && c.url.includes('bizbuysell'))} are made up chains that use the same shop numbers. The ${cnt((c) => c.lv < 3)} at the bottom, like the can of beans, are made up.</p>
<p>Some things had to be estimated, like how much of the costs are fixed, how bad a bad year is and how many customers leave when prices go up. I adjusted those until paying a fair price got you a reasonable return. The hidden problems and the yearly events aren't real.</p>

<h3>Checking the math</h3>
<p>There's a second program that does the same math but was written separately. It ran 400 random paths and got the same answers as the game every time. Another one played over a thousand full deals to look for crashes. I also changed the yearly events so the same choice isn't always the best one.</p>

<h3>What I left out</h3>
<p>Real buyouts usually have a few different loans, working capital, shares for the managers, way more complicated taxes and a lot of lawyers. This has one loan and one covenant. Adding the rest would have made it more accurate but a lot less fun to play.</p>

<h3>Technology</h3>
<p>Created with JavaScript, Three.js, GLSL, HTML, CSS, and the Web Audio API.</p>
<small>This is just a game and it isn't investment advice. None of these companies are connected to it.</small></div>`;
}
function aboutLive() {
  const g = (i) => document.getElementById(i);
  if (!g('abM')) {
    return;
  }
  const co = 'mister_car_wash';
  const c = BUSINESSES[co];
  const m = +g('abM').value;
  const d = +g('abD').value;
  const q = simulate({ co, m, d, p: 3, n: c.n });
  const b = Array(16).fill(0);
  q.L[5].forEach((a) => (b[Math.min(15, Math.floor(a.moic / 0.25))] += a.w));
  const mx = Math.max(...b);
  g('abMo').textContent = `${money(m * c.E0)}, or ${m.toFixed(1)}x profit`;
  g('abDo').textContent = `${money(d * c.E0)}, or ${d.toFixed(1)}x profit`;
  g('abH').innerHTML =
    `<div class="bars" role="img" aria-label="Spread of results">${b.map((v, i) => `<i style="height:${v ? Math.max(2, (v / mx) * 100) : 0}%;background:${i < 4 ? '#ff6a3a' : i < 10 ? '#ffc766' : '#bfdcff'}"></i>`).join('')}</div><div class="ax"><span></span><span style="left:25%">Money back</span><span style="left:62.5%">Great</span></div>`;
  g('abT').textContent =
    `The middle result is ${q.L[5][q.mid].moic.toFixed(2)} times your money, or ${(q.irr * 100).toFixed(1)}% a year. ${Math.round(q.lose * 100)} out of 100 lose money, and in ${Math.round(q.dead * 100)} of those the lenders take over.`;
}
