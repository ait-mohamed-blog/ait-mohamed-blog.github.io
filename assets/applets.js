// Figures interactives. Dans un texte : ```applet Légende  puis « sphere » ou « qplane » puis ```
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.append(e);
    return e;
  };
  const typeset = node => { if (window.MathJax?.typesetPromise) { MathJax.typesetClear?.([node]); MathJax.typesetPromise([node]).catch(() => {}); } };

  function sphere(host) {
    host.innerHTML = `<div class="stage"><svg viewBox="-125 -118 250 236" role="img" aria-label="A circle on the Poisson sphere and its contacts with the equator"></svg></div>
      <div class="panel"><div class="presets" role="group" aria-label="Examples">
        <button data-v="0,90">Meridian</button><button data-v="45,45">Tangent circle</button><button data-v="62,30">No contact</button><button data-v="90,90">Equator</button></div>
      <label>Latitude of the centre <output></output><input type="range" min="0" max="90" value="0"></label>
      <label>Angular radius <output></output><input type="range" min="5" max="90" value="90"></label>
      <dl aria-live="polite"></dl></div>`;
    const svg = host.querySelector('svg'), [lat, rad] = host.querySelectorAll('input'), outs = host.querySelectorAll('output'), dl = host.querySelector('dl');
    let az = -35; const tilt = 20 * Math.PI / 180, R = 100;
    const project = ([x, y, z]) => {
      const a = az * Math.PI / 180, X = x * Math.sin(a) * -1 + y * Math.cos(a), d = x * Math.cos(a) + y * Math.sin(a);
      return [R * X, -R * (z * Math.cos(tilt) - d * Math.sin(tilt)), d * Math.cos(tilt) + z * Math.sin(tilt)];
    };
    const curve = (f, cls) => {
      const pts = Array.from({ length: 241 }, (_, i) => project(f(i / 240 * 2 * Math.PI)));
      let run = [], front = pts[0][2] >= 0;
      const flush = () => { if (run.length > 1) el('path', { d: 'M' + run.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), class: cls + (front ? '' : ' back') }, svg); };
      for (const p of pts) { if ((p[2] >= 0) !== front) { run.push(p); flush(); run = []; front = !front; } run.push(p); }
      flush();
    };
    function draw() {
      const L = +lat.value, r = +rad.value, a = L * Math.PI / 180, b = r * Math.PI / 180;
      outs[0].textContent = L + '°'; outs[1].textContent = r + '°';
      svg.replaceChildren(); el('circle', { r: R, class: 'ball' }, svg);
      curve(t => [Math.cos(t), Math.sin(t), 0], 'locus');
      const c = [Math.cos(a), 0, Math.sin(a)], u = [-Math.sin(a), 0, Math.cos(a)];
      const equator = L === 90 && r === 90;
      curve(t => [0, 1, 2].map(i => Math.cos(b) * c[i] + Math.sin(b) * (Math.cos(t) * u[i] + Math.sin(t) * (i === 1 ? 1 : 0))), 'curve');
      // Contacts : x cos(L) = cos(r) sur l'équateur.
      const type = equator ? 'equal' : r === L ? 'tangent' : r > L ? 'cross' : 'none';
      if (type === 'tangent' || type === 'cross') {
        const x = type === 'tangent' ? 1 : Math.cos(b) / Math.cos(a), y = Math.sqrt(Math.max(0, 1 - x * x));
        for (const s of type === 'tangent' ? [0] : [1, -1]) { const p = project([x, s * y, 0]); el('circle', { cx: p[0], cy: p[1], r: 4.5, class: 'contact' + (p[2] < 0 ? ' back' : '') }, svg); }
      }
      const T = {
        none: ['none', '0', '1', 'yes', 'yes'],
        cross: ['two, transverse', '2', '3', 'yes', 'no'],
        tangent: ['one, tangential', '2', '3', 'no', 'no'],
        equal: ['the circle is D', 'not defined', 'infinite', 'no', 'yes'],
      }[type];
      dl.innerHTML = ['Contacts with the equator', 'Total multiplicity', 'Dimension of H¹', 'Higher brackets removable by a tubular neighbourhood', 'Clean shifted self-intersection'].map((k, i) => `<div><dt>${k}</dt><dd>${T[i]}</dd></div>`).join('');
      host.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === `${L},${r}`));
    }
    host.querySelectorAll('button').forEach(b => b.onclick = () => { [lat.value, rad.value] = b.dataset.v.split(','); draw(); });
    lat.oninput = rad.oninput = draw;
    let x0 = null;
    svg.onpointerdown = e => { x0 = e.clientX; svg.setPointerCapture(e.pointerId); };
    svg.onpointermove = e => { if (x0 !== null) { az -= (e.clientX - x0) * .5; x0 = e.clientX; draw(); } };
    svg.onpointerup = svg.onpointercancel = () => { x0 = null; };
    draw();
  }

  function qplane(host) {
    host.innerHTML = `<div class="stage"><svg viewBox="-24 -10 284 284" role="group" aria-label="Monomials of the quantum plane"></svg></div>
      <div class="panel"><label>Order of the root of unity <output></output><input type="range" min="2" max="8" value="3"></label><div class="says" aria-live="polite"></div></div>`;
    const svg = host.querySelector('svg'), input = host.querySelector('input'), out = host.querySelector('output'), says = host.querySelector('.says');
    const N = 12, S = 20; let pick = [3, 6];
    const mono = (a, b) => (a ? `x${a > 1 ? `^{${a}}` : ''}` : '') + (b ? `y${b > 1 ? `^{${b}}` : ''}` : '') || '1';
    const pow = e => e ? `\\zeta${e > 1 ? `^{${e}}` : ''}\\,` : '';
    function draw(focus) {
      const l = +input.value; out.textContent = l; svg.replaceChildren();
      for (let i = 0; i <= N; i += l) { el('path', { d: `M${i * S} 0V${N * S}M0 ${(N - i) * S}H${N * S}`, class: 'lattice' }, svg); }
      for (let a = 0; a <= N; a++) for (let b = 0; b <= N; b++) {
        const central = a % l === 0 && b % l === 0, on = pick[0] === a && pick[1] === b;
        const g = el('g', { class: 'dot' + (central ? ' central' : '') + (on ? ' on' : ''), role: 'button', tabindex: on ? 0 : -1, 'aria-label': `x^${a} y^${b}${central ? ', central' : ''}`, 'aria-pressed': on }, svg);
        el('circle', { cx: a * S, cy: (N - b) * S, r: 9.5, class: 'hit' }, g); el('circle', { cx: a * S, cy: (N - b) * S, r: central ? 5 : 2.6 }, g);
        g.onclick = () => { pick = [a, b]; draw(true); };
        g.onkeydown = e => {
          const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
          if (!d) return; e.preventDefault();
          pick = [Math.min(N, Math.max(0, a + d[0])), Math.min(N, Math.max(0, b + d[1]))]; draw(true);
        };
        if (on && focus) g.focus({ preventScroll: true });
      }
      el('text', { x: N * S + 8, y: N * S + 4 }, svg).textContent = 'x'; el('text', { x: -20, y: 4 }, svg).textContent = 'y';
      const [a, b] = pick, m = mono(a, b), ok = a % l === 0 && b % l === 0;
      says.innerHTML = `<p>$m=${m}$</p><p>$y\\,m=${pow(a % l)}m\\,y$</p><p>$m\\,x=${pow(b % l)}x\\,m$</p><p class="verdict">${ok ? 'This monomial is central.' : 'This monomial is not central.'}</p><p>Centre: $k[x^{${l}},y^{${l}}]$. The algebra has rank $${l * l}$ over it.</p>`;
      typeset(says);
    }
    input.oninput = () => draw(); draw();
  }

  const kinds = { sphere, qplane };
  document.querySelectorAll('[data-applet]').forEach(h => kinds[h.dataset.applet]?.(h));
})();

// Graphe des articles : survoler un sommet éclaire ses flèches.
document.querySelectorAll('.graph [data-node]').forEach(a => {
  const mark = on => a.closest('svg').querySelectorAll('.edge').forEach(e => e.classList.toggle('lit', on && [e.dataset.from, e.dataset.to].includes(a.dataset.node)));
  a.onpointerenter = a.onfocus = () => mark(true); a.onpointerleave = a.onblur = () => mark(false);
});
