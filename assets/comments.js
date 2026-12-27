// Commentaires sans compte. Mode démo : gardés dans ce navigateur. Mode réel : envoyés au script Google de l'auteur.
(() => {
  const { endpoint, demo, titles } = window.BLOG;
  const KEY = 'blog-maths-demo-comments';
  const h = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const local = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const SAMPLE = { id: 'sample', post: 'curves-radko-surfaces', parent: '', name: 'Sample comment', date: '2026-12-27T12:00:00Z', text: 'This is a sample, written to show how a comment looks. Visitors can use LaTeX: $\\dim H^1 = 1+\\sum_p m_p$.\n\nTry the reply button, or write your own below.' };
  const api = {
    async list(post) {
      if (demo) return [SAMPLE, ...local()].filter(c => c.post === post);
      return (await (await fetch(`${endpoint}?post=${encodeURIComponent(post)}`)).json()).comments;
    },
    async recent() {
      if (demo) return [SAMPLE, ...local()].slice(-8).reverse();
      return (await (await fetch(`${endpoint}?recent=8`)).json()).comments;
    },
    async counts() {
      if (demo) return [SAMPLE, ...local()].reduce((n, c) => ({ ...n, [c.post]: (n[c.post] || 0) + 1 }), {});
      return (await (await fetch(`${endpoint}?counts=1`)).json()).counts;
    },
    async send(c) {
      if (demo) { localStorage.setItem(KEY, JSON.stringify([...local(), { ...c, id: crypto.randomUUID?.() || String(Date.now()), date: new Date().toISOString() }])); return { ok: true, visible: true }; }
      return (await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(c) })).json();
    },
  };

  // Le texte des visiteurs n'est jamais interprété comme du HTML.
  function body(text) {
    const box = h('div', { className: 'text' });
    for (const para of text.split(/\n{2,}/)) {
      const p = h('p');
      para.split(/(https?:\/\/[^\s<>"]*[^\s<>".,;:!?)])/).forEach((s, i) => p.append(i % 2 ? h('a', { href: s, rel: 'ugc nofollow noopener', textContent: s }) : s));
      box.append(p);
    }
    return box;
  }
  function icon(name) {
    let n = 2166136261; for (const c of name) n = Math.imul(n ^ c.codePointAt(0), 16777619) >>> 0;
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 5 5'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'icon');
    s.style.color = `hsl(${n % 360} 45% 42%)`;
    let d = ''; for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) if ((n >> (y * 3 + x)) & 1) { d += `M${x} ${y}h1v1h-1z`; if (x < 2) d += `M${4 - x} ${y}h1v1h-1z`; }
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); p.setAttribute('fill', 'currentColor'); s.append(p);
    return s;
  }
  const typeset = n => window.MathJax?.typesetPromise?.([n]).catch(() => {});
  const when = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  function form(post, parent, done) {
    const uid = 'c' + Math.random().toString(36).slice(2, 8);
    const name = h('input', { id: uid + 'n', maxLength: 60, autocomplete: 'off', placeholder: 'Anonymous' });
    const text = h('textarea', { id: uid + 't', rows: parent ? 4 : 6, maxLength: 5000, required: true });
    const trap = h('input', { name: 'website', tabIndex: -1, autocomplete: 'off', className: 'trap' }); trap.setAttribute('aria-hidden', 'true');
    const preview = h('div', { className: 'preview', hidden: true });
    const status = h('p', { className: 'status' }); status.setAttribute('role', 'status');
    const send = h('button', { type: 'submit', textContent: parent ? 'Post reply' : 'Post comment' });
    let timer; text.oninput = () => { clearTimeout(timer); timer = setTimeout(() => { preview.hidden = !text.value.includes('$'); if (!preview.hidden) { preview.replaceChildren(h('p', { className: 'label', textContent: 'Preview' }), body(text.value)); typeset(preview); } }, 350); };
    const f = h('form', { className: 'comment-form' },
      h('label', { htmlFor: uid + 'n', textContent: 'Name (optional)' }), name,
      h('label', { htmlFor: uid + 't', textContent: parent ? 'Your reply' : 'Your comment' }), text, trap,
      h('p', { className: 'help', textContent: 'No account or email needed. Write formulas between $ signs.' + (demo ? ' Demo: your comment stays in this browser.' : ' Comments appear after the author has read them.') }),
      preview, send, status);
    f.onsubmit = async e => {
      e.preventDefault();
      if (!text.value.trim()) { status.textContent = 'Write something first.'; text.focus(); return; }
      send.disabled = true; status.textContent = 'Sending…';
      try {
        const r = await api.send({ post, parent, name: name.value.trim(), text: text.value.trim(), website: trap.value });
        if (!r.ok) throw new Error(r.error);
        text.value = ''; preview.hidden = true;
        status.textContent = r.visible ? 'Comment posted.' : 'Thank you. Your comment will appear once the author has read it.';
        if (r.visible) done();
      } catch (err) { status.textContent = 'The comment was not sent. Your text is still here, please try again.'; }
      send.disabled = false;
    };
    return f;
  }

  async function thread(section) {
    const post = section.dataset.comments;
    const list = h('div', { className: 'thread' }), title = section.querySelector('h2');
    async function refresh() {
      let all; try { all = await api.list(post); } catch { list.replaceChildren(h('p', { textContent: 'Comments could not be loaded. Reload the page to try again.' })); return; }
      title.textContent = all.length === 1 ? '1 comment' : all.length ? `${all.length} comments` : 'Comments';
      const ids = new Set(all.map(c => c.id));
      const render = (c, depth) => {
        const name = c.name || 'Anonymous', slot = h('div');
        const reply = h('button', { className: 'reply', type: 'button', textContent: 'Reply' });
        reply.onclick = () => { if (slot.firstChild) slot.replaceChildren(); else { slot.append(form(post, c.id, refresh)); slot.querySelector('textarea').focus(); } };
        const item = h('article', { className: 'comment', id: 'comment-' + c.id }, h('header', {}, icon(name), h('b', { textContent: name, className: 'nomath' }), h('time', { dateTime: c.date, textContent: when(c.date) })), body(c.text), reply, slot);
        const kids = all.filter(k => k.parent === c.id);
        if (kids.length) item.append(h('div', { className: depth < 3 ? 'replies' : 'replies flat' }, ...kids.map(k => render(k, depth + 1))));
        return item;
      };
      const roots = all.filter(c => !c.parent || !ids.has(c.parent));
      list.replaceChildren(...(roots.length ? roots.map(c => render(c, 0)) : [h('p', { className: 'empty', textContent: 'No comments yet. Questions, corrections and other solutions are welcome.' })]));
      typeset(list);
    }
    section.append(list, form(post, '', refresh));
    await refresh();
  }

  document.querySelectorAll('[data-comments]').forEach(thread);
  document.querySelectorAll('[data-recent]').forEach(async ul => {
    try {
      const all = (await api.recent()).filter(c => titles[c.post]);
      if (all.length) ul.replaceChildren(...all.map(c => h('li', { className: 'nomath' }, icon(c.name || 'Anonymous'), h('span', {}, (c.name || 'Anonymous') + ' on ', h('a', { href: ul.dataset.root + titles[c.post][1] + '#comments', textContent: titles[c.post][0] })))));
    } catch { ul.replaceChildren(h('li', { textContent: 'Comments could not be loaded.' })); }
  });
  if (document.querySelector('[data-count]')) api.counts().then(n => document.querySelectorAll('[data-count]').forEach(a => {
    const k = n[a.dataset.count]; if (k) a.textContent = k === 1 ? '1 comment' : `${k} comments`;
  })).catch(() => {});
})();
