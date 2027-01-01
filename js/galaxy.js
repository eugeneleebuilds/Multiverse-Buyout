// The galaxy of 1,024 possible futures.

function makeSpace(T) {
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const sc = new T.Scene();
  const cam = new T.PerspectiveCamera(42, 1, 0.01, 400);
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const N = 1024;
  sc.background = new T.Color(0x03050c);
  const r = (k) => rnd(17, k) - 0.5;
  const digits = (i) => [(i >> 8) & 3, (i >> 6) & 3, (i >> 4) & 3, (i >> 2) & 3, i & 3];
  const spot = (along, arm) => {
    const R = 2.6 + along * 10.5;
    const a = (arm * Math.PI) / 2 + 0.5 + along * 2.5;
    return [Math.cos(a) * R, Math.sin(a) * R];
  };
  const P = [];
  for (let i = 0; i < N; i++) {
    const [a, b, c, d] = digits(i);
    const al = b * 0.255 + c * 0.058 + d * 0.012 + (i & 3) * 0.003;
    const [x, z] = spot(al, a);
    const k2 = (i >> 6) + 2000;
    const k3 = (i >> 4) + 3000;
    const k4 = (i >> 2) + 4000;
    P.push(
      V(
        x + r(k3) * 1.9 + r(k4) * 0.8 + r(i) * 0.42,
        r(k2 + 50) * 0.7 + r(k3 + 100) * 1.1 + r(k4 + 400) * 0.6 + r(i + 1100) * 0.36,
        z + r(k3 + 200) * 1.9 + r(k4 + 800) * 0.8 + r(i + 5000) * 0.42,
      ),
    );
  }
  const dot = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [p, o] of [
      [0, 1],
      [0.12, 0.55],
      [0.35, 0.16],
      [0.7, 0.035],
      [1, 0],
    ]) {
      g.addColorStop(p, `rgba(255,255,255,${o})`);
    }
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    return new T.CanvasTexture(c);
  })();
  const mat = (max) =>
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { t: { value: 0 }, k: { value: 1 }, px: { value: 600 }, mx: { value: max } },
      vertexShader:
        'attribute float size;attribute vec3 tint;varying vec3 c;uniform float t,px,mx,k;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float w=1.+.18*sin(t*2.+position.x*31.+position.z*17.);c=tint*w;gl_PointSize=clamp(size*k*px/-m.z,1.3*min(k,2.6),mx);gl_Position=projectionMatrix*m;}',
      fragmentShader:
        'varying vec3 c;void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.;if(d>1.)discard;float core=smoothstep(.26,.0,d),halo=pow(1.-d,3.)*.55;float ray=max(0.,1.-abs(p.x)*26.)*max(0.,1.-abs(p.y)*2.2)+max(0.,1.-abs(p.y)*26.)*max(0.,1.-abs(p.x)*2.2);gl_FragColor=vec4(c*(core*1.3+halo+ray*.28)+core*.35*max(c.r,max(c.g,c.b)),1.);}',
    });
  function cloud(n, f, m) {
    const p = new Float32Array(n * 3);
    const c = new Float32Array(n * 3);
    const s = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const [a, b, z] = f(i);
      p.set(a, i * 3);
      c.set(b, i * 3);
      s[i] = z;
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(p, 3));
    g.setAttribute('tint', new T.BufferAttribute(c, 3));
    g.setAttribute('size', new T.BufferAttribute(s, 1));
    const o = new T.Points(g, m);
    o.frustumCulled = false;
    sc.add(o);
    return o;
  }
  const small = mat(7);
  const big = mat(120);

  cloud(
    2600,
    (i) => {
      const u = rnd(3, i) * 2 - 1;
      const a = rnd(4, i) * 6.283;
      const q = Math.sqrt(1 - u * u);
      const b = 0.25 + rnd(5, i) ** 4 * 0.9;
      const w = rnd(6, i);
      return [
        [Math.cos(a) * q * 180, u * 180, Math.sin(a) * q * 180],
        [b * (w > 0.7 ? 1 : 0.8), b * 0.88, b * (w > 0.7 ? 0.75 : 1)],
        0.4 + rnd(7, i) * 0.5,
      ];
    },
    small,
  );
  cloud(
    9000,
    (i) => {
      const al = rnd(8, i) ** 0.8 * 1.15;
      const arm = i & 3;
      const [x, z] = spot(al - 0.12, arm);
      const s = 0.5 + al * 1.5;
      const g = () => (rnd(9, i * 7 + k++) + rnd(10, i * 7 + k) - 1) * s;
      let k = 0;
      const b = 0.13 + rnd(11, i) * 0.3;
      const h = 1 - al * 0.8;
      return [
        [x + g() * 1.5, g() * 0.42, z + g() * 1.5],
        [b * (0.55 + h * 0.75), b * (0.62 + h * 0.35), b * (1.15 - h * 0.35)],
        0.07 + rnd(12, i) * 0.08,
      ];
    },
    small,
  );
  const glows = [];
  const spr = (x, y, z, s, c, o) => {
    const m = new T.SpriteMaterial({
      map: dot,
      color: c,
      transparent: true,
      opacity: o,
      blending: T.AdditiveBlending,
      depthWrite: false,
    });
    const q = new T.Sprite(m);
    q.position.set(x, y, z);
    q.scale.setScalar(s);
    sc.add(q);
    return q;
  };
  glows.push(spr(0, 0, 0, 9, 0xffdca8, 0.75), spr(0, 0, 0, 22, 0x7a8cff, 0.22));
  for (let a = 0; a < 4; a++) {
    for (const [al, s, c, o] of [
      [0.2, 9, 0x4f7dff, 0.16],
      [0.55, 11, 0x2fb6c8, 0.12],
      [0.85, 10, 0x6a58e8, 0.13],
    ]) {
      const [x, z] = spot(al, a);
      glows.push(spr(x, -0.3, z, s, c, o));
    }
  }

  const col = new Float32Array(N * 3);
  const want = new Float32Array(N * 3);
  const sz = new Float32Array(N);
  const wsz = new Float32Array(N);
  const alive = new Uint8Array(N);
  const stars = cloud(N, (i) => [P[i].toArray(), [0, 0, 0], 0.1], big);

  const sys = new T.Group();
  sys.visible = false;
  sc.add(sys);
  const sunM = new T.MeshBasicMaterial({ color: 0xffffff });
  const sun = new T.Mesh(new T.IcosahedronGeometry(0.085, 5), sunM);
  const halo = new T.Sprite(
    new T.SpriteMaterial({
      map: dot,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
  halo.material.depthTest = false;
  halo.scale.setScalar(1.15);
  sys.add(sun, halo);
  const pl = new T.PointLight(0xffffff, 1.6, 6, 1);
  sys.add(pl);
  sc.add(new T.AmbientLight(0x8fa4d8, 0.22));
  const PC = [0xffc857, 0x6fa8ff, 0x9a8fb0, 0xff5a3c];
  const band = (c) => {
    const q = document.createElement('canvas');
    q.width = 8;
    q.height = 64;
    const x = q.getContext('2d');
    for (let i = 0; i < 16; i++) {
      x.fillStyle =
        '#' + new T.Color(c).multiplyScalar(0.55 + rnd(c % 97, i) * 0.45).getHexString();
      x.fillRect(0, i * 4, 8, 4);
    }
    return new T.CanvasTexture(q);
  };
  const PM = PC.map(
    (c) =>
      new T.MeshStandardMaterial({
        map: band(c),
        roughness: 0.8,
        metalness: 0,
        emissive: c,
        emissiveIntensity: 0.12,
      }),
  );
  const planets = [0, 1, 2, 3, 4].map((k) => {
    const R = 0.29 + k * 0.155;
    const pts = [];
    for (let i = 0; i < 90; i++) {
      pts.push(V(Math.cos((i / 90) * 6.2832) * R, 0, Math.sin((i / 90) * 6.2832) * R));
    }
    const ring = new T.LineLoop(
      new T.BufferGeometry().setFromPoints(pts),
      new T.LineBasicMaterial({ color: 0x9db4e8, transparent: true, opacity: 0.28 }),
    );
    const m = new T.Mesh(new T.SphereGeometry(1, 24, 18), PM[1]);
    sys.add(ring, m);
    return { R, m, ring, a: k * 2.1 + 0.6 };
  });
  sys.rotation.set(0.12, 0, 0.1);

  let az = 0.5;
  let el = 0.62;
  let taz = az;
  let tel = el;
  let dist = 60;
  let td = 24;
  let zoom = 1;
  let at = V(0, 0, 0);
  let tat = V(0, 0, 0);
  let focus = -1;
  let lived = 0;
  let labels = [];
  let pull = 0;
  let home = [V(0, 0, 0), 24];
  function frameUp() {
    if (focus >= 0) {
      tat.copy(P[focus]);
      td = 2.15;
      return;
    }
    tat.copy(home[0]);
    td = home[1] * zoom;
  }
  return {
    sc,
    cam,
    P,

    set(Q, yrs, i, info, grow) {
      const top = Math.max(...Q.L[5].map((a) => a.w));
      const live = [];
      for (let k = 0; k < N; k++) {
        const a = Q.L[5][k];
        const on = a.w > 0;
        const m = a.moic;
        if (on) {
          live.push(k);
        }
        const b = on ? 0.5 + 0.5 * Math.pow(a.w / top, 0.3) : 0.05;
        const c = !on
          ? [0.5, 0.6, 0.9]
          : a.dead
            ? [0.95, 0.13, 0.08]
            : m < 1
              ? [1, 0.32, 0.14]
              : m < TARGET
                ? [1, 0.74, 0.32]
                : [0.68, 0.85, 1.15];
        for (let j = 0; j < 3; j++) {
          want[k * 3 + j] = c[j] * b;
          if (alive[k] && !on && yrs > lived && !still) {
            col[k * 3 + j] = 2.6;
          }
        }
        wsz[k] = on
          ? (m >= TARGET ? 0.3 : a.dead ? 0.13 : 0.2) * (0.65 + 0.5 * Math.pow(a.w / top, 0.3))
          : 0.05;
        if (alive[k] && !on && yrs > lived && !still) {
          sz[k] = 0.75;
        }
        alive[k] = on ? 1 : 0;
      }
      lived = yrs;
      const c = V(0, 0, 0);
      for (const k of live) {
        c.add(P[k]);
      }
      c.multiplyScalar(1 / (live.length || 1));
      let far = 0;
      for (const k of live) {
        far = Math.max(far, P[k].distanceTo(c));
      }
      home = yrs ? [c, Math.max(1.7, far * 2.5 + 0.6)] : [V(0, 0, 0), 20.5];
      labels =
        yrs < 5
          ? [0, 1, 2, 3]
              .map((s) => {
                const g = live.filter((k) => digits(k)[yrs] === s);
                const q = V(0, 0, 0);
                g.forEach((k) => q.add(P[k]));
                q.multiplyScalar(1 / (g.length || 1));
                if (!yrs) {
                  q.multiplyScalar(1.32);
                }
                return g.length
                  ? [
                      [
                        NAMES[s],
                        `${Math.round(g.reduce((x, k) => x + Q.L[5][k].w, 0) * 100)}% chance` +
                          (grow
                            ? `, customers ${grow[s] < 0 ? '' : '+'}${(grow[s] * 100).toFixed(1).replace('.0', '').replace('-', '−')}%`
                            : ''),
                        ['#ffe08a', '#a9cbff', '#c9bfdc', '#ff8f78'][s],
                      ],
                      q,
                    ]
                  : null;
              })
              .filter(Boolean)
          : [];
      if (i !== focus) {
        focus = i;
        zoom = 1;
      }
      sys.visible = focus >= 0;
      if (focus >= 0) {
        sys.position.copy(P[focus]);
        const a = Q.L[5][focus];
        const h = a.dead || a.moic < 1 ? 0xff6a3a : a.moic < TARGET ? 0xffc766 : 0xbfdcff;
        sunM.color.set(h).lerp(new T.Color(0xffffff), 0.55);
        halo.material.color.set(h);
        pl.color.set(h);
        planets.forEach((p, k) => {
          const d = info[k];
          p.m.visible = !!d;
          p.ring.visible = !!d;
          if (d) {
            p.m.material = PM[d.s];
            p.m.scale.setScalar(0.022 + 0.036 * Math.max(0.2, Math.min(2, d.k)));
            p.label = d.label;
          }
        });
      }
      frameUp();
    },
    reset() {
      alive.fill(0);
    },
    enter() {
      dist = focus >= 0 ? 0.4 : Math.min(td, 1.2);
      at.copy(tat);
      if (still) {
        dist = td;
      }
    },
    dive() {
      pull = 1;
    },
    size(fw, fh, w, h, top) {
      cam.aspect = fw / fh;
      cam.setViewOffset(fw, fh, 0, -top, w, h);
      cam.updateProjectionMatrix();
      big.uniforms.px.value = small.uniforms.px.value = fh * devicePixelRatio * 1.1;
      big.uniforms.mx.value = 90 * devicePixelRatio;
    },
    drag(dx, dy) {
      taz -= dx * 0.005;
      tel = Math.max(-0.2, Math.min(1.45, tel + dy * 0.004));
    },
    wheel(d) {
      if (focus >= 0) {
        return;
      }
      zoom = Math.max(0.25, Math.min(2, zoom * Math.exp(d * 0.0011)));
      frameUp();
    },
    pick(x, y, w, h) {
      let bd = 34;
      let bi = -1;
      const v = V(0, 0, 0);
      for (let i = 0; i < N; i++) {
        if (!alive[i] || i === focus) {
          continue;
        }
        v.copy(P[i]).project(cam);
        if (v.z > 1) {
          continue;
        }
        const l = Math.hypot(((v.x + 1) / 2) * w - x, ((1 - v.y) / 2) * h - y);
        if (l < bd) {
          bd = l;
          bi = i;
        }
      }
      return bi;
    },
    labels() {
      if (focus >= 0) {
        return planets
          .filter((p) => p.m.visible)
          .map((p) => [p.label, p.m.getWorldPosition(V(0, 0, 0)).add(V(0, p.m.scale.x * 1.4, 0))]);
      }
      return labels;
    },
    tick(now, dt) {
      const f = still ? 1 : 1 - Math.pow(0.12, dt);
      const s = still ? 1 : 1 - Math.pow(0.05, dt);
      big.uniforms.k.value = 1 + Math.max(0, dist - 3) * 0.085;
      big.uniforms.t.value = small.uniforms.t.value = still ? 0 : now / 1000;
      if (!still) {
        taz += dt * (focus >= 0 ? 0.05 : 0.022);
      }
      az += (taz - az) * (still ? 1 : 1 - Math.pow(0.002, dt));
      el += (tel - el) * (still ? 1 : 1 - Math.pow(0.002, dt));
      at.lerp(tat, s);
      if (pull) {
        dist *= Math.pow(0.02, dt);
      } else {
        dist += (td * Math.max(1, 1.05 / cam.aspect) - dist) * s;
      }
      for (let i = 0; i < N * 3; i++) {
        col[i] += (want[i] - col[i]) * f;
      }
      for (let i = 0; i < N; i++) {
        sz[i] += (wsz[i] - sz[i]) * f;
      }
      const G = stars.geometry.attributes;
      G.tint.array.set(col);
      G.size.array.set(sz);
      if (focus >= 0) {
        G.size.array[focus] = 0.001;
      }
      G.tint.needsUpdate = G.size.needsUpdate = true;
      const near = Math.min(1, Math.max(0, (dist - 2) / 12));
      glows.forEach((q, i) => (q.material.opacity = (i === 0 ? 0.8 : i === 1 ? 0.3 : 0.24) * near));
      planets.forEach((p, k) => {
        if (!still) {
          p.a += dt * 0.2;
        }
        p.m.position.set(Math.cos(p.a) * p.R, 0, Math.sin(p.a) * p.R);
        p.m.rotation.y += dt * 0.6;
      });
      cam.position.set(
        at.x + Math.sin(az) * Math.cos(el) * dist,
        at.y + Math.sin(el) * dist,
        at.z + Math.cos(az) * Math.cos(el) * dist,
      );
      cam.lookAt(at);
      cam.updateMatrixWorld();
    },
    done() {
      pull = 0;
    },
  };
}
