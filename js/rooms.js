// The nine meeting rooms.

const ROOMS = {
  dump: {
    name: 'The garbage dump',
    css: ['#12100d', '#1e1a15', '#4d4233', '#2e2820', '#443a2d', '#8a4a1c', '#dacdb8', '#a3947c'],
    bg: 0x0d0c0f,
    tint: 0xd9a878,
    lamp: 0xff8f3a,
    li: 1.25,
    hemi: [0x5f7a5a, 0x3a1c0a, 0.4],
    key: [0xff7a2a, 0.5],
    side: 0.15,
    fog: [26, 105],
    fogc: 0x1a1512,
    outfit: 'rags',
    ped: 0x5a4632,
    cam: {
      bid: [
        [-0.8, 3.7, 13],
        [0.2, 2.2, -3],
      ],
    },
    hi: [
      "The fire's warm. Your offer isn't.",
      'Is anyone going to eat that?',
      'We take sealed offers. Napkins are fine.',
    ],
  },
  garage: {
    name: "Your parents' garage",
    css: ['#14161a', '#1f2329', '#4a525e', '#2d333c', '#414a56', '#3f6d8f', '#d5dbe3', '#97a1ae'],
    bg: 0x14161a,
    tint: 0xffd9a0,
    lamp: 0xffe6bc,
    li: 1.2,
    hemi: [0xc2cbd8, 0x3a3026, 0.34],
    key: [0xffecd2, 0.3],
    side: 0.3,
    outfit: 'cap',
    ped: 0x6b5a45,
    cam: {
      bid: [
        [5.6, 5.4, 12.4],
        [-1, 1.8, -3],
      ],
      run: [
        [5, 6.4, 12.4],
        [-0.4, 1.2, -2.4],
      ],
    },
    hi: [
      'Your mom offered me a juice box. I took it.',
      'Is that car for sale too?',
      'Please keep it down. Sealed offers.',
    ],
  },
  diner: {
    name: 'All night diner',
    css: ['#190f12', '#27171b', '#6b3440', '#3a2228', '#533039', '#b02a3a', '#efd7d6', '#b9969a'],
    bg: 0x120b12,
    tint: 0xffc2c8,
    lamp: 0xffb9a0,
    li: 1.3,
    hemi: [0xff9ab0, 0x1f3a40, 0.4],
    key: [0xffc0a0, 0.3],
    side: 0.7,
    outfit: 'diner',
    ped: 0x9aa2ac,
    cam: {
      bid: [
        [-5.8, 3.3, 12.6],
        [1.2, 2.1, -3],
      ],
      run: [
        [-5.4, 5.4, 12.4],
        [0.8, 1.3, -2.4],
      ],
    },
    hi: [
      "I'll have the eggs. And the company.",
      "Don't touch my fries.",
      'Write your offer on a napkin. Fold it.',
    ],
  },
  cubes: {
    name: 'Office, second floor',
    css: ['#14191b', '#1f2628', '#4a585b', '#2c3639', '#3f4d51', '#2f7568', '#d3dddc', '#95a5a4'],
    bg: 0x20282a,
    tint: 0xcfe0d4,
    lamp: 0xe4ffe8,
    li: 0.95,
    hemi: [0xcfe8d8, 0x6f7a70, 0.5],
    key: [0xeaffee, 0.26],
    side: 0,
    outfit: 'temp',
    ped: 0x8a9296,
    cam: {
      bid: [
        [2.4, 8.8, 13.2],
        [-0.1, 0.7, -3.6],
      ],
      run: [
        [2.6, 9.6, 12.8],
        [0, 0.4, -2.8],
      ],
    },
    hi: [
      'This meeting could have been an email.',
      'The printer is jammed again.',
      "Let's circle back to sealed offers.",
    ],
  },
  night: {
    name: 'Corner office, 40th floor',
    css: ['#0d1119', '#161c27', '#3b465c', '#242e3f', '#344259', '#8a3a34', '#cbd3e0', '#929fb5'],
    bg: 0x080b12,
    tint: 0xffcf8a,
    lamp: 0xffb566,
    li: 1.6,
    hemi: [0x5a78c0, 0x2a140a, 0.42],
    key: [0xffb060, 0.42],
    side: 0.8,
    outfit: 'suit',
    ped: 0x3a2418,
    cam: {
      bid: [
        [-3.6, 3.4, 13.4],
        [0.8, 2.4, -4],
      ],
      run: [
        [-3.4, 5.2, 13],
        [0.5, 1.7, -3],
      ],
    },
    hi: [
      "That's my building across the street. It's taller.",
      'I only sit in leather.',
      'My assistant will collect your sealed offers.',
    ],
  },
  sunset: {
    name: 'Rooftop penthouse',
    css: ['#1f1420', '#2e1d2e', '#6e4562', '#412a40', '#5b3a57', '#a8442c', '#f0d6d4', '#c09aa8'],
    bg: 0x3a2238,
    tint: 0xffb08a,
    lamp: 0xff9a5a,
    li: 1.35,
    hemi: [0xffb48a, 0x4a2f52, 0.5],
    key: [0xffb27a, 0.55],
    side: 0.35,
    fog: [70, 230],
    fogc: 0xe08a62,
    outfit: 'shades',
    ped: 0xd9c8b8,
    cam: {
      bid: [
        [5.2, 4, 13.8],
        [-1, 2, -4],
      ],
      run: [
        [4.8, 5.8, 13],
        [-0.5, 1.4, -3],
      ],
    },
    hi: [
      "The pool is heated. My offers aren't.",
      'Did anyone bring sunscreen?',
      'Drinks after. Sealed offers first.',
    ],
  },
  casino: {
    name: 'The golden casino',
    css: ['#140c06', '#22160a', '#73501e', '#3b2711', '#583b17', '#a3161f', '#f2e2bd', '#b99e6b'],
    bg: 0x1a0f05,
    tint: 0xffd76a,
    lamp: 0xffd890,
    li: 1.75,
    hemi: [0xffdf9a, 0x6a1a10, 0.55],
    key: [0xffd890, 0.5],
    side: 0,
    outfit: 'gold',
    ped: 0xc9912a,
    cam: {
      bid: [
        [2.8, 6.3, 13.2],
        [-0.2, 1.4, -3.6],
      ],
      run: [
        [2.6, 7.4, 13],
        [0, 0.8, -2.8],
      ],
    },
    hi: [
      'I always bet on red. I am red.',
      'The house loses when I walk in.',
      'No more small talk. Sealed bets, please.',
    ],
  },
  jet: {
    name: 'Your private jet',
    css: ['#14151b', '#1f2129', '#565a68', '#2e313c', '#424654', '#7a5a26', '#e0dfe2', '#a4a4ae'],
    bg: 0x9fd0ee,
    lamp: 0xffecd0,
    li: 1.35,
    hemi: [0xe9f2ff, 0x6a5644, 0.5],
    key: [0xffeedd, 0.4],
    side: 0,
    fog: [90, 300],
    fogc: 0xcfe8f7,
    outfit: 'travel',
    ped: 0x4a3324,
    cam: {
      bid: [
        [-4.6, 4.5, 13.4],
        [1.3, 2.2, -3.6],
      ],
      run: [
        [-4.4, 5.9, 12.8],
        [0.9, 1.4, -2.4],
      ],
    },
    hi: [
      'I fly backwards. It confuses people.',
      'My ears popped at your last offer.',
      'Seat belts on. Sealed offers.',
    ],
  },
  yacht: {
    name: 'Your megayacht',
    css: ['#0a0d1c', '#141930', '#454d7c', '#232a4a', '#343d68', '#7d5f1c', '#dfe2f2', '#9aa1c4'],
    bg: 0x070a1c,
    tint: 0xffd070,
    lamp: 0xffe3b4,
    li: 1.6,
    hemi: [0x7a7aff, 0x3a2414, 0.5],
    key: [0xffe0b4, 0.4],
    side: 0.4,
    fog: [90, 330],
    fogc: 0x10142e,
    outfit: 'tux',
    ped: 0xe9e4da,
    cam: {
      bid: [
        [3.4, 6.6, 15],
        [-0.5, 1.5, -5],
      ],
      run: [
        [3, 7.4, 14.6],
        [-0.3, 0.9, -4],
      ],
    },
    hi: [
      "I own the harbor. You're parked in it.",
      'Is this table made of money?',
      'Please bid with your own cash. Sealed offers.',
    ],
  },
};
function makeRooms(T, sc, std, lin, parts) {
  const ico2 = new T.IcosahedronGeometry(1, 0);
  const built = {};
  const rs = ((k) => () => {
    const x = Math.sin(++k * 78.233) * 43758.5453;
    return x - Math.floor(x);
  })(1);
  let now = null;
  let dimK = 1;
  const tex = (w, h, f, rx = 1, ry = 1) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    f(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    t.encoding = T.sRGBEncoding;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.anisotropy = 8;
    return t;
  };
  const glow = (o) => new T.MeshBasicMaterial({ fog: false, toneMapped: false, ...o });
  const planks = (a, b, n, rx, ry) =>
    tex(
      512,
      512,
      (c, w, h) => {
        for (let i = 0; i < n; i++) {
          const y = (i * h) / n;
          c.fillStyle = i % 2 ? a : b;
          c.fillRect(0, y, w, h / n);
          for (let k = 0; k < 26; k++) {
            c.fillStyle = `rgba(${rs() < 0.5 ? '0,0,0' : '255,220,180'},${rs() * 0.09})`;
            c.fillRect(rs() * w - 90, y + (rs() * h) / n, 90 + rs() * 340, 1 + rs() * 2);
          }
          c.fillStyle = 'rgba(0,0,0,.45)';
          c.fillRect(0, y, w, 1.5);
          c.fillRect(rs() * w, y, 2, h / n);
        }
      },
      rx,
      ry,
    );
  function kit() {
    const g = new T.Group();
    const top = new T.Group();
    g.add(top);
    const R = { g, top, glows: [], tick: null, acts: [] };
    R.anim = (f) => R.acts.push(f);
    R.add = (geo, m, x = 0, y = 0, z = 0, p = g) => {
      const a = new T.Mesh(geo, m);
      a.position.set(x, y, z);
      a.receiveShadow = true;
      p.add(a);
      return a;
    };
    R.box = (w, h, d, m, x, y, z, p) => R.add(new T.BoxGeometry(w, h, d), m, x, y, z, p);
    R.light = (o, dim = 0.45) => {
      const m = glow(o);
      R.glows.push([m, m.color.clone(), dim]);
      return m;
    };
    R.floor = (m) => {
      const f = R.add(new T.PlaneGeometry(33, 46), m, 0, -3.4, 10);
      f.rotation.x = -Math.PI / 2;
    };
    R.ceil = (m, y = 8.6) => {
      R.cy = y;
      const c = R.add(new T.PlaneGeometry(33, 46), m, 0, y, 10, top);
      c.rotation.x = Math.PI / 2;
    };
    R.sky = (stops, extra) => {
      const m = R.light({
        side: T.BackSide,
        map: tex(1024, 512, (c, w, h) => {
          const G = c.createLinearGradient(0, 0, 0, h);
          stops.forEach(([p, q]) => G.addColorStop(p, q));
          c.fillStyle = G;
          c.fillRect(0, 0, w, h);
          extra && extra(c, w, h);
          const N = 130;
          const cp = document.createElement('canvas');
          cp.width = N;
          cp.height = h;
          cp.getContext('2d').drawImage(c.canvas, 0, 0, N, h, 0, 0, N, h);
          c.setTransform(1, 0, 0, 1, 0, 0);
          for (let i = 0; i <= N; i++) {
            c.globalAlpha = i / N;
            c.drawImage(cp, Math.max(0, N - 1 - i), 0, 1, h, w - N + i, 0, 1, h);
          }
          c.globalAlpha = 1;
        }),
      });
      m.depthWrite = false;
      R.add(new T.SphereGeometry(105, 48, 32), m, 0, -6, 0).renderOrder = -10;
    };
    return R;
  }

  function chair(R, x, z, m, metal) {
    const g = new T.Group();
    const b = (w, h, d, y, zz, rx = 0) => {
      const a = new T.Mesh(new T.BoxGeometry(w, h, d), m);
      a.position.set(0, y, zz);
      a.rotation.x = rx;
      a.castShadow = a.receiveShadow = true;
      g.add(a);
    };
    b(1.7, 0.3, 1.6, -1.55, 0);
    b(1.6, 2.3, 0.24, -0.2, -0.85, -0.13);
    for (const s of [-1, 1]) {
      const a = new T.Mesh(new T.BoxGeometry(0.14, 0.12, 1.2), metal);
      a.position.set(s * 0.95, -0.75, 0);
      g.add(a);
      const p = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 0.8), metal);
      p.position.set(s * 0.95, -1.15, 0.2);
      g.add(p);
    }
    const p = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 1.4), metal);
    p.position.y = -2.4;
    g.add(p);
    for (let i = 0; i < 5; i++) {
      const l = new T.Mesh(new T.BoxGeometry(0.13, 0.1, 1), metal);
      l.position.set(Math.sin(i * 1.257) * 0.5, -3.2, Math.cos(i * 1.257) * 0.5);
      l.rotation.y = i * 1.257;
      g.add(l);
    }
    g.position.set(x, 0, z);
    g.rotation.y = Math.atan2(-x, -z);
    R.g.add(g);
  }

  const S3 = new T.SphereGeometry(1, 24, 18);
  const BX = new T.BoxGeometry(1, 1, 1);
  const CY = new T.CylinderGeometry(1, 1, 1, 28);
  const CO3 = new T.ConeGeometry(1, 1, 18);
  const mt = (c, rough = 0.6, metal = 0, o = {}) =>
    std(c, { roughness: rough, metalness: metal, ...o });
  function put(p, geo, m, x, y, z, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0) {
    const a = new T.Mesh(geo, m);
    a.position.set(x, y, z);
    a.scale.set(sx, sy, sz);
    a.rotation.set(rx, ry, rz);
    a.castShadow = Math.max(sx, sy, sz) >= 0.35;
    a.receiveShadow = true;
    p.add(a);
    return a;
  }
  const S2 = new T.SphereGeometry(1, 12, 8);
  function many(R, geo, m, n, f, cols) {
    if (geo === S3) {
      geo = S2;
    }
    const a = new T.InstancedMesh(geo, m, n);
    const q = new T.Object3D();
    const c = cols && cols.map(lin);
    for (let i = 0; i < n; i++) {
      q.rotation.set(0, 0, 0);
      q.scale.set(1, 1, 1);
      f(q, i);
      q.updateMatrix();
      a.setMatrixAt(i, q.matrix);
      if (c) {
        a.setColorAt(i, c[Math.floor(rs() * c.length)]);
      }
    }
    a.frustumCulled = false;
    a.castShadow = n < 400;
    a.receiveShadow = true;
    R.g.add(a);
    return a;
  }
  function drift(R, n, color, size, f, step, o = 0.8) {
    const p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      p.set(f(i), i * 3);
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(p, 3));
    const a = new T.Points(
      g,
      new T.PointsMaterial({
        color,
        size,
        transparent: true,
        opacity: o,
        fog: false,
        toneMapped: false,
        depthWrite: false,
      }),
    );
    a.frustumCulled = false;
    R.g.add(a);
    R.anim((t, dt) => {
      for (let i = 0; i < n; i++) {
        step(p, i * 3, t, dt, i);
      }
      g.attributes.position.needsUpdate = true;
    });
  }
  const ground = (R, m, y = -3.4, rad = 90) => {
    const f = R.add(new T.CircleGeometry(rad, 72), m, 0, y, 0);
    f.rotation.x = -Math.PI / 2;
    return f;
  };
  const words = (w, h, f) => tex(w, h, f);

  function city(R, o) {
    for (let k = 0; k < 4; k++) {
      const cols = 13 + k * 3;
      const rows = 50 + k * 8;
      const m = R.light(
        {
          map: tex(cols * 8, rows * 8, (c, w, h) => {
            c.fillStyle = o.wall[k % o.wall.length];
            c.fillRect(0, 0, w, h);
            for (let x = 0; x < cols; x++) {
              for (let y = 0; y < rows; y++) {
                if (rs() > o.lit) {
                  continue;
                }
                c.fillStyle = o.win[Math.floor(rs() * o.win.length)];
                c.globalAlpha = 0.45 + rs() * 0.55;
                c.fillRect(x * 8 + 2, y * 8 + 2, k % 2 ? 5 : 4, 4);
                c.globalAlpha = 1;
              }
            }
          }),
        },
        0.4,
      );
      const n = 64;
      const im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), m, n);
      const q = new T.Object3D();
      for (let i = 0; i < n; i++) {
        const side = i % 3 === 0;
        const x = side ? (rs() < 0.5 ? -1 : 1) * (34 + rs() * 52) : (rs() - 0.5) * 130;
        const z = side ? -34 + rs() * 55 : -40 - rs() * 52;
        const far = Math.min(1, Math.hypot(x, z) / 90);
        const w = 5 + rs() * 6;
        const t = -20 + (o.lift || 0) + rs() * rs() * 30 + far * 9;
        q.position.set(x, (t - 48) / 2, z);
        q.scale.set(w, t + 48, w * (0.7 + rs() * 0.5));
        q.updateMatrix();
        im.setMatrixAt(i, q.matrix);
      }
      im.frustumCulled = false;
      R.g.add(im);
    }
    const gr = R.add(
      new T.PlaneGeometry(260, 260),
      R.light({
        map: tex(
          256,
          256,
          (c, w, h) => {
            c.fillStyle = o.wall[0];
            c.fillRect(0, 0, w, h);
            c.fillStyle = o.street;
            for (let i = 0; i < 8; i++) {
              c.fillRect(i * 32, 0, 3, h);
              c.fillRect(0, i * 32, w, 3);
            }
          },
          4,
          4,
        ),
      }),
      0,
      -48,
      0,
    );
    gr.rotation.x = -Math.PI / 2;
  }
  const softT = tex(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.18, 'rgba(255,255,255,.5)');
    g.addColorStop(0.5, 'rgba(255,255,255,.12)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  function halo(R, x, y, z, s, c, o = 0.6, p = R.g) {
    const a = new T.Sprite(
      new T.SpriteMaterial({
        map: softT,
        color: c,
        transparent: true,
        opacity: o,
        blending: T.AdditiveBlending,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      }),
    );
    a.position.set(x, y, z);
    a.scale.setScalar(s);
    p.add(a);
    return a;
  }
  const bulb = (R, x, y, z, s, c, h = 6, o = 0.5) => {
    const b = put(R.g, S3, R.light({ color: c }, 0.85), x, y, z, s);
    b.castShadow = false;
    halo(R, x, y, z, s * h, c, o);
    return b;
  };
  function strand(R, a, b, sag, n, cols, s = 0.12) {
    const p = [];
    for (let i = 0; i <= n; i++) {
      const k = i / n;
      p.push(
        V3(
          a[0] + (b[0] - a[0]) * k,
          a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * sag,
          a[2] + (b[2] - a[2]) * k,
        ),
      );
    }
    put(
      R.g,
      new T.TubeGeometry(new T.CatmullRomCurve3(p), n * 3, 0.025, 5),
      mt(0x1a1a1a, 0.9),
      0,
      0,
      0,
    );
    p.forEach(
      (q, i) => i && i < n && bulb(R, q.x, q.y - 0.14, q.z, s, cols[i % cols.length], 8, 0.45),
    );
  }
  const V3 = (x, y, z) => new T.Vector3(x, y, z);
  function sign(R, x, y, z, w, h, f, o = {}) {
    const m = o.glow
      ? R.light({ map: tex(w * 100, h * 100, f), transparent: true }, 0.88)
      : std(0xffffff, {
          map: tex(w * 100, h * 100, f),
          roughness: 0.8,
          metalness: 0,
          side: T.DoubleSide,
          transparent: !!o.cut,
        });
    const a = R.add(new T.PlaneGeometry(w, h), m, x, y, z, o.p || R.g);
    a.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    return a;
  }
  const text =
    (bg, fg, font, ...L) =>
    (c, w, h) => {
      c.clearRect(0, 0, w, h);
      if (bg) {
        c.fillStyle = bg;
        c.fillRect(0, 0, w, h);
      }
      c.fillStyle = fg;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      L.forEach(([s, y, z]) => {
        c.font = font.replace('#', z);
        c.fillText(s, w / 2, h * y);
      });
    };
  const neonT =
    (s, col, px, font = '"Brush Script MT","Segoe Script",cursive', box) =>
    (c, W, H) => {
      c.clearRect(0, 0, W, H);
      c.font = `700 ${px}px ${font}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.lineJoin = 'round';
      c.strokeStyle = c.shadowColor = col;
      c.shadowBlur = 26;
      c.lineWidth = 9;
      c.strokeText(s, W / 2, H / 2);
      c.strokeText(s, W / 2, H / 2);
      c.strokeStyle = '#fff';
      c.lineWidth = 3;
      c.shadowBlur = 8;
      c.strokeText(s, W / 2, H / 2);
      if (box) {
        c.shadowBlur = 22;
        c.strokeStyle = col;
        c.lineWidth = 8;
        c.strokeRect(18, 18, W - 36, H - 36);
      }
    };

  function critter(R, x, y, z, s, col, o = {}) {
    const g = new T.Group();
    const m = mt(col, 0.8);
    const b = mt(o.belly || 0xf4ead8, 0.8);
    const k = mt(0x15151a, 0.2);
    g.position.set(x, y, z);
    g.scale.setScalar(s);
    g.rotation.y = o.ry || 0;
    put(g, S3, m, 0, 0, 0, 0.8, 1, 0.7);
    put(g, S3, b, 0, -0.08, 0.26, 0.56, 0.76, 0.5);
    put(g, S3, m, 0, 1.12, 0.02, 0.68, 0.62, 0.62);
    for (const e of [-1, 1]) {
      put(g, S3, k, e * 0.25, 1.22, 0.55, 0.08);
      if (o.ear) {
        put(
          g,
          o.ear === 'tall' ? CO3 : S3,
          m,
          e * 0.42,
          1.62,
          0,
          o.ear === 'tall' ? 0.18 : 0.24,
          o.ear === 'tall' ? 0.5 : 0.24,
          0.12,
        );
      }
    }
    put(
      g,
      o.beak ? CO3 : S3,
      o.beak ? mt(0xffa62a, 0.4) : mt(0xe08a90, 0.6),
      0,
      1.05,
      0.68,
      o.beak ? 0.16 : 0.1,
      o.beak ? 0.38 : 0.08,
      0.12,
      o.beak ? 1.57 : 0,
    );
    if (o.wing) {
      for (const e of [-1, 1]) {
        put(g, S3, m, e * 0.78, 0.1, 0, 0.16, 0.68, 0.4, 0, 0, e * 0.25);
      }
    }
    if (o.bow) {
      for (const e of [-1, 1]) {
        put(g, CO3, mt(o.bow, 0.5), e * 0.16, 0.62, 0.6, 0.13, 0.26, 0.08, 0, 0, e * 1.57);
      }
    }
    if (o.hat === 'chef') {
      put(g, CY, mt(0xffffff, 0.9), 0, 1.82, 0, 0.42, 0.42, 0.42);
      put(g, S3, mt(0xffffff, 0.9), 0, 2.15, 0, 0.58, 0.36, 0.58);
    }
    R.g.add(g);
    if (o.bob) {
      R.anim((t) => {
        g.position.y = y + Math.abs(Math.sin(t / (o.bob * 130) + x)) * 0.12 * s;
        g.rotation.z = Math.sin(t / (o.bob * 210) + x) * 0.06;
      });
    }
    return g;
  }
  function auto(R, col, p = R.g) {
    const g = new T.Group();
    const b = mt(col, 0.35, 0.25);
    const k = mt(0x15171b, 0.8);
    const gl = mt(0x24323c, 0.1, 0.4);
    put(g, BX, b, 0, 0.75, 0, 1.9, 0.7, 4.2);
    put(g, BX, b, 0, 1.35, -0.2, 1.6, 0.65, 2.2);
    put(g, BX, gl, 0, 1.38, -0.2, 1.66, 0.45, 1.9);
    for (const x of [-0.95, 0.95]) {
      for (const z of [-1.3, 1.3]) {
        put(g, CY, k, x, 0.42, z, 0.42, 0.28, 0.42, 0, 0, 1.571);
      }
    }
    p.add(g);
    return g;
  }
  const lerp3 = (a, b, k) => a + (b - a) * k;

  const BUILD = {
    night: () => {
      const R = kit();
      const wal = std(0xffffff, {
        map: planks('#4a2a18', '#40230f', 6, 1.4, 1.4),
        roughness: 0.32,
        metalness: 0.12,
      });
      const dkw = mt(0x2a170d, 0.4, 0.1);
      const br = mt(0xd9a650, 0.22, 0.95);
      const lea = mt(0x5a1f18, 0.42, 0.05, { flatShading: false });
      const stl = mt(0x23262c, 0.35, 0.8);
      R.floor(
        std(0xffffff, {
          map: planks('#3a2415', '#33200f', 14, 4, 6),
          roughness: 0.16,
          metalness: 0.15,
        }),
      );
      R.ceil(mt(0x1f1510, 0.7));
      for (const x of [-12, -4, 4, 12]) {
        R.box(0.5, 0.5, 46, wal, x, 8.35, 10, R.top);
      }
      for (const z of [-10, -4, 2, 8]) {
        R.box(33, 0.5, 0.5, wal, 0, 8.35, z, R.top);
      }

      for (const x of [-8.6, -4.3, 0, 4.3, 8.6]) {
        R.box(0.16, 12, 0.3, stl, x, 2.6, -13);
      }
      for (const y of [-3.3, 7.4]) {
        R.box(17.4, 0.3, 0.4, stl, 0, y, -13);
      }
      for (const s of [-1, 1]) {
        R.box(7.8, 12.4, 0.6, wal, s * 12.6, 2.6, -13.2);
        R.box(0.4, 12.4, 46, wal, s * 16.4, 2.6, 10);
        for (let i = 0; i < 9; i++) {
          put(
            R.g,
            CY,
            mt(0x6b1f26, 0.85),
            s * (8.9 - i * 0.0) + s * i * 0.17,
            2.4,
            -12.4 + Math.sin(i * 1.9) * 0.16,
            0.15,
            11.4,
            0.15,
          );
        }
        R.box(2.6, 0.2, 0.6, br, s * 9.6, 8, -12.4);
      }

      const cols = [0x7d2a2a, 0x2b4a6b, 0x2f5a42, 0x8a6a34, 0x54304f, 0xb9a27c, 0x24242a].map(lin);
      const bk = new T.InstancedMesh(BX, std(0xffffff, { roughness: 0.7, metalness: 0 }), 420);
      const q = new T.Object3D();
      let n = 0;
      for (const x0 of [10.3]) {
        for (let k = 0; k < 6; k++) {
          R.box(5.4, 0.14, 1.1, dkw, x0 + 2.7, -3 + k * 1.75, -12.4);
          R.add(
            new T.PlaneGeometry(5.3, 0.06),
            R.light({ color: 0xffd9a0 }, 0.9),
            x0 + 2.7,
            -3.1 + k * 1.75,
            -11.84,
          );
          halo(R, x0 + 2.7, -1.9 + k * 1.75, -12.6, 5, 0xffc27a, 0.16);
          let x = x0 + 0.15;
          while (x < x0 + (k % 2 ? 3 : 5.2) && n < 420) {
            const w = 0.13 + rs() * 0.16;
            const h = 0.9 + rs() * 0.45;
            q.position.set(x + w / 2, -2.9 + k * 1.75 + h / 2, -12.3);
            q.scale.set(w * 0.93, h, 0.75);
            q.updateMatrix();
            bk.setMatrixAt(n, q.matrix);
            bk.setColorAt(n, cols[Math.floor(rs() * 7)]);
            n++;
            x += w;
          }
          if (k % 2) {
            for (let i = 0; i < 2; i++) {
              const X = x0 + 3.6 + i * 1.1;
              const Y = -2.9 + k * 1.75;
              put(R.g, BX, dkw, X, Y + 0.12, -12.2, 0.5, 0.24, 0.5);
              put(R.g, CY, br, X, Y + 0.45, -12.2, 0.07, 0.5, 0.07);
              put(
                R.g,
                new T.SphereGeometry(1, 18, 10, 0, 6.3, 1.3, 1.9),
                br,
                X,
                Y + 1.02,
                -12.2,
                0.34,
                0.4,
                0.34,
              );
              for (const e of [-1, 1]) {
                put(
                  R.g,
                  new T.TorusGeometry(0.15, 0.035, 6, 14),
                  br,
                  X + e * 0.36,
                  Y + 0.88,
                  -12.2,
                );
              }
            }
          }
        }
      }
      bk.count = n;
      bk.frustumCulled = false;
      R.g.add(bk);

      R.box(5.8, 4.4, 0.5, dkw, -12.8, 1.9, -12.8);
      R.add(
        new T.PlaneGeometry(5.2, 3.8),
        R.light(
          {
            map: tex(520, 380, (c, w, h) => {
              const G = c.createLinearGradient(0, 0, 0, h);
              G.addColorStop(0, '#7deaff');
              G.addColorStop(0.5, '#1f8fd0');
              G.addColorStop(1, '#0a3a7a');
              c.fillStyle = G;
              c.fillRect(0, 0, w, h);
              for (let i = 0; i < 14; i++) {
                c.fillStyle = ['#ff6a8a', '#ffb03a', '#9a6aff', '#3ad6a0'][i % 4];
                const x = 20 + i * 36;
                const H = 50 + rs() * 90;
                c.beginPath();
                c.moveTo(x - 16, h);
                c.quadraticCurveTo(x - 20, h - H * 0.6, x, h - H);
                c.quadraticCurveTo(x + 20, h - H * 0.6, x + 18, h);
                c.fill();
              }
              c.fillStyle = '#e8d9a0';
              c.fillRect(0, h - 22, w, 22);
            }),
          },
          0.95,
        ),
        -12.8,
        1.9,
        -12.52,
      );
      halo(R, -12.8, 1.9, -12.2, 11, 0x4ac8ff, 0.38);
      const fs = [];
      for (let i = 0; i < 11; i++) {
        const g = new T.Group();
        const m = R.light({ color: [0xffc23a, 0xff6a4a, 0xfff0a0, 0xff9ae0][i % 4] }, 0.95);
        put(g, S3, m, 0, 0, 0, 0.2, 0.13, 0.05);
        put(g, CO3, m, -0.24, 0, 0, 0.11, 0.17, 0.04, 0, 0, -1.57);
        R.g.add(g);
        fs.push([g, i]);
      }
      R.anim((t) =>
        fs.forEach(([g, i]) => {
          const a = t / (1500 + i * 170) + i * 2;
          const d = Math.cos(a);
          g.position.set(
            -12.8 + Math.sin(a) * 2.2,
            0.6 + i * 0.27 + Math.sin(t / 900 + i) * 0.12,
            -12.42,
          );
          g.scale.x = d > 0 ? 1 : -1;
        }),
      );
      R.box(6.4, 3, 1.6, wal, -12.8, -2, -12.3);
      R.box(6.6, 0.2, 1.8, dkw, -12.8, -0.45, -12.3);

      for (let i = 0; i < 6; i++) {
        put(
          R.g,
          CY,
          std([0xb8702a, 0x3f7a4a, 0xd9b26a][i % 3], {
            transparent: true,
            opacity: 0.85,
            roughness: 0.05,
          }),
          -14.4 + i * 0.62,
          0.3,
          -12.1,
          0.18,
          1.1,
          0.18,
        );
        put(R.g, CY, br, -14.4 + i * 0.62, 1, -12.1, 0.08, 0.3, 0.08);
      }
      const gl = put(
        R.g,
        S3,
        std(0xffffff, {
          roughness: 0.4,
          metalness: 0.1,
          map: tex(256, 128, (c, w, h) => {
            c.fillStyle = '#2a5a6a';
            c.fillRect(0, 0, w, h);
            for (let i = 0; i < 12; i++) {
              c.fillStyle = ['#c9a25a', '#a8803a'][i % 2];
              c.beginPath();
              const x = rs() * w;
              const y = 20 + rs() * 90;
              for (let k = 0; k < 9; k++) {
                c.lineTo(
                  x + Math.cos(k * 0.7) * (8 + rs() * 18),
                  y + Math.sin(k * 0.7) * (8 + rs() * 14),
                );
              }
              c.fill();
            }
          }),
        }),
        9.6,
        -0.6,
        -9.8,
        1.15,
      );
      put(R.g, new T.TorusGeometry(1.35, 0.07, 8, 36), br, 9.6, -0.6, -9.8, 1, 1, 1, 0.3, 0.6);
      put(R.g, CY, dkw, 9.6, -2.6, -9.8, 0.16, 1.7, 0.16);
      put(R.g, CY, dkw, 9.6, -3.3, -9.8, 0.8, 0.2, 0.8);
      R.anim((t, dt) => (gl.rotation.y += dt * 0.25));
      const so = (x, z, ry) => {
        const g = new T.Group();
        g.position.set(x, -3.4, z);
        g.rotation.y = ry;
        R.g.add(g);
        put(g, BX, lea, 0, 0.9, 0, 4.6, 0.9, 1.9);
        put(g, BX, lea, 0, 1.8, -0.85, 4.6, 1.7, 0.5);
        for (const e of [-1, 1]) {
          put(g, CY, lea, e * 2.3, 1.35, 0, 0.42, 1.9, 0.42, 1.57);
        }
        for (let i = 0; i < 14; i++) {
          put(g, S3, dkw, -1.95 + (i % 7) * 0.65, 1.5 + Math.floor(i / 7) * 0.6, -0.58, 0.07);
        }
        for (const e of [-1, 1]) {
          put(g, BX, mt(0xc9a04a, 0.8), e * 1.5, 1.65, -0.3, 0.8, 0.8, 0.25, -0.3, 0, 0.3);
        }
      };
      so(-11.6, -6.6, 1.05);
      const lm = (x, z) => {
        put(R.g, CY, br, x, -0.6, z, 0.07, 5.6, 0.07);
        put(R.g, CY, br, x, -3.3, z, 0.6, 0.12, 0.6);
        put(
          R.g,
          new T.CylinderGeometry(0.55, 0.95, 1.1, 22, 1, true),
          R.light({ color: 0xffe0ac, side: T.DoubleSide }, 0.9),
          x,
          2.4,
          z,
        );
        halo(R, x, 2.3, z, 7, 0xffc27a, 0.5);
      };
      lm(-8.6, -10.8);
      lm(8.4, -11.4);

      R.sky([
        [0, '#04060c'],
        [0.38, '#0c1322'],
        [0.5, '#26304a'],
        [0.56, '#4a4a5e'],
        [1, '#0c1018'],
      ]);
      city(R, {
        wall: ['#0c1220', '#121a2b', '#0a0e18'],
        win: ['#ffd890', '#ffe9bd', '#ffc46b', '#cfe4ff'],
        lit: 0.45,
        street: '#ffb45e',
      });
      const tw = new T.Group();
      tw.position.set(3.4, 0, -34);
      R.g.add(tw);
      const tm = R.light(
        {
          map: tex(160, 400, (c, w, h) => {
            c.fillStyle = '#1a0a10';
            c.fillRect(0, 0, w, h);
            for (let x = 0; x < 16; x++) {
              for (let y = 0; y < 40; y++) {
                if (rs() < 0.62) {
                  c.fillStyle = ['#ff9a7a', '#ffd0a0', '#ff6a5a'][Math.floor(rs() * 3)];
                  c.globalAlpha = 0.4 + rs() * 0.6;
                  c.fillRect(x * 10 + 2, y * 10 + 2, 6, 5);
                }
              }
            }
            c.globalAlpha = 1;
          }),
        },
        0.6,
      );
      put(tw, BX, tm, 0, -10, 0, 9, 42, 8);
      put(tw, BX, tm, 0, 13, 0, 6.6, 6, 6);
      put(tw, CO3, mt(0x2a1016, 0.5), 0, 18.4, 0, 3.4, 5, 3.4);
      bulb(R, 3.4, 21.4, -34, 0.3, 0xff2a2a, 18, 0.9);
      sign(
        R,
        0,
        7.4,
        4.1,
        8.4,
        3,
        (c, w, h) => {
          c.clearRect(0, 0, w, h);
          c.font = '900 150px Impact,"Arial Black",sans-serif';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.shadowColor = '#ff2a3a';
          c.shadowBlur = 30;
          c.fillStyle = '#ff5060';
          c.fillText('HARROW', w / 2, h / 2);
          c.fillStyle = '#fff0f0';
          c.shadowBlur = 6;
          c.globalAlpha = 0.55;
          c.fillText('HARROW', w / 2, h / 2);
        },
        { glow: 1, p: tw },
      );
      halo(R, 3.4, 7.4, -29.5, 16, 0xff2a3a, 0.35);
      for (const [x, y, z] of [
        [-14, 15, -42],
        [-24, 10, -50],
        [18, 14, -46],
        [28, 18, -60],
      ]) {
        const b = bulb(R, x, y, z, 0.28, 0xff3030, 16, 0.8);
        R.anim((t) => (b.visible = (t + x * 90) % 2000 < 1000));
      }
      const he = [];
      for (let i = 0; i < 14; i++) {
        he.push([halo(R, 0, -30, 0, 1.8, i % 2 ? 0xfff0c8 : 0xff4a3a, 0.9), i]);
      }
      R.anim((t) =>
        he.forEach(([h, i]) =>
          h.position.set(
            ((((t / 180) * (1 + (i % 4) * 0.2) + i * 17) % 120) - 60) * (i % 2 ? 1 : -1),
            -14 - (i % 3) * 2,
            -27 - (i % 2) * 3,
          ),
        ),
      );
      drift(
        R,
        560,
        0xa8c4f0,
        0.07,
        () => [(rs() - 0.5) * 34, rs() * 24 - 9, -14 - rs() * 12],
        (p, i, t, dt) => {
          p[i + 1] -= dt * 20;
          p[i] -= dt * 2.4;
          if (p[i + 1] < -9) {
            p[i + 1] = 15;
            p[i] = (rs() - 0.5) * 38;
          }
        },
        0.6,
      );
      drift(
        R,
        120,
        0xe8f2ff,
        0.13,
        () => [(rs() - 0.5) * 17, rs() * 10.4 - 3, -12.75],
        (p, i, t, dt, n) => {
          p[i + 1] -= dt * (0.15 + (n % 7) * 0.14);
          if (p[i + 1] < -3.2) {
            p[i + 1] = 7.3;
          }
        },
        0.55,
      );
      const lt = R.add(
        new T.PlaneGeometry(150, 70),
        glow({
          color: 0xb8ccff,
          transparent: true,
          opacity: 0,
          blending: T.AdditiveBlending,
          depthWrite: false,
        }),
        0,
        14,
        -94,
      );
      R.anim((t) => {
        const k = t % 9000;
        lt.material.opacity = k < 90 || (k > 170 && k < 330) ? 0.4 : 0;
      });
      for (const [x, z] of [
        [-8, -7],
        [0, -7],
        [8, -7],
        [-8, -1],
        [8, -1],
      ]) {
        const c = R.add(
          new T.CircleGeometry(0.35, 20),
          R.light({ color: 0xffe6c0 }, 0.9),
          x,
          8.05,
          z,
          R.top,
        );
        c.rotation.x = Math.PI / 2;
        halo(R, x, 7.9, z, 3.4, 0xffd09a, 0.45, R.top);
      }
      const l2 = mt(0x3a1410, 0.45);
      const ch = mt(0xd9a650, 0.25, 0.9);
      for (const [x, z] of [
        [-8.1, -1.6],
        [-7.8, 2.6],
        [8.1, -1.6],
        [7.8, 2.6],
      ]) {
        chair(R, x, z, l2, ch);
      }
      const xw = std(0xffffff, {
        map: planks('#2e170c', '#251208', 6, 1, 1),
        roughness: 0.1,
        metalness: 0.2,
      });
      put(R.g, BX, xw, 0, -0.24, 0, 15.4, 0.48, 10.8);
      put(R.g, BX, br, 0, -0.06, 0, 15.5, 0.07, 10.9);
      put(R.g, BX, mt(0x1f3a2c, 0.55), 0, 0.005, 0, 13.6, 0.03, 9.2);
      for (const x of [-5, 5]) {
        put(R.g, BX, xw, x, -1.9, 0, 1.2, 3, 6.4);
        put(R.g, BX, br, x, -3.25, 0, 1.4, 0.2, 6.6);
      }
      for (const e of [-1, 1]) {
        put(R.g, CY, br, e * 6.6, 0.5, 2.9, 0.06, 1, 0.06);
        put(R.g, CY, br, e * 6.6, 0.06, 2.9, 0.42, 0.1, 0.42);
        put(
          R.g,
          new T.SphereGeometry(1, 20, 10, 0, 6.3, 0, 1.6),
          R.light({ color: 0x3fae6a, side: T.DoubleSide }, 0.9),
          e * 6.6,
          0.95,
          2.9,
          0.75,
          0.34,
          0.38,
        );
        halo(R, e * 6.6, 0.7, 2.9, 4.5, 0x8affb0, 0.4);
      }
      R.own = 1;
      ground(
        R,
        std(0xffffff, {
          map: tex(512, 512, (c, w) => {
            c.fillStyle = '#3a1218';
            c.fillRect(0, 0, w, w);
            c.translate(w / 2, w / 2);
            for (const [a, k] of [
              [250, '#c79a4b'],
              [238, '#1f2438'],
              [205, '#c79a4b'],
              [199, '#3a1218'],
            ]) {
              c.fillStyle = k;
              c.beginPath();
              c.arc(0, 0, a, 0, 7);
              c.fill();
            }
            for (let i = 0; i < 36; i++) {
              c.rotate(Math.PI / 18);
              c.fillStyle = '#d9b46a';
              c.beginPath();
              c.arc(0, -221, 7, 0, 7);
              c.fill();
            }
          }),
          roughness: 1,
          metalness: 0,
        }),
        -3.37,
        10.6,
      );
      return R;
    },
    sunset: () => {
      const R = kit();
      const trv = std(0xffffff, {
        roughness: 0.3,
        metalness: 0.05,
        map: tex(
          512,
          512,
          (c, w, h) => {
            c.fillStyle = '#c4a58c';
            c.fillRect(0, 0, w, h);
            for (let i = 0; i < 400; i++) {
              c.fillStyle = `rgba(${rs() < 0.5 ? '140,110,90' : '255,240,225'},.16)`;
              c.fillRect(rs() * w, rs() * h, 20 + rs() * 80, 1 + rs() * 3);
            }
            c.strokeStyle = 'rgba(120,90,75,.55)';
            c.lineWidth = 3;
            c.strokeRect(0, 0, w, h);
            c.strokeRect(0, h / 2, w, h / 2);
          },
          7,
          10,
        ),
      });
      const wh = mt(0xf2e8e0, 0.6);
      const gd = mt(0xd9a93f, 0.2, 0.95);
      const tk = std(0xffffff, {
        map: planks('#8a5636', '#7c4b2e', 8, 2, 1),
        roughness: 0.6,
        metalness: 0,
      });

      const dk = (w, d, x, z) => {
        const a = R.add(new T.PlaneGeometry(w, d), trv, x, -3.4, z);
        a.rotation.x = -Math.PI / 2;
      };
      dk(46, 40, 0, 9.6);
      dk(12, 11, -17, -15.9);
      dk(12, 11, 17, -15.9);
      R.box(46, 1.4, 0.6, wh, 0, -4.1, -21.6);
      const wt = tex(
        256,
        256,
        (c, w, h) => {
          c.fillStyle = '#27c4d6';
          c.fillRect(0, 0, w, h);
          for (let i = 0; i < 90; i++) {
            c.strokeStyle = ['rgba(200,255,255,.55)', 'rgba(10,120,160,.4)'][i % 2];
            c.lineWidth = 2 + rs() * 3;
            const x = rs() * w;
            const y = rs() * h;
            c.beginPath();
            c.arc(x, y, 8 + rs() * 20, rs() * 6, rs() * 6 + 2);
            c.stroke();
          }
        },
        5,
        2.5,
      );
      const pool = R.add(new T.PlaneGeometry(22, 11), R.light({ map: wt }, 0.85), 0, -3.5, -15.9);
      pool.rotation.x = -Math.PI / 2;
      R.anim((t) => wt.offset.set(Math.sin(t / 3000) * 0.08, t / 22000));
      for (const x of [-8, -3, 3, 8]) {
        halo(R, x, -3, -13, 6, 0x4af0ff, 0.45);
      }
      R.box(22.4, 0.2, 0.5, wh, 0, -3.3, -10.3);
      const fm = new T.Group();
      const pk = mt(0xff6fae, 0.3);
      put(fm, new T.TorusGeometry(1.15, 0.42, 12, 30), pk, 0, 0, 0, 1, 1, 1, 1.57);
      horn(fm, pk);
      function horn(g, m) {
        const c = new T.CatmullRomCurve3([
          V3(0, 0.2, 1.1),
          V3(0, 1.2, 1.5),
          V3(0, 2.1, 1.1),
          V3(0, 2.5, 1.4),
          V3(0, 2.3, 1.75),
        ]);
        put(g, new T.TubeGeometry(c, 24, 0.2, 8), m, 0, 0, 0);
        put(g, CO3, mt(0x1a1a1a, 0.4), 0, 2.05, 1.95, 0.16, 0.5, 0.16, 2.6);
      }
      fm.position.set(-5.6, -3.1, -14.6);
      R.g.add(fm);
      R.anim((t) => {
        fm.position.x = -5.6 + Math.sin(t / 4000) * 1.6;
        fm.position.y = -3.1 + Math.sin(t / 800) * 0.07;
        fm.rotation.y = t / 9000;
      });
      critter(R, 5.4, -3.1, -15.4, 0.8, 0x5a4a42, { ear: 'round', bob: 9 });

      for (let i = 0; i < 9; i++) {
        const x = -20 + i * 5;
        R.box(
          4.8,
          2,
          0.06,
          std(0xcfeaf4, { transparent: true, opacity: 0.2, roughness: 0.03 }),
          x,
          -2.3,
          -21.2,
        );
        R.box(0.1, 2.2, 0.12, gd, x - 2.45, -2.3, -21.2);
      }
      R.box(45, 0.1, 0.18, gd, 0, -1.25, -21.2);
      const palm = (x, z, h, ln) => {
        const p = [V3(x, -3.4, z), V3(x + ln * 0.3, -3.4 + h * 0.5, z), V3(x + ln, -3.4 + h, z)];
        put(
          R.g,
          new T.TubeGeometry(new T.CatmullRomCurve3(p), 16, 0.22, 8),
          mt(0x7a5638, 0.95),
          0,
          0,
          0,
        );
        const cr = new T.Group();
        cr.position.copy(p[2]);
        R.g.add(cr);
        for (let k = 0; k < 11; k++) {
          const a = k * 0.571;
          const q = [];
          for (let i = 0; i < 6; i++) {
            const u = i / 5;
            q.push(
              V3(
                Math.cos(a) * u * 3.2,
                0.75 * Math.sin(u * 2.6) - u * u * 1.5,
                Math.sin(a) * u * 3.2,
              ),
            );
          }
          const g = new T.TubeGeometry(new T.CatmullRomCurve3(q), 10, 0.3, 4);
          const v = g.attributes.position;
          for (let i = 0; i < v.count; i++) {}
          const m = put(
            cr,
            g,
            mt(k % 2 ? 0x3f8f4a : 0x357a42, 0.8, 0, { flatShading: true }),
            0,
            0,
            0,
          );
          m.scale.y = 1;
        }
        R.anim((t) => {
          cr.rotation.z = Math.sin(t / 1400 + x) * 0.05;
        });
        put(R.g, CY, wh, x, -2.8, z, 1, 1.3, 1);
        halo(R, x, -1.4, z + 0.8, 5.5, 0xffb060, 0.5);
      };
      palm(-14.6, -11.5, 9, -0.9);
      palm(13.8, -12, 8.2, 0.8);
      palm(-18.5, -17, 10.5, 0.6);
      palm(18.8, -17.5, 9.6, -0.7);
      palm(-11.4, -19.6, 7.4, 0.4);
      const fp = [12.2, -6.6];
      put(R.g, CY, mt(0x6a5a58, 0.8), fp[0], -2.9, fp[1], 1.7, 1, 1.7);
      for (let i = 0; i < 9; i++) {
        const f = put(
          R.g,
          CO3,
          R.light({ color: [0xffb62e, 0xff7a1a, 0xffde7a][i % 3] }, 0.95),
          fp[0] + (rs() - 0.5) * 1.7,
          -1.7,
          fp[1] + (rs() - 0.5) * 1.7,
          0.28,
          1.5,
          0.28,
        );
        f.castShadow = false;
        R.anim((t) => (f.scale.y = 1.1 + 0.5 * Math.sin(t / 120 + i * 1.7)));
      }
      halo(R, fp[0], -1.4, fp[1], 8, 0xff8a30, 0.6);
      const sofa = (x, z, ry, w) => {
        const g = new T.Group();
        g.position.set(x, -3.4, z);
        g.rotation.y = ry;
        R.g.add(g);
        put(g, BX, tk, 0, 0.35, 0, w, 0.5, 2.2);
        put(g, BX, wh, 0, 0.85, 0, w, 0.6, 2.1);
        put(g, BX, wh, 0, 1.6, -0.85, w, 1.3, 0.5);
        for (let i = 0; i < 4; i++) {
          put(
            g,
            BX,
            mt([0xe0704a, 0x2f7f8f, 0xf0c05a, 0x7a4a6a][i], 0.9),
            -w / 2 + 0.8 + (i * (w - 1.6)) / 3,
            1.5,
            -0.4,
            0.85,
            0.85,
            0.28,
            -0.25,
            0,
            0.25,
          );
        }
      };
      sofa(-12.4, -6.8, 1.0, 5.4);
      sofa(14.2, -9.6, -0.75, 4.6);

      R.box(6.4, 2.8, 1.4, tk, -16.4, -2, -11.4).rotation.y = 0.35;
      for (let k = 0; k < 2; k++) {
        for (let i = 0; i < 9; i++) {
          put(
            R.g,
            CY,
            R.light(
              { color: [0xff9a4a, 0x5af0c8, 0xffd86a, 0xff6a9a, 0x8ac8ff][(i + k) % 5] },
              0.9,
            ),
            -18.8 + i * 0.6,
            0.1 + k * 1.3,
            -12.6 - i * 0.2,
            0.15,
            0.85,
            0.15,
          );
        }
      }
      halo(R, -16.4, 0.8, -12, 9, 0xffa060, 0.4);

      for (const x of [-13.5, 13.5]) {
        R.box(0.45, 13, 0.45, tk, x, 3, -9.4);
        R.box(0.45, 0.5, 26, tk, x, 9.2, 2, R.top);
      }
      R.box(28, 0.5, 0.45, tk, 0, 9.2, -9.4);
      for (const x of [-13.5, 13.5]) {
        R.box(0.45, 13, 0.45, tk, x, 3, 14.6);
      }
      R.box(28, 0.5, 0.45, tk, 0, 9.2, 14.6, R.top);
      for (let i = 0; i < 9; i++) {
        R.box(28, 0.28, 0.2, tk, 0, 9.6, -8 + i * 2.4, R.top);
      }
      many(
        R,
        ico2,
        mt(0xffffff, 0.8, 0, { flatShading: true }),
        170,
        (q) => {
          const x = -14 + rs() * 28;
          q.position.set(x, 9.1 - rs() * rs() * 2.2, -9.4 + (rs() - 0.5) * 0.9);
          q.scale.setScalar(0.16 + rs() * 0.3);
        },
        [0x3f8f4a, 0x4fa35a, 0x2f7a40, 0xe0508a, 0xff7ab0],
      );
      strand(R, [-13.4, 8.4, -9.2], [0, 8.2, -9.2], 1.5, 13, [0xffd99a], 0.13);
      strand(R, [0, 8.2, -9.2], [13.4, 8.4, -9.2], 1.5, 13, [0xffd99a], 0.13);

      R.sky(
        [
          [0, '#2a2a5e'],
          [0.2, '#5a3d7a'],
          [0.34, '#b0527a'],
          [0.43, '#f0705a'],
          [0.49, '#ffa04a'],
          [0.525, '#ffe08a'],
          [0.56, '#c86a5a'],
          [1, '#4a2f4a'],
        ],
        (c, w, h) => {
          for (let i = 0; i < 34; i++) {
            const x = rs() * w;
            const y = h * (0.22 + rs() * 0.25);
            c.fillStyle = ['rgba(255,150,110,.35)', 'rgba(120,60,120,.3)', 'rgba(255,205,140,.4)'][
              i % 3
            ];
            c.beginPath();
            c.ellipse(x, y, 50 + rs() * 140, 2 + rs() * 7, 0, 0, 7);
            c.fill();
          }
        },
      );
      halo(R, 7, 5.5, -97, 30, 0xfffbe8, 1);
      halo(R, 7, 5.5, -97, 20, 0xffffff, 1);
      halo(R, 7, 5.5, -97, 60, 0xffb04a, 0.75);
      halo(R, 7, 5.5, -96, 120, 0xff7a3a, 0.4);
      const bw = tex(
        512,
        512,
        (c, w, h) => {
          c.fillStyle = '#9a4a5a';
          c.fillRect(0, 0, w, h);
          for (let i = 0; i < 900; i++) {
            c.fillStyle = ['rgba(255,190,110,.55)', 'rgba(90,40,90,.45)', 'rgba(255,230,170,.5)'][
              i % 3
            ];
            c.fillRect(rs() * w, rs() * h, 8 + rs() * 44, 1.6);
          }
        },
        14,
        14,
      );
      ground(R, mt(0xffffff, 0.2, 0.35, { map: bw }), -26, 260);
      R.anim((t) => (bw.offset.y = t / 90000));
      for (let i = 0; i < 7; i++) {
        halo(R, 7 + Math.sin(i * 2) * 2, -9 - i * 2.4, -92 + i * 7, 22 - i * 1.6, 0xffc060, 0.4);
      }
      const bm = mt(0x8a2f2a, 0.7);
      const TX = [-34, 14];
      for (const x of TX) {
        for (const e of [-1, 1]) {
          put(R.g, BX, bm, x, -4, -84 + e * 2, 2, 46, 1.6);
        }
        for (let k = 0; k < 4; k++) {
          put(R.g, BX, bm, x, 2 + k * 4.4, -84, 1.8, 0.9, 5);
        }
        bulb(R, x, 19.6, -84, 0.4, 0xff4a3a, 14, 0.8);
      }
      put(R.g, BX, bm, -10, -8, -84, 170, 1.1, 5);
      for (const e of [-1, 1]) {
        const P = [];
        for (let i = 0; i <= 60; i++) {
          const x = -95 + i * 2.85;
          const s = x < TX[0] ? (x + 95) / 61 : x > TX[1] ? (75 - x) / 61 : 1;
          const m = (x - (TX[0] + TX[1]) / 2) / 24;
          P.push(
            V3(
              x,
              x < TX[0]
                ? -7 + 26 * Math.max(0, s) ** 2
                : x > TX[1]
                  ? -7 + 26 * Math.max(0, s) ** 2
                  : -6 + 25 * m * m,
              -84 + e * 2,
            ),
          );
        }
        put(R.g, new T.TubeGeometry(new T.CatmullRomCurve3(P), 120, 0.24, 5), bm, 0, 0, 0);
        P.forEach((p, i) => {
          if (i % 2 === 0 && p.y > -6.5) {
            put(R.g, CY, bm, p.x, (p.y - 8) / 2, p.z, 0.06, p.y + 8, 0.06);
          }
        });
      }
      for (let i = 0; i < 20; i++) {
        const h = halo(R, 0, -7, -81, 1.8, i % 2 ? 0xfff0c0 : 0xff5a3a, 0.9);
        R.anim(
          (t) =>
            (h.position.x =
              ((((t / 170) * (1 + (i % 3) * 0.2) + i * 9) % 170) - 95) * (i % 2 ? 1 : -1)),
        );
      }
      for (const [x, z, w, h, c] of [
        [-70, -120, 46, 17, 0x7a4060],
        [52, -124, 60, 22, 0x6a3a5c],
        [86, -110, 40, 13, 0x8a4a62],
      ]) {
        put(R.g, S3, R.light({ color: c }, 0.8), x, -24, z, w, h, 8);
      }
      for (let i = 0; i < 9; i++) {
        const g = new T.Group();
        put(g, BX, mt(0xf4e8e0, 0.6), 0, 0, 0, 2.4, 0.4, 0.9);
        const s1 = new T.Shape();
        s1.moveTo(0, 0);
        s1.lineTo(0, 4.4);
        s1.lineTo(2, 0.1);
        put(
          g,
          new T.ShapeGeometry(s1),
          mt([0xfff4e8, 0xff9a7a, 0xffd08a][i % 3], 0.8, 0, { side: T.DoubleSide }),
          -0.3,
          0.3,
          0,
        );
        R.g.add(g);
        R.anim((t) => {
          g.position.set(-46 + i * 11 + Math.sin(t / 14000 + i) * 7, -25.6, -52 - (i % 4) * 7);
          g.rotation.z = Math.sin(t / 1700 + i) * 0.08;
        });
      }
      const bl = [];
      for (const [x, y, z, c] of [
        [-17, 13, -62, 0xff5a5a],
        [-30, 19, -80, 0xffc23a],
        [24, 17, -74, 0x5ac8d8],
      ]) {
        const g = new T.Group();
        put(g, S3, mt(c, 0.5), 0, 0, 0, 3, 3.4, 3);
        for (let i = 0; i < 4; i++) {
          put(
            g,
            new T.TorusGeometry(1, 0.02, 4, 40),
            mt(0xffffff, 0.6),
            0,
            0,
            0,
            3.04,
            3.44,
            3.04,
            0,
            i * 0.785,
          );
        }
        put(g, BX, mt(0x7a5030, 0.9), 0, -4.8, 0, 1, 0.9, 1);
        R.g.add(g);
        bl.push([g, x, y, z]);
      }
      R.anim((t) =>
        bl.forEach(([g, x, y, z], i) =>
          g.position.set(x + Math.sin(t / 9000 + i) * 4, y + Math.sin(t / 3500 + i * 2), z),
        ),
      );
      const bd = [];
      for (let i = 0; i < 13; i++) {
        const g = new T.Group();
        const m = mt(0x3a2030, 0.9, 0, { side: T.DoubleSide });
        const a = put(g, BX, m, -0.4, 0, 0, 0.8, 0.04, 0.2);
        const b = put(g, BX, m, 0.4, 0, 0, 0.8, 0.04, 0.2);
        R.g.add(g);
        bd.push([g, a, b, i]);
      }
      R.anim((t) =>
        bd.forEach(([g, a, b, i]) => {
          const k = ((t / 320) % 110) - 55;
          g.position.set(
            k + Math.abs(i - 6) * -1.4,
            17 + (i - 6) * 0.8 + Math.sin(t / 900 + i) * 0.4,
            -52,
          );
          const f = Math.sin(t / 140 + i) * 0.5;
          a.rotation.z = -f;
          b.rotation.z = f;
        }),
      );
      drift(
        R,
        60,
        0xffe0a0,
        0.12,
        () => [(rs() - 0.5) * 30, -3 + rs() * 9, -19 + rs() * 14],
        (p, i, t, dt, n) => {
          p[i] += Math.sin(t / 900 + n) * dt * 0.5;
          p[i + 1] += Math.cos(t / 1100 + n * 2) * dt * 0.4;
        },
        0.8,
      );
      const cu = mt(0xf4ece4, 0.8);
      for (const [x, z] of [
        [-8.1, -1.6],
        [-7.8, 2.6],
        [8.1, -1.6],
        [7.8, 2.6],
      ]) {
        chair(R, x, z, cu, gd);
      }
      put(
        R.g,
        new T.CylinderGeometry(1, 1, 1, 8),
        std(0xffffff, {
          roughness: 0.06,
          metalness: 0.1,
          map: tex(512, 512, (c, w, h) => {
            c.fillStyle = '#f0ddd0';
            c.fillRect(0, 0, w, h);
            for (let i = 0; i < 18; i++) {
              c.strokeStyle = ['rgba(230,190,120,.6)', 'rgba(255,240,230,.3)'][i % 2];
              c.lineWidth = 1 + rs() * 3;
              let x = rs() * w;
              let y = 0;
              c.beginPath();
              c.moveTo(x, y);
              while (y < h) {
                x += (rs() - 0.5) * 60;
                y += 18 + rs() * 28;
                c.lineTo(x, y);
              }
              c.stroke();
            }
          }),
        }),
        0,
        -0.2,
        0,
        6.3,
        0.36,
        6.3,
      );
      const e2 = put(
        R.g,
        new T.TorusGeometry(6.3, 0.12, 8, 8),
        R.light({ color: 0x4af0ff }, 0.95),
        0,
        -0.42,
        0,
        1,
        1,
        1,
        0,
        0,
        0.393,
      );
      e2.rotation.x = Math.PI / 2;
      put(R.g, new T.CylinderGeometry(1.4, 2.4, 3.1, 6), gd, 0, -1.9, 0);
      R.own = 1;
      return R;
    },
    casino: () => {
      const R = kit();
      const em = { emissive: 0x7a4a06, emissiveIntensity: 0.45 };
      const gd = mt(0xf2b632, 0.22, 0.9, em);
      const gm = mt(0xd9a02c, 0.45, 0.75, em);
      mt(0x9a1220, 0.55, 0.05);
      const blk = mt(0x120c0c, 0.12, 0.3);
      const wht = mt(0xfaf4e6, 0.4);

      R.floor(
        std(0xffffff, {
          roughness: 0.95,
          metalness: 0,
          map: tex(
            512,
            512,
            (c, w, h) => {
              c.fillStyle = '#6b0d18';
              c.fillRect(0, 0, w, h);
              for (const [x, y] of [
                [0, 0],
                [256, 256],
                [512, 0],
                [0, 512],
                [512, 512],
              ]) {
                c.save();
                c.translate(x, y);
                for (let i = 0; i < 12; i++) {
                  c.rotate(Math.PI / 6);
                  c.strokeStyle = '#e0a832';
                  c.lineWidth = 6;
                  c.beginPath();
                  c.ellipse(0, -92, 26, 62, 0, 0, 7);
                  c.stroke();
                  c.fillStyle = '#1a0a0c';
                  c.beginPath();
                  c.arc(0, -92, 14, 0, 7);
                  c.fill();
                }
                c.fillStyle = '#e0a832';
                c.beginPath();
                c.arc(0, 0, 34, 0, 7);
                c.fill();
                c.restore();
              }
            },
            5,
            7,
          ),
        }),
      );
      const cl = R.add(
        new T.PlaneGeometry(33, 46),
        std(0xffffff, {
          roughness: 0.4,
          metalness: 0.55,
          map: tex(
            256,
            256,
            (c, w, h) => {
              c.fillStyle = '#c98f24';
              c.fillRect(0, 0, w, h);
              c.fillStyle = '#8a5a12';
              c.fillRect(20, 20, 216, 216);
              c.fillStyle = '#e8b23a';
              c.fillRect(34, 34, 188, 188);
              c.fillStyle = '#7a1018';
              c.fillRect(48, 48, 160, 160);
              c.fillStyle = '#ffd86a';
              c.beginPath();
              c.arc(128, 128, 30, 0, 7);
              c.fill();
            },
            7,
            10,
          ),
        }),
        0,
        9.4,
        10,
        R.top,
      );
      cl.rotation.x = Math.PI / 2;
      R.box(
        33,
        13,
        0.4,
        std(0xffffff, {
          roughness: 0.7,
          metalness: 0.1,
          map: tex(
            512,
            512,
            (c, w, h) => {
              c.fillStyle = '#b07a1c';
              c.fillRect(0, 0, w, h);
              for (let x = 0; x < 5; x++) {
                for (let y = 0; y < 5; y++) {
                  c.save();
                  c.translate(x * 102 + 51 + (y % 2) * 51, y * 102 + 51);
                  c.fillStyle = 'rgba(255,214,110,.75)';
                  for (let k = 0; k < 4; k++) {
                    c.rotate(1.571);
                    c.beginPath();
                    c.ellipse(0, -20, 9, 20, 0, 0, 7);
                    c.fill();
                  }
                  c.restore();
                }
              }
            },
            4,
            1.6,
          ),
        }),
        0,
        3,
        -14.4,
      );
      const col = (x, z) => {
        const p = [
          [1.25, 0],
          [1.25, 0.4],
          [1, 0.6],
          [0.82, 0.9],
          [0.76, 5.8],
          [0.82, 11.2],
          [1.05, 11.5],
          [1.3, 12],
          [1.3, 12.7],
        ].map((q) => new T.Vector2(...q));
        put(R.g, new T.LatheGeometry(p, 18), gd, x, -3.4, z);
        for (let i = 0; i < 9; i++) {
          const a = i * 0.698;
          put(R.g, CY, gm, x + Math.cos(a) * 0.78, 2.4, z + Math.sin(a) * 0.78, 0.07, 9.8, 0.07);
        }
        halo(R, x, -1.6, z + 1.4, 5.5, 0xffb63a, 0.4);
      };
      for (const x of [-15, -5.4, 5.4, 15]) {
        col(x, -13);
      }
      for (const y of [-3.1, 8.6]) {
        R.box(33, 0.6, 0.7, gd, 0, y, -14);
      }
      for (const s of [-1, 1]) {
        R.box(0.4, 13, 46, std(0xa87218, { roughness: 0.5, metalness: 0.35 }), s * 16.5, 3, 8);
        for (let z = -8; z < 16; z += 6) {
          R.box(0.5, 9, 0.6, gd, s * 16.3, 2.4, z);
          R.box(
            0.2,
            5.4,
            3.6,
            std(0x3a2408, { roughness: 0.05, metalness: 1 }),
            s * 16.25,
            2.6,
            z + 3,
          );
          R.box(0.24, 0.2, 4, gd, s * 16.2, 5.4, z + 3);
          R.box(0.24, 0.2, 4, gd, s * 16.2, -0.2, z + 3);
          bulb(R, s * 15.8, 4.4, z, 0.26, 0xffdf8a, 14, 0.5);
        }
      }

      const W = new T.Group();
      W.position.set(0, 4.5, -12.8);
      R.g.add(W);
      const sg = [
        '$5',
        'x2',
        '$50',
        'BUST',
        '$10',
        'x3',
        '$25',
        'JACKPOT',
        '$5',
        'x2',
        '$100',
        'BUST',
        '$10',
        'x5',
        '$25',
        'LOSE IT',
      ];
      const wm = new T.Mesh(
        new T.CircleGeometry(3.7, 64),
        std(0xffffff, {
          roughness: 0.35,
          metalness: 0.15,
          map: tex(740, 740, (c, w) => {
            c.translate(w / 2, w / 2);
            sg.forEach((s, i) => {
              c.save();
              c.rotate((i * Math.PI) / 8);
              c.fillStyle =
                s === 'JACKPOT' ? '#ffcf3a' : ['#b5142a', '#17131a', '#d9a02c', '#17131a'][i % 4];
              c.beginPath();
              c.moveTo(0, 0);
              c.arc(0, 0, w / 2, -Math.PI / 2 - 0.1964, -Math.PI / 2 + 0.1964);
              c.fill();
              c.strokeStyle = '#ffe29a';
              c.lineWidth = 5;
              c.stroke();
              c.fillStyle = s === 'JACKPOT' || i % 4 === 2 ? '#2a0a08' : '#fff3cf';
              c.font = `900 ${s.length > 5 ? 34 : 54}px "Arial Black",Impact,sans-serif`;
              c.translate(0, -w * 0.31);
              if (s.length > 3) {
                c.rotate(-Math.PI / 2);
              }
              c.textAlign = 'center';
              c.textBaseline = 'middle';
              c.fillText(s, 0, 0);
              c.restore();
            });
          }),
        }),
      );
      W.add(wm);
      put(W, new T.TorusGeometry(3.85, 0.3, 12, 60), gd, 0, 0, 0);
      put(W, S3, gd, 0, 0, 0.2, 0.62, 0.62, 0.4);
      put(W, CO3, mt(0xffffff, 0.2), 0, 4, 0.45, 0.32, 0.9, 0.2, Math.PI);
      const cb = [];
      for (let i = 0; i < 24; i++) {
        const a = i * 0.2618;
        cb.push(
          put(
            W,
            S3,
            R.light({ color: 0xfff0b0 }, 0.95),
            Math.cos(a) * 3.86,
            Math.sin(a) * 3.86,
            0.32,
            0.13,
          ),
        );
      }
      R.anim((t, dt) => {
        wm.rotation.z -= dt * (0.25 + 1.9 * Math.max(0, Math.sin(t / 5200)));
        cb.forEach((b, i) => b.scale.setScalar((Math.floor(t / 110) + i) % 4 < 2 ? 0.17 : 0.08));
      });
      halo(R, 0, 4.5, -12.2, 15, 0xffc040, 0.4);

      const reel = () =>
        tex(64, 320, (c, w, h) => {
          c.fillStyle = '#fffdf0';
          c.fillRect(0, 0, w, h);
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          ['7', 'BAR', '$', '7', '★'].forEach((s, i) => {
            c.fillStyle = ['#d0142a', '#17131a', '#1f8f3a', '#d0142a', '#e09a10'][i];
            c.font = `900 ${s === 'BAR' ? 26 : 54}px "Arial Black",sans-serif`;
            c.fillText(s, w / 2, i * 64 + 32);
          });
        });
      const slot = (x, z, ry, cc, n) => {
        const g = new T.Group();
        const b = mt(cc, 0.2, 0.35);
        g.position.set(x, -3.4, z);
        g.rotation.y = ry;
        R.g.add(g);
        put(g, BX, gd, 0, 1, 0, 2.3, 2, 1.7);
        put(g, BX, b, 0, 3, -0.1, 2.2, 2.2, 1.4);
        put(g, BX, gd, 0, 2.02, 0.75, 2.4, 0.16, 0.7);
        put(g, CY, b, 0, 4.2, -0.1, 1.1, 1.4, 1.1, 1.571);
        put(g, new T.TorusGeometry(1.08, 0.1, 8, 26, Math.PI), gd, 0, 4.2, 0.62);
        put(g, BX, blk, 0, 3.15, 0.6, 1.9, 1.15, 0.06);
        const lt = R.light({ color: 0xffe27a }, 0.95);
        sign(
          R,
          0,
          4.55,
          0.68,
          1.5,
          0.7,
          text(null, '#fff6d0', '900 #px "Arial Black",sans-serif', ['777', 0.54, 58]),
          { glow: 1, p: g },
        );
        for (let k = 0; k < 3; k++) {
          const m = reel();
          m.repeat.set(1, 0.24);
          R.add(
            new T.PlaneGeometry(0.54, 0.95),
            R.light({ color: 0xe8e8e8, map: m }, 0.95),
            -0.6 + k * 0.6,
            3.15,
            0.645,
            g,
          );
          R.anim((t) => {
            const p = (t / 3400 + n * 0.37) % 1;
            const stop = 0.45 + k * 0.14;
            m.offset.y =
              p < stop
                ? (t / 260 + k * 0.3) % 1
                : Math.floor((Math.floor(t / 3400 + n * 0.37) * 7 + k * 3 + n) % 5) * 0.2 - 0.02;
          });
        }
        put(g, CY, gd, 1.35, 3, 0, 0.06, 1.5, 0.06);
        put(g, S3, mt(0xd0142a, 0.2), 1.35, 3.8, 0, 0.2);
        put(g, BX, gd, 0, 0.55, 1, 1.7, 0.3, 0.5);
        for (let i = 0; i < 9; i++) {
          put(
            g,
            CY,
            gd,
            -0.6 + rs() * 1.2,
            0.76 + rs() * 0.1,
            0.9 + rs() * 0.25,
            0.13,
            0.04,
            0.13,
            rs() * 0.5,
          );
        }
        const top = put(g, S3, lt, 0, 5.42, -0.1, 0.17);
        halo(R, 0, 4.4, 1, 5, 0xffb030, 0.42, g);
        R.anim((t) => top.scale.setScalar(t % 700 < 350 ? 0.2 : 0.1));
      };
      slot(-13.1, -11.2, 0.35, 0xb5142a, 0);
      slot(-10.4, -11.7, 0.22, 0x1c1a24, 1);
      slot(-7.7, -12, 0.1, 0xb5142a, 2);
      slot(7.7, -12, -0.1, 0x1c1a24, 3);
      slot(10.4, -11.7, -0.22, 0xb5142a, 4);
      slot(13.1, -11.2, -0.35, 0x1c1a24, 5);
      critter(R, -10, -2.2, -9.6, 0.95, 0x8a7a6a, { ear: 'round', ry: 3.3, bob: 6 });
      critter(R, 7.9, -2.2, -9.9, 0.95, 0x7f8794, { beak: 1, wing: 1, ry: 3.1, bob: 4 });
      critter(R, 12.6, -2.2, -9.2, 0.95, 0xd9a066, { ear: 'round', ry: 2.7, bob: 7 });

      const card = (v, s, rd) => (c, w, h) => {
        c.fillStyle = '#fffdf6';
        c.fillRect(0, 0, w, h);
        c.strokeStyle = '#d9a02c';
        c.lineWidth = 10;
        c.strokeRect(5, 5, w - 10, h - 10);
        c.fillStyle = rd ? '#c8142a' : '#17131a';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = '900 46px Georgia,serif';
        c.fillText(v, 34, 38);
        c.font = '92px serif';
        c.fillText(s, w / 2, h * 0.56);
      };
      for (const e of [-1, 1]) {
        ['10', 'J', 'Q', 'K', 'A'].forEach((v, i) => {
          const a = (i - 2) * -0.2;
          sign(
            R,
            e * 10.2 + Math.sin(-a) * 3,
            3.75 + Math.cos(a) * 3 - 0.3,
            -13.9 + i * 0.05,
            1.45,
            2.1,
            card(v, e < 0 ? '♥' : '♠', e < 0),
            { rz: a },
          );
        });
      }

      const die = (x, z, s, ry, c) => {
        const g = new T.Group();
        g.position.set(x, -3.4 + s / 2, z);
        g.rotation.y = ry;
        R.g.add(g);
        put(g, BX, mt(c, 0.12, 0.05), 0, 0, 0, s, s, s);
        const pip = (a, b, f) => {
          const q = put(g, CY, f < 0 ? wht : wht, 0, 0, 0, s * 0.09, 0.05, s * 0.09);
          if (f === 0) {
            q.position.set(a * s, s / 2, b * s);
          }
          if (f === 1) {
            q.position.set(a * s, b * s, s / 2);
            q.rotation.x = 1.571;
          }
          if (f === 2) {
            q.position.set(s / 2, b * s, a * s);
            q.rotation.z = 1.571;
          }
          if (f === 3) {
            q.position.set(-s / 2, b * s, a * s);
            q.rotation.z = 1.571;
          }
        };
        for (const a of [-0.25, 0.25]) {
          for (const b of [-0.27, 0, 0.27]) {
            pip(a, b, 1);
          }
        }
        for (const a of [-0.25, 0.25]) {
          for (const b of [-0.25, 0.25]) {
            pip(a, b, 0);
            pip(a, b, 2);
            pip(a, b, 3);
          }
        }
        pip(0, 0, 2);
      };
      die(-10.9, -6.4, 2.5, 0.5, 0xc8142a);
      die(-13.6, -4.6, 2, -0.3, 0xc8142a);
      const ce = (c) =>
        std(0xffffff, {
          roughness: 0.4,
          metalness: 0.1,
          map: tex(256, 16, (q, w, h) => {
            for (let i = 0; i < 16; i++) {
              q.fillStyle = i % 2 ? '#fff8e4' : c;
              q.fillRect(i * 16, 0, 16, h);
            }
          }),
        });
      const CC = ['#c8142a', '#17131a', '#1f8f4a', '#e0a41c', '#2a4fb0'].map(ce);
      const ct = mt(0xf7e8bc, 0.45, 0.1);
      const stack = (x, z, n, s, k) => {
        for (let i = 0; i < n; i++) {
          put(
            R.g,
            CY,
            [CC[(k + Math.floor(i / 3)) % 5], ct, ct],
            x + (rs() - 0.5) * 0.08 * s,
            (s > 1 ? -3.4 : 0.02) + (i + 0.5) * 0.24 * s,
            z + (rs() - 0.5) * 0.08 * s,
            s * 0.72,
            0.22 * s,
            s * 0.72,
            0,
            rs() * 6,
          );
        }
      };
      stack(10.9, -6.6, 15, 1.7, 0);
      stack(13.4, -5.4, 10, 1.7, 3);
      stack(12.6, -8.2, 20, 1.5, 1);
      for (const e of [-1, 1]) {
        const P = [];
        for (let i = 0; i < 4; i++) {
          const x = e * (8.7 + i * 0.35);
          const z = -2 + i * 3;
          put(R.g, CY, gd, x, -2, z, 0.12, 2.8, 0.12);
          put(R.g, CY, gd, x, -3.3, z, 0.55, 0.16, 0.55);
          put(R.g, S3, gd, x, -0.5, z, 0.24);
          P.push(V3(x, -0.8, z));
          if (i < 3) {
            P.push(V3(x + e * 0.17, -1.6, z + 1.5));
          }
        }
        put(
          R.g,
          new T.TubeGeometry(new T.CatmullRomCurve3(P), 40, 0.13, 8),
          mt(0xb5142a, 0.8),
          0,
          0,
          0,
        );
      }

      const cd = new T.Group();
      cd.position.set(0, 8.7, -7);
      R.top.add(cd);
      for (let k = 0; k < 5; k++) {
        const rr = 3.6 - k * 0.72;
        const y = -k * 0.42;
        put(cd, new T.TorusGeometry(rr, 0.09, 6, 44), gd, 0, y, 0, 1, 1, 1, 1.571);
        many({ g: cd }, CO3, R.light({ color: 0xffe9a8 }, 0.9), Math.round(rr * 11), (q, i) => {
          const a = (i / Math.round(rr * 11)) * 6.283;
          q.position.set(Math.cos(a) * rr, y - 0.34, Math.sin(a) * rr);
          q.scale.set(0.08, 0.5, 0.08);
          q.rotation.x = Math.PI;
        });
      }
      halo(R, 0, -0.6, 0, 15, 0xffcf70, 0.55, cd);
      R.anim((t) => (cd.rotation.y = t / 8000));
      for (const [x, c] of [
        [-9, 0xffd870],
        [9, 0xffd870],
        [-4, 0xff6a4a],
        [4, 0xff6a4a],
      ]) {
        const g = new T.ConeGeometry(2.4, 15, 20, 1, true);
        g.translate(0, -7.5, 0);
        const l = R.add(
          g,
          glow({
            color: c,
            transparent: true,
            opacity: 0.085,
            blending: T.AdditiveBlending,
            depthWrite: false,
            side: T.DoubleSide,
          }),
          x,
          9.2,
          -9,
          R.top,
        );
        R.anim((t) => {
          l.rotation.z = Math.sin(t / 2300 + x) * 0.35;
          l.rotation.x = Math.sin(t / 3100 + x) * 0.2;
        });
      }
      const cn = many(R, CY, gd, 110, () => {});
      const q = new T.Object3D();
      const K = [];
      for (let i = 0; i < 110; i++) {
        const a = rs() * 6.283;
        const d = 7.6 + rs() * 8.5;
        K.push([
          Math.cos(a) * d,
          rs() * 13,
          Math.sin(a) * d * 0.8 - 3.5,
          1.4 + rs() * 1.6,
          rs() * 6,
        ]);
      }
      cn.castShadow = false;
      R.anim((t) => {
        K.forEach(([x, y, z, v, a], i) => {
          q.position.set(x, 9.4 - ((y + (t / 1000) * v) % 12.8), z);
          q.rotation.set(t / 300 + a, a, t / 420 + a);
          q.scale.set(0.2, 0.045, 0.2);
          q.updateMatrix();
          cn.setMatrixAt(i, q.matrix);
        });
        cn.instanceMatrix.needsUpdate = true;
      });
      many(R, CY, gd, 260, (q) => {
        const a = rs() * 6.283;
        const d = 8.4 + rs() * 7;
        q.position.set(Math.cos(a) * d, -3.32 + rs() * 0.12, Math.sin(a) * d * 0.85 - 2);
        q.rotation.set((rs() - 0.5) * 0.5, 0, (rs() - 0.5) * 0.5);
        q.scale.set(0.24, 0.05, 0.24);
      });

      const bw = [
        [5, -0.12],
        [6.12, -0.02],
        [6.3, 0.02],
        [6.62, 0.16],
        [6.86, 0.4],
        [7, 0.44],
        [7.08, 0.3],
        [7, -0.5],
        [5.6, -1.3],
        [1.4, -1.6],
      ].map((p) => new T.Vector2(...p));
      put(
        R.g,
        new T.LatheGeometry(bw, 96),
        std(0x5a1a0c, { roughness: 0.12, metalness: 0.25, side: T.DoubleSide }),
        0,
        0,
        0,
      );
      const lip = put(R.g, new T.TorusGeometry(6.98, 0.09, 8, 96), gd, 0, 0.43, 0);
      lip.rotation.x = 1.571;
      const l2 = put(R.g, new T.TorusGeometry(6.28, 0.05, 8, 96), gd, 0, 0.03, 0);
      l2.rotation.x = 1.571;
      for (let i = 0; i < 8; i++) {
        const a = i * 0.785;
        put(R.g, S3, gd, Math.cos(a) * 6.58, 0.2, Math.sin(a) * 6.58, 0.2, 0.07, 0.09, 0, -a);
      }
      const num = [
        0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20,
        14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26,
      ];
      const wl = new T.Group();
      R.g.add(wl);
      const rg = new T.RingGeometry(4.75, 6.24, 111, 1);
      const uv = rg.attributes.uv;
      const rp = rg.attributes.position;
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, (i % 112) / 111, (Math.hypot(rp.getX(i), rp.getY(i)) - 4.75) / 1.49);
      }
      const ring = new T.Mesh(
        rg,
        std(0xffffff, {
          roughness: 0.18,
          metalness: 0.2,
          side: T.DoubleSide,
          map: tex(2220, 90, (c, w, h) =>
            num.forEach((k, i) => {
              c.fillStyle = k ? (i % 2 ? '#c8142a' : '#141017') : '#12924a';
              c.fillRect(i * 60, 0, 60, h);
              c.fillStyle = 'rgba(0,0,0,.35)';
              c.fillRect(i * 60, h * 0.56, 60, h * 0.44);
              c.fillStyle = '#ffd05a';
              c.fillRect(i * 60, 0, 3, h);
              c.fillRect(i * 60, h * 0.55, 60, 3);
              c.save();
              c.translate(i * 60 + 31, h * 0.3);
              c.scale(-1, 1);
              c.fillStyle = '#fff8e0';
              c.font = '700 34px Georgia,serif';
              c.textAlign = 'center';
              c.textBaseline = 'middle';
              c.fillText(k, 0, 2);
              c.restore();
            }),
          ),
        }),
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.035;
      ring.receiveShadow = true;
      wl.add(ring);
      for (let i = 0; i < 37; i++) {
        const a = i * 0.16982;
        put(wl, BX, gd, Math.cos(a) * 5.18, 0.08, Math.sin(a) * 5.18, 0.82, 0.1, 0.035, 0, -a);
      }
      put(R.g, CY, mt(0x0f5a34, 0.9), 0, -0.1, 0, 4.8, 0.22, 4.8);
      const l3 = put(R.g, new T.TorusGeometry(4.78, 0.07, 8, 80), gd, 0, 0.05, 0);
      l3.rotation.x = 1.571;
      const ball = put(R.g, S3, mt(0xffffff, 0.06, 0.1), 0, 0.4, 0, 0.2);
      const bh = halo(R, 0, 0.4, 0, 1.5, 0xffffff, 0.5);
      let spin = 0;
      R.anim((t, dt) => {
        spin += dt * 0.42;
        wl.rotation.y = spin;
        const P = 11000;
        const n = Math.floor(t / P);
        const u = (t % P) / P;
        let a;
        let d;
        let y;
        const rest = -spin + n * 2.39 + 0.085;
        if (u < 0.62) {
          const k = u / 0.62;
          a = n * 2.39 + k * k * -9 + k * 34;
          const end = n * 2.39 + 25;
          const left = end - a;
          a = -spin + 0.085 + n * 2.39 + left * 1;
          d = 6.62 - 0.18 * k * k;
          y = 0.36 - 0.1 * k;
        } else if (u < 0.72) {
          const k = (u - 0.62) / 0.1;
          a = rest;
          d = 6.44 - 1.26 * k;
          y = 0.26 + Math.abs(Math.sin(k * 9.4)) * 0.42 * (1 - k);
        } else {
          a = rest;
          d = 5.18;
          y = 0.2;
        }
        ball.position.set(Math.cos(a) * d, y, Math.sin(a) * d);
        bh.position.copy(ball.position);
      });
      put(R.g, new T.CylinderGeometry(1.5, 3.2, 2, 24), gd, 0, -2.5, 0);
      R.own = 1;
      return R;
    },
    jet: () => {
      const R = kit();
      const cr = mt(0xf3ead9, 0.42, 0.02);
      const lea = mt(0xe6d6bd, 0.45, 0.03);
      const gd = mt(0xd9a93f, 0.2, 0.95);
      const wal = std(0xffffff, {
        map: planks('#5a3420', '#4d2b19', 3, 1.5, 1),
        roughness: 0.14,
        metalness: 0.15,
      });
      const dk = mt(0x23252c, 0.5, 0.3);
      R.floor(
        std(0xffffff, {
          map: tex(
            256,
            256,
            (c, w, h) => {
              c.fillStyle = '#5b4a40';
              c.fillRect(0, 0, w, h);
              for (let i = 0; i < 5000; i++) {
                c.fillStyle = ['#6b584c', '#4d3d34', '#7a665a'][i % 3];
                c.fillRect(rs() * w, rs() * h, 2, 2);
              }
              c.strokeStyle = 'rgba(217,169,63,.5)';
              c.lineWidth = 2;
              for (let i = 0; i < 4; i++) {
                c.beginPath();
                c.moveTo(i * 64 + 32, 0);
                c.lineTo(i * 64 + 64, 32);
                c.lineTo(i * 64 + 32, 64);
                c.lineTo(i * 64, 32);
                c.closePath();
                c.stroke();
              }
            },
            7,
            9,
          ),
          roughness: 1,
          metalness: 0,
        }),
      );

      const hz = [];
      for (let z = -10.8; z < 26; z += 5.2) {
        hz.push(z);
      }
      for (const s of [-1, 1]) {
        const lo = new T.CylinderGeometry(
          15.4,
          15.4,
          42,
          40,
          1,
          true,
          s > 0 ? Math.PI * 0.5 - 0.02 : Math.PI * 1.5 - 1.18,
          1.2,
        );
        const hu = R.add(
          lo,
          std(0xf3ead9, { side: T.BackSide, roughness: 0.5, metalness: 0.02 }),
          0,
          -0.2,
          8,
        );
        hu.rotation.x = 0;
        hu.geometry.rotateX(Math.PI / 2);
        hu.visible = false;
      }
      for (const s of [-1, 1]) {
        const sh = new T.Shape();
        sh.moveTo(-13.4, -3.4);
        sh.lineTo(26, -3.4);
        sh.lineTo(26, 6.4);
        sh.lineTo(-13.4, 6.4);
        for (const z of hz) {
          const h = new T.Path();
          h.absellipse(z, 1.6, 1.65, 2.2, 0, 6.283, false, 0);
          sh.holes.push(h);
        }
        const g = new T.ExtrudeGeometry(sh, {
          depth: 0.7,
          bevelEnabled: true,
          bevelSize: 0.12,
          bevelThickness: 0.12,
          bevelSegments: 3,
          curveSegments: 26,
        });
        const a = put(R.g, g, cr, s * 15.6 + (s > 0 ? 0 : -0.7), 0, 0, 1, 1, 1, 0, -Math.PI / 2);
        a.position.set(s > 0 ? 16.3 : -15.6, 0, 0);
        a.scale.z = 1;
        for (const z of hz) {
          put(
            R.g,
            new T.TorusGeometry(1, 0.075, 8, 40),
            gd,
            s * 15.5,
            1.6,
            z,
            1.72,
            2.27,
            1,
            0,
            Math.PI / 2,
          );
        }
        R.box(0.8, 0.16, 40, gd, s * 15.35, -0.9, 7);
        R.box(0.9, 2.4, 40, wal, s * 15.4, -2.2, 7);
        const cv = R.box(4.4, 0.3, 40, cr, s * 14, 7.5, 7);
        cv.rotation.z = s * -0.72;
        R.box(0.12, 0.12, 40, R.light({ color: 0xffe2b0 }, 0.9), s * 15.2, 6.35, 7);
        for (let z = -10; z < 20; z += 5) {
          halo(R, s * 14.9, 6.3, z, 6, 0xffd09a, 0.28);
        }
      }
      R.ceil(cr, 8.4);
      for (let i = 0; i < 5; i++) {
        const a = R.add(
          new T.PlaneGeometry(9, 0.16),
          R.light({ color: 0xfff0d8 }, 0.9),
          0,
          8.33,
          -9 + i * 4,
          R.top,
        );
        a.rotation.x = Math.PI / 2;
      }

      R.box(33, 12.4, 0.5, wal, 0, 2.6, -13.7);
      R.box(33, 0.2, 0.6, gd, 0, 7, -13.4);
      R.box(11.6, 4.4, 0.3, dk, 0, 4.4, -13.3);
      R.add(
        new T.PlaneGeometry(11, 3.9),
        R.light(
          {
            map: tex(1100, 390, (c, w, h) => {
              c.fillStyle = '#071a33';
              c.fillRect(0, 0, w, h);
              c.strokeStyle = 'rgba(90,160,230,.22)';
              for (let x = 0; x < w; x += 55) {
                c.beginPath();
                c.moveTo(x, 0);
                c.lineTo(x, h);
                c.stroke();
              }
              for (let y = 0; y < h; y += 55) {
                c.beginPath();
                c.moveTo(0, y);
                c.lineTo(w, y);
                c.stroke();
              }
              c.fillStyle = '#1f5a7a';
              for (const [x, y, q] of [
                [190, 150, 90],
                [260, 290, 60],
                [560, 130, 85],
                [610, 260, 70],
                [840, 150, 120],
                [930, 310, 45],
              ]) {
                c.beginPath();
                for (let k = 0; k < 14; k++) {
                  const a = k * 0.449;
                  const d = q * (0.6 + rs() * 0.55);
                  c.lineTo(x + Math.cos(a) * d * 1.3, y + Math.sin(a) * d * 0.8);
                }
                c.fill();
              }
              c.strokeStyle = '#ffd05a';
              c.lineWidth = 5;
              c.setLineDash([16, 10]);
              c.beginPath();
              c.moveTo(200, 190);
              c.quadraticCurveTo(480, 20, 820, 170);
              c.stroke();
              c.setLineDash([]);
              for (const [x, y, s] of [
                [200, 190, 'HOME'],
                [820, 170, 'SOMEWHERE WARMER'],
              ]) {
                c.fillStyle = '#ffd05a';
                c.beginPath();
                c.arc(x, y, 10, 0, 7);
                c.fill();
                c.font = '700 24px sans-serif';
                c.fillText(s, x - 30, y + 38);
              }
              c.fillStyle = '#9fd0ff';
              c.font = '600 26px sans-serif';
              c.fillText('41,000 FT    587 MPH    SNACKS: UNLIMITED', 36, h - 24);
            }),
          },
          0.9,
        ),
        0,
        4.4,
        -13.1,
      );
      const pn = put(R.g, CO3, R.light({ color: 0xffffff }, 0.95), 0, 0, -12.95, 0.14, 0.5, 0.05);
      R.anim((t) => {
        const k = (t / 16000) % 1;
        const x = lerp3(lerp3(-3.5, -0.7, k), lerp3(-0.7, 2.7, k), k);
        const y = lerp3(lerp3(0.05, 1.75, k), lerp3(1.75, 0.25, k), k);
        pn.position.set(x, 4.4 + y, -12.95);
        pn.rotation.z = -1.25 - k * 0.7;
      });
      halo(R, 0, 4.4, -12.6, 17, 0x4a9aff, 0.22);
      R.box(12, 3, 1.8, wal, 0, -1.9, -12);
      R.box(12.4, 0.22, 2.2, mt(0x1c1a1c, 0.08, 0.3), 0, -0.3, -12);
      R.box(12, 0.08, 0.1, R.light({ color: 0xffd08a }, 0.95), 0, -0.5, -10.98);
      halo(R, 0, -1, -10.6, 14, 0xffb860, 0.3);
      for (let k = 0; k < 2; k++) {
        R.box(
          11,
          0.1,
          0.8,
          std(0xcfeaf4, { transparent: true, opacity: 0.4, roughness: 0.05 }),
          0,
          0.35 + k * 1,
          -13,
        );
        for (let i = 0; i < 18; i++) {
          const m = [0xc9782a, 0x3f8f5a, 0xe8d8a0, 0xb03a4a, 0xeaf4f8][(i + k * 2) % 5];
          put(
            R.g,
            CY,
            std(m, { transparent: true, opacity: 0.85, roughness: 0.05, metalness: 0.1 }),
            -5.1 + i * 0.6,
            0.78 + k,
            -13,
            0.14,
            0.75,
            0.14,
          );
          put(R.g, CY, gd, -5.1 + i * 0.6, 1.24 + k, -13, 0.06, 0.22, 0.06);
        }
      }
      halo(R, 0, 1.2, -12.8, 13, 0xffd8a0, 0.3);
      const sk = tex(512, 256, (c, w, h) => {
        const G = c.createLinearGradient(0, 0, 0, h);
        G.addColorStop(0, '#1f6fc4');
        G.addColorStop(0.55, '#8fd0f4');
        G.addColorStop(0.7, '#fff0d0');
        G.addColorStop(1, '#e8f4fb');
        c.fillStyle = G;
        c.fillRect(0, 0, w, h);
        for (let i = 0; i < 26; i++) {
          const x = rs() * w;
          const y = h * (0.62 + rs() * 0.36);
          for (const o of [-w, 0, w]) {
            c.fillStyle = 'rgba(255,255,255,.9)';
            for (let k = 0; k < 6; k++) {
              c.beginPath();
              c.ellipse(x + o + k * 14, y + Math.sin(k * 1.9) * 6, 24, 13, 0, 0, 7);
              c.fill();
            }
          }
        }
      });
      sk.repeat.set(0.34, 1);
      const sm = R.light({ map: sk }, 0.85);
      R.anim((t) => (sk.offset.x = t / 15000));
      for (const x of [-13.6, -9.4, 9.4, 13.6]) {
        const a = R.add(new T.CircleGeometry(1, 44), sm, x, 2.9, -13.38);
        a.scale.set(1.55, 2.25, 1);
        put(R.g, new T.TorusGeometry(1, 0.09, 10, 48), cr, x, 2.9, -13.34, 1.75, 2.45, 2.4);
        put(R.g, new T.TorusGeometry(1, 0.035, 8, 48), gd, x, 2.9, -13.2, 1.58, 2.28, 2);
        halo(R, x, 2.9, -12.9, 7, 0xbfe4ff, 0.3);
      }

      critter(R, -3.6, 0.55, -12.6, 1, 0x1c2030, {
        beak: 1,
        wing: 1,
        bow: 0xd9a93f,
        bob: 5,
        belly: 0xffffff,
      });
      critter(R, 3.7, 0.55, -12.6, 1, 0x1c2030, {
        beak: 1,
        wing: 1,
        bow: 0xc2263a,
        bob: 7,
        ry: -0.3,
        belly: 0xffffff,
      });

      const seat = (x, z, ry) => {
        const g = new T.Group();
        g.position.set(x, -3.4, z);
        g.rotation.y = ry;
        R.g.add(g);
        put(g, BX, lea, 0, 0.95, 0.1, 2, 0.7, 2);
        put(g, BX, lea, 0, 2.2, -0.85, 1.9, 2.7, 0.6, -0.2);
        put(g, S3, lea, 0, 3.55, -1.1, 0.8, 0.4, 0.35);
        for (const e of [-1, 1]) {
          put(g, BX, lea, e * 1.12, 1.35, 0.1, 0.42, 1.1, 2);
          put(g, BX, wal, e * 1.12, 1.94, 0.15, 0.44, 0.08, 1.7);
        }
        put(g, BX, lea, 0, 0.8, 1.6, 1.8, 0.45, 1.3, 0.2);
        put(g, CY, gd, 0, 0.3, 0, 0.5, 0.6, 0.5);
        put(g, BX, gd, 0, 1.75, -0.5, 0.06, 1.6, 0.04, -0.2);
      };
      for (const [x, z, a] of [
        [-12.4, -8.4, 0.75],
        [-13, -4, 1.2],
        [12.6, -4, -1.2],
      ]) {
        seat(x, z, a);
      }
      const pi = new T.Group();
      pi.position.set(10.8, -3.4, -9.4);
      pi.rotation.y = -0.6;
      R.g.add(pi);
      const pb = mt(0x0e0f12, 0.06, 0.3);
      const ps = new T.Shape();
      ps.moveTo(-2, 1.6);
      ps.lineTo(2, 1.6);
      ps.lineTo(2, -0.2);
      ps.quadraticCurveTo(1.7, -1.4, 0.5, -1.6);
      ps.quadraticCurveTo(-0.4, -1.8, -0.8, -2.8);
      ps.quadraticCurveTo(-1.6, -3.2, -2, -2.4);
      const pg = new T.ExtrudeGeometry(ps, { depth: 0.6, bevelEnabled: false, curveSegments: 14 });
      put(pi, pg, pb, 0, 2.3, 0, 1, 1, 1, -Math.PI / 2, 0, Math.PI);
      const ld = put(
        pi,
        new T.ShapeGeometry(ps),
        std(0x0e0f12, { side: T.DoubleSide, roughness: 0.06, metalness: 0.3 }),
        2,
        2.95,
        0,
        1,
        1,
        1,
        -Math.PI / 2 + 0.02,
        -0.75,
        Math.PI,
      );
      ld.position.set(1.6, 3.6, 0);
      put(pi, BX, mt(0xfafafa, 0.2), 0, 2.5, -1.75, 3.7, 0.12, 0.5);
      for (let i = 0; i < 18; i++) {
        if (i % 7 !== 2 && i % 7 !== 6) {
          put(pi, BX, pb, -1.7 + i * 0.2, 2.6, -1.65, 0.09, 0.1, 0.3);
        }
      }
      for (const [x, z] of [
        [-1.6, -1.2],
        [1.6, -1.2],
        [-1.2, 2.2],
      ]) {
        put(pi, CY, pb, x, 1.15, z, 0.14, 2.3, 0.14);
      }
      for (const x of [-7.2, 7.2]) {
        put(R.g, CY, mt(0xffffff, 0.2), x, 0.15, -11.9, 0.3, 0.7, 0.3);
        for (let i = 0; i < 7; i++) {
          const a = i * 0.9;
          put(
            R.g,
            S3,
            mt(0xf4b0d8, 0.6),
            x + Math.cos(a) * 0.45,
            1 + i * 0.16,
            -11.9 + Math.sin(a) * 0.35,
            0.2,
            0.14,
            0.2,
          );
        }
      }

      R.sky([
        [0, '#1a5fae'],
        [0.35, '#4fa3e0'],
        [0.49, '#cfeaf8'],
        [0.53, '#ffe9c4'],
        [1, '#e8f4fb'],
      ]);
      const cl = mt(0xffffff, 1, 0, { emissive: 0x8fb0c8, emissiveIntensity: 0.25 });
      const cm = new T.InstancedMesh(S3, cl, 260);
      const q = new T.Object3D();
      const K = [];
      for (let i = 0; i < 260; i++) {
        K.push([
          (rs() < 0.5 ? -1 : 1) * (27 + rs() * 60),
          -14 - rs() * 8,
          rs() * 170,
          5 + rs() * 10,
          2 + rs() * 3,
        ]);
      }
      cm.frustumCulled = false;
      R.g.add(cm);
      R.anim((t) => {
        K.forEach(([x, y, z, s, h], i) => {
          q.position.set(x, y, ((z + t / 70) % 170) - 90);
          q.scale.set(s, h, s * 1.2);
          q.updateMatrix();
          cm.setMatrixAt(i, q.matrix);
        });
        cm.instanceMatrix.needsUpdate = true;
      });
      const pl = new T.Group();
      const pw = mt(0xf4f6f8, 0.3, 0.1);
      put(pl, S3, pw, 0, 0, 0, 0.8, 0.8, 4.4);
      put(pl, BX, pw, 0, -0.1, 0.2, 9, 0.12, 1.3);
      put(pl, BX, mt(0xd0342c, 0.4), 0, 1, -3.7, 0.12, 1.8, 0.9);
      R.g.add(pl);
      R.anim((t) => pl.position.set(-34, 5 + Math.sin(t / 1600), -6 + Math.sin(t / 5200) * 9));
      const tb = std(0xffffff, {
        map: planks('#5a3018', '#4a2612', 5, 1.4, 1.4),
        roughness: 0.08,
        metalness: 0.15,
      });
      put(R.g, CY, tb, 0, -0.2, 0, 8, 0.36, 5.7);
      const ed = put(R.g, new T.TorusGeometry(1, 0.02, 10, 90), gd, 0, -0.2, 0, 8.02, 5.72, 6);
      ed.rotation.x = Math.PI / 2;
      put(R.g, new T.CylinderGeometry(0.9, 2.2, 3.1, 24), gd, 0, -1.9, 0);
      R.own = 1;
      return R;
    },
    dump: () => {
      const R = kit();
      ground(
        R,
        std(0xffffff, {
          map: tex(
            512,
            512,
            (c, w, h) => {
              c.fillStyle = '#4a3d2e';
              c.fillRect(0, 0, w, h);
              for (let i = 0; i < 1500; i++) {
                c.fillStyle = ['#3a2f22', '#5c4c39', '#6b6252', '#2f2a24', '#7a6a50'][i % 5];
                c.globalAlpha = 0.5;
                c.fillRect(rs() * w, rs() * h, 3 + rs() * 16, 2 + rs() * 7);
              }
              c.globalAlpha = 1;
            },
            11,
            11,
          ),
          roughness: 1,
          metalness: 0,
        }),
      );
      R.sky([
        [0, '#1a100c'],
        [0.3, '#3a2014'],
        [0.44, '#7a3f1c'],
        [0.51, '#d07a2a'],
        [0.54, '#e89a3a'],
        [1, '#1a1410'],
      ]);

      const st = mt(0x2a2320, 1);
      [];
      for (const [x, z, h, w] of [
        [-30, -70, 30, 3],
        [-22, -76, 38, 3.4],
        [-10, -74, 26, 2.6],
        [14, -72, 34, 3.2],
        [27, -78, 42, 3.8],
        [40, -70, 28, 3],
      ]) {
        put(R.g, new T.CylinderGeometry(0.62, 1, 1, 18), st, x, -4 + h / 2, z, w, h, w);
        for (const k of [0.9, 0.78]) {
          put(
            R.g,
            new T.CylinderGeometry(1.02, 1.04, 1, 18),
            mt(0x8a2a1a, 1),
            x,
            -4 + h * k,
            z,
            w * 0.68,
            h * 0.05,
            w * 0.68,
          );
        }
        bulb(R, x, h - 3.4, z, 0.35, 0xff3a2a, 14, 0.8);
        for (let i = 0; i < 7; i++) {
          const s = new T.Sprite(
            new T.SpriteMaterial({
              map: softT,
              color: 0x9a6a4a,
              transparent: true,
              opacity: 0.4,
              depthWrite: false,
              fog: false,
            }),
          );
          R.g.add(s);
          R.anim((t) => {
            const k = (t / 15000 + i / 7 + x * 0.03) % 1;
            s.position.set(x + k * 26, h - 3 + k * 13, z);
            s.scale.setScalar(5 + k * 22);
            s.material.opacity = 0.5 * (1 - k);
          });
        }
      }
      put(R.g, BX, st, 2, 1, -80, 120, 12, 3);
      for (let i = 0; i < 40; i++) {
        put(
          R.g,
          BX,
          R.light({ color: 0xffb04a }, 0.7),
          -46 + i * 2.4,
          -1 + ((i * 7) % 5) * 1.4,
          -78,
          0.5,
          0.5,
          0.1,
        );
      }
      for (const x of [-46, -4, 50]) {
        for (const e of [-1, 1]) {
          put(R.g, BX, st, x + e * 1.6, 10, -60, 0.3, 28, 0.3, 0, 0, e * 0.1);
          put(R.g, BX, st, x, 17 + e * 3, -60, 10, 0.3, 0.3);
        }
      }
      const pd = ground(R, R.light({ color: 0x6dff3a }, 0.8), -3.36, 1);
      pd.position.set(-13.5, -3.3, -9);
      pd.scale.set(3.6, 2.2, 1);
      halo(R, -13.5, -2.2, -9, 13, 0x7aff3a, 0.55);
      put(R.g, CY, mt(0x5a5f60, 0.6, 0.5), -16.6, -1.4, -10, 1.1, 4, 1.1, 0, 0, 1.3);
      for (let i = 0; i < 7; i++) {
        const b = put(R.g, S3, R.light({ color: 0xa8ff6a }, 0.9), 0, 0, 0, 0.2);
        R.anim((t) => {
          const k = (t / 1900 + i / 7) % 1;
          b.position.set(
            -13.5 + Math.sin(i * 2.4) * 2.4,
            -3.3 + k * 0.3,
            -9 + Math.cos(i * 2.4) * 1.3,
          );
          b.scale.setScalar(0.08 + k * 0.3);
        });
      }
      const heap = [];
      for (let i = 0; i < 20; i++) {
        const a = 1.7 + rs() * 2.9;
        const d = 20 + rs() * 18;
        heap.push([Math.sin(a) * d, Math.cos(a) * d, 5 + rs() * 6, 3 + rs() * 7]);
      }
      for (const s of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
          heap.push([s * (17 + rs() * 6), -8 + i * 7, 4 + rs() * 3, 3 + rs() * 4]);
        }
      }
      many(
        R,
        new T.IcosahedronGeometry(1, 2),
        mt(0x54483a, 1, 0, { flatShading: true }),
        heap.length,
        (q, i) => {
          const h = heap[i];
          q.position.set(h[0], -3.8, h[1]);
          q.scale.set(h[2], h[3], h[2] * 0.9);
          q.rotation.y = rs() * 6;
        },
      );
      const on = () => {
        const h = heap[Math.floor(rs() * heap.length)];
        const a = rs() * 6.283;
        const u = rs() * 0.98;
        const y = Math.sqrt(1 - u * u);
        return [
          h[0] + Math.cos(a) * u * h[2],
          -3.75 + y * h[3],
          h[1] + Math.sin(a) * u * h[2] * 0.9,
        ];
      };
      many(
        R,
        BX,
        mt(0xffffff, 0.9),
        520,
        (q) => {
          q.position.set(...on());
          q.scale.set(0.3 + rs() * 1, 0.2 + rs() * 0.7, 0.3 + rs() * 0.9);
          q.rotation.set(rs() * 3, rs() * 3, rs() * 3);
        },
        [0x8a6a45, 0xa58255, 0x6f7680, 0xb23a30, 0x3f6d8f, 0xd8d2c4, 0x4d7a4a, 0xc9a13a],
      );
      many(
        R,
        CY,
        mt(0xffffff, 0.4, 0.5),
        190,
        (q) => {
          q.position.set(...on());
          q.scale.set(0.14 + rs() * 0.2, 0.4 + rs() * 0.7, 0.14 + rs() * 0.2);
          q.rotation.set(rs() * 3, rs() * 3, rs() * 3);
        },
        [0x8f979f, 0x5a8f5a, 0xb0452f, 0xcfd4d8],
      );
      const bag = mt(0x17181c, 0.28, 0.1);
      many(R, new T.IcosahedronGeometry(1, 1), bag, 70, (q) => {
        const a = rs() * 6.283;
        const d = 10.4 + rs() * 6;
        q.position.set(Math.cos(a) * d, -2.9 + rs() * 0.5, Math.sin(a) * d - 1.5);
        const s = 0.7 + rs() * 0.7;
        q.scale.set(s, s * 0.85, s);
        q.rotation.y = rs() * 6;
      });
      many(R, new T.TorusGeometry(0.8, 0.32, 10, 22), mt(0x1d1f23, 0.9), 24, (q) => {
        const a = rs() * 6.283;
        const d = 10.5 + rs() * 7;
        q.position.set(Math.cos(a) * d, -3.1 + rs() * 0.7, Math.sin(a) * d - 1.5);
        q.rotation.set(Math.PI / 2 + (rs() - 0.5) * 0.7, 0, rs());
      });

      const so = mt(0x6d7a4a, 1);
      const bx = (w, h, d, m, x, y, z, ry = 0, rz = 0) =>
        put(R.g, BX, m, x, y, z, w, h, d, 0, ry, rz);
      bx(5, 1, 2, so, -10.8, -2.6, -8.4, 0.55);
      bx(5, 1.7, 0.6, so, -11.3, -1.6, -9.2, 0.55);
      const tv = new T.Group();
      tv.position.set(10.6, -2.2, -8.2);
      tv.rotation.set(0.05, -0.6, 0.12);
      R.g.add(tv);
      put(tv, BX, mt(0x4a3626, 0.7), 0, 0, 0, 2.9, 2.2, 1.6);
      put(tv, BX, mt(0x2b3a3a, 0.12, 0.3), -0.3, 0.05, 0.82, 1.9, 1.6, 0.06);
      put(tv, CY, mt(0xaaaaaa, 0.3, 0.8), -0.3, 1.7, 0, 0.03, 1.6, 0.03, 0, 0, 0.5);
      put(tv, CY, mt(0xaaaaaa, 0.3, 0.8), 0.4, 1.7, 0, 0.03, 1.6, 0.03, 0, 0, -0.5);

      drift(
        R,
        170,
        0xffa347,
        0.13,
        () => [(rs() - 0.5) * 10, rs() * 12, (rs() - 0.5) * 10],
        (p, i, t, dt, n) => {
          p[i + 1] += dt * (1.5 + (n % 5) * 0.5);
          p[i] += Math.sin(t / 500 + n) * dt * 0.9;
          if (p[i + 1] > 13) {
            p[i + 1] = -0.2;
            const a = rs() * 6.283;
            p[i] = Math.cos(a) * 5.7;
            p[i + 2] = Math.sin(a) * 5.7;
          }
        },
        0.95,
      );

      const gu = [];
      for (let i = 0; i < 6; i++) {
        const g = new T.Group();
        const w = mt(0xe8e8e8, 0.9, 0, { side: T.DoubleSide });
        const l = put(g, BX, w, -0.55, 0, 0, 1.1, 0.05, 0.35);
        const k = put(g, BX, w, 0.55, 0, 0, 1.1, 0.05, 0.35);
        put(g, S3, w, 0, 0, 0, 0.16, 0.14, 0.42);
        R.g.add(g);
        gu.push([g, l, k, i]);
      }
      R.anim((t) =>
        gu.forEach(([g, l, k, i]) => {
          const a = t / 3800 + i * 1.05;
          const d = 14 + i * 2.2;
          g.position.set(Math.cos(a) * d, 8 + (i % 3) * 1.6, -15 + Math.sin(a) * d * 0.5);
          g.rotation.y = -a;
          const f = Math.sin(t / 170 + i) * 0.5;
          l.rotation.z = -f;
          k.rotation.z = f;
        }),
      );
      put(R.g, CY, mt(0x7a6a52, 0.9), -7.6, -0.2, -11.6, 0.12, 6.4, 0.12);
      put(
        R.g,
        new T.PlaneGeometry(4.6, 2),
        std(0xffffff, {
          map: words(460, 200, (c, w, h) => {
            c.fillStyle = '#d9b23a';
            c.fillRect(0, 0, w, h);
            c.fillStyle = 'rgba(90,60,30,.35)';
            for (let i = 0; i < 60; i++) {
              c.fillRect(rs() * w, rs() * h, rs() * 26, rs() * 8);
            }
            c.fillStyle = '#1c1812';
            c.font = '700 58px sans-serif';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText('CITY DUMP', w / 2, h * 0.36);
            c.font = '600 34px sans-serif';
            c.fillText('NO LOANS', w / 2, h * 0.74);
          }),
          roughness: 0.9,
          metalness: 0,
          side: T.DoubleSide,
        }),
        -7.6,
        2.7,
        -11.5,
        1,
        1,
        1,
        0,
        0.2,
        -0.09,
      );

      const ru = std(0xffffff, {
        map: tex(
          512,
          256,
          (c, w, h) => {
            c.fillStyle = '#6d655c';
            c.fillRect(0, 0, w, h);
            for (let i = 0; i < 260; i++) {
              c.fillStyle = ['#8a4a22', '#5a3018', '#9a6236', '#4d4a47'][i % 4];
              c.globalAlpha = 0.35;
              c.beginPath();
              c.ellipse(rs() * w, rs() * h, 5 + rs() * 34, 4 + rs() * 26, 0, 0, 7);
              c.fill();
            }
            c.globalAlpha = 1;
            for (let y = 22; y < h; y += 58) {
              c.fillStyle = 'rgba(0,0,0,.4)';
              c.fillRect(0, y, w, 7);
              c.fillStyle = 'rgba(255,240,220,.22)';
              c.fillRect(0, y - 5, w, 5);
            }
          },
          3,
          1,
        ),
        roughness: 0.7,
        metalness: 0.45,
        side: T.DoubleSide,
      });
      put(R.g, new T.CylinderGeometry(6.35, 5.7, 3.35, 56, 1, true), ru, 0, -1.72, 0);
      const rm = put(R.g, new T.TorusGeometry(6.35, 0.15, 8, 64), ru, 0, -0.05, 0);
      rm.rotation.x = Math.PI / 2;
      const em = R.add(
        new T.CircleGeometry(6.25, 48),
        R.light({ color: 0xff6a1a }, 0.9),
        0,
        -0.55,
        0,
      );
      em.rotation.x = -Math.PI / 2;
      R.anim((t) => em.scale.setScalar(0.985 + 0.012 * Math.sin(t / 140)));
      for (let i = 0; i < 11; i++) {
        const x = (i - 5) * 1.12;
        const l = 2 * Math.sqrt(Math.max(0.1, 39 - x * x));
        put(R.g, CY, mt(0x3b3835, 0.6, 0.7), x, -0.09, 0, 0.075, l, 0.075, Math.PI / 2);
      }
      const fl = [];
      for (let i = 0; i < 54; i++) {
        const a = (i / 54) * 6.283 + rs() * 0.1;
        const front = Math.sin(a) > 0.35;
        const m = R.light(
          { color: [0xffb62e, 0xff7a1a, 0xffde7a][i % 3], transparent: true, opacity: 0.9 },
          0.95,
        );
        const h = front ? 0.55 : 1.1 + rs() * 1.1;
        const c = put(
          R.g,
          CO3,
          m,
          Math.cos(a) * (5.75 + rs() * 0.35),
          h / 2 - 0.25,
          Math.sin(a) * (5.75 + rs() * 0.35),
          0.34,
          h,
          0.34,
        );
        c.castShadow = false;
        fl.push([c, h, i]);
      }
      R.anim((t) =>
        fl.forEach(([c, h, i]) => {
          const k = 0.72 + 0.34 * Math.sin(t / 120 + i * 1.7) + 0.16 * Math.sin(t / 53 + i * 3);
          c.scale.y = h * k;
          c.position.y = (h * k) / 2 - 0.25;
        }),
      );

      const wl = std(0xffffff, {
        roughness: 1,
        metalness: 0,
        map: tex(1100, 420, (c, w, h) => {
          c.fillStyle = '#6d675f';
          c.fillRect(0, 0, w, h);
          for (let i = 0; i < 900; i++) {
            c.fillStyle = `rgba(${rs() < 0.5 ? '30,26,22' : '150,142,130'},.12)`;
            c.fillRect(rs() * w, rs() * h, rs() * 40, rs() * 14);
          }
          c.strokeStyle = 'rgba(20,18,16,.6)';
          c.lineWidth = 3;
          for (let i = 0; i < 5; i++) {
            let x = rs() * w;
            let y = 0;
            c.beginPath();
            c.moveTo(x, y);
            while (y < h) {
              x += (rs() - 0.5) * 50;
              y += 26;
              c.lineTo(x, y);
            }
            c.stroke();
          }
          const g = (s, x, y, z, f, o, a) => {
            c.save();
            c.translate(x, y);
            c.rotate(a);
            c.font = `900 ${z}px Impact,"Arial Black",sans-serif`;
            c.textAlign = 'center';
            c.lineWidth = z * 0.16;
            c.lineJoin = 'round';
            c.strokeStyle = o;
            c.strokeText(s, 0, 0);
            c.fillStyle = f;
            c.fillText(s, 0, 0);
            c.restore();
          };
          g('BUY', 235, 215, 170, '#ff4fa3', '#1b1030', -0.08);
          g('LOW', 800, 225, 170, '#ff4fa3', '#1b1030', 0.05);
          g('sell high?', 330, 340, 66, '#5af0d0', '#122a2a', -0.05);
          g('$', 1010, 130, 120, '#ffe14a', '#3a2a00', 0.15);
        }),
      });
      put(
        R.g,
        BX,
        [wl, wl, mt(0x5a544c, 1), wl, wl, wl],
        0.6,
        -0.7,
        -12.6,
        12.5,
        5.2,
        0.7,
        0,
        0.03,
      );
      const cr = mt(0xd9962a, 0.6, 0.3);
      const ck = mt(0x35322e, 0.7, 0.4);
      const cg = new T.Group();
      cg.position.set(15, -4, -27);
      R.g.add(cg);
      for (const x of [-1, 1]) {
        for (const z of [-1, 1]) {
          put(cg, BX, cr, x, 12, z, 0.28, 25, 0.28);
        }
      }
      for (let i = 0; i < 9; i++) {
        put(cg, BX, cr, 0, 1 + i * 2.7, 1, 0.16, 3.3, 0.16, 0, 0, i % 2 ? 0.72 : -0.72);
        put(cg, BX, cr, 1, 1 + i * 2.7, 0, 0.16, 3.3, 0.16, i % 2 ? 0.72 : -0.72);
      }
      put(cg, BX, cr, -4.5, 24.5, 0, 24, 0.9, 1.2);
      put(cg, BX, ck, 6.8, 23.6, 0, 3, 2.4, 2);
      put(cg, BX, ck, 0, 22.6, 1.4, 2.2, 2, 1.8);
      bulb(R, -1.2, 21, -27, 0.24, 0xff3a2a, 12, 0.7);
      const sw = new T.Group();
      sw.position.set(1.8, 20.5, -26.6);
      R.g.add(sw);
      put(sw, CY, ck, 0, -4.4, 0, 0.06, 8.8, 0.06);
      put(sw, CY, ck, 0, -9, 0, 1.5, 0.55, 1.5);
      const cw = auto(R, 0x7a4a8a, sw);
      cw.position.set(0, -11.3, 0);
      cw.rotation.set(0.12, 0.7, 0.1);
      cw.scale.setScalar(1.25);
      R.anim((t) => {
        sw.rotation.z = Math.sin(t / 1700) * 0.09;
        sw.rotation.x = Math.cos(t / 2300) * 0.05;
      });
      const tk = new T.Group();
      const gn = mt(0x3f7a4a, 0.6, 0.2);
      const dk2 = mt(0x1c1f20, 0.8);
      tk.position.set(13.6, -3.4, -13.8);
      tk.rotation.y = -0.62;
      R.g.add(tk);
      put(tk, BX, gn, 0, 2.9, -3, 3.4, 3.9, 6);
      put(tk, BX, mt(0x336840, 0.6, 0.2), 0, 3.1, -6.3, 3.2, 3, 1, 0.3);
      put(tk, BX, mt(0xe9e4d2, 0.5, 0.1), 0, 2.2, 1.4, 3.2, 2.9, 2.2);
      put(tk, BX, mt(0x26343c, 0.1, 0.4), 0, 2.9, 2.52, 2.8, 1.1, 0.08);
      for (const x of [-1.5, 1.5]) {
        for (const z of [-4.6, -2.4, 1.4]) {
          put(tk, CY, dk2, x, 0.75, z, 0.8, 0.5, 0.8, 0, 0, 1.571);
        }
      }
      for (const x of [-1.1, 1.1]) {
        put(tk, S3, R.light({ color: 0xfff0c0 }, 0.9), x, 1.4, 2.6, 0.3);
        halo(R, x, 1.4, 2.9, 4.4, 0xffe2a0, 0.6, tk);
      }
      for (let i = 0; i < 4; i++) {
        put(
          tk,
          BX,
          mt([0xc9a13a, 0x8a6a45, 0xd8d2c4, 0x3f6d8f][i], 0.9),
          -1 + i * 0.7,
          5.1,
          -3 + rs() * 2,
          0.8,
          0.8,
          0.8,
          rs(),
          rs(),
          rs(),
        );
      }
      const eyes = R.light({ color: 0xffe08a }, 0.95);
      const rat = mt(0x5b5450, 0.9);
      for (const [x, y, z, a] of [
        [-6.2, 2.05, -12.3, 0.2],
        [5.6, 2.05, -12.4, -0.3],
        [2.6, 2.05, -12.4, 0.1],
        [-11.9, -1.1, -8.8, 0.6],
      ]) {
        const g = new T.Group();
        g.position.set(x, y, z);
        g.rotation.y = a;
        R.g.add(g);
        put(g, S3, rat, 0, 0.25, -0.2, 0.3, 0.27, 0.5);
        put(g, CO3, rat, 0, 0.32, 0.42, 0.2, 0.5, 0.2, 1.57);
        for (const e of [-1, 1]) {
          put(g, S3, rat, e * 0.17, 0.56, 0.12, 0.13, 0.13, 0.05);
          put(g, S3, eyes, e * 0.1, 0.42, 0.42, 0.045);
        }
        put(g, CY, mt(0xc98f8a, 0.7), 0, 0.12, -0.95, 0.03, 0.9, 0.03, 1.5);
        R.anim((t) => {
          const k = Math.sin(t / 700 + x * 3);
          g.position.y = y + (k > 0.9 ? 0.12 : 0);
          g.rotation.y = a + k * 0.25;
        });
      }
      strand(R, [-15, 6.2, -11], [14.5, 7, -11.5], 2.2, 20, [0xffc46a, 0xffd99a], 0.15);
      halo(R, -27, 31, -88, 34, 0xd8dcff, 0.5);
      put(R.g, S3, R.light({ color: 0xe9ecff }, 0.8), -27, 31, -88, 3.6);
      for (const [x, z] of [
        [-13.2, -5.4],
        [13.2, -6.4],
      ]) {
        put(R.g, CY, mt(0x5d4030, 0.7, 0.5), x, -2.2, z, 0.95, 2.4, 0.95);
        for (let i = 0; i < 5; i++) {
          const f = put(
            R.g,
            CO3,
            R.light({ color: [0xffb62e, 0xff7a1a, 0xffde7a][i % 3] }, 0.95),
            x + (rs() - 0.5) * 0.9,
            -0.4,
            z + (rs() - 0.5) * 0.9,
            0.3,
            1.4,
            0.3,
          );
          f.castShadow = false;
          R.anim((t) => (f.scale.y = 1.2 + 0.5 * Math.sin(t / 110 + i * 2 + x)));
        }
        halo(R, x, 0.2, z, 6.5, 0xff8a30, 0.6);
      }
      for (let i = 0; i < 12; i++) {
        const s = new T.Sprite(
          new T.SpriteMaterial({
            map: softT,
            color: 0x6a5c54,
            transparent: true,
            opacity: 0.3,
            depthWrite: false,
            fog: false,
          }),
        );
        R.g.add(s);
        const x = [-20, 22, -30, 34][i % 4];
        R.anim((t) => {
          const k = (t / 9000 + i / 12) % 1;
          s.position.set(x + k * 7, 2 + k * 24, -34);
          s.scale.setScalar(5 + k * 15);
          s.material.opacity = 0.34 * Math.sin(k * Math.PI);
        });
      }
      R.fireAt = [0, 2.6, -1];
      R.own = 1;
      return R;
    },
    garage: () => {
      const R = kit();
      const wall = std(0xffffff, {
        roughness: 1,
        metalness: 0,
        map: tex(1024, 512, (c, w, h) => {
          const G = c.createLinearGradient(0, 0, 0, h);
          G.addColorStop(0, '#6b655a');
          G.addColorStop(0.35, '#a89f8d');
          G.addColorStop(1, '#7d7566');
          c.fillStyle = G;
          c.fillRect(0, 0, w, h);
          for (let x = 0; x < w; x += 128) {
            c.fillStyle = 'rgba(60,54,46,.35)';
            c.fillRect(x, 0, 3, h);
            for (let y = 30; y < h; y += 60) {
              c.fillStyle = 'rgba(70,64,56,.5)';
              c.beginPath();
              c.arc(x + 10, y, 3, 0, 7);
              c.fill();
            }
          }
          for (let i = 0; i < 40; i++) {
            c.fillStyle = 'rgba(50,40,30,.07)';
            c.beginPath();
            c.ellipse(rs() * w, rs() * h, 20 + rs() * 90, 10 + rs() * 40, 0, 0, 7);
            c.fill();
          }
        }),
      });
      const wd = std(0xffffff, {
        map: planks('#b48a5a', '#a67c4e', 4, 1, 1),
        roughness: 0.8,
        metalness: 0,
      });
      const me = mt(0x7d868f, 0.45, 0.6);
      R.floor(
        std(0xffffff, {
          map: tex(
            512,
            512,
            (c, w, h) => {
              c.fillStyle = '#85827c';
              c.fillRect(0, 0, w, h);
              for (let i = 0; i < 3000; i++) {
                c.fillStyle = `rgba(${rs() < 0.5 ? '30,28,25' : '240,238,230'},${rs() * 0.09})`;
                c.fillRect(rs() * w, rs() * h, 3, 3);
              }
              c.fillStyle = 'rgba(20,18,16,.4)';
              for (let i = 0; i < 4; i++) {
                c.beginPath();
                c.ellipse(rs() * w, rs() * h, 18 + rs() * 44, 12 + rs() * 28, rs(), 0, 7);
                c.fill();
              }
              c.strokeStyle = 'rgba(30,30,30,.5)';
              c.lineWidth = 2;
              c.beginPath();
              c.moveTo(60, 0);
              c.lineTo(140, 200);
              c.lineTo(110, 340);
              c.lineTo(210, 512);
              c.stroke();
            },
            3,
            4,
          ),
          roughness: 0.85,
          metalness: 0,
        }),
      );
      R.ceil(mt(0x8d877b, 1));
      R.box(33, 12.4, 0.4, wall, 0, 2.6, -13.4);
      for (const s of [-1, 1]) {
        R.box(0.4, 12.4, 46, wall, s * 16.4, 2.6, 10);
      }

      const dr = mt(0xe8e4da, 0.6);
      for (let i = 0; i < 5; i++) {
        for (let k = 0; k < 4; k++) {
          R.box(3.1, 1.72, 0.24, dr, -4.8 + k * 3.2, -2.45 + i * 1.82, -13.05);
          if (i === 4) {
            R.box(
              2.4,
              1,
              0.06,
              R.light({ color: 0x5f7da8 }, 0.6),
              -4.8 + k * 3.2,
              -2.45 + i * 1.82,
              -12.9,
            );
          } else {
            R.box(2.5, 1.1, 0.08, mt(0xd6d1c5, 0.7), -4.8 + k * 3.2, -2.45 + i * 1.82, -12.92);
          }
        }
      }
      R.box(13.6, 0.4, 0.5, me, 0, 5.9, -13);

      const pg = std(0xffffff, {
        map: tex(
          128,
          128,
          (c, w, h) => {
            c.fillStyle = '#b98f5c';
            c.fillRect(0, 0, w, h);
            c.fillStyle = '#6e4f2c';
            for (let x = 8; x < w; x += 16) {
              for (let y = 8; y < h; y += 16) {
                c.beginPath();
                c.arc(x, y, 2, 0, 7);
                c.fill();
              }
            }
          },
          4,
          3,
        ),
        roughness: 0.9,
        metalness: 0,
      });
      R.box(7, 4.6, 0.2, pg, -11.2, 3.6, -13.1);
      const rd = mt(0xc0392b, 0.5);
      const hd = mt(0x8a5a30, 0.8);
      const tool = (x, y, r, f) => {
        const g = new T.Group();
        g.position.set(x, y, -12.85);
        g.rotation.z = r;
        f(g);
        R.g.add(g);
      };
      for (const [x, y, r] of [
        [-13.6, 4, 0.1],
        [-12.6, 4.1, -0.08],
      ]) {
        tool(x, y, r, (g) => {
          put(g, BX, hd, 0, -0.4, 0, 0.18, 1.9, 0.14);
          put(g, BX, me, 0, 0.6, 0, 0.95, 0.32, 0.26);
        });
      }
      for (const [x, y, r] of [
        [-11.5, 3.9, 0.15],
        [-10.8, 4, -0.1],
      ]) {
        tool(x, y, r, (g) => {
          put(g, BX, me, 0, 0, 0, 0.2, 1.8, 0.1);
          put(g, new T.TorusGeometry(0.24, 0.09, 6, 14), me, 0, 1, 0);
          put(g, new T.TorusGeometry(0.2, 0.08, 6, 14), me, 0, -1, 0);
        });
      }
      tool(-9.4, 4.5, 0.2, (g) => {
        put(g, BX, me, 0, 0, 0, 2.3, 0.55, 0.05);
        put(g, BX, rd, 1.4, 0.1, 0, 0.6, 0.8, 0.14);
      });
      for (let i = 0; i < 5; i++) {
        tool(-13.7 + i * 0.6, 2, 0.0, (g) => {
          put(
            g,
            CY,
            [rd, mt(0xf0b429, 0.5), mt(0x2f6fb0, 0.5)][i % 3],
            0,
            0.3,
            0,
            0.12,
            0.55,
            0.12,
          );
          put(g, CY, me, 0, -0.3, 0, 0.04, 0.8, 0.04);
        });
      }
      R.box(7.4, 0.25, 2.2, wd, -11.4, -0.4, -12);
      for (const x of [-14.6, -8.2]) {
        R.box(0.3, 3, 0.3, wd, x, -1.9, -11.2);
      }

      const bxs = [];
      for (const [x, z, r] of [
        [12.8, -12.4, 0],
        [15.2, -4.5, 1],
      ]) {
        for (let k = 0; k < 4; k++) {
          R.box(r ? 1.8 : 7, 0.14, r ? 8 : 1.8, me, x, -2.6 + k * 2.5, z);
          for (let i = 0; i < 5; i++) {
            if (rs() < 0.9) {
              bxs.push([r ? x : x - 2.8 + i * 1.4, -2.5 + k * 2.5, r ? z - 3.2 + i * 1.6 : z, r]);
            }
          }
        }
        for (const a of [-1, 1]) {
          for (const c of [-1, 1]) {
            R.box(0.12, 10, 0.12, me, x + a * (r ? 0.85 : 3.45), 1.5, z + c * (r ? 3.95 : 0.85));
          }
        }
      }
      many(
        R,
        BX,
        mt(0xffffff, 0.95),
        bxs.length,
        (q, i) => {
          const b = bxs[i];
          const h = 0.8 + rs() * 0.9;
          q.position.set(b[0], b[1] + h / 2, b[2]);
          q.scale.set(1 + rs() * 0.25, h, 1 + rs() * 0.3);
          q.rotation.y = (rs() - 0.5) * 0.25;
        },
        [0xb98a55, 0xa97a48, 0xc79a66, 0x5b7fa3, 0x9a4a3a],
      );

      const bk = new T.Group();
      bk.position.set(-14.4, -2.1, -4.5);
      bk.rotation.y = 1.45;
      R.g.add(bk);
      const fr = mt(0xe23b2e, 0.35, 0.2);
      const bl = mt(0x1c1e22, 0.9);
      for (const x of [-1.55, 1.55]) {
        put(bk, new T.TorusGeometry(1.15, 0.1, 8, 30), bl, x, 0, 0);
      }
      for (const [x, y, l, z] of [
        [-0.75, 0.55, 1.9, -1.05],
        [0.55, 1.2, 1.7, -1.57],
        [0.65, 0.45, 1.8, 0.6],
        [1.35, 0.65, 1.5, 0.25],
        [-0.45, 0.75, 1.7, -0.25],
      ]) {
        put(bk, CY, fr, x, y, 0, 0.06, l, 0.06, 0, 0, z);
      }
      put(bk, BX, bl, -0.55, 1.7, 0, 0.7, 0.14, 0.3);
      put(bk, CY, bl, 1.15, 1.6, 0, 0.05, 1.2, 0.05, Math.PI / 2);
      const car = new T.Group();
      const pt = mt(0x4f7f78, 0.5, 0.2);
      car.position.set(7.4, -3.4, -10.6);
      car.rotation.y = -0.18;
      car.scale.setScalar(0.82);
      R.g.add(car);
      put(car, BX, pt, 0, 1.75, 0, 8.4, 1.3, 3.4);
      put(
        car,
        new T.CylinderGeometry(1.75, 2.7, 1.5, 4),
        mt(0x46706a, 0.5, 0.2),
        -0.3,
        3.1,
        0,
        1.25,
        1,
        0.88,
        0,
        Math.PI / 4,
      );
      put(car, BX, mt(0x26323a, 0.12, 0.3), -0.3, 3.1, 1.5, 3, 0.8, 0.2);
      for (const x of [-2.7, 2.7]) {
        for (const z of [-1.6, 1.6]) {
          x > 0 && z > 0
            ? put(car, BX, mt(0x9a9a92, 1), x, 0.5, z, 1.1, 1, 0.8)
            : put(car, CY, bl, x, 0.85, z, 0.85, 0.5, 0.85, Math.PI / 2);
        }
      }
      put(car, BX, mt(0xb0522a, 0.9), 3.2, 2.1, 1.72, 1.7, 0.6, 0.05);
      const tu = R.light({ color: 0xfff6e0 }, 0.8);
      for (const x of [-4, 4]) {
        const a = R.add(new T.PlaneGeometry(0.35, 7), tu, x, 8.45, -2, R.top);
        a.rotation.x = Math.PI / 2;
      }

      strand(
        R,
        [-16, 7.6, -12.9],
        [16, 7.6, -12.9],
        0.8,
        34,
        [0xff4a4a, 0x4aff7a, 0x4aa8ff, 0xffd84a, 0xff7ae0],
        0.13,
      );
      sign(R, 0, 2.35, -12.6, 4.6, 3, (c, w, h) => {
        c.fillStyle = '#fbfbf7';
        c.fillRect(0, 0, w, h);
        c.strokeStyle = '#8a949c';
        c.lineWidth = 14;
        c.strokeRect(0, 0, w, h);
        c.fillStyle = '#1c5fae';
        c.font = '700 38px "Comic Sans MS","Chalkboard SE",sans-serif';
        c.fillText('BUSINESS PLAN', 62, 62);
        c.fillStyle = '#222';
        c.font = '32px "Comic Sans MS","Chalkboard SE",sans-serif';
        ['1. Buy a company', '2. ???', '3. Be rich', '4. Move out'].forEach((s, i) =>
          c.fillText(s, 46, 116 + i * 46),
        );
        c.strokeStyle = '#d0342c';
        c.lineWidth = 6;
        c.beginPath();
        c.moveTo(290, 250);
        c.lineTo(330, 210);
        c.lineTo(360, 232);
        c.lineTo(420, 120);
        c.stroke();
        c.beginPath();
        c.moveTo(420, 120);
        c.lineTo(396, 128);
        c.moveTo(420, 120);
        c.lineTo(418, 148);
        c.stroke();
      });
      const po = (x, y, w, h, ry, a, b, l1, l2) =>
        sign(
          R,
          x,
          y,
          -12.72,
          w,
          h,
          (c, W, H) => {
            const G = c.createLinearGradient(0, 0, 0, H);
            G.addColorStop(0, a);
            G.addColorStop(1, b);
            c.fillStyle = G;
            c.fillRect(0, 0, W, H);
            c.fillStyle = 'rgba(0,0,0,.35)';
            for (let i = 0; i < 9; i++) {
              c.beginPath();
              c.moveTo(W / 2, H * 0.5);
              const q = i * 0.7;
              c.lineTo(W / 2 + Math.cos(q) * W, H * 0.5 + Math.sin(q) * W);
              c.lineTo(W / 2 + Math.cos(q + 0.3) * W, H * 0.5 + Math.sin(q + 0.3) * W);
              c.fill();
            }
            c.fillStyle = '#fff';
            c.textAlign = 'center';
            c.font = `900 ${W * 0.17}px Impact,sans-serif`;
            c.fillText(l1, W / 2, H * 0.44);
            c.fillText(l2, W / 2, H * 0.62);
          },
          { rz: ry },
        );
      po(-5.1, 3.1, 2.3, 3.2, 0.05, '#ff3d7f', '#3a0a4a', 'HOSTILE', 'TAKEOVER');
      po(5.2, 3.5, 2.2, 3, -0.06, '#ffb52e', '#a02a10', 'LIVE', 'ON DEBT');
      po(-3.1, 0.4, 1.6, 2.1, -0.08, '#2ec4ff', '#0a2a5a', 'SHARK', 'SUMMER');
      sign(R, 0, 7, -13.05, 5.6, 1.6, neonT('The Garage', '#ff8a2e', 96), { glow: 1 });
      halo(R, 0, 7, -12.6, 8, 0xff7a2a, 0.22);

      put(R.top, S3, mt(0x2fb8c9, 0.3), -6.5, 7.5, -6, 4.6, 0.16, 0.85, 0, 0.2);
      put(R.top, BX, mt(0xffffff, 0.4), -6.5, 7.5, -6, 8, 0.05, 0.12, 0, 0.2);
      put(R.top, S3, mt(0xc9402e, 0.5), 7.4, 7.4, -5.6, 5.2, 0.6, 0.95, 0, -0.15);

      const dr2 = mt(0xb3202e, 0.25, 0.3);
      const hdw = mt(0xe9e4d8, 0.5);
      const br = mt(0xe0b040, 0.25, 0.9);
      put(R.g, CY, dr2, -7.6, -1.6, -10.6, 1.55, 1.5, 1.55, 1.57);
      put(R.g, CY, hdw, -7.6, -1.6, -9.8, 1.45, 0.06, 1.45, 1.57);
      sign(
        R,
        -7.6,
        -1.6,
        -9.72,
        2.4,
        2.4,
        text(null, '#b3202e', '900 #px Impact,sans-serif', ['EBITDA', 0.5, 66]),
        { cut: 1 },
      );
      for (const [x, y, z, s] of [
        [-8.4, 0.35, -10.8, 0.7],
        [-6.9, 0.35, -10.8, 0.7],
        [-5.6, -0.9, -10.2, 0.85],
      ]) {
        put(R.g, CY, dr2, x, y, z, s, 0.7, s, 0.25);
        put(R.g, CY, hdw, x, y + 0.37, z + 0.08, s * 0.96, 0.04, s * 0.96, 0.25);
      }
      for (const [x, y, z] of [
        [-9.7, 1.9, -10.8],
        [-5.4, 2.1, -11],
      ]) {
        put(R.g, CY, br, x, y, z, 1.05, 0.04, 1.05, 0.22, 0, 0.12);
        put(R.g, CY, me, x, y - 2.6, z, 0.04, 5, 0.04);
      }
      put(R.g, BX, mt(0x1c1c20, 0.9), -11.4, -2.2, -9.2, 2.4, 2.4, 1.3);
      put(R.g, BX, mt(0x4a4640, 0.95), -11.4, -2.4, -8.52, 2.1, 1.7, 0.05);
      const gt = new T.Group();
      gt.position.set(-12.6, -1.7, -8.2);
      gt.rotation.set(-0.2, 0.2, 0.16);
      R.g.add(gt);
      put(gt, S3, mt(0x2a6fd0, 0.15, 0.2), 0, 0, 0, 0.75, 0.85, 0.14);
      put(gt, S3, mt(0x2a6fd0, 0.15, 0.2), 0, 0.85, 0, 0.55, 0.55, 0.13);
      put(gt, BX, mt(0x5a3420, 0.6), 0, 2.2, 0.04, 0.2, 2.7, 0.12);
      put(gt, BX, mt(0x20140c, 0.6), 0, 3.7, 0.04, 0.32, 0.6, 0.12);

      put(R.g, BX, mt(0xe9e2c8, 0.35), 9.7, -0.7, -11.9, 2.3, 5.4, 2);
      put(R.g, BX, me, 8.75, 0.1, -10.85, 0.1, 1.3, 0.12);
      for (let i = 0; i < 12; i++) {
        put(
          R.g,
          BX,
          mt([0xff4a4a, 0xffd84a, 0x4aa8ff, 0x5ad46a, 0xffffff][i % 5], 0.7),
          9.2 + rs() * 1.4,
          -1.2 + rs() * 2.8,
          -10.87,
          0.2 + rs() * 0.3,
          0.2 + rs() * 0.3,
          0.03,
          0,
          0,
          (rs() - 0.5) * 0.6,
        );
      }
      put(R.g, BX, mt(0x5a3c28, 0.7), 9.7, 2.7, -11.8, 2, 1.5, 1.5);
      const sc2 = R.light(
        {
          map: tex(64, 48, (c, w, h) => {
            for (let x = 0; x < w; x += 2) {
              for (let y = 0; y < h; y += 2) {
                const v = 60 + rs() * 190;
                c.fillStyle = `rgb(${v},${v},${v + 10})`;
                c.fillRect(x, y, 2, 2);
              }
            }
          }),
        },
        0.9,
      );
      R.add(new T.PlaneGeometry(1.35, 1), sc2, 9.55, 2.7, -11.02);
      R.anim((t) => {
        if (sc2.map) {
          sc2.map.offset.set((Math.floor(t / 60) * 0.37) % 1, (Math.floor(t / 60) * 0.61) % 1);
        }
      });
      halo(R, 9.6, 2.7, -10.8, 4, 0xa8c4ff, 0.3);
      for (const e of [-1, 1]) {
        put(R.g, CY, me, 9.7 + e * 0.3, 3.9, -11.8, 0.02, 1.2, 0.02, 0, 0, e * -0.4);
      }
      put(R.g, BX, mt(0xf4f4f0, 0.3), 13.6, -2, -8.4, 2.4, 2.8, 2.4, 0, -0.5);
      put(R.g, new T.TorusGeometry(0.75, 0.12, 10, 28), me, 12.98, -1.9, -7.3, 1, 1, 1, 0, -0.5);
      put(R.g, CY, mt(0x3a6a80, 0.1, 0.3), 13, -1.9, -7.35, 0.68, 0.08, 0.68, 1.57, 0, -0.5);
      for (let i = 0; i < 9; i++) {
        put(
          R.g,
          S3,
          mt([0xff6a7a, 0x4aa8ff, 0xf4e4b0, 0x8ad46a][i % 4], 1),
          13.2 + rs() * 1.4,
          -0.35 + rs() * 0.3,
          -8.8 + rs() * 0.9,
          0.5,
          0.22,
          0.45,
          rs(),
          rs(),
        );
      }
      put(R.g, CY, mt(0xdfe2e4, 0.4, 0.2), -15.2, 0.2, -11.8, 1.1, 7, 1.1);
      put(R.g, CY, mt(0xb87333, 0.3, 0.8), -15.2, 5, -11.8, 0.1, 3.6, 0.1);
      put(R.g, CY, mt(0xb87333, 0.3, 0.8), -14.7, 5, -11.8, 0.1, 3.6, 0.1);

      put(R.g, CY, mt(0x1c1c1c, 0.9), -15, 4.6, -13, 1.1, 0.12, 1.1, 1.57);
      for (const [s, c] of [
        [0.95, 0xe9e0c4],
        [0.72, 0xc0392b],
        [0.5, 0xe9e0c4],
        [0.28, 0x2f8f4a],
        [0.12, 0xc0392b],
      ]) {
        put(R.g, CY, mt(c, 0.9), -15, 4.6, -12.95 + (0.95 - s) * 0.05, s, 0.1, s, 1.57);
      }
      [
        ['BRRRT', '#2f6fb0'],
        ['LVRGD', '#d0342c'],
        ['0% DWN', '#2f8f4a'],
      ].forEach(([s, c], i) =>
        sign(
          R,
          -13.2 + i * 2.5,
          6.6,
          -13.1,
          2.1,
          1,
          text('#f4f2ea', c, '900 #px "Arial Black",sans-serif', [s, 0.54, 46]),
          { rz: (i - 1) * 0.05 },
        ),
      );
      put(R.g, S3, mt(0xe0702a, 0.7), 5.6, -2.75, -8.7, 0.62);
      put(R.g, BX, mt(0x7a4ad0, 0.5), 7.6, -2.4, -8.6, 0.7, 0.1, 2.6, 1.25, 0.4);
      for (let i = 0; i < 8; i++) {
        const x = 11 + (i % 4) * 1;
        const y = -3.05 + Math.floor(i / 4) * 0.8;
        put(R.g, CY, mt(0xc9ced2, 0.3, 0.7), x, y, -10.2, 0.42, 0.75, 0.42);
        put(
          R.g,
          CY,
          mt([0xff5a4a, 0x4aa8ff, 0xffd84a, 0x5ad46a][i % 4], 0.5),
          x,
          y + 0.05,
          -10.2,
          0.43,
          0.3,
          0.43,
        );
      }
      for (const x of [-4, 4]) {
        halo(R, x, 8.2, -2, 7, 0xfff2d0, 0.35, R.top);
      }
      critter(R, 4.4, -0.35, -11.3, 0.62, 0xd98a3a, { ear: 'tall', bob: 7, ry: -0.3 });

      const pp = std(0xffffff, {
        roughness: 0.55,
        metalness: 0,
        map: tex(700, 560, (c, w, h) => {
          c.fillStyle = '#1f6b4a';
          c.fillRect(0, 0, w, h);
          for (let i = 0; i < 120; i++) {
            c.fillStyle = 'rgba(255,255,255,.05)';
            c.fillRect(rs() * w, rs() * h, rs() * 90, 1.5);
          }
          c.strokeStyle = '#f4f4ee';
          c.lineWidth = 10;
          c.strokeRect(9, 9, w - 18, h - 18);
          c.lineWidth = 5;
          c.beginPath();
          c.moveTo(0, h / 2);
          c.lineTo(w, h / 2);
          c.stroke();
        }),
      });
      put(R.g, BX, pp, 0, -0.14, 0.2, 14.2, 0.24, 11);
      put(R.g, BX, mt(0x23272c, 0.6), 0, -0.36, 0.2, 13.6, 0.24, 10.4);
      for (const x of [-5.8, 5.8]) {
        for (const z of [-4, 4.4]) {
          put(R.g, BX, me, x, -1.9, z, 0.24, 3, 0.24);
        }
      }
      for (const x of [-7.1, 7.1]) {
        put(R.g, CY, me, x, 0.4, 0.2, 0.07, 1.1, 0.07);
        put(R.g, BX, mt(0xf4f4ee, 0.9), x - Math.sign(x) * 0.55, 0.35, 0.2, 1.1, 0.8, 0.05);
      }
      for (const [x, z, c, a] of [
        [-6, 3.6, 0xc2263a, 0.6],
        [6.2, -3.2, 0x1c1c20, -0.5],
      ]) {
        put(R.g, CY, mt(c, 0.8), x, 0.05, z, 0.62, 0.08, 0.62);
        put(
          R.g,
          BX,
          hd,
          x + Math.cos(a) * 0.95,
          0.05,
          z + Math.sin(a) * 0.95,
          0.8,
          0.09,
          0.24,
          0,
          -a,
        );
      }
      const bl2 = put(R.g, S3, mt(0xffffff, 0.4), 6, 0.2, 2.4, 0.16);
      R.anim((t) => {
        bl2.position.y = 0.16 + Math.abs(Math.sin(t / 330)) * 0.9;
      });
      R.own = 1;
      return R;
    },
    diner: () => {
      const R = kit();
      const red = mt(0xc2263a, 0.35);
      const cr = mt(0xd2d8de, 0.18, 0.9);
      const cream = mt(0xf1e4cc, 0.6);
      const teal = mt(0x2f8f8a, 0.5);
      R.floor(
        std(0xffffff, {
          map: tex(
            256,
            256,
            (c, w) => {
              for (let x = 0; x < 4; x++) {
                for (let y = 0; y < 4; y++) {
                  c.fillStyle = (x + y) % 2 ? '#1d1d22' : '#efe9dc';
                  c.fillRect(x * 64, y * 64, 64, 64);
                }
              }
            },
            4,
            5.5,
          ),
          roughness: 0.18,
          metalness: 0.1,
        }),
      );
      R.ceil(mt(0xd8ccb8, 0.9));
      R.box(33, 12.4, 0.4, cream, 0, 2.6, -13.5);
      R.box(33, 3.4, 0.5, teal, 0, -1.7, -13.4);
      R.box(33, 0.2, 0.6, cr, 0, 0.1, -13.35);

      R.box(20, 2.9, 2, red, 0, -1.95, -11.2);
      for (let i = 0; i < 4; i++) {
        R.box(20.1, 0.1, 2.06, cr, 0, -2.9 + i * 0.55, -11.2);
      }
      R.box(20.6, 0.3, 2.7, mt(0xf4f1ea, 0.2), 0, -0.4, -11.2);
      R.box(20.8, 0.18, 2.9, cr, 0, -0.6, -11.2);
      for (let i = 0; i < 8; i++) {
        const x = -8.8 + i * 2.5;
        put(R.g, CY, cr, x, -2.3, -9.2, 0.12, 2.2, 0.12);
        put(R.g, CY, red, x, -1.1, -9.2, 0.75, 0.35, 0.75);
        put(R.g, CY, cr, x, -1.3, -9.2, 0.79, 0.1, 0.79);
      }
      R.box(1.7, 2, 1.4, cr, -7, 0.75, -11.4);
      R.box(1.7, 2, 1.4, cr, -5, 0.75, -11.4);
      for (const x of [-7, -5]) {
        put(R.g, CY, mt(0x3a1c10, 0.1), x, 0.1, -10.55, 0.4, 0.6, 0.4);
      }
      put(
        R.g,
        S3,
        std(0xe8f4f6, { transparent: true, opacity: 0.25, roughness: 0.02 }),
        6.6,
        -0.2,
        -11.2,
        1.05,
        1.05,
        1.05,
      );
      put(R.g, CY, mt(0xd99a4a, 0.8), 6.6, 0, -11.2, 0.8, 0.32, 0.8);

      const neon = (w, h, x, y, z, s, col, px, box) => {
        const m = R.light(
          {
            transparent: true,
            map: tex(w * 100, h * 100, (c, W, H) => {
              c.clearRect(0, 0, W, H);
              c.font = `700 ${px}px "Brush Script MT","Pacifico",cursive`;
              c.textAlign = 'center';
              c.textBaseline = 'middle';
              c.strokeStyle = c.shadowColor = col;
              c.shadowBlur = 26;
              c.lineWidth = 9;
              c.strokeText(s, W / 2, H / 2);
              c.strokeText(s, W / 2, H / 2);
              c.strokeStyle = '#fff';
              c.lineWidth = 3;
              c.shadowBlur = 8;
              c.strokeText(s, W / 2, H / 2);
              if (box) {
                c.shadowBlur = 22;
                c.strokeStyle = col;
                c.lineWidth = 8;
                c.strokeRect(18, 18, W - 36, H - 36);
              }
            }),
          },
          0.9,
        );
        return R.add(new T.PlaneGeometry(w, h), m, x, y, z);
      };
      neon(8.6, 2.6, 0, 6.1, -13.15, "Rosie's", '#ff4f8a', 190);
      const op = neon(4.2, 1.6, -11.6, 6.3, -13.15, 'Open 24h', '#3fe0ff', 84, 1);
      R.anim((t) => (op.material.opacity = Math.sin(t / 900) > 0.985 || t % 5200 < 90 ? 0.25 : 1));
      R.add(
        new T.PlaneGeometry(6.4, 3),
        R.light(
          {
            color: 0xd8d8d8,
            map: words(640, 300, (c, w, h) => {
              c.fillStyle = '#16181c';
              c.fillRect(0, 0, w, h);
              c.fillStyle = '#f4efe2';
              c.font = '600 38px sans-serif';
              [
                ['COFFEE', '$2'],
                ['PANCAKES', '$6'],
                ['PIE, ANY KIND', '$4'],
                ['LEVERAGED BUYOUT', 'ASK'],
              ].forEach(([a, b], i) => {
                c.textAlign = 'left';
                c.fillText(a, 34, 66 + i * 62);
                c.textAlign = 'right';
                c.fillText(b, w - 34, 66 + i * 62);
              });
            }),
          },
          0.8,
        ),
        11.6,
        5.6,
        -13.2,
      );
      R.box(9, 2.4, 0.1, mt(0x2a2426, 0.6), 0, 2.4, -13.25);
      for (let i = 0; i < 9; i++) {
        put(
          R.g,
          CY,
          [mt(0xe9e4d8, 0.4), red, teal][i % 3],
          -3.8 + i * 0.95,
          2,
          -13,
          0.3,
          0.7 + (i % 3) * 0.2,
          0.3,
        );
      }
      R.box(9.2, 0.14, 0.8, cr, 0, 1.55, -13);

      for (const s of [-1, 1]) {
        R.box(0.4, 3.6, 46, teal, s * 16.4, -1.6, 10);
        R.box(0.5, 0.2, 46, cr, s * 16.35, 0.3, 10);
        R.box(0.4, 2.2, 46, cream, s * 16.4, 7.6, 10);
        for (let z = -13; z < 26; z += 6.5) {
          R.box(0.5, 7, 0.3, cr, s * 16.35, 3.4, z);
        }
        for (let i = 0; i < 3; i++) {
          const z = -8.5 + i * 6.5;
          for (const k of [-1, 1]) {
            R.box(3, 1, 1.1, red, s * 14.6, -2.4, z + k * 2);
            R.box(3, 2.6, 0.5, red, s * 14.6, -1.1, z + k * 2.5);
          }
          R.box(2.8, 0.18, 1.9, mt(0xf4f1ea, 0.2), s * 14.6, -0.9, z);
          put(R.g, CY, cr, s * 14.6, -2.2, z, 0.14, 2.5, 0.14);
        }
      }
      R.sky([
        [0, '#07070f'],
        [0.45, '#15142a'],
        [0.55, '#2c2440'],
        [1, '#0c0a12'],
      ]);
      ground(R, mt(0x15161c, 0.35, 0.2), -3.6);
      for (const s of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
          const x = s * (27 + i * 7);
          const z = -16 + i * 9;
          put(R.g, CY, mt(0x33363c, 0.6, 0.5), x, 2, z, 0.15, 12, 0.15);
          put(R.g, S3, R.light({ color: 0xffc877 }, 0.8), x, 8, z, 0.55);
        }
      }
      drift(
        R,
        300,
        0x9fb4d8,
        0.07,
        (i) => [(i % 2 ? -1 : 1) * (18 + rs() * 16), rs() * 16 - 3, -16 + rs() * 34],
        (p, i, t, dt) => {
          p[i + 1] -= dt * 16;
          if (p[i + 1] < -3.5) {
            p[i + 1] = 13;
          }
        },
        0.6,
      );
      for (const x of [-9.5, 9.5]) {
        put(R.g, CY, cr, x, 7.4, -6.5, 0.04, 2.4, 0.04);
        put(
          R.g,
          new T.CylinderGeometry(0.25, 1, 0.8, 24, 1, true),
          std(0xc2263a, { side: T.DoubleSide, roughness: 0.4 }),
          x,
          6,
          -6.5,
        );
        put(R.g, S3, R.light({ color: 0xffe2a8 }, 0.85), x, 5.75, -6.5, 0.32);
      }

      R.add(
        new T.PlaneGeometry(33, 8.4),
        std(0xffffff, {
          roughness: 0.9,
          metalness: 0,
          map: tex(1024, 300, (c, w, h) => {
            for (let x = 0; x < w; x += 64) {
              c.fillStyle = (x / 64) % 2 ? '#e8c9a8' : '#dcb48e';
              c.fillRect(x, 0, 64, h);
            }
            for (let x = 32; x < w; x += 64) {
              for (let y = 24; y < h; y += 48) {
                c.fillStyle = 'rgba(170,60,50,.5)';
                c.beginPath();
                c.arc(x, y + ((x / 64) % 2 > 1 ? 24 : 0), 6, 0, 7);
                c.fill();
              }
            }
            const G = c.createLinearGradient(0, 0, 0, h);
            G.addColorStop(0, 'rgba(50,14,20,.75)');
            G.addColorStop(0.45, 'rgba(50,14,20,.08)');
            G.addColorStop(1, 'rgba(50,14,20,.35)');
            c.fillStyle = G;
            c.fillRect(0, 0, w, h);
          }),
        }),
        0,
        4.4,
        -13.27,
      );
      mt(0xaeb6bd, 0.25, 0.8);
      R.box(10.6, 3.6, 0.3, cr, 0, 3, -13.2);
      R.box(9.9, 2.9, 0.25, mt(0x4a5158, 0.5, 0.3), 0, 3, -13.12);
      R.add(
        new T.PlaneGeometry(9.7, 2.7),
        R.light(
          {
            color: 0xbfae98,
            map: tex(970, 270, (c, w, h) => {
              const G = c.createLinearGradient(0, 0, 0, h);
              G.addColorStop(0, '#fff2d2');
              G.addColorStop(1, '#a8947a');
              c.fillStyle = G;
              c.fillRect(0, 0, w, h);
              c.strokeStyle = 'rgba(120,100,80,.35)';
              for (let x = 0; x < w; x += 36) {
                c.beginPath();
                c.moveTo(x, 0);
                c.lineTo(x, h);
                c.stroke();
              }
              for (let y = 0; y < h; y += 30) {
                c.beginPath();
                c.moveTo(0, y);
                c.lineTo(w, y);
                c.stroke();
              }
              c.fillStyle = '#6b7278';
              c.fillRect(40, 30, 250, 60);
              c.fillRect(620, 26, 300, 70);
              for (let i = 0; i < 9; i++) {
                c.fillStyle = ['#8a8f94', '#5a5f64', '#a8703a'][i % 3];
                c.fillRect(330 + i * 30, 40, 16, 70);
                c.beginPath();
                c.arc(338 + i * 30, 118, 15, 0, 7);
                c.fill();
              }
            }),
          },
          0.7,
        ),
        0,
        3,
        -12.95,
      );
      critter(R, -2.7, 1.75, -12.55, 0.95, 0x8d9298, {
        ear: 'round',
        hat: 'chef',
        bob: 3,
        belly: 0xffffff,
      });
      critter(R, 3, 1.7, -12.55, 0.85, 0xc77a3a, { ear: 'tall', hat: 'chef', bob: 2, ry: -0.5 });
      const fl = [];
      for (let i = 0; i < 4; i++) {
        fl.push(
          put(
            R.g,
            CO3,
            R.light({ color: [0xffa62e, 0xff6a1a][i % 2] }, 0.95),
            0.1 + i * 0.25,
            2.1,
            -12.5,
            0.14,
            0.7,
            0.14,
          ),
        );
      }
      R.anim((t) =>
        fl.forEach((f, i) => (f.scale.y = 0.45 + 0.45 * Math.abs(Math.sin(t / 170 + i)))),
      );
      halo(R, 0.4, 2.3, -12.3, 3.4, 0xff9a3a, 0.45);
      R.box(10, 0.16, 1, cr, 0, 1.5, -12.6);
      for (let i = 0; i < 7; i++) {
        put(R.g, CY, mt(0xffffff, 0.3), -4.4 + i * 1.45, 1.62, -12.3, 0.5, 0.06, 0.5);
        put(
          R.g,
          S3,
          mt([0xe8a33a, 0x8a4a24, 0xd9c27a, 0x5a8f3a][i % 4], 0.8),
          -4.4 + i * 1.45,
          1.75,
          -12.3,
          0.32,
          0.16,
          0.3,
        );
      }
      for (let i = 0; i < 9; i++) {
        R.box(0.42, 0.6, 0.02, mt(0xfdfbf0, 0.9), -4 + i * 1, 4.35, -12.85).rotation.z =
          (rs() - 0.5) * 0.2;
      }

      const jb = new T.Group();
      jb.position.set(9.2, -3.4, -9.9);
      jb.rotation.y = -0.32;
      R.g.add(jb);
      put(jb, BX, mt(0x7a2a1a, 0.3, 0.1), 0, 1.9, 0, 3, 3.8, 1.6);
      put(jb, CY, mt(0x7a2a1a, 0.3, 0.1), 0, 3.8, 0, 1.5, 1.6, 1.5, 1.57);
      [
        [1.42, 0xff4a6a],
        [1.2, 0xffb52e],
        [0.98, 0x4affa0],
      ].forEach(([s, c], i) => {
        const m = R.light({ color: c }, 0.95);
        put(jb, new T.TorusGeometry(s, 0.085, 8, 30, Math.PI), m, 0, 3.8, 0.82);
        for (const e of [-1, 1]) {
          put(jb, BX, m, e * s, 2.4, 0.82, 0.16, 2.8, 0.12);
        }
        R.anim((t) => (m.opacity = 1));
      });
      put(jb, BX, R.light({ color: 0xffe6a8 }, 0.9), 0, 3.3, 0.8, 1.5, 1.3, 0.06);
      for (let i = 0; i < 5; i++) {
        put(jb, BX, mt(0x5a2a1a, 0.6), 0, 2.8 + i * 0.24, 0.85, 1.3, 0.04, 0.03);
      }
      put(jb, BX, mt(0xd8b048, 0.25, 0.9), 0, 1.2, 0.82, 1.6, 1.5, 0.06);
      halo(R, 0, 3.4, 1.2, 7.5, 0xff8a5a, 0.5, jb);

      put(
        R.g,
        BX,
        std(0xe8f6fa, { transparent: true, opacity: 0.22, roughness: 0.02 }),
        3,
        0.75,
        -11.4,
        3.2,
        1.9,
        1.5,
      );
      for (let k = 0; k < 2; k++) {
        for (let i = 0; i < 3; i++) {
          put(
            R.g,
            CY,
            mt([0xe0a04a, 0xb03a3a, 0xf0e0a0][(i + k) % 3], 0.8),
            2 + i * 1,
            0.1 + k * 0.85,
            -11.4,
            0.42,
            0.26,
            0.42,
          );
          put(R.g, CY, mt(0xf4e4c0, 0.9), 2 + i, 0.24 + k * 0.85, -11.4, 0.34, 0.06, 0.34);
        }
      }
      bulb(R, 3, 1.6, -11.2, 0.08, 0xfff0c8, 22, 0.35);
      critter(R, -6.3, 0.05, -9.2, 0.9, 0x7f8794, { beak: 1, wing: 1, ry: Math.PI, bob: 6 });
      critter(R, 6.3, 0.05, -9.2, 1, 0x8a7a6a, { ear: 'round', ry: 2.7, bob: 8 });
      critter(R, 8.7, 0, -9.2, 0.8, 0xe8e4dc, { beak: 1, wing: 1, ry: 3.4, bob: 5 });

      [
        [-14.6, 3.4, 1.5, 1.9],
        [-12.4, 3.7, 2, 1.5],
        [-10, 3.3, 1.4, 1.7],
        [-8, 3.8, 1.6, 1.3],
        [7.6, 3.8, 1.6, 1.3],
        [-13.4, 1.6, 1.8, 1.2],
        [-10.8, 1.5, 1.4, 1.2],
      ].forEach(([x, y, w, h], i) => {
        R.box(
          w + 0.22,
          h + 0.22,
          0.1,
          mt([0x2a1a12, 0xc9a04a, 0x5a2a1a][i % 3], 0.5, 0.2),
          x,
          y,
          -13.18,
        );
        sign(
          R,
          x,
          y,
          -13.1,
          w,
          h,
          (c, W, H) => {
            const q = [
              ['#7fb8d8', '#d9b36a'],
              ['#e08a5a', '#5a3a4a'],
              ['#c9c3b2', '#6a655a'],
              ['#8ac0a0', '#3f6a4f'],
            ][i % 4];
            const G = c.createLinearGradient(0, 0, 0, H);
            G.addColorStop(0, q[0]);
            G.addColorStop(1, q[1]);
            c.fillStyle = G;
            c.fillRect(0, 0, W, H);
            c.fillStyle = 'rgba(30,20,20,.75)';
            for (let k = 0; k < 3; k++) {
              const X = W * (0.25 + k * 0.25);
              c.beginPath();
              c.arc(X, H * 0.52, W * 0.09, 0, 7);
              c.fill();
              c.fillRect(X - W * 0.11, H * 0.6, W * 0.22, H * 0.4);
            }
          },
          { rz: (rs() - 0.5) * 0.05 },
        );
      });
      put(R.g, CY, cr, 7.7, 6.4, -13.1, 1, 0.2, 1, 1.57);
      put(R.g, CY, R.light({ color: 0xfff4dc }, 0.85), 7.7, 6.4, -12.98, 0.86, 0.04, 0.86, 1.57);
      R.box(0.06, 0.6, 0.04, mt(0x111111), 7.7, 6.65, -12.92);
      R.box(0.4, 0.06, 0.04, mt(0xc2263a), 7.88, 6.4, -12.92);
      halo(R, 0, 6.1, -12.6, 13, 0xff4f8a, 0.35);
      halo(R, -11.6, 6.3, -12.6, 7, 0x3fe0ff, 0.3);
      for (let i = 0; i < 6; i++) {
        const x = -8.8 + i * 3.5;
        put(R.g, CY, cr, x, 6.9, -10.8, 0.03, 3.4, 0.03);
        put(
          R.g,
          new T.CylinderGeometry(0.16, 0.7, 0.55, 20, 1, true),
          std(0xc2263a, { side: T.DoubleSide, roughness: 0.35 }),
          x,
          5.1,
          -10.8,
        );
        bulb(R, x, 4.95, -10.8, 0.2, 0xffdf9a, 14, 0.42);
      }
      const cars = [];
      for (let i = 0; i < 8; i++) {
        const s = i % 2 ? 1 : -1;
        cars.push([
          halo(R, 0, 0, 0, 3, s > 0 ? 0xfff0c8 : 0xff4a3a, 0.8),
          halo(R, 0, 0, 0, 3, s > 0 ? 0xfff0c8 : 0xff4a3a, 0.8),
          s,
          i,
        ]);
      }
      R.anim((t) =>
        cars.forEach(([a, b, s, i]) => {
          const z = (((t / 240) * (1 + (i % 3) * 0.3) + i * 19) % 80) - 46;
          const x = s * (21 + (i % 4) * 1.6);
          a.position.set(x, -1.4, s > 0 ? z : -z - 12);
          b.position.set(x, -1.4, (s > 0 ? z : -z - 12) + 1.1);
        }),
      );

      put(
        R.g,
        CY,
        std(0xffffff, {
          roughness: 0.12,
          metalness: 0.1,
          map: tex(512, 512, (c, w, h) => {
            c.fillStyle = '#a3182c';
            c.fillRect(0, 0, w, h);
            for (let i = 0; i < 2600; i++) {
              c.fillStyle = ['rgba(255,190,190,.55)', 'rgba(70,0,14,.5)'][i % 2];
              c.fillRect(rs() * w, rs() * h, 2, 2);
            }
            for (let i = 0; i < 44; i++) {
              c.save();
              c.translate(rs() * w, rs() * h);
              c.rotate(rs() * 6);
              c.strokeStyle = ['#ffd9b0', '#5ad0c8'][i % 2];
              c.lineWidth = 5;
              c.beginPath();
              c.arc(0, 0, 17, 0.3, 2.6);
              c.stroke();
              c.restore();
            }
          }),
        }),
        0,
        -0.14,
        0,
        6.25,
        0.22,
        6.25,
      );
      const ed = put(R.g, new T.TorusGeometry(6.28, 0.2, 10, 80), cr, 0, -0.2, 0);
      ed.rotation.x = Math.PI / 2;
      put(R.g, CY, cr, 0, -1.8, 0, 0.6, 3, 0.6);
      put(R.g, CY, cr, 0, -3.25, 0, 2.8, 0.25, 2.8);
      for (const [x, z, m] of [
        [-5.6, 0.9, red],
        [-5.35, 1.6, mt(0xf2b51d, 0.4)],
      ]) {
        put(R.g, CY, m, x, 0.55, z, 0.24, 1.05, 0.24);
        put(R.g, CO3, m, x, 1.3, z, 0.2, 0.5, 0.2);
      }
      put(R.g, CY, cream, 5.55, 0.25, 1.2, 0.42, 0.55, 0.42);
      put(R.g, CY, mt(0x2a120a, 0.1), 5.55, 0.5, 1.2, 0.36, 0.06, 0.36);
      R.own = 1;
      return R;
    },
    cubes: () => {
      const R = kit();
      const part = std(0xffffff, {
        map: tex(
          128,
          128,
          (c, w, h) => {
            c.fillStyle = '#8fa3a6';
            c.fillRect(0, 0, w, h);
            for (let i = 0; i < 2600; i++) {
              c.fillStyle = `rgba(${rs() < 0.5 ? '50,66,70' : '230,240,240'},.16)`;
              c.fillRect(rs() * w, rs() * h, 2, 1);
            }
          },
          3,
          2,
        ),
        roughness: 1,
        metalness: 0,
      });
      const tr = mt(0xc9cfd1, 0.5, 0.3);
      const beige = mt(0xd8d2c2, 0.6);
      const dk = mt(0x2b3033, 0.6);
      R.floor(
        std(0xffffff, {
          map: tex(
            256,
            256,
            (c, w, h) => {
              c.fillStyle = '#5d6b70';
              c.fillRect(0, 0, w, h);
              for (let i = 0; i < 6000; i++) {
                c.fillStyle = ['#4d5a5f', '#6e7d82', '#58666b', '#78868a'][i % 4];
                c.fillRect(rs() * w, rs() * h, 2, 2);
              }
              c.strokeStyle = 'rgba(0,0,0,.18)';
              c.strokeRect(0, 0, w, h);
            },
            8,
            11,
          ),
          roughness: 1,
          metalness: 0,
        }),
      );
      R.ceil(
        std(0xffffff, {
          map: tex(
            256,
            256,
            (c, w, h) => {
              c.fillStyle = '#e6e8e6';
              c.fillRect(0, 0, w, h);
              for (let i = 0; i < 700; i++) {
                c.fillStyle = 'rgba(90,95,95,.3)';
                c.fillRect(rs() * w, rs() * h, 2, 2);
              }
              c.strokeStyle = '#b9bebe';
              c.lineWidth = 6;
              c.strokeRect(0, 0, w, h);
            },
            11,
            15,
          ),
          roughness: 1,
          metalness: 0,
        }),
        7.6,
      );
      const fl = R.light({ color: 0xf6fbff }, 0.85);
      for (const x of [-9, 0, 9]) {
        for (const z of [-9, -2, 5, 12]) {
          const a = R.add(new T.PlaneGeometry(2.8, 2.6), fl, x, 7.55, z, R.top);
          a.rotation.x = Math.PI / 2;
        }
      }
      R.box(
        33,
        11.4,
        0.4,
        std(0xffffff, {
          roughness: 1,
          metalness: 0,
          map: tex(512, 256, (c, w, h) => {
            const G = c.createLinearGradient(0, 0, 0, h);
            G.addColorStop(0, '#8f9a96');
            G.addColorStop(0.4, '#c4cbc4');
            G.addColorStop(1, '#a3aaa4');
            c.fillStyle = G;
            c.fillRect(0, 0, w, h);
          }),
        }),
        0,
        2.1,
        -22,
      );
      for (const s of [-1, 1]) {
        R.box(0.4, 11.4, 56, mt(0xd2d6d0, 0.95), s * 16.6, 2.1, 5);
      }

      for (const x of [-11, 0, 11]) {
        R.box(8.4, 5, 0.1, R.light({ color: 0xbfe0ef }, 0.75), x, 3.6, -21.7);
        for (let i = 0; i < 17; i++) {
          put(
            R.g,
            BX,
            mt(0xeef0ec, 0.8),
            x,
            1.3 + i * 0.29,
            -21.5,
            8.5,
            0.05,
            0.28,
            0.35,
            0,
            x === 11 && i > 9 ? 0.05 : 0,
          );
        }
      }

      for (const x of [-12.5, -7.5, -2.5, 2.5, 7.5, 12.5]) {
        for (const z of [-14.6, -19.4]) {
          R.box(4.9, 3.6, 0.18, part, x, -1.6, z);
          R.box(5, 0.12, 0.26, tr, x, 0.24, z);
          R.box(0.18, 3.6, 4, part, x - 2.45, -1.6, z + 1.9);
          R.box(4.6, 0.16, 1.7, beige, x, -1.2, z + 1);
        }
      }
      for (let i = 0; i < 6; i++) {
        const x = -12.5 + i * 5;
        R.box(1.7, 1.1, 0.1, dk, x, 0.0, -13.9);
        R.box(
          1.54,
          0.95,
          0.04,
          R.light({ color: [0x9fd0ff, 0xe8f2ff, 0xa8e6c0][i % 3] }, 0.8),
          x,
          0.0,
          -13.82,
        );
        put(R.g, CY, dk, x, -0.7, -13.95, 0.08, 0.6, 0.08);
      }
      many(
        R,
        BX,
        mt(0xffffff, 0.95),
        70,
        (q) => {
          q.position.set(-13.5 + rs() * 27, -1.05 + rs() * 0.2, -13.2 - rs() * 0.8);
          q.scale.set(0.5, 0.03 + rs() * 0.2, 0.7);
          q.rotation.y = rs();
        },
        [0xffffff, 0xf4f0dc, 0xe8eef2],
      );
      many(
        R,
        BX,
        mt(0xffffff, 0.95),
        60,
        (q) => {
          q.position.set(-14.5 + rs() * 29, -2.6 + rs() * 2.5, -14.48);
          q.scale.set(0.34, 0.34, 0.02);
          q.rotation.z = (rs() - 0.5) * 0.3;
        },
        [0xffe66a, 0xff9ac0, 0x9ae6ff, 0xb8f08a],
      );

      put(R.g, CY, mt(0xeef2f3, 0.4), -14, -2, -9.6, 0.8, 2.8, 0.8);
      put(
        R.g,
        CY,
        std(0x8fd0ff, { transparent: true, opacity: 0.55, roughness: 0.05 }),
        -14,
        0.45,
        -9.6,
        0.75,
        2,
        0.75,
      );
      const wb = [];
      for (let i = 0; i < 5; i++) {
        wb.push(put(R.g, S3, mt(0xffffff, 0.1), -14, 0, -9.1, 0.09));
      }
      R.anim((t) =>
        wb.forEach((b, i) => {
          b.position.y = -0.4 + ((t / 900 + i * 0.4) % 1.7);
        }),
      );
      R.box(3.2, 3, 2.4, beige, 13.6, -1.9, -9);
      R.box(3.3, 0.5, 2.5, dk, 13.6, -0.15, -9);
      const jam = R.box(0.7, 0.2, 0.06, R.light({ color: 0xff3a2a }, 0.95), 12.9, -0.1, -7.72);
      R.anim((t) => (jam.visible = t % 1000 < 600));
      for (let i = 0; i < 7; i++) {
        put(
          R.g,
          BX,
          mt(0xffffff, 0.95),
          12.4 + rs() * 2.6,
          -3.3 + i * 0.03,
          -6.6 + rs() * 1.4,
          0.7,
          0.02,
          1,
          0,
          rs() * 3,
        );
      }
      put(R.g, CY, mt(0xa5603c, 0.9), 14.4, -2.8, -4.6, 0.7, 1.2, 0.7);
      for (let i = 0; i < 8; i++) {
        const a = i * 0.8;
        put(
          R.g,
          CO3,
          mt(0x8a8348, 0.95),
          14.4 + Math.cos(a) * 0.6,
          -1.7,
          -4.6 + Math.sin(a) * 0.6,
          0.1,
          1.9,
          0.3,
          Math.sin(a) * 1.1,
          0,
          -Math.cos(a) * 1.1,
        );
      }
      R.box(0.12, 4.6, 6.2, dk, -16.3, 3.4, -4);
      const pp = R.add(
        new T.PlaneGeometry(5.8, 4.2),
        std(0xffffff, {
          map: words(580, 420, (c, w, h) => {
            const G = c.createLinearGradient(0, 0, 0, 300);
            G.addColorStop(0, '#ff9a56');
            G.addColorStop(1, '#5a4a8a');
            c.fillStyle = G;
            c.fillRect(0, 0, w, 310);
            c.fillStyle = '#2b2f55';
            c.beginPath();
            c.moveTo(0, 310);
            c.lineTo(190, 90);
            c.lineTo(330, 230);
            c.lineTo(440, 130);
            c.lineTo(w, 310);
            c.fill();
            c.fillStyle = '#111';
            c.fillRect(0, 300, w, 120);
            c.fillStyle = '#fff';
            c.textAlign = 'center';
            c.font = '600 54px serif';
            c.fillText('SYNERGY', w / 2, 358);
            c.font = '22px sans-serif';
            c.fillText('Whatever that means.', w / 2, 394);
          }),
          roughness: 0.7,
          metalness: 0,
        }),
        -16.2,
        3.4,
        -4,
      );
      pp.rotation.y = Math.PI / 2;
      put(R.g, CY, mt(0xfafafa, 0.6), 6, 5.9, -21.6, 1, 0.16, 1, Math.PI / 2);
      const h1 = put(R.g, BX, dk, 6, 6.2, -21.45, 0.08, 0.7, 0.05);
      R.anim((t, dt) => {
        h1.rotation.z -= dt * 0.4;
        h1.position.set(
          6 - Math.sin(h1.rotation.z) * 0.35,
          5.9 + Math.cos(h1.rotation.z) * 0.35,
          -21.45,
        );
      });

      for (let i = 0; i < 6; i++) {
        const x = -12.5 + i * 5;
        const c = [0xd9a066, 0xb98a5a, 0xe8d0a8, 0x9a8878, 0xc98a4a, 0xf0e6d6][i];
        critter(R, x + 0.9, -0.35, -15.2, 0.95, c, { ear: 'round', bob: 2 + (i % 3), ry: -0.35 });
        critter(R, x - 0.6, -0.2, -20, 0.9, [0xe8d0a8, 0x9a8878, 0xd9a066][i % 3], {
          ear: 'round',
          bob: 3 + (i % 2),
          ry: 0.2,
        });
        put(
          R.g,
          CY,
          mt([0xffffff, 0xd0342c, 0x2f6fb0][i % 3], 0.4),
          x - 1.5,
          -0.95,
          -13.8,
          0.2,
          0.4,
          0.2,
        );
      }
      const bn = sign(
        R,
        0,
        5.5,
        -19.5,
        15,
        2,
        (c, w, h) => {
          c.clearRect(0, 0, w, h);
          c.fillStyle = '#fffbe8';
          c.beginPath();
          c.moveTo(0, 10);
          c.quadraticCurveTo(w / 2, 70, w, 30);
          c.lineTo(w, h - 20);
          c.quadraticCurveTo(w / 2, h + 20, 0, h - 40);
          c.fill();
          c.font = '900 96px "Comic Sans MS","Chalkboard SE",sans-serif';
          c.textAlign = 'center';
          'CONGRATS ON 5 YEARS, DAVE'.split('').forEach((l, i, a) => {
            c.fillStyle = ['#ff4f6d', '#2ba6f0', '#ff9a1f', '#3bb54a'][i % 4];
            c.fillText(
              l,
              90 + (i * (w - 180)) / (a.length - 1),
              135 + Math.sin((i / a.length) * 3.14) * 22,
            );
          });
        },
        { cut: 1, rz: -0.035 },
      );
      R.anim((t) => (bn.rotation.z = -0.035 + Math.sin(t / 1900) * 0.008));
      for (const x of [-7.6, 7.3]) {
        for (let i = 0; i < 3; i++) {
          put(
            R.g,
            S3,
            mt([0xff6a7a, 0x5ab8ff, 0xffd84a][i], 0.4),
            x + (i - 1) * 0.7,
            6.1 + (i % 2) * 0.6,
            -19.3,
            0.5,
            0.62,
            0.5,
          );
        }
      }
      sign(
        R,
        -13.6,
        2.6,
        -14.3,
        3.4,
        2.2,
        text(
          '#1f7a4a',
          '#fff',
          '800 #px sans-serif',
          ['DAYS SINCE', 0.2, 40],
          ['LAST REORG', 0.4, 40],
          ['0', 0.75, 96],
        ),
      );
      R.box(0.1, 3, 0.1, mt(0x6a7276), -13.6, 0.4, -14.4);
      R.box(6, 3.7, 0.14, mt(0xdfe3e4, 0.5), 12.2, 2.5, -14.4);
      sign(R, 12.2, 2.5, -14.3, 5.7, 3.4, (c, w, h) => {
        c.fillStyle = '#fbfcfb';
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#222';
        c.font = '700 40px "Comic Sans MS",sans-serif';
        c.fillText('Q3 MORALE', 34, 58);
        c.strokeStyle = '#333';
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(50, 90);
        c.lineTo(50, 300);
        c.lineTo(530, 300);
        c.stroke();
        c.strokeStyle = '#d0342c';
        c.lineWidth = 9;
        c.beginPath();
        c.moveTo(60, 110);
        c.lineTo(160, 150);
        c.lineTo(230, 135);
        c.lineTo(340, 235);
        c.lineTo(420, 225);
        c.lineTo(520, 330);
        c.stroke();
        c.fillStyle = '#d0342c';
        c.font = '30px "Comic Sans MS",sans-serif';
        c.fillText('pizza party here', 210, 112);
      });
      for (let i = 0; i < 4; i++) {
        -16 + i * 0;
        -12.6 + i * 1.5;
        put(
          R.g,
          BX,
          mt([0x7f8b90, 0x8f9a9c][i % 2], 0.5, 0.4),
          15.2,
          -1.6,
          -13.8 - i * 1.7,
          1.6,
          3.6,
          1.5,
        );
        for (let k = 0; k < 3; k++) {
          put(
            R.g,
            BX,
            mt(0xc9cfd1, 0.3, 0.7),
            14.37,
            -0.4 - k * 1.15,
            -13.8 - i * 1.7,
            0.05,
            0.1,
            0.5,
          );
        }
      }
      put(R.g, BX, mt(0xb98a55, 0.95), 15, 0.6, -14.6, 1.4, 0.9, 1.2, 0, 0.2);

      R.box(2.9, 0.05, 2.9, mt(0x15181a, 1), 9.4, 7.53, -8.6, R.top);
      for (let i = 0; i < 5; i++) {
        const p = [];
        for (let k = 0; k < 5; k++) {
          p.push(
            V3(
              9 + rs() * 1.2 + Math.sin(k + i) * 0.3,
              7.6 - k * 0.55 * (1 + i * 0.12),
              -8.8 + rs() * 0.6,
            ),
          );
        }
        put(
          R.top,
          new T.TubeGeometry(new T.CatmullRomCurve3(p), 14, 0.045, 5),
          mt([0xd0342c, 0x2f6fb0, 0xe0b040, 0x222222][i % 4], 0.6),
          0,
          0,
          0,
        );
      }
      const spk = halo(R, 9.6, 4.9, -8.6, 3, 0x9fd8ff, 0);
      R.anim((t) => (spk.material.opacity = Math.sin(t / 61) > 0.9 && t % 4200 < 700 ? 0.9 : 0));
      sign(
        R,
        -10,
        6.3,
        -13,
        2.6,
        1,
        text('#7a0f0f', '#ffd9d0', '900 #px "Arial Black",sans-serif', ['EXIT?', 0.54, 62]),
        { glow: 1 },
      );
      halo(R, -10, 6.3, -12.8, 5, 0xff3a2a, 0.35);
      for (let i = 0; i < 5; i++) {
        sign(
          R,
          [-6, -1.2, 3.4, 8.2, -15][i],
          [-0.9, -0.7, -1, -0.8, -0.9][i],
          -14.45,
          1,
          1.3,
          text(
            ['#fff', '#fff4b0', '#ffd0d8', '#d8f0ff', '#fff'][i],
            '#333',
            '700 #px sans-serif',
            [['MEMO', 'RE: MEMO', 'NO FISH', 'MY LUNCH', 'SMILE'][i], 0.3, 21],
            ['~~~~~~', 0.55, 20],
            ['~~~~', 0.72, 20],
          ),
          { rz: (rs() - 0.5) * 0.2 },
        );
      }
      put(R.g, BX, dk, -12.6, -1.9, -7.4, 2.6, 3, 1.3, 0, 0.5);
      put(R.g, BX, mt(0x8a1f1f, 0.4), -12.5, 0.2, -7.4, 1, 1.2, 0.9, 0, 0.5);
      put(R.g, CY, mt(0x2a1408, 0.1), -12.2, -0.1, -6.9, 0.28, 0.5, 0.28);
      for (let i = 0; i < 9; i++) {
        put(
          R.g,
          CY,
          mt(0xf6f4ee, 0.7),
          -13.4 + (i % 3) * 0.26,
          -0.25 + Math.floor(i / 3) * 0.18,
          -7.9,
          0.12,
          0.18,
          0.12,
        );
      }
      const st = [];
      for (let i = 0; i < 3; i++) {
        st.push(halo(R, -12.2, 0.6, -6.9, 1.2, 0xffffff, 0.2));
      }
      R.anim((t) =>
        st.forEach((s, i) => {
          const k = (t / 2400 + i / 3) % 1;
          s.position.y = 0.3 + k * 1.6;
          s.material.opacity = 0.22 * (1 - k);
        }),
      );
      put(R.g, CY, mt(0xc4221a, 0.35, 0.2), 9.4, -2.4, -13.2, 0.35, 1.7, 0.35);
      put(R.g, CY, dk, 9.4, -1.4, -13.2, 0.13, 0.4, 0.13);
      const cm = mt(0x3d5a66, 0.9);
      const cl = mt(0x23272a, 0.5, 0.4);
      for (const [x, z] of [
        [-8.1, -1.6],
        [-7.8, 2.6],
        [8.1, -1.6],
        [7.8, 2.6],
      ]) {
        chair(R, x, z, cm, cl);
      }
      const cs = new T.Shape();
      const q2 = 2.6;
      const X = 8;
      const Z = 5.7;
      cs.moveTo(-X + q2, -Z);
      cs.lineTo(X - q2, -Z);
      cs.quadraticCurveTo(X, -Z, X, -Z + q2);
      cs.lineTo(X, Z - q2);
      cs.quadraticCurveTo(X, Z, X - q2, Z);
      cs.lineTo(-X + q2, Z);
      cs.quadraticCurveTo(-X, Z, -X, Z - q2);
      cs.lineTo(-X, -Z + q2);
      cs.quadraticCurveTo(-X, -Z, -X + q2, -Z);
      const ct = (m, y, k, d) => {
        const g = new T.ExtrudeGeometry(cs, { depth: d, bevelEnabled: false, curveSegments: 10 });
        const a = put(R.g, g, m, 0, y, 0, k, k, 1, Math.PI / 2);
        return a;
      };
      ct(mt(0xc2ad86, 0.4), 0, 1, 0.16);
      ct(dk, -0.16, 0.992, 0.16);
      for (const x of [-4.6, 4.6]) {
        put(R.g, BX, dk, x, -1.8, 0, 0.5, 3, 2);
        put(R.g, BX, dk, x, -3.25, 0, 0.8, 0.2, 6);
      }
      put(R.g, CO3, dk, 6.4, 0.12, 3.4, 0.7, 0.4, 0.7);
      bulb(R, 6.4, 0.33, 3.4, 0.05, 0x4aff6a, 16, 0.6);
      for (const [x, z] of [
        [-6.6, 3.2],
        [-6.2, -2.8],
        [6.4, -2.6],
      ]) {
        put(R.g, BX, mt(0xffffff, 0.9), x, 0.03, z, 1.2, 0.04, 1.6, 0, rs());
        put(
          R.g,
          CY,
          mt([0xffffff, 0xd0342c, 0x2f6fb0][Math.abs(x | 0) % 3], 0.4),
          x + 0.2,
          0.3,
          z + 1.2,
          0.26,
          0.55,
          0.26,
        );
      }
      R.own = 1;
      return R;
    },
    yacht: () => {
      const R = kit();
      const wh = mt(0xf4f3f0, 0.16, 0.08);
      const gd = mt(0xe0b04a, 0.16, 0.95);
      const dk = mt(0x10131f, 0.1, 0.4);
      std(0xffffff, {
        roughness: 0.08,
        metalness: 0.12,
        map: tex(
          512,
          512,
          (c, w, h) => {
            for (let x = 0; x < 2; x++) {
              for (let y = 0; y < 2; y++) {
                c.fillStyle = (x + y) % 2 ? '#17192a' : '#efe9de';
                c.fillRect(x * 256, y * 256, 256, 256);
              }
            }
            for (let i = 0; i < 40; i++) {
              c.strokeStyle = ['rgba(217,169,63,.35)', 'rgba(150,150,170,.3)'][i % 2];
              c.lineWidth = 1 + rs() * 2;
              let x = rs() * w;
              let y = rs() * h;
              c.beginPath();
              c.moveTo(x, y);
              for (let k = 0; k < 6; k++) {
                x += (rs() - 0.5) * 70;
                y += rs() * 50;
                c.lineTo(x, y);
              }
              c.stroke();
            }
          },
          5,
          7,
        ),
      });
      R.sky(
        [
          [0, '#04061a'],
          [0.3, '#0d1440'],
          [0.44, '#2c2a6a'],
          [0.51, '#7a4a86'],
          [0.54, '#d0805a'],
          [1, '#060a1c'],
        ],
        (c, w, h) => {
          for (let i = 0; i < 500; i++) {
            c.fillStyle = `rgba(255,255,255,${rs() * 0.9})`;
            c.fillRect(rs() * w, rs() * h * 0.4, 1.4, 1.4);
          }
        },
      );

      const wt = tex(
        512,
        512,
        (c, w, h) => {
          c.fillStyle = '#0a1436';
          c.fillRect(0, 0, w, h);
          for (let i = 0; i < 700; i++) {
            c.fillStyle = [
              'rgba(255,200,110,.5)',
              'rgba(120,150,255,.35)',
              'rgba(255,120,150,.3)',
              'rgba(10,16,40,.6)',
            ][i % 4];
            c.fillRect(rs() * w, rs() * h, 6 + rs() * 36, 1.5);
          }
        },
        14,
        14,
      );
      ground(R, mt(0xffffff, 0.12, 0.5, { map: wt }), -10, 240);
      R.anim((t) => {
        wt.offset.set(Math.sin(t / 7000) * 0.03, t / 16000);
        R.sway = Math.sin(t / 2600) * 0.009 + Math.sin(t / 4100) * 0.005;
      });

      const hs = new T.Shape();
      hs.moveTo(-130, -12);

      const ht = (x) =>
        13 +
        15 * Math.exp(-((x + 34) ** 2) / 900) +
        22 * Math.exp(-((x - 40) ** 2) / 1300) +
        3 * Math.sin(x / 7) +
        2 * Math.sin(x / 3.1);
      for (let x = -130; x <= 130; x += 3) {
        hs.lineTo(x, ht(x));
      }
      hs.lineTo(130, -12);
      R.add(new T.ShapeGeometry(hs), R.light({ color: 0x141433 }, 0.8), 0, 0, -96);
      const hw = [0xffd58a, 0xffb95a, 0xfff0c8, 0xff9a5a, 0xbfd4ff];
      const hm = new T.InstancedMesh(BX, R.light({ color: 0xffffff }, 0.85), 1500);
      const q = new T.Object3D();
      for (let i = 0; i < 1500; i++) {
        const x = -95 + rs() * 190;
        const k = Math.pow(rs(), 2) * 0.93;
        const y = -8.5 + k * (ht(x) + 5);
        q.position.set(x, y, -95 + rs() * 0.5 + (1 - k) * 14);
        const s = 0.16 + rs() * 0.3;
        q.scale.set(s * (1 + rs()), s, 0.1);
        q.updateMatrix();
        hm.setMatrixAt(i, q.matrix);
        hm.setColorAt(i, lin(hw[Math.floor(rs() * 5)]));
      }
      hm.frustumCulled = false;
      R.g.add(hm);
      for (let i = 0; i < 34; i++) {
        halo(
          R,
          -85 + i * 5.2,
          -5 + rs() * 9,
          -80,
          9 + rs() * 7,
          [0xffb45a, 0xff8a4a, 0xffd890][i % 3],
          0.3,
        );
      }
      mt(0xd9c2a4, 0.8);
      const wl = R.light(
        {
          map: tex(128, 128, (c, w, h) => {
            c.fillStyle = '#4a3a4a';
            c.fillRect(0, 0, w, h);
            for (let x = 0; x < 6; x++) {
              for (let y = 0; y < 6; y++) {
                c.fillStyle =
                  rs() < 0.75 ? ['#ffd890', '#ffc060', '#fff0c8'][Math.floor(rs() * 3)] : '#2a2436';
                c.beginPath();
                c.arc(x * 21 + 11, y * 21 + 9, 5, Math.PI, 0);
                c.fill();
                c.fillRect(x * 21 + 6, y * 21 + 9, 10, 8);
              }
            }
          }),
        },
        0.85,
      );
      many(R, BX, wl, 46, (q, i) => {
        const w = 4 + rs() * 4;
        const h = 6 + rs() * 9;
        q.position.set(-78 + i * 3.5, -10 + h / 2, -72 - rs() * 8);
        q.scale.set(w, h, 4);
      });

      const cs = new T.Group();
      cs.position.set(0, -9, -64);
      R.g.add(cs);
      put(cs, BX, wl, 0, 4.6, 0, 24, 9, 6);
      for (const x of [-10, 0, 10]) {
        put(cs, BX, wl, x, 6, 1, 5, 12, 6);
        put(
          cs,
          new T.SphereGeometry(1, 24, 12, 0, 6.3, 0, 1.57),
          mt(0x3f8f7a, 0.4, 0.5),
          x,
          12,
          1,
          3,
          3.4,
          3,
        );
        put(cs, CO3, gd, x, 16, 1, 0.3, 2.4, 0.3);
        halo(R, x, 9, 5, 13, 0xffb860, 0.45, cs);
      }
      sign(R, 0, 11.2, 4.4, 20, 3.2, neonT('GRAND HOTEL', '#ffb52e', 180, 'Georgia,serif'), {
        glow: 1,
        p: cs,
      });
      for (let i = 0; i < 9; i++) {
        const b = glow({
          color: 0xfff0c0,
          transparent: true,
          opacity: 0.1,
          blending: T.AdditiveBlending,
          depthWrite: false,
          side: T.DoubleSide,
        });
        const g = new T.CylinderGeometry(3, 0.3, 60, 14, 1, true);
        g.translate(0, 30, 0);
        if (i < 4) {
          const l = R.add(g, b, -14 + i * 9.3, -4, -66);
          R.anim((t) => {
            l.rotation.z = Math.sin(t / 2600 + i * 1.6) * 0.5;
            l.rotation.x = -0.12;
          });
        }
      }

      const yt = (x, z, s, ry) => {
        const g = new T.Group();
        g.position.set(x, -9.6, z);
        g.scale.setScalar(s);
        g.rotation.y = ry;
        R.g.add(g);
        put(g, BX, wh, 0, 1, 0, 3.2, 2, 13);
        put(g, CO3, wh, 0, 1, 8.2, 1.6, 4, 1, 1.57);
        for (let k = 0; k < 3; k++) {
          put(g, BX, wh, 0, 2.7 + k * 1.4, -1 - k * 0.8, 2.8 - k * 0.4, 0.3, 9 - k * 2);
          put(
            g,
            BX,
            R.light({ color: 0xffe0a0 }, 0.9),
            0,
            2.1 + k * 1.4,
            -1 - k * 0.8,
            2.6 - k * 0.4,
            0.8,
            8.6 - k * 2,
          );
        }
        halo(R, 0, 3, 0, 16, 0xffc070, 0.4, g);
        R.anim((t) => (g.position.y = -9.6 + Math.sin(t / 1500 + x) * 0.14));
      };
      yt(-26, -40, 1, 1.2);
      yt(27, -44, 1.15, -1.1);
      yt(-44, -56, 1.2, 1.5);
      yt(46, -58, 1, -1.6);
      yt(-14, -54, 0.7, 1.3);
      yt(17, -56, 0.65, -1.4);

      const fw = [];
      for (let k = 0; k < 6; k++) {
        const n = 90;
        const p = new Float32Array(n * 3);
        const d = [];
        const g = new T.BufferGeometry();
        for (let i = 0; i < n; i++) {
          const u = rs() * 2 - 1;
          const a = rs() * 6.283;
          const s = Math.sqrt(1 - u * u);
          const v = 0.75 + rs() * 0.25;
          d.push([Math.cos(a) * s * v, u * v, Math.sin(a) * s * v]);
        }
        g.setAttribute('position', new T.BufferAttribute(p, 3));
        const m = new T.PointsMaterial({
          color: [0xff5a7a, 0xffd05a, 0x5affd0, 0x8a9aff, 0xff9a4a, 0xffffff][k],
          size: 0.75,
          map: softT,
          transparent: true,
          blending: T.AdditiveBlending,
          depthWrite: false,
          fog: false,
          toneMapped: false,
        });
        const o = new T.Points(g, m);
        o.frustumCulled = false;
        R.g.add(o);
        const h = halo(R, 0, 0, 0, 20, m.color, 0);
        fw.push([o, d, k, h]);
      }
      R.anim((t) =>
        fw.forEach(([o, d, k, h]) => {
          const P = 5200;
          const c = Math.floor((t + k * 870) / P);
          const u = ((t + k * 870) % P) / P;
          const X = (rnd(c * 7 + k, 1) - 0.5) * 74;
          const Y = 17 + rnd(c * 7 + k, 2) * 13;
          const rr = u < 0.12 ? 0 : 11 * (1 - Math.exp(-(u - 0.12) * 5));
          const a = o.geometry.attributes.position;
          for (let i = 0; i < d.length; i++) {
            a.array[i * 3] = X + d[i][0] * rr;
            a.array[i * 3 + 1] =
              u < 0.12 ? -6 + (Y + 6) * (u / 0.12) : Y + d[i][1] * rr - (u - 0.12) ** 2 * 9;
            a.array[i * 3 + 2] = -60 + d[i][2] * rr;
          }
          a.needsUpdate = true;
          o.material.opacity = u < 0.12 ? 0.9 : Math.max(0, 1.15 - u * 1.25);
          h.position.set(X, Y, -60);
          h.material.opacity = u > 0.12 && u < 0.4 ? 0.55 * (1 - (u - 0.12) / 0.28) : 0;
        }),
      );

      const HW = (z) => (z > -6 ? 13.5 : 13.5 * (1 - Math.pow(Math.min(1, (-6 - z) / 34), 1.9)));
      const E = [];
      for (let k = 0; k <= 46; k++) {
        const z = 33 - (k / 46) * 73;
        E.push([HW(z), z]);
      }
      for (let k = 1; k <= 8; k++) {
        E.push([HW(-37 + k * -0.375) * 1, -37 - k * 0.375]);
      }
      E.sort((a, b) => b[1] - a[1]);
      const s = new T.Shape();
      E.forEach(([x, z], k) => (k ? s.lineTo(x, z) : s.moveTo(x, z)));
      [...E].reverse().forEach(([x, z]) => s.lineTo(-x, z));
      const dg = new T.ShapeGeometry(s);
      const uv = dg.attributes.uv;
      const dp = dg.attributes.position;
      for (let k = 0; k < uv.count; k++) {
        uv.setXY(k, dp.getY(k) / 11, dp.getX(k) / 6);
      }
      const tk = std(0xffffff, {
        roughness: 0.5,
        metalness: 0,
        side: T.DoubleSide,
        map: tex(512, 512, (c, w, h) => {
          for (let k = 0; k < 10; k++) {
            const Y = (k * h) / 10;
            c.fillStyle = ['#c08a54', '#b57e49', '#c9955f'][k % 3];
            c.fillRect(0, Y, w, h / 10);
            for (let j = 0; j < 22; j++) {
              c.fillStyle = `rgba(${rs() < 0.5 ? '90,50,20' : '255,225,180'},.1)`;
              c.fillRect(rs() * w - 60, Y + (rs() * h) / 10, 60 + rs() * 260, 1 + rs() * 2);
            }
            c.fillStyle = '#2a1a10';
            c.fillRect(0, Y, w, 4);
            c.fillRect(rs() * w, Y, 4, h / 10);
          }
        }),
      });
      put(R.g, dg, tk, 0, -3.4, 0).rotation.x = Math.PI / 2;
      const hu = put(
        R.g,
        new T.ExtrudeGeometry(s, { depth: 8, bevelEnabled: false }),
        wh,
        0,
        -3.45,
        0,
      );
      hu.rotation.x = Math.PI / 2;
      const strip = (f, m) => {
        const v = [];
        const u = [];
        const ix = [];
        E.forEach(([x, z], k) => {
          const [a, b] = f(x, z, k / (E.length - 1));
          v.push(...a, ...b);
          u.push(k * 0.5, 0, k * 0.5, 1);
          if (k) {
            const n = k * 2;
            ix.push(n - 2, n - 1, n, n, n - 1, n + 1);
          }
        });
        const g = new T.BufferGeometry();
        g.setAttribute('position', new T.Float32BufferAttribute(v, 3));
        g.setAttribute('uv', new T.Float32BufferAttribute(u, 2));
        g.setIndex(ix);
        g.computeVertexNormals();
        return put(R.g, g, m, 0, 0, 0);
      };
      const w2 = mt(0xf6f6f8, 0.25, 0.05, { side: T.DoubleSide });
      const mg = mt(0xf0ece2, 0.4, 0, { side: T.DoubleSide });
      const foT = tex(256, 128, (c, w, h) => {
        c.clearRect(0, 0, w, h);
        for (let k = 0; k < 420; k++) {
          const Y = Math.pow(rs(), 1.7) * h;
          c.fillStyle = `rgba(225,240,255,${(1 - Y / h) * 0.75})`;
          c.beginPath();
          c.ellipse(rs() * w, Y, 3 + rs() * 16, 1 + rs() * 2.4, 0, 0, 7);
          c.fill();
        }
      });
      const fo = glow({
        color: 0xc8dcff,
        map: foT,
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
      });
      R.anim((t) => (foT.offset.x = t / 900));
      for (const e of [-1, 1]) {
        strip(
          (x, z) => [
            [e * x, -3.45, z],
            [e * (x + 0.35), -2.1, z - 0.12],
          ],
          w2,
        );
        strip(
          (x, z) => [
            [e * x, -3.37, z],
            [e * Math.max(0, x - 0.8), -3.37, z + (x < 1 ? 0.6 : 0)],
          ],
          mg,
        );
        strip(
          (x, z, k) => [
            [e * (x - 0.4), -9.9, z],
            [e * (x + 3 + Math.max(0, -z + 33 < 73 ? (z + 40) * 0.42 : 0)), -9.88, z + 2],
          ],
          fo,
        ).castShadow = false;
        const P = (o) => new T.CatmullRomCurve3(E.map(([x, z]) => V3(e * (x + 0.35), o, z)));
        put(R.g, new T.TubeGeometry(P(-2.05), 150, 0.15, 8), tk, 0, 0, 0);
        for (const o of [-1.45, -0.8]) {
          put(R.g, new T.TubeGeometry(P(o), 150, o > -1 ? 0.075 : 0.04, 6), gd, 0, 0, 0);
        }
        const A = [];
        for (let z = 32; z > -39; z -= 2.1) {
          A.push([e * (HW(z) + 0.35), z]);
        }
        many(R, CY, gd, A.length, (q, k) => {
          q.position.set(A[k][0], -1.42, A[k][1]);
          q.scale.set(0.055, 1.3, 0.055);
        });
        many(R, S3, R.light({ color: 0xffe2a8 }, 0.95), A.length, (q, k) => {
          q.position.set(A[k][0], -0.66, A[k][1]);
          q.scale.setScalar(0.12);
        }).castShadow = false;
      }

      const pad = put(
        R.g,
        new T.CircleGeometry(6.4, 48),
        std(0xffffff, {
          roughness: 0.6,
          metalness: 0,
          map: tex(512, 512, (c, w) => {
            c.fillStyle = '#22345c';
            c.fillRect(0, 0, w, w);
            c.strokeStyle = '#ffffff';
            c.lineWidth = 16;
            c.beginPath();
            c.arc(w / 2, w / 2, 226, 0, 7);
            c.stroke();
            c.strokeStyle = '#e8c05a';
            c.lineWidth = 10;
            c.beginPath();
            c.arc(w / 2, w / 2, 170, 0, 7);
            c.stroke();
            c.fillStyle = '#fff';
            c.fillRect(172, 150, 42, 212);
            c.fillRect(298, 150, 42, 212);
            c.fillRect(172, 234, 168, 44);
          }),
        }),
        0,
        -3.34,
        -19,
      );
      pad.rotation.x = -Math.PI / 2;
      pad.castShadow = false;
      for (let k = 0; k < 16; k++) {
        const a = k * 0.3927;
        bulb(R, Math.cos(a) * 6.7, -3.22, -19 + Math.sin(a) * 6.7, 0.13, 0x5affb0, 9, 0.5);
      }
      for (const e of [-1, 1]) {
        put(R.g, CY, gd, e * 1.7, -2.8, -30, 0.55, 1.2, 0.55);
        put(R.g, CY, wh, e * 1.7, -2.2, -30, 0.75, 0.2, 0.75);
        for (let k = 0; k < 7; k++) {
          put(
            R.g,
            new T.TorusGeometry(0.24, 0.08, 6, 12),
            dk,
            e * (1.7 - k * 0.12),
            -3.2,
            -31 - k * 0.45,
            1,
            1,
            1,
            k % 2 ? 1.57 : 0.3,
          );
        }
        put(R.g, BX, wh, e * 8, -3.1, -12.6, 2.2, 0.55, 2.2);
        put(R.g, BX, dk, e * 8, -2.8, -12.6, 1.7, 0.1, 1.7);
      }
      put(R.g, CY, gd, 0, 0.4, -38.6, 0.1, 7.4, 0.1);
      const fg = sign(R, 1.9, 2.9, -38.6, 3.6, 2.1, (c, w, h) => {
        c.fillStyle = '#101a34';
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#e8c05a';
        c.font = '900 170px Georgia,serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('$', w / 2, h / 2);
      });
      R.anim((t) => (fg.rotation.y = Math.sin(t / 420) * 0.16));
      bulb(R, 0, 4.3, -38.6, 0.2, 0xffffff, 14, 0.7);

      const gm = std(0xfff0c0, {
        transparent: true,
        opacity: 0.6,
        roughness: 0.03,
        metalness: 0.2,
      });
      for (const e of [-1, 1]) {
        const cx = e * 9;
        const cz = -11.4;
        put(R.g, CY, wh, cx, -2.4, cz, 1.7, 2, 1.7);
        put(R.g, CY, gd, cx, -1.36, cz, 1.78, 0.1, 1.78);
        for (let k = 0; k < 5; k++) {
          const n = [12, 8, 5, 3, 1][k];
          const rr = [1.3, 0.92, 0.6, 0.32, 0][k];
          for (let i = 0; i < n; i++) {
            const a = (i / n) * 6.283;
            put(
              R.g,
              new T.CylinderGeometry(1, 0.45, 1, 10),
              gm,
              cx + Math.cos(a) * rr,
              -0.95 + k * 0.62,
              cz + Math.sin(a) * rr,
              0.2,
              0.5,
              0.2,
            );
          }
        }
        halo(R, cx, 0.6, cz, 7, 0xffd880, 0.5);
      }
      for (const [x, z, ry] of [
        [-5.2, -10.4, 0.3],
        [5.2, -10.4, -0.3],
      ]) {
        critter(R, x, -2.3, z, 1.1, 0x161a28, {
          beak: 1,
          wing: 1,
          bow: 0xe0b04a,
          bob: 6,
          ry,
          belly: 0xffffff,
        });
        put(R.g, CY, gd, x + (x < 0 ? 1.1 : -1.1), -1.5, z + 0.4, 0.65, 0.07, 0.65);
        for (let i = 0; i < 4; i++) {
          put(
            R.g,
            CY,
            gm,
            x + (x < 0 ? 1.1 : -1.1) + ((i % 2) - 0.5) * 0.5,
            -1.2,
            z + 0.2 + Math.floor(i / 2) * 0.4,
            0.09,
            0.5,
            0.09,
          );
        }
      }

      const he = new T.Group();
      const nb = mt(0x101a34, 0.12, 0.5);
      R.g.add(he);
      he.scale.setScalar(1.05);
      put(he, S3, nb, 0, 0.6, 0, 1.55, 1.5, 2.4);
      put(he, S3, R.light({ color: 0xffe6b0 }, 0.8), 0, 0.8, 1, 1.25, 1.05, 1.55);
      put(he, CO3, nb, 0, 0.9, -3.6, 0.62, 4.6, 0.62, -Math.PI / 2);
      put(he, BX, gd, 0, 1.6, -5.5, 0.12, 1.7, 0.8);
      for (const x of [-1.1, 1.1]) {
        put(he, CY, gd, x, -1.5, 0, 0.08, 4.4, 0.08, Math.PI / 2);
      }
      const ro = new T.Group();
      ro.position.y = 2.5;
      he.add(ro);
      for (const a of [0, 1.571]) {
        put(ro, BX, mt(0xc9d0e0, 0.4, 0.3), 0, 0, 0, 9, 0.06, 0.34, 0, a);
      }
      const rl = halo(R, 0, -0.9, 0, 5, 0xff2a2a, 0.9, he);
      const be = glow({
        color: 0xfff4d0,
        transparent: true,
        opacity: 0.14,
        blending: T.AdditiveBlending,
        depthWrite: false,
        side: T.DoubleSide,
      });
      const bg = new T.ConeGeometry(3, 16, 20, 1, true);
      bg.translate(0, -8, 0);
      const bc = put(he, bg, be, 0, -0.5, 1, 1, 1, 1, -0.25);
      bc.castShadow = false;
      R.anim((t, dt) => {
        ro.rotation.y += dt * 22;
        he.position.set(-10 + Math.sin(t / 5200) * 3, 11.5 + Math.sin(t / 1700) * 0.7, -30);
        he.rotation.set(0.08, 0.75 + Math.sin(t / 5200) * 0.3, Math.sin(t / 2300) * 0.08);
        rl.material.opacity = t % 900 < 450 ? 0.9 : 0.05;
      });

      {
        const bill = tex(512, 220, (c, w, h) => {
          c.fillStyle = '#cfe3c0';
          c.fillRect(0, 0, w, h);
          for (let k = 0; k < 26; k++) {
            c.strokeStyle = 'rgba(40,110,70,.22)';
            c.lineWidth = 2;
            c.beginPath();
            for (let x = 0; x <= w; x += 8) {
              c.lineTo(x, k * 9 + Math.sin(x / 22 + k * 0.7) * 6);
            }
            c.stroke();
          }
          c.strokeStyle = '#1f6b42';
          c.lineWidth = 12;
          c.strokeRect(10, 10, w - 20, h - 20);
          c.lineWidth = 3;
          c.strokeRect(24, 24, w - 48, h - 48);
          c.fillStyle = '#e6f2da';
          c.beginPath();
          c.ellipse(w / 2, h / 2, 62, 80, 0, 0, 7);
          c.fill();
          c.stroke();
          c.fillStyle = '#1f6b42';
          c.beginPath();
          c.ellipse(w / 2, h / 2 + 10, 34, 42, 0, 0, 7);
          c.fill();
          for (const e of [-1, 1]) {
            c.beginPath();
            c.moveTo(w / 2 + e * 32, h / 2 - 14);
            c.lineTo(w / 2 + e * 30, h / 2 - 52);
            c.lineTo(w / 2 + e * 6, h / 2 - 28);
            c.fill();
          }
          c.fillStyle = '#e6f2da';
          for (const e of [-1, 1]) {
            c.beginPath();
            c.arc(w / 2 + e * 14, h / 2 - 2, 11, 0, 7);
            c.fill();
          }
          c.fillStyle = '#1f6b42';
          for (const e of [-1, 1]) {
            c.beginPath();
            c.arc(w / 2 + e * 14, h / 2 - 2, 5, 0, 7);
            c.fill();
          }
          c.font = '900 62px Georgia,serif';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          for (const x of [96, w - 96]) {
            c.fillText('$1M', x, h / 2);
          }
          c.font = '700 17px Georgia,serif';
          c.fillText('BANK OF OWL', w / 2, 40);
        });
        const bm = std(0xffffff, { map: bill, roughness: 0.75, metalness: 0, side: T.DoubleSide });
        const sd = std(0xffffff, {
          roughness: 0.9,
          metalness: 0,
          map: tex(128, 64, (c, w, h) => {
            c.fillStyle = '#dbe8cd';
            c.fillRect(0, 0, w, h);
            for (let k = 0; k < 20; k++) {
              c.fillStyle = ['#8fb58a', '#b9d0ac', '#6f9a74'][k % 3];
              c.fillRect(0, k * 3.2, w, 1.2);
            }
            c.fillStyle = '#e0b04a';
            c.fillRect(w * 0.38, 0, w * 0.24, h);
          }),
        });
        const bun = [sd, sd, bm, bm, sd, sd];
        many(R, BX, bun, 430, (q, i) => {
          const k = Math.floor(i / 43);
          const n = i % 43;
          const ro2 = n < 27 ? 0 : 1;
          const m = ro2 ? 16 : 27;
          const a = ((ro2 ? n - 27 : n) / m) * 6.283 + k * 0.1;
          const d = (ro2 ? 3.7 : 5.55) - k * 0.02;
          q.position.set(Math.cos(a) * d, -3.25 + k * 0.305, Math.sin(a) * d);
          q.scale.set(1.75, 0.29, 0.98);
          q.rotation.y = -a + (rs() - 0.5) * 0.12 + (k % 2 ? 0.08 : 0);
        });
        put(R.g, CY, mt(0x3f7a55, 0.8), 0, -0.28, 0, 6.3, 0.1, 6.3);
        const flat = new T.PlaneGeometry(2, 0.86);
        flat.rotateX(-Math.PI / 2);
        const fan = (n, d, y0, tw, s) =>
          many(R, flat, bm, n, (q, i) => {
            const a = (i / n) * 6.283;
            q.position.set(Math.cos(a) * d, y0 + (i % 3) * 0.012 + i * 0.0002, Math.sin(a) * d);
            q.rotation.set(0, -a + tw, (rs() - 0.5) * 0.03);
            q.scale.setScalar(s);
          });
        fan(54, 5.5, -0.16, 0.35, 1.05);
        fan(46, 4.4, -0.12, -0.3, 1.05);
        fan(26, 2.6, -0.1, 0.3, 1.1);
        many(R, flat, bm, 16, (q) => {
          const a = rs() * 6.283;
          const d = rs() * 2;
          q.position.set(Math.cos(a) * d, -0.09 + rs() * 0.03, Math.sin(a) * d);
          q.rotation.y = rs() * 6;
        });
        for (const [x, z, n, a] of [
          [-6.05, 1.9, 5, 0.4],
          [-5.7, 3, 3, -0.2],
          [6.05, 1.7, 6, -0.5],
          [5.6, 3, 2, 0.3],
        ]) {
          for (let i = 0; i < n; i++) {
            put(
              R.g,
              BX,
              bun,
              x + (rs() - 0.5) * 0.1,
              0.06 + i * 0.27,
              z + (rs() - 0.5) * 0.1,
              1.3,
              0.25,
              0.72,
              0,
              a + (rs() - 0.5) * 0.25,
            );
          }
        }

        for (const e of [-1, 1]) {
          const P = [];
          for (let k = 0; k < 5; k++) {
            for (let a = 0; a < 3; a++) {
              for (let b = 0; b < 4; b++) {
                if (k < 4 || rs() < 0.5) {
                  P.push([e * 10.7 + (a - 1) * 1.45, -3.1 + k * 0.4, -6 + b * 0.84]);
                }
              }
            }
          }
          many(R, BX, bun, P.length, (q, i) => {
            q.position.set(P[i][0] + (rs() - 0.5) * 0.08, P[i][1], P[i][2]);
            q.scale.set(1.38, 0.38, 0.78);
            q.rotation.y = (rs() - 0.5) * 0.08;
          });
          put(R.g, BX, gd, e * 10.7, -3.35, -4.7, 4.8, 0.12, 3.8);
        }
        const N = 110;
        const fl = many(R, flat, bm, N, () => {});
        const fq = new T.Object3D();
        const F = [];
        for (let i = 0; i < N; i++) {
          F.push([(rs() - 0.5) * 36, rs() * 16, -20 + rs() * 19, 0.7 + rs() * 1.1, rs() * 6]);
        }
        fl.castShadow = false;
        R.anim((t) => {
          F.forEach(([x, y, z, v, a], i) => {
            const h = (y + 16 - (((t / 1000) * v) % 16)) % 16;
            fq.position.set(
              x + Math.sin(t / 1100 + a) * 1.7,
              h - 3.2,
              z + Math.cos(t / 1500 + a) * 0.8,
            );
            fq.rotation.set(Math.sin(t / 520 + a) * 0.9, a + t / 1300, Math.cos(t / 610 + a) * 0.9);
            fq.scale.setScalar(0.42);
            fq.updateMatrix();
            fl.setMatrixAt(i, fq.matrix);
          });
          fl.instanceMatrix.needsUpdate = true;
        });
      }
      R.own = 1;
      return R;
    },
  };
  const AR = makeAround({
    T,
    put,
    many,
    halo,
    tex,
    sign,
    text,
    neonT,
    critter,
    softT,
    mt,
    std,
    rs,
    S3,
    BX,
    CY,
    CO3,
    V3,
    glow,
    auto,
    planks,
    lin,
  });
  const wood = (a, b) =>
    std(0xffffff, { map: planks(a, b, 3, 2, 2), roughness: 0.25, metalness: 0.15 });
  const SKIN = {
    night: () => [
      wood('#5b4030', '#523828'),
      std(0x23272e, { metalness: 0.6 }),
      std(0x7a3a34, { roughness: 0.6, metalness: 0.05 }),
    ],
    slab: (id) =>
      std(
        {
          casino: 0x14804a,
          sunset: 0xd9785a,
          jet: 0x8fa0b0,
          dump: 0x7a5a38,
          garage: 0xd98a3a,
          diner: 0x2f8f88,
          cubes: 0x8a9a8c,
          yacht: 0xe0b04a,
        }[id],
        { roughness: 0.6, metalness: 0.05 },
      ),
  };
  return {
    set(id) {
      if (!built[id]) {
        built[id] = BUILD[id]();
        AR[id](built[id]);
        built[id].skin = SKIN[id] ? SKIN[id]() : [null, null, SKIN.slab(id)];
        sc.add(built[id].g);
      }
      for (const k in built) {
        if (k !== id) {
          const o = built[k];
          sc.remove(o.g);
          o.g.traverse((x) => {
            x.geometry && x.geometry.dispose();
            x.dispose && x.dispose();
            for (const m of [].concat(x.material || [])) {
              if (m.map && m.map !== softT) {
                m.map.dispose();
              }
              m.dispose();
            }
          });
          delete built[k];
        }
      }
      built[id].g.visible = true;
      now = built[id];
      const [t, b, s] = now.skin;
      for (const p of [parts.table, parts.base, parts.rim]) {
        p.visible = !now.own;
      }
      if (t) {
        parts.table.material = t;
        parts.base.material = b;
      }
      parts.slab.material = s;
      return now;
    },
    ceil: () => now && now.cy,
    sway: () => (now && now.sway) || 0,
    tick(t, dt, dim, camY, turn, camZ) {
      if (!now) {
        return;
      }
      now.top.visible = camY < 8.2;
      if (now.back) {
        now.back.visible = turn < 0.75 || camZ < 21;
      }
      dimK += ((dim ? 1 : 0) - dimK) * Math.min(1, dt * 2.5);
      for (const [m, c, d] of now.glows) {
        m.color.copy(c).multiplyScalar(1 - dimK * (1 - d));
      }
      now.tick && now.tick(t, dt);
      for (const f of now.acts) {
        f(t, dt);
      }
    },
  };
}
