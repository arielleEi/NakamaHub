# NakamaHub

**Le QG des Otakus** — site statique (français) dédié à la culture anime, manga et light novel :
actualités, tops par saison, critiques et guides pour débutants.

Site prévu pour être hébergé sur **GitHub Pages** avec le domaine personnalisé
[www.nakamahub.com](https://www.nakamahub.com) (voir le fichier `CNAME`).

## 🚀 Aperçu en local

Aucune étape de build : c'est du HTML/CSS/JS pur. Pour le servir localement :

```bash
python3 -m http.server 8000
# ou : npx serve .
```

Puis ouvre <http://localhost:8000>.

## 🗂️ Structure du projet

```
├── index.html                 # Accueil (hero, articles récents, catégories)
├── about.html                 # À propos / mission de la communauté
├── contact.html               # Contact + formulaire (mailto pré-rempli)
├── privacy.html               # Politique de confidentialité (AdSense, cookies)
├── 404.html                   # Page d'erreur personnalisée (GitHub Pages)
├── CNAME                      # Domaine personnalisé : www.nakamahub.com
├── robots.txt / sitemap.xml   # SEO
├── articles/
│   ├── top-10-animes-ete-2025.html
│   ├── critique-chainsaw-man-tome-1.html
│   └── guide-light-novels.html
└── assets/
    ├── css/style.css          # Design system (thème sombre / violet néon)
    ├── js/main.js             # Menu mobile, année auto, formulaire contact
    └── img/                   # Logo, hero et visuels d'articles
```

## ✏️ Contribuer un article

1. Copie un fichier existant de `articles/` comme modèle (header/footer inclus).
2. Rédige le contenu dans `<article class="article-body">`.
3. Ajoute une carte correspondante dans `index.html` (section « Articles récents »).
4. Ajoute l'URL dans `sitemap.xml`.
5. Ouvre une pull request. 🎉

## 🎨 Identité visuelle

- Fond sombre `#0d0d0d`, accent violet `#a259ff`, dégradé d'en-tête `#1b1f3b → #2c3e50`
- Typographie : pile système `Segoe UI` (extrait via variables CSS dans `:root`)
- Les visuels de `assets/img/` sont des illustrations générées pour le site.

© NakamaHub — Tous droits réservés.
