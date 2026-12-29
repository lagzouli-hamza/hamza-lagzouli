import { useState } from "react";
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
  const view = views[active];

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
            {label}
          </button>
        ))}
      </div>
      <Screen {...view} />
    </div>
  );
};

export default SgmeScreens;
