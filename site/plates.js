// Abstract monochrome plates, one per project. Each is a quiet drawing of what the system does,
// not a screenshot. Everything is drawn in currentColor so it follows the theme.
// Usage: <figure data-plate="minutes"></figure>
(() => {
  const W = 800, H = 340;
  const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const f = n => Math.round(n * 10) / 10;

  const plates = {
    // Audio on the left becomes written minutes on the right. Two speakers, two tones.
    minutes() {
      const r = rng(7); let s = '';
      const turns = [[48, 150, 1], [150, 214, 0], [214, 300, 1], [300, 352, 0]];
      for (let x = 48; x <= 352; x += 5) {
        const t = turns.find(([a, b]) => x >= a && x < b) || turns[3];
        const env = Math.sin(((x - t[0]) / (t[1] - t[0])) * Math.PI) ** 0.6;
        const h = 6 + env * (24 + 46 * Math.abs(Math.sin(x * 0.11) * Math.cos(x * 0.037)) + r() * 22);
        s += `<line x1="${x}" x2="${x}" y1="${f(170 - h / 2)}" y2="${f(170 + h / 2)}" opacity="${t[2] ? 0.9 : 0.38}"/>`;
      }
      s += `<line x1="392" x2="424" y1="170" y2="170" opacity=".35" stroke-dasharray="2 4"/>`;
      // the written page
      const x0 = 464; let y = 92;
      s += `<line x1="${x0}" x2="${x0 + 150}" y1="${y}" y2="${y}" stroke-width="3"/>`; y += 30;
      [270, 236, 252, 120].forEach(w => { s += `<line x1="${x0}" x2="${x0 + w}" y1="${y}" y2="${y}" opacity=".45"/>`; y += 16; });
      y += 14;
      [[200, 1], [176, 0], [214, 0]].forEach(([w, done]) => {
        s += `<rect x="${x0}" y="${y - 5}" width="10" height="10" rx="2" fill="${done ? 'currentColor' : 'none'}"/>`;
        s += `<line x1="${x0 + 22}" x2="${x0 + 22 + w}" y1="${y}" y2="${y}" opacity="${done ? 0.45 : 0.75}"/>`; y += 22;
      });
      return s;
    },
    // A git graph: tasks branch off main into their own lanes, pass a gate, and merge back.
    // One lane is thrown away.
    atlas() {
      let s = ''; const main = 268, gate = 612;
      s += `<line x1="40" x2="760" y1="${main}" y2="${main}" stroke-width="1.6"/>`;
      s += `<line x1="${gate}" x2="${gate}" y1="58" y2="${main - 18}" opacity=".3" stroke-dasharray="2 5"/>`;
      const lanes = [[0, 90, 724, true], [0, 128, 694, true], [0, 166, 0, false], [0, 204, 664, true]];
      lanes.forEach(([y0, xs, xe, merged], i) => {
        const y = 78 + i * 44, end = merged ? xe : 470, o = merged ? 0.85 : 0.32;
        s += `<path d="M${xs},${main} C${xs},${y + 30} ${xs + 10},${y} ${xs + 40},${y} L${end - (merged ? 40 : 0)},${y}` +
          (merged ? ` C${end - 10},${y} ${end},${y + 30} ${end},${main}` : '') + `" fill="none" opacity="${o}"/>`;
        for (let x = xs + 70; x < (merged ? gate - 20 : end - 10); x += 58 + i * 6) s += `<circle cx="${x}" cy="${y}" r="3.2" fill="var(--plate-bg)" opacity="${merged ? 1 : 0.5}"/>`;
        if (merged) s += `<circle cx="${end}" cy="${main}" r="4" fill="currentColor"/>`;
        else s += `<line x1="${end + 6}" x2="${end + 16}" y1="${y - 5}" y2="${y + 5}" opacity=".4"/><line x1="${end + 16}" x2="${end + 6}" y1="${y - 5}" y2="${y + 5}" opacity=".4"/>`;
      });
      [90, 128, 166, 204].forEach(x => { s += `<circle cx="${x}" cy="${main}" r="3.2" fill="var(--plate-bg)"/>`; });
      return s;
    },
    // Receipts and statements pass one approval gate, then post as checked rows in a ledger; one waits at the gate.
    closebook() {
      let s = ''; const gx = 430;
      [[70, 78, 0], [70, 170, 1], [70, 262, 0]].forEach(([x, y, k], i) => {
        // a receipt with a torn bottom edge, or a statement with columns
        if (!k) { s += `<path d="M${x},${y - 30} h40 v54 l-5,6 -5,-6 -5,6 -5,-6 -5,6 -5,-6 -5,6 -5,-6 Z"/>`; for (let j = 0; j < 4; j++) s += `<line x1="${x + 7}" x2="${x + 33 - (j % 2) * 8}" y1="${y - 20 + j * 9}" y2="${y - 20 + j * 9}" opacity=".45"/>`; }
        else { s += `<rect x="${x}" y="${y - 30}" width="40" height="60" rx="2"/>`; for (let j = 0; j < 5; j++) s += `<line x1="${x + 6}" x2="${x + 34}" y1="${y - 20 + j * 10}" y2="${y - 20 + j * 10}" opacity=".35"/>`; s += `<line x1="${x + 24}" x2="${x + 24}" y1="${y - 24}" y2="${y + 24}" opacity=".35"/>`; }
        s += `<path d="M${x + 60},${y} C${x + 200},${y} ${gx - 140},170 ${gx - 26},170" opacity=".35"/>`;
      });
      // the approval gate: a ring with a check, one item held in front of it
      s += `<circle cx="${gx}" cy="170" r="24"/><path d="M${gx - 9},170 l6,7 l13,-15"/>`;
      s += `<circle cx="${gx - 54}" cy="170" r="3.4" fill="currentColor" stroke="none"/>`;
      s += `<line x1="${gx + 26}" x2="${gx + 110}" y1="170" y2="170" opacity=".5"/>`;
      // the ledger: ruled rows, posted ones ticked
      const lx = 560, ly = 92;
      s += `<rect x="${lx}" y="${ly}" width="170" height="156" rx="3"/><line x1="${lx}" x2="${lx + 170}" y1="${ly + 26}" y2="${ly + 26}" opacity=".6"/>`;
      for (let j = 0; j < 5; j++) { const y = ly + 48 + j * 22; s += `<line x1="${lx + 30}" x2="${lx + 120}" y1="${y}" y2="${y}" opacity=".45"/><line x1="${lx + 132}" x2="${lx + 156}" y1="${y}" y2="${y}" opacity=".45"/>`;
        if (j < 4) s += `<path d="M${lx + 10},${y} l3,3 l6,-7" opacity=".8"/>`; else s += `<circle cx="${lx + 15}" cy="${y}" r="3" opacity=".5"/>`; }
      return s;
    },
    // Different kinds of source converge on one router, then become one cited document.
    noteflow() {
      let s = ''; const hub = [420, 170];
      const src = [[70, 70, 'page'], [70, 136, 'wave'], [70, 202, 'page'], [70, 268, 'hand']];
      src.forEach(([x, y, k]) => {
        if (k === 'page') { s += `<rect x="${x}" y="${y - 22}" width="34" height="44" rx="2" fill="none"/>`;
          for (let i = 0; i < 4; i++) s += `<line x1="${x + 7}" x2="${x + 27 - (i === 3 ? 9 : 0)}" y1="${y - 11 + i * 8}" y2="${y - 11 + i * 8}" opacity=".45"/>`; }
        if (k === 'wave') { s += `<circle cx="${x + 17}" cy="${y}" r="21" fill="none"/>`;
          for (let i = 0; i < 7; i++) { const h = [5, 10, 16, 9, 14, 7, 4][i]; s += `<line x1="${x + 5 + i * 4}" x2="${x + 5 + i * 4}" y1="${y - h / 2}" y2="${y + h / 2}" opacity=".6"/>`; } }
        if (k === 'hand') s += `<path d="M${x},${y + 4} c6,-14 10,10 16,-2 s8,-12 12,2 s6,8 10,-6" fill="none"/>`;
        s += `<path d="M${x + 56},${y} C${x + 200},${y} ${hub[0] - 150},${hub[1]} ${hub[0] - 8},${hub[1]}" fill="none" opacity=".35"/>`;
      });
      s += `<circle cx="${hub[0]}" cy="${hub[1]}" r="7" fill="currentColor"/>`;
      s += `<line x1="${hub[0] + 16}" x2="500" y1="${hub[1]}" y2="${hub[1]}" opacity=".35"/>`;
      const x0 = 530; let y = 84;
      s += `<line x1="${x0}" x2="${x0 + 130}" y1="${y}" y2="${y}" stroke-width="3"/>`; y += 30;
      [[220, 1], [196, 0], [210, 2], [150, 0], [0, 0], [214, 3], [188, 0], [120, 4]].forEach(([w, c]) => {
        if (w) { s += `<line x1="${x0}" x2="${x0 + w}" y1="${y}" y2="${y}" opacity=".45"/>`;
          if (c) s += `<circle cx="${x0 + w + 9}" cy="${y - 4}" r="2.6" fill="currentColor"/>`; }
        y += 18;
      });
      return s;
    },
    // A camera frame: a few people pass through as tracks; only small events leave on the right.
    retailpulse() {
      let s = ''; const fx = 56, fy = 46, fw = 420, fh = 248;
      s += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="3" fill="none" opacity=".55"/>`;
      for (let x = fx + 20; x < fx + fw; x += 20) for (let y = fy + 20; y < fy + fh; y += 20) s += `<circle cx="${x}" cy="${y}" r="1" fill="currentColor" stroke="none" opacity=".18"/>`;
      const tracks = [
        [[80, 250], [150, 226], [222, 220], [290, 190], [356, 176], [440, 160]],
        [[96, 90], [170, 112], [238, 150], [300, 158], [372, 196], [452, 220]],
        [[260, 280], [268, 230], [286, 180], [318, 130], [340, 74]],
      ];
      tracks.forEach((p, i) => {
        s += `<polyline points="${p.map(q => q.join(',')).join(' ')}" fill="none" opacity="${[0.85, 0.6, 0.4][i]}" stroke-linejoin="round"/>`;
        const [ex, ey] = p[p.length - 1]; s += `<circle cx="${ex}" cy="${ey}" r="4" fill="currentColor"/>`;
        s += `<rect x="${ex - 15}" y="${ey - 22}" width="30" height="44" rx="2" fill="none" opacity=".35"/>`;
      });
      const t0 = 530, ty = 230;
      s += `<line x1="${t0}" x2="760" y1="${ty}" y2="${ty}" opacity=".55"/>`;
      [[548, 18], [566, 30], [596, 12], [628, 44], [650, 22], [684, 36], [702, 14], [738, 26]].forEach(([x, h]) => {
        s += `<line x1="${x}" x2="${x}" y1="${ty - h}" y2="${ty}" stroke-width="2"/>`; });
      s += `<path d="M${fx + fw + 14},${ty - 60} L${t0 - 10},${ty - 60}" opacity=".3" stroke-dasharray="2 4"/>`;
      return s;
    },
  };

  const labels = {
    minutes: 'A waveform of two speakers turning into written minutes with action items',
    atlas: 'Task branches leaving main in parallel lanes, passing a review gate and merging back; one lane is abandoned',
    noteflow: 'Pages, audio and handwriting converging on one router and becoming a single cited document',
    closebook: 'Receipts and statements passing one approval gate and posting as checked rows in a ledger',
    retailpulse: 'A camera frame with three tracked paths; only small count events leave the frame',
  };
  window.plateSVG = name => `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${labels[name]}" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round">${plates[name]()}</svg>`;
  document.querySelectorAll('[data-plate]').forEach(el => { el.innerHTML = plateSVG(el.dataset.plate); });
})();
