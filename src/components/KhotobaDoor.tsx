import { useState } from "react";
import invitation from "../assets/projects/khotoba-invitation.webp";
import leftDoor from "../assets/projects/khotoba-porte-gauche.webp";
import rightDoor from "../assets/projects/khotoba-porte-droite.webp";

const KhotobaDoor = () => {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      className={`door ${open ? "is-open" : ""}`}
      aria-pressed={open}
      onClick={() => setOpen((current) => !current)}
    >
      <span className="door-frame">
        <img
          src={invitation}
          width={488}
          height={867}
          alt="Invitation de fiançailles Khotoba, avec les noms, la date et le lieu"
        />
        <img className="leaf leaf-left" src={leftDoor} alt="" />
        <img className="leaf leaf-right" src={rightDoor} alt="" />
      </span>
      <span className="door-label">
        {open ? "Fermer la porte" : "Ouvrir la porte"}
      </span>
    </button>
  );
};

export default KhotobaDoor;
