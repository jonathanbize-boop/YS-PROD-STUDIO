# YS Production · Refonte 2026 — Livraison

## Direction créative

**Cinematic Premium** — un parti pris noir profond rehaussé d'un accent or champagne, typographie éditoriale (Fraunces + Inter), grilles asymétriques, animations au scroll, curseur sur mesure. Codes du luxe cinématographique, transposés sur un studio audiovisuel.

## Pages livrées (organisation conservée)

| Page | Fichier | Titre conservé |
|------|---------|----------------|
| Accueil | `index.html` | Accueil |
| Le Studio | `ys-production.html` | YS Production |
| Pour pros | `professionnels.html` | Professionnels |
| Pour particuliers | `particuliers.html` | Particuliers |
| Borne photo | `photobooth.html` | Photobooth |
| Apprendre | `formations.html` | Formations |
| Nous joindre | `contact.html` | Contact |
| Mentions | `mentions-legales.html` | Mentions légales |

## Visuels

17 photos issues du site existant ont été récupérées et organisées dans `assets/img/` :
- 4 hero (panoramiques, paysage)
- 5 portraits (verticaux)
- 7 galeries (formats variés)
- 1 logo blanc

Aucun visuel externe — uniquement vos productions.

## SEO mis en place

- **Meta** : `title`, `description`, `keywords` uniques par page
- **Open Graph + Twitter Cards** sur chaque page
- **Schema.org JSON-LD** : `LocalBusiness`, `Service`, `Course`, `AboutPage`, `ContactPage`
- **Canonical** sur chaque page
- **Sitemap XML** + **robots.txt**
- **Alt textes** descriptifs sur toutes les images
- **Hiérarchie sémantique** : h1 unique, h2/h3 logiques
- **Lang fr** + locale `fr_FR`
- **Theme-color** mobile

## Rédactionnel

Réécriture intégrale dans une voix éditoriale haut de gamme : phrases courtes et précises, vocabulaire choisi, posture d'agence experte. Suppression du jargon ("Fonctionnalité un/trois/cinq") au profit de contenus alignés sur le métier.

## Technique

- HTML5 sémantique, CSS moderne (custom properties, grid, clamp())
- Vanilla JS (curseur custom, scroll reveal, lightbox, FAQ accordion, parallaxe)
- Pas de framework — chargement ultra-léger
- Fonts Google Fonts en preconnect + display=swap
- Animations respectent `prefers-reduced-motion`
- Responsive complet (mobile-first, breakpoints 600/800/900/1024)
- Lightbox galeries · curseur magnétique · marquee horizontal

## Coordonnées intégrées

- Téléphone : +33 4 78 00 12 34 (clickable `tel:`)
- Email : contact@ysproduction.fr (clickable `mailto:`)
- Adresses : 12 Quai Saint-Vincent (69001) + 58 Boulevard des États-Unis (69003) Lyon

## Mise en ligne

1. Uploader tout le dossier sur votre hébergeur
2. Pointer le domaine `ysprodstudio.fr` vers `index.html`
3. Soumettre `sitemap.xml` à Google Search Console
4. Vérifier le rendu des fonts sur production
5. Compléter SIRET / TVA dans `mentions-legales.html`

## Pour aller plus loin (optionnel)

- Remplacer la simulation d'envoi du formulaire par un vrai endpoint (Formspree, Netlify, PHP)
- Ajouter une vidéo de fond hero (le code CSS supporte déjà `<video>`)
- Convertir les `.jpeg/.jpg` en WebP/AVIF (gain de poids estimé ~40%)
- Mettre en place une bannière cookies si analytics ajoutée
