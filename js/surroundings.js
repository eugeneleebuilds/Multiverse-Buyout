// The background scenery in each room.

function makeAround(K) {
  const {
    T,
    put,
    many,
    halo: hal,
    softT,
    tex,
    sign,
    text,
    neonT,
    critter,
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
  } = K;
  const F = -3.4;
  const PI = Math.PI;
  const PG = new T.PlaneGeometry(1, 1);
  const lerp = (a, b, k) => a + (b - a) * k;

  const halo = (R, x, y, z, s, c, o = 0.6, p = R.g) => {
    if (!p.userData.wall) {
      return hal(R, x, y, z, s, c, o, p);
    }
    const m = new T.Mesh(
      PG,
      new T.MeshBasicMaterial({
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
    m.position.set(x, y, Math.max(z, 0.6));
    m.scale.setScalar(s);
    p.add(m);
    return m;
  };
  const start = (R) => {
    const B = new T.Group();
    R.g.add(B);
    R.back = B;
    const f = (x, z, ry) => {
      const g = new T.Group();
      g.position.set(x, 0, z);
      g.rotation.y = ry;
      g.userData.wall = 1;
      B.add(g);
      return g;
    };
    return [B, f(-16.1, 8, PI / 2), f(16.1, 8, -PI / 2), f(0, 24.6, PI)];
  };
  const bx = (p, m, x, y, z, w, h, d, ry = 0, rz = 0) => put(p, BX, m, x, y, z, w, h, d, 0, ry, rz);
  const cr = (R, p, x, y, z, s, c, o) => {
    const g = critter(R, x, y, z, s, c, o);
    p.add(g);
    return g;
  };
  const pic = (R, p, x, y, z, w, h, f, o = {}) => sign(R, x, y, z, w, h, f, { p, ...o });
  const frame = (R, p, x, y, w, h, m, f, z = 0.1, o = {}) => {
    bx(p, m, x, y, z, w + 0.35, h + 0.35, 0.16);
    return pic(R, p, x, y, z + 0.1, w, h, f, o);
  };
  const lots = (R, p, geo, m, n, f, cols) => {
    const a = many(R, geo, m, n, f, cols);
    a.castShadow = false;
    p.add(a);
    return a;
  };
  const flame = (R, p, x, y, z, s = 1) => {
    for (let i = 0; i < 5; i++) {
      const f = put(
        p,
        CO3,
        R.light({ color: [0xffb62e, 0xff7a1a, 0xffde7a][i % 3] }, 0.95),
        x + (rs() - 0.5) * s * 0.9,
        y + s * 0.6,
        z + (rs() - 0.5) * s * 0.5,
        s * 0.26,
        s * 1.3,
        s * 0.26,
      );
      f.castShadow = false;
      R.anim((t) => (f.scale.y = s * (1 + 0.4 * Math.sin(t / 120 + i * 1.7))));
    }
    halo(R, x, y + s * 0.7, z + 0.3, s * 6, 0xff8a30, 0.55, p);
  };
  const bottles = (R, p, x, y, z, n, dx = 0.36) =>
    lots(
      R,
      p,
      CY,
      std(0xffffff, { transparent: true, opacity: 0.88, roughness: 0.05, metalness: 0 }),
      n,
      (q, i) => {
        const h = 0.8 + rs() * 0.5;
        q.position.set(x + i * dx, y + h / 2, z);
        q.scale.set(0.12, h, 0.12);
      },
      [0xb8702a, 0x3f7a4a, 0xd9b26a, 0xc23a4a, 0x3a6ab0],
    );
  const books = (R, p, x, y, z, w, rows, gap, m) => {
    for (let k = 0; k <= rows; k++) {
      bx(p, m, x, y + k * gap, z, w, 0.12, 1);
    }
    for (const e of [-1, 1]) {
      bx(p, m, x + (e * w) / 2, y + (rows * gap) / 2, z, 0.16, rows * gap, 1);
    }
    const P = [];
    for (let k = 0; k < rows; k++) {
      let u = -w / 2 + 0.15;
      while (u < w / 2 - 0.3) {
        const d = 0.13 + rs() * 0.17;
        if (rs() > 0.06) {
          P.push([x + u + d / 2, y + 0.06 + k * gap, d * 0.92, gap * (0.62 + rs() * 0.24)]);
        }
        u += d;
      }
    }
    lots(
      R,
      p,
      BX,
      std(0xffffff, { roughness: 0.75, metalness: 0 }),
      P.length,
      (q, i) => {
        const b = P[i];
        q.position.set(b[0], b[1] + b[3] / 2, z + 0.05);
        q.scale.set(b[2], b[3], 0.72);
      },
      [0x7d2a2a, 0x2b4a6b, 0x2f5a42, 0x8a6a34, 0x54304f, 0xb9a27c, 0x24242a],
    );
  };
  const sofa = (p, x, z, w, m, m2, ry = 0) => {
    const g = new T.Group();
    g.position.set(x, F, z);
    g.rotation.y = ry;
    p.add(g);
    bx(g, m, 0, 0.75, 0, w, 0.8, 2);
    bx(g, m, 0, 1.7, -0.8, w, 1.7, 0.55);
    for (const e of [-1, 1]) {
      bx(g, m, (e * w) / 2, 1.1, 0, 0.5, 1.5, 2);
    }
    for (const e of [-1, 1]) {
      bx(g, m2, e * w * 0.28, 1.65, -0.25, 0.95, 0.95, 0.3, 0, e * 0.2);
    }
    return g;
  };
  const plant = (p, x, z, h = 3.4, pot = 0xd8d4cc) => {
    put(p, CY, mt(pot, 0.7), x, F + 0.65, z, 0.75, 1.3, 0.75);
    const m = mt(0x2f6b45, 0.7, 0, { flatShading: true });
    for (let i = 0; i < 10; i++) {
      const a = i * 2.4;
      const l = h * (0.7 + rs() * 0.4);
      const t = 0.35 + rs() * 0.4;
      put(
        p,
        CO3,
        m,
        x + Math.sin(a) * t * l * 0.4,
        F + 1.2 + l * 0.45,
        z + Math.cos(a) * t * l * 0.4,
        0.28,
        l,
        0.1,
        Math.cos(a) * t,
        a * 0.2,
        -Math.sin(a) * t,
      );
    }
  };
  const palm = (R, p, x, z, h, ln = 0.6) => {
    const q = [V3(x, F, z), V3(x + ln * 0.3, F + h * 0.5, z), V3(x + ln, F + h, z)];
    put(p, new T.TubeGeometry(new T.CatmullRomCurve3(q), 12, 0.22, 7), mt(0x7a5638, 0.95), 0, 0, 0);
    const c = new T.Group();
    c.position.copy(q[2]);
    p.add(c);
    const mm = [
      mt(0x3f8f4a, 0.8, 0, { flatShading: true }),
      mt(0x357a42, 0.8, 0, { flatShading: true }),
    ];
    for (let k = 0; k < 10; k++) {
      const a = k * 0.628;
      const v = [];
      for (let i = 0; i < 5; i++) {
        const u = i / 4;
        v.push(
          V3(Math.cos(a) * u * 3.2, 0.75 * Math.sin(u * 2.6) - u * u * 1.5, Math.sin(a) * u * 3.2),
        );
      }
      put(c, new T.TubeGeometry(new T.CatmullRomCurve3(v), 8, 0.3, 4), mm[k % 2], 0, 0, 0);
    }
    R.anim((t) => (c.rotation.z = Math.sin(t / 1400 + x) * 0.05));
  };

  const skyline = (R, p, o) => {
    for (let k = 0; k < 3; k++) {
      const cs = 12 + k * 3;
      const rw = (o.rows || 46) + k * 6;
      const m = R.light(
        {
          map: tex(cs * 8, rw * 8, (c, w, h) => {
            c.fillStyle = o.wall[k % o.wall.length];
            c.fillRect(0, 0, w, h);
            for (let x = 0; x < cs; x++) {
              for (let y = 0; y < rw; y++) {
                if (rs() > o.lit) {
                  continue;
                }
                c.fillStyle = o.win[Math.floor(rs() * o.win.length)];
                c.globalAlpha = 0.45 + rs() * 0.55;
                c.fillRect(x * 8 + 2, y * 8 + 2, k % 2 ? 5 : 4, 4);
              }
            }
            c.globalAlpha = 1;
          }),
        },
        0.5,
      );
      const n = Math.ceil(o.n / 3);
      lots(R, p, BX, m, n, (q, i) => {
        const a = o.a[0] + (o.a[1] - o.a[0]) * ((i + rs() * 0.8 + k / 3) / n);
        const d = o.r[0] + rs() * (o.r[1] - o.r[0]);
        let t = o.h[0] + rs() * rs() * (o.h[1] - o.h[0]);
        const w = (o.w || 5) + rs() * (o.w || 5);
        if (o.taper && Math.abs(a) > o.taper) {
          t = lerp(t, -22, ((Math.abs(a) - o.taper) / (o.a[1] - o.taper)) * 0.8);
        }
        q.position.set(Math.sin(a) * d, (t + o.base) / 2, Math.cos(a) * d);
        q.scale.set(w, t - o.base, w);
        q.rotation.y = a;
      });
    }
  };
  const boom = (R, p, x, y, z, c, ph, s = 9) => {
    const n = 90;
    const v = [];
    const g = new T.BufferGeometry();
    const a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const u = rs() * 2 - 1;
      const b = rs() * 6.283;
      const q = Math.sqrt(1 - u * u) * (0.75 + rs() * 0.25);
      v.push([Math.cos(b) * q, u, Math.sin(b) * q]);
    }
    g.setAttribute('position', new T.BufferAttribute(a, 3));
    const m = new T.PointsMaterial({
      color: c,
      size: 0.7,
      transparent: true,
      depthWrite: false,
      fog: false,
      toneMapped: false,
      blending: T.AdditiveBlending,
    });
    const e = new T.Points(g, m);
    e.frustumCulled = false;
    e.position.set(x, y, z);
    p.add(e);
    R.anim((t) => {
      const k = ((t / 3600 + ph) % 1) * 1.5;
      e.visible = k < 1;
      if (k >= 1) {
        return;
      }
      const r = s * (1 - Math.pow(1 - k, 3));
      for (let i = 0; i < n; i++) {
        a[i * 3] = v[i][0] * r;
        a[i * 3 + 1] = v[i][1] * r - k * k * 4;
        a[i * 3 + 2] = v[i][2] * r;
      }
      g.attributes.position.needsUpdate = true;
      m.opacity = 1 - k * k;
    });
  };
  const string = (R, p, a, b, sag, n, cols) => {
    const q = [];
    for (let i = 0; i <= n; i++) {
      const k = i / n;
      q.push(
        V3(
          a[0] + (b[0] - a[0]) * k,
          a[1] + (b[1] - a[1]) * k - Math.sin(k * PI) * sag,
          a[2] + (b[2] - a[2]) * k,
        ),
      );
    }
    put(
      p,
      new T.TubeGeometry(new T.CatmullRomCurve3(q), n * 2, 0.03, 4),
      mt(0x1a1a1a, 0.9),
      0,
      0,
      0,
    );
    cols.forEach((c, j) =>
      lots(R, p, S3, R.light({ color: c }, 0.9), Math.floor(n / cols.length), (o, i) => {
        const v = q[Math.min(n, i * cols.length + j + 1)];
        o.position.set(v.x, v.y - 0.16, v.z);
        o.scale.setScalar(0.15);
      }),
    );
  };
  const cityPic = (sky, wall, win) => (c, w, h) => {
    const G = c.createLinearGradient(0, 0, 0, h);
    sky.forEach((s, i) => G.addColorStop(i / (sky.length - 1), s));
    c.fillStyle = G;
    c.fillRect(0, 0, w, h);
    for (let L = 0; L < 3; L++) {
      let x = -10;
      while (x < w) {
        const bw = 40 + rs() * 60;
        const bh = h * (0.25 + rs() * 0.4) * (1.25 - L * 0.28);
        c.fillStyle = wall[L];
        c.fillRect(x, h - bh, bw, bh);
        for (let a = x + 6; a < x + bw - 6; a += 11) {
          for (let b = h - bh + 8; b < h; b += 13) {
            if (rs() < 0.42) {
              c.fillStyle = win[Math.floor(rs() * win.length)];
              c.fillRect(a, b, 5, 7);
            }
          }
        }
        x += bw + rs() * 14;
      }
    }
  };
  const poster = (bg, fg, big, small, draw) => (c, w, h) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    draw && draw(c, w, h);
    c.fillStyle = fg;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    let z = w * 0.2;
    c.font = `900 ${z}px "Arial Black",Impact,sans-serif`;
    z = Math.min(z, (z * w * 0.88) / c.measureText(big).width);
    c.font = `900 ${z}px "Arial Black",Impact,sans-serif`;
    c.fillText(big, w / 2, h * 0.76);
    let y = w * 0.075;
    c.font = `600 ${y}px Arial,sans-serif`;
    y = Math.min(y, (y * w * 0.88) / c.measureText(small).width);
    c.font = `600 ${y}px Arial,sans-serif`;
    c.fillText(small, w / 2, h * 0.9);
  };
  const rays = (a, b) => (c, w, h) => {
    c.save();
    c.translate(w / 2, h * 0.4);
    for (let i = 0; i < 20; i++) {
      c.fillStyle = i % 2 ? a : b;
      c.beginPath();
      c.moveTo(0, 0);
      c.arc(0, 0, w * 1.5, i * 0.314, (i + 1) * 0.314);
      c.fill();
    }
    c.restore();
  };

  return {
    dump(R) {
      const [B] = start(R);
      const dirt = mt(0x54402f, 1, 0, { flatShading: true });
      const ru = mt(0x8a4a2a, 0.9, 0.2);
      const bk = mt(0x15120f, 0.9);
      const J = [];
      const ic = new T.IcosahedronGeometry(1, 1);
      const heap = (a, d, w, h) => {
        const x = Math.sin(a) * d;
        const z = Math.cos(a) * d;
        put(B, ic, dirt, x, F - 0.4, z, w, h, w, 0, rs() * 6);
        const n = Math.round(w * 5);
        for (let i = 0; i < n; i++) {
          const b = rs() * 6.283;
          const u = rs() * 0.95;
          const q = Math.sqrt(1 - u * u);
          J.push([
            x + Math.cos(b) * w * q * 0.95,
            F - 0.4 + u * h * 0.96,
            z + Math.sin(b) * w * q * 0.95,
          ]);
        }
      };
      for (let i = 0; i < 9; i++) {
        const a = -1.75 + i * 0.4375;
        if (Math.abs(a) > 0.3 && !(a > 0.3 && a < 0.7)) {
          heap(a, 23 + rs() * 4, 4.2 + rs() * 2, 3.6 + rs() * 2.4);
        }
      }
      for (let i = 0; i < 13; i++) {
        heap(-2 + i * 0.333, 39 + rs() * 8, 7 + rs() * 3, 7 + rs() * 6);
      }
      lots(
        R,
        B,
        BX,
        std(0xffffff, { roughness: 0.8, metalness: 0.05 }),
        J.length,
        (q, i) => {
          q.position.set(...J[i]);
          q.rotation.set(rs() * 6, rs() * 6, rs() * 6);
          q.scale.set(0.3 + rs() * 0.7, 0.25 + rs() * 0.5, 0.3 + rs() * 0.6);
        },
        [0xc23a2a, 0x3a6ab0, 0x3f8f4a, 0xd9b23a, 0xd8d2c4, 0x8a8f98, 0xb0793a],
      );
      skyline(R, B, {
        wall: ['#1a0e14', '#22121a', '#140a10'],
        win: ['#ffd890', '#fff0c0', '#8ad8ff'],
        lit: 0.5,
        a: [-0.75, 0.75],
        n: 54,
        r: [78, 95],
        h: [12, 44],
        base: -6,
        w: 4,
      });
      halo(R, 0, 12, 88, 70, 0xffc070, 0.35, B);
      for (let i = 0; i < 7; i++) {
        const a = [-1.75, -1.45, -1.12, -0.92, 0.95, 1.3, 1.65][i];
        const x = Math.sin(a) * 66;
        const z = Math.cos(a) * 66;
        const h = 24 + rs() * 14;
        put(B, new T.CylinderGeometry(1.7, 2.6, 1, 14), bk, x, F + h / 2, z, 1, h, 1);
        halo(R, x, F + h, z, 5, 0xff3a20, 0.7, B);
        for (let k = 0; k < 4; k++) {
          const s = halo(R, x, F + h, z, 8, 0x8a5a3a, 0.2, B);
          R.anim((t) => {
            const u = (t / 9000 + k / 4 + i * 0.13) % 1;
            s.position.set(x + u * 9, F + h + u * 13, z);
            s.scale.setScalar(4 + u * 13);
            s.material.opacity = 0.28 * (1 - u);
          });
        }
      }

      for (const e of [-1, 1]) {
        put(B, CY, ru, e * 5.2, -0.2, 24, 0.22, 6.4, 0.22);
        for (let i = 0; i < 5; i++) {
          bx(
            B,
            std(0x8f8f8a, { transparent: true, opacity: 0.3, roughness: 0.5, metalness: 0.6 }),
            e * (6.8 + i * 3.2),
            -1.6,
            24 + i * 0.4,
            3.1,
            3.6,
            0.06,
          );
        }
        const b = put(B, S3, R.light({ color: 0xffd890 }, 0.9), e * 5.2, 3.2, 24, 0.3);
        b.castShadow = false;
        halo(R, e * 5.2, 3.2, 24, 6, 0xffb050, 0.6, B);
      }
      pic(
        R,
        B,
        0,
        3.1,
        24,
        9.6,
        1.7,
        text('#3a2c1e', '#e8c98a', '900 #px "Arial Black",Impact,sans-serif', [
          'EXIT  THROUGH  PROFIT',
          0.52,
          66,
        ]),
        { ry: PI },
      );
      bx(B, ru, 0, 3.1, 24.1, 10, 2, 0.12);
      const bb = new T.Group();
      bb.position.set(-12.5, 5.6, 31);
      bb.rotation.y = PI + 0.42;
      B.add(bb);
      bx(bb, bk, 0, 0, -0.15, 13.4, 6.6, 0.25);
      for (const e of [-1, 1]) {
        bx(bb, ru, e * 4.6, -6.5, -0.3, 0.45, 9, 0.45);
      }
      pic(R, bb, 0, 0, 0.02, 13, 6.2, (c, w, h) => {
        const G = c.createLinearGradient(0, 0, 0, h);
        G.addColorStop(0, '#7ad0f0');
        G.addColorStop(1, '#f4e2b0');
        c.fillStyle = G;
        c.fillRect(0, 0, w, h);
        for (let i = 0; i < 6; i++) {
          c.fillStyle = ['#ffffff', '#dfe9ef'][i % 2];
          const x = w * 0.62 + i * 74 - 40;
          const H = 200 + (i % 3) * 90;
          c.fillRect(x, h - H, 66, H);
          c.fillStyle = '#7aa8c0';
          for (let y = h - H + 14; y < h; y += 26) {
            for (let k = 0; k < 4; k++) {
              c.fillRect(x + 8 + k * 14, y, 8, 14);
            }
          }
        }
        c.fillStyle = '#1c3a5a';
        c.textAlign = 'left';
        c.font = '900 92px "Arial Black",Impact,sans-serif';
        c.fillText('LUXURY', 50, 150);
        c.fillText('CONDOS', 50, 250);
        c.font = '600 48px Arial';
        c.fillText('Coming soon. Bring money.', 54, 330);
        c.save();
        c.translate(420, 480);
        c.rotate(-0.12);
        c.fillStyle = '#e0304a';
        c.font = '900 100px "Marker Felt","Comic Sans MS",cursive';
        c.fillText('NOT FOR YOU', -370, 30);
        c.restore();
      });
      for (const e of [-3.5, 0, 3.5]) {
        halo(R, e, 3.4, 1, 5, 0xffe0a0, 0.45, bb);
      }

      const cars = (x, z, ry, cs) =>
        cs.forEach((c, i) => {
          const g = auto(R, c, B);
          g.scale.set(1.7, 1.35, 1.6);
          g.position.set(x + (rs() - 0.5) * 0.5, F + i * 2.3, z);
          g.rotation.set(0, ry + (rs() - 0.5) * 0.35, (rs() - 0.5) * 0.1);
        });
      cars(-19, 11, 0.4, [0x7a8a3a, 0x3a5a8a, 0xb04a2a]);
      cars(-20.5, 17, 1.2, [0xc9a23a, 0x7a3a4a]);
      cars(19.5, 15, -0.6, [0x3f7a7a, 0xb8b2a4, 0x8a3a2a, 0x3a4a7a]);
      const bus = new T.Group();
      bus.position.set(16, -1.5, 23.5);
      bus.rotation.set(0.05, -0.75, 0.16);
      B.add(bus);
      const yl = mt(0xe0a21e, 0.6, 0.1);
      bx(bus, yl, 0, 1, 0, 9, 3.2, 3);
      bx(bus, yl, -5.2, 0.3, 0, 1.8, 1.8, 2.7);
      bx(bus, bk, 0, -0.1, 0, 9.05, 0.25, 3.05);
      for (let i = 0; i < 6; i++) {
        bx(bus, mt(0x2a3a44, 0.15, 0.3), -3.4 + i * 1.35, 1.7, 0, 1, 1, 3.06);
      }
      pic(
        R,
        bus,
        0.4,
        0.5,
        -1.54,
        6,
        0.7,
        text(null, '#1a1510', '900 #px Arial', ['MBA  CLASS  OF  NEVER', 0.5, 44]),
        { ry: PI, cut: 1 },
      );
      for (const x of [-3, 3]) {
        put(bus, CY, bk, x, -0.7, 0, 0.75, 3.1, 0.75, PI / 2);
      }
      const tr = new T.Group();
      tr.position.set(5.8, F, 28);
      tr.rotation.y = -0.35;
      B.add(tr);
      const gn = mt(0x2f7a4a, 0.6, 0.1);
      bx(tr, gn, 0, 2.6, 2, 3.2, 3.4, 6);
      bx(tr, mt(0xe8e4d8, 0.5), 0, 1.9, -2.4, 3, 2.6, 2.2);
      bx(tr, mt(0x24323c, 0.1, 0.4), 0, 2.4, -3.45, 2.6, 1.1, 0.1);
      for (const x of [-1.5, 1.5]) {
        for (const z of [-2.2, 2, 4]) {
          put(tr, CY, bk, x, 0.7, z, 0.7, 0.5, 0.7, 0, 0, PI / 2);
        }
      }
      for (const e of [-1, 1]) {
        put(tr, S3, R.light({ color: 0xfff0c0 }, 0.95), e * 1, 1.1, -3.55, 0.26);
        halo(R, e, 1.1, -4, 5, 0xffe9a8, 0.75, tr);
      }
      for (const [x, z] of [
        [-8, 14.5],
        [9.5, 16],
      ]) {
        put(B, CY, ru, x, F + 1.1, z, 0.85, 2.2, 0.85);
        flame(R, B, x, F + 2.1, z, 1.2);
      }
      for (const [x, z, c, e] of [
        [-10.4, 15, 0x8a8f98, 'tall'],
        [-6.6, 16.6, 0x9a7a5a, 'round'],
        [11.8, 15.4, 0x7a6a5a, 'round'],
      ]) {
        cr(R, B, x, F + 1, z, 0.9, c, { ear: e, bob: 7, ry: PI + (x < 0 ? 0.3 : -0.3) });
      }
      lots(R, B, new T.TorusGeometry(0.75, 0.3, 8, 18), bk, 26, (q, i) => {
        const e = i % 2 ? 1 : -1;
        const k = i >> 1;
        q.position.set(
          e * (13 + (k % 3) * 1.1),
          F + 0.3 + Math.floor(k / 3) * 0.5,
          18.5 + (k % 2) * 0.7,
        );
        q.rotation.x = PI / 2;
      });
      string(R, B, [-19, 4.6, 12], [-5.2, 3.4, 24], 1.8, 18, [0xffd890]);
      string(R, B, [5.2, 3.4, 24], [19, 4.6, 12], 1.8, 18, [0xffd890]);
    },

    garage(R) {
      const [B, L, Q, Z] = start(R);
      const wd = mt(0x9a6a3e, 0.7);
      const dk = mt(0x3a3d44, 0.6, 0.3);
      const wh = mt(0xe8e4da, 0.6);
      const rd = mt(0xb8362e, 0.5);
      bx(
        Z,
        std(0xffffff, {
          roughness: 0.9,
          metalness: 0,
          map: tex(
            512,
            256,
            (c, w, h) => {
              c.fillStyle = '#a89a84';
              c.fillRect(0, 0, w, h);
              for (let i = 0; i < 8; i++) {
                c.fillStyle = '#8f6f4a';
                c.fillRect(i * 64, 0, 9, h);
              }
              for (let i = 0; i < 60; i++) {
                c.fillStyle = 'rgba(60,40,25,.08)';
                c.beginPath();
                c.arc(rs() * w, rs() * h, 10 + rs() * 34, 0, 7);
                c.fill();
              }
            },
            2,
            1,
          ),
        }),
        0,
        2.6,
        -0.2,
        33,
        12.4,
        0.3,
      );

      bx(Z, wd, 0, -3, 1.4, 4.6, 0.8, 3);
      bx(Z, wd, 0, -3.2, 3.3, 4.6, 0.4, 1);
      pic(
        R,
        Z,
        0,
        0.9,
        0.02,
        3.6,
        7,
        (c, w, h) => {
          const G = c.createLinearGradient(0, 0, 0, h);
          G.addColorStop(0, '#ffe9b8');
          G.addColorStop(1, '#f0b468');
          c.fillStyle = G;
          c.fillRect(0, 0, w, h);
          c.fillStyle = '#d98a4a';
          c.fillRect(0, h * 0.72, w, h * 0.28);
          c.fillStyle = '#fff8e4';
          c.fillRect(w * 0.56, h * 0.16, w * 0.32, h * 0.24);
          c.fillStyle = '#8ac4e0';
          c.fillRect(w * 0.6, h * 0.18, w * 0.24, h * 0.2);
          c.fillStyle = '#b05a3a';
          c.fillRect(w * 0.5, h * 0.5, w * 0.5, h * 0.24);
        },
        { glow: 1 },
      );
      for (const e of [-1, 1]) {
        bx(Z, wh, e * 1.95, 0.9, 0.1, 0.32, 7.3, 0.3);
      }
      bx(Z, wh, 0, 4.55, 0.1, 4.3, 0.35, 0.3);
      halo(R, 0, 1, 1.5, 13, 0xffcf80, 0.5, Z);
      cr(R, Z, -0.2, -1.3, 1.5, 1.25, 0xe0a07a, { ear: 'round', bob: 7, belly: 0xf4d0d8 });
      bx(Z, wh, 0.9, -0.9, 2.7, 1.5, 0.08, 0.9);
      for (let i = 0; i < 3; i++) {
        put(Z, CO3, mt(0xe6b86a, 0.8), 0.5 + i * 0.4, -0.7, 2.7, 0.22, 0.4, 0.22);
      }
      pic(
        R,
        Z,
        0,
        5.5,
        0.06,
        5.6,
        1,
        text('#f4f0e4', '#b8362e', '900 #px "Comic Sans MS","Marker Felt",cursive', [
          'DINNER IS AT 6. BUYOUT OR NOT.',
          0.52,
          31,
        ]),
        { rz: -0.02 },
      );

      const car = auto(R, 0x3f7a6a, Z);
      car.scale.set(2.35, 2.1, 2.1);
      car.position.set(9.3, F, 5.4);
      car.rotation.y = 0.35;
      for (const e of [-1, 1]) {
        put(car, S3, R.light({ color: 0xfff2c8 }, 0.7), e * 0.62, 0.8, 2.1, 0.16);
        bx(car, wd, e * 0.96, 0.72, -0.3, 0.03, 0.4, 3.1);
      }
      lots(
        R,
        car,
        BX,
        mt(0xffffff, 0.8),
        6,
        (q, i) => {
          q.position.set(
            -0.4 + (i % 3) * 0.45,
            1.85 + Math.floor(i / 3) * 0.3,
            -0.3 + (i % 2) * 0.7,
          );
          q.scale.set(0.42, 0.3, 0.7);
          q.rotation.y = rs() * 0.3;
        },
        [0xb0793a, 0x3a6ab0, 0xc23a2a],
      );

      bx(Z, wh, 9, 6, 0.3, 4.2, 2.8, 0.15);
      bx(Z, rd, 9, 5.7, 0.4, 1.6, 1.1, 0.05);
      put(Z, new T.TorusGeometry(0.75, 0.07, 8, 24), mt(0xe06a1e, 0.4), 9, 5, 1.2, 1, 1, 1, PI / 2);
      put(
        Z,
        new T.CylinderGeometry(0.74, 0.45, 1.1, 12, 3, true),
        std(0xffffff, { wireframe: true }),
        9,
        4.45,
        1.2,
      );
      put(Z, CY, wh, -14, -0.4, 1.3, 1.15, 6, 1.15);
      put(Z, CY, mt(0xb8763a, 0.3, 0.8), -14, 4.6, 1.3, 0.12, 5, 0.12);
      bx(Z, dk, -10.8, 1.6, 0.2, 1.6, 2.4, 0.3);
      frame(
        R,
        Z,
        -8,
        2.2,
        2.4,
        3.2,
        wd,
        poster('#e8f0f4', '#2a4a6a', 'DECEMBER', 'Same rent. New month.', (c, w, h) => {
          c.fillStyle = '#7ab0d0';
          c.fillRect(0, 0, w, h * 0.6);
          c.fillStyle = '#fff';
          c.beginPath();
          c.moveTo(0, h * 0.6);
          c.lineTo(w * 0.4, h * 0.2);
          c.lineTo(w * 0.7, h * 0.6);
          c.fill();
        }),
      );
      frame(
        R,
        Z,
        -4.6,
        2.4,
        2.6,
        3.4,
        dk,
        poster('#2a1a4a', '#ffe27a', 'DREAM BIG', 'Borrow bigger.', rays('#4a2a7a', '#2a1a4a')),
      );
      frame(
        R,
        Z,
        4.3,
        2.6,
        2.2,
        3,
        wd,
        poster(
          '#c23a2a',
          '#fff4d8',
          'SOLD OUT',
          'World tour of this garage',
          rays('#d95a3a', '#c23a2a'),
        ),
      );

      put(Z, CY, mt(0xdddddd, 0.8), -9.4, 5.9, 3.4, 0.03, 12, 0.03, 0, 0, PI / 2);
      for (let i = 0; i < 9; i++) {
        const s = pic(
          R,
          Z,
          -14.6 + i * 1.28,
          4.95,
          3.4,
          1,
          1.7,
          (c, w, h) => {
            c.clearRect(0, 0, w, h);
            c.fillStyle = ['#e0704a', '#3a8ab0', '#f0c04a', '#8a5ab0', '#5aa06a'][i % 5];
            if (i % 3) {
              c.fillRect(14, 0, w - 28, h * 0.8);
              c.fillRect(0, 0, w, h * 0.28);
            } else {
              c.fillRect(20, 0, 34, h);
              c.fillRect(20, h * 0.72, 70, h * 0.28);
            }
          },
          { cut: 1 },
        );
        R.anim((t) => (s.rotation.x = Math.sin(t / 900 + i) * 0.08));
      }

      sofa(L, 2.5, 1.4, 6.4, mt(0x8a5a3a, 0.95), mt(0xd9a23a, 0.9));
      cr(R, L, 1.2, -1.1, 1.6, 0.85, 0x9a9aa2, { ear: 'tall', bob: 9, ry: 0.2 });
      frame(
        R,
        L,
        1,
        3,
        3,
        4,
        dk,
        poster(
          '#123a4a',
          '#ffd84a',
          'CASH COWS',
          'Live. Loud. Leveraged.',
          rays('#1f5a70', '#123a4a'),
        ),
      );
      frame(
        R,
        L,
        4.8,
        3.2,
        2.6,
        3.4,
        dk,
        poster(
          '#4a1430',
          '#ff9ad0',
          'THE DEFAULTS',
          'One missed payment tour',
          rays('#7a1f4a', '#4a1430'),
        ),
      );
      const ar = (x, c1, name) => {
        bx(L, mt(c1, 0.4), x, -0.6, 1.2, 2.2, 5.6, 2);
        pic(
          R,
          L,
          x,
          0.6,
          2.22,
          1.7,
          1.5,
          (c, w, h) => {
            c.fillStyle = '#08081a';
            c.fillRect(0, 0, w, h);
            for (let i = 0; i < 18; i++) {
              c.fillStyle = ['#5aff8a', '#ff5a8a', '#5ad0ff'][Math.floor(i / 6)];
              c.fillRect(20 + (i % 6) * 24, 16 + Math.floor(i / 6) * 22, 14, 11);
            }
            c.fillStyle = '#ffe25a';
            c.fillRect(76, 124, 24, 10);
            c.fillRect(85, 60, 4, 40);
          },
          { glow: 1 },
        );
        pic(
          R,
          L,
          x,
          1.85,
          2.24,
          2,
          0.6,
          text(null, '#fff', '900 #px "Arial Black",Impact', [name, 0.52, 32]),
          { glow: 1 },
        );
        bx(L, dk, x, -0.5, 2.3, 2, 0.2, 0.7);
        put(L, S3, rd, x - 0.4, -0.1, 2.4, 0.13);
        halo(R, x, 0.6, 2.8, 5, c1, 0.5, L);
      };
      ar(-3.6, 0x5a3ad0, 'BUYOUT');
      ar(-6.3, 0xd03a6a, 'DEBT 2');
      put(L, new T.SphereGeometry(1, 20, 12), mt(0xe0a21e, 0.5), -1, 6.2, 0.7, 4.4, 0.42, 0.55);
      for (let i = 0; i < 6; i++) {
        put(L, CY, wd, -9.4 - i * 0.7, 0.2, 0.3, 0.05, 6.6, 0.05);
        bx(L, [dk, rd, mt(0x3f7a4a, 0.7)][i % 3], -9.4 - i * 0.7, 3.4, 0.35, 0.55, 0.7, 0.12);
      }
      put(L, CY, dk, -10.6, F + 1.2, 1.6, 1, 2.4, 1);
      for (let i = 0; i < 3; i++) {
        const w = put(L, new T.TorusGeometry(1.1, 0.12, 8, 26), dk, 8 + i * 2.3, 4.3, 0.3);
        w.castShadow = false;
      }
      bx(L, wh, 9.4, -2.1, 1.2, 3.6, 2.6, 1.9);
      pic(
        R,
        L,
        9.4,
        -2,
        2.17,
        3,
        0.8,
        text(null, '#3a6ab0', '900 #px Arial', ['ICE POPS: $400M', 0.5, 34]),
        { cut: 1 },
      );

      bx(Q, wd, 1, -1.2, 1.4, 8, 0.3, 2.4);
      for (const e of [-3.6, 5.6]) {
        bx(Q, wd, e, -2.4, 1.4, 0.3, 2.2, 2);
      }
      lots(
        R,
        Q,
        BX,
        mt(0xffffff, 0.8),
        16,
        (q, i) => {
          q.position.set(
            -2.4 + (i % 8) * 0.95,
            -0.7 + Math.floor(i / 8) * 0.75,
            1 + (rs() - 0.5) * 0.6,
          );
          q.scale.set(0.8, 0.7, 0.8);
          q.rotation.y = (rs() - 0.5) * 0.4;
        },
        [0xb0793a, 0xc9a06a, 0xb8362e, 0x3f7a4a],
      );
      frame(
        R,
        Q,
        -0.6,
        3.3,
        3.4,
        2.4,
        wd,
        text(
          '#1f3a2c',
          '#eaf4e4',
          '700 #px "Comic Sans MS","Marker Felt",cursive',
          ['LEMONADE STAND', 0.2, 34],
          ['revenue  $14', 0.45, 30],
          ['debt  $9M', 0.65, 30],
          ['vibes  great', 0.85, 30],
        ),
      );
      frame(
        R,
        Q,
        3.6,
        3.3,
        2.8,
        3.4,
        dk,
        poster('#f0c84a', '#2a1a10', 'GET RICH', 'or move the car', rays('#ffe07a', '#f0c84a')),
      );
      for (const e of [-0.6, 0.6]) {
        bx(Q, mt(0xd9b23a, 0.6), 7.6 + e, 1, 0.8, 0.16, 9, 0.16);
      }
      for (let i = 0; i < 9; i++) {
        bx(Q, mt(0xd9b23a, 0.6), 7.6, -2.8 + i * 0.95, 0.8, 1.2, 0.12, 0.16);
      }
      put(Q, CO3, mt(0x2f7a4a, 0.9, 0, { flatShading: true }), 11, -0.6, 1.6, 1.7, 5, 1.7);
      lots(R, Q, S3, R.light({ color: 0xffd040 }, 0.9), 26, (q, i) => {
        const k = i / 26;
        const a = i * 2.4;
        q.position.set(
          11 + Math.cos(a) * (1 - k) * 1.7,
          -3 + k * 4.8,
          1.6 + Math.sin(a) * (1 - k) * 1.7,
        );
        q.scale.setScalar(0.13);
      });
      halo(R, 11, -0.4, 2, 8, 0xffc050, 0.35, Q);
      string(R, B, [-16, 7.6, 24], [16, 7.6, 24], 1, 34, [0xff5a5a, 0x5aff9a, 0xffd84a, 0x5ab8ff]);
    },

    diner(R) {
      const [B, L, Q, Z] = start(R);
      const tl = mt(0x1f8f8c, 0.5);
      const st = mt(0xb8c4d0, 0.25, 0.7);
      const rd = mt(0xc8203a, 0.4);
      const wh = mt(0xf4ece4, 0.5);
      const dk = mt(0x15171b, 0.8);
      for (const e of [-1, 1]) {
        bx(Z, tl, e * 9.6, -1.7, 0, 13.6, 3.4, 0.5);
        bx(Z, st, e * 9.6, 0.05, 0, 13.7, 0.16, 0.7);
        for (let i = 0; i < 4; i++) {
          bx(Z, st, e * (3.2 + i * 4.3), 3.2, 0, 0.35, 6.4, 0.35);
        }
      }
      bx(Z, wh, 0, 7.6, 0, 33, 2.4, 0.5);
      bx(Z, st, 0, 6.35, 0.1, 33, 0.14, 0.6);
      for (const e of [-1, 1]) {
        bx(Z, st, e * 1.45, 1.4, 0, 0.2, 9.4, 0.3);
        bx(Z, rd, e * 0.45, 1.2, 0.25, 0.12, 2, 0.12);
      }
      bx(Z, st, 0, 1.4, 0, 0.14, 9.4, 0.3);
      bx(Z, mt(0x8a2a34, 0.9), 0, F + 0.04, 3, 5, 0.06, 3.4);
      pic(
        R,
        Z,
        0,
        7.6,
        0.4,
        8,
        2,
        neonT('COME BACK RICH', '#ff4a8a', 78, 'Impact,"Arial Black",sans-serif'),
        { glow: 1 },
      );
      halo(R, 0, 7.6, 1, 13, 0xff4a8a, 0.4, Z);
      pic(R, Z, -8.6, 4.7, 0.4, 3.4, 1.8, neonT('PIE', '#5ae8ff', 120, 'Impact,sans-serif', 1), {
        glow: 1,
      });
      pic(R, Z, 8.6, 4.7, 0.4, 4, 1.8, neonT('SHAKES', '#ffd24a', 90, 'Impact,sans-serif', 1), {
        glow: 1,
      });
      halo(R, -8.6, 4.7, 1, 7, 0x5ae8ff, 0.4, Z);
      halo(R, 8.6, 4.7, 1, 7, 0xffd24a, 0.35, Z);

      const jb = new T.Group();
      jb.position.set(-4.9, F, 1.9);
      Z.add(jb);
      bx(jb, mt(0x7a2a1a, 0.3, 0.2), 0, 1.9, 0, 2.6, 3.8, 1.6);
      put(jb, CY, mt(0x7a2a1a, 0.3, 0.2), 0, 3.8, 0, 1.3, 1.6, 1.3, PI / 2);
      for (const [r0, c] of [
        [1.2, 0xff5a3a],
        [1, 0xffd23a],
        [0.8, 0x5affb0],
      ]) {
        put(jb, new T.TorusGeometry(r0, 0.09, 8, 28, PI), R.light({ color: c }, 0.9), 0, 3.8, 0.82);
      }
      pic(
        R,
        jb,
        0,
        3.4,
        0.83,
        1.5,
        1,
        (c, w, h) => {
          c.fillStyle = '#fff2c8';
          c.fillRect(0, 0, w, h);
          for (let i = 0; i < 10; i++) {
            c.fillStyle = ['#c23a2a', '#3a6ab0'][i % 2];
            c.fillRect(8 + (i % 2) * 72, 8 + Math.floor(i / 2) * 18, 60, 10);
          }
        },
        { glow: 1 },
      );
      for (let i = 0; i < 7; i++) {
        bx(
          jb,
          R.light({ color: [0xff7a3a, 0xffd23a][i % 2] }, 0.85),
          -0.9 + i * 0.3,
          1.4,
          0.83,
          0.14,
          2,
          0.05,
        );
      }
      halo(R, 0, 3, 1.4, 8, 0xffa04a, 0.6, jb);
      const cl = new T.Group();
      cl.position.set(5.2, F, 1.9);
      Z.add(cl);
      bx(cl, mt(0xd03a8a, 0.4), 0, 1.1, 0, 2.6, 2.2, 2.2);
      bx(cl, mt(0xd03a8a, 0.4), 0, 5.1, 0, 2.6, 0.9, 2.2);
      bx(
        cl,
        std(0xc8f0ff, { transparent: true, opacity: 0.18, roughness: 0.05 }),
        0,
        3.4,
        0,
        2.5,
        2.6,
        2.1,
      );
      lots(
        R,
        cl,
        S3,
        mt(0xffffff, 0.7),
        34,
        (q) => {
          q.position.set((rs() - 0.5) * 2, 2.4 + rs() * 0.6, (rs() - 0.5) * 1.6);
          q.scale.setScalar(0.3);
        },
        [0xffd24a, 0x5ac8ff, 0xff7a9a, 0x8aff9a],
      );
      const cw = put(cl, CO3, st, 0, 4, 0, 0.28, 0.5, 0.28);
      R.anim((t) => {
        cw.position.x = Math.sin(t / 1700) * 0.8;
        cw.position.y = 3.9 - Math.max(0, Math.sin(t / 900)) * 0.6;
      });
      pic(
        R,
        cl,
        0,
        5.1,
        1.12,
        2.4,
        0.7,
        text(null, '#fff', '900 #px "Arial Black",Impact', ['GRAB A COMPANY', 0.52, 23]),
        { glow: 1 },
      );
      halo(R, 0, 3.4, 1.4, 7, 0xff8ad0, 0.5, cl);
      for (let i = 0; i < 3; i++) {
        put(Z, CY, rd, -11 + i * 1.3, -2.3, 1.5, 0.42, 2.2, 0.42);
        put(Z, S3, mt([0xff7a5a, 0x6ad0ff, 0xffe05a][i], 0.1), -11 + i * 1.3, -0.7, 1.5, 0.62);
      }

      const booth = (p, x, z, ry) => {
        const g = new T.Group();
        g.position.set(x, F, z);
        g.rotation.y = ry;
        p.add(g);
        for (const e of [-1, 1]) {
          bx(g, rd, e * 2.1, 0.9, 0, 1.3, 0.7, 2.6);
          bx(g, rd, e * 2.8, 1.9, 0, 0.4, 2.7, 2.6);
        }
        bx(g, wh, 0, 1.9, 0, 2, 0.12, 2.2);
        put(g, CY, st, 0, 1, 0, 0.12, 1.8, 0.12);
        return g;
      };
      for (const [x, c, o] of [
        [11.6, 0xc9a06a, { ear: 'round' }],
        [-13.4, 0x6a7a9a, { beak: 1, wing: 1 }],
      ]) {
        const g = booth(Z, x, 2.3, 0);
        cr(R, g, -2, 2.2, 0, 0.85, c, { ...o, bob: 8, ry: 1.4 });
        cr(R, g, 2, 2.2, 0, 0.85, 0x9a7a6a, { ear: 'tall', bob: 6, ry: -1.4 });
        put(g, CY, mt(0xf4c8d8, 0.3), 0, 2.2, 0.3, 0.16, 0.5, 0.16);
      }
      for (const p of [L, Q]) {
        for (const x of [-10, -3.6]) {
          const g = booth(p, p === Q ? -x : x, 1.7, 0);
          if (x < -5) {
            cr(R, g, 2, 2.2, 0, 0.85, 0xb08a5a, { ear: 'round', bob: 7, ry: -1.3 });
          }
        }
      }

      const rd2 = mt(0x1c1e26, 0.95);
      mt(0x4a4c58, 0.95);
      const ro = put(B, CY, rd2, 0, F - 0.1, 0, 64, 0.1, 64);
      ro.castShadow = false;
      skyline(R, B, {
        wall: ['#1c1a34', '#241c3a', '#151430'],
        win: ['#ffd890', '#ffb46a', '#8ac8ff'],
        lit: 0.38,
        a: [-2.6, 2.6],
        n: 78,
        r: [60, 86],
        h: [4, 26],
        base: -4,
        w: 6,
        rows: 18,
      });
      const shop = (a, d, w, h, c, s, sc) => {
        const g = new T.Group();
        g.position.set(Math.sin(a) * d, F, Math.cos(a) * d);
        g.rotation.y = a + PI;
        B.add(g);
        bx(g, mt(c, 0.9), 0, h / 2, -3, w, h, 6);
        pic(
          R,
          g,
          0,
          h * 0.3,
          0.06,
          w * 0.86,
          h * 0.42,
          (q, W, H) => {
            q.fillStyle = '#ffdf9a';
            q.fillRect(0, 0, W, H);
            q.fillStyle = '#8a5a3a';
            for (let i = 0; i < 7; i++) {
              q.fillRect((i * W) / 6 - 4, 0, 8, H);
            }
            for (let i = 0; i < 9; i++) {
              q.fillStyle = 'rgba(80,40,40,.55)';
              q.fillRect(20 + (i * W) / 9.5, H * (0.4 + rs() * 0.3), W / 18, H);
            }
          },
          { glow: 1 },
        );
        for (let i = 0; i < 8; i++) {
          bx(
            g,
            i % 2 ? wh : mt(sc, 0.6),
            -w * 0.44 + i * w * 0.125,
            h * 0.56,
            0.7,
            w * 0.125,
            0.12,
            1.7,
          );
        }
        pic(
          R,
          g,
          0,
          h * 0.78,
          0.1,
          w * 0.84,
          h * 0.26,
          neonT(s, '#' + sc.toString(16).padStart(6, '0'), 90, 'Impact,sans-serif'),
          { glow: 1 },
        );
        halo(R, 0, h * 0.5, 2, w * 1.3, sc, 0.3, g);
      };
      shop(0.06, 43, 15, 8, 0x4a3a5a, 'PAWN & LOAN', 0xff5a6a);
      shop(-0.42, 45, 13, 9, 0x2f4a5a, 'LAUNDROMAT', 0x5ad8ff);
      shop(0.52, 44, 13, 7.5, 0x5a3a34, 'TAXES 24H', 0xffd24a);
      shop(1.35, 42, 14, 8, 0x3a4a3a, 'USED SUITS', 0x7aff9a);
      shop(-1.35, 42, 14, 8, 0x4a3a3a, 'DONUTS', 0xff8ad0);
      const mo = new T.Group();
      mo.position.set(-19, F, 33);
      mo.rotation.y = PI + 0.5;
      B.add(mo);
      bx(mo, st, 0, 5, 0, 0.5, 10, 0.5);
      bx(mo, mt(0x3a1a5a, 0.5), 0, 10, 0, 6.4, 4, 0.5);
      pic(R, mo, 0, 10, 0.3, 6, 3.6, neonT('MOTEL', '#ff5ae0', 150, 'Impact,sans-serif', 1), {
        glow: 1,
      });
      halo(R, 0, 10, 1, 13, 0xff5ae0, 0.45, mo);
      for (const [x, z, ry, c] of [
        [-9, 32, 0.1, 0x3a6ab0],
        [-4, 32.4, -0.05, 0xc23a2a],
        [5, 32, 0.06, 0xd9b23a],
        [11, 32.5, 0, 0x5a9a6a],
        [25, 14, 1.5, 0x8a5ab0],
        [-25, 13, -1.5, 0xd8d2c4],
      ]) {
        const g = auto(R, c, B);
        g.scale.setScalar(1.6);
        g.position.set(x, F, z);
        g.rotation.y = ry;
      }
      for (const x of [-15, 15]) {
        put(B, CY, dk, x, 2.5, 30, 0.14, 12, 0.14);
        put(B, S3, R.light({ color: 0xffe6b0 }, 0.9), x, 8.6, 30, 0.5);
        halo(R, x, 8.6, 30, 11, 0xffd890, 0.6, B);
      }
      const mv = auto(R, 0xe8e4da, B);
      mv.scale.setScalar(1.7);
      mv.rotation.y = PI / 2;
      halo(R, 0, 0.7, 2.4, 3, 0xfff0c0, 0.8, mv);
      R.anim((t) => mv.position.set(((t / 130) % 110) - 55, F, 37));
      put(B, S3, R.light({ color: 0xfff4d8 }, 0.95), 26, 34, 78, 5);
      halo(R, 26, 34, 78, 30, 0xfff0d0, 0.4, B);
    },

    cubes(R) {
      const [B, L, Q, Z] = start(R);
      const gr = mt(0xaab8bc, 0.8);
      const dk = mt(0x2a3238, 0.6, 0.2);
      const wh = mt(0xf0f2f0, 0.6);
      const st = mt(0xb8c0c6, 0.25, 0.8);
      const wd = mt(0xb08a5c, 0.6);
      const bl = mt(0x2f6a86, 0.7);
      bx(Z, mt(0xd6dedd, 0.9), 0, 2.6, -0.2, 33, 12.4, 0.3);
      bx(Z, bl, 0, -1.6, -0.02, 33, 0.5, 0.08);
      bx(L, bl, 2, -1.6, -0.2, 33, 0.4, 0.08);
      bx(Q, bl, -2, -1.6, -0.2, 33, 0.4, 0.08);

      for (let i = 0; i < 3; i++) {
        const x = -11.8 + i * 4.3;
        bx(Z, dk, x, 0.2, 0.05, 3.7, 7.2, 0.15);
        for (const e of [-1, 1]) {
          bx(Z, st, x + e * 0.82, 0.05, 0.14, 1.58, 6.8, 0.12);
        }
        pic(
          R,
          Z,
          x,
          4.4,
          0.2,
          1.7,
          0.7,
          text('#101418', '#ff5a3a', '900 #px "Courier New",monospace', [
            ['▲ 2', 'OUT', '▼ B9'][i],
            0.52,
            46,
          ]),
          { glow: 1 },
        );
      }
      pic(
        R,
        Z,
        -7.5,
        0.7,
        0.24,
        1.9,
        2.4,
        text(
          '#ffe25a',
          '#2a1a10',
          '900 #px "Comic Sans MS",cursive',
          ['TAKE', 0.25, 44],
          ['THE', 0.5, 44],
          ['STAIRS', 0.75, 44],
        ),
        { rz: 0.08 },
      );

      bx(Z, wd, 5.6, -2, 3.6, 7.4, 2.8, 1.4);
      bx(Z, wh, 5.6, -0.5, 3.6, 7.8, 0.2, 1.8);
      pic(
        R,
        Z,
        5.6,
        -2,
        4.32,
        5.6,
        1.3,
        text(null, '#ffffff', '900 #px "Arial Black",Impact', ['WELCOME-ISH', 0.52, 66]),
        { cut: 1 },
      );
      cr(R, Z, 5.4, -0.6, 2.2, 1.1, 0xd8a8a0, { ear: 'round', bob: 6, bow: 0x2f6a86 });
      bx(Z, dk, 7.4, 0.2, 3.4, 1.5, 1.1, 0.12, 0.3);
      put(Z, S3, mt(0xd9b23a, 0.2, 0.8), 3.2, -0.25, 3.8, 0.25);
      pic(
        R,
        Z,
        5.6,
        3.5,
        0.1,
        7.6,
        2.2,
        (c, w, h) => {
          c.clearRect(0, 0, w, h);
          c.fillStyle = '#2f6a86';
          c.beginPath();
          c.arc(110, h / 2, 72, 0, 7);
          c.fill();
          c.fillStyle = '#fff';
          c.beginPath();
          c.moveTo(70, h * 0.62);
          c.lineTo(110, h * 0.3);
          c.lineTo(150, h * 0.62);
          c.fill();
          c.fillStyle = '#2f4a56';
          c.font = '900 92px "Arial Black",Impact,sans-serif';
          c.textBaseline = 'middle';
          c.fillText('MIDCORP', 210, h * 0.42);
          c.font = '600 40px Arial';
          c.fillText('A leader in having meetings', 214, h * 0.78);
        },
        { cut: 1 },
      );
      ['NEW YORK', 'LONDON', 'TOKYO', "DAVE'S DESK"].forEach((n, i) => {
        const x = 1.2 + i * 2.9;
        const k = [3.1, 8.1, 5.4, 5][i];
        put(Z, CY, dk, x, 6.25, 0.15, 0.85, 0.12, 0.85, PI / 2);
        put(Z, CY, wh, x, 6.25, 0.2, 0.75, 0.12, 0.75, PI / 2);
        bx(
          Z,
          dk,
          x + Math.sin(k * 0.52) * 0.22,
          6.25 + Math.cos(k * 0.52) * 0.22,
          0.3,
          0.09,
          0.5,
          0.04,
          0,
          -k * 0.52,
        );
        const m = bx(Z, dk, x, 6.25, 0.32, 0.05, 1.2, 0.04);
        R.anim((t) => (m.rotation.z = (-t / 9000) * (i === 3 ? 0.1 : 1)));
        pic(R, Z, x, 5.1, 0.12, 2.6, 0.44, text(null, '#2f4a56', '700 #px Arial', [n, 0.5, 30]), {
          cut: 1,
        });
      });
      plant(Z, 14.2, 1.6, 4, 0x2f6a86);
      plant(Z, 0.4, 1.4, 3, 0xe0e0dc);

      const vend = (x, c, n) => {
        bx(L, mt(c, 0.4), x, -0.2, 1.2, 3.1, 6.4, 2);
        pic(
          R,
          L,
          x - 0.3,
          0.3,
          2.22,
          2.1,
          4,
          (q, w, h) => {
            q.fillStyle = '#101820';
            q.fillRect(0, 0, w, h);
            for (let i = 0; i < 30; i++) {
              q.fillStyle = ['#ff6a4a', '#ffd24a', '#5ad0ff', '#8aff9a', '#ff8ad0'][
                Math.floor(rs() * 5)
              ];
              q.fillRect(14 + (i % 5) * 38, 16 + Math.floor(i / 5) * 64, 26, 40);
            }
            q.fillStyle = '#e8f0f4';
            for (let i = 0; i < 6; i++) {
              q.fillRect(0, 60 + i * 64, w, 5);
            }
          },
          { glow: 1 },
        );
        pic(
          R,
          L,
          x,
          2.65,
          2.23,
          2.9,
          0.6,
          text(null, '#fff', '900 #px "Arial Black",Impact', [n, 0.52, 32]),
          { glow: 1 },
        );
        halo(R, x, 0.4, 2.8, 6, 0xcfe8ff, 0.35, L);
      };
      vend(-2, 0xc23a2a, 'SNACKS');
      vend(1.4, 0x2f5ab0, 'SAD COFFEE');
      bx(L, wd, -7.4, -2.1, 1.3, 6.4, 2.6, 2.2);
      bx(L, wh, -7.4, -0.7, 1.3, 6.7, 0.2, 2.5);
      bx(L, dk, -9.4, 0.1, 1.2, 1.7, 1.4, 1.3);
      for (let i = 0; i < 7; i++) {
        put(
          L,
          CY,
          mt([0xe0704a, 0x3a8ab0, 0xf0c04a][i % 3], 0.4),
          -7.6 + i * 0.5,
          -0.35,
          1.5,
          0.18,
          0.5,
          0.18,
        );
      }
      bx(L, wh, -7.4, 3, 0.6, 6.4, 2.2, 1.4);
      bx(L, wh, -12.6, 0.2, 1.2, 2.8, 7.2, 2.2);
      for (let i = 0; i < 9; i++) {
        pic(
          R,
          L,
          -13.4 + (i % 3) * 0.8,
          0.4 + Math.floor(i / 3) * 1,
          2.33,
          0.66,
          0.66,
          text(
            ['#ffe25a', '#ff9ad0', '#9af0ff'][i % 3],
            '#2a2a30',
            '700 #px "Comic Sans MS",cursive',
            [['MINE', 'DAVE?', 'NO', 'WHO', '2019', 'EGG', 'STOP', 'ATE IT', 'HELP'][i], 0.5, 18],
          ),
          { rz: (rs() - 0.5) * 0.3 },
        );
      }
      frame(R, L, 6.4, 2.9, 5.4, 3.6, wd, (c, w, h) => {
        c.fillStyle = '#c49a64';
        c.fillRect(0, 0, w, h);
        for (let i = 0; i < 16; i++) {
          c.save();
          c.translate(50 + rs() * (w - 100), 45 + rs() * (h - 90));
          c.rotate((rs() - 0.5) * 0.5);
          c.fillStyle = ['#fff', '#ffe98a', '#ffc0d0', '#c8ecff'][i % 4];
          c.fillRect(-42, -32, 84, 64);
          c.fillStyle = '#555';
          for (let k = 0; k < 4; k++) {
            c.fillRect(-32, -20 + k * 12, 30 + rs() * 34, 4);
          }
          c.fillStyle = '#d0303a';
          c.beginPath();
          c.arc(0, -28, 6, 0, 7);
          c.fill();
          c.restore();
        }
      });
      for (let i = 0; i < 3; i++) {
        put(L, CY, [wd, bl, mt(0xe0704a, 0.8)][i], 5 + i * 2.4, F + 0.9, 2, 0.9, 1.6, 0.9);
      }
      cr(R, L, 7.4, -1.4, 2, 0.8, 0x9a8a7a, { ear: 'round', bob: 9, ry: 0.4 });

      const gl = std(0xcfeaf4, {
        transparent: true,
        opacity: 0.16,
        roughness: 0.03,
        metalness: 0.1,
      });
      bx(Q, mt(0x5a8a98, 0.9), 4, 2.4, -0.15, 14, 11.6, 0.1);
      bx(Q, gl, 4, 1.6, 4.4, 14, 10, 0.08);
      for (let i = 0; i < 6; i++) {
        bx(Q, dk, -3 + i * 2.8, 1.6, 4.4, 0.14, 10, 0.16);
      }
      bx(Q, dk, 4, 6.5, 4.4, 14, 0.2, 0.2);
      bx(Q, wd, 4, -1.4, 2, 8, 0.2, 2.2);
      bx(Q, dk, 4, -2.4, 2, 0.6, 2, 1);
      for (let i = 0; i < 5; i++) {
        cr(
          R,
          Q,
          0.4 + i * 1.8,
          -1.2,
          0.7,
          0.85,
          [0xd9a066, 0x9a9aa2, 0xc88a7a, 0x7f8794, 0xe8d8b8][i],
          { ear: i % 2 ? 'tall' : 'round', bob: 5 + i, bow: 0x2f4a86 },
        );
      }
      pic(
        R,
        Q,
        4,
        3.4,
        0.05,
        8,
        3.8,
        (c, w, h) => {
          c.fillStyle = '#f4f8f8';
          c.fillRect(0, 0, w, h);
          c.fillStyle = '#2f4a56';
          c.font = '900 50px "Arial Black",Impact';
          c.fillText('MEETING ABOUT MEETINGS', 40, 72);
          c.lineWidth = 10;
          c.strokeStyle = '#e0403a';
          c.beginPath();
          c.moveTo(60, 130);
          [
            [200, 170],
            [330, 150],
            [460, 240],
            [600, 220],
            [740, 330],
          ].forEach((p) => c.lineTo(...p));
          c.stroke();
          for (let i = 0; i < 5; i++) {
            c.fillStyle = '#7ab8c8';
            c.fillRect(80 + i * 130, 350 - i * 18 - 20, 70, 20 + i * 18);
          }
        },
        { glow: 1 },
      );
      halo(R, 4, 3.4, 1, 12, 0xe0f4ff, 0.25, Q);
      for (let i = 0; i < 4; i++) {
        bx(Q, gr, 12.4 + i * 1.35, -1.2, 1.2, 1.25, 4.4, 1.8);
        for (let k = 0; k < 4; k++) {
          bx(Q, st, 12.4 + i * 1.35, 0.5 - k * 1.1, 2.13, 0.5, 0.1, 0.06);
        }
      }
      lots(R, Q, BX, wh, 40, (q, i) => {
        q.position.set(
          12.4 + (i % 4) * 1.35 + (rs() - 0.5) * 0.2,
          1.1 + Math.floor(i / 4) * 0.12,
          1.2,
        );
        q.scale.set(0.9, 0.1, 1.1);
        q.rotation.y = (rs() - 0.5) * 0.4;
      });
      frame(
        R,
        Q,
        -6.6,
        3,
        3,
        3.8,
        dk,
        poster('#1f3a2c', '#eaf4e4', 'PATIENCE', 'The printer is thinking.', (c, w, h) => {
          c.fillStyle = '#4a8a5a';
          c.beginPath();
          c.moveTo(0, h * 0.6);
          c.lineTo(w * 0.3, h * 0.2);
          c.lineTo(w * 0.6, h * 0.5);
          c.lineTo(w * 0.8, h * 0.3);
          c.lineTo(w, h * 0.6);
          c.fill();
        }),
      );

      const pn = mt(0x7fa2ac, 0.95);
      for (const x of [-9.5, -4.5, 0.5]) {
        for (const s of [0]) {
          bx(B, pn, x, -2, 15.6, 0.18, 2.8, 3);
          bx(B, pn, x + 2.4, -2, 17, 4.8, 2.8, 0.18);
          bx(B, wh, x + 2.4, -1.9, 15.9, 4.4, 0.14, 1.9);
          bx(B, dk, x + 2.4, -1.1, 16.2, 1.6, 1.1, 0.1);
          cr(R, B, x + 2.4, -1.8, 14.3, 0.8, [0xd9a066, 0x9a8a7a, 0xe8d8b8][((x + 9.5) / 5) | 0], {
            ear: 'round',
            bob: 5,
          });
        }
      }
    },

    night(R) {
      const [B, L, Q, Z] = start(R);
      const wal = std(0xffffff, {
        map: planks('#4a2a18', '#40230f', 6, 1.4, 1.4),
        roughness: 0.32,
        metalness: 0.12,
      });
      const dk = mt(0x2a170d, 0.4, 0.1);
      const br = mt(0xd9a650, 0.22, 0.95, { emissive: 0x4a3008, emissiveIntensity: 0.3 });
      const mb = mt(0xe4ddd2, 0.25, 0.05);
      const lea = mt(0x5a1f18, 0.42);
      const bk = mt(0x101014, 0.4);
      bx(Z, wal, 0, 2.6, -0.25, 33, 12.6, 0.4);
      for (const p of [L, Q, Z]) {
        for (const y of [-2.9, 7.7]) {
          bx(p, dk, 0, y, 0.05, 33, 0.5, 0.35);
        }
      }
      const lampy = (p, x, y, w) => {
        put(p, CY, br, x, y, 0.55, 0.09, w, 0.09, 0, 0, PI / 2);
        bx(p, R.light({ color: 0xffe6b8 }, 0.9), x, y - 0.1, 0.55, w * 0.94, 0.05, 0.1);
        halo(R, x, y - 1, 0.8, w * 2.2, 0xffc27a, 0.4, p);
      };

      bx(L, mb, 0, -1.2, 0.7, 6.4, 4.4, 1.4);
      bx(L, bk, 0, -1.6, 1.36, 3.6, 3.2, 0.2);
      bx(L, mb, 0, 1.15, 0.8, 7.2, 0.35, 1.9);
      for (const e of [-1, 1]) {
        put(L, CY, mb, e * 2.5, -1.2, 1.45, 0.36, 4.2, 0.36);
      }
      for (let i = 0; i < 3; i++) {
        put(L, CY, dk, -0.7 + i * 0.7, -2.9, 1.6, 0.2, 1.8, 0.2, 0, 0.3 * i, PI / 2);
      }
      flame(R, L, 0, -3, 1.7, 1.7);
      halo(R, 0, -1.5, 2.4, 13, 0xff8a3a, 0.5, L);
      frame(R, L, 0, 4.4, 3.6, 4.6, br, (c, w, h) => {
        const G = c.createRadialGradient(w / 2, h * 0.45, 20, w / 2, h / 2, h * 0.7);
        G.addColorStop(0, '#8a5a34');
        G.addColorStop(1, '#1c0f0a');
        c.fillStyle = G;
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#17131a';
        c.beginPath();
        c.moveTo(w * 0.14, h);
        c.lineTo(w * 0.24, h * 0.62);
        c.lineTo(w * 0.5, h * 0.54);
        c.lineTo(w * 0.76, h * 0.62);
        c.lineTo(w * 0.86, h);
        c.fill();
        c.fillStyle = '#f0e8dc';
        c.beginPath();
        c.moveTo(w * 0.4, h * 0.57);
        c.lineTo(w * 0.6, h * 0.57);
        c.lineTo(w * 0.5, h * 0.84);
        c.fill();
        c.fillStyle = '#b8202c';
        c.fillRect(w * 0.475, h * 0.6, w * 0.05, h * 0.2);
        c.fillStyle = '#d8283a';
        c.beginPath();
        c.ellipse(w / 2, h * 0.37, w * 0.23, h * 0.2, 0, 0, 7);
        c.fill();
        c.fillStyle = '#ffc23a';
        c.beginPath();
        c.moveTo(w * 0.44, h * 0.37);
        c.lineTo(w * 0.57, h * 0.37);
        c.lineTo(w * 0.53, h * 0.53);
        c.fill();
        c.fillStyle = '#fff';
        for (const e of [-1, 1]) {
          c.beginPath();
          c.ellipse(w / 2 + e * w * 0.1, h * 0.33, 17, 12, 0, 0, 7);
          c.fill();
        }
        c.fillStyle = '#111';
        for (const e of [-1, 1]) {
          c.beginPath();
          c.arc(w / 2 + e * w * 0.1, h * 0.335, 6, 0, 7);
          c.fill();
          c.save();
          c.translate(w / 2 + e * w * 0.1, h * 0.29);
          c.rotate(e * 0.35);
          c.fillRect(-24, -4, 48, 9);
          c.restore();
        }
      });
      lampy(L, 0, 7.1, 2.6);
      for (const e of [-1, 1]) {
        books(R, L, e * 7.6, -3.2, 0.7, 6.4, 6, 1.7, dk);
        lampy(L, e * 7.6, 7.35, 4);
      }
      for (const e of [-1, 1]) {
        const g = new T.Group();
        g.position.set(e * 4.2, F, 5);
        g.rotation.y = -e * 0.75 + 0;
        L.add(g);
        bx(g, lea, 0, 0.9, 0, 2.4, 0.8, 2.2);
        bx(g, lea, 0, 2.2, -0.95, 2.4, 2.8, 0.5);
        for (const s of [-1, 1]) {
          bx(g, lea, s * 1.2, 1.4, 0, 0.45, 1.3, 2.2);
          bx(g, lea, s * 1.05, 2.7, -0.55, 0.35, 1.5, 0.6);
        }
      }

      [
        ['#0f1a3a', '#ffd24a', 0],
        ['#7a1420', '#fff0d8', 1],
        ['#10352c', '#8affc0', 2],
      ].forEach(([bg, fg, k], i) => {
        const x = -6 + i * 6;
        frame(R, Q, x, 3.4, 4.2, 3.4, br, (c, w, h) => {
          c.fillStyle = bg;
          c.fillRect(0, 0, w, h);
          if (k === 0) {
            c.strokeStyle = fg;
            c.lineWidth = 14;
            c.beginPath();
            c.moveTo(20, h - 40);
            c.lineTo(130, h * 0.6);
            c.lineTo(200, h * 0.72);
            c.lineTo(w - 30, 40);
            c.stroke();
          }
          if (k === 1) {
            for (let j = 0; j < 8; j++) {
              c.fillStyle = j % 2 ? fg : '#d9a650';
              const H = 40 + rs() * 230;
              c.fillRect(24 + j * 48, h - H, 34, H);
            }
          }
          if (k === 2) {
            for (let j = 0; j < 60; j++) {
              c.fillStyle = [fg, '#d9a650', '#ffffff'][j % 3];
              c.beginPath();
              c.arc(rs() * w, rs() * h, 3 + rs() * 16, 0, 7);
              c.fill();
            }
          }
        });
        lampy(Q, x, 5.8, 2.6);
      });
      bx(Q, dk, 0, -2.1, 1.2, 17, 2.6, 2);
      bx(Q, br, 0, -0.76, 1.2, 17.2, 0.1, 2.2);
      for (let i = 0; i < 11; i++) {
        const x = -7.6 + i * 1.52;
        bx(Q, bk, x, -0.55, 1.2, 0.9, 0.3, 0.7);
        const g = std([0xffe0a0, 0xbfe8ff, 0xffc0c8][i % 3], {
          transparent: true,
          opacity: 0.75,
          roughness: 0.02,
          metalness: 0.1,
        });
        i % 2
          ? put(Q, new T.OctahedronGeometry(1, 0), g, x, 0.35, 1.2, 0.45, 0.8, 0.45)
          : bx(Q, g, x, 0.25, 1.2, 0.8, 1.3, 0.3);
        halo(R, x, 0.3, 1.5, 2.4, 0xffe0a8, 0.3, Q);
      }

      const am = (x) => {
        const g = new T.Group();
        const s = mt(0xc8d0da, 0.22, 0.85, { emissive: 0x20242c });
        g.position.set(x, F, 1.8);
        Q.add(g);
        bx(g, dk, 0, 0.2, 0, 2, 0.4, 1.8);
        for (const e of [-1, 1]) {
          put(g, CY, s, e * 0.38, 1.6, 0, 0.28, 2.5, 0.3);
          put(g, CY, s, e * 0.95, 3.6, 0, 0.22, 2, 0.22, 0, 0, e * 0.12);
          put(g, S3, s, e * 0.9, 4.6, 0, 0.42);
        }
        put(g, S3, s, 0, 3.8, 0, 0.85, 1.2, 0.6);
        put(g, CY, s, 0, 5.5, 0, 0.45, 1, 0.45);
        bx(g, bk, 0, 5.55, 0.42, 0.6, 0.1, 0.1);
        put(g, CO3, mt(0xb8202c, 0.7), 0, 6.5, 0, 0.2, 1.2, 0.2);
        put(g, CY, br, 1.4, 3.6, 0.3, 0.06, 6.6, 0.06);
      };
      am(11.4);

      for (const e of [-1, 1]) {
        bx(Z, dk, e * 1.75, 0.9, 0.08, 3.3, 8.6, 0.3);
        for (const y of [3, -1.2]) {
          bx(Z, wal, e * 1.75, y, 0.26, 2.4, 3.2, 0.12);
        }
        put(Z, S3, br, e * 0.42, 0.6, 0.5, 0.2);
      }
      bx(Z, br, 0, 5.4, 0.15, 7.4, 0.25, 0.4);
      for (const e of [-1, 1]) {
        bx(Z, br, e * 3.6, 0.9, 0.15, 0.22, 8.8, 0.4);
      }
      pic(
        R,
        Z,
        0,
        6.3,
        0.2,
        6,
        1.1,
        text('#1a0f08', '#e8c070', '700 #px Georgia,serif', ['MANAGING PARTNERS ONLY', 0.52, 40]),
      );
      for (const e of [-1, 1]) {
        const x = e * 10.6;
        pic(
          R,
          Z,
          x,
          2.6,
          0.02,
          7.4,
          8,
          cityPic(
            ['#070b18', '#1a2444', '#4a3a5a'],
            ['#1c2540', '#141b30', '#0c1120'],
            ['#ffd890', '#ffe9bd', '#ffc46b', '#cfe4ff'],
          ),
          { glow: 1 },
        );
        for (const s of [-1, 0, 1]) {
          bx(Z, bk, x + s * 3.75, 2.6, 0.12, 0.2, 8.2, 0.25);
        }
        for (const y of [-1.4, 2.6, 6.6]) {
          bx(Z, bk, x, y, 0.12, 7.6, 0.2, 0.25);
        }
        const cu = mt(0x6b1f26, 0.85);
        for (const s of [-1, 1]) {
          for (let i = 0; i < 4; i++) {
            put(Z, CY, cu, x + s * (3.7 + i * 0.26), 2.3, 0.5 + (i % 2) * 0.16, 0.18, 10.6, 0.18);
          }
        }
        bx(Z, br, x, 7.4, 0.6, 10, 0.18, 0.3);
        sofa(Z, x, 2.4, 5.2, lea, mt(0xc9a04a, 0.8));
      }
      bx(Z, dk, -5.5, 0.6, 0.9, 1.9, 8, 1.4);
      put(Z, CY, mt(0xf4ead0, 0.4), -5.5, 3.4, 1.65, 0.72, 0.08, 0.72, PI / 2);
      const pd = new T.Group();
      pd.position.set(-5.5, 2.1, 1.66);
      Z.add(pd);
      bx(pd, br, 0, -1.3, 0, 0.07, 2.6, 0.05);
      put(pd, CY, br, 0, -2.6, 0, 0.4, 0.08, 0.4, PI / 2);
      R.anim((t) => (pd.rotation.z = Math.sin(t / 480) * 0.16));
      bx(Z, bk, -5.5, 3.6, 1.72, 0.07, 0.5, 0.04);
      bx(Z, bk, -5.3, 3.4, 1.72, 0.45, 0.07, 0.04);
      plant(Z, 5.4, 1.6, 4.2, 0x2a170d);
      put(B, CY, br, 0, 7.2, 17, 0.05, 2.6, 0.05);
      put(B, new T.TorusGeometry(1.9, 0.07, 8, 36), br, 0, 5.9, 17, 1, 1, 1, PI / 2);
      lots(R, B, S3, R.light({ color: 0xffe6b8 }, 0.95), 10, (q, i) => {
        const a = i * 0.628;
        q.position.set(Math.cos(a) * 1.9, 6.15, 17 + Math.sin(a) * 1.9);
        q.scale.setScalar(0.2);
      });
      halo(R, 0, 6.1, 17, 10, 0xffcf90, 0.55, B);
    },

    sunset(R) {
      const [B] = start(R);
      const wh = mt(0xf2e8e0, 0.6);
      const gd = mt(0xd9a93f, 0.2, 0.95);
      const tk = std(0xffffff, {
        map: planks('#8a5636', '#7c4b2e', 8, 2, 1),
        roughness: 0.6,
        metalness: 0,
      });
      const bk = mt(0x1c1420, 0.4);
      const gl = std(0xcfeaf4, { transparent: true, opacity: 0.22, roughness: 0.03 });

      const gr = put(B, CY, R.light({ color: 0x8a3a4a }, 0.6), 0, -34, 0, 100, 0.1, 100);
      gr.castShadow = false;
      skyline(R, B, {
        wall: ['#7a3a5a', '#5a2a50', '#93486a'],
        win: ['#ffe0a0', '#ffc878', '#fff4d8'],
        lit: 0.42,
        a: [-2.5, 2.5],
        n: 96,
        r: [46, 70],
        h: [-15, 13],
        base: -34,
        w: 6,
        taper: 1.7,
      });
      skyline(R, B, {
        wall: ['#b85a70', '#a84c6a', '#c46a74'],
        win: ['#ffe8b0', '#ffd48a'],
        lit: 0.3,
        a: [-2.6, 2.6],
        n: 84,
        r: [76, 92],
        h: [-6, 22],
        base: -34,
        w: 7,
        taper: 1.7,
      });
      const hill = mt(0x9a4a6a, 1, 0, { flatShading: true, fog: false });
      for (let i = 0; i < 7; i++) {
        const a = -1.9 + i * 0.63;
        const h = put(
          B,
          new T.IcosahedronGeometry(1, 1),
          hill,
          Math.sin(a) * 96,
          -14,
          Math.cos(a) * 96,
          24,
          18 + rs() * 12,
          16,
        );
        h.castShadow = false;
      }
      for (let i = 0; i < 3; i++) {
        const g = new T.Group();
        const c = [0xff6a7a, 0x5ac0d0, 0xffc84a][i];
        put(g, S3, mt(c, 0.5), 0, 0, 0, 2.6, 3, 2.6);
        for (let k = 0; k < 4; k++) {
          put(g, new T.TorusGeometry(1, 0.02, 5, 30), wh, 0, 0, 0, 2.63, 3.03, 2.63, 0, k * 0.785);
        }
        put(g, CO3, mt(c, 0.5), 0, -3, 0, 1.3, 1.6, 1.3, PI);
        bx(g, tk, 0, -4.7, 0, 1, 0.8, 1);
        B.add(g);
        R.anim((t) =>
          g.position.set(
            [-17, 9, 27][i] + Math.sin(t / 9000 + i) * 3,
            13 + i * 2.5 + Math.sin(t / 2600 + i * 2) * 0.8,
            44 + i * 4,
          ),
        );
      }

      for (let i = 0; i < 9; i++) {
        const x = -20 + i * 5;
        bx(B, gl, x, -2.3, 28.6, 4.8, 2, 0.06);
        bx(B, gd, x - 2.45, -2.3, 28.6, 0.1, 2.2, 0.12);
      }
      bx(B, gd, 0, -1.25, 28.6, 45, 0.1, 0.18);
      for (const e of [-1, 1]) {
        for (let i = -2; i < 8; i++) {
          bx(B, gl, e * 22.4, -2.3, -7 + i * 5, 0.06, 2, 4.8);
          bx(B, gd, e * 22.4, -2.3, -9.45 + i * 5, 0.12, 2.2, 0.1);
        }
        bx(B, gd, e * 22.4, -1.25, 3.7, 0.18, 0.1, 50);
      }

      const n = 6;
      const fl = [0xff4a8a, 0x5ad8ff, 0xffd24a, 0x9a6aff].map((c) => R.light({ color: c }, 0.9));
      for (let i = 0; i < n * 4; i++) {
        const m = put(
          B,
          BX,
          fl[(i + ((i / n) | 0)) % 4],
          -5 + (i % n) * 2,
          F + 0.08,
          14.4 + ((i / n) | 0) * 2,
          1.86,
          0.12,
          1.86,
        );
        m.castShadow = false;
        R.anim((t) => (m.material = fl[(i * 7 + ((i / n) | 0) + Math.floor(t / 520)) % 4]));
      }
      bx(B, bk, 0, -2, 24.4, 7, 2.8, 1.8);
      pic(
        R,
        B,
        0,
        -2,
        23.47,
        6.6,
        2.2,
        neonT('LAST CALL CAPITAL', '#ff5aa0', 56, 'Impact,sans-serif'),
        { glow: 1, ry: PI },
      );
      for (const e of [-1, 1]) {
        put(B, CY, bk, e * 1.7, -0.5, 24.3, 0.95, 0.12, 0.95);
        put(B, CY, mt(0xff5aa0, 0.3), e * 1.7, -0.42, 24.3, 0.35, 0.06, 0.35);
        bx(B, bk, e * 5.4, -0.4, 24.8, 2.4, 6, 2);
        for (const y of [1.2, -1.4]) {
          put(B, CY, mt(0x3a3040, 0.3, 0.4), e * 5.4, y, 23.76, 0.9, 0.12, 0.9, PI / 2);
          const c = put(B, S3, gd, e * 5.4, y, 23.7, 0.32, 0.32, 0.12);
          R.anim((t) => c.scale.setScalar(0.3 + 0.07 * Math.abs(Math.sin(t / 240))));
        }
      }
      halo(R, 0, -1.8, 22.8, 11, 0xff5aa0, 0.45, B);
      const dj = cr(R, B, 0, -0.4, 25.8, 1.4, 0x7a6ae0, { ear: 'tall', bob: 2.4, ry: PI });
      put(dj, new T.TorusGeometry(0.74, 0.1, 8, 24, PI), gd, 0, 1.15, 0);
      for (const [x, z, c, o] of [
        [-3.6, 17, 0xf0a060, { ear: 'round' }],
        [-0.6, 18.8, 0x5ab0d0, { beak: 1, wing: 1 }],
        [3, 16.6, 0xf4c8d8, { ear: 'tall' }],
        [4.8, 19.6, 0xc8b090, { ear: 'round' }],
      ]) {
        cr(R, B, x, -2, z, 1.1, c, { ...o, bob: 2.2 + rs(), ry: PI * (rs() * 2) });
      }
      const ball = put(
        B,
        new T.IcosahedronGeometry(1, 2),
        std(0xffffff, { metalness: 1, roughness: 0.12, flatShading: true, emissive: 0x604050 }),
        0,
        6.7,
        22.4,
        0.85,
      );
      R.anim((t) => (ball.rotation.y = t / 900));
      put(B, CY, bk, 0, 8.3, 22.4, 0.03, 2.2, 0.03);
      halo(R, 0, 6.7, 22.4, 4, 0xfff0f8, 0.5, B);
      for (const e of [-1, 1]) {
        put(B, CY, tk, e * 8.6, 3, 22.4, 0.18, 13, 0.18);
      }
      bx(B, tk, 0, 9.4, 22.4, 18, 0.35, 0.35);
      string(R, B, [-8.6, 9, 22.4], [8.6, 9, 22.4], 1.3, 24, [0xffe0a0]);
      for (const e of [-1, 1]) {
        string(R, B, [e * 8.6, 9.2, 22.4], [e * 13.5, 9, 14.6], 0.9, 12, [0xffe0a0]);
      }

      for (const e of [-1, 1]) {
        const g = new T.Group();
        g.position.set(e * 16.6, 0, 15.6);
        g.rotation.y = (-e * PI) / 2;
        B.add(g);
        for (const x of [-3.6, 3.6]) {
          for (const z of [-2, 2]) {
            put(g, CY, wh, x, -0.2, z, 0.14, 6.4, 0.14);
          }
        }
        bx(g, wh, 0, 3.1, 0, 8, 0.25, 4.8);
        const cu = std(0xfff6ee, {
          transparent: true,
          opacity: 0.82,
          roughness: 0.9,
          side: T.DoubleSide,
        });
        for (const x of [-3.6, 3.6]) {
          for (let i = 0; i < 3; i++) {
            put(g, CY, cu, x - Math.sign(x) * i * 0.28, -0.2, 2, 0.17, 6.2, 0.17);
          }
        }
        sofa(g, 0, -0.6, 6, wh, mt(e > 0 ? 0xe0704a : 0x2f7f8f, 0.9));
        bx(g, tk, 0, -2.6, 2.2, 2.6, 0.2, 1.3);
        bottles(R, g, -0.8, -2.5, 2.2, 5, 0.4);
        cr(R, g, -1.2, -1.4, 0.2, 0.9, e > 0 ? 0xd9a066 : 0x9ab0c0, { ear: 'round', bob: 9 });
        halo(R, 0, 1, 1, 8, 0xffd8a0, 0.35, g);
      }
      for (const [x, z] of [[-19, 6.6]]) {
        put(B, CY, tk, x, -2.7, z, 2.7, 1.5, 2.7);
        put(B, CY, R.light({ color: 0x5ae8f4 }, 0.85), x, -1.98, z, 2.4, 0.1, 2.4);
        halo(R, x, -1.6, z, 9, 0x5af0ff, 0.5, B);
        cr(R, B, x - 0.9, -1.6, z, 0.8, 0xc8a890, { ear: 'round', bob: 8, ry: 1.4 });
        cr(R, B, x + 0.6, -1.6, z + 0.9, 0.8, 0x8a90b0, { beak: 1, wing: 1, bob: 7, ry: 1.9 });
      }
      sofa(B, 18.6, 5.6, 5, wh, mt(0xf0c05a, 0.9), -PI / 2);
      for (const [x, z] of [
        [-12.4, 20.5],
        [12.4, 20.5],
        [-10.6, 27],
        [10.6, 27],
      ]) {
        put(B, CY, tk, x, -1, z, 0.12, 4.8, 0.12);
        flame(R, B, x, 1.4, z, 0.75);
      }
      for (const [x, z, h, l] of [
        [-14.5, 26, 9.5, 0.7],
        [14.5, 26.4, 10, -0.8],
        [-20.6, 23, 8, 0.5],
        [20.6, 22.6, 8.6, -0.5],
        [-20, 1.6, 9, 0.6],
        [20, 0.6, 9.4, -0.6],
      ]) {
        palm(R, B, x, z, h, l);
      }
    },

    casino(R) {
      const [B, L, Q, Z] = start(R);
      const em = { emissive: 0x7a4a06, emissiveIntensity: 0.45 };
      const gd = mt(0xf2b632, 0.22, 0.9, em);
      const gm = mt(0xd9a02c, 0.45, 0.75, em);
      const red = mt(0x9a1220, 0.6, 0.05, { emissive: 0x300408 });
      mt(0x120c0c, 0.12, 0.3);
      const wh = mt(0xfaf4e6, 0.4);
      const gn = mt(0x14804a, 0.9);
      const wd = mt(0x5a1a0c, 0.2, 0.2);

      const deco = (c, w, h) => {
        const G = c.createLinearGradient(0, 0, 0, h);
        G.addColorStop(0, '#5a0a18');
        G.addColorStop(1, '#1c0408');
        c.fillStyle = G;
        c.fillRect(0, 0, w, h);
        c.lineWidth = 5;
        for (let i = 0; i < 13; i++) {
          c.strokeStyle = '#ffd05a';
          c.beginPath();
          c.moveTo(w / 2, h * 0.94);
          const a = -PI / 2 + (i - 6) * 0.2;
          c.lineTo(w / 2 + Math.cos(a) * h * 0.62, h * 0.94 + Math.sin(a) * h * 0.62);
          c.stroke();
        }
        for (const r of [0.2, 0.36, 0.52, 0.62]) {
          c.strokeStyle = '#ffb52e';
          c.lineWidth = 8;
          c.beginPath();
          c.arc(w / 2, h * 0.94, h * r, PI * 1.12, PI * 1.88);
          c.stroke();
        }
        c.fillStyle = '#ffe29a';
        c.beginPath();
        c.arc(w / 2, h * 0.94, 46, PI, 0);
        c.fill();
        c.font = '900 100px serif';
        c.textAlign = 'center';
        c.fillText('♠♥♦♣'[Math.floor(rs() * 4)], w / 2, h * 0.24);
      };
      for (const p of [L, Q]) {
        for (let i = 0; i < 4; i++) {
          const z = -5 + i * 6;
          const x = p === L ? 8 - z : z - 8;
          pic(R, p, x, 2.6, 0.05, 3.5, 5.3, deco, { glow: 1 });
          for (const e of [-1, 1]) {
            bx(p, gd, x + e * 1.85, 2.6, 0.05, 0.2, 5.7, 0.3);
          }
          halo(R, x, 1, 0.6, 6, 0xffb040, 0.25, p);
        }
      }

      const table = (p, x, z, ry, c1, c2) => {
        const g = new T.Group();
        g.position.set(x, F, z);
        g.rotation.y = ry;
        p.add(g);
        const s = new T.CylinderGeometry(3, 3, 0.3, 36, 1, false, -PI / 2, PI);
        put(g, s, gn, 0, 2.3, 0);
        put(g, new T.TorusGeometry(3, 0.22, 8, 36, PI), wd, 0, 2.35, 0, 1, 1, 1, PI / 2);
        bx(g, wd, 0, 2.3, -0.1, 6.4, 0.36, 0.3);
        put(g, CY, gd, 0, 1.1, 1, 0.45, 2.2, 0.45);
        put(g, CY, gd, 0, 0.1, 1, 1.2, 0.2, 1.2);
        cr(R, g, 0, 3, -1.2, 1.05, 0xe8e0d0, { ear: 'round', bow: 0xb5142a, bob: 5 });
        cr(R, g, -2.4, 1.9, 3, 0.95, c1, { ear: 'tall', bob: 4, ry: PI - 0.5 });
        cr(R, g, 2.4, 1.9, 3, 0.95, c2, { beak: 1, wing: 1, bob: 6, ry: PI + 0.5 });
        lots(R, g, BX, wh, 9, (q, i) => {
          const a = 0.6 + i * 0.24;
          q.position.set(-Math.cos(a) * 1.9, 2.48, Math.sin(a) * 1.6);
          q.rotation.y = a;
          q.scale.set(0.42, 0.02, 0.6);
        });
        lots(
          R,
          g,
          CY,
          mt(0xffffff, 0.4),
          36,
          (q, i) => {
            const k = (i / 6) | 0;
            q.position.set(
              -1.9 + k * 0.75,
              2.5 + (i % 6) * 0.09,
              0.6 + Math.sin(k * 0.6) * 0.4 + (k % 2) * 0.9,
            );
            q.scale.set(0.2, 0.08, 0.2);
          },
          [0xc8142a, 0x17131a, 0x2a4fb0, 0xe0a41c],
        );
        halo(R, 0, 5, 1, 7, 0xffd890, 0.35, g);
        put(g, CO3, gd, 0, 6.6, 1, 1.4, 1, 1.4);
        put(g, CY, gd, 0, 8.8, 1, 0.05, 4, 0.05);
      };
      table(B, -11.4, 11.6, 0.9, 0xc8a06a, 0x7f8794);
      table(B, 11.4, 11.6, -0.9, 0xd8a8a0, 0x5a6a8a);

      bx(
        Z,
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
        -0.25,
        33,
        13,
        0.4,
      );
      for (const y of [-3.1, 8.6]) {
        bx(Z, gd, 0, y, 0.1, 33, 0.6, 0.7);
      }
      for (let i = 0; i < 7; i++) {
        bx(Z, wh, 0, F + 0.25 + i * 0.42, 6.2 - i * 0.75, 10 - i * 0.55, 0.5, 0.8);
        bx(Z, red, 0, F + 0.52 + i * 0.42, 6.2 - i * 0.75, 4, 0.06, 0.84);
      }
      bx(Z, wh, 0, -1.9, 0.8, 6.4, 3, 1.6);
      for (const e of [-1, 1]) {
        const c = new T.CatmullRomCurve3([
          V3(e * 5, -1.6, 6.4),
          V3(e * 4.1, 0.2, 3.6),
          V3(e * 3.2, 1.5, 1.4),
        ]);
        put(Z, new T.TubeGeometry(c, 16, 0.16, 8), gd, 0, 0, 0);
        for (let i = 0; i < 6; i++) {
          const q = c.getPoint(i / 5);
          put(Z, CY, gd, q.x, q.y - 0.8, q.z, 0.07, 1.7, 0.07);
        }
        put(Z, S3, gd, e * 5, -1.2, 6.5, 0.42);
      }
      for (const e of [-1, 1]) {
        bx(Z, red, e * 1.15, 2.5, 0.2, 2.2, 5.6, 0.3);
        for (let i = 0; i < 12; i++) {
          put(Z, S3, gd, e * (0.45 + (i % 3) * 0.68), 0.8 + ((i / 3) | 0) * 1.15, 0.4, 0.12);
        }
        put(Z, CY, gd, e * 0.3, 2.3, 0.55, 0.07, 1.6, 0.07);
      }
      put(Z, new T.TorusGeometry(2.6, 0.24, 10, 40, PI), gd, 0, 5.2, 0.2, 1, 0.75, 1);
      for (const e of [-1, 1]) {
        bx(Z, gd, e * 2.6, 2.4, 0.2, 0.4, 5.8, 0.5);
      }
      pic(R, Z, 0, 7.9, 0.8, 9, 1.5, neonT('HIGH ROLLERS', '#ffb52e', 112, 'Impact,sans-serif'), {
        glow: 1,
      });
      halo(R, 0, 7.4, 1.4, 16, 0xffb52e, 0.45, Z);
      halo(R, 0, 3, 1.6, 10, 0xffd890, 0.35, Z);
      for (const e of [-1, 1]) {
        const l = cr(R, Z, e * 6.6, -0.5, 3.6, 1.5, 0xf2b632, {
          ear: 'round',
          belly: 0xffd86a,
          ry: -e * 0.2,
        });
        l.traverse((o) => {
          if (o.isMesh && o.scale.x > 0.15) {
            o.material = gd;
          }
        });
        put(l, new T.TorusGeometry(0.66, 0.24, 8, 14), gm, 0, 1.12, -0.22);
        bx(Z, wh, e * 6.6, -2.7, 3.6, 2.6, 1.4, 2.2);
        put(Z, CY, gd, e * 4.6, 2.6, 0.6, 0.55, 12, 0.55);
      }

      bx(Z, wd, -11.6, -1.8, 2, 7.6, 3.2, 1.8);
      bx(Z, gd, -11.6, -0.1, 2, 7.8, 0.2, 2.2);
      lots(R, Z, CY, gd, 18, (q, i) => {
        q.position.set(-15 + i * 0.4, 2.4, 2.4);
        q.scale.set(0.06, 4.8, 0.06);
      });
      bx(Z, gd, -11.6, 4.9, 2.4, 7.6, 0.5, 0.4);
      pic(
        R,
        Z,
        -11.6,
        5.9,
        2.4,
        6.4,
        1.4,
        neonT('CASHIER', '#ffe27a', 110, 'Impact,sans-serif', 1),
        { glow: 1 },
      );
      for (const x of [-13.3, -10]) {
        cr(R, Z, x, 0.5, 0.9, 1, [0x9a9aa2, 0xc88a7a][x > -12 ? 1 : 0], {
          ear: 'round',
          bow: 0x14804a,
          bob: 6,
        });
      }
      lots(R, Z, BX, mt(0x6aa86a, 0.7), 44, (q, i) => {
        q.position.set(-14.8 + (i % 11) * 0.64, 0.15 + ((i / 11) | 0) * 0.3, 2.9);
        q.scale.set(0.58, 0.26, 0.4);
      });
      halo(R, -11.6, 2.6, 2.6, 11, 0xffd890, 0.35, Z);
      bx(Z, wd, 11.6, -1.8, 2.8, 7.6, 3.2, 1.6);
      bx(Z, gd, 11.6, -0.1, 2.8, 7.9, 0.2, 2);
      for (let k = 0; k < 3; k++) {
        bx(Z, R.light({ color: 0xffd070 }, 0.9), 11.6, 1.3 + k * 1.6, 0.5, 7, 0.1, 0.8);
        bottles(R, Z, 8.5, 1.4 + k * 1.6, 0.5, 18);
      }
      halo(R, 11.6, 3, 1.4, 11, 0xffb84a, 0.4, Z);
      cr(R, Z, 11.6, 0.6, 1.7, 1.05, 0x2a2a34, {
        beak: 1,
        wing: 1,
        bow: 0xb5142a,
        bob: 5,
        belly: 0xffffff,
      });
      for (let i = 0; i < 4; i++) {
        put(Z, CY, gd, 8.8 + i * 1.9, -2.4, 4.8, 0.1, 2, 0.1);
        put(Z, CY, red, 8.8 + i * 1.9, -1.4, 4.8, 0.62, 0.25, 0.62);
      }
      cr(R, Z, 8.8, -0.4, 4.8, 0.9, 0xd9a066, { ear: 'round', bob: 7, ry: PI });
      pic(R, Z, 11.6, 6.4, 0.6, 6, 1.3, neonT('COMP DRINKS', '#ff5a7a', 84, 'Impact,sans-serif'), {
        glow: 1,
      });
      const cd = new T.Group();
      cd.position.set(0, 8.4, 16.5);
      B.add(cd);
      for (let k = 0; k < 4; k++) {
        const r = 2.7 - k * 0.62;
        put(cd, new T.TorusGeometry(r, 0.08, 6, 36), gd, 0, -k * 0.45, 0, 1, 1, 1, PI / 2);
        lots(R, cd, CO3, R.light({ color: 0xffe9a8 }, 0.9), Math.round(r * 10), (q, i) => {
          const a = (i / Math.round(r * 10)) * 6.283;
          q.position.set(Math.cos(a) * r, -k * 0.45 - 0.34, Math.sin(a) * r);
          q.scale.set(0.08, 0.5, 0.08);
          q.rotation.x = PI;
        });
      }
      halo(R, 0, -1, 0, 12, 0xffcf70, 0.5, cd);
      R.anim((t) => (cd.rotation.y = -t / 8000));
    },

    jet(R) {
      const [B, L, Q, Z] = start(R);
      const wal = std(0xffffff, {
        map: planks('#4a2a1e', '#402318', 5, 2, 1),
        roughness: 0.3,
        metalness: 0.12,
      });
      const cr2 = mt(0xe8e0d2, 0.55);
      const gd = mt(0xd9a93f, 0.22, 0.95, { emissive: 0x3a2606 });
      const dk = mt(0x1c1a20, 0.4, 0.2);
      const nv = mt(0x24304a, 0.7);
      const wh = mt(0xf4f0ea, 0.5);
      bx(Z, wal, 0, 2.6, -0.2, 33, 12.6, 0.3);
      for (const y of [-2.9, 5.6]) {
        bx(Z, gd, 0, y, 0.02, 33, 0.14, 0.1);
      }

      pic(
        R,
        Z,
        0,
        1.4,
        0.02,
        6.4,
        8.6,
        (c, w, h) => {
          const G = c.createLinearGradient(0, 0, 0, h);
          G.addColorStop(0, '#3a2440');
          G.addColorStop(1, '#8a5a4a');
          c.fillStyle = G;
          c.fillRect(0, 0, w, h);
          c.fillStyle = '#ffd9a0';
          c.globalAlpha = 0.35;
          c.beginPath();
          c.arc(w * 0.2, h * 0.36, 120, 0, 7);
          c.arc(w * 0.8, h * 0.36, 120, 0, 7);
          c.fill();
          c.globalAlpha = 1;
          c.fillStyle = '#8ad0f4';
          c.beginPath();
          c.ellipse(w / 2, h * 0.28, 80, 104, 0, 0, 7);
          c.fill();
          c.strokeStyle = '#e0b04a';
          c.lineWidth = 14;
          c.stroke();
          c.fillStyle = '#fff';
          c.beginPath();
          c.ellipse(w / 2 - 20, h * 0.33, 44, 16, 0, 0, 7);
          c.fill();
          c.fillStyle = '#5a3a44';
          c.fillRect(w * 0.08, h * 0.46, w * 0.84, h * 0.2);
          c.fillStyle = '#fbf4ea';
          c.fillRect(w * 0.1, h * 0.62, w * 0.8, h * 0.24);
          c.fillStyle = '#fff';
          for (const x of [0.16, 0.54]) {
            c.fillRect(w * x, h * 0.55, w * 0.3, h * 0.1);
          }
          c.fillStyle = '#b8405a';
          c.fillRect(w * 0.1, h * 0.74, w * 0.8, h * 0.15);
          c.fillStyle = '#4a2a30';
          c.fillRect(0, h * 0.89, w, h * 0.11);
        },
        { glow: 1 },
      );
      for (const e of [-1, 1]) {
        bx(Z, gd, e * 3.35, 1.2, 0.15, 0.3, 9.2, 0.4);
        for (let i = 0; i < 4; i++) {
          put(Z, CY, nv, e * (3.1 - i * 0.24), 1.2, 0.5 + (i % 2) * 0.12, 0.17, 8.8, 0.17);
        }
      }
      bx(Z, gd, 0, 5.8, 0.15, 7, 0.3, 0.4);
      pic(
        R,
        Z,
        0,
        6.7,
        0.1,
        5.4,
        0.9,
        text(null, '#f0cf86', '700 #px Georgia,serif', ['Do not disturb the billionaire', 0.5, 36]),
        { cut: 1 },
      );
      halo(R, 0, 1.4, 1.2, 12, 0xffc890, 0.35, Z);

      bx(Z, dk, -10.4, 2.3, 0.15, 9, 5.2, 0.25);
      pic(
        R,
        Z,
        -10.4,
        2.3,
        0.3,
        8.6,
        4.8,
        (c, w, h) => {
          const G = c.createLinearGradient(0, 0, 0, h);
          G.addColorStop(0, '#ff8a5a');
          G.addColorStop(1, '#5a2a6a');
          c.fillStyle = G;
          c.fillRect(0, 0, w, h);
          c.fillStyle = '#ffe29a';
          c.beginPath();
          c.arc(w * 0.7, h * 0.45, 90, 0, 7);
          c.fill();
          c.fillStyle = '#2a1436';
          c.fillRect(0, h * 0.78, w, h * 0.22);
          for (let i = 0; i < 9; i++) {
            c.fillRect(i * 100, h * (0.55 + rs() * 0.2), 70, h);
          }
          c.fillStyle = '#fff';
          c.font = '900 78px Impact,"Arial Black",sans-serif';
          c.textAlign = 'center';
          c.fillText('THE LAST COVENANT', w / 2, h * 0.3);
          c.font = '600 30px Arial';
          c.fillText('He only had one ratio left.', w / 2, h * 0.4);
        },
        { glow: 1 },
      );
      halo(R, -10.4, 2.3, 1, 15, 0xff9a6a, 0.35, Z);
      for (const x of [-12.6, -8.4]) {
        const g = new T.Group();
        g.position.set(x, F, 6);
        g.rotation.y = PI;
        Z.add(g);
        bx(g, cr2, 0, 1, 0, 2.4, 0.8, 2.3);
        bx(g, cr2, 0, 2.4, -1, 2.4, 2.8, 0.55);
        for (const e of [-1, 1]) {
          bx(g, cr2, e * 1.25, 1.5, 0, 0.4, 1, 2.3);
        }
        if (x < -10) {
          cr(R, g, 0, 2.3, 0.2, 0.95, 0xd9a066, { ear: 'round', bob: 8 });
        }
      }
      bx(Z, wal, 10.4, -1.8, 1.6, 9, 3.2, 2.4);
      bx(Z, wh, 10.4, -0.12, 1.6, 9.2, 0.18, 2.6);
      for (let k = 0; k < 2; k++) {
        bx(Z, gd, 10.4, 1.9 + k * 1.7, 0.6, 8.4, 0.1, 1);
        bottles(R, Z, 6.8, 1.95 + k * 1.7, 0.6, 21);
      }
      bx(Z, R.light({ color: 0xffe0b0 }, 0.9), 10.4, 5.1, 0.6, 8.4, 0.08, 0.8);
      halo(R, 10.4, 3, 1.4, 11, 0xffd9a0, 0.35, Z);
      bx(Z, dk, 13.4, 0.7, 1.4, 1.7, 1.5, 1.4);
      put(Z, S3, gd, 8, 0.35, 2, 0.75, 0.42, 0.75);
      lots(
        R,
        Z,
        S3,
        mt(0xffffff, 0.6),
        16,
        (q, i) => {
          q.position.set(
            10 + (i % 4) * 0.45,
            0.1 + ((i / 8) | 0) * 0.3,
            1.6 + (((i / 4) | 0) % 2) * 0.45,
          );
          q.scale.setScalar(0.22);
        },
        [0xe0504a, 0xf0b03a, 0x7ab04a],
      );
      cr(R, Z, 11.6, -1.4, 4.4, 1.2, 0x1c2030, {
        beak: 1,
        wing: 1,
        bow: 0xc2263a,
        bob: 5,
        belly: 0xffffff,
        ry: 0.2,
      });
      put(Z, CY, gd, 10.3, -1.2, 5.2, 0.7, 0.07, 0.7);

      const div = (p, x, c) => {
        const g = sofa(p, x, 3, 7, cr2, mt(c, 0.8));
        return g;
      };
      div(L, -3.4, 0x2f4a7a);
      div(Q, 3.4, 0xb0563a);
      cr(R, L, -4.4, -1, 3.2, 0.95, 0x9a9aa2, { ear: 'tall', bob: 9 });
      cr(R, Q, 4.6, -1, 3.2, 0.95, 0xc8b090, { ear: 'round', bob: 7 });
      bx(L, wal, -3.4, -2.5, 5.8, 3.2, 0.2, 1.6);
      bx(Q, wal, 3.4, -2.5, 5.8, 3.2, 0.2, 1.6);
      bottles(R, Q, 2.8, -2.4, 5.8, 3, 0.5);
      for (const [i, c] of [
        [0, 0x7a3a24],
        [1, 0x24304a],
        [2, 0xc9a06a],
      ]) {
        bx(L, mt(c, 0.6), -10.4 - (i % 2) * 0.3, F + 0.55 + i * 1.1, 2.6, 2.8 - i * 0.3, 1, 1.6);
        bx(L, gd, -10.4 - (i % 2) * 0.3, F + 0.55 + i * 1.1, 3.42, 0.3, 0.3, 0.05);
      }
      plant(Q, 10.8, 2.4, 3.6, 0xd9a93f);

      for (const e of [-1, 1]) {
        const w = new T.Group();
        w.position.set(e * 17, -6, 7);
        B.add(w);
        const s = new T.Shape();
        s.moveTo(0, -4);
        s.lineTo(34, 5);
        s.lineTo(34, 7.6);
        s.lineTo(0, 5);
        const m = put(
          w,
          new T.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: false }),
          wh,
          0,
          0,
          0,
          e,
          1,
          1,
          PI / 2,
        );
        m.castShadow = false;
        m.material = mt(0xeef2f6, 0.4, 0.2, { side: T.DoubleSide });
        put(w, CY, mt(0xd8dee6, 0.3, 0.4), e * 12, -1.6, 0, 1.7, 5, 1.7, PI / 2);
        bx(w, wh, e * 34, 1.4, 6.4, 0.3, 3.4, 2);
        const b = halo(R, e * 34.4, 3, 6.4, 4, e > 0 ? 0x5aff8a : 0xff4a3a, 0.9, w);
        R.anim((t) => (b.visible = t % 1400 < 500));
      }
    },

    yacht(R) {
      const [B] = start(R);
      const gd = mt(0xe0b04a, 0.2, 0.95, { emissive: 0x4a3008, emissiveIntensity: 0.3 });
      const wh = mt(0xf6f6f9, 0.3, 0.05, { emissive: 0x20222c });
      mt(0x101a34, 0.2, 0.4);
      const bk = mt(0x0c0d14, 0.15, 0.3);
      const gls = std(0x0a1020, { roughness: 0.04, metalness: 0.7, emissive: 0x0c1a3a });
      const tk = std(0xffffff, {
        map: planks('#c08a54', '#b0794a', 8, 3, 2),
        roughness: 0.5,
        metalness: 0,
      });

      skyline(R, B, {
        wall: ['#1a1838', '#231c44', '#13122c'],
        win: ['#ffd890', '#ffb46a', '#fff0c8', '#8ad0ff'],
        lit: 0.5,
        a: [-2.3, 2.3],
        n: 96,
        r: [84, 95],
        h: [-3, 13],
        base: -10,
        w: 4,
        rows: 16,
      });
      const hl = mt(0x2a2350, 1, 0, { flatShading: true, fog: false, emissive: 0x120e28 });
      for (let i = 0; i < 11; i++) {
        const a = -2.2 + i * 0.44;
        const h = put(
          B,
          new T.IcosahedronGeometry(1, 1),
          hl,
          Math.sin(a) * 99,
          -9,
          Math.cos(a) * 99,
          24,
          15 + rs() * 13,
          8,
          0,
          a,
        );
        h.castShadow = false;
      }
      put(B, S3, R.light({ color: 0xfff6e0 }, 0.95), -62, 30, 58, 6);
      halo(R, -62, 30, 58, 40, 0xfff0d0, 0.45, B);
      for (let i = 0; i < 9; i++) {
        const h = halo(R, -62 + i * 4.4, -9.4, 58 - i * 4.1, 7 - i * 0.4, 0xfff0d0, 0.35, B);
        h.scale.y = 1.6;
      }
      const boat = (x, z, s, ry) => {
        const g = new T.Group();
        g.position.set(x, -9.4, z);
        g.rotation.y = ry;
        g.scale.setScalar(s);
        B.add(g);
        const h = new T.Shape();
        h.moveTo(-8, 1.3);
        h.lineTo(-7.4, -1);
        h.lineTo(6, -1);
        h.quadraticCurveTo(8.6, 0.6, 10.4, 2.4);
        h.lineTo(4, 1.6);
        put(
          g,
          new T.ExtrudeGeometry(h, {
            depth: 2.6,
            bevelEnabled: true,
            bevelSize: 0.2,
            bevelThickness: 0.5,
            bevelSegments: 2,
          }),
          wh,
          0,
          0,
          -1.3,
        );
        for (let k = 0; k < 3; k++) {
          const w = 9.4 - k * 2.6;
          const q = new T.Shape();
          q.moveTo(-w / 2, 0);
          q.lineTo(-w / 2 + 0.3, 1.1);
          q.lineTo(w / 2 - 1.2, 1.1);
          q.lineTo(w / 2, 0);
          const m = k === 1 ? gls : R.light({ color: 0xffcf80 }, 0.9);
          put(
            g,
            new T.ExtrudeGeometry(q, { depth: 2.8 - k * 0.4, bevelEnabled: false }),
            m,
            -1.6 - k * 0.3,
            1.5 + k * 1.4,
            -1.4 + k * 0.2,
          );
          bx(g, wh, -1.8 - k * 0.3, 2.7 + k * 1.4, 0, w - 0.4, 0.24, 3.4 - k * 0.5);
        }
        bx(g, wh, -2.8, 6.9, 0, 0.3, 1.6, 2);
        put(g, S3, wh, -2.8, 7.7, 0, 0.4);
        halo(R, 0, 2.4, 0, 15, 0xffc878, 0.35, g);
        R.anim((t) => {
          g.rotation.z = Math.sin(t / 1900 + x) * 0.02;
          g.position.y = -9.4 + Math.sin(t / 1500 + z) * 0.2;
        });
      };
      boat(-44, 6, 1.15, 0.25);
      boat(48, 14, 1.35, PI - 0.2);
      boat(-56, -16, 1, 0.1);
      boat(58, -12, 1.1, PI + 0.15);
      boat(-60, 34, 1.2, 0.7);
      boat(46, 42, 1, PI - 0.8);
      for (let i = 0; i < 4; i++) {
        const g = new T.Group();
        const m = mt(0x6a86b8, 0.25, 0.1);
        const e = i % 2 ? 1 : -1;
        put(g, S3, m, 0, 0, 0, 1.5, 0.45, 0.42);
        put(g, CO3, m, 1.6, -0.05, 0, 0.16, 0.7, 0.16, 0, 0, -1.57);
        put(g, CO3, m, -0.1, 0.55, 0, 0.3, 0.6, 0.08, 0, 0, 0.5);
        put(g, BX, m, -1.6, 0, 0, 0.5, 0.08, 1.2);
        B.add(g);
        R.anim((t) => {
          const k = (t / 2600 + i * 0.37) % 1;
          const z = 8 - ((t / 2600 + i * 0.37) % 5) * 5 + i * 5;
          g.position.set(e * (27 + i * 2), -11.5 + Math.sin(k * PI) * 5.2, z - k * 5);
          g.rotation.set(0, PI / 2, Math.cos(k * PI) * 0.9);
        });
      }

      const Y = new T.Group();
      Y.position.set(0, 0, 25);
      Y.rotation.y = PI;
      B.add(Y);
      const sl = (w, top, h, z, m, f = 2.2) => {
        const s = new T.Shape();
        s.moveTo(-w / 2, -14);
        s.lineTo(-w / 2, -1.5);
        s.bezierCurveTo(-w / 2, f * 0.7, -w / 4, f, 0, f);
        s.bezierCurveTo(w / 4, f, w / 2, f * 0.7, w / 2, -1.5);
        s.lineTo(w / 2, -14);
        const a = put(
          Y,
          new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 14 }),
          m,
          0,
          top,
          z,
        );
        a.rotation.x = PI / 2;
        return a;
      };
      const edge = (w, z, f = 2.2, n = 26) => {
        const c = new T.CubicBezierCurve3(
          V3(-w / 2, 0, -1.5 + z),
          V3(-w / 2, 0, f * 0.7 + z),
          V3(-w / 4, 0, f + z),
          V3(0, 0, f + z),
        );
        const o = [];
        for (let i = 0; i <= n / 2; i++) {
          o.push(c.getPoint(i / (n / 2)));
        }
        for (let i = n / 2 - 1; i >= 0; i--) {
          const q = c.getPoint(i / (n / 2));
          o.push(V3(-q.x, 0, q.z));
        }
        return [V3(-w / 2, 0, z - 8), ...o, V3(w / 2, 0, z - 8)];
      };
      const railing = (w, z, y) => {
        const E = edge(w, z);
        for (const h of [1.05, 0.55]) {
          put(
            Y,
            new T.TubeGeometry(
              new T.CatmullRomCurve3(E.map((q) => V3(q.x, y + h, q.z))),
              70,
              h > 1 ? 0.06 : 0.03,
              6,
            ),
            gd,
            0,
            0,
            0,
          );
        }
        lots(R, Y, CY, gd, E.length, (q, i) => {
          q.position.set(E[i].x, y + 0.52, E[i].z);
          q.scale.set(0.045, 1.05, 0.045);
        });
      };
      const glowEdge = (w, z, y) =>
        put(
          Y,
          new T.TubeGeometry(
            new T.CatmullRomCurve3(edge(w, z).map((q) => V3(q.x * 0.985, y, q.z - 0.12))),
            70,
            0.07,
            6,
          ),
          R.light({ color: 0xffd890 }, 0.95),
          0,
          0,
          0,
        );

      sl(
        19,
        1.05,
        4.45,
        -2.2,
        R.light(
          {
            map: tex(
              1024,
              128,
              (c, w, h) => {
                const G = c.createLinearGradient(0, 0, 0, h);
                G.addColorStop(0, '#ffe9bc');
                G.addColorStop(1, '#d8954a');
                c.fillStyle = G;
                c.fillRect(0, 0, w, h);
              },
              0.08,
              0.22,
            ),
          },
          0.9,
        ),
      );
      {
        const E = edge(19.1, -2.2);
        lots(R, Y, BX, wh, E.length, (q, i) => {
          q.position.set(E[i].x, -1.2, E[i].z);
          q.scale.set(i % 4 ? 0.14 : 0.6, 4.5, i % 4 ? 0.14 : 0.5);
        });
      }
      for (const [x, c, o] of [
        [-5.4, 0x5a3a3a, { ear: 'tall' }],
        [-2.2, 0x2a2a34, { beak: 1, wing: 1 }],
        [2.6, 0x6a5a4a, { ear: 'round' }],
        [5.8, 0x3a4a5a, { ear: 'tall' }],
      ]) {
        cr(R, Y, x, -2.2, -0.1 + 1.1 * (1 - Math.abs(x) / 7), 1.1, c, {
          ...o,
          bow: 0xe0b04a,
          bob: 4 + rs() * 3,
        });
      }
      sl(25, 1.6, 0.55, 1.6, wh);
      glowEdge(25, 1.6, 0.98);
      railing(24.4, 1.4, 1.6);
      sl(18.6, 2.7, 1.1, -1.8, wh);
      sl(18.3, 4.6, 1.95, -1.9, gls);
      sl(22, 5.05, 0.45, -0.3, wh);
      glowEdge(22, -0.3, 4.55);
      railing(21.4, -0.5, 5.05);
      sl(13, 5.95, 0.9, -3.6, wh);
      sl(12.7, 7.6, 1.7, -3.7, gls);
      sl(16, 8.05, 0.45, -2.3, wh);
      glowEdge(16, -2.3, 7.55);
      for (const [w, y, z] of [
        [18.4, 3.65, -1.86],
        [12.8, 6.75, -3.66],
      ]) {
        const E = edge(w, z);
        lots(R, Y, BX, wh, E.length, (q, i) => {
          q.position.set(E[i].x, y, E[i].z);
          q.scale.set(i % 3 ? 0.001 : 0.2, w > 15 ? 1.95 : 1.7, 0.2);
        });
      }
      for (const x of [-2.4, 2.4]) {
        cr(R, Y, x, 6.35, -1.25, 0.6, x < 0 ? 0xf0f0f4 : 0xd9a066, {
          ear: 'round',
          hat: '',
          bow: 0x101a34,
          bob: 6,
        });
      }
      for (const [x, c] of [
        [-6.2, 0x1c2030],
        [-3.2, 0xd9a066],
        [4.2, 0xf0f0f4],
        [8, 0x8a7a9a],
      ]) {
        cr(
          R,
          Y,
          x,
          2.8,
          2.3 - Math.abs(x) * 0.12,
          0.95,
          c,
          c === 0x1c2030
            ? { beak: 1, wing: 1, bow: 0xc2263a, bob: 4, belly: 0xffffff }
            : { ear: 'round', bow: 0xe0b04a, bob: 3 + rs() * 3 },
        );
      }
      pic(
        R,
        Y,
        0,
        1.32,
        3.98,
        10.4,
        1.15,
        (c, w, h) => {
          c.fillStyle = '#101a34';
          c.fillRect(0, 0, w, h);
          c.strokeStyle = '#e8c05a';
          c.lineWidth = 5;
          c.strokeRect(6, 6, w - 12, h - 12);
          c.fillStyle = '#ffe09a';
          c.font = '700 66px Georgia,serif';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.fillText('MARGIN  OF  SAFETY', w / 2, h * 0.54);
        },
        { glow: 1 },
      );

      for (const e of [-1, 1]) {
        const f = new T.Shape();
        f.moveTo(-1.8, 0);
        f.lineTo(1.4, 0);
        f.lineTo(-0.6, 4.2);
        f.lineTo(-2, 4.2);
        const a = put(
          Y,
          new T.ExtrudeGeometry(f, { depth: 0.4, bevelEnabled: false }),
          wh,
          e * 3.6 + 0.2,
          8,
          -5,
        );
        a.rotation.y = -PI / 2;
        put(Y, S3, wh, e * 5.8, 9, -5.4, 1.05, 1.15, 1.05);
        put(Y, CY, wh, e * 5.8, 8.2, -5.4, 0.6, 0.5, 0.6);
        put(Y, CY, gd, e * 2.4, 15, -6.2, 0.04, 5.6, 0.04);
      }
      bx(Y, wh, 0, 12.2, -6.2, 8.2, 0.5, 1.7);
      put(Y, CY, wh, 0, 13.4, -6.2, 0.35, 2.4, 0.35);
      const sc = [
        bx(Y, wh, 0, 14.7, -6.2, 4.6, 0.35, 0.4),
        bx(Y, wh, 2.6, 12.95, -6.2, 2.6, 0.25, 0.3),
        bx(Y, wh, -2.6, 12.95, -6.2, 2.6, 0.25, 0.3),
      ];
      R.anim((t) =>
        sc.forEach((m, i) => (m.rotation.y = (t / (i ? 420 : 700)) * (i === 1 ? -1 : 1))),
      );
      for (const [x, y, c] of [
        [0, 15.5, 0xffffff],
        [-8, 8.5, 0xff3a3a],
        [8, 8.5, 0x3aff7a],
      ]) {
        const b = put(Y, S3, R.light({ color: c }, 0.95), x, y, -3.6 - (x ? 0 : 2.6), 0.2);
        b.castShadow = false;
        const h = halo(R, x, y, -3.4 - (x ? 0 : 2.6), 4.5, c, 0.8, Y);
        if (!x) {
          R.anim((t) => (h.visible = t % 1600 < 800));
        }
      }

      for (const e of [-1, 1]) {
        for (let i = 0; i < 10; i++) {
          bx(Y, i % 2 ? tk : wh, e * 11.1, F + 0.25 + i * 0.5, 8.4 - i * 0.62, 2.4, 0.16, 0.8);
        }
        for (const s of [-1, 1]) {
          put(
            Y,
            new T.TubeGeometry(
              new T.LineCurve3(
                V3(e * 11.1 + s * 1.2, F + 1.4, 8.8),
                V3(e * 11.1 + s * 1.2, 2.7, 2.6),
              ),
              2,
              0.06,
              6,
            ),
            gd,
            0,
            0,
            0,
          );
        }
        const lr = put(
          Y,
          new T.TorusGeometry(0.62, 0.2, 10, 24),
          mt(0xf0602a, 0.5),
          e * 8.2,
          3.65,
          1.15,
          1,
          1,
          1,
          0,
          e * 0.45,
        );
        for (let i = 0; i < 4; i++) {
          put(
            lr,
            new T.TorusGeometry(0.62, 0.215, 10, 8, 0.4),
            wh,
            0,
            0,
            0,
            1,
            1,
            1,
            0,
            0,
            i * 1.571,
          );
        }
      }

      bx(B, wh, 0, -3.2, 14.4, 9.6, 0.5, 5.6);
      const wt = tex(
        256,
        256,
        (c, w, h) => {
          c.fillStyle = '#1fb8e0';
          c.fillRect(0, 0, w, h);
          for (let i = 0; i < 80; i++) {
            c.strokeStyle = ['rgba(210,255,255,.6)', 'rgba(10,90,170,.45)'][i % 2];
            c.lineWidth = 2 + rs() * 3;
            c.beginPath();
            c.arc(rs() * w, rs() * h, 8 + rs() * 20, rs() * 6, rs() * 6 + 2);
            c.stroke();
          }
        },
        2.6,
        1.5,
      );
      const pl = bx(B, R.light({ map: wt }, 0.9), 0, -2.93, 14.4, 8.6, 0.06, 4.6);
      pl.castShadow = false;
      R.anim((t) => wt.offset.set(Math.sin(t / 3000) * 0.08, t / 20000));
      const rg = put(
        B,
        new T.TorusGeometry(0.8, 0.3, 10, 24),
        mt(0xff6fae, 0.3),
        1.6,
        -2.75,
        14.6,
        1,
        1,
        1,
        PI / 2,
      );
      cr(R, B, 1.6, -2.3, 14.6, 0.62, 0xd9a066, { ear: 'round', bob: 8, ry: PI });
      R.anim((t) => (rg.rotation.z = t / 6000));
      const lng = (x, z, ry, c) => {
        const g = new T.Group();
        g.position.set(x, F, z);
        g.rotation.y = ry;
        B.add(g);
        bx(g, tk, 0, 0.35, 0, 1.7, 0.16, 4.4);
        bx(g, mt(0xf8f4ea, 0.9), 0, 0.56, 0.5, 1.6, 0.28, 3.2);
        put(g, BX, mt(0xf8f4ea, 0.9), 0, 1.05, -1.6, 1.6, 0.28, 1.7, 0.75);
        bx(g, mt(c, 0.9), 0, 0.73, 1.1, 1.62, 0.06, 1.4);
      };
      lng(-7.2, 12.4, 1.57, 0xd0405a);
      lng(-7.2, 15, 1.57, 0x2f6fb0);
      lng(7.2, 12.4, -1.57, 0xe0a83a);
      lng(7.2, 15, -1.57, 0x2f9a7a);
      cr(R, B, 7.4, -1.8, 12.4, 0.9, 0xf0f0f4, { ear: 'tall', bob: 9, ry: -1.6 });
      const pn = new T.Group();
      pn.position.set(-10.4, F, 19.6);
      pn.rotation.y = PI - 0.5;
      B.add(pn);
      bx(pn, bk, 0, 2, 0, 3.6, 0.7, 1.6);
      put(
        pn,
        new T.CylinderGeometry(1.8, 1.8, 0.7, 28, 1, false, PI / 2, PI),
        bk,
        0,
        2,
        -0.8,
        1,
        1,
        1.5,
      );
      bx(pn, wh, 0, 2.1, 0.95, 3.2, 0.12, 0.6);
      for (const x of [-1.4, 1.4]) {
        put(pn, CY, gd, x, 0.85, 0.3, 0.12, 1.7, 0.12);
      }
      cr(R, pn, 0, 1.9, 2.4, 1, 0xe8d0b0, { ear: 'round', bow: 0x101a34, bob: 3, ry: PI });

      for (const e of [-1, 1]) {
        string(R, B, [e * 1, 14.4, 31], [e * 13.8, -0.6, 17], 1.6, 30, [0xffe6b0]);
      }
      [
        [-58, 24, 46, 0xff6a8a, 0],
        [60, 26, 44, 0xffd86a, 0.35],
        [66, 22, 10, 0x6ad8ff, 0.7],
        [-68, 24, 8, 0xa88aff, 0.2],
      ].forEach((a) => boom(R, B, ...a, 10));
    },
  };
}
