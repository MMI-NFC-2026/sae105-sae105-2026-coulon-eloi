# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

# Notes de projet

## La maquette
- J'ai relevé la charte dans les deux templates fournis (accueil et fiche) et décliné les cinq wireframes avec les variables (couleurs, espaces, rayons) et les styles de texte.
- J'ai conçu la page 404 avec un formulaire de recherche, et l'état « menu ouvert ».
- Demandes du client : j'ai ajouté les « coups de cœur » sur La librairie (ticket n° 2) et un écran « photo en grand » (ticket n° 3).
- Difficulté : garder la maquette à jour avec le site. J'ai reporté les changements (6 cartes sur la page Rencontres, plan d'accès, crédits des mentions légales).

## Le HTML
- J'ai écrit les 7 pages avec les textes de CONTENU.md, plus la 404.
- J'ai suivi la structure d'un exemple (header__logo, header__bouton, carrousel__liste, carte__contenu…) et nommé les classes en BEM.
- J'ai refusé les span quand ce n'était pas utile et utilisé des div, pour rester sur ce qu'on a vu en cours.
- Les images sont exportées en WebP à la bonne taille dans medias/.

## Le CSS
- Une feuille en parties, comme au TP 4 : polices et variables, bases, composants, pages.
- Les variables reprennent les noms de la maquette Figma.
- J'ai demandé de raccourcir le CSS (regrouper les règles répétées) sans changer le rendu.

## Le défi de ma charte
- Bichromie : conteneur de la couleur claire, photo en grayscale(1) avec mix-blend-mode: multiply, calque ::after de la couleur foncée en lighten.
- Piège : le calque ::after bloquait le clic sur les photos de la galerie. Je l'ai réglé avec pointer-events: none.
- Le plan d'accès reste en couleurs normales pour que les rues restent lisibles.

## L'accessibilité
- Menu : bouton avec aria-expanded, aria-controls et aria-label, page courante avec aria-current, soulignée et en couleur.
- Focus visible au clavier, cibles tactiles de 48 px, texte alternatif sur les images, alt="" sur les icônes décoratives.
- Formulaire : un label par champ, aides reliées avec aria-describedby.
- Limite : la lightbox s'ouvre au toucher ou au clic, pas au clavier (comme au TP 5).
- Vidéo : pas de sous-titres, c'est un choix. [À compléter : pourquoi, par exemple vidéo sans paroles.]

## Le poids des pages
- Photos en WebP : les pages font entre 100 et 200 Ko.
- Difficulté : la vidéo Pexels fait 46 Mo, c'est trop lourd pour un mobile. [À compléter : ce que tu as fait ou ce que tu ferais.]

## Le JavaScript
- Menu (cours R111 CM 6), carrousel (TP 3) et lightbox avec précédent, suivant, fermer et légende (TP 5 + ticket n° 3).
- Chaque interaction a en commentaire l'adresse de la page où on la voit.
- Difficulté : en ajoutant les commentaires, j'ai supprimé par erreur la ligne const carrousel, ce qui bloquait le carrousel et la lightbox. J'ai trouvé l'erreur dans la console et je l'ai corrigée.

## L'IA
J'ai utilisé Claude (Anthropic). Le code venu de l'IA porte en commentaire le modèle et le prompt.

| Ce que j'ai demandé (mes vrais prompts) | Ce que j'ai retenu | Ce que j'ai vérifié moi-même |
