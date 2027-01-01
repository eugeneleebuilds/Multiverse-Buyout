// Result cards and the deal memo.

const dayOf = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayName = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
};

const shareText = (r) =>
  `Multiverse Buyout${r.day ? ', daily deal for ' + dayName(r.day) : ''}\n${r.co}\n${r.pass ? 'I walked away. The buyer made ' + r.them.toFixed(2) + 'x.' : r.marks.map((x) => (x ? '🟩' : '🟥')).join('') + `\nMe ${r.moic.toFixed(2)}x, the Hawk ${r.hawk.toFixed(2)}x`}${!r.pass && r.moic > r.hawk + 0.005 ? '\nI beat him.' : ''}`;
function drawCard(r) {
  const c = document.createElement('canvas');
  const W = (c.width = 1080);
  const H = (c.height = 1350);
  const g = c.getContext('2d');
  const px = (s, z, x, y, col, al = 'center') => {
    g.fillStyle = col;
    g.textAlign = al;
    let k = z;
    g.font = `400 ${k}px "Press Start 2P",monospace`;
    while (g.measureText(s).width > W - 120 && k > 16) {
      k -= 2;
      g.font = `400 ${k}px "Press Start 2P",monospace`;
    }
    g.fillText(s, x, y);
  };
  const tx = (s, z, y, col, w = 500) => {
    g.fillStyle = col;
    g.textAlign = 'center';
    g.font = `${w} ${z}px "Chakra Petch",sans-serif`;
    g.fillText(s, W / 2, y);
  };
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#060814');
  bg.addColorStop(0.6, '#1a1238');
  bg.addColorStop(1, '#3a1a3c');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  let s = r.co.length * 97 + Math.round(r.moic * 100);
  const rn = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  for (let i = 0; i < 520; i++) {
    const a = rn() * 6.28 + i * 0.011;
    const d = 70 + Math.pow(rn(), 0.7) * 640;
    const x = W / 2 + Math.cos(a + d * 0.004) * d;
    const y = 470 + Math.sin(a + d * 0.004) * d * 0.62;
    g.fillStyle = ['#bfdcff', '#ffe8b0', '#ffffff', '#ff9a7a'][i % 4];
    g.globalAlpha = 0.25 + rn() * 0.75;
    const z = 1.5 + rn() * 4;
    g.fillRect(x, y, z, z);
  }
  g.globalAlpha = 1;
  const win = !r.pass && r.moic > r.hawk + 0.005;
  const glow = g.createRadialGradient(W / 2, 470, 10, W / 2, 470, 330);
  glow.addColorStop(0, win ? '#ffd97acc' : r.pass ? '#9ac4ffaa' : '#ff7a5aaa');
  glow.addColorStop(1, '#0000');
  g.fillStyle = glow;
  g.fillRect(0, 0, W, 900);
  px('MULTIVERSE BUYOUT', 34, W / 2, 110, '#ffffff');
  tx(r.day ? 'Daily deal, ' + dayName(r.day) : 'One of 1,024 universes', 38, 168, '#c9cfe6');
  px(r.pass ? 'WALKED AWAY' : r.moic.toFixed(2) + 'x', r.pass ? 64 : 150, W / 2, 540, '#ffffff');
  tx(
    r.pass ? `The buyer made ${r.them.toFixed(2)} times their money` : 'my money back',
    42,
    610,
    '#e6e9f5',
  );
  if (!r.pass) {
    const n = r.marks.length;
    const z = 104;
    const q = 18;
    const x0 = W / 2 - (n * z + (n - 1) * q) / 2;
    r.marks.forEach((m, i) => {
      g.fillStyle = m ? '#58d468' : '#ff4a5a';
      g.fillRect(x0 + i * (z + q), 740, z, z);
      g.fillStyle = '#0003';
      g.fillRect(x0 + i * (z + q), 740 + z - 14, z, 14);
      g.fillStyle = '#0b0d18';
      g.font = '400 30px "Press Start 2P",monospace';
      g.textAlign = 'center';
      g.fillText(i + 1, x0 + i * (z + q) + z / 2, 740 + z / 2 + 16);
    });
    tx('Green: ahead of the Hawk that year', 32, 900, '#c9cfe6');
    px('THE HAWK  ' + r.hawk.toFixed(2) + 'x', 36, W / 2, 990, '#ff5068');
  }
  tx(r.co, 54, 1110, '#ffffff', 700);
  px(r.title, 34, W / 2, 1180, win ? '#ffd97a' : '#ffffff');
  tx(r.name + (r.rank ? ', ' + r.rank.toLowerCase() : ''), 36, 1270, '#c9cfe6');
  return c;
}

function memoText(M) {
  return [
    M.title,
    M.by,
    '',
    M.sum,
    '',
    ...M.parts.flatMap((p) => [
      p.h,
      ...(p.p || []),
      ...(p.rows || []).map((r) => r.join(' | ')),
      '',
    ]),
  ].join('\n');
}
function memoHTML(M, esc) {
  const tb = (r) =>
    `<div class="wide"><table>${r.map((q, i) => `<tr>${q.map((x) => (i || !M.head ? `<td>${esc(x)}</td>` : `<th>${esc(x)}</th>`)).join('')}</tr>`).join('')}</table></div>`;
  return `<h2>${esc(M.title)}</h2><p class="by">${esc(M.by)}</p><p class="lead">${esc(M.sum)}</p>${M.parts.map((p) => `<h3>${esc(p.h)}</h3>${(p.p || []).map((x) => `<p>${esc(x)}</p>`).join('')}${p.rows ? tb(p.rows) : ''}`).join('')}`;
}
const loadPdf = () =>
  window.jspdf
    ? Promise.resolve()
    : new Promise((ok, no) => {
        const s = document.createElement('script');
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
        s.onload = ok;
        s.onerror = () => no(Error('pdf'));
        document.head.append(s);
      });
function memoPDF(M) {
  const d = new window.jspdf.jsPDF({ unit: 'pt', format: 'letter' });
  const L = 54;
  const W = 504;
  const clean = (s) =>
    String(s)
      .replace(/[’‘]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/−/g, '-')
      .replace(/÷/g, '/')
      .replace(/…/g, '...')
      .replace(/[^\x00-\xff]/g, '');
  let y = 60;
  const room = (h) => {
    if (y + h > 740) {
      d.addPage();
      y = 60;
    }
  };
  const para = (s, z = 10.5, b = 'normal', gap = 5, col = 30) => {
    d.setFont('helvetica', b);
    d.setFontSize(z);
    d.setTextColor(col);
    for (const l of d.splitTextToSize(clean(s), W)) {
      room(z * 1.3);
      d.text(l, L, y);
      y += z * 1.3;
    }
    y += gap;
  };
  para(M.title, 19, 'bold', 2);
  para(M.by, 9.5, 'normal', 8, 110);
  para(M.sum, 11.5, 'normal', 10);
  for (const p of M.parts) {
    room(44);
    d.setDrawColor(190);
    d.line(L, y - 6, L + W, y - 6);
    y += 8;
    para(p.h, 12.5, 'bold', 3);
    (p.p || []).forEach((x) => para(x));
    if (p.rows) {
      const n = p.rows[0].length;
      const first = n > 3 ? 0.3 : 0.5;
      const cw = (i) => (i ? (W * (1 - first)) / (n - 1) : W * first);
      p.rows.forEach((r, ri) => {
        d.setFontSize(n > 4 ? 8.8 : 10);
        d.setFont('helvetica', n > 3 && !ri ? 'bold' : 'normal');
        d.setTextColor(30);
        const C = r.map((x, i) => d.splitTextToSize(clean(x), cw(i) - 8));
        const h = Math.max(...C.map((x) => x.length)) * 12 + 3;
        room(h);
        let x = L;
        C.forEach((t, i) => {
          i ? d.text(t, x + cw(i) - 4, y, { align: 'right' }) : d.text(t, x, y);
          x += cw(i);
        });
        y += h;
      });
      y += 6;
    }
  }
  return d.output('blob');
}
