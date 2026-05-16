# Plan : Adaptation du portfolio davidhckh/portfolio-2025 → AMEVIA

**Date** : 2026-05-16
**Cible** : Amevia — Agence web Dakar (sites vitrines restaurants)
**Source** : `/Users/macbookair/Desktop/amevia-portfolio/` (clone de davidhckh/portfolio-2025)
**Stack** : Vue 3 + TypeScript + Vite + GSAP + Three.js + SCSS

## Objectif

Transformer le portfolio développeur 3D de David Heckhoff en site vitrine pour AMEVIA, agence web basée à Dakar, spécialisée dans les sites web pour restaurants.

## Changements par fichier

### Phase 1 — Identité & Branding (priorité haute)

| Fichier | Action |
|---------|--------|
| `index.html` | Titre → "AMEVIA — Agence Web Dakar", meta description FR, langue `fr`, favicon/OG |
| `src/components/Logo.vue` | Remplacer le logo SVG hexagonal par un logo AMEVIA (texte ou SVG simple) |
| `src/features/home/components/Hero.vue` | "AMEVIA" au lieu de "David Heckhoff", "Agence Web" au lieu de "Web Developer" |
| `src/features/home/components/BoxDescription.vue` | Nom → "AMEVIA", localisation → "Dakar, Sénégal" |
| `src/features/home/components/BoxDetails.vue` | Nom → "AMEVIA", localisation → "Dakar" |

### Phase 2 — i18n (Français principal + Anglais)

| Fichier | Action |
|---------|--------|
| `src/i18n/messages/namespaces/common/fr.json` | CRÉER — traductions françaises (langue primaire) |
| `src/i18n/messages/namespaces/common/en.json` | MODIFIER — adapter le contenu pour Amevia |
| `src/i18n/messages/namespaces/common/de.json` | SUPPRIMER |
| `src/i18n/messages/index.ts` | Mettre à jour les imports (fr + en seulement) |
| `src/i18n/store.ts` | Locale par défaut → `fr` |
| `src/i18n/types.ts` | Type `Locale` → `"fr" | "en"` |
| `src/i18n/utils/locale.ts` | Fallback → `fr` |

### Phase 3 — Contenu Projets

| Fichier | Action |
|---------|--------|
| `src/content/projects/index.ts` | Nouveaux `projectIds` : projets Amevia (Dakar Burger, Le Ngor, etc.) |
| `src/content/projects/en/*.ts` | 5 fichiers → remplacer par des projets Amevia réels |
| `src/content/projects/fr/*.ts` | CRÉER — versions françaises des projets |
| `src/content/projects/de/*.ts` | SUPPRIMER |
| `src/content/projects/previews/en.ts` | Mettre à jour avec projets Amevia |
| `src/content/projects/previews/fr.ts` | CRÉER |
| `src/content/projects/previews/de.ts` | SUPPRIMER |
| `src/assets/thumbnails/*` | Remplacer par screenshots sites Amevia |
| `src/assets/videos/*` | Remplacer ou supprimer |
| `src/assets/images/projects/*` | Créer dossiers avec screenshots Amevia |

### Phase 4 — Services & Tags

| Fichier | Action |
|---------|--------|
| `src/features/home/components/BoxServices.vue` | Services → "Sites vitrines", "SEO local", "Réservation en ligne", "Design responsive", "Photos professionnelles" |
| `src/components/tagVariants.ts` | Tags → remplacer par : vue, react, figma, seo, wordpress, shopify, etc. |

### Phase 5 — Contact & Réseaux Sociaux

| Fichier | Action |
|---------|--------|
| `src/content/social.ts` | Email Amevia, Instagram, LinkedIn (supprimer GitHub, X) |
| `src/components/Footer.vue` | © 2026 AMEVIA, supprimer crédits musique |
| `src/features/home/components/Contact.vue` | OK tel quel (utilise `lets-work-together` de i18n) |

### Phase 6 — 3D & Assets (optionnel — simplifier)

| Fichier | Action |
|---------|--------|
| `src/three/` | Simplifier ou désactiver la room 3D / avatar (optionnel) |
| Sons (`src/features/sounds/`) | Garder ou supprimer |
| `public/fonts/` | Garder Urbanist (moderne, propre) |

### Phase 7 — Déploiement

```bash
npm install
npm run build   # → dist/
# Déployer sur GitHub Pages (helminah/amevia-portfolio)
```

## Risques & Questions ouvertes

1. **3D room** : Le portfolio original a une room 3D avec un avatar, des objets interactifs, etc. Est-ce qu'on garde, simplifie, ou supprime ? C'est impressionnant visuellement mais lourd à maintenir.
2. **Sons** : Le site a de la musique et des effets sonores. À garder ?
3. **Images projets** : As-tu des screenshots des sites Amevia à utiliser (Dakar Burger, Le Ngor, etc.) ?
4. **Logo** : As-tu un logo AMEVIA (SVG ou PNG), ou je crée un logo texte simple ?
5. **Domaine** : Veux-tu le déployer sur un domaine spécifique ou GitHub Pages (helminah.github.io/amevia-portfolio) ?

## Prochaines étapes

1. Ta validation sur les questions ouvertes ci-dessus
2. Exécution phases 1-5 (identité, i18n, contenu, services, contact)
3. Revue + ajustements
4. Phase 7 (build + déploiement)
