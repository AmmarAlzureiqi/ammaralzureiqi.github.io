// Shared mock code: theme, nav + footer, water hero, sea, rev counter.
const smooth = (a, b, k) => a + (b - a) * k, lerp = (a, b, t) => a + (b - a) * t;
const root = document.documentElement;
const theme = () => root.dataset.theme === 'dark' ? 'dark' : 'light';
const PAGE = document.body.dataset.page;

// ---------- nav + footer (injected so every page shares them) ----------
const links = [['/', 'Home', 'home'], ['/work.html', 'Work', 'work'], ['/notes.html', 'Notes', 'notes'], ['/about.html', 'About', 'about']];
document.body.insertAdjacentHTML('afterbegin', `
<nav class="nav" aria-label="Main">${links.map(([h, l, k]) => `<a href="${h}"${k === PAGE ? ' aria-current="page"' : ''}>${l}</a>`).join('')}
  <button class="toggle" id="toggle" aria-label="Theme">
    <svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    <svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
    <svg class="i-paper" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>
  </button>
</nav>`);
if (!document.body.dataset.nofoot) document.body.insertAdjacentHTML('beforeend', `
<footer class="foot" id="contact"><canvas id="sea"></canvas>
  <div class="links"><span>Ammar Alzureiqi · Toronto</span><span><a href="https://github.com/AmmarAlzureiqi">GitHub</a><a href="https://www.linkedin.com/in/ammaralzureiqi/">LinkedIn</a><a href="mailto:alzureiqi3@gmail.com">Email</a></span></div>
</footer>`);
// Three themes, cycled by the nav button: light -> dark -> paper. The button shows the current one.
const THEMES = ['light', 'dark', 'paper'];
const toggle = document.getElementById('toggle');
const labelTheme = () => { const t = root.dataset.theme || 'light', next = THEMES[(THEMES.indexOf(t) + 1) % 3]; toggle.setAttribute('aria-label', `Theme: ${t}. Switch to ${next}`); toggle.title = `Theme: ${t}`; };
labelTheme();
toggle.addEventListener('click', () => {
  const t = THEMES.includes(root.dataset.theme) ? root.dataset.theme : 'light';
  root.dataset.theme = THEMES[(THEMES.indexOf(t) + 1) % 3];
  try { localStorage.setItem('v7-theme', root.dataset.theme); } catch (e) {}
  labelTheme(); dispatchEvent(new Event('themechange'));
  for (const { s, def } of scenes) def.retheme && def.retheme(s);
});

// ---------- scene runner ----------
const scenes = [];
function register(id, def) {
  const canvas = document.getElementById(id); if (!canvas) return; const ctx = canvas.getContext('2d');
  const s = { canvas, ctx, w: 0, h: 0, p: null, pv: { x: 0, y: 0 }, down: false, t: 0, visible: false };
  const resize = () => { const dpr = Math.min(devicePixelRatio || 1, 2); s.w = canvas.clientWidth; s.h = canvas.clientHeight;
    canvas.width = Math.round(s.w * dpr); canvas.height = Math.round(s.h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); def.build && def.build(s); };
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => { s.visible = e.isIntersecting; }).observe(canvas);
  const host = canvas.parentElement;
  host.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (s.p) { s.pv.x = x - s.p.x; s.pv.y = y - s.p.y; } const prev = s.p; s.p = { x, y }; def.move && def.move(s, prev, s.p); });
  host.addEventListener('pointerleave', () => { s.p = null; if (s.down) { s.down = false; def.up && def.up(s); } });
  host.addEventListener('pointerdown', e => { if (e.target.closest('a,button')) return; const r = canvas.getBoundingClientRect(); s.p = { x: e.clientX - r.left, y: e.clientY - r.top }; s.down = true; def.down && def.down(s); });
  addEventListener('pointerup', () => { if (s.down) { s.down = false; def.up && def.up(s); } });
  scenes.push({ s, def });
}
// ---------- rev counter: an LS1 tach (redline 6,000) ----------
// mode "rev": idles, hover revs with x, hold hits the limiter. mode "limiter": bounces off the cut for the 404.
function initTach(id, mode = 'rev') {
  register(id, { draw(s) {
    const { ctx, w, h, t, p } = s, dark = theme() === 'dark'; ctx.clearRect(0, 0, w, h);
    const ink = dark ? '#eceef2' : '#18181a', faint = dark ? 'rgba(236,238,242,0.2)' : 'rgba(24,24,26,0.18)', muted = dark ? '#8d929c' : '#6c6b68', red = dark ? '#ff6a45' : '#c2412d';
    const MAX = 7, RL = 6, cx = w / 2, cy = h * 0.56, R = Math.min(w * 0.42, h * 0.44);
    let target;
    if (mode === 'limiter') target = 6.05 + (Math.sin(t * 22) > 0.2 ? 0.12 : -0.35);
    else target = s.down ? 6.4 : (p ? 0.8 + (p.x / w) * 5 : 0.78) + Math.sin(t * 9) * 0.02;
    s.rpm = s.rpm ?? (mode === 'limiter' ? 6 : 0.8); s.vel = ((s.vel || 0) + (target - s.rpm) * (mode === 'limiter' ? 0.25 : 0.08)) * 0.78; s.rpm += s.vel;
    if (mode !== 'limiter' && s.rpm > 6.05) { s.rpm = 5.75; s.vel = -0.05; } // fuel cut
    const rpm = Math.max(0, Math.min(MAX + 0.2, s.rpm)), a0 = Math.PI * 0.75, span = Math.PI * 1.5, ang = v => a0 + v / MAX * span;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let n = 0; n <= MAX * 8; n++) { const v = n / 8, a = ang(v), major = n % 8 === 0, half = n % 4 === 0, isRed = v >= RL, lit = v <= rpm;
      const r1 = R * (major ? 0.8 : half ? 0.86 : 0.9), r2 = R * 0.95;
      ctx.strokeStyle = isRed ? (lit ? red : red + '66') : (lit ? ink : faint); ctx.lineWidth = major ? 2 : 1.1;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); ctx.stroke();
      if (major) { ctx.fillStyle = isRed ? red : muted; ctx.font = '500 11px "Geist Mono", monospace'; ctx.fillText(String(v), cx + Math.cos(a) * R * 0.64, cy + Math.sin(a) * R * 0.64); } }
    for (let k = 0; k < 5; k++) { const on = rpm > 4.4 + k * 0.35, blink = rpm > 5.8 && Math.sin(t * 30) > 0;
      ctx.fillStyle = on ? (blink ? faint : (k < 3 ? '#6f9a7a' : red)) : faint; ctx.beginPath(); ctx.arc(cx + (k - 2) * 12, cy - R * 0.36, 3, 0, 6.283); ctx.fill(); }
    const a = ang(rpm); ctx.strokeStyle = red; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.beginPath();
    ctx.moveTo(cx - Math.cos(a) * R * 0.12, cy - Math.sin(a) * R * 0.12); ctx.lineTo(cx + Math.cos(a) * R * 0.86, cy + Math.sin(a) * R * 0.86); ctx.stroke();
    ctx.fillStyle = dark ? '#14161b' : '#f1f0ed'; ctx.beginPath(); ctx.arc(cx, cy, R * 0.07, 0, 6.283); ctx.fill(); ctx.strokeStyle = red; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = ink; ctx.font = '600 18px "Geist Mono", monospace'; ctx.fillText(String(Math.round(rpm * 1000)).padStart(4, '0'), cx, cy + R * 0.42);
  } });
}

// ---------- sea footer: a field of dots rising and falling; the cursor leaves a wake, a click drops a ripple ----------
function seaPoint(s, sx, sy) { const hor = s.h * 0.14, k = (s.h - hor) * 1.2 / 1.6; if (sy <= hor + 3) return null; const z = 1.6 * k / (sy - hor), u = (sx - s.w / 2) / (s.w * 1.1); return { x: u * z * 1.4, z }; }
register('sea', {
  build(s) { s.drops = []; s.nextDrop = 0; s.lastWake = 0; },
  down(s) { const q = s.p && seaPoint(s, s.p.x, s.p.y); if (q) s.drops.push({ ...q, t0: s.t, a: 0.32 }); },
  move(s, a, b) { if (s.t - s.lastWake > 0.28) { const q = seaPoint(s, b.x, b.y); if (q) { s.drops.push({ ...q, t0: s.t, a: 0.07 }); s.lastWake = s.t; } } },
  draw(s) {
    const { ctx, w, h, t, p } = s, dark = theme() === 'dark'; ctx.clearRect(0, 0, w, h);
    if (t > s.nextDrop) { s.drops.push({ x: (Math.random() - 0.5) * 9, z: 2 + Math.random() * 10, t0: t, a: 0.1 + Math.random() * 0.12 }); s.nextDrop = t + 0.35 + Math.random() * 0.9; }
    s.drops = s.drops.filter(d => t - d.t0 < 5);
    const src = [{ x: -2.4 + Math.sin(t * 0.06) * 1.4, z: 6 + Math.cos(t * 0.05) * 1.6 }, { x: 2.8 + Math.cos(t * 0.07) * 1.4, z: 10 + Math.sin(t * 0.04) * 1.6 }];
    const hf = (x, z) => { let y = 0;
      for (const c of src) { const d = Math.hypot(x - c.x, z - c.z); y += Math.sin(d * 3.2 - t * 1.9) / (1 + d * 0.3) * 0.22; }
      for (const dr of s.drops) { const age = t - dr.t0, d = Math.hypot(x - dr.x, (z - dr.z) * 0.9), band = d - age * 1.8;
        if (band > 0.9 || band < -2.2) continue; y += dr.a * Math.exp(-age * 0.75) * Math.sin(band * 7) * Math.exp(-band * band * 1.2); }
      return y; };
    s.la = smooth(s.la || 0, p ? 1 : 0, 0.04); if (p) { s.lx = smooth(s.lx ?? p.x, p.x, 0.08); s.ly = smooth(s.ly ?? p.y, p.y, 0.08); }
    const rgb = dark ? '226,230,238' : root.dataset.theme === 'paper' ? '52,42,32' : '30,30,34';
    const hor = h * 0.14, cols = Math.round(w / 8), rows = 38, camH = 1.6, z0 = 1.2, dz = 0.3, k = (h - hor) * z0 / camH;
    for (let j = rows - 1; j >= 0; j--) { const z = z0 + j * dz, near = 1 - j / rows, stag = (j % 2) * 0.5;
      for (let i = 0; i < cols; i++) { const u = (i + stag) / (cols - 1) - 0.5, x = u * z * 1.4, y = hf(x, z), sx = w / 2 + u * w * 1.1, sy = hor + (camH - y) * k / z;
        let lit = 0; if (s.la > 0.01) { const d = Math.hypot(sx - s.lx, (sy - s.ly) * 1.6); lit = Math.exp(-(d * d) / (2 * 110 * 110)) * s.la; }
        const a = (0.03 + 0.9 * near * near) * Math.max(0.12, Math.min(1, 0.5 + y * 2.6)) + lit * 0.45;
        ctx.fillStyle = `rgba(${rgb},${Math.min(1, a)})`; ctx.beginPath(); ctx.arc(sx, sy, Math.max(0.55, 2.5 / z) * (1 + lit * 0.4), 0, 6.283); ctx.fill(); } }
  }
});

// ---------- system diagrams: columns of nodes, every node wired to the next column ----------
function renderFlow(fig) {
  const cols = JSON.parse(fig.dataset.flow), W = 760, NW = 132, NH = 44, GAPY = 12;
  const H = Math.max(...cols.map(c => c.length * NH + (c.length - 1) * GAPY));
  const step = (W - NW) / (cols.length - 1), ns = 'http://www.w3.org/2000/svg';
  const pos = cols.map((c, ci) => { const tot = c.length * NH + (c.length - 1) * GAPY, y0 = (H - tot) / 2;
    return c.map((_, ni) => ({ x: ci * step, y: y0 + ni * (NH + GAPY) })); });
  let edges = '', pulses = '', nodes = '', k = 0;
  for (let ci = 0; ci < cols.length - 1; ci++) for (const a of pos[ci]) for (const b of pos[ci + 1]) {
    const x0 = a.x + NW, y0 = a.y + NH / 2, x1 = b.x, y1 = b.y + NH / 2, mx = (x0 + x1) / 2, d = `M${x0},${y0} C${mx},${y0} ${mx},${y1} ${x1},${y1}`;
    edges += `<path class="edge" d="${d}"/>`; pulses += `<path class="pulse" d="${d}" style="animation-delay:${-(ci * 0.7 + (k++ % 3) * 0.35)}s"/>`; }
  cols.forEach((c, ci) => c.forEach(([label, sub, cls], ni) => { const { x, y } = pos[ci][ni];
    nodes += `<g class="node ${cls || ''}"><rect x="${x}" y="${y}" width="${NW}" height="${NH}" rx="9"/>` +
      `<text x="${x + 12}" y="${y + (sub ? 19 : 27)}">${label}</text>` + (sub ? `<text class="sub" x="${x + 12}" y="${y + 33}">${sub}</text>` : '') + '</g>'; }));
  fig.innerHTML = `<svg xmlns="${ns}" viewBox="-1 -1 ${W + 2} ${H + 2}" role="img" aria-label="${cols.flat().map(n => n[0]).join(', ')}">${edges}${pulses}${nodes}</svg>`;
}
document.querySelectorAll('figure.flow[data-flow]').forEach(renderFlow);

// ---------- loop ----------
let last = performance.now();
function startLoop() {
  (function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    for (const { s, def } of scenes) { if (!s.visible || !s.w) continue; s.t += dt; try { def.draw(s, dt); } catch (e) { console.error(s.canvas.id, e); s.visible = false; } }
    requestAnimationFrame(frame);
  })(performance.now());
}

startLoop();
