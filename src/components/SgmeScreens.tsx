import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import dashboard from "../assets/projects/sgme-tableau-de-bord.webp";
import incidents from "../assets/projects/sgme-pannes.webp";
import availability from "../assets/projects/sgme-detail-disponibilite.webp";
import evolution from "../assets/projects/sgme-detail-evolution.webp";
import list from "../assets/projects/sgme-detail-pannes.webp";
import priorities from "../assets/projects/sgme-detail-priorites.webp";
import breakdown from "../assets/projects/sgme-detail-repartition.webp";

const views = [
  {
    label: "Tableau de bord",
    src: dashboard,
    alt: "Tableau de bord SGME : parc total, pannes ouvertes, stock critique et coût de maintenance",
  },
  {
    label: "Suivi des pannes",
    src: incidents,
    alt: "Écran SGME de déclaration et de suivi des pannes",
  },
];

// Close-ups for phones, where a full desktop screen is unreadable
const details = [
  { src: list, width: 780, height: 1056, alt: "Liste des pannes avec leur urgence et leur statut" },
  { src: evolution, width: 724, height: 838, alt: "Graphique du nombre de pannes par mois" },
  { src: breakdown, width: 724, height: 678, alt: "Répartition des pannes par statut" },
  { src: priorities, width: 724, height: 648, alt: "Priorités : incidents actifs, pièces sous seuil et prêts en retard" },
  { src: availability, width: 724, height: 740, alt: "Disponibilité du parc informatique" },
];

const SgmeScreens = () => {
  const [active, setActive] = useState(0);
  const view = views[active];

  return (
    <>
      <div className="deck" tabIndex={0} role="group" aria-label="Captures de SGME, à faire défiler">
        {details.map((detail) => (
          <img
            key={detail.src}
            src={detail.src}
            width={detail.width}
            height={detail.height}
            alt={detail.alt}
          />
        ))}
      </div>

      <div className="switch" role="group" aria-label="Écran affiché">
        {views.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            {index === active && (
              <motion.span className="switch-pill" layoutId="switch-pill" />
            )}
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div className="screens">
        <AnimatePresence initial={false}>
          <motion.div
            key={view.label}
            initial={{ clipPath: "inset(0 0 0 100%)" }}
            animate={{ clipPath: "inset(0 0 0 0%)" }}
            exit={{ opacity: 0.99 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src={view.src} width={2040} height={1275} alt={view.alt} />
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
};

export default SgmeScreens;
