// npm run new -- "Titre"            crée un article
// npm run new -- --problem "Titre"  crée un problème
import fs from 'node:fs';
const args = process.argv.slice(2), problem = args.includes('--problem');
const title = args.filter(a => a !== '--problem').join(' ');
if (!title) { console.error('Usage : npm run new -- [--problem] "Titre"'); process.exit(1); }
const date = new Date().toLocaleDateString('sv');
const slug = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const dir = problem ? 'problems' : 'posts', file = `${dir}/${date}-${slug}.md`;
if (fs.existsSync(file)) { console.error(file + ' existe déjà.'); process.exit(1); }
const number = fs.readdirSync('problems').filter(f => f.endsWith('.md')).length + 1;
fs.writeFileSync(file, `---
title: ${title}
date: ${date}
${problem ? `number: ${number}\nlevel: warm-up` : 'category: Papers explained\npaper: '}
tags: 
summary: 
draft: true
---

${problem ? 'Statement of the problem, with $\\LaTeX$.\n\n<!--more-->\n\n::: hint\nA first hint.\n:::\n\n::: solution\nThe solution.\n:::' : 'First paragraph, shown on the home page.\n\n<!--more-->\n\nThe rest of the post.'}
`);
console.log('Créé : ' + file);
