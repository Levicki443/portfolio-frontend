import { Project } from "@/types";

/**
 * Liste exhaustive des 6 projets du portfolio de OUATTARA ALI.
 * Conforme au Cahier des charges v1.0.
 */
export const projectsData: Project[] = [
  {
    id: "vicky-shop",
    slug: "vicky-shop",
    title: "Vicky-Shop",
    tagline: "Plateforme e-commerce moderne pour créateurs et marchands",
    description:
      "Plateforme e-commerce complète permettant aux vendeurs de présenter, valoriser et commercialiser efficacement leur catalogue de produits avec une expérience d'achat fluide.",
    problem:
      "Les petits commerçants et créateurs manquent souvent de visibilité en ligne et dépendent excessivement des messageries sans suivi structuré des commandes et des paiements.",
    objectives: [
      "Offrir une vitrine digitale claire et attractive pour chaque vendeur",
      "Simplifier le parcours d'achat du catalogue jusqu'à la commande",
      "Permettre une gestion autonome des stocks et des articles",
    ],
    features: [
      "Catalogue produits dynamique avec filtres et recherche instantanée",
      "Fiches descriptives détaillées avec gestion des variations de stock",
      "Panier d'achat interactif et persistant côté client",
      "Génération automatique des récapitulatifs de commandes",
      "Intégration d'un canal direct de confirmation par messagerie",
    ],
    technologies: ["React", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
    status: "Terminé",
    coverImage: "/images/projects/vicky-shop.svg",
    screenshots: [
      "/images/projects/vicky-shop-1.svg",
      "/images/projects/vicky-shop-2.svg",
    ],
    role: "Concepteur & Développeur Frontend",
    completionDate: "2025",
  },
  {
    id: "cantine-manager",
    slug: "cantine-manager",
    title: "Cantine Manager",
    tagline: "Système web de gestion et de suivi opérationnel de cantine",
    description:
      "Application web spécialisée dans l'automatisation, la gestion des plannings de repas, le contrôle des flux de consommation et le suivi des stocks alimentaires pour cantines.",
    problem:
      "La gestion manuelle sur registres papier engendre des pertes alimentaires, des erreurs de caisse et une traçabilité défaillante lors des distributions de repas.",
    objectives: [
      "Centraliser l'enregistrement des repas servis et des rations quotidiennes",
      "Automatiser les inventaires périodiques et le calcul des coûts de revient",
      "Assurer une traçabilité totale des bénéficiaires et des transactions",
    ],
    features: [
      "Tableau de bord de suivi journalier des consommations",
      "Gestion centralisée des menus et des recettes",
      "Contrôle rigoureux des stocks d'ingrédients avec alertes de seuil",
      "Rapports périodiques d'activité et statistiques de consommation",
      "Interface adaptée aux écrans tactiles et aux tablettes de service",
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "JavaScript", "HTML5"],
    status: "Terminé",
    coverImage: "/images/projects/cantine-manager.svg",
    screenshots: [
      "/images/projects/cantine-manager-1.svg",
      "/images/projects/cantine-manager-2.svg",
    ],
    role: "Développeur Full-Stack (avec assistance backend)",
    completionDate: "2025",
  },
  {
    id: "ecoleconnect-ci",
    slug: "ecoleconnect-ci",
    title: "EcoleConnect CI",
    tagline: "Plateforme intégrée de gestion scolaire et académique",
    description:
      "Plateforme web collaborative conçue pour moderniser la communication, la gestion des notes, des absences et les interactions entre administrations scolaires, enseignants et parents d'élèves.",
    problem:
      "Le cloisonnement de l'information entre administration, enseignants et parents complique le suivi pédagogique régulier et la réactivité face aux difficultés scolaires.",
    objectives: [
      "Digitaliser les bulletins, relevés de notes et registres d'assiduité",
      "Créer un canal direct et sécurisé d'échange avec les familles",
      "Automatiser la planification des emplois du temps et des examens",
    ],
    features: [
      "Espaces dédiés par profil d'utilisateur avec restrictions de droits",
      "Gestion modulaire des classes, matières et coefficients",
      "Saisie des évaluations et calcul automatisé des moyennes pondérées",
      "Module de notification aux parents concernant l'assiduité des élèves",
      "Génération et archivage sécurisé des bulletins numériques",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    status: "En cours",
    coverImage: "/images/projects/ecoleconnect-ci.svg",
    screenshots: [
      "/images/projects/ecoleconnect-1.svg",
      "/images/projects/ecoleconnect-2.svg",
    ],
    role: "Lead Concepteur & Développeur",
    completionDate: "En développement",
  },
  {
    id: "maboutique",
    slug: "maboutique",
    title: "MaBoutique",
    tagline: "Solution tout-en-un de gestion commerciale pour petits commerces",
    description:
      "Solution logicielle épurée et accessible dédiée aux commerçants et boutiques de proximité pour piloter en temps réel les stocks, les encaissements, les dépenses et les bénéfices réels.",
    problem:
      "Une grande majorité de petits commerçants ignorent leur rentabilité réelle en fin de mois par manque d'outils simples pour réconcilier ventes au comptoir et réapprovisionnements.",
    objectives: [
      "Fournir un terminal de point de vente intuitif sans formation préalable",
      "Calculer automatiquement les marges brutes et nettes en temps réel",
      "Éviter les ruptures de stock grâce à des alertes automatiques",
    ],
    features: [
      "Saisie ultra-rapide des ventes au comptoir",
      "Enregistrement simplifié des dépenses et charges d'exploitation",
      "Calcul dynamique du bénéfice net quotidien, hebdomadaire et mensuel",
      "Fiche d'inventaire rapide avec valorisation marchande globale",
      "Fonctionnement résilient et adapté aux connexions intermittentes",
    ],
    technologies: ["React", "JavaScript", "Tailwind CSS", "IndexedDB"],
    status: "En cours",
    coverImage: "/images/projects/maboutique.svg",
    screenshots: [
      "/images/projects/maboutique-1.svg",
      "/images/projects/maboutique-2.svg",
    ],
    role: "Concepteur & Développeur",
    completionDate: "En développement",
  },
  {
    id: "garelink",
    slug: "garelink",
    title: "GareLink",
    tagline: "Plateforme de gestion de gare routière et réservation de billets",
    description:
      "Plateforme web et mobile reliant les compagnies de transport interurbain et les passagers pour l'attribution des sièges, la réservation anticipée et la gestion des départs en gare.",
    problem:
      "Les files d'attente interminables aux guichets physiques, le surbooking récurrent et l'opacité sur les horaires réels de rotation des autocars.",
    objectives: [
      "Numériser la billetterie et le plan de sièges de chaque autocar",
      "Permettre aux voyageurs de réserver leur place à distance",
      "Optimiser la logistique d'embarquement et la régulation des flux",
    ],
    features: [
      "Consultation interactive des trajets, tarifs et horaires programmés",
      "Sélection graphique de son siège à bord de l'autocar",
      "Validation sécurisée des billets à l'embarquement via QR code",
      "Gestion multi-compagnies et répartition des quais de départ",
      "Tableau d'affichage temps réel pour les salles d'attente",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
    status: "En cours",
    coverImage: "/images/projects/garelink.svg",
    screenshots: [
      "/images/projects/garelink-1.svg",
      "/images/projects/garelink-2.svg",
    ],
    role: "Architecte & Développeur",
    completionDate: "En développement",
  },
  {
    id: "tontine-collaborative",
    slug: "tontine-collaborative",
    title: "Tontine collaborative",
    tagline: "Plateforme numérique sécurisée de gestion d'épargne rotative",
    description:
      "Plateforme d'épargne solidaire et rotative garantissant une transparence totale sur les cycles de cotisation, le calendrier des tours de ramassage et les engagements financiers des membres.",
    problem:
      "Les litiges fréquents, les contestations de cotisations et le manque de transparence documentaire dans l'organisation traditionnelle des tontines de quartier et associatives.",
    objectives: [
      "Assurer une traçabilité infalsifiable des paiements et des tours échus",
      "Automatiser les rappels avant chaque échéance de cotisation",
      "Restaurer la confiance collective grâce à un grand livre accessible à tous",
    ],
    features: [
      "Création de groupes de tontine avec définition des règles et montants",
      "Tableau d'amortissement et calendrier rotatif équitable",
      "Enregistrement et validation collective des versements",
      "Historique complet et quittances téléchargeables pour chaque membre",
      "Notifications préventives par SMS et messagerie instantanée",
    ],
    technologies: ["React", "JavaScript", "CSS3", "HTML5", "Node.js"],
    status: "Terminé",
    coverImage: "/images/projects/tontine.svg",
    screenshots: [
      "/images/projects/tontine-1.svg",
      "/images/projects/tontine-2.svg",
    ],
    role: "Développeur Full-Stack",
    completionDate: "2025",
  },
];

