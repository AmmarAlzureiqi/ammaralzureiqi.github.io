// Small painterly landscape under the Home intro: short brushstrokes over a
// sky / hills / treeline / water colour field, softened toward the page background. Rendered once per size and theme; no animation loop.
(() => {
  const cv = document.getElementById('paint');
  if (!cv) return;
  const ctx = cv.getContext('2d');

  const PALETTES = {
    light: { skyTop: [120, 156, 212], skyLow: [214, 226, 238], glow: [246, 234, 200], cloud: [246, 248, 252],
      hillFar: [150, 168, 206], hillNear: [104, 128, 182], trees: [88, 128, 98], water: [128, 160, 210], waterLight: [210, 224, 240] },
    dark: { skyTop: [14, 20, 40], skyLow: [44, 56, 92], glow: [110, 100, 140], cloud: [70, 80, 118],
      hillFar: [40, 50, 84], hillNear: [28, 36, 64], trees: [26, 52, 48], water: [24, 34, 64], waterLight: [70, 84, 126] },
    paper: { skyTop: [196, 178, 140], skyLow: [236, 224, 198], glow: [244, 222, 176], cloud: [248, 240, 222],
      hillFar: [182, 164, 132], hillNear: [150, 130, 100], trees: [112, 124, 84], water: [190, 170, 132], waterLight: [232, 218, 188] },
  };

  // Seeded value noise, so the painting is identical on every load.
  const perm = new Uint8Array(512);
  { let s = 7; const p = [...Array(256).keys()];
    for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255]; }
  const fade = t => t * t * (3 - 2 * t);
  const h2 = (x, y) => perm[(perm[x & 255] + y) & 255] / 255;
  function noise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = fade(xf), v = fade(yf);
    const a = h2(xi, yi), b = h2(xi + 1, yi), c = h2(xi, yi + 1), d = h2(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  const fbm = (x, y) => noise(x, y) * .55 + noise(x * 2.1, y * 2.1) * .3 + noise(x * 4.3, y * 4.3) * .15;

  let rnd = 1;
  const rand = () => (rnd = (rnd * 16807) % 2147483647) / 2147483647;
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));

  function scene(W, H, P) {
    const horizon = H * .7;
    const k = W / H > 2.5 ? 2.2 : 1; // a wide strip needs taller hills to read as hills
    const ridgeFar = x => horizon - k * H * (.05 + .14 * Math.pow(Math.abs(x / W - .5) * 2, 1.6)) - H * .05 * fbm(x / W * 4, 3.1);
    const ridgeNear = x => horizon - k * H * (.02 + .1 * Math.pow(clamp((.55 - x / W) * 2.4), 1.3) + .08 * Math.pow(clamp((x / W - .62) * 2.6), 1.2)) - H * .03 * fbm(x / W * 7, 9.4);
    const treeTop = x => horizon - H * (.012 + .022 * fbm(x / W * 22, 1.7));

    function color(x, y) {
      if (y < horizon) {
        if (y > treeTop(x)) return { c: P.trees, a: 0 };
        if (y > ridgeNear(x)) return { c: mix(P.hillNear, P.hillFar, clamp((ridgeNear(x) - y + H * .08) / (H * .2))), a: (ridgeNear(x + 9) - ridgeNear(x)) / 9 };
        if (y > ridgeFar(x)) return { c: mix(P.hillFar, P.skyLow, .25), a: (ridgeFar(x + 9) - ridgeFar(x)) / 9 };
        const t = clamp(y / horizon);
        let c = mix(P.skyTop, P.skyLow, Math.pow(t, 1.4));
        c = mix(c, P.glow, clamp((t - .72) / .28) * .55);
        const cl = fbm(x / W * 3.2 + 1.3, y / H * 5.5);
        c = mix(c, P.cloud, clamp((cl - .5) * 2.6) * (1 - t * .5));
        const swirl = Math.sin(x / W * 6 + y / H * 4) * .55 + (fbm(x / W * 2.5, y / H * 2.5) - .5) * 2.4;
        return { c, a: swirl };
      }
      const d = (y - horizon) / (H - horizon);
      let c = mix(P.water, P.waterLight, clamp(.55 - d * .9 + (fbm(x / W * 6, y / H * 30) - .5) * .8));
      if (d < .06) c = mix(c, P.trees, (1 - d / .06) * .45);
      return { c, a: (noise(x / 40, y / 9) - .5) * .25 };
    }
    return color;
  }

  function paint() {
    const r = cv.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    const W = r.width, H = r.height;
    const theme = document.documentElement.dataset.theme;
    const base = PALETTES[theme] || PALETTES.light;
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    const m = bg.match(/^#([0-9a-f]{6})$/i);
    const bgc = m ? [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16)) : [250, 250, 248];
    const P = Object.fromEntries(Object.entries(base).map(([k, v]) => [k, mix(v, bgc, .55)]));
    const color = scene(W, H, P);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    rnd = 1;

    // Underpaint so no gaps show between strokes.
    for (let y = 0; y < H; y += 6) for (let x = 0; x < W; x += 6) {
      const { c } = color(x + 3, y + 3);
      ctx.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`; ctx.fillRect(x, y, 6, 6);
    }
    // Two passes of strokes: broad, then fine.
    [[6.5, 24, 3.6, .9], [4.2, 15, 2.2, .85]].forEach(([step, len, wid, alpha]) => {
      for (let gy = 0; gy < H; gy += step) for (let gx = 0; gx < W; gx += step) {
        const x = gx + (rand() - .5) * step * 1.6, y = gy + (rand() - .5) * step * 1.6;
        const { c, a } = color(x, y);
        const water = y > H * .7;
        const L = len * (water ? 1.5 : 1) * (.6 + rand() * .8);
        const ang = a + (rand() - .5) * (water ? .12 : .35);
        const j = (rand() - .5) * 16, warm = rand() < .06 ? 14 : 0;
        ctx.strokeStyle = `rgba(${clamp(c[0] + j + warm, 0, 255) | 0},${clamp(c[1] + j, 0, 255) | 0},${clamp(c[2] + j - warm, 0, 255) | 0},${alpha})`;
        ctx.lineWidth = wid * (.7 + rand() * .6);
        const dx = Math.cos(ang) * L / 2, dy = Math.sin(ang) * L / 2;
        ctx.beginPath(); ctx.moveTo(x - dx, y - dy); ctx.lineTo(x + dx, y + dy); ctx.stroke();
      }
    });
  }

  let t;
  const later = () => { clearTimeout(t); t = setTimeout(paint, 150); };
  new ResizeObserver(later).observe(cv);
  addEventListener('themechange', paint);
  paint();
})();
