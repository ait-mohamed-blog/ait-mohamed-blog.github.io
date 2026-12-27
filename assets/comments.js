// Discussion et commentaires, sans compte. Les messages sont gardés par le script Google de l'auteur (comments-server/Code.gs).
(() => {
  const { endpoint } = window.BLOG;
  if (!endpoint) return;
  const h = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

  // L'auteur ouvre une fois son lien personnel « #author=clé » : le navigateur retient la clé.
  const KEY = 'blog-author';
  let key = '';
  try { key = localStorage.getItem(KEY) || ''; } catch { /* stockage indisponible */ }
  const given = location.hash.match(/^#author=([a-z0-9]{20,})$/i);
  if (given) { key = given[1]; try { localStorage.setItem(KEY, key); } catch { /* idem */ } history.replaceState(null, '', location.pathname); }

  const get = async q => { const r = await fetch(`${endpoint}?${q}`); if (!r.ok) throw new Error(r.status); return r.json(); };
  const api = {
    list: async post => (await get('post=' + encodeURIComponent(post))).comments,
    counts: async () => (await get('counts=1')).counts,
    send: async c => (await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(key ? { ...c, key } : c) })).json(),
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
  const plural = (n, word) => `${n} ${n === 1 ? word : word.replace(/y$/, 'ie') + 's'}`;

  // start : formulaire complet de la page Discussion (sujet, adresse, message privé).
  function form(post, parent, done, start = false) {
    const uid = 'c' + Math.random().toString(36).slice(2, 8);
    const field = (id, label, input) => [h('label', { htmlFor: input.id = uid + id, textContent: label }), input];
    const topic = h('input', { maxLength: 140, autocomplete: 'off', className: 'topic-field', required: start });
    const name = h('input', { maxLength: 60, autocomplete: 'name', placeholder: 'Anonymous' });
    const email = h('input', { type: 'email', maxLength: 120, autocomplete: 'email' });
    const text = h('textarea', { rows: parent ? 4 : 6, maxLength: 5000, required: true });
    const hidden = h('input', { type: 'checkbox', id: uid + 'p' });
    const trap = h('input', { name: 'website', tabIndex: -1, autocomplete: 'off', className: 'trap' }); trap.setAttribute('aria-hidden', 'true');
    const preview = h('div', { className: 'preview', hidden: true });
    const status = h('p', { className: 'status' }); status.setAttribute('role', 'status');
    const label = () => start ? (hidden.checked ? 'Send privately' : 'Post') : parent ? 'Post reply' : 'Post comment';
    const send = h('button', { type: 'submit', textContent: label() });
    hidden.onchange = () => { send.textContent = label(); };
    let timer; text.oninput = () => { clearTimeout(timer); timer = setTimeout(() => { preview.hidden = !text.value.includes('$'); if (!preview.hidden) { preview.replaceChildren(h('p', { className: 'label', textContent: 'Preview' }), body(text.value)); typeset(preview); } }, 350); };
    const f = h('form', { className: 'comment-form' + (start ? ' start' : '') },
      ...(start ? field('s', 'Topic', topic) : []),
      ...field('t', start ? 'Your message' : parent ? 'Your reply' : 'Your comment', text), preview,
      ...(key ? [] : field('n', 'Name (optional)', name)),
      ...(start && !key ? [...field('e', 'Email (optional, never shown, only used to answer you)', email), h('label', { className: 'check' }, hidden, 'Send privately: only the author will read this message')] : []),
      trap, h('p', { className: 'help', textContent: 'No account needed. Write formulas between $ signs. Messages with a link appear after approval.' }), send, status);
    f.onsubmit = async e => {
      e.preventDefault();
      send.disabled = true; status.textContent = 'Sending…';
      try {
        const r = await api.send({ post, parent, topic: topic.value.trim(), name: key ? AUTHOR : name.value.trim(), email: email.value.trim(), text: text.value.trim(), private: hidden.checked, website: trap.value });
        if (!r.ok) throw new Error(r.error);
        text.value = topic.value = ''; preview.hidden = true;
        status.textContent = r.visible ? 'Your message is posted.' : hidden.checked ? 'Your message was sent to the author.' + (email.value ? '' : ' Without an email address, no answer can reach you.') : 'Thank you. Your message will appear after approval.';
        if (r.visible) await done(r.id);
      } catch (err) { status.textContent = err.message === 'too many' ? 'Too many messages at the moment. Your text is still here, please try again in ten minutes.' : 'The message was not sent. Your text is still here, please try again.'; }
      send.disabled = false;
    };
    return f;
  }
  const AUTHOR = window.BLOG.author;

  // Un message et ses réponses.
  function message(c, all, post, refresh, depth = 0) {
    const name = c.name || 'Anonymous', slot = h('div');
    const reply = h('button', { className: 'reply', type: 'button', textContent: 'Reply' });
    reply.onclick = () => { if (slot.firstChild) slot.replaceChildren(); else { slot.append(form(post, c.id, refresh)); slot.querySelector('textarea').focus(); } };
    const actions = h('p', { className: 'actions' }, reply);
    if (key) {
      const hide = h('button', { className: 'reply', type: 'button', textContent: 'Remove' });
      hide.onclick = async () => {
        if (hide.dataset.sure) { hide.disabled = true; const r = await api.send({ action: 'hide', id: c.id }).catch(() => ({})); if (r.ok) refresh(); else { hide.disabled = false; hide.textContent = 'Not removed, try again'; } }
        else { hide.dataset.sure = '1'; hide.textContent = 'Click again to remove'; }
      };
      actions.append(hide);
    }
    const item = h('article', { className: 'comment', id: 'comment-' + c.id }, h('header', {}, icon(name), h('b', { textContent: name, className: 'nomath' }), ...(c.author ? [h('span', { className: 'badge', textContent: 'Author' })] : []), h('time', { dateTime: c.date, textContent: when(c.date) })), body(c.text), actions, slot);
    const kids = all.filter(k => k.parent === c.id);
    if (kids.length) item.append(h('div', { className: depth < 3 ? 'replies' : 'replies flat' }, ...kids.map(k => message(k, all, post, refresh, depth + 1))));
    return item;
  }
  const failed = () => h('p', { textContent: 'The messages could not be loaded. Reload the page to try again.' });
  const roots = all => { const ids = new Set(all.map(c => c.id)); return all.filter(c => !c.parent || !ids.has(c.parent)); };
  function reveal(id) {
    const target = id && document.getElementById('comment-' + id); if (!target) return;
    const box = target.closest('details'); if (box) box.open = true;
    target.scrollIntoView({ block: 'center' });
  }
  const linked = () => (location.hash.match(/^#comment-([a-z0-9-]+)$/) || [])[1];

  // Sous un article.
  async function thread(section) {
    const post = section.dataset.comments, list = h('div', { className: 'thread' }), title = section.querySelector('h2');
    async function refresh(id) {
      let all; try { all = await api.list(post); } catch { list.replaceChildren(failed()); return; }
      title.textContent = all.length ? plural(all.length, 'comment') : 'Comments';
      list.replaceChildren(...(all.length ? roots(all).map(c => message(c, all, post, refresh)) : [h('p', { className: 'empty', textContent: 'No comments yet. Questions and corrections are welcome.' })]));
      await typeset(list); reveal(id);
    }
    section.append(list, form(post, '', refresh));
    await refresh(linked());
  }

  // Page Discussion : un sujet par ligne, le plus récemment actif en premier.
  async function forum(section) {
    const list = h('div', { className: 'topics' }), title = h('h2', { className: 'topics-title', textContent: 'Topics' });
    async function refresh(id) {
      let all; try { all = await api.list('discussion'); } catch { list.replaceChildren(failed()); return; }
      const open = new Set([...list.querySelectorAll('details[open]')].map(d => d.dataset.id));
      const under = c => [c, ...all.filter(k => k.parent === c.id).flatMap(under)];
      const topics = all.filter(c => !c.parent).map(c => { const t = under(c); return { c, n: t.length - 1, last: t.map(x => x.date).sort().at(-1) }; }).sort((a, b) => b.last.localeCompare(a.last));
      list.replaceChildren(...(topics.length ? topics.map(({ c, n, last }) => {
        const d = h('details', { className: 'topic', open: open.has(c.id) }, h('summary', {}, h('h3', { textContent: c.topic || 'Untitled' }), h('p', { className: 'nomath', textContent: `${c.name || 'Anonymous'}, ${when(c.date)}. ${n ? `${plural(n, 'reply')}, last on ${when(last)}` : 'No reply yet'}` })), message(c, all, 'discussion', refresh));
        d.dataset.id = c.id; return d;
      }) : [h('p', { className: 'empty', textContent: 'No topics yet. Yours can be the first.' })]));
      await typeset(list); reveal(id);
    }
    section.append(form('discussion', '', refresh, true), title, list);
    await refresh(linked());
  }

  document.querySelectorAll('[data-comments]').forEach(thread);
  document.querySelectorAll('#discussion').forEach(forum);
  if (document.querySelector('[data-count]')) api.counts().then(n => document.querySelectorAll('[data-count]').forEach(a => {
    const k = n[a.dataset.count]; if (k) a.textContent = plural(k, 'comment');
  })).catch(() => {});
})();
