// Fabrique les posters A0 :  node poster.mjs [nom ...]
// posters/src/nom.md  ->  posters/nom.html, posters/nom.pdf, posters/nom.png
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import container from 'markdown-it-container';
import { at, md, esc, tikz } from './lib.mjs';

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const COLOURS = String.raw`\definecolor{ochre}{HTML}{F0C987}\definecolor{leaf}{HTML}{0F6A55}\definecolor{rust}{HTML}{B3441E}\definecolor{board}{HTML}{1B3A33}\definecolor{dust}{HTML}{B5CBC1}` + '\n';

// ```tikz 40   : diagramme large de 40 rem (1 rem = 1 cm sur le poster)
md.renderer.rules.fence = (t, i) => {
  const [lang, width] = t[i].info.trim().split(/\s+/);
  if (lang !== 'tikz') return t[i].content;
  return `<div class="fig" style="width:${width || 30}rem">${tikz(COLOURS + t[i].content.trim()).replace(/ style='width:\d+px'/, '')}</div>\n`;
};
for (const name of ['result', 'yes', 'no', 'answer', 'pair', 'question'])
  md.use(container, name, { render: (t, i) => {
    if (t[i].nesting < 0) return '</div>\n';
    const label = t[i].info.trim().slice(name.length).trim();
    return `<div class="${name}">${label ? `<h3>${md.renderInline(label)}</h3>` : ''}\n`;
  } });

const CSS = `
@page{size:1189mm 841mm;margin:0}
*{box-sizing:border-box}html{font-size:calc(100vw/118.9)}
body{margin:0;background:#fff;color:#222b29;font:1.56rem/1.36 Alegreya,Georgia,serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.p{contain:strict;width:118.9rem;height:84.1rem;display:grid;grid-template:auto minmax(0,1fr) auto/minmax(0,1fr);overflow:hidden}
header{background:#1b3a33;color:#f1f5ee;padding:1.9rem 3.6rem 1.8rem;display:flex;justify-content:space-between;gap:4rem;align-items:end}
h1{font:600 4.5rem/1.06 Alegreya,Georgia,serif;margin:0;max-width:82rem;text-wrap:balance}
header p{margin:0;font:500 1.95rem/1.35 "Alegreya Sans",Arial,sans-serif;text-align:right;white-space:nowrap}header p span{color:#b5cbc1;font-weight:400}
.b{display:grid;grid-template-columns:31rem minmax(0,1fr) 34.5rem;min-height:0;grid-template-rows:minmax(0,1fr)}
.l{padding:2rem 2.4rem 0 3.6rem}.r{padding:2rem 3.6rem 0 2.4rem}.c{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;height:100%;min-height:0;overflow:hidden}
.stage{margin-top:-.2rem;min-height:0;background:#1b3a33;color:#f1f5ee;padding:.4rem 2rem 1.4rem;text-align:center;display:flex;flex-direction:column;justify-content:space-evenly;align-items:center}
.below{padding:1.2rem 0 0}
h2{font:600 2.3rem/1.15 Alegreya,Georgia,serif;color:#0f6a55;margin:0 0 .7rem}p{margin:0 0 .75rem}*+h2{margin-top:1.7rem!important}
ul,ol{margin:0 0 .9rem;padding-left:1.7rem}li{margin-bottom:.35rem}strong{font-weight:600}
.question{font:600 2.9rem/1.18 Alegreya,Georgia,serif;text-wrap:balance;max-width:50rem}.question p{margin:0}.stage p{margin:0;max-width:48rem;text-wrap:balance}
.stage em{color:#f0c987}.stage .math{color:#f0c987;font-size:1.9rem}
.fig{margin:.4rem auto;max-width:100%}.fig svg{display:block;width:100%;height:auto}
.result{background:#eef4f1;border-radius:.4rem;padding:.95rem 1.4rem .3rem;margin-bottom:1rem;font-size:1.52rem;line-height:1.33}
h3{font:700 1.6rem/1.2 "Alegreya Sans",Arial,sans-serif;margin:0 0 .35rem;color:#14302a}
.answer{background:#0f6a55;color:#fff;border-radius:.4rem;padding:.8rem 1.6rem;text-align:center;font:600 1.95rem/1.28 Alegreya,Georgia,serif;margin-bottom:1rem;text-wrap:balance}.answer p{margin:0}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:1.1rem}.yes,.no{border-radius:.4rem;padding:.85rem 1.3rem .25rem;font-size:1.5rem;line-height:1.33}.yes{background:#eef4f1}.no{background:#fbeee4}.no h3{color:#8f3414}
table{border-collapse:collapse;width:100%;font-size:1.5rem;margin-bottom:.8rem}th,td{border-top:1px solid #cfd8d5;padding:.35rem .4rem;text-align:left}thead th{border:0}
footer{margin:1.1rem 3.6rem 0;padding:.7rem 0 1.1rem;font:400 1.4rem/1.3 "Alegreya Sans",Arial,sans-serif;display:flex;justify-content:space-between;border-top:1px solid #cfd8d5;color:#586662}
mjx-container{font-size:100%!important}mjx-container[display="true"]{margin:.5em 0!important}`;

// Une formule ne se sépare pas de la ponctuation qui la suit.
const glue = h => h.replace(/(?<![$\\])\$(?!\$)([^$]+)\$([.,;:?!)]+)/g, '<span style="white-space:nowrap">$$$1$$$2</span>');

function make(name) {
  const [, head, body] = fs.readFileSync(at('posters', 'src', name + '.md'), 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const m = Object.fromEntries(head.split('\n').map(l => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]));
  const part = Object.fromEntries(body.split(/^=== /m).slice(1).map(s => [s.slice(0, s.indexOf('\n')).trim(), glue(md.render(s.slice(s.indexOf('\n'))))]));
  const authors = m.authors.split(';').map(a => a.trim().split('|').map(s => s.trim()));
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Poster: ${esc(m.title)}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400;0,600;1,400&family=Alegreya+Sans:wght@400;500;700&display=swap">
<script>window.MathJax={tex:{inlineMath:[['$','$']],macros:{g:'\\\\mathfrak g',R:'\\\\mathbb R',Z:'\\\\mathbb Z'}}}</script>
<script src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-chtml.js" async></script>
<style>${CSS}
</style></head><body><div class="p">
<header><h1>${md.renderInline(m.title)}</h1><p>${authors.map(([n, u]) => `${esc(n)}<br><span>${esc(u)}</span>`).join('<br>')}</p></header>
<div class="b"><div class="l">${part.left}</div><div class="c"><div class="stage">${part.stage}</div><div class="below">${part.below}</div></div><div class="r">${part.right}</div></div>
<footer><span>${esc(m.ref)}</span></footer></div></body></html>
`;
  const check = `<script>addEventListener('load',async()=>{while(!window.MathJax?.startup?.promise)await new Promise(r=>setTimeout(r,50));await MathJax.startup.promise;await document.fonts.ready;
const u=innerWidth/118.9,$=q=>document.querySelector(q).getBoundingClientRect(),end=q=>Math.max(...[...document.querySelectorAll(q)].map(e=>e.getBoundingClientRect().bottom)),foot=$('footer').top,o=[];
for(const[k,q]of[['left','.l>*'],['right','.r>*'],['centre','.below>*']]){const d=(foot-end(q))/u;o.push(k+' '+d.toFixed(1))}
const st=document.querySelector('.stage');o.push('stage '+(($('.stage').height-[...st.children].reduce((a,e)=>a+e.getBoundingClientRect().height,0))/u).toFixed(1));
for(const e of document.querySelectorAll('.l *,.c *,.r *')){const c=e.closest('.l,.stage,.result,.yes,.no,.answer');if(c&&!e.closest('svg')&&e.getBoundingClientRect().right>c.getBoundingClientRect().right+1&&e.tagName!=='BR'){o.push('WIDE '+c.className+': '+e.tagName);break}}
if(document.querySelector('mjx-merror'))o.push('MATH ERROR');document.title='CHECK '+o.join(' | ')})</script>`;
  const file = ext => at('posters', `${name}.${ext}`), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'poster-'));
  fs.writeFileSync(file('html'), html);
  const probe = path.join(tmp, 'probe.html');
  fs.writeFileSync(probe, html.replace('</body>', check + '</body>'));
  const dom = execFileSync(CHROME, ['--headless=new', `--user-data-dir=${tmp}/a`, '--window-size=2378,1682', '--virtual-time-budget=15000', '--dump-dom', 'file://' + probe], { stdio: 'pipe', maxBuffer: 1e9 }).toString();
  execFileSync(CHROME, ['--headless=new', `--user-data-dir=${tmp}/b`, '--virtual-time-budget=15000', '--no-pdf-header-footer', `--print-to-pdf=${file('pdf')}`, 'file://' + file('html')], { stdio: 'pipe' });
  fs.rmSync(tmp, { recursive: true, force: true });
  execFileSync('pdftocairo', ['-png', '-singlefile', '-scale-to-x', '1200', '-scale-to-y', '849', file('pdf'), at('posters', name)]);
  console.log(name.padEnd(40), (dom.match(/<title>(CHECK [^<]*)/) || [, 'no check'])[1]);
}
const names = process.argv.slice(2).map(n => path.basename(n, '.md'));
for (const n of names.length ? names : fs.readdirSync(at('posters', 'src')).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3))) make(n);
