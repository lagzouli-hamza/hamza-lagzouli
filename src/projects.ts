import invitation from "./assets/projects/khotoba-invitation.webp";
import incidentList from "./assets/projects/sgme-detail-pannes.webp";
import dashboard from "./assets/projects/sgme-tableau-de-bord.webp";
import { person } from "./data";

export type Project = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  image?: { src: string; width: number; height: number; alt: string; note?: string };
  phoneImage?: { src: string; width: number; height: number };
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
    image: {
      src: invitation,
      width: 976,
      height: 1734,
      alt: "Invitation de fiançailles Khotoba, avec les noms, la date et le lieu",
    },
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
    image: {
      src: dashboard,
      width: 2040,
      height: 1275,
      alt: "Tableau de bord SGME : parc total, pannes ouvertes, stock critique et coût de maintenance",
      note: "Capture réalisée avec des données fictives.",
    },
    phoneImage: { src: incidentList, width: 780, height: 1056 },
    points: [
      "Quatre rôles avec des accès différents, connexion par JWT.",
      "Pièces, réparation et statut changent dans une seule transaction : s’il manque une pièce, rien n’est enregistré à moitié.",
      "Une panne urgente ouverte depuis plus de quatre heures remonte à la direction. Un prêt est rappelé deux jours avant son retour.",
      "Journal d’audit, exports CSV et bons d’intervention en PDF.",
    ],
    stack: ["Java 17", "Spring Boot", "Spring Security", "JWT", "React", "MySQL"],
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
    stack: ["Java", "Spring Boot", "PostgreSQL", "API Gmail", "React"],
    links: [{ label: "Code", href: `${person.github}/GLAG` }],
  },
];
