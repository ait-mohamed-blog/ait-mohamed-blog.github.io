// Figures animées : le script lit les flèches et les points de chaque figure TikZ, sans rien redessiner.
// Les axes de coordonnées ne bougent pas.
// Dans un diagramme sans cycle, tous les chemins vers un sommet y arrivent au même moment.
const Motion = (() => {
  const NS = 'http://www.w3.org/2000/svg', MUTE = '#8a9994', INK = '#1b3a33', STEP = 1.25, REST = 1.1;
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p?.append(e); return e; };
  const ease = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
  const colour = e => { const s = getComputedStyle(e).stroke; return s === 'none' ? getComputedStyle(e).fill : s; };

  function read(svg) {
    const inv = svg.getScreenCTM().inverse(), to = e => inv.multiply(e.getScreenCTM());
    const at = (m, x, y) => ({ x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f });
    const box = e => { const b = e.getBBox(), m = to(e), p = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => at(m, b.x + i * b.width, b.y + j * b.height)); const x = p.map(q => q.x), y = p.map(q => q.y); return { x0: Math.min(...x), x1: Math.max(...x), y0: Math.min(...y), y1: Math.max(...y) }; };
    const vb = svg.viewBox.baseVal, area = vb.width * vb.height, tipOf = g => g?.tagName === 'g' && g.firstElementChild?.getAttribute('stroke-dashoffset') === '0.0' && g.firstElementChild.getAttribute('stroke-dasharray') === 'none';
    const isHead = g => { const d = g.querySelector('path')?.getAttribute('d') || ''; return /Z\s*$/.test(d) || /^M-2\.0\d+ 2\.39/.test(d); };
    const arrows = [], dots = [], nodes = [];

    for (const p of svg.querySelectorAll('path')) {
      if (p.closest('defs') || p.closest('[data-motion]')) continue;
      const d = p.getAttribute('d'), fill = p.getAttribute('fill');
      if (fill === 'none') {
        const tips = []; let n = p.nextElementSibling; while (tipOf(n)) { tips.push(n); n = n.nextElementSibling; }
        if (tips.length) {
          const len = p.getTotalLength(), m = to(p), a = at(m, ...Object.values(xy(p.getPointAtLength(0)))), b = at(m, ...Object.values(xy(p.getPointAtLength(len))));
          let head = false, tail = false;
          for (const g of tips) { if (!isHead(g)) continue; const q = at(to(g), 0, 0), da = Math.hypot(q.x - a.x, q.y - a.y), db = Math.hypot(q.x - b.x, q.y - b.y); if (db <= da) head = true; else tail = true; }
          const c = rgb(colour(p));
          if ((head || tail) && c !== MUTE && len * m.a * m.a >= 0) arrows.push({ p, tips, len, m, a, b, head, tail, c, dashed: !!p.closest('[stroke-dasharray]:not([stroke-dasharray="none"])') });
          continue;
        }
      }
      if (/Z(M[^A-Za-z]*)?\s*$/.test(d) && !tipOf(p.closest('g[stroke-dashoffset]')?.parentNode)) {
        // One path can hold several points: each closed piece is read alone.
        const pieces = d.split(/(?=M)/).filter(q => /Z/.test(q)), many = pieces.length > 1 && fill !== 'none';
        for (const q of many ? pieces : [d]) {
          const t = many ? el('path', { d: q }, p.parentNode) : p, b = box(t), w = b.x1 - b.x0, h = b.y1 - b.y0; if (many) t.remove();
          if (w < 9 && h < 9 && Math.abs(w - h) < .6 && w > 1 && fill !== 'none') { const o = { ...b, e: p, dot: true }; dots.push(o); nodes.push(o); }
          else if (w * h < area * .22 && w > 6 && h > 6) nodes.push({ ...b, e: p, big: true });
        }
      }
    }
    for (const g of svg.querySelectorAll('g[stroke="none"][transform^="scale(-1.00375"]')) if (g.querySelector('use')) nodes.push({ ...box(g), e: g, text: true });

    // A text closer to the middle of an arrow than to any arrow end is a label, not a vertex.
    const gap = (n, q) => Math.hypot(Math.max(n.x0 - q.x, 0, q.x - n.x1), Math.max(n.y0 - q.y, 0, q.y - n.y1));
    for (const r of arrows) { const c = r.p.getPointAtLength(r.len / 2); r.mid = at(r.m, c.x, c.y); }
    const isLabel = n => n.text && ((n.x1 - n.x0) * (n.y1 - n.y0) > area * .2 || arrows.some(r => gap(n, r.mid) <= Math.min(...arrows.map(q => Math.min(gap(n, q.a), gap(n, q.b))))));
    for (let i = nodes.length; i--;) if (isLabel(nodes[i])) nodes.splice(i, 1);
    const free = [];

    // A label inside a box is the same vertex as the box.
    const inside = (s, t) => s.x0 >= t.x0 - 1 && s.x1 <= t.x1 + 1 && s.y0 >= t.y0 - 1 && s.y1 <= t.y1 + 1;
    const big = nodes.filter(n => n.big).sort((s, t) => (s.x1 - s.x0) * (s.y1 - s.y0) - (t.x1 - t.x0) * (t.y1 - t.y0));
    const root = n => { if (!n.big) { const b = !n.dot && big.find(t => inside(n, t)); return b || n; } return n; };
    const near = q => { let best = null, d = 11; for (const n of nodes) { const k = gap(n, q) + (n.text ? 3 : 0); if (k < d) { d = k; best = n; } } if (best) return root(best); let f = free.find(n => Math.hypot(n.x0 - q.x, n.y0 - q.y) < 16); if (!f) free.push(f = { x0: q.x, x1: q.x, y0: q.y, y1: q.y, free: true }); return f; };
    for (const r of arrows) { r.s = near(r.head ? r.a : r.b); r.t = near(r.head ? r.b : r.a); }
    // Coordinate axes: straight, black, horizontal or vertical, starting at nothing, with a letter at the tip, or crossing another such line.
    const flat = r => r.c === '#222b29' || r.c === '#14302a' || r.c === INK ? (Math.abs(r.a.x - r.b.x) < .2 ? 'v' : Math.abs(r.a.y - r.b.y) < .2 ? 'h' : '') : '';
    const crosses = (h, v) => v.a.x > Math.min(h.a.x, h.b.x) - 1 && v.a.x < Math.max(h.a.x, h.b.x) - 2 && h.a.y > Math.min(v.a.y, v.b.y) + 2 && h.a.y < Math.max(v.a.y, v.b.y) + 1;
    const axes = new Set(arrows.filter(r => { const k = flat(r); if (!k || (r.head && r.tail)) return false; if (r.s.free && r.t.text && r.t.e.querySelectorAll('use').length < 3) return true; return arrows.some(q => q !== r && flat(q) && flat(q) !== k && (k === 'h' ? crosses(r, q) : crosses(q, r))); }));
    return { arrows: arrows.filter(r => !axes.has(r)), dots, axes: axes.size };
  }
  // A trajectory on the torus: one path made of straight pieces in the order of time, starting at a point.
  function orbits(svg, dots) {
    const inv = svg.getScreenCTM().inverse(), out = [];
    for (const p of svg.querySelectorAll('path[fill="none"]')) {
      const d = p.getAttribute('d'); if (/[HVCSQAZ]/i.test(d) || (d.match(/M/g) || []).length < 3) continue;
      const n = d.match(/-?\d*\.?\d+/g).map(Number), m = inv.multiply(p.getScreenCTM()), seg = [];
      for (let i = 0; i + 3 < n.length; i += 4) seg.push([n[i], n[i + 1], n[i + 2], n[i + 3], Math.hypot(n[i + 2] - n[i], n[i + 3] - n[i + 1])]);
      const x = m.a * n[0] + m.c * n[1] + m.e, y = m.b * n[0] + m.d * n[1] + m.f;
      if (dots.some(q => Math.hypot((q.x0 + q.x1) / 2 - x, (q.y0 + q.y1) / 2 - y) < 1)) out.push({ p, d, m, seg, len: seg.reduce((t, q) => t + q[4], 0) });
    }
    return out;
  }
  const xy = p => ({ x: p.x, y: p.y });
  const rgb = c => { const m = c.match(/\d+/g); return '#' + m.slice(0, 3).map(v => (+v).toString(16).padStart(2, '0')).join(''); };

  // When does each arrow run? Longest-path levels if there is no cycle, a walker on a simple cycle, all together otherwise.
  function plan(arrows) {
    const one = arrows.filter(r => !(r.head && r.tail)), group = new Map(), find = n => { while (group.get(n) !== n) n = group.get(n); return n; };
    for (const r of one) for (const n of [r.s, r.t]) if (!group.has(n)) group.set(n, n);
    for (const r of one) group.set(find(r.s), find(r.t));
    const parts = new Map(); for (const r of one) { const k = find(r.s); parts.has(k) ? parts.get(k).push(r) : parts.set(k, [r]); }
    const out = arrows.filter(r => r.head && r.tail).map(r => ({ list: [{ r, from: 0, to: 1.5 }, { r, from: 0, to: 1.5, back: true }], end: 1.5 }));
    for (const part of parts.values()) {
      const V = [...new Set(part.flatMap(r => [r.s, r.t]))], deg = new Map(V.map(v => [v, 0])), level = new Map(V.map(v => [v, 0])); part.forEach(r => deg.set(r.t, deg.get(r.t) + 1));
      const queue = V.filter(v => !deg.get(v)); let seen = 0;
      while (queue.length) { const v = queue.shift(); seen++; for (const r of part) if (r.s === v) { level.set(r.t, Math.max(level.get(r.t), level.get(v) + 1)); deg.set(r.t, deg.get(r.t) - 1); if (!deg.get(r.t)) queue.push(r.t); } }
      if (seen === V.length) {
        // Sources start as late as possible, so that no arrow waits or crawls.
        for (const v of V) if (!part.some(r => r.t === v)) level.set(v, Math.min(...part.filter(r => r.s === v).map(r => level.get(r.t))) - 1);
        out.push({ list: part.map(r => ({ r, from: level.get(r.s), to: level.get(r.t) })), end: Math.max(...level.values()) });
      } else if (V.every(v => part.filter(r => r.s === v).length === 1) && V.length > 1) {
        const list = []; let r = part[0]; do { list.push({ r, from: list.length, to: list.length + 1 }); r = part.find(q => q.s === r.t); } while (r !== part[0] && list.length < part.length);
        if (list.length === part.length) out.push({ list, end: list.length, loop: true }); else out.push({ list: part.map(q => ({ r: q, from: 0, to: 1.6 })), end: 1.6 });
      } else out.push({ list: part.map(r => ({ r, from: 0, to: 1.6 })), end: 1.6 });
    }
    return out;
  }

  function animate(svg) {
    const { arrows, dots } = read(svg); const flows = orbits(svg, dots); if (!arrows.length && !flows.length) return null;
    const vb = svg.viewBox.baseVal, unit = Math.max(1.5, Math.min(2.5, vb.width / 110)), layer = el('g', { 'data-motion': '', 'aria-hidden': 'true' }, svg);
    const parts = plan(arrows), at = (r, t) => { const p = r.p.getPointAtLength(r.len * Math.max(0, Math.min(1, t))); return { x: r.m.a * p.x + r.m.c * p.y + r.m.e, y: r.m.b * p.x + r.m.d * p.y + r.m.f }; };
    for (const g of parts) for (const i of g.list) { i.set = [.24, .42, 1].map((o, k) => el('circle', { r: unit * [.55, .75, 1][k], fill: i.r.c, opacity: 0, 'data-o': o }, layer)); }
    const rings = [], ring = (n, c, strong) => { if (n.free) return; const round = n.dot || Math.abs((n.x1 - n.x0) - (n.y1 - n.y0)) < 2; const e = el('rect', { fill: 'none', stroke: c, 'stroke-width': strong ? unit * .5 : unit * .3, opacity: 0 }, layer); n.round = round; rings.push({ e, n, t: 0, strong }); };
    flows.forEach(f => { f.c = el('circle', { r: 2.4, fill: '#b3441e', opacity: 0 }, layer); });
    const flow = t => { const span = Math.max(...flows.map(f => f.len)), T = 16, u = t % (T + 3); for (const f of flows) { let left = u < T ? Math.min(f.len, span * u / T) : f.len, d = '', x, y; for (const [a, b, c, e, l] of f.seg) { if (left <= 0 && d) break; const k = Math.min(1, left / l); x = a + (c - a) * k; y = b + (e - b) * k; d += `M${a} ${b}L${x} ${y}`; left -= l; } f.p.setAttribute('d', d); f.c.setAttribute('cx', f.m.a * x + f.m.c * y + f.m.e); f.c.setAttribute('cy', f.m.b * x + f.m.d * y + f.m.f); f.c.setAttribute('opacity', 1); } };
    let clock = 0, last = 0, frame = 0, intro = 0;
    const parked = arrows.map(r => ({ r, o: r.p.getAttribute('style') || '' }));
    const draw = t => { parked.forEach(({ r }, i) => { const k = Math.max(0, Math.min(1, (t - i * Math.min(.16, 1.4 / arrows.length)) / .6)); if (r.dashed) r.p.style.opacity = k; else { r.p.style.strokeDasharray = `${r.len} ${r.len}`; r.p.style.strokeDashoffset = (r.head ? 1 : -1) * r.len * (1 - ease(k)); } r.tips.forEach(g => { g.style.opacity = k > .92 ? 1 : 0; }); }); };
    const clean = () => parked.forEach(({ r, o }) => { r.p.setAttribute('style', o); r.tips.forEach(g => { g.style.opacity = ''; }); });
    const introEnd = .6 + (arrows.length ? Math.min(.16, 1.4 / arrows.length) * arrows.length : -.6);

    function tick(now) {
      frame = requestAnimationFrame(tick); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; step(dt);
    }
    function step(dt) {
      if (intro < introEnd) { intro += dt; draw(intro); if (intro >= introEnd) clean(); return; }
      const before = clock; clock += dt; if (flows.length) flow(clock);
      for (const g of parts) {
        const total = g.end * STEP + (g.loop ? 0 : REST), was = before % total, now = clock % total, hits = new Map();
        for (const i of g.list) {
          const s = i.from * STEP, e = i.to * STEP, k = (now - s) / (e - s), on = k >= 0 && k <= 1;
          i.set.forEach((c, j) => { const q = ease(Math.max(0, Math.min(1, k))) - (2 - j) * unit * 1.5 / Math.max(20, i.r.len); if (!on || q < 0) { c.setAttribute('opacity', 0); return; } const fwd = i.back ? 1 - q : i.r.head ? q : 1 - q, p = at(i.r, fwd); c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); c.setAttribute('opacity', c.dataset.o); });
          if (was < e && (now >= e || now < was)) { const n = i.back ? i.r.s : i.r.t; hits.has(n) ? hits.get(n).push(i.r.c) : hits.set(n, [i.r.c]); }
        }
        for (const [n, c] of hits) ring(n, c.at(-1), c.length > 1);
      }
      for (let j = rings.length; j--;) { const o = rings[j]; o.t += dt / (o.strong ? 1 : .7); if (o.t >= 1) { o.e.remove(); rings.splice(j, 1); continue; } const grow = 1 + (o.strong ? 7 : 4) * ease(o.t), w = o.n.x1 - o.n.x0 + 2 * grow, h = o.n.y1 - o.n.y0 + 2 * grow; for (const [k, v] of [['x', o.n.x0 - grow], ['y', o.n.y0 - grow], ['width', w], ['height', h], ['rx', o.n.round ? Math.max(w, h) / 2 : 3 + grow / 2]]) o.e.setAttribute(k, v); o.e.setAttribute('opacity', (1 - o.t) * .85); }
    }
    return {
      arrows: arrows.length, flows: flows.length, dots: dots.length, step,
      play() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } },
      prime() { if (!clock && !intro) draw(0); },
      pause() { cancelAnimationFrame(frame); frame = 0; },
      reset() { this.pause(); clean(); flows.forEach(f => f.p.setAttribute('d', f.d)); layer.querySelectorAll('circle').forEach(c => c.setAttribute('opacity', 0)); rings.splice(0).forEach(o => o.e.remove()); clock = 0; intro = 0; },
    };
  }
  return { animate, read };
})();


{
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const fig of document.querySelectorAll('figure.diagram')) {
    const svg = fig.querySelector('svg'), box = fig.querySelector('.draw'); if (!svg || !svg.querySelector('path')) continue;
    let m, on = !still, seen = false, bar;
    const near = new IntersectionObserver(e => {
      if (!e.at(-1).isIntersecting) return; near.disconnect();
      try { m = Motion.animate(svg); } catch { m = null; } if (!m) return;
      bar = document.createElement('p'); bar.className = 'motion nomath'; bar.innerHTML = '<button type="button"></button><button type="button">Replay</button>'; box.after(bar);
      const [play, again] = bar.children, sync = () => { play.textContent = on ? 'Pause' : 'Play'; on && seen ? m.play() : m.pause(); };
      play.onclick = () => { on = !on; sync(); }; again.onclick = () => { m.reset(); on = true; sync(); };
      if (on) m.prime(); sync();
      new IntersectionObserver(v => { seen = v.at(-1).isIntersecting; sync(); }, { threshold: .2 }).observe(box);
      addEventListener('beforeprint', () => { m.reset(); on = false; sync(); });
    }, { rootMargin: '400px' });
    near.observe(box);
  }
}
