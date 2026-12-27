# Ait Mohamed Blog

Articles expliqués, problèmes, diagrammes, posters, commentaires sans compte.

En ligne : https://ait-mohamed-blog.github.io/

## Voir le blog sur son ordinateur

`npm install` une fois, puis `npm run preview`, puis ouvrir `public/index.html`.

## Ajouter un texte

```bash
npm run new -- "Titre de l'article"
```

```bash
npm run new -- --problem "Titre du problème"
```

On écrit dans le fichier créé (`posts/` ou `problems/`), en Markdown avec LaTeX entre `$`. On peut aussi créer le fichier directement sur github.com.

- Ce qui précède `<!--more-->` s'affiche sur la page d'accueil.
- `draft: true` empêche la publication. Supprimer la ligne pour publier.
- Pour un article expliqué : `papertitle`, `paper` (numéro arXiv) ou `doi`, `status`, `with` (coauteur) et `order` (rang sur l'accueil).
- Vérifier un texte et ses diagrammes : `node check.mjs posts/fichier.md`.

Blocs disponibles : `plain` (en mots simples), `theorem`, `definition`, `example`, `remark`, `note`, et à déplier : `hint`, `solution`.

    ::: theorem Theorem C
    Énoncé avec $\LaTeX$.
    :::

Un diagramme s'écrit en TikZ ou tikz-cd, avec sa légende sur la première ligne :

    ```tikz Une légende avec $n$.
    \begin{tikzcd} A \arrow[r] & B \end{tikzcd}
    ```

Couleurs prêtes : `leaf`, `rust`, `ochre`, `mute`, et les fonds `tint`, `sand`.

Il est converti en image à la construction et gardé dans `diagrams/`.

## Ajouter un poster

Écrire `posters/src/nom-du-texte.md` (copier un poster existant), avec le même nom que l'article expliqué. Quatre parties : `=== left`, `=== stage` (question et figure), `=== below` (réponse et deux cas), `=== right` (résultats). Puis :

```bash
node poster.mjs nom-du-texte
```

La commande produit la page, le PDF A0 et l'image. La ligne `CHECK` donne la place libre dans chaque colonne : un nombre négatif signale un texte trop long. La page Posters se met à jour seule.

## Relier les articles

`graph.json` contient le graphe de la page Papers : les sommets avec leur position, et les flèches (A vers B quand B cite A).

## Publier

Envoyer les changements sur la branche `main` (ou modifier un fichier directement sur github.com). Le blog se met à jour en une ou deux minutes.

## Activer les commentaires (une fois, environ dix minutes)

Les visiteurs n'ont pas besoin de compte. Les commentaires arrivent dans une feuille Google qui vous appartient.

1. Créer une feuille Google, puis Extensions > Apps Script.
2. Remplacer le contenu par celui de `comments-server/Code.gs`.
3. Déployer > Nouveau déploiement > Application Web. Exécuter en tant que : moi. Accès : tout le monde.
4. Copier l'adresse qui finit par `/exec` dans `site.json`, champ `commentsEndpoint`.

Chaque commentaire vous est envoyé par courriel. Il apparaît sur le blog quand vous écrivez `approved` dans la colonne `status`.
