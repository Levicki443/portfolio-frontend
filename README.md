# Portfolio Professionnel — OUATTARA ALI

> « Créativité, technologie et innovation au service de vos projets. »

Portfolio professionnel multipage conçu selon les plus hauts standards d'architecture logicielle, de propreté de code et d'accessibilité. Conforme au Cahier des charges v1.0 (2026).

---

## 🛠️ Stack Technique

- **Framework** : [Next.js](https://nextjs.org/) (App Router, React 18, TypeScript)
- **Styling** : [Tailwind CSS](https://tailwindcss.com/) avec Design System sémantique (mode sombre/clair)
- **Typographie & Charte** : Technologie Premium (Bleu nuit `#101827`, Bleu électrique `#2563EB`, Blanc `#FFFFFF`)
- **Animations** : Framer Motion & transitions CSS fluides
- **Icônes** : [Lucide React](https://lucide.dev/)
- **Hébergement cible** : [Vercel](https://vercel.com/)

---

## 🧭 Architecture des Pages

- `/` : **Accueil** (Hero, présentation, signature, mise en avant des réalisations et services, CTA)
- `/a-propos` : **À propos** (Biographie officielle, vision, démarche professionnelle)
- `/services` : **Services** (6 prestations détaillées avec boutons WhatsApp ciblés)
- `/realisations` : **Réalisations** (Catalogue des 6 projets développés)
- `/realisations/[slug]` : **Pages de détail dynamiques** (Présentation, problématique, objectifs, fonctionnalités, technologies, statut)
- `/competences` : **Compétences** (Niveaux fidèles déclarés, outils de développement)
- `/formation` : **Formation** (Parcours académique IDA)
- `/objectifs` : **Objectifs professionnels** (Ambitions Développeur Full Stack & Entrepreneur)
- `/contact` : **Contact** (Coordonnées Abidjan, WhatsApp direct, e-mail cliquable)
- `/not-found` : **Page 404** personnalisée

---

## 🚀 Démarrage en Développement

Installez les dépendances et lancez le serveur de développement :

```bash
cd portfolio-frontend
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

---

## 📦 Build de Production

Pour compiler le projet pour la production :

```bash
npm run build
npm run start
```

---

## 🔒 Conformité & Sécurité

- Aucune couleur codée en dur dans les composants (variables CSS sémantiques).
- Zéro tolérance sur les accents et la typographie française.
- Modularisation stricte : aucun fichier ne dépasse 325 lignes de code.
- Headers HTTP sécurisés configurés dans `next.config.ts`.

