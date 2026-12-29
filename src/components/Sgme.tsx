import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { person } from "../data";
import { external } from "../links";
import SgmeScreens from "./SgmeScreens";

const Sgme = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.15"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  const rotateX = useTransform(smooth, [0, 1], [reduced ? 0 : 58, 0]);
  const scale = useTransform(smooth, [0, 1], [reduced ? 1 : 0.78, 1]);

  return (
    <section className="sgme" id="projet-sgme" aria-labelledby="sgme">
      <div className="wrap">
        <h2 id="sgme">SGME</h2>
        <div className="columns">
          <p className="lead">
            Tout le parc informatique d’une entreprise, de l’achat à la
            réparation.
          </p>
          <div>
            <p>
              Un employé déclare une panne, un technicien la prend en charge,
              et chaque pièce utilisée sort automatiquement du stock. Quatre
              rôles, des alertes planifiées, un journal d’audit et des exports
              CSV.
            </p>
            <p className="stack">
              Java 17, Spring Boot, Spring Security, JWT, React, MySQL
            </p>
            <div className="actions">
              <a className="button" href="#etude-sgme">
                Comment c’est construit
              </a>
              <a className="button quiet" href={`${person.github}/SGME-`} {...external}>
                Lire le code
              </a>
            </div>
          </div>
        </div>
        <div className="tilt" ref={ref}>
          <motion.div style={{ rotateX, scale }}>
            <SgmeScreens />
          </motion.div>
        </div>
        <p className="note">Captures réalisées avec des données fictives.</p>
      </div>
    </section>
  );
};

export default Sgme;
