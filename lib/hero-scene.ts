// Escena de la portada: 1.100 partículas en 3D (proyección hecha a mano sobre
// canvas 2D) que se reordenan entre cuatro formas: cerebro, bolsa de compras, teléfono y rack de servidores.

export type HeroScene = {
  setShape(index: number): void;
  pointer(clientX: number, clientY: number): void;
  leave(): void;
  destroy(): void;
};

type Vec3 = [number, number, number];
type Particle = { x: number; y: number; z: number; e: number; j: number; ox: number; oy: number };

const N = 1100;
const TAU = Math.PI * 2;
const OFF = { x: -9999, y: -9999, nx: 0, ny: 0 };

// Punto al azar sobre una de las 12 aristas de una caja centrada en c con semiejes h.
function boxEdge(rnd: () => number, c: Vec3, h: Vec3): Vec3 {
  const axis = Math.floor(rnd() * 3);
  const s1 = rnd() < 0.5 ? -1 : 1;
  const s2 = rnd() < 0.5 ? -1 : 1;
  const t = rnd() * 2 - 1;
  const p: Vec3 = axis === 0 ? [t, s1, s2] : axis === 1 ? [s1, t, s2] : [s1, s2, t];
  return [c[0] + p[0] * h[0], c[1] + p[1] * h[1], c[2] + p[2] * h[2]];
}

function buildTargets(rnd: () => number): Vec3[][] {
  const T: Vec3[][] = [[], [], [], []];
  const ROWS = [0.8, 0.5, 0.8, 0.8, 0.35, 0.8, 0.6, 0.8, 0.3];
  for (let i = 0; i < N; i++) {
    // 0 · cerebro: dos hemisferios con circunvoluciones y el tronco encefálico.
    // Los enlaces entre partículas cercanas hacen de sinapsis.
    if (i % 11 === 5) {
      // tronco encefálico
      const t = rnd() * TAU;
      const y = -0.4 - rnd() * 0.5;
      T[0].push([0.1 * Math.cos(t), y, -0.18 + 0.1 * Math.sin(t) + (y + 0.4) * 0.3]);
    } else if (i % 11 === 8) {
      // cerebelo: pliegues finos atrás y abajo
      const lon = rnd() * Math.PI - Math.PI / 2;
      const row = Math.floor(rnd() * 4);
      T[0].push([0.36 * Math.sin(lon), -0.34 - row * 0.05 + 0.02 * Math.sin(lon * 8), -0.42 - 0.14 * Math.cos(lon)]);
    } else {
      // corteza: surcos ondulados sobre la cara externa de cada hemisferio
      const h = i % 2 ? 1 : -1;
      const c = Math.floor(rnd() * 13);
      const lon = rnd() * Math.PI - Math.PI / 2;
      const lat = -0.42 + (c / 12) * 1.92 + 0.11 * Math.sin(lon * 6 + c * 1.7);
      const cl = Math.cos(lat);
      const x = Math.max(0, cl * Math.cos(lon)) * 0.5 + 0.05;
      let y = Math.sin(lat) * 0.58 + 0.1;
      if (y < -0.2) y = -0.2 + (y + 0.2) * 0.5;
      T[0].push([h * x, y, cl * Math.sin(lon) * 0.8]);
    }

    // 1 · bolsa de compras: contorno del cuerpo, frente punteado y dos asas.
    const m = i % 10;
    if (m < 5) {
      T[1].push(boxEdge(rnd, [0, -0.3, 0], [0.58, 0.6, 0.24]));
    } else if (m < 8) {
      const t = rnd() * Math.PI;
      const side = m === 5 ? 0.24 : m === 6 ? -0.24 : rnd() < 0.5 ? 0.24 : -0.24;
      T[1].push([0.27 * Math.cos(t), 0.3 + 0.42 * Math.sin(t), side]);
    } else {
      T[1].push([rnd() * 1.1 - 0.55, -0.85 + rnd() * 1.1, 0.24]);
    }

    // 2 · teléfono: contorno redondeado + filas de «texto» en la pantalla
    if (i % 5 < 2) {
      const t = rnd() * TAU;
      const c = Math.cos(t);
      const sn = Math.sin(t);
      const e = 0.4;
      T[2].push([0.56 * Math.sign(c) * Math.pow(Math.abs(c), e), 1.08 * Math.sign(sn) * Math.pow(Math.abs(sn), e), i % 2 ? 0.07 : -0.07]);
    } else {
      const row = Math.floor(rnd() * 9);
      T[2].push([-0.4 + rnd() * ROWS[row], 0.82 - row * 0.2, 0.07]);
    }

    // 3 · rack de servidores: gabinete, seis equipos con ranuras y luces de estado.
    const n = i % 10;
    if (n < 3) {
      T[3].push(boxEdge(rnd, [0, 0, 0], [0.5, 1.02, 0.42]));
    } else {
      const unit = Math.floor(rnd() * 6);
      const top = 0.9 - unit * 0.31;
      if (n < 6) {
        // contorno de cada equipo en la cara frontal
        const t = rnd();
        const w = rnd() < 0.5;
        T[3].push(w ? [-0.42 + t * 0.84, top - (rnd() < 0.5 ? 0 : 0.24), 0.43] : [rnd() < 0.5 ? -0.42 : 0.42, top - t * 0.24, 0.43]);
      } else if (n < 9) {
        // ranuras de ventilación
        const row = Math.floor(rnd() * 3);
        T[3].push([-0.36 + rnd() * 0.5, top - 0.06 - row * 0.06, 0.43]);
      } else {
        // luces
        T[3].push([0.24 + Math.floor(rnd() * 3) * 0.06, top - 0.12, 0.44]);
      }
    }
  }
  return T;
}

export function createHeroScene(cv: HTMLCanvasElement, opts: { reduce: boolean }): HeroScene | null {
  const ctx = cv.getContext("2d");
  if (!ctx) return null;
  const reduce = opts.reduce;

  // Generador con semilla fija: la nube es idéntica en cada visita.
  let seed = 7;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const T = buildTargets(rnd);
  const P: Particle[] = T[0].map((t) => ({ x: t[0], y: t[1], z: t[2], e: 0.035 + rnd() * 0.06, j: rnd(), ox: 0, oy: 0 }));
  const stars = Array.from({ length: 170 }, () => ({ x: rnd(), y: rnd(), s: rnd() * 1.4 + 0.4, p: rnd() * 0.7 + 0.2 }));
  const sx = new Float32Array(N);
  const sy = new Float32Array(N);

  let shape = 0;
  let burst = 0;
  let mouse = OFF;
  let raf = 0;
  let started = false;
  let last = 0;
  let W = 0;
  let H = 0;
  let rx = 0;
  let ry = 0;

  const draw = (now: number) => {
    if (!W || !H) return;
    const rect = cv.getBoundingClientRect();
    if (rect.bottom < 0) return;
    const t = reduce ? 0 : now;
    const sc = Math.max(0, Math.min(1, -rect.top / H));
    const tg = T[shape] ?? T[0];
    const m = mouse;
    burst *= 0.94;
    const bz = reduce ? 0 : burst;
    ry += (m.nx * 0.9 - ry) * 0.04;
    rx += (m.ny * 0.5 - rx) * 0.04;
    const ay = t * 0.00028 + ry;
    const ax = 0.25 + rx;
    const cY = Math.cos(ay);
    const sY = Math.sin(ay);
    const cX = Math.cos(ax);
    const sX = Math.sin(ax);
    const wide = W > 820;
    // En pantallas angostas la nube se asoma arriba a la derecha y más tenue,
    // para no competir con el texto.
    const am = wide ? 1 : 0.42;
    const ox = wide ? W * 0.76 : W * 0.82;
    const oy = wide ? H * 0.54 : H * 0.18;
    const S = (wide ? Math.min(W, H) * 0.29 : W * 0.42) * (1 + sc * 0.9);

    // Un velo semitransparente en vez de borrar: deja una estela corta.
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = reduce ? "#05070F" : "rgba(5,7,15,.36)";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#8E98C2";
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      let x = (s.x * W - m.nx * 22 * s.p + t * 0.004 * s.p) % W;
      if (x < 0) x += W;
      ctx.globalAlpha = s.p * 0.7;
      ctx.fillRect(x, s.y * H - m.ny * 14 * s.p, s.s, s.s);
    }

    ctx.globalCompositeOperation = "lighter";
    const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, S * 1.7);
    g.addColorStop(0, "rgba(91,107,255,.055)");
    g.addColorStop(1, "rgba(91,107,255,0)");
    ctx.globalAlpha = am;
    ctx.fillStyle = g;
    ctx.fillRect(ox - S * 1.7, oy - S * 1.7, S * 3.4, S * 3.4);

    for (let i = 0; i < N; i++) {
      const p = P[i];
      const q = tg[i];
      const e = reduce ? 1 : p.e;
      p.x += (q[0] - p.x) * e;
      p.y += (q[1] - p.y) * e;
      p.z += (q[2] - p.z) * e;
      const k = 1 + bz * (0.5 + p.j * 1.6) + sc * p.j * 1.5;
      const wob = Math.sin(t * 0.0012 + p.j * 40) * 0.012;
      const X = p.x * k + wob;
      const Y = p.y * k + wob;
      const Z = p.z * k;
      const x1 = X * cY + Z * sY;
      const z1 = -X * sY + Z * cY;
      const y1 = Y * cX - z1 * sX;
      const z2 = Y * sX + z1 * cX;
      const pf = 2.8 / (2.8 + z2);
      let px = ox + x1 * S * pf;
      let py = oy - y1 * S * pf;
      // El cursor empuja las partículas cercanas.
      const dx = px - m.x;
      const dy = py - m.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < 16900) {
        const d = Math.sqrt(d2) || 1;
        const f = (130 - d) / 130;
        p.ox += (dx / d) * f * 3.2;
        p.oy += (dy / d) * f * 3.2;
      }
      p.ox *= 0.9;
      p.oy *= 0.9;
      px += p.ox;
      py += p.oy;
      sx[i] = px;
      sy[i] = py;
      const near = Math.max(0, Math.min(1, (1 - z2) * 0.5));
      const sz = (0.8 + near * 1.6) * pf;
      ctx.globalAlpha = (0.22 + near * 0.78) * am * (1 - sc * 0.6);
      ctx.fillStyle = i % 7 === 0 ? "#7CF2D6" : "#8492FF";
      ctx.fillRect(px - sz / 2, py - sz / 2, sz, sz);
    }

    // Enlaces entre una de cada nueve partículas cuando quedan cerca.
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#5B6BFF";
    for (let i = 0; i < N; i += 9) {
      for (let j = i + 9; j < N; j += 9) {
        const dx = sx[i] - sx[j];
        const dy = sy[i] - sy[j];
        const d2 = dx * dx + dy * dy;
        if (d2 < 5200) {
          ctx.globalAlpha = (1 - d2 / 5200) * 0.38 * am;
          ctx.beginPath();
          ctx.moveTo(sx[i], sy[i]);
          ctx.lineTo(sx[j], sy[j]);
          ctx.stroke();
        }
      }
    }

    if (bz > 0.03) {
      ctx.globalAlpha = bz * 0.55;
      ctx.strokeStyle = "#7CF2D6";
      ctx.beginPath();
      ctx.arc(ox, oy, S * (2 - bz * 1.5), 0, TAU);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  };

  const size = () => {
    const d = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = Math.max(1, Math.round(W * d));
    cv.height = Math.max(1, Math.round(H * d));
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.fillStyle = "#05070F";
    ctx.fillRect(0, 0, W, H);
    if (!started || reduce) draw(last);
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (!started) {
      started = true;
      burst = 0.9;
    }
    last = now;
    draw(now);
  };

  size();
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(size) : null;
  ro?.observe(cv);
  if (!reduce) raf = requestAnimationFrame(frame);

  return {
    setShape(index) {
      shape = index;
      burst = 1;
      if (reduce) draw(last);
    },
    pointer(clientX, clientY) {
      const r = cv.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      mouse = { x, y, nx: (x / r.width) * 2 - 1, ny: (y / r.height) * 2 - 1 };
    },
    leave() {
      mouse = OFF;
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro?.disconnect();
    },
  };
}
