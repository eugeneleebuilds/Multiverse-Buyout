// Music and sound effects.

const TRACKS = {
  space: {
    bpm: 72,
    root: 45,
    prog: [
      [0, 7, 12, 16],
      [-4, 3, 8, 12],
      [-7, 0, 5, 9],
      [-2, 5, 10, 14],
    ],
    arp: 'x..x..x...x..x..',
    bass: 'x...............',
    wave: 'sine',
    lead: 0.0,
    soft: 1,
    cut: 1800,
  },
  dump: {
    bpm: 92,
    root: 40,
    prog: [
      [0, 7, 12, 15],
      [0, 7, 12, 15],
      [-2, 5, 10, 14],
      [3, 10, 15, 19],
    ],
    arp: '..x...x...x..x..',
    bass: 'x..x..x...x.x...',
    wave: 'square',
    lead: 0.5,
    kit: 'x...o...x.x.o...',
    amb: 'fire',
    cut: 1500,
  },
  garage: {
    bpm: 124,
    root: 43,
    prog: [
      [0, 7, 12, 16],
      [5, 12, 17, 21],
      [7, 14, 19, 23],
      [0, 7, 12, 16],
    ],
    arp: 'x.x.x.x.x.x.x.x.',
    bass: 'x..x..x.x..x..x.',
    wave: 'square',
    lead: 0.8,
    kit: 'x.h.o.h.x.hxo.h.',
    cut: 2600,
  },
  diner: {
    bpm: 132,
    root: 41,
    prog: [
      [0, 4, 7, 9],
      [-3, 0, 4, 7],
      [5, 9, 12, 14],
      [7, 11, 14, 17],
    ],
    arp: 'x..xx..xx..xx..x',
    bass: 'x...x...x...x...',
    wave: 'triangle',
    lead: 0.9,
    kit: 'x.hhO.hhx.hhO.hh'.toLowerCase(),
    amb: 'crowd',
    cut: 3000,
  },
  cubes: {
    bpm: 100,
    root: 48,
    prog: [
      [0, 4, 7, 11],
      [2, 5, 9, 12],
      [-3, 0, 4, 7],
      [-5, -1, 2, 7],
    ],
    arp: 'x...x...x...x...',
    bass: 'x.......x.......',
    wave: 'triangle',
    lead: 0.45,
    kit: 'h.......h...h...',
    amb: 'hum',
    cut: 1600,
  },
  night: {
    bpm: 84,
    root: 38,
    prog: [
      [0, 3, 7, 10],
      [-4, 0, 3, 7],
      [5, 8, 12, 15],
      [7, 10, 14, 17],
    ],
    arp: 'x..x...x..x.....',
    bass: 'x.....x.x.......',
    wave: 'triangle',
    lead: 0.5,
    kit: 'h.h.o.h.h.h.o.hh',
    amb: 'rain',
    cut: 1400,
  },
  sunset: {
    bpm: 116,
    root: 45,
    prog: [
      [0, 3, 7, 10],
      [-4, 0, 3, 7],
      [-7, -4, 0, 5],
      [-2, 2, 5, 10],
    ],
    arp: '..x...x...x...x.',
    bass: 'x.x...x.x.x...x.',
    wave: 'sawtooth',
    lead: 0.55,
    kit: 'x...x...x...x...',
    amb: 'wind',
    cut: 1900,
  },
  casino: {
    bpm: 138,
    root: 43,
    prog: [
      [0, 4, 7, 10],
      [5, 9, 12, 15],
      [2, 6, 9, 12],
      [7, 11, 14, 17],
    ],
    arp: 'x.xx.xx.x.xx.xx.',
    bass: 'x.x.x.x.x.x.x.x.',
    wave: 'square',
    lead: 0.8,
    kit: 'x.h.o.h.x.h.o.hh',
    amb: 'crowd',
    cut: 2800,
  },
  jet: {
    bpm: 96,
    root: 44,
    prog: [
      [0, 4, 7, 14],
      [-3, 0, 4, 11],
      [5, 9, 12, 16],
      [7, 12, 14, 17],
    ],
    arp: 'x....x....x....x',
    bass: 'x.........x.....',
    wave: 'sine',
    lead: 0.5,
    kit: 'h...h...h...h...',
    amb: 'jet',
    cut: 2000,
  },
  yacht: {
    bpm: 108,
    root: 41,
    prog: [
      [0, 7, 12, 16],
      [9, 12, 16, 21],
      [5, 9, 12, 17],
      [7, 11, 14, 19],
    ],
    arp: 'x.x.x...x.x.x...',
    bass: 'x.....x.x...x...',
    wave: 'triangle',
    lead: 0.75,
    kit: 'x...h...o...h.h.',
    amb: 'sea',
    cut: 2400,
  },
};
const freqOf = (m) => 440 * 2 ** ((m - 69) / 12);
function makeAudio(ctx, out) {
  const len = ctx.sampleRate * 2;
  const noise = ctx.createBuffer(1, len, ctx.sampleRate);
  const nd = noise.getChannelData(0);
  let sd = 7;
  for (let i = 0; i < len; i++) {
    sd = (sd * 16807) % 2147483647;
    nd[i] = sd / 1073741823.5 - 1;
  }
  const master = ctx.createDynamicsCompressor();
  master.threshold.value = -14;
  master.ratio.value = 6;
  master.connect(out);
  const bus = (v) => {
    const g = ctx.createGain();
    g.gain.value = v;
    g.connect(master);
    return g;
  };
  const mus = bus(0.5);
  const sfx = bus(2.4);
  const ambG = bus(0.5);
  const tone = (to, type, f, t, d, v, o = {}) => {
    const a = ctx.createOscillator();
    const g = ctx.createGain();
    a.type = type;
    a.frequency.setValueAtTime(f, t);
    if (o.to) {
      a.frequency.exponentialRampToValueAtTime(o.to, t + d);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + (o.in || 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    let n = a;
    if (o.cut) {
      const q = ctx.createBiquadFilter();
      q.type = 'lowpass';
      q.frequency.value = o.cut;
      a.connect(q);
      n = q;
    }
    n.connect(g);
    g.connect(to);
    a.start(t);
    a.stop(t + d + 0.03);
  };
  const hiss = (to, t, d, v, type, f, o = {}) => {
    const a = ctx.createBufferSource();
    const q = ctx.createBiquadFilter();
    const g = ctx.createGain();
    a.buffer = noise;
    a.loop = true;
    q.type = type;
    q.frequency.setValueAtTime(f, t);
    if (o.to) {
      q.frequency.exponentialRampToValueAtTime(o.to, t + d);
    }
    q.Q.value = o.q || 0.8;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + (o.in || 0.004));
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    a.connect(q);
    q.connect(g);
    g.connect(to);
    a.start(t, (f * 7.3) % 1.5);
    a.stop(t + d + 0.03);
  };
  const mel = {};
  const melody = (id) =>
    mel[id] ||
    (mel[id] = (() => {
      const k = TRACKS[id];
      const r = (i) => {
        const x = Math.sin(id.charCodeAt(0) * 31.7 + id.length * 9.1 + i * 12.99) * 43758.5;
        return x - Math.floor(x);
      };
      const L = [];
      let p = 2;
      for (let s = 0; s < 64; s++) {
        const b = s >> 4;
        const c = k.prog[b];
        const st = s % 16;
        if (r(s) < (st % 4 === 0 ? 0.72 : st % 2 === 0 ? 0.34 : 0.05)) {
          p = Math.max(0, Math.min(4, p + Math.floor(r(s + 99) * 3) - 1));
          L.push(c[p % 4] + (p > 3 ? 12 : 0) + 24);
        } else {
          L.push(null);
        }
      }
      return L;
    })());
  return {
    mus,
    sfx,
    ambG,
    step(id, i, t) {
      const k = TRACKS[id];
      const s = i % 16;
      const b = Math.floor(i / 16) % 4;
      const c = k.prog[b];
      const turn = Math.floor(i / 64) % 4;
      const six = 15 / k.bpm;
      if (k.soft) {
        if (s === 0) {
          c.forEach((n, j) =>
            tone(mus, 'sine', freqOf(k.root + 12 + n), t, six * 18, 0.05, { in: 1.2 }),
          );
        }
        if (k.arp[s] === 'x') {
          tone(mus, 'sine', freqOf(k.root + 36 + c[(s * 3 + b) % 4]), t, 1.6, 0.035);
        }
        return;
      }
      if (k.bass[s] === 'x') {
        tone(mus, 'triangle', freqOf(k.root + c[0]), t, six * 2.4, 0.2, { cut: 700 });
      }
      if (k.arp[s] === 'x') {
        tone(
          mus,
          k.wave,
          freqOf(k.root + 12 + c[(s >> 1) % 4]),
          t,
          six * 1.7,
          k.wave === 'square' || k.wave === 'sawtooth' ? 0.035 : 0.07,
          { cut: k.cut },
        );
      }
      const n = melody(id)[i % 64];
      if (n != null && turn !== 0 && k.lead) {
        tone(
          mus,
          k.wave === 'sawtooth' ? 'triangle' : k.wave,
          freqOf(k.root + n),
          t,
          six * 3,
          (k.wave === 'square' ? 0.04 : 0.085) * k.lead,
          { cut: k.cut * 1.4 },
        );
      }
      const h = k.kit && k.kit[s];
      if (h === 'x') {
        tone(mus, 'sine', 130, t, 0.16, 0.28, { to: 44 });
      }
      if (h === 'o') {
        hiss(mus, t, 0.13, 0.09, 'bandpass', 1700);
      }
      if (h === 'h') {
        hiss(mus, t, 0.045, 0.035, 'highpass', 7000);
      }
    },
    amb(id) {
      const k = TRACKS[id].amb;
      if (!k) {
        return () => {};
      }
      const a = ctx.createBufferSource();
      const q = ctx.createBiquadFilter();
      const g = ctx.createGain();
      const l = ctx.createOscillator();
      const lg = ctx.createGain();
      const t = ctx.currentTime;
      a.buffer = noise;
      a.loop = true;
      const S = {
        fire: ['bandpass', 420, 0.05, 0.9, 0.02],
        rain: ['highpass', 2600, 0.035, 0.15, 0.006],
        sea: ['lowpass', 620, 0.13, 0.11, 0.07],
        wind: ['bandpass', 500, 0.05, 0.13, 0.03],
        jet: ['lowpass', 260, 0.22, 0.05, 0.02],
        hum: ['lowpass', 150, 0.16, 0.05, 0.01],
        crowd: ['bandpass', 720, 0.05, 0.35, 0.016],
      }[k];
      q.type = S[0];
      q.frequency.value = S[1];
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(S[2], t + 1.5);
      l.frequency.value = S[3];
      lg.gain.value = S[4];
      l.connect(lg);
      lg.connect(g.gain);
      a.connect(q);
      q.connect(g);
      g.connect(ambG);
      a.start();
      l.start();
      let tm = 0;
      if (k === 'fire') {
        tm = setInterval(() => {
          if (Math.random() < 0.6) {
            hiss(
              ambG,
              ctx.currentTime + Math.random() * 0.2,
              0.03,
              0.12 + Math.random() * 0.15,
              'highpass',
              2400,
            );
          }
        }, 260);
      }
      return () => {
        clearInterval(tm);
        const e = ctx.currentTime;
        g.gain.cancelScheduledValues(e);
        g.gain.setTargetAtTime(0.0001, e, 0.25);
        a.stop(e + 1.4);
        l.stop(e + 1.4);
      };
    },
    fx(n, t, x = 0) {
      const A = (type, f, at, d, v, o) => tone(sfx, type, f, t + at, d, v, o);
      const N = (at, d, v, ty, f, o) => hiss(sfx, t + at, d, v, ty, f, o);
      const run = (L, gap, type, d, v) => L.forEach((m, i) => A(type, freqOf(m), i * gap, d, v));
      (
        ({
          tap: () => A('square', 620, 0, 0.045, 0.05, { cut: 3000 }),
          go: () => run([67, 74], 0.06, 'square', 0.11, 0.07),
          pop: () => A('sine', 520, 0, 0.12, 0.16, { to: 900 }),
          tick: () => A('square', 380 + x * 520, 0, 0.022, 0.045, { cut: 2600 }),
          paper: () => {
            N(0, 0.16, 0.16, 'highpass', 2200, { to: 5200 });
            N(0.1, 0.12, 0.1, 'bandpass', 1400);
          },
          seal: () => {
            A('sine', 170, 0, 0.2, 0.45, { to: 50 });
            N(0, 0.09, 0.16, 'lowpass', 900);
          },
          good: () => run([72, 76, 79, 84], 0.075, 'square', 0.18, 0.08),
          bad: () => run([60, 56, 52], 0.13, 'triangle', 0.24, 0.2),
          start: () => run([60, 67, 72, 76, 79, 84], 0.07, 'square', 0.22, 0.08),
          roll: () => {
            for (let i = 0; i < 30; i++) {
              N(i * 0.045, 0.07, 0.09 + i * 0.009, 'bandpass', 260 + i * 3, { q: 1.2 });
            }
          },
          open: () => {
            N(0, 0.1, 0.14, 'highpass', 3000);
            A('square', freqOf(64 + Math.round(x * 12)), 0.05, 0.3, 0.09);
            A('square', freqOf(71 + Math.round(x * 12)), 0.05, 0.3, 0.05);
          },
          won: () => {
            run([67, 67, 67, 72, 76, 79], 0.11, 'square', 0.26, 0.09);
            A('triangle', freqOf(48), 0.55, 0.9, 0.13);
          },
          lost: () => run([67, 64, 60, 55], 0.2, 'triangle', 0.4, 0.2),
          dark: () => {
            A('sine', 150, 0, 3.4, 0.13, { to: 38, in: 0.5 });
            N(0, 3.2, 0.045, 'lowpass', 1800, { to: 120, in: 0.7 });
            for (let i = 0; i < 9; i++) {
              A('sine', 1900 - i * 150, 0.4 + i * 0.27, 0.35, 0.02);
            }
          },
          year: () =>
            run(
              [
                [72, 76, 79, 84],
                [67, 72, 74],
                [62, 60, 57],
                [55, 54, 49, 43],
              ][x],
              0.12,
              x < 2 ? 'square' : 'triangle',
              0.3,
              x < 2 ? 0.08 : 0.2,
            ),
          count: () => {
            for (let i = 0; i < 22; i++) {
              A('square', freqOf(60 + i), i * 0.095, 0.05, 0.035);
            }
          },
          coin: () => {
            A('square', 988, 0, 0.09, 0.08);
            A('square', 1319, 0.08, 0.4, 0.08);
          },
          up: () => run([60, 64, 67, 72, 76, 79, 84, 88], 0.085, 'square', 0.3, 0.08),
          down: () => run([72, 71, 70, 69, 64, 57], 0.15, 'sawtooth', 0.28, 0.06),
          dead: () => {
            A('sawtooth', 110, 0, 1.6, 0.22, { to: 30, cut: 600 });
            N(0, 0.9, 0.25, 'lowpass', 500);
          },
        })[n] || (() => {})
      )();
    },
  };
}

function makeSound() {
  let ctx = null;
  let E = null;
  let on = true;
  let cur = '';
  let want = '';
  let i = 0;
  let next = 0;
  let stop = null;
  let main = null;
  let quiet = 0;
  try {
    on = localStorage.getItem('pub-sound') !== 'off';
  } catch (e) {}
  const set = () => {
    if (main) {
      main.gain.setTargetAtTime(on && !document.hidden ? 0.9 : 0, ctx.currentTime, 0.05);
    }
  };
  const pump = () => {
    if (!ctx || !on || document.hidden) {
      return;
    }
    if (next < ctx.currentTime) {
      next = ctx.currentTime + 0.05;
    }
    if (want !== cur && i % 16 === 0) {
      stop && stop();
      cur = want;
      i = 0;
      stop = cur ? E.amb(cur) : null;
    }
    while (cur && next < ctx.currentTime + 0.3) {
      if (ctx.currentTime >= quiet) {
        E.step(cur, i, next);
      }
      next += 15 / TRACKS[cur].bpm;
      i++;
      if (want !== cur && i % 16 === 0) {
        break;
      }
    }
    if (!cur && want) {
      i = 0;
    }
  };
  return {
    get on() {
      return on;
    },
    get running() {
      return !!ctx && ctx.state === 'running';
    },
    get track() {
      return cur;
    },
    unlock() {
      if (!ctx) {
        const K = window.AudioContext || window.webkitAudioContext;
        if (!K) {
          return;
        }
        try {
          ctx = new K();
          main = ctx.createGain();
          main.gain.value = 0;
          main.connect(ctx.destination);
          E = makeAudio(ctx, main);
          setInterval(pump, 70);
          document.addEventListener('visibilitychange', set);
        } catch (e) {
          ctx = null;
          return;
        }
      }
      if (ctx.state !== 'running') {
        ctx.resume().catch(() => {});
      }
      set();
    },
    toggle() {
      on = !on;
      try {
        localStorage.setItem('pub-sound', on ? 'on' : 'off');
      } catch (e) {}
      this.unlock();
      set();
    },
    play(id) {
      want = TRACKS[id] ? id : '';
    },
    hush(s) {
      if (ctx) {
        quiet = ctx.currentTime + s;
      }
    },
    fx(n, x) {
      if (ctx && on && !document.hidden && ctx.state === 'running') {
        E.fx(n, ctx.currentTime + 0.01, x);
      }
    },
  };
}
