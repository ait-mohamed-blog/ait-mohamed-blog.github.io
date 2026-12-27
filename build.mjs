// Construit le blog.   npm run build  -> public/ (sans les brouillons)
//                      npm run preview -> public/ (brouillons compris)
import fs from 'node:fs';
import path from 'node:path';
import { at, site, esc, md } from './lib.mjs';

const DRAFTS = process.argv.includes('--drafts');

/* ---------- Contenu ---------- */
function load(dir, kind) {
  return fs.readdirSync(at(dir)).filter(f => f.endsWith('.md')).map(f => {
    const [, head, body] = fs.readFileSync(at(dir, f), 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) || [];
    if (!head) throw new Error(`${dir}/${f} : il manque l'en-tête entre deux lignes ---`);
    const p = Object.fromEntries(head.split('\n').filter(l => l.includes(':')).map(l => {
      const k = l.indexOf(':'); return [l.slice(0, k).trim(), l.slice(k + 1).trim()];
    }));
    for (const need of ['title', 'date']) if (!p[need]) throw new Error(`${dir}/${f} : champ « ${need} » manquant`);
    p.slug = f.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '');
    p.kind = kind; p.dir = dir; p.href = `${dir}/${p.slug}.html`;
    p.tags = (p.tags || '').split(',').map(s => s.trim()).filter(Boolean);
    p.draft = p.draft === 'true';
    const cut = body.indexOf('<!--more-->');
    p.intro = md.render(cut < 0 ? body : body.slice(0, cut));
    p.more = cut >= 0;
    p.html = md.render(body.replace('<!--more-->', ''));
    p.titleHtml = md.renderInline(p.title);
    return p;
  }).filter(p => DRAFTS || !p.draft).sort((a, b) => b.date.localeCompare(a.date) || (a.order || 99) - (b.order || 99));
}
const posts = load('posts', 'post');
const problems = load('problems', 'problem').sort((a, b) => a.number - b.number);
// Un poster par fichier posters/src/<slug>.md, dans l'ordre des articles.
const posters = fs.readdirSync(at('posters', 'src')).filter(f => f.endsWith('.md')).map(f => {
  const slug = f.slice(0, -3), head = fs.readFileSync(at('posters', 'src', f), 'utf8').split('\n---')[0], get = k => (head.match(new RegExp(`^${k}: (.*)$`, 'm')) || [])[1] || '';
  return { slug, title: get('title'), authors: get('authors').split(';').map(a => a.split('|')[0].trim()).join(' and '), order: posts.find(p => p.slug === slug)?.order || 99 };
}).sort((a, b) => a.order - b.order);
const posterOf = p => posters.find(x => x.slug === p.slug);
const papers = posts.filter(p => p.papertitle), essays = posts.filter(p => !p.papertitle);
const everything = [...posts, ...problems];
const niceDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/* ---------- Gabarits ---------- */
const OPEN = Boolean(site.commentsEndpoint);
const FONTS = 'family=Alegreya:ital,wght@0,400;0,600;1,400&family=Alegreya+Sans:wght@400;500;700';
const nav = (root, here) => [['index.html', 'Home', 'home'], ['papers.html', 'Papers', 'papers'], ['problems.html', 'Problems', 'problems'], ['posters.html', 'Posters', 'posters'], ['feed.xml', 'RSS', 'rss']]
  .map(([h, l, k]) => `<a href="${root}${h}"${k === here ? ' aria-current="page"' : ''}>${l}</a>`).join('');
const header = (root, here) => `
<header class="board"><div class="in"><p class="title"><a href="${root}index.html">${esc(site.title)}</a></p><nav aria-label="Blog">${nav(root, here)}</nav></div>${here === 'home' ? MAP(root) : ''}</header>`;

// L'accueil en diagramme : chaque sommet est un sujet, chaque flèche un texte.
const link = slug => everything.find(p => p.slug === slug)?.href;
const MAP = root => {
  const A = (cls, slug, text) => link(slug) ? `<a class="${cls}" href="${root}${link(slug)}">${text}</a>` : `<span class="${cls}">${text}</span>`;
  return `<div class="map" role="navigation" aria-label="Map of the subject">
  <svg viewBox="0 0 1000 330" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M1 1 9 5 1 9" fill="none" stroke="currentColor" stroke-width="1.4"/></marker></defs>
  <g fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#tip)"><path d="M345 48H655"/><path d="M820 92V238"/><path d="M655 282H345"/><path d="M180 238V92"/></g></svg>
  ${A('v nw', 'group-graded-ore', 'Noncommutative<br>algebras')}${A('v ne', 'decorated-quiver-varieties', 'Poisson<br>manifolds')}
  ${A('v sw', 'what-is-shifted', '0-shifted<br>Poisson')}${A('v se', 'one-shifted-coisotropics', '1-shifted<br>symplectic stacks')}
  ${A('a n', 'section-ideals-ore', 'semiclassical limit')}${A('a e', 'one-shifted-coisotropics', 'integration')}
  ${A('a s', 'curves-radko-surfaces', 'intersect Lagrangians')}${A('a w', 'one-shifted-coisotropics', 'quantization')}</div>`;
};

// Le graphe des articles (graph.json) : une flèche A -> B signifie que B cite et utilise A.
function graph(root) {
  const g = JSON.parse(fs.readFileSync(at('graph.json'), 'utf8')), W = 168, H = 74;
  const N = Object.fromEntries(g.nodes.map(n => [n.slug, n]));
  const edge = (p, q) => { const dx = q.x - p.x, dy = q.y - p.y, k = Math.min((W / 2 + 7) / Math.abs(dx || 1e-9), (H / 2 + 7) / Math.abs(dy || 1e-9)); return [p.x + dx * k, p.y + dy * k, q.x - dx * k, q.y - dy * k]; };
  const path = ([a, b], cls) => { const [x1, y1, x2, y2] = edge(N[a], N[b]); return `<path class="${cls}" data-from="${a}" data-to="${b}" d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`; };
  return `<div class="graph"><svg viewBox="0 0 ${g.width} ${g.height}" role="group" aria-label="Graph of the papers"><defs><marker id="gt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1 9 5 1 9" fill="none" stroke="context-stroke" stroke-width="1.6"/></marker></defs>
${g.edges.map(e => path(e, 'edge')).join('')}${g.themes.map(e => path(e, 'edge theme')).join('')}
${g.labels.map(l => `<text class="region" x="${l.x}" y="${l.y}">${esc(l.text)}</text>`).join('')}
${g.nodes.map(n => { const body = `<rect x="${n.x - W / 2}" y="${n.y - H / 2}" width="${W}" height="${H}" rx="3"/>${n.lines.map((t, i) => `<text x="${n.x}" y="${n.y + 6 + (i - (n.lines.length - 1) / 2) * 21}">${esc(t)}</text>`).join('')}`; return link(n.slug) ? `<a class="node" data-node="${n.slug}" href="${root}${link(n.slug)}">${body}</a>` : `<g class="node">${body}</g>`; }).join('')}</svg></div>`;
}

const meta = (p, root) => `<p class="meta"><time datetime="${p.date}">${niceDate(p.date)}</time><span class="cat">${esc(p.kind === 'problem' ? `Problem, ${p.level}` : p.category || 'Notes')}</span>${OPEN ? `<a class="count" data-count="${p.slug}" href="${root}${p.href}#comments">Comments</a>` : ''}</p>`;
const source = p => p.doi ? `<a href="https://doi.org/${p.doi}">doi:${p.doi}</a>` : `<a href="https://arxiv.org/abs/${p.paper}">arXiv:${p.paper}</a>`;
const teaser = (p, root) => `<article class="teaser"><h2><a href="${root}${p.href}">${p.kind === 'problem' ? `Problem ${p.number}. ` : ''}${p.titleHtml}</a></h2>${meta(p, root)}<div class="prose">${root ? p.intro : p.intro.replaceAll('href="../', 'href="')}</div>${p.more ? `<p class="readmore"><a href="${root}${p.href}">${p.kind === 'problem' ? 'Hints, solution and discussion' : 'Read the rest of this post'}</a></p>` : ''}</article>`;
const line = (p, root) => `<li><div><a class="t" href="${root}${p.href}">${p.kind === 'problem' ? `Problem ${p.number}. ` : ''}${p.titleHtml}</a><p>${md.renderInline(p.summary || '')}</p></div></li>`;
const paperLine = p => `<li><div><a class="t" href="${p.href}">${p.titleHtml}</a><p>${md.renderInline(p.summary || '')}</p><p class="ref">On <i>${esc(p.papertitle)}</i>${p.with ? `, with ${esc(p.with)}` : ''}. ${p.status ? esc(p.status) + ', ' : ''}${source(p)}</p></div></li>`;

function shell({ root, here, title, summary, main }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title.replace(/\$/g, ''))}</title>
<meta name="description" content="${esc((summary || site.tagline).replace(/\$/g, ''))}">
<link rel="alternate" type="application/rss+xml" title="${esc(site.title)}" href="${root}feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${FONTS}&display=swap">
<link rel="stylesheet" href="${root}assets/base.css"><link rel="stylesheet" href="${root}assets/tableau.css">
<script>window.BLOG=${JSON.stringify({ endpoint: site.commentsEndpoint, demo: false, titles: Object.fromEntries(everything.map(p => [p.slug, [p.title.replace(/\$/g, ''), p.href]])) }).replace(/</g, '\\u003c')};
window.MathJax={loader:{load:['ui/safe']},tex:{inlineMath:[['$','$']],displayMath:[['$$','$$']],macros:{g:'\\\\mathfrak{g}',R:'\\\\mathbb{R}',Z:'\\\\mathbb{Z}'}},options:{ignoreHtmlClass:'nomath'}};</script>
<script src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-chtml.js" async></script>
<script src="${root}assets/applets.js" defer></script><script src="${root}assets/comments.js" defer></script>
</head>
<body class="${here}">
<a class="skip" href="#main">Skip to content</a>${header(root, here)}
<div class="layout"><main id="main">${main}</main></div>
<footer><p><a href="${site.home}">Main website</a></p></footer>
</body></html>`;
}

function article(p) {
  const root = '../';
  const paper = p.papertitle ? `<p class="paper">On the paper <i>${esc(p.papertitle)}</i>${p.with ? `, with ${esc(p.with)}` : ''}. ${p.status ? esc(p.status) + ', ' : ''}${source(p)}${posterOf(p) ? `. <a href="${root}posters/${p.slug}.html">Poster</a>` : ''}</p>` : '';
  const draft = p.draft ? '<p class="draft">Draft. The author still has to check this text before it is published.</p>' : '';
  const i = papers.indexOf(p), next = i >= 0 ? papers[i + 1] : null;
  return shell({ root, here: p.kind === 'problem' ? 'problems' : 'posts', title: `${p.title} | ${site.title}`, summary: p.summary, main: `
<article class="post"><h1>${p.kind === 'problem' ? `Problem ${p.number}. ` : ''}${p.titleHtml}</h1>${meta(p, root)}${paper}${draft}<div class="prose">${p.html}</div>
${p.tags.length ? `<p class="tags">${p.tags.map(esc).join(', ')}</p>` : ''}${next ? `<p class="next">Next paper: <a href="${root}${next.href}">${next.titleHtml}</a></p>` : ''}</article>
<section id="comments"${OPEN ? ` data-comments="${p.slug}"` : ''}><h2>Comments</h2>${OPEN ? '<noscript>Comments need JavaScript.</noscript>' : '<p class="empty">Comments will open soon. No account will be needed.</p>'}</section>` });
}

const list = a => `<ul class="list">${a.map(p => line(p, '')).join('')}</ul>`;
const home = () => `<div class="cols"><section><h2>Papers explained</h2>${list(papers)}</section><section><h2>Background</h2>${list(essays)}<h2>Problems</h2>${list(problems)}${posters.length ? `<h2>Posters</h2><div class="posters mini">${posters.slice(0, 4).map(p => `<a href="posters/${p.slug}.html"><img src="posters/${p.slug}.png" alt="Poster: ${esc(p.title)}" width="1200" height="849"></a>`).join('')}</div><p><a href="posters.html">All ${posters.length} posters</a></p>` : ''}</section></div>`;

function build(out) {
  fs.rmSync(out, { recursive: true, force: true });
  for (const d of ['posts', 'problems', 'posters', 'assets']) fs.mkdirSync(path.join(out, d), { recursive: true });
  const canonical = f => site.url + (f === 'index.html' ? '' : f);
  const write = (f, s) => fs.writeFileSync(path.join(out, f), f.endsWith('.html') ? s.replace('</title>', `</title>\n<link rel="canonical" href="${canonical(f)}">`) : s);
  for (const f of ['base.css', 'tableau.css', 'applets.js', 'comments.js']) fs.copyFileSync(at('assets', f), path.join(out, 'assets', f));
  for (const f of posters.flatMap(p => ['html', 'pdf', 'png'].map(e => `${p.slug}.${e}`))) fs.copyFileSync(at('posters', f), path.join(out, 'posters', f));
  write('index.html', shell({ root: '', here: 'home', title: site.title, main: home() }));
  write('papers.html', shell({ root: '', here: 'papers', title: `Papers | ${site.title}`, main: `<h1>How the papers are connected</h1><p class="lead">An arrow from one paper to another means that the second cites the first. The dashed line marks a shared subject: logarithmic Poisson structures appear on both sides. Select a paper to read about it.</p>${graph('')}<ul class="list papers">${papers.map(paperLine).join('')}</ul>` }));
  write('problems.html', shell({ root: '', here: 'problems', title: `Problems | ${site.title}`, main: `<h1>Problems</h1><p class="lead">Each problem comes with hints and a solution to unfold.${OPEN ? ' Post your own solution: no account is needed.' : ''}</p>${problems.map(p => teaser(p, '')).join('')}` }));
  write('posters.html', shell({ root: '', here: 'posters', title: `Posters | ${site.title}`, main: `<h1>Posters</h1><p class="lead">One page per paper. Read the centre first: a question, one picture, and the answer. The columns give the setting and the theorems. Every poster is printable in A0.</p><div class="posters">${posters.map(p => `<figure><a href="posters/${p.slug}.html"><img src="posters/${p.slug}.png" alt="Poster: ${esc(p.title)}" width="1200" height="849" loading="lazy"></a><figcaption><b>${esc(p.title)}</b><br>${esc(p.authors)}<br><a href="posters/${p.slug}.pdf">PDF</a>${link(p.slug) ? `, <a href="${link(p.slug)}">explanation</a>` : ''}</figcaption></figure>`).join('')}</div>` }));
  for (const p of everything) write(p.href, article(p));
  write('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(site.title)}</title><link>${site.url}</link><description>${esc(site.tagline)}</description>${everything.map(p => `<item><title>${esc(p.title)}</title><link>${site.url}${p.href}</link><guid>${site.url}${p.href}</guid><pubDate>${new Date(p.date + 'T12:00:00Z').toUTCString()}</pubDate><description>${esc(p.summary || '')}</description></item>`).join('')}</channel></rss>`);
  // Plan du site pour les moteurs de recherche : pages, articles, problèmes et posters.
  const latest = everything.map(p => p.date).sort().at(-1);
  const pages = [...['index.html', 'papers.html', 'problems.html', 'posters.html'].map(f => [f, latest]), ...everything.map(p => [p.href, p.date]), ...posters.map(p => [`posters/${p.slug}.html`, posts.find(q => q.slug === p.slug)?.date || latest])];
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([f, d]) => `<url><loc>${esc(canonical(f))}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}sitemap.xml\n`);
  if (site.googleVerification) fs.writeFileSync(path.join(out, `${site.googleVerification}.html`), `google-site-verification: ${site.googleVerification}.html\n`);
  write('.nojekyll', '');
  // Liens internes : signaler ceux qui ne mènent nulle part (souvent un texte encore en brouillon).
  for (const f of fs.readdirSync(out, { recursive: true }).filter(f => f.endsWith('.html')))
    for (const [, url] of fs.readFileSync(path.join(out, f), 'utf8').matchAll(/(?:href|src)="(?![a-z]+:|#)([^"#?]+)/g))
      if (!fs.existsSync(path.join(out, path.dirname(f), url))) console.warn(`Lien cassé dans ${f} : ${url}`);
}

if (!posts.length) { console.error('Il faut au moins un article sans « draft: true » pour publier.'); process.exit(1); }
build(at('public'));
console.log(`Blog : ${posts.length} articles, ${problems.length} problèmes -> public/`);
