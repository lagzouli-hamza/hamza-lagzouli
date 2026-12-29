import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import dashboard from "../assets/projects/sgme-tableau-de-bord.webp";
import dashboardMobile from "../assets/projects/sgme-tableau-de-bord-mobile.webp";
import incidents from "../assets/projects/sgme-pannes.webp";
import incidentsMobile from "../assets/projects/sgme-pannes-mobile.webp";
import Screen from "./Screen";

const views = [
  {
    label: "Tableau de bord",
    desktop: dashboard,
    mobile: dashboardMobile,
    alt: "Tableau de bord SGME : parc total, pannes ouvertes, stock critique et coût de maintenance",
  },
  {
    label: "Suivi des pannes",
    desktop: incidents,
    mobile: incidentsMobile,
    alt: "Écran SGME de déclaration et de suivi des pannes",
  },
];

const SgmeScreens = () => {
  const [active, setActive] = useState(0);
  const { label: activeLabel, ...view } = views[active];

  return (
    <div>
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
            key={activeLabel}
            initial={{ clipPath: "inset(0 0 0 100%)" }}
            animate={{ clipPath: "inset(0 0 0 0%)" }}
            exit={{ opacity: 0.99 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <Screen {...view} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SgmeScreens;
