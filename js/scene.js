// The 3D scene with the table, the characters and the camera.

function makeWorld(cv, layer, onPick) {
  const T = THREE;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const r = new T.WebGLRenderer({ canvas: cv, antialias: true });
  r.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 860 ? 1.5 : 2));
  r.shadowMap.autoUpdate = false;
  let fr = 0;
  r.outputEncoding = T.sRGBEncoding;
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.12;
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFSoftShadowMap;
  const sc = new T.Scene();
  const lin = (c) => new T.Color(c).convertSRGBToLinear();
  const BG = lin(0x0b1018);
  sc.background = new T.Color(0x0b1018);
  sc.fog = new T.Fog(BG, 40, 120);
  const cam = new T.PerspectiveCamera(38, 1, 0.35, 170);
  const env = () => {
    const e = new T.Scene();
    e.background = new T.Color(0x101318);
    for (const [c, x, y, z, w, h] of [
      [0xfff0e6, 0, 9, 0, 9, 9],
      [0xffd0b0, -10, 3, -4, 4, 7],
      [0xa8c8ff, 10, 3, -4, 4, 7],
      [0xffd9c0, 0, 4, 11, 8, 2],
    ]) {
      const m = new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(y > 8 ? 5 : 2.4), side: 2 }),
      );
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      e.add(m);
    }
    const pm = new T.PMREMGenerator(r);
    sc.environment = pm.fromScene(e, 0.04).texture;
    pm.dispose();
  };
  env();
  cv.addEventListener('webglcontextlost', (e) => e.preventDefault());
  cv.addEventListener('webglcontextrestored', () => {
    env();
    r.shadowMap.needsUpdate = true;
  });
  const std = (c, o = {}) =>
    new T.MeshStandardMaterial({
      color: lin(c),
      roughness: 0.38,
      metalness: 0.25,
      envMapIntensity: 0.9,
      ...o,
    });
  const mesh = (g, m, p, x = 0, y = 0, z = 0) => {
    const a = new T.Mesh(g, m);
    a.position.set(x, y, z);
    a.castShadow = a.receiveShadow = true;
    p.add(a);
    return a;
  };

  const lamp = new T.SpotLight(0xfff1e6, 2.1, 40, 0.62, 0.7, 1);
  lamp.position.set(1.5, 17, 5);
  lamp.target.position.set(0, 0, -1.2);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(1024, 1024);
  lamp.shadow.bias = -0.0006;
  lamp.shadow.camera.near = 6;
  lamp.shadow.camera.far = 30;
  sc.add(lamp, lamp.target);
  const hemi = new T.HemisphereLight(0x9db4d8, 0x1a1c22, 0.5);
  sc.add(hemi);
  const key = new T.DirectionalLight(0xffe6dc, 0.55);
  key.position.set(-3, 5, 11);
  sc.add(key);
  const red = new T.PointLight(0xff2f50, 2.2, 13, 2);
  red.position.set(-8, 3.5, -8.5);
  const blu = new T.PointLight(0x3f93ff, 2.2, 13, 2);
  blu.position.set(8, 3.5, -8.5);
  sc.add(red, blu);
  const blaze = new T.PointLight(0xff8a3a, 0, 22, 2);
  sc.add(blaze);
  const gold = std(0xd9a86a, { metalness: 0.95, roughness: 0.22 });
  const dark = std(0x121317, { roughness: 0.3 });
  const table = mesh(new T.CylinderGeometry(6.35, 6.15, 0.42, 96), std(0x333333), sc, 0, -0.24, 0);
  const rim = mesh(new T.TorusGeometry(6.35, 0.045, 8, 128), gold, sc, 0, -0.04, 0);
  rim.rotation.x = Math.PI / 2;
  const leg = mesh(new T.CylinderGeometry(1.5, 2.6, 3, 48), std(0x222222), sc, 0, -1.9, 0);

  const ico = (d = 2) => new T.IcosahedronGeometry(1, d);
  function part(p, g, m, x, y, z, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0) {
    const a = mesh(g, m, p, x, y, z);
    a.scale.set(sx, sy, sz);
    a.rotation.set(rx, ry, rz);
    return a;
  }
  function horn(p, m, pts, rad, seg = 26, end = 0.06) {
    const c = new T.CatmullRomCurve3(pts.map((a) => V(...a)));
    const g = new T.TubeGeometry(c, seg, rad, 7);
    const q = g.attributes.position;
    for (let i = 0; i <= seg; i++) {
      const o = c.getPointAt(i / seg);
      const k = 1 - ((1 - end) * i) / seg;
      for (let j = 0; j < 8; j++) {
        const n = i * 8 + j;
        q.setXYZ(
          n,
          o.x + (q.getX(n) - o.x) * k,
          o.y + (q.getY(n) - o.y) * k,
          o.z + (q.getZ(n) - o.z) * k,
        );
      }
    }
    g.computeVertexNormals();
    return mesh(g, m, p);
  }
  const beak = std(0xf0a030, { flatShading: true, roughness: 0.4 });
  const both = (f) => {
    f(-1);
    f(1);
  };
  const eye = (p, mat, x, y, z, s) => part(p, ico(1), mat, x, y, z, s);
  const FORM = {
    hawk(h, m, l, e) {
      part(h, ico(), m, 0, 0, 0, 0.7, 0.68, 0.82);
      horn(
        h,
        beak,
        [
          [0, 0.14, 0.45],
          [0, 0.14, 0.92],
          [0, -0.06, 1.24],
          [0, -0.5, 1.22],
        ],
        0.27,
        18,
        0.04,
      );
      horn(
        h,
        beak,
        [
          [0, -0.18, 0.5],
          [0, -0.2, 0.85],
          [0, -0.24, 1.02],
        ],
        0.17,
        10,
        0.1,
      );
      both((k) => {
        part(
          h,
          new T.BoxGeometry(0.5, 0.13, 0.42),
          l,
          k * 0.36,
          0.3,
          0.52,
          1,
          1,
          1,
          0.12,
          k * 0.5,
          k * 0.42,
        );
        eye(h, e, k * 0.43, 0.1, 0.6, 0.12);
      });
      for (let i = 0; i < 4; i++) {
        part(
          h,
          new T.ConeGeometry(0.17, 0.85, 5),
          l,
          0,
          0.5 - i * 0.2,
          -0.5 - i * 0.1,
          1,
          1,
          1,
          -1.15 - i * 0.22,
        );
      }
      both((k) => part(h, ico(1), l, k * 0.42, -0.3, 0.2, 0.3, 0.34, 0.4));
    },
    bull(h, m, l, e) {
      part(h, ico(), m, 0, 0.05, 0, 0.78, 0.8, 0.72);
      part(h, ico(), l, 0, -0.42, 0.5, 0.52, 0.4, 0.46);
      both((k) => {
        part(h, ico(1), dark, k * 0.2, -0.36, 0.93, 0.08);
        eye(h, e, k * 0.42, 0.14, 0.6, 0.1);
        part(h, ico(1), m, k * 0.98, 0.16, -0.02, 0.34, 0.15, 0.2, 0, 0, k * -0.25);
        part(
          h,
          new T.BoxGeometry(0.42, 0.14, 0.24),
          m,
          k * 0.38,
          0.33,
          0.56,
          1,
          1,
          1,
          0,
          k * 0.4,
          k * 0.22,
        );
        horn(
          h,
          ivory,
          [
            [k * 0.5, 0.5, 0],
            [k * 1.05, 0.62, 0.05],
            [k * 1.42, 0.95, 0.2],
            [k * 1.32, 1.42, 0.34],
          ],
          0.2,
        );
      });
      const g = part(h, new T.TorusGeometry(0.16, 0.035, 8, 20), gold, 0, -0.6, 0.96);
      g.castShadow = false;
      part(h, ico(1), l, 0, 0.66, 0.2, 0.34, 0.2, 0.3);
    },
    owl(h, m, l, e) {
      part(h, ico(), m, 0, 0, 0, 0.92, 0.8, 0.74);
      both((k) => {
        part(
          h,
          new T.CylinderGeometry(0.4, 0.44, 0.14, 14),
          l,
          k * 0.36,
          0.06,
          0.62,
          1,
          1,
          1,
          1.5,
          0,
          k * -0.14,
        );
        part(
          h,
          new T.CylinderGeometry(0.2, 0.2, 0.1, 14),
          dark,
          k * 0.36,
          0.07,
          0.73,
          1,
          1,
          1,
          1.5,
        );
        eye(h, e, k * 0.36, 0.08, 0.78, 0.11);
        part(h, new T.ConeGeometry(0.2, 0.62, 5), m, k * 0.6, 0.76, 0.05, 1, 1, 1, 0, 0, k * -0.42);
      });
      part(h, new T.ConeGeometry(0.12, 0.36, 5), gold, 0, -0.16, 0.8, 1, 1, 1, 2.7);
    },
    bear(h, m, l, e) {
      part(h, ico(), m, 0, 0, 0, 0.86, 0.78, 0.76);
      part(h, ico(), l, 0, -0.22, 0.6, 0.42, 0.34, 0.4);
      part(h, ico(1), dark, 0, -0.08, 0.98, 0.15, 0.11, 0.1);
      both((k) => {
        part(h, ico(1), m, k * 0.62, 0.62, -0.05, 0.27, 0.27, 0.16);
        part(h, ico(1), l, k * 0.62, 0.62, 0.07, 0.16, 0.16, 0.1);
        eye(h, e, k * 0.34, 0.14, 0.66, 0.085);
      });
    },
    ram(h, m, l, e) {
      part(h, ico(), m, 0, 0.1, 0, 0.6, 0.72, 0.66);
      part(h, ico(), l, 0, -0.36, 0.42, 0.36, 0.46, 0.4);
      both((k) => {
        eye(h, e, k * 0.4, 0.12, 0.5, 0.085);
        const p = [];
        for (let i = 0; i <= 12; i++) {
          const a = 1.5 - i * 0.5;
          const R = 0.62 - i * 0.034;
          p.push([k * (0.52 + i * 0.045), 0.18 + Math.sin(a) * R, -0.22 + Math.cos(a) * -R]);
        }
        horn(h, ivory, p, 0.2, 40, 0.2);
      });
      part(h, ico(1), l, 0, 0.72, 0.1, 0.4, 0.2, 0.36);
    },
    stag(h, m, l, e) {
      part(h, ico(), m, 0, 0.05, 0, 0.52, 0.66, 0.6);
      part(h, ico(), l, 0, -0.3, 0.48, 0.3, 0.3, 0.52);
      part(h, ico(1), dark, 0, -0.24, 0.98, 0.12);
      both((k) => {
        eye(h, e, k * 0.36, 0.14, 0.44, 0.085);
        part(h, ico(1), l, k * 0.72, 0.3, -0.1, 0.34, 0.15, 0.1, 0, 0, k * 0.4);
        horn(
          h,
          ivory,
          [
            [k * 0.2, 0.6, 0],
            [k * 0.55, 1.15, -0.1],
            [k * 0.95, 1.6, 0],
            [k * 0.85, 2.2, 0.15],
          ],
          0.09,
          20,
          0.25,
        );
        horn(
          h,
          ivory,
          [
            [k * 0.52, 1.1, -0.1],
            [k * 0.4, 1.5, 0.15],
            [k * 0.45, 1.85, 0.25],
          ],
          0.06,
          12,
          0.2,
        );
        horn(
          h,
          ivory,
          [
            [k * 0.9, 1.5, 0],
            [k * 1.25, 1.75, 0.1],
            [k * 1.35, 2.1, 0.15],
          ],
          0.06,
          12,
          0.2,
        );
      });
    },
    fox(h, m, l, e) {
      part(h, ico(), m, 0, 0.05, 0, 0.74, 0.62, 0.62);
      part(h, new T.ConeGeometry(0.34, 1, 7), m, 0, -0.18, 0.72, 1, 1, 0.8, 1.75);
      part(h, ico(1), dark, 0, -0.26, 1.18, 0.1);
      both((k) => {
        part(h, ico(1), l, k * 0.42, -0.24, 0.4, 0.32, 0.26, 0.3);
        eye(h, e, k * 0.32, 0.16, 0.52, 0.08);
        part(
          h,
          new T.ConeGeometry(0.27, 0.78, 4),
          m,
          k * 0.48,
          0.74,
          -0.05,
          1,
          1,
          0.6,
          0,
          0.78,
          k * -0.2,
        );
        part(
          h,
          new T.ConeGeometry(0.15, 0.5, 4),
          dark,
          k * 0.48,
          0.7,
          0.06,
          1,
          1,
          0.5,
          0,
          0.78,
          k * -0.2,
        );
      });
    },
  };
  const ivory = std(0xf2e6da, { roughness: 0.45, metalness: 0.05, flatShading: true });
  const CAST = {
    hawk: [-4.55, -5.75, 0xb3172f, 0xe04a5c, 0xffd23d],
    bull: [4.55, -5.75, 0x1f4f8c, 0x4f86c6, 0xbfe4ff],
    owl: [0, -7.7, 0x8d7a92, 0xd8c8da, 0xffe08a],
    bear: [-4.1, -6.1, 0x5b3a2c, 0x9a6b50, 0xffd9a0],
    ram: [0, -7.2, 0x6b6470, 0xa79fac, 0xffd9a0],
    stag: [4.1, -6.1, 0x7a4a24, 0xb98452, 0xffd9a0],
    fox: [0.5, -7.4, 0xc45a1c, 0xf2dcc4, 0xfff0c0],
  };
  const pedM = std(0x20242b, { roughness: 0.25 });
  const A = {};
  for (const k in CAST) {
    const [x, z, c, c2, ec] = CAST[k];
    const g = new T.Group();
    const m = std(c, { flatShading: true });
    const l = std(c2, { flatShading: true });
    const e = new T.MeshStandardMaterial({
      color: lin(ec),
      emissive: lin(ec),
      emissiveIntensity: 0.9,
    });
    const pr = [
      [0, -3.4],
      [1.25, -3.4],
      [1.2, -3.1],
      [0.78, -2.9],
      [0.7, -1.3],
      [0.86, -1.1],
      [0.86, -0.95],
    ].map((p) => new T.Vector2(...p));
    mesh(new T.LatheGeometry(pr, 40), pedM, g);
    const br = mesh(new T.TorusGeometry(0.86, 0.035, 6, 48), gold, g, 0, -0.95, 0);
    br.rotation.x = Math.PI / 2;
    const w = k === 'bull' || k === 'bear' ? 1.2 : k === 'stag' || k === 'fox' ? 0.88 : 1;
    const bod = mesh(
      new T.LatheGeometry(
        [
          [0, -0.95],
          [0.7, -0.95],
          [0.95, -0.5],
          [1.16, 0.1],
          [1.02, 0.55],
          [0.6, 0.95],
          [0.46, 1.35],
          [0.5, 1.7],
          [0, 1.8],
        ].map((p) => new T.Vector2(p[0] * w, p[1])),
        11,
      ),
      m,
      g,
    );
    bod.scale.z = 0.78;
    if (k === 'hawk' || k === 'owl') {
      for (let q = 0; q < 2; q++) {
        for (let i = 0; i < 9; i++) {
          const a = (i - 4) * 0.36;
          part(
            g,
            new T.ConeGeometry(0.2, 0.8, 4),
            q ? m : l,
            Math.sin(a) * (0.66 + q * 0.26),
            1.05 - q * 0.42,
            Math.cos(a) * (0.5 + q * 0.24),
            1,
            1,
            0.5,
            Math.PI - 0.35,
            a,
            0,
          );
        }
      }
    } else {
      both((s) =>
        part(
          g,
          new T.BoxGeometry(0.34, 1.1, 0.1),
          l,
          s * 0.3,
          0.35,
          0.86 * w,
          1,
          1,
          1,
          -0.18,
          s * 0.25,
          s * 0.42,
        ),
      );
    }
    if (k === 'bull') {
      part(g, new T.BoxGeometry(0.2, 0.95, 0.08), gold, 0, 0.12, 1.02, 1, 1, 1, -0.12);
    }
    const h = new T.Group();
    h.position.y = 2.15;
    g.add(h);
    FORM[k](h, m, l, e);
    if (k === 'bull') {
      h.scale.setScalar(1.12);
    }
    g.position.set(x, -7.5, z);
    g.rotation.y = Math.atan2(-x, -z * 1.25) * 0.6;
    sc.add(g);
    const el = document.createElement('div');
    el.className = 'who ' + k;
    el.hidden = true;
    layer.append(el);
    A[k] = {
      g,
      h,
      m,
      l,
      e,
      el,
      up: 0,
      out: 0,
      think: 0,
      yaw: g.rotation.y,
      c: lin(c),
      c2: lin(c2),
      y: -7.5,
      o: 0,
    };
  }

  const map = new T.Group();
  map.scale.setScalar(0.86);
  sc.add(map);
  const coast = (a) =>
    1 + 0.13 * Math.sin(a * 3 + 1) + 0.07 * Math.sin(a * 5 + 2) + 0.05 * Math.sin(a * 9);
  const land = [];
  for (let i = 0; i < 140; i++) {
    const a = (i / 140) * 6.2832;
    const k = coast(a);
    land.push(new T.Vector2(Math.cos(a) * 5.2 * k, Math.sin(a) * 3.9 * k));
  }
  const slab = mesh(
    new T.ExtrudeGeometry(new T.Shape(land), {
      depth: 0.16,
      bevelEnabled: true,
      bevelSize: 0.05,
      bevelThickness: 0.05,
      bevelSegments: 2,
    }),
    std(0x6d3650, { roughness: 0.55, metalness: 0.05 }),
    map,
    0,
    0.02,
    0,
  );
  slab.rotation.x = -Math.PI / 2;
  for (const k of [0.8, 0.58, 0.34]) {
    map.add(
      new T.LineLoop(
        new T.BufferGeometry().setFromPoints(land.map((p) => V(p.x * k, 0.245, -p.y * k))),
        new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 }),
      ),
    );
  }
  const MAX = 300;
  const box = new T.BoxGeometry(0.13, 1, 0.13);
  box.translate(0, 0.5, 0);
  const im = new T.InstancedMesh(box, std(0xffffff, { roughness: 0.4, metalness: 0.05 }), MAX);
  im.castShadow = im.receiveShadow = true;
  im.frustumCulled = false;
  map.add(im);
  const sx = [];
  const sz = [];
  const sf = [];
  const hh = new Float32Array(MAX);
  const th = new Float32Array(MAX);
  const mc = new T.Color();
  const mm = new T.Matrix4();
  let health = 1;
  let base = 120;
  let mapKey = '';
  let flat = 1;
  let sites = 120;
  const lo = new T.Color(0xf0562e).convertSRGBToLinear();
  const md = new T.Color(0xb4c0d4).convertSRGBToLinear();
  const wh = new T.Color(0xffffff);
  function layout(seed) {
    const hubs = [];
    for (let h = 0; h < 9; h++) {
      const a = h * 2.4 + seed;
      const k = Math.sqrt((h + 0.6) / 9) * 0.78;
      hubs.push([Math.cos(a) * 5 * k, Math.sin(a) * 3.7 * k]);
    }
    const used = [];
    for (let i = 0; i < MAX; i++) {
      let px;
      let pz;
      let n = 0;
      do {
        const H = hubs[Math.floor(rnd(seed + n, i * 3 + 1) ** 1.5 * 9)];
        const a = rnd(seed + n, i * 3 + 2) * 6.283;
        const d = rnd(seed + n, i * 3 + 3) ** 0.7 * (1.05 + n * 0.03);
        px = H[0] + Math.cos(a) * d;
        pz = H[1] + Math.sin(a) * d;
        n++;
        const l = Math.hypot(px / 5.2, pz / 3.9);
        const c = coast(Math.atan2(-pz / 3.9, px / 5.2));
        if (l > c * 0.94) {
          continue;
        }
        if (!used.some((u) => Math.abs(u[0] - px) < 0.17 && Math.abs(u[1] - pz) < 0.17)) {
          break;
        }
      } while (n < 60);
      used.push([px, pz]);
      sx[i] = px;
      sz[i] = pz;
      sf[i] = 0.45 + rnd(seed, i + 500) * 1.1;
    }
  }
  function put() {
    for (let i = 0; i < MAX; i++) {
      const o = hh[i] < 0.01 ? 0 : 1;
      mm.makeScale(o, Math.max(0.0001, hh[i]), o);
      mm.setPosition(sx[i] || 0, 0.22, sz[i] || 0);
      im.setMatrixAt(i, mm);
      const v = sf[i] * health;
      if (i >= base) {
        mc.copy(wh);
      } else if (v < 0.75) {
        mc.copy(lo).lerp(md, Math.max(0, (v - 0.35) / 0.4));
      } else {
        mc.copy(md).lerp(wh, Math.min(1, (v - 0.75) / 1.1));
      }
      im.setColorAt(i, mc);
    }
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) {
      im.instanceColor.needsUpdate = true;
    }
  }
  const aim = () => {
    for (let i = 0; i < MAX; i++) {
      th[i] = i < sites ? Math.max(0.04, sf[i] * health * 1.1 * flat) : 0;
    }
    mk = 0;
  };

  const TW = {
    you: [0, 5.15, 0xffffff],
    hawk: [-2.7, -4.75, 0xff3352],
    bull: [2.7, -4.75, 0x4aa0ff],
  };
  const B = {};
  for (const k in TW) {
    const [x, z, c] = TW[k];
    const g = new T.BoxGeometry(0.62, 1, 0.62);
    g.translate(0, 0.5, 0);
    const a = mesh(
      g,
      new T.MeshStandardMaterial({
        color: lin(c),
        emissive: lin(c),
        emissiveIntensity: 0.35,
        roughness: 0.15,
        transparent: true,
        opacity: 0.9,
      }),
      sc,
      x,
      0,
      z,
    );
    a.scale.y = 0.001;
    const el = document.createElement('div');
    el.className = 'bid ' + k;
    el.hidden = true;
    layer.append(el);
    B[k] = { a, el, t: 0 };
  }
  const space = makeSpace(T);
  let inSpace = false;
  const finEl = document.getElementById('fin');

  const GN = 240;
  const gp = new Float32Array(GN * 3);
  const gg = new T.InstancedMesh(
    new T.PlaneGeometry(0.13, 0.2),
    new T.MeshStandardMaterial({
      color: lin(0xffc861),
      metalness: 0.9,
      roughness: 0.25,
      side: 2,
      emissive: lin(0x8a5a10),
      emissiveIntensity: 0.5,
    }),
    GN,
  );
  const go = new T.Object3D();
  for (let i = 0; i < GN; i++) {
    gp[i * 3] = (rnd(5, i) - 0.5) * 17;
    gp[i * 3 + 1] = 6 + rnd(6, i) * 13;
    gp[i * 3 + 2] = (rnd(7, i) - 0.6) * 14;
  }
  gg.visible = false;
  gg.frustumCulled = false;
  sc.add(gg);
  let mood = '';
  const LC = { '': lin(0xfff0e0), win: lin(0xffe2a8), lose: lin(0xff4030) };
  const LI = { '': 2.1, win: 2.7, lose: 1.15 };
  function moods(dt, now, s) {
    lamp.color.lerp(LC[mood], s);
    lamp.intensity += (LI[mood] - lamp.intensity) * s;
    key.intensity += ((mood === 'lose' ? 0.16 : keyI) - key.intensity) * s;
    const on = mood === 'win' && !still;
    gg.visible = on;
    if (!on) {
      return;
    }
    for (let i = 0; i < GN; i++) {
      gp[i * 3 + 1] -= dt * (1 + rnd(8, i));
      if (gp[i * 3 + 1] < -3) {
        gp[i * 3 + 1] = 11 + rnd(9, i) * 4;
      }
      go.position.set(gp[i * 3] + Math.sin(now / 900 + i) * 0.4, gp[i * 3 + 1], gp[i * 3 + 2]);
      go.rotation.set(now / 500 + i, now / 700 + i * 2, i);
      go.updateMatrix();
      gg.setMatrixAt(i, go.matrix);
    }
    gg.instanceMatrix.needsUpdate = true;
  }
  let keyI = 0.5;
  let curCam = {};
  const rooms = makeRooms(T, sc, std, lin, { table, base: leg, slab, rim });

  const hats = {};
  const cl = (c, o = {}) => std(c, { metalness: 0, roughness: 0.8, ...o });
  function dressUp(kind) {
    for (const n in A) {
      const c = A[n];
      if (c.hat) {
        c.hat.forEach((x) => (x.visible = false));
      }
      c.hat = null;
      if (!kind) {
        continue;
      }
      const key = kind + n;
      if (!hats[key]) {
        const h = new T.Group();
        const b = new T.Group();
        const i = Object.keys(A).indexOf(n);
        const cs = [0xffc53a, 0xff4f6d, 0x36b6ff, 0x58d468, 0xb26bff, 0xff8a3c, 0xff6ab8];
        const col = cs[(i + 2) % 7];
        const top = {
          hawk: 0.62,
          bull: 0.72,
          owl: 0.66,
          bear: 0.66,
          ram: 0.78,
          stag: 0.62,
          fox: 0.55,
        }[n];
        const [ex, ey, ez] = {
          hawk: [0.4, 0.12, 0.66],
          bull: [0.4, 0.14, 0.68],
          owl: [0.36, 0.08, 0.86],
          bear: [0.34, 0.14, 0.74],
          ram: [0.38, 0.12, 0.6],
          stag: [0.34, 0.14, 0.55],
          fox: [0.31, 0.16, 0.6],
        }[n];
        const w = n === 'bull' || n === 'bear' ? 1.2 : n === 'stag' || n === 'fox' ? 0.88 : 1;
        const fz = 0.82 * w;
        const bird = n === 'hawk' || n === 'owl';
        const cz = bird ? 1.12 : fz + 0.16;
        const beanie = (c) => {
          part(
            h,
            new T.SphereGeometry(1, 20, 10, 0, 6.3, 0, 1.5),
            cl(c, { roughness: 1 }),
            0,
            top - 0.22,
            -0.05,
            0.66,
            0.62,
            0.62,
          );
          part(
            h,
            new T.TorusGeometry(0.62, 0.12, 8, 28),
            cl(0xf4eee4, { roughness: 1 }),
            0,
            top - 0.18,
            -0.05,
            1,
            1,
            1,
            1.57,
          );
          part(h, ico(1), cl(0xf4eee4, { roughness: 1 }), 0, top + 0.48, -0.05, 0.2);
        };
        const scarf = (c) => {
          part(
            b,
            new T.TorusGeometry(0.6 * w, 0.21, 8, 26),
            cl(c, { roughness: 1 }),
            0,
            1.3,
            0.02,
            1,
            0.95,
            1.1,
            1.57,
          );
          part(
            b,
            new T.BoxGeometry(0.34, 1.15, 0.14),
            cl(c, { roughness: 1 }),
            0.3 * w,
            0.72,
            cz + 0.02,
            1,
            1,
            1,
            -0.12,
            0,
            -0.08,
          );
          for (let k = 0; k < 3; k++) {
            part(
              b,
              new T.BoxGeometry(0.35, 0.12, 0.15),
              cl(0xf4eee4, { roughness: 1 }),
              0.3 * w,
              0.45 + k * 0.3,
              cz + 0.03,
              1,
              1,
              1,
              -0.12,
              0,
              -0.08,
            );
          }
        };
        const shades = (c, l) => {
          both((k) => {
            part(
              h,
              new T.CylinderGeometry(0.27, 0.24, 0.07, 20),
              std(l, { roughness: 0.05, metalness: 0.6 }),
              k * ex,
              ey + 0.01,
              ez + 0.12,
              1.12,
              1,
              0.95,
              1.57,
            );
            part(
              h,
              new T.TorusGeometry(0.27, 0.035, 6, 24),
              std(c, { metalness: 0.8, roughness: 0.2 }),
              k * ex,
              ey + 0.01,
              ez + 0.15,
              1.12,
              0.95,
              1,
            );
            part(
              h,
              new T.BoxGeometry(0.05, 0.05, 0.8),
              std(c, { metalness: 0.8, roughness: 0.2 }),
              k * (ex + 0.3),
              ey + 0.06,
              ez - 0.28,
            );
          });
          part(
            h,
            new T.BoxGeometry(ex * 0.7, 0.05, 0.05),
            std(c, { metalness: 0.8, roughness: 0.2 }),
            0,
            ey + 0.08,
            ez + 0.16,
          );
        };
        const shirt = (jk, tie) => {
          part(
            b,
            new T.CylinderGeometry(0.56 * w, 0.72 * w, 0.36, 22),
            cl(0xffffff),
            0,
            1.26,
            0.02,
            1,
            1,
            0.92,
          );
          part(
            b,
            new T.BoxGeometry(0.62, 1.1, 0.06),
            cl(0xffffff),
            0,
            0.62,
            cz - 0.03,
            1,
            1,
            1,
            -0.16,
          );
          both((k) => {
            part(
              b,
              new T.BoxGeometry(0.42, 1.35, 0.1),
              jk,
              k * 0.44 * w,
              0.62,
              cz - 0.02,
              1,
              1,
              1,
              -0.16,
              k * 0.3,
              k * 0.34,
            );
            part(
              b,
              new T.BoxGeometry(0.3, 0.44, 0.1),
              jk,
              k * 0.52 * w,
              1.12,
              cz - 0.12,
              1,
              1,
              1,
              -0.16,
              k * 0.3,
              k * -0.6,
            );
          });
          if (tie) {
            part(b, new T.BoxGeometry(0.2, 0.17, 0.12), tie, 0, 1.12, cz + 0.03);
            part(
              b,
              new T.CylinderGeometry(0.09, 0.2, 0.95, 4),
              tie,
              0,
              0.62,
              cz + 0.03,
              1,
              1,
              0.35,
              -0.16,
              0.785,
            );
          }
        };
        const bow = (c) => {
          both((k) =>
            part(
              b,
              new T.ConeGeometry(0.19, 0.34, 4),
              c,
              k * 0.2,
              1.12,
              cz + 0.06,
              1,
              1,
              0.5,
              0,
              0,
              k * 1.57,
            ),
          );
          part(b, ico(1), c, 0, 1.12, cz + 0.1, 0.09);
        };
        if (kind === 'rags') {
          beanie([0x6b5a45, 0x5a6a4a, 0x7a4038, 0x4a5668][i % 4]);
          scarf([0x7a4038, 0x4a6078, 0x6a6a3a, 0x5a4468][i % 4]);
          both((k) =>
            part(
              b,
              new T.BoxGeometry(0.4, 0.4, 0.06),
              cl([0x9a7a4a, 0x4a6a5a, 0x8a4a4a][(i + (k > 0 ? 1 : 0)) % 3], { roughness: 1 }),
              k * 0.6 * w,
              0.05,
              cz - 0.2,
              1,
              1,
              1,
              -0.1,
              k * 0.5,
              k * 0.2,
            ),
          );
          part(
            h,
            new T.BoxGeometry(0.24, 0.24, 0.05),
            cl(0xc9a04a, { roughness: 1 }),
            0.3,
            top + 0.02,
            0.52,
            1,
            1,
            1,
            -0.5,
            0.3,
            0.2,
          );
        }
        if (kind === 'gold') {
          const g = std(0xf2b632, {
            metalness: 0.9,
            roughness: 0.22,
            emissive: 0x6a4206,
            emissiveIntensity: 0.35,
          });
          const dl = n === 'owl' || n === 'fox';
          shirt(dl ? cl(0xb5142a, { roughness: 0.5 }) : g, null);
          bow(dl ? g : cl(0x15101a, { roughness: 0.3 }));
          for (let q = 0; q < 3; q++) {
            part(b, ico(1), dl ? g : cl(0x15101a), 0, 0.78 - q * 0.3, cz + 0.02 + q * 0.05, 0.06);
          }
          if (dl) {
            part(h, new T.TorusGeometry(0.66, 0.07, 8, 30), g, 0, top - 0.12, 0, 1, 1.02, 1, 1.57);
            const vz = part(
              h,
              new T.CylinderGeometry(0.72, 0.72, 0.05, 24, 1, false, -1.15, 2.3),
              std(0x1f9a4a, { transparent: true, opacity: 0.75, roughness: 0.1 }),
              0,
              top - 0.13,
              0.22,
              1,
              1,
              1.1,
              0.2,
            );
            vz.castShadow = false;
          } else if (n === 'hawk' || n === 'bear' || n === 'stag') {
            const y0 = top + 0.12;
            part(
              h,
              new T.CylinderGeometry(0.5, 0.46, 0.3, 20, 1, true),
              new T.MeshStandardMaterial({
                color: lin(0xf2b632),
                metalness: 0.9,
                roughness: 0.22,
                emissive: 0x6a4206,
                emissiveIntensity: 0.35,
                side: 2,
              }),
              0,
              y0,
              -0.02,
            );
            for (let q = 0; q < 7; q++) {
              const a = q * 0.8976;
              part(
                h,
                new T.ConeGeometry(0.13, 0.36, 4),
                g,
                Math.cos(a) * 0.48,
                y0 + 0.3,
                Math.sin(a) * 0.48 - 0.02,
              );
              part(
                h,
                ico(1),
                std([0xd0142a, 0x2ab8ff, 0x2fd070][q % 3], { metalness: 0.3, roughness: 0.05 }),
                Math.cos(a) * 0.5,
                y0,
                Math.sin(a) * 0.5 - 0.02,
                0.07,
              );
            }
          } else {
            shades(0xf2b632, 0x2a1a08);
          }
          if (!dl) {
            for (let q = 0; q < 17; q++) {
              const a = (q / 17) * 3.1416;
              part(
                b,
                ico(1),
                g,
                Math.cos(a) * 0.64 * w,
                1.2 - Math.sin(a) * 0.7,
                0.28 + Math.sin(a) * (cz - 0.2),
                0.09,
              );
            }
          }
        }
        if (kind === 'cap') {
          const m = cl(col);
          part(
            h,
            new T.SphereGeometry(1, 20, 10, 0, 6.3, 0, 1.45),
            m,
            0,
            top - 0.2,
            -0.04,
            0.68,
            0.5,
            0.66,
          );
          part(
            h,
            new T.CylinderGeometry(0.42, 0.42, 0.06, 20),
            m,
            i % 2 ? 0.06 : 0,
            top - 0.13,
            i % 2 ? 0.62 : -0.66,
            1,
            1,
            1.05,
            i % 2 ? 0.14 : -0.14,
          );
          part(h, ico(1), m, 0, top + 0.31, -0.04, 0.07);
          part(
            b,
            new T.CylinderGeometry(0.56 * w, 0.66 * w, 0.3, 20),
            cl(0xffffff),
            0,
            1.24,
            0.02,
            1,
            1,
            0.92,
          );
          both((k) => {
            const f = cl([0xc0392b, 0x2f6fb0, 0x3f8f5a, 0xe0a030][i % 4]);
            part(
              b,
              new T.BoxGeometry(0.5, 1.5, 0.09),
              f,
              k * 0.56 * w,
              0.55,
              cz - 0.1,
              1,
              1,
              1,
              -0.16,
              k * 0.4,
              k * 0.16,
            );
            for (let q = 0; q < 3; q++) {
              part(
                b,
                new T.BoxGeometry(0.51, 0.06, 0.1),
                cl(0x1c1c20),
                k * 0.56 * w,
                0.15 + q * 0.42,
                cz - 0.09,
                1,
                1,
                1,
                -0.16,
                k * 0.4,
                k * 0.16,
              );
            }
          });
          if (i % 3 === 0) {
            part(
              h,
              new T.TorusGeometry(0.72, 0.05, 6, 30, 3.14),
              std(0x22252b),
              0,
              0,
              0,
              1,
              1.12,
              1,
            );
            both((k) =>
              part(
                h,
                new T.CylinderGeometry(0.25, 0.25, 0.16, 18),
                std(0xff4f6d),
                k * 0.74,
                0.02,
                0,
                1,
                1,
                1,
                0,
                0,
                1.57,
              ),
            );
          }
        }
        if (kind === 'diner') {
          const p = cl(0xffffff);
          part(h, new T.BoxGeometry(0.5, 0.34, 1.05), p, 0.05, top + 0.1, 0, 1, 1, 1, 0, 0, 0.08);
          part(
            h,
            new T.BoxGeometry(0.54, 0.1, 1.09),
            cl(0xc2263a),
            0.04,
            top + 0.02,
            0,
            1,
            1,
            1,
            0,
            0,
            0.08,
          );
          part(b, new T.TorusGeometry(0.58 * w, 0.07, 6, 24), p, 0, 1.26, 0.04, 1, 1, 1, 1.57);
          part(
            b,
            new T.CircleGeometry(0.62, 24),
            cl(0xffffff, { side: 2 }),
            0,
            0.62,
            cz + 0.06,
            0.95,
            1.15,
            1,
            -0.16,
          );
          for (let q = 0; q < 4; q++) {
            part(
              b,
              ico(1),
              cl([0xc0301a, 0xd98a1a][q % 2]),
              -0.25 + q * 0.17,
              0.4 + ((q * 7) % 4) * 0.13,
              cz + 0.1 - ((q * 7) % 4) * 0.02,
              0.05,
              0.05,
              0.02,
            );
          }
        }
        if (kind === 'temp') {
          part(
            b,
            new T.CylinderGeometry(0.56 * w, 0.7 * w, 0.34, 22),
            cl(0xeaf2f6),
            0,
            1.26,
            0.02,
            1,
            1,
            0.92,
          );
          const t = cl([0x2f7568, 0xb0542a, 0x6a5aa8, 0x8a8f3a][i % 4]);
          part(b, new T.BoxGeometry(0.2, 0.17, 0.12), t, 0.05, 1.08, cz + 0.02);
          part(
            b,
            new T.CylinderGeometry(0.09, 0.2, 0.95, 4),
            t,
            0.14,
            0.58,
            cz + 0.03,
            1,
            1,
            0.35,
            -0.16,
            0.785,
            0.16,
          );
          both((k) =>
            part(
              b,
              new T.BoxGeometry(0.045, 1.1, 0.03),
              cl(0xd0342c),
              k * 0.26,
              0.72,
              cz - 0.02,
              1,
              1,
              1,
              -0.16,
              0,
              k * 0.26,
            ),
          );
          part(
            b,
            new T.BoxGeometry(0.46, 0.58, 0.05),
            cl(0xffffff),
            -0.02,
            0.02,
            cz + 0.09,
            1,
            1,
            1,
            -0.1,
          );
          part(
            b,
            new T.BoxGeometry(0.22, 0.24, 0.06),
            cl(col),
            -0.02,
            0.08,
            cz + 0.1,
            1,
            1,
            1,
            -0.1,
          );
          if (i % 2) {
            part(
              h,
              new T.TorusGeometry(0.72, 0.045, 6, 30, 3.14),
              std(0x2a2d33),
              0,
              0,
              0,
              1,
              1.12,
              1,
            );
            part(
              h,
              new T.CylinderGeometry(0.2, 0.2, 0.14, 16),
              std(0x2a2d33),
              0.73,
              0.02,
              0,
              1,
              1,
              1,
              0,
              0,
              1.57,
            );
            part(
              h,
              new T.BoxGeometry(0.04, 0.04, 0.75),
              std(0x2a2d33),
              0.62,
              -0.25,
              0.4,
              1,
              1,
              1,
              0.15,
              -0.35,
            );
          } else {
            both((k) =>
              part(
                h,
                new T.TorusGeometry(0.22, 0.035, 6, 22),
                std(0x1c1c20),
                k * ex,
                ey,
                ez + 0.12,
              ),
            );
            part(h, new T.BoxGeometry(0.2, 0.04, 0.04), std(0x1c1c20), 0, ey + 0.05, ez + 0.13);
          }
        }
        if (kind === 'suit') {
          shirt(
            cl([0x1c2438, 0x26262c, 0x2a1c2e, 0x1f2f2a][i % 4], { roughness: 0.55 }),
            cl([0xc2263a, 0x2f5fa8, 0xd9a93f, 0x7a3a8a][i % 4], { roughness: 0.4 }),
          );
          part(
            b,
            new T.BoxGeometry(0.2, 0.16, 0.05),
            cl(0xffffff),
            -0.66 * w,
            0.62,
            cz - 0.08,
            1,
            1,
            1,
            -0.16,
            -0.4,
          );
          if (n === 'owl') {
            both((k) =>
              part(
                h,
                new T.TorusGeometry(0.25, 0.03, 6, 24),
                std(0xe0b04a, { metalness: 0.9, roughness: 0.2 }),
                k * ex,
                ey,
                ez + 0.05,
              ),
            );
          }
        }
        if (kind === 'shades') {
          shades([0xe0b04a, 0x1c1c20, 0xffffff][i % 3], [0x1a1a22, 0x3a1a4a, 0x7a2a1a][i % 3]);
          for (let q = 0; q < 15; q++) {
            const a = (q / 15) * 3.1416;
            part(
              b,
              ico(1),
              std(0xffc93a, { metalness: 0.9, roughness: 0.2 }),
              Math.cos(a) * 0.6 * w,
              1.22 - Math.sin(a) * 0.52,
              0.28 + Math.sin(a) * (cz - 0.24),
              0.075,
            );
          }
          part(
            b,
            new T.CylinderGeometry(0.24, 0.24, 0.07, 24),
            std(0xffc93a, { metalness: 0.9, roughness: 0.2 }),
            0,
            0.56,
            cz + 0.1,
            1,
            1,
            1,
            1.45,
          );
          both((k) => {
            const f = cl([0xff6a8a, 0x2ab8c8, 0xff9a3a, 0x6a5ae0][i % 4]);
            part(
              b,
              new T.BoxGeometry(0.56, 1.4, 0.09),
              f,
              k * 0.68 * w,
              0.5,
              cz - 0.2,
              1,
              1,
              1,
              -0.16,
              k * 0.45,
              k * 0.14,
            );
            for (let q = 0; q < 4; q++) {
              part(
                b,
                ico(1),
                cl(0xfff0c0),
                k * (0.55 + (q % 2) * 0.25) * w,
                q * 0.34,
                cz - 0.1 - (q % 2) * 0.08,
                0.1,
                0.1,
                0.03,
              );
            }
          });
        }
        if (kind === 'travel') {
          part(
            b,
            new T.TorusGeometry(0.62 * w, 0.27, 10, 26, 5.1),
            cl([0x5a6ab0, 0xb05a6a, 0x5a9a8a, 0xa08a5a][i % 4], { roughness: 1 }),
            0,
            1.36,
            0.02,
            1,
            1,
            1,
            1.57,
            0,
            -0.98,
          );
          part(
            h,
            new T.BoxGeometry(1.1, 0.32, 0.1),
            cl(0x2a2440),
            0,
            top - 0.02,
            0.56,
            1,
            1,
            1,
            -0.45,
          );
          both((k) =>
            part(
              h,
              new T.TorusGeometry(0.13, 0.022, 5, 14, 3.14),
              cl(0xf4e4c0),
              k * 0.26,
              top,
              0.64,
              1,
              1,
              1,
              -0.45,
              0,
              3.14,
            ),
          );
          part(
            h,
            new T.TorusGeometry(0.64, 0.035, 5, 28),
            cl(0x2a2440),
            0,
            top - 0.02,
            0,
            1,
            1,
            1,
            1.57,
          );
          shirt(cl([0x8a7a6a, 0x4a5668, 0x6a4a4a][i % 3], { roughness: 0.9 }), null);
        }
        if (kind === 'tux') {
          shirt(cl(0x0f1018, { roughness: 0.35 }), null);
          const g = std(0xe0b04a, { metalness: 0.9, roughness: 0.2 });
          if (n === 'owl' || n === 'fox') {
            for (let r2 = 0; r2 < 2; r2++) {
              for (let q = 0; q < 17; q++) {
                const a = (q / 17) * 6.283;
                part(
                  b,
                  ico(1),
                  cl(0xfff6ea, { roughness: 0.2 }),
                  Math.cos(a) * (0.6 + r2 * 0.12) * w,
                  1.24 - r2 * 0.2,
                  Math.sin(a) * (0.58 + r2 * 0.14) * w + 0.04,
                  0.085,
                );
              }
            }
            part(
              h,
              new T.TorusGeometry(0.5, 0.05, 6, 26, 3.14),
              g,
              0,
              top - 0.1,
              0.18,
              1,
              1,
              1,
              -0.3,
            );
            for (let q = 0; q < 5; q++) {
              const a = 0.5 + q * 0.535;
              part(
                h,
                ico(0),
                std([0x5ad8ff, 0xffffff][q % 2], { metalness: 0.5, roughness: 0.05 }),
                Math.cos(a) * 0.5,
                top - 0.1 + Math.sin(a) * 0.5 + 0.07,
                0.1,
                q === 2 ? 0.13 : 0.08,
              );
            }
          } else {
            bow(cl(n === 'hawk' ? 0xc2263a : 0x15151c, { roughness: 0.3 }));
            const t = cl(0x121318, { roughness: 0.3 });
            part(
              h,
              new T.CylinderGeometry(0.72, 0.72, 0.06, 28),
              t,
              0.05,
              top - 0.02,
              -0.02,
              1,
              1,
              1,
              0,
              0,
              -0.08,
            );
            part(
              h,
              new T.CylinderGeometry(0.47, 0.43, 0.82, 28),
              t,
              0.09,
              top + 0.42,
              -0.02,
              1,
              1,
              1,
              0,
              0,
              -0.08,
            );
            part(
              h,
              new T.CylinderGeometry(0.455, 0.45, 0.14, 28),
              cl([0xc2263a, 0xe0b04a][i % 2], { roughness: 0.4 }),
              0.06,
              top + 0.1,
              -0.02,
              1,
              1,
              1,
              0,
              0,
              -0.08,
            );
            part(h, new T.TorusGeometry(0.26, 0.03, 6, 26), g, ex, ey, ez + 0.12);
            part(
              h,
              new T.CylinderGeometry(0.012, 0.012, 0.8, 5),
              g,
              ex + 0.27,
              ey - 0.42,
              ez + 0.1,
            );
          }
          part(b, ico(1), std(0xff5a7a, { metalness: 0 }), -0.58 * w, 0.95, cz - 0.06, 0.13);
        }
        hats[key] = [h, b];
        c.h.add(h);
        c.g.add(b);
      }
      c.hat = hats[key];
      c.hat.forEach((x) => (x.visible = true));
    }
  }
  function room(id) {
    const o = ROOMS[id];
    const R = rooms.set(id);
    dressUp(o.outfit);
    curCam = o.cam || {};
    im.material.color.copy(lin(o.tint || 0xffffff));
    pedM.color.copy(lin(o.ped || 0x20242b));
    [sc.fog.near, sc.fog.far] = o.fog || [40, 120];
    sc.background = new T.Color(o.bg);
    BG.copy(lin(o.fogc || o.bg));
    sc.fog.color.copy(BG);
    LC[''] = lin(o.lamp);
    LI[''] = o.li;
    hemi.color = lin(o.hemi[0]);
    hemi.groundColor = lin(o.hemi[1]);
    hemi.intensity = o.hemi[2];
    key.color = lin(o.key[0]);
    keyI = o.key[1];
    red.intensity = blu.intensity = o.side;
    blaze.intensity = R.fireAt ? 2.2 : 0;
    if (R.fireAt) {
      blaze.position.set(...R.fireAt);
    }
  }

  const POSE = {
    deals: [
      [0, 8.6, 14],
      [0, 0.6, -1.6],
    ],
    room: [
      [0, 12.5, 8],
      [0, -0.6, -0.8],
    ],
    bid: [
      [0, 4.5, 13.2],
      [0, 1.15, -3],
    ],
    board: [
      [0, 3.3, 8.2],
      [0, 1.35, -6],
    ],
    run: [
      [-0.8, 5.9, 13.4],
      [0, 0.9, -2.4],
    ],
    map: [
      [1.5, 9.4, 13],
      [0, 0.5, -1],
    ],
    fin: [
      [0, 3.4, 14.2],
      [0, 2.5, -1.5],
    ],
    end: [
      [0, 5.4, 17.5],
      [0, 1.3, -2.5],
    ],
  };
  const SPOT = {
    end: {
      hawk: [-3, -7.2],
      owl: [0, -8],
      bull: [3, -7.2],
      bear: [-6.1, -5.4],
      stag: [6.1, -5.4],
      ram: [-8.4, -2.4],
      fox: [8.4, -2.4],
    },
    fin: { bear: [0, -7.2] },
  };
  const TS = { fin: { you: [1.75, 2.6], hawk: [-1.75, 2.6], bull: [-1.75, 2.6] } };
  const P = V(0, 12, 24);
  const L = V(0, 1, 0);
  let pose = 'deals';
  let az = 0;
  let tz = 0;
  let ap = 0;
  let tp = 0;
  let w = 0;
  let h = 0;
  let fw = 1;
  let fh = 1;
  let dirty = true;
  let last = 0;
  let mk = 1;

  let lead = '';
  let top = 0;
  const tags = [0, 1, 2, 3, 4].map(() => {
    const e = document.createElement('span');
    e.className = 'tag';
    layer.append(e);
    return e;
  });
  const v3 = V(0, 0, 0);
  const UP = V(0, 1, 0);
  const off = (e, p) => {
    const o = v3.z > 1 || p < -30 || p > fw + 30;
    if (e._o !== o) {
      e._o = o;
      e.style.visibility = o ? 'hidden' : '';
    }
  };
  const prj = (v) => {
    v3.copy(v).project(cam);
    return [((v3.x + 1) / 2) * w, ((1 - v3.y) / 2) * h];
  };
  const tw = V(0, 0, 0);
  function size() {
    w = innerWidth;
    h = innerHeight;
    const dk = document.getElementById('dock');
    const d = dk.getBoundingClientRect();
    const wide = w > 860;
    const no = dk.hidden || !d.width;
    fw = wide && !no ? d.left : w;
    fh = wide || no ? h : d.top;
    if (no && pose === 'end') {
      fh = h * (wide ? 0.66 : 0.44);
    }
    r.setSize(w, h, false);
    top = wide ? 56 : 118;
    fh = Math.max(60, fh - top);
    cam.aspect = fw / fh;
    cam.setViewOffset(fw, fh, 0, -top, w, h);
    cam.updateProjectionMatrix();
    space.size(fw, fh, w, h, top);
    dirty = true;
  }
  const lerpC = (m, c, o) => {
    m.color.copy(c).lerp(BG, o * 0.72);
  };
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) {
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const f = still ? 1 : 1 - Math.pow(0.0015, dt);
    const s = still ? 1 : 1 - Math.pow(0.02, dt);
    if (inSpace) {
      space.tick(now, dt);
      r.toneMapping = T.NoToneMapping;
      r.render(space.sc, space.cam);
      const L = space.labels();
      tags.forEach((e, i) => {
        const l = L[i];
        if (!l) {
          e.style.visibility = 'hidden';
          return;
        }
        v3.copy(l[1]).project(space.cam);
        const p = ((v3.x + 1) / 2) * w;
        const u = ((1 - v3.y) / 2) * h;
        const key = l[0].join();
        if (e._t !== key) {
          e._t = key;
          e.innerHTML = '<b></b><span></span>';
          e.firstChild.textContent = l[0][0];
          e.lastChild.textContent = l[0][1];
          e.style.setProperty('--c', l[0][2]);
        }
        const hw = e.offsetWidth / 2 + 8;
        e.style.visibility =
          v3.z > 1 || p < -20 || p > fw + 20 || u > h || (!finEl.hidden && u < h * 0.42)
            ? 'hidden'
            : '';
        e.style.transform = `translate(-50%,-100%) translate(${Math.max(hw, Math.min(fw - hw, p))}px,${u - 4}px)`;
      });
      return;
    }
    r.toneMapping = T.ACESFilmicToneMapping;
    if (mk < 1) {
      mk = still ? 1 : Math.min(1, mk + dt * 1.1);
      const q = mk === 1 ? 1 : f;
      for (let i = 0; i < MAX; i++) {
        hh[i] += (th[i] - hh[i]) * q;
      }
      put();
    }
    const [a, b] = curCam[pose] || POSE[pose];
    const as = fw / fh;
    const zoom = Math.min(pose === 'fin' || pose === 'end' ? 1.65 : 3, Math.max(0.94, 1.22 / as));
    const drift = still ? 0 : Math.sin(now / 6000) * 0.045;
    az += (tz - az) * f;
    ap += (tp - ap) * f;

    const bk = (1 - Math.cos(az)) / 2;
    const ob = 0.62 * Math.sin(az) + drift;
    const X = a[0] - b[0];
    const Y = a[1] - b[1];
    const Z = a[2] - b[2];
    const D = Math.hypot(X, Y, Z) * zoom;
    v3.set(X, 0, Z)
      .multiplyScalar(zoom * (1 - 0.42 * bk))
      .applyAxisAngle(UP, ob);
    v3.x += b[0];
    v3.z += b[2];
    const c0 = b[1] + Y * zoom;
    const cy = pose === 'bid' || pose === 'run' ? Math.min(c0, (rooms.ceil() || 9) - 0.8) : c0;
    v3.y = cy + (Math.min(cy, 6.2) - cy) * bk;
    const hx = Math.hypot(X, Z);
    const pt = Math.atan2(-Y, hx) * (1 - 0.5 * bk) + ap;
    const hd = Math.atan2(-X, -Z) + az + drift;
    tw.set(Math.sin(hd) * Math.cos(pt), Math.sin(pt), Math.cos(hd) * Math.cos(pt))
      .multiplyScalar(D)
      .add(v3);
    P.lerp(v3, s);
    L.lerp(tw, s);
    cam.position.copy(P);
    rooms.tick(now, dt, false, P.y, Math.cos(az), P.z);
    if (blaze.intensity) {
      blaze.intensity = 2.2 + Math.sin(now / 90) * 0.25 + Math.sin(now / 37) * 0.15;
    }
    cam.lookAt(L);
    if (!still) {
      cam.rotateZ(rooms.sway());
    }
    for (const n in A) {
      const c = A[n];
      c.y += ((c.up ? 0 : -7.5) - c.y) * s;
      c.o += (c.out - c.o) * s;
      c.g.position.y = c.y - c.o * 0.5;
      if (c.tx != null) {
        c.g.position.x += (c.tx - c.g.position.x) * s;
        c.g.position.z += (c.tz - c.g.position.z) * s;
        c.yaw = Math.atan2(-c.g.position.x, -c.g.position.z * 1.25) * 0.6;
      }
      c.g.visible = c.y > -7.2;
      if (!c.g.visible) {
        continue;
      }
      c.g.rotation.y = c.yaw + c.o * 2.5;
      c.h.rotation.x =
        (still ? 0 : Math.sin(now / 1700 + c.yaw * 9) * 0.035) + (c.think ? 0.14 : 0) + c.o * 0.3;
      c.h.rotation.y = still ? 0 : Math.sin(now / 2600 + c.yaw * 5) * 0.1 * (c.think ? 0.3 : 1);
      c.e.emissiveIntensity =
        c.o > 0.5
          ? 0.05
          : c.think && !still
            ? 1 + Math.sin(now / 130) * 0.9
            : n === lead
              ? 1.6
              : 0.8;
      lerpC(c.m, c.c, c.o);
      lerpC(c.l, c.c2, c.o);
    }
    for (const n in B) {
      const q = B[n];
      const sp = TS[pose]?.[n] || TW[n];
      if (q.a.scale.y < 0.06 || pose !== 'fin') {
        q.a.position.x = sp[0];
        q.a.position.z = sp[1];
      }
      q.a.scale.y += (Math.max(0.001, q.t) - q.a.scale.y) * s;
      q.a.visible = q.a.scale.y > 0.01;
      q.a.material.emissiveIntensity = n === lead || (n === 'you' && lead === 'you') ? 0.75 : 0.22;
    }
    const tn = !inSpace && Math.cos(tz) < 0.6;
    if (bb.hidden === tn) {
      bb.hidden = !tn;
    }
    moods(dt, now, s);
    cam.updateMatrixWorld();
    if (fr++ % 3 === 0) {
      r.shadowMap.needsUpdate = true;
    }
    r.render(sc, cam);
    for (const n in A) {
      const c = A[n];
      if (c.el.hidden) {
        continue;
      }
      const [p, q] = prj(
        tw.set(
          c.g.position.x,
          c.g.position.y + (n === 'stag' ? 4.3 : n === 'bull' ? 3.7 : 3.25),
          c.g.position.z,
        ),
      );
      const ew = c.el.offsetWidth / 2;
      const eh = c.el.offsetHeight;
      off(c.el, p);
      c.el.style.transform = `translate(${Math.round(Math.max(10, Math.min(fw - 10 - ew * 2, p - ew)))}px,${Math.round(Math.max(w > 860 ? 98 : 82, q - eh))}px)`;
    }
    for (const n in B) {
      const q = B[n];
      if (q.el.hidden) {
        continue;
      }
      const [p, u] = prj(tw.set(q.a.position.x, q.a.scale.y + 0.1, q.a.position.z));
      const ew = q.el.offsetWidth;
      off(q.el, p);
      q.el.style.transform = `translate(${Math.round(Math.max(6, Math.min(fw - ew - 6, p - ew / 2)))}px,${Math.round(u - 28)}px)`;
    }
    tags.forEach((e) => (e.style.visibility = 'hidden'));
  }
  const bb = document.createElement('button');
  bb.id = 'face';
  bb.type = 'button';
  bb.textContent = 'Face the table';
  bb.hidden = true;
  document.body.append(bb);
  const face = () => {
    const n = Math.round(az / 6.28319) * 6.28319;
    az -= n;
    tz = 0;
    tp = 0;
  };
  bb.onclick = face;
  cv.tabIndex = 0;
  cv.addEventListener('keydown', (e) => {
    const k = { ArrowLeft: 0.4, ArrowRight: -0.4 }[e.key];
    if (k && !inSpace) {
      tz += k;
      e.preventDefault();
    }
  });
  let down = null;
  cv.addEventListener('pointerdown', (e) => {
    down = { x: e.clientX, y: e.clientY, a: tz, b: tp, d: 0 };
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', (e) => {
    if (!down) {
      return;
    }
    down.d = Math.max(down.d, Math.hypot(e.clientX - down.x, e.clientY - down.y));
    if (down.d > 6) {
      tz = down.a + (e.clientX - down.x) * 0.0065;
      tp = Math.max(-0.3, Math.min(0.55, down.b + (e.clientY - down.y) * 0.003));
    }
    if (inSpace) {
      space.drag(e.clientX - (down.lx ?? down.x), e.clientY - (down.ly ?? down.y));
      down.lx = e.clientX;
      down.ly = e.clientY;
    }
  });
  cv.addEventListener('pointercancel', () => (down = null));
  cv.addEventListener('pointerup', (e) => {
    if (down && down.d <= 6 && inSpace) {
      const b = space.pick(e.clientX, e.clientY, w, h);
      if (b >= 0) {
        onPick(b);
      }
    }
    down = null;
  });
  cv.addEventListener(
    'wheel',
    (e) => {
      if (inSpace) {
        e.preventDefault();
        space.wheel(e.deltaY);
      }
    },
    { passive: false },
  );
  addEventListener('resize', size);
  const ro = new ResizeObserver(size);
  ro.observe(document.getElementById('dock'));
  size();
  requestAnimationFrame(frame);
  return {
    A,
    B,
    stage(p, ups) {
      const ch = p !== pose;
      if (ch) {
        face();
      }
      pose = p;
      if (ch) {
        size();
      }
      for (const n in A) {
        const c = A[n];
        const sp = SPOT[p]?.[n] || [CAST[n][0], CAST[n][1]];
        c.tx = sp[0];
        c.tz = sp[1];
        if (!c.up) {
          c.g.position.x = c.tx;
          c.g.position.z = c.tz;
        }
        A[n].up = ups.includes(n) ? 1 : 0;
        if (!A[n].up) {
          A[n].el.hidden = true;
          A[n].out = 0;
          A[n].think = 0;
        }
      }
    },
    say(n, html, o = {}) {
      const c = A[n];
      c.el.hidden = !c.up;
      if (c.el._h !== html) {
        c.el._h = html;
        c.el.innerHTML = html;
      }
      c.out = o.out ? 1 : 0;
      c.think = o.think ? 1 : 0;
      c.el.classList.toggle('talk', !!o.talk);
      c.el.classList.toggle('lead', !!o.lead);
    },
    bid(n, height, label, ld) {
      const q = B[n];
      q.t = height;
      q.el.hidden = !label;
      q.el.textContent = label || '';
      if (ld) {
        lead = n;
      }
    },
    room,
    lead(n) {
      lead = n;
    },
    fx(m) {
      mood = m || '';
    },
    space,
    go(on) {
      inSpace = on;
      bb.hidden = true;
      if (on) {
        space.done();
        space.enter();
      } else {
        space.done();
        P.y += 1.5;
        P.z += 5;
      }
    },
    get inSpace() {
      return inSpace;
    },
    company(co, n, hl, squash) {
      if (co !== mapKey) {
        mapKey = co;
        {
          let s = 7;
          for (const q of co) {
            s = (s * 31 + q.charCodeAt(0)) % 97;
          }
          layout(s + 1);
        }
        hh.fill(0);
      }
      base = 120;
      health = hl;
      sites = n;
      flat = squash ? 0.3 : 1;
      aim();
    },
  };
}
