// node check.mjs posts/fichier.md [dossier]  : compile les diagrammes d'un texte et en écrit un aperçu PNG.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { md, PREAMBLE } from './lib.mjs';
const [file, out] = process.argv.slice(2), src = fs.readFileSync(file, 'utf8');
md.render(src.replace(/^---[\s\S]*?\n---\n/, ''));
const words = src.replace(/```[\s\S]*?```/g, '').split(/\s+/).length;
const all = [...src.matchAll(/^```tikz[^\n]*\n([\s\S]*?)^```/gm)].map(m => m[1]);
if ((src.replace(/\\\$/g, '').match(/\$/g) || []).length % 2) console.warn('Attention : nombre impair de signes $.');
if (out) { fs.mkdirSync(out, { recursive: true }); all.forEach((t, i) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'chk-'));
  fs.writeFileSync(path.join(tmp, 'd.tex'), PREAMBLE.replace('dvisvgm,', '') + t + '\n\\end{document}\n');
  execFileSync('pdflatex', ['-interaction=nonstopmode', 'd.tex'], { cwd: tmp, stdio: 'pipe' });
  execFileSync('pdftocairo', ['-png', '-singlefile', '-r', '130', 'd.pdf', path.resolve(out, `${path.basename(file, '.md')}-${i + 1}`)], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true }); }); }
console.log(`${file} : ${words} mots, ${all.length} diagrammes, compilation correcte.`);
