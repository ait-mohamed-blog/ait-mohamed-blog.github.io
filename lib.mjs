// Rendu : Markdown, LaTeX, blocs et diagrammes TikZ.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import MarkdownIt from 'markdown-it';
import container from 'markdown-it-container';

export const HERE = path.dirname(new URL(import.meta.url).pathname);
export const at = (...p) => path.join(HERE, ...p);
export const site = JSON.parse(fs.readFileSync(at('site.json'), 'utf8'));

export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- TikZ -> SVG, mis en cache dans diagrams/ ---------- */
export const PREAMBLE = String.raw`\documentclass[dvisvgm,border=3pt]{standalone}
\usepackage{amsmath,amssymb,tikz,tikz-cd}
\usetikzlibrary{arrows.meta,calc,decorations.markings,positioning}
\definecolor{leaf}{HTML}{0F6A55}\definecolor{rust}{HTML}{B3441E}\definecolor{ochre}{HTML}{C98A1B}
\definecolor{tint}{HTML}{DCEBE5}\definecolor{sand}{HTML}{FBE7D3}\definecolor{mute}{HTML}{8A9994}
\begin{document}
`;
export function tikz(source) {
  const hash = crypto.createHash('sha1').update(PREAMBLE + source).digest('hex').slice(0, 12);
  const file = at('diagrams', hash + '.svg');
  if (!fs.existsSync(file)) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tikz-'));
    fs.writeFileSync(path.join(tmp, 'd.tex'), PREAMBLE + source + '\n\\end{document}\n');
    try {
      execFileSync('latex', ['-interaction=nonstopmode', '-halt-on-error', '-no-shell-escape', 'd.tex'], { cwd: tmp, stdio: 'pipe' });
      execFileSync('dvisvgm', ['--no-fonts', '--exact-bbox', '-o', 'd.svg', 'd.dvi'], { cwd: tmp, stdio: 'pipe' });
    } catch (e) {
      const log = e.stdout ? e.stdout.toString().split('\n').filter(l => /^!|^l\.\d/.test(l)).join('\n') : '';
      throw new Error('Diagramme TikZ non compilé : ' + (log || e.message) + '\n\n' + source);
    }
    let svg = fs.readFileSync(path.join(tmp, 'd.svg'), 'utf8')
      .replace(/<\?xml[^>]*\?>\s*/, '').replace(/<!--[\s\S]*?-->\s*/g, '');
    const [, w] = svg.match(/<svg[^>]*?width='([\d.]+)pt'/) || [];
    svg = svg.replace(/(<svg[^>]*?) width='[\d.]+pt' height='[\d.]+pt'/, `$1 style='width:${(w * 1.9).toFixed(0)}px' fill='currentColor'`)
      .replace(/(id='|href='#|url\(#)/g, `$1${hash}-`)
      .replace(/(stroke|fill)='#000'/g, "$1='currentColor'");
    fs.writeFileSync(file, svg);
    fs.rmSync(tmp, { recursive: true });
  }
  return fs.readFileSync(file, 'utf8');
}

/* ---------- Markdown + LaTeX + blocs ---------- */
export const md = new MarkdownIt({ html: true, typographer: true });
md.block.ruler.before('fence', 'mathblock', (state, start, end, silent) => {
  const line = n => state.src.slice(state.bMarks[n] + state.tShift[n], state.eMarks[n]);
  if (!line(start).startsWith('$$')) return false;
  let n = start;
  if (!(line(n).length > 3 && line(n).trimEnd().endsWith('$$'))) {
    do { n++; } while (n < end && !line(n).trimEnd().endsWith('$$'));
    if (n >= end) return false;
  }
  if (silent) return true;
  const t = state.push('math', '', 0);
  t.content = state.getLines(start, n + 1, state.blkIndent, false).trim();
  t.block = true;
  state.line = n + 1;
  return true;
}, { alt: ['paragraph', 'list', 'blockquote'] });
md.inline.ruler.before('escape', 'mathinline', (state, silent) => {
  if (state.src[state.pos] !== '$') return false;
  const d = state.src.startsWith('$$', state.pos) ? '$$' : '$';
  const stop = state.src.indexOf(d, state.pos + d.length);
  if (stop < 0) return false;
  if (!silent) state.push('math', '', 0).content = state.src.slice(state.pos, stop + d.length);
  state.pos = stop + d.length;
  return true;
});
md.renderer.rules.math = (t, i) => t[i].block ? `<div class="math">${esc(t[i].content)}</div>\n` : esc(t[i].content);
md.renderer.rules.fence = (t, i) => {
  const [, lang = '', info = ''] = t[i].info.trim().match(/^(\S*)\s*([\s\S]*)$/) || [];
  const cap = info ? `<figcaption>${md.renderInline(info)}</figcaption>` : '';
  if (lang === 'tikz') { const svg = tikz(t[i].content.trim()), w = (svg.match(/style='width:(\d+)px/) || [])[1] || 0;
    return `<figure class="diagram"><div class="draw" style="--w:${w}px">${svg}</div>${cap}</figure>\n`; }
  if (lang === 'applet') return `<figure class="applet"><div data-applet="${esc(t[i].content.trim())}"></div>${cap}</figure>\n`;
  return `<pre><code>${esc(t[i].content)}</code></pre>\n`;
};
md.renderer.rules.table_open = () => '<div class="table"><table>\n';
md.renderer.rules.table_close = () => '</table></div>\n';
for (const name of ['plain', 'theorem', 'definition', 'example', 'remark', 'note'])
  md.use(container, name, { render: (t, i) => {
    if (t[i].nesting < 0) return '</div>\n';
    const label = t[i].info.trim().slice(name.length).trim() || (name === 'note' ? '' : name === 'plain' ? 'In plain words' : name[0].toUpperCase() + name.slice(1));
    return `<div class="block ${name}">${label ? `<p class="label">${md.renderInline(label)}</p>` : ''}\n`;
  } });
for (const name of ['hint', 'solution'])
  md.use(container, name, { render: (t, i) => {
    if (t[i].nesting < 0) return '</div></details>\n';
    return `<details class="${name}"><summary>${md.renderInline(t[i].info.trim().slice(name.length).trim() || (name === 'hint' ? 'Hint' : 'Solution'))}</summary><div>\n`;
  } });

