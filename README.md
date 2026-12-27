# Ait Mohamed Blog

Articles expliqués, diagrammes, discussion et commentaires sans compte.

En ligne : https://ait-mohamed-blog.github.io/

## Voir le blog sur son ordinateur

`npm install` une fois, puis `npm run preview`, puis ouvrir `public/index.html`.

## Ajouter un texte

```bash
npm run new -- "Titre de l'article"
```

On écrit dans le fichier créé dans `posts/`, en Markdown avec LaTeX entre `$`. On peut aussi créer le fichier directement sur github.com.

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

Il est converti en image à la construction et gardé dans `diagrams/`. S'il contient des flèches, il s'anime tout seul (`assets/motion.js`), avec les boutons Pause et Replay.

## Relier les articles

`graph.json` contient le graphe de la page Papers : les sommets avec leur position, et les flèches (A vers B quand B cite A).

## Publier

Envoyer les changements sur la branche `main` (ou modifier un fichier directement sur github.com). Le blog se met à jour en une ou deux minutes.

## Discussion et commentaires

Les visiteurs n'ont pas besoin de compte. Les messages arrivent dans une feuille Google privée, et chacun vous est envoyé par courriel.

- Un message paraît aussitôt, sauf s'il contient un lien (colonne `status` : `pending`, à remplacer par `approved`) ou s'il est privé (`private`).
- Pour retirer un message : bouton « Remove » sur le blog une fois votre lien d'auteur ouvert, ou `hidden` dans la colonne `status`.

Installation, une seule fois :

1. Créer une feuille Google, puis Extensions > Apps Script.
2. Remplacer le contenu par celui de `comments-server/Code.gs`, exécuter `setup` et accepter les autorisations.
3. Déployer > Nouveau déploiement > Application Web. Exécuter en tant que : moi. Accès : tout le monde.
4. Copier l'adresse qui finit par `/exec` dans `site.json`, champ `commentsEndpoint`. La page Discussion apparaît alors dans le menu.
5. Ouvrir une fois le lien d'auteur reçu par courriel.
