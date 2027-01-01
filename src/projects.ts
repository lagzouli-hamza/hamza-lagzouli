import invitation from "./assets/projects/khotoba-invitation.webp";
import basket from "./assets/projects/qoffa-accueil.webp";
import groceries from "./assets/projects/qoffa-courses.webp";
import groceriesOnPhone from "./assets/projects/qoffa-detail-courses.webp";
import incidentList from "./assets/projects/sgme-detail-pannes.webp";
import incidents from "./assets/projects/sgme-pannes.webp";
import dashboard from "./assets/projects/sgme-tableau-de-bord.webp";
import { person } from "./data";

export type Project = {
  slug: string;
  name: string;
  status?: string;
  summary: string;
  description: string;
  image?: string;
  screen?: {
    src: string;
    phoneSrc: string;
    alt: string;
    note: string;
  };
  points: string[];
  stack: string[];
  links: { label: string; href: string }[];
};

// Everything below describes what the published code does
export const projects: Project[] = [
  {
    slug: "khotoba",
    name: "Khotoba",
    summary: "Invitations de fiançailles envoyées par WhatsApp",
    description:
      "Le couple compose son invitation en français, en arabe ou en darija, l’envoie par WhatsApp et suit les réponses en direct.",
    image: invitation,
    points: [
      "Un bot Node.js lit la file d’attente toutes les trois secondes et envoie à chaque invité son lien personnel.",
      "L’invité confirme ou décline sans créer de compte, et garde un QR code pour l’entrée.",
      "Chaque envoi garde une copie figée de la carte : l’invité revoit toujours celle qu’il a reçue.",
      "Les règles d’accès sont dans PostgreSQL, ligne par ligne : chaque couple ne voit que ses invités.",
    ],
    stack: ["JavaScript", "Node.js", "Supabase", "PostgreSQL", "Vercel", "Railway"],
    links: [
      { label: "Voir la démo", href: "https://khotoba-iota.vercel.app/invite.html?preview=1" },
      { label: "Code", href: `${person.github}/khotoba` },
    ],
  },
  {
    slug: "sgme",
    name: "SGME",
    summary: "Gestion du parc informatique d’une entreprise",
    description:
      "Un employé déclare une panne, un technicien la prend en charge, et chaque pièce utilisée sort automatiquement du stock.",
    image: dashboard,
    screen: {
      src: incidents,
      phoneSrc: incidentList,
      alt: "Suivi des pannes dans SGME, avec leur urgence et leur statut",
      note: "Captures réalisées avec des données fictives.",
    },
    points: [
      "Quatre rôles avec des accès différents, connexion par JWT.",
      "Pièces, réparation et statut changent dans une seule transaction : s’il manque une pièce, rien n’est enregistré à moitié.",
      "Une panne urgente ouverte depuis plus de quatre heures remonte à la direction. Un prêt est rappelé deux jours avant son retour.",
      "Journal d’audit, exports CSV et bons d’intervention en PDF.",
    ],
    stack: ["Java 17", "Spring Boot", "React", "MySQL", "Spring Security", "JWT"],
    links: [{ label: "Code", href: `${person.github}/SGME-` }],
  },
  {
    slug: "glag",
    name: "GLAG",
    summary: "Plusieurs boîtes Gmail réunies sur une seule page",
    description:
      "Chaque compte se connecte avec Google, puis les messages de toutes les boîtes sont réunis et triés par date.",
    points: [
      "Connexion Google OAuth 2.0, avec un jeton aléatoire utilisable une seule fois.",
      "Les jetons d’accès restent côté serveur : le navigateur ne reçoit que les messages.",
      "Chiffrement AES-GCM en base, avec un vecteur aléatoire neuf à chaque enregistrement.",
    ],
    stack: ["Java", "Spring Boot", "React", "PostgreSQL", "API Gmail"],
    links: [{ label: "Code", href: `${person.github}/GLAG` }],
  },
  {
    slug: "qoffa",
    name: "Qoffa",
    status: "En cours",
    summary: "Le menu du mois et les courses, selon le budget",
    description:
      "On donne un budget, le nombre de personnes et une ville. Qoffa propose un menu marocain pour 30 jours et la liste de courses, sans dépasser le budget.",
    image: basket,
    screen: {
      src: groceries,
      phoneSrc: groceriesOnPhone,
      alt: "Liste de courses de la semaine dans Qoffa, avec les quantités et les prix",
      note: "L’interface est en darija. La démo en ligne n’est pas encore disponible.",
    },
    points: [
      "Le menu est construit par la meilleure recette à chaque repas, puis les plats les plus chers sont remplacés jusqu’à tenir dans le budget.",
      "Les quantités sont arrondies à ce que l’on peut acheter, et les restes servent la semaine suivante.",
      "Les prix dépendent de la ville et se corrigent en touchant un prix.",
      "Première version en Node.js et Express, refaite avec Spring Boot.",
    ],
    stack: ["Java 21", "Spring Boot", "React", "MySQL", "TypeScript", "Docker"],
    links: [{ label: "Code", href: `${person.github}/qoffa` }],
  },
  {
    slug: "automatisation",
    name: "Outils d’automatisation",
    summary: "Scripts et outils internes contre les tâches répétitives",
    description:
      "Chez STE Web Media Network, j’ai créé des scripts et de petites applications internes pour faire à la place des équipes ce qu’elles répétaient chaque jour.",
    points: [
      "Scripts iMacros et JavaScript qui exécutent les tâches répétitives.",
      "Traitement et organisation des données.",
      "Outils internes développés à partir des besoins des collaborateurs.",
    ],
    stack: ["JavaScript", "iMacros", "HTML", "CSS"],
    links: [],
  },
];
