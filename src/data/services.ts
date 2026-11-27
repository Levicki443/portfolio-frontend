import { Service } from "@/types";

/**
 * Les services professionnels proposés par OUATTARA ALI.
 * Conforme au Cahier des charges v1.0.
 */
export const servicesData: Service[] = [
  {
    id: "sites-web-professionnels",
    title: "Création de sites web professionnels",
    shortDescription:
      "Conception de sites vitrines modernes, responsives et percutants pour valoriser votre entreprise et attirer de nouveaux clients.",
    detailedDescription:
      "Je développe des sites web sur-mesure alliant élégance graphique, rapidité d'affichage et optimisation pour les moteurs de recherche. Chaque projet est pensé pour convertir vos visiteurs en clients qualifiés.",
    needsSolved: [
      "Manque de visibilité et d'autorité sur Internet",
      "Site existant non adapté aux smartphones et tablettes",
      "Difficulté à présenter clairement ses offres de services",
    ],
    features: [
      "Design moderne Technologie Premium sur-mesure",
      "Affichage 100% responsive (mobile, tablette, ordinateur)",
      "Optimisation SEO pour le référencement naturel",
      "Vitesse de chargement ultra-rapide et code propre",
    ],
    whatsappMessage:
      "Bonjour OUATTARA ALI, je souhaite échanger avec vous concernant la création d'un site web professionnel pour mon activité.",
    iconName: "Globe",
  },
  {
    id: "boutiques-ecommerce",
    title: "Création de boutiques e-commerce",
    shortDescription:
      "Mise en place de boutiques en ligne performantes pour exposer votre catalogue et développer vos ventes en continu.",
    detailedDescription:
      "Déploiement de plateformes e-commerce sécurisées avec gestion de catalogue, panier d'achat fluide et intégration de canaux de commande directs pour maximiser vos conversions marchandes.",
    needsSolved: [
      "Dépendance exclusive aux réseaux sociaux pour vendre",
      "Perte de temps dans la saisie manuelle des commandes clients",
      "Absence d'un catalogue produit interactif et disponible 24h/24",
    ],
    features: [
      "Catalogue produits dynamique avec fiches attractives",
      "Panier d'achat interactif et parcours de commande optimisé",
      "Système de notification et validation rapide par messagerie",
      "Interface d'administration pour la gestion des articles",
    ],
    whatsappMessage:
      "Bonjour OUATTARA ALI, je suis intéressé par vos services pour concevoir une boutique e-commerce moderne.",
    iconName: "ShoppingBag",
  },
  {
    id: "applications-web",
    title: "Développement d’applications web",
    shortDescription:
      "Conception d'outils interactifs et d'interfaces web dynamiques pour automatiser et digitaliser vos opérations.",
    detailedDescription:
      "Réalisation d'applications web robustes et évolutives reposant sur les technologies modernes (Next.js, React). L'accent est mis sur l'ergonomie, la modularité et la sécurité des données.",
    needsSolved: [
      "Processus métiers complexes non digitalisés",
      "Outils génériques inadaptés aux particularités de votre activité",
      "Besoin d'un espace collaboratif sécurisé accessible par navigateur",
    ],
    features: [
      "Architecture modulaire et évolutive selon les règles SOLID",
      "Interfaces riches et interactives (UI réactive)",
      "Sécurisation des échanges et intégrité des flux de données",
      "Hébergement cloud performant à haute disponibilité",
    ],
    whatsappMessage:
      "Bonjour OUATTARA ALI, je sollicite votre expertise pour le développement d'une application web sur-mesure.",
    iconName: "Code",
  },
  {
    id: "plateformes-de-gestion",
    title: "Création de plateformes de gestion",
    shortDescription:
      "Solutions sur-mesure pour la gestion intégrée des écoles, commerces, cantines, stocks et billetteries.",
    detailedDescription:
      "Spécialiste dans la digitalisation des processus organisationnels : gestion scolaire, comptabilité simplifiée, stocks, cantines et plateformes collaboratives.",
    needsSolved: [
      "Registres papier sources d'erreurs, pertes et lenteurs",
      "Difficulté à réconcilier les encaissements et les stocks",
      "Manque de visibilité globale sur la rentabilité périodique",
    ],
    features: [
      "Tableaux de bord opérationnels en temps réel",
      "Gestion multi-utilisateurs et niveaux d'accès protégés",
      "Rapports automatisés de ventes, stocks et dépenses",
      "Conception robuste adaptée aux flux importants",
    ],
    whatsappMessage:
      "Bonjour OUATTARA ALI, j'aimerais mettre en place une plateforme de gestion dédiée à mon établissement / commerce.",
    iconName: "Building",
  },
  {
    id: "automatisation-ia",
    title: "Automatisation et intégration d’IA",
    shortDescription:
      "Optimisation de vos flux de travail répétitifs et intégration de solutions intelligentes pour démultiplier votre productivité.",
    detailedDescription:
      "Accompagnement dans l'intégration d'outils d'intelligence artificielle et la mise en œuvre d'automatisations de tâches récurrentes, réduisant les erreurs humaines et le temps de traitement.",
    needsSolved: [
      "Tâches manuelles répétitives à faible valeur ajoutée",
      "Temps de réponse lent aux sollicitations fréquentes des clients",
      "Sous-exploitation des technologies numériques modernes",
    ],
    features: [
      "Automatisation des relances et des confirmations",
      "Intégration d'assistants intelligents et de réponses automatiques",
      "Connexion d'API et synchronisation des bases de données",
      "Audit des gains de temps et de productivité",
    ],
    whatsappMessage:
      "Bonjour OUATTARA ALI, je souhaite explorer l'automatisation de processus et l'intégration de l'IA dans mes activités.",
    iconName: "Cpu",
  },
  {
    id: "transformation-numerique",
    title: "Conseil & Transformation numérique",
    shortDescription:
      "Accompagnement technique et stratégique pour guider les PME et entrepreneurs vers une transition digitale réussie.",
    detailedDescription:
      "Diagnostic complet de vos besoins numériques, choix des technologies adéquates et accompagnement pas à pas pour assurer la pérennité et la croissance de vos projets informatiques.",
    needsSolved: [
      "Incertitude sur la technologie ou la solution à adopter",
      "Projets numériques bloqués ou sans feuille de route claire",
      "Nécessité de former ses équipes aux bonnes pratiques web",
    ],
    features: [
      "Audit technique et cahier de recommandations claires",
      "Feuille de route technologique adaptée à votre budget",
      "Suivi personnalisé du cycle de vie de votre projet",
      "Veille technologique et accompagnement méthodologique",
    ],
    whatsappMessage:
      "Bonjour OUATTARA ALI, je souhaite bénéficier de vos conseils pour accélérer la transformation numérique de mon projet.",
    iconName: "Smartphone",
  },
];

