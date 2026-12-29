import invitation from "./assets/projects/khotoba-invitation.webp";
import dashboard from "./assets/projects/sgme-tableau-de-bord.webp";

export type Project = {
  slug: string;
  name: string;
  summary: string;
  stack: string;
  image?: string;
  need: string;
  steps: { title: string; text: string }[];
  choices: { title: string; text: string }[];
};

// Everything below describes what the published code does
export const projects: Project[] = [
  {
    slug: "khotoba",
    name: "Khotoba",
    summary: "Invitations de fiançailles, envoyées et suivies par WhatsApp",
    stack: "JavaScript, Supabase, Node.js",
    image: invitation,
    need: "Réunir la carte, l’envoi et les réponses des invités au même endroit, sans compte à créer pour l’invité.",
    steps: [
      {
        title: "Le couple compose sa carte",
        text: "Noms, date, lieu, thème et langue. Chaque modification s’enregistre dans Supabase.",
      },
      {
        title: "Le bot envoie les invitations",
        text: "Un service Node.js hébergé sur Railway lit la file d’attente toutes les trois secondes, vérifie que le numéro existe sur WhatsApp, puis envoie le lien personnel.",
      },
      {
        title: "L’invité ouvre la porte",
        text: "Son lien marque l’invitation comme vue. Il confirme ou décline sur la page et garde son QR code.",
      },
      {
        title: "Le couple voit la réponse arriver",
        text: "Le tableau de bord se met à jour en direct, sans recharger la page.",
      },
    ],
    choices: [
      {
        title: "Une invitation envoyée ne change plus",
        text: "Chaque envoi garde une copie figée de la carte. Le couple peut modifier la suivante, l’invité revoit toujours celle qu’il a reçue.",
      },
      {
        title: "Chacun ne voit que ses données",
        text: "Les règles d’accès sont dans PostgreSQL, ligne par ligne. La page publique passe par des fonctions SQL qui ne renvoient qu’une seule invitation.",
      },
    ],
  },
  {
    slug: "sgme",
    name: "SGME",
    summary: "Le parc informatique d’une entreprise, de l’achat à la réparation",
    stack: "Java, Spring Boot, React, MySQL",
    image: dashboard,
    need: "Suivre chaque équipement, chaque panne et chaque pièce détachée dans un seul outil, avec un accès propre à chaque rôle.",
    steps: [
      {
        title: "Un employé déclare une panne",
        text: "Il choisit l’équipement et le niveau d’urgence.",
      },
      {
        title: "Un technicien est affecté",
        text: "Il reçoit une notification, et l’employé est prévenu que sa panne est prise en charge.",
      },
      {
        title: "La réparation consomme des pièces",
        text: "Le stock est vérifié puis diminué, et chaque mouvement garde le lien avec la réparation et le technicien.",
      },
      {
        title: "La panne est réparée",
        text: "L’employé et les administrateurs sont notifiés, et un bon d’intervention sort en PDF.",
      },
    ],
    choices: [
      {
        title: "Tout passe, ou rien",
        text: "Pièces, réparation et statut changent dans une seule transaction. S’il manque une pièce, rien n’est enregistré à moitié.",
      },
      {
        title: "Des alertes qui partent seules",
        text: "Une panne urgente ouverte depuis plus de quatre heures remonte à la direction. Un prêt est rappelé deux jours avant son retour.",
      },
    ],
  },
  {
    slug: "glag",
    name: "GLAG",
    summary: "Plusieurs boîtes Gmail réunies sur une seule page",
    stack: "Java, Spring Boot, PostgreSQL, React",
    need: "Lire plusieurs boîtes Gmail au même endroit, en laissant Google gérer la connexion.",
    steps: [
      {
        title: "L’utilisateur saisit une adresse Gmail",
        text: "Le serveur crée un lien d’autorisation Google, avec un jeton aléatoire utilisable une seule fois.",
      },
      {
        title: "Google demande son accord",
        text: "L’application demande l’adresse du compte et la lecture des messages, rien de plus.",
      },
      {
        title: "Le serveur garde l’accès",
        text: "Il récupère l’adresse réelle auprès de Google, chiffre le jeton et l’enregistre dans PostgreSQL.",
      },
      {
        title: "Les boîtes se rejoignent",
        text: "Les messages de tous les comptes sont réunis et triés du plus récent au plus ancien.",
      },
    ],
    choices: [
      {
        title: "Le navigateur ne voit aucun jeton",
        text: "Les échanges avec Google se font côté serveur. L’interface ne reçoit que les messages.",
      },
      {
        title: "Un chiffrement différent à chaque fois",
        text: "Les jetons sont chiffrés en AES-GCM avec un vecteur aléatoire neuf : deux valeurs identiques ne se ressemblent pas en base.",
      },
    ],
  },
];
