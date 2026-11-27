import { ProfileData, AcademicEducation, ProfessionalObjective } from "@/types";

/**
 * Données officielles du profil OUATTARA ALI conformes au Cahier des charges v1.0.
 */
export const profileData: ProfileData = {
  fullName: "OUATTARA ALI",
  title: "Développeur Web | Futur Développeur Full Stack | Entrepreneur",
  signature: "Créativité, technologie et innovation au service de vos projets.",
  shortBio:
    "Développeur passionné par la conception de solutions numériques modernes, pratiques et adaptées aux défis des entreprises et entrepreneurs d'Afrique et d'ailleurs.",
  officialBioParagraphs: [
    "Je suis OUATTARA ALI, passionné par l'informatique, le développement d'applications et les nouvelles technologies.",
    "Issu d'un parcours en Informatique et Développement d'Applications (IDA), je développe progressivement mes compétences dans la conception et la réalisation de solutions numériques modernes, pratiques et adaptées aux besoins des utilisateurs.",
    "Je m'intéresse particulièrement au développement web, à la création de boutiques e-commerce, aux applications de gestion, à l'automatisation des tâches et à l'intégration de l'intelligence artificielle.",
    "À travers mes différents projets, notamment Vicky-Shop, Cantine Manager, EcoleConnect CI, MaBoutique, GareLink et la plateforme Tontine collaborative, je cherche à transformer des idées en solutions concrètes capables de répondre à des problématiques réelles.",
    "Mon objectif est de concevoir des plateformes accessibles, performantes, intuitives et professionnelles, tout en continuant à apprendre et à perfectionner mes compétences.",
    "Ma vision : mettre la technologie, la créativité et l'innovation au service des particuliers, des entrepreneurs et des entreprises pour les accompagner dans leur transformation numérique.",
  ],
  location: {
    city: "Abidjan",
    country: "Côte d'Ivoire",
    display: "Abidjan, Côte d'Ivoire",
  },
  contact: {
    email: "Levickiouattara443@gmail.com",
    phone: "+225 05 54 72 65 74",
    whatsappNumber: "2250554726574",
    whatsappDefaultMessage:
      "Bonjour OUATTARA ALI, j'ai découvert votre portfolio et j'aimerais échanger avec vous sur un projet.",
  },
  socials: {
    github: "https://github.com",
  },
};

export const educationData: AcademicEducation = {
  domain: "Informatique et Développement d'Applications (IDA)",
  establishment: "À renseigner ultérieurement",
  degree: "À compléter ultérieurement",
  location: "Non renseignée pour le moment",
  statusText: "Formation en cours d'actualisation académique",
};

export const objectivesData: ProfessionalObjective[] = [
  {
    title: "Devenir développeur Full Stack",
    badge: "Objectif Technique",
    description:
      "Renforcer continuellement les compétences en développement frontend et backend afin de concevoir des applications web complètes, modernes, sécurisées et performantes.",
    pillars: [
      "Perfectionnement de l'architecture logicielle",
      "Maîtrise approfondie des écosystèmes React / Next.js et Node.js / Express",
      "Conception et sécurisation d'API RESTful & bases de données relationnelles / NoSQL",
      "Mise en place de tests automatisés et de pipelines CI/CD industriels",
    ],
  },
  {
    title: "Devenir entrepreneur dans le numérique",
    badge: "Objectif Entrepreneurial",
    description:
      "Créer et développer ses propres solutions numériques, lancer des projets innovants et construire une entreprise technologique durable au service de la transformation digitale.",
    pillars: [
      "Création de produits SaaS répondant à des problématiques terrain locales et régionales",
      "Déploiement de plateformes e-commerce et de gestion pour les PME",
      "Accompagnement technologique et stratégique des porteurs de projets",
      "Création de valeur économique et d'opportunités d'emplois durables",
    ],
  },
];

