// npm run new -- "Titre"   crée un article
import fs from 'node:fs';
const title = process.argv.slice(2).join(' ');
if (!title) { console.error('Usage : npm run new -- "Titre"'); process.exit(1); }
const date = new Date().toLocaleDateString('sv');
const slug = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const file = `posts/${date}-${slug}.md`;
if (fs.existsSync(file)) { console.error(file + ' existe déjà.'); process.exit(1); }
fs.writeFileSync(file, `---
title: ${title}
date: ${date}
category: Papers explained
paper: 
tags: 
summary: 
draft: true
---

First paragraph, shown on the home page.

<!--more-->

The rest of the post.
`);
console.log('Créé : ' + file);
