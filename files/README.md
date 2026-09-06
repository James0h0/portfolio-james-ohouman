# Portfolio — James Ohouman

Site portfolio one-page, HTML/CSS/JS vanilla, sans framework. Disponible en français (racine) et en anglais (`/en`).

## Structure

```
portfolio/
├── index.html                    # page FR (racine)
├── projets-scolaires-stage.html  # page FR : projets scolaires, montages photo, stage
├── case-study-spotify.html       # page FR : étude de cas Spotify Redesign
├── spotify-redesign.html         # prototype interactif Spotify Redesign (autonome, FR/EN mêlés à dessein — voir la note ci-dessous)
├── en/
│   ├── index.html                 # page EN
│   ├── projets-scolaires-stage.html
│   └── case-study-spotify.html
├── style.css                # design system partagé (voir :root)
├── script.js                 # menu mobile, partagé par les deux langues
├── favicon.svg
├── pagemv_fusion.html        # étude de cas ONAD (stage), en FR uniquement
├── assets/
│   ├── images/
│   │   ├── franprix-mockup.jpg          ← placeholder généré
│   │   ├── weather-dashboard.jpg        ← placeholder
│   │   ├── stage-onad.jpg               ← placeholder
│   │   ├── spotify-redesign-mockup.jpg  ← vraie capture du prototype (pas un placeholder)
│   │   └── avatar.jpg                   ← placeholder
│   └── cv-james-ohouman.pdf        ← placeholder
└── README.md
```

Les images et le CV marqués **placeholder** sont à remplacer par les vrais fichiers (mêmes noms, même dossier) avant de publier. `spotify-redesign-mockup.jpg` est une vraie capture d'écran du prototype, pas un placeholder à remplacer.

## Notes de la dernière passe

- **Bug corrigé** : la carte Franprix pointait vers `franprix-logo.jpg` (fichier inexistant, hors de `assets/images/`). Un placeholder `franprix-mockup.jpg` a été généré dans le même style visuel que les trois autres (dégradé + grille de lignes verticales) pour que rien ne casse en attendant la vraie maquette.
- **Liens de projet incomplets** : "Franprix" pointait vers `projects/franprix/index.html` (page jamais créée) et "Weather Dashboard" pointait vers `#`. Plutôt que d'inventer une fausse URL ou une fausse étude de cas, les deux affichent maintenant honnêtement "bientôt disponible" au lieu d'un lien mort. À remplacer par les vrais liens (démo live, repo, étude de cas) dès qu'ils existent.
- **Version anglaise ajoutée** (`/en`) avec un sélecteur de langue FR/EN dans le header. Le contenu est traduit ; `pagemv_fusion.html` (réalisation réelle pour l'ONAD) reste en français uniquement — c'est un contenu institutionnel réel, pas quelque chose à retraduire — et la version EN le signale ("View project (FR)").
- **Design retravaillé** pour sortir de la palette indigo/violet-en-dégradé + bouton pilule + glow flouté par défaut. Nouveau système : fond bleu-nuit, accent laiton unique (`--brass`), IBM Plex Sans/Mono, et un motif de grille/repères d'angle (clin d'œil au style des images placeholder) au lieu de la décoration générique. Tous les tokens sont dans les `:root { }` en haut de `style.css`.
- `pagemv_fusion.html` n'a pas été modifié : c'est une reproduction fidèle d'un vrai livrable de stage (site de l'ONAD, Côte d'Ivoire), donc laissé intact. Deux choses préexistantes à savoir si tu rouvres ce fichier : il référence un `onad-logo.jpg` qui n'est inclus nulle part, et une image dans la carte interactive pointe vers `via.placeholder.com` (service externe, pas garanti disponible).
- **Projet Spotify Redesign ajouté** : nouvelle carte en tête de la grille "Projets" (FR + EN), qui pointe vers `case-study-spotify.html`. Cette page d'étude de cas (design system aux couleurs du portfolio, pas celui du prototype) explique la méthode, deux personae, les quatre problèmes traités et la décision prise pour chacun, et l'alignement avec les blocs de compétences du RNCP41694 (le référentiel derrière des Mastères UX/UI comme celui de l'ECV) — bloc par bloc, y compris une note honnête sur ce qu'un projet solo ne couvre pas (BC04). Le bouton "Ouvrir le prototype interactif" renvoie vers `spotify-redesign.html` : un mini-site autonome (aucune dépendance à `style.css`), avec un bascule Avant/Après qui rejoue en direct les quatre problèmes. L'interface du prototype lui-même est en anglais (délibéré : c'est un concept sur un produit international, l'étude de cas qui l'entoure est bilingue comme le reste du portfolio) — dis-moi si tu préfères que je la traduise aussi.
- **Section "Montages photo" ajoutée** dans `projets-scolaires-stage.html` (FR + EN), avec deux cartes placeholder (`À venir` / `Coming soon`) suivant exactement le même gabarit que Snake/Tic-Tac-Toe. Je n'avais pas les visuels ni les titres réels de ces montages Photoshop, donc plutôt que d'inventer des exercices précis, j'ai laissé une structure honnête à compléter — envoie-moi les images et leurs titres et je remplis les deux cartes (ou j'en ajoute d'autres si besoin).

## Modifier le nom / le contenu

Le texte de chaque langue est dans son propre `index.html`. Les couleurs et les polices sont dans les `:root { }` en haut de `style.css` (partagé par les deux langues — un changement de token s'applique aux deux pages).

## Déploiement sur GitHub Pages

1. Créer un repo GitHub public nommé `portfolio`.
2. Pousser tous les fichiers de ce dossier à la racine du repo (`index.html` doit être à la racine).
3. Aller dans **Settings → Pages**, choisir la branche `main` et le dossier `/ (root)`.
4. Le site sera en ligne à l'adresse : `https://<ton-pseudo-github>.github.io/portfolio`
   La version anglaise sera à `.../portfolio/en/`.

## Local

Ouvre simplement `index.html` dans un navigateur, ou lance un petit serveur local :

```
python3 -m http.server
```
