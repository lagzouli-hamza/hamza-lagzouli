import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import cv from "../assets/CV.pdf";
import portrait from "../assets/images/hamza-detoure.webp";
import Lantern from "./Lantern";
import Strait from "./Strait";

const lines = ["Hamza", "Lagzouli"];
const ease = [0.16, 1, 0.3, 1] as const;

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const [isNight, setIsNight] = useState(false);
  const night = useSpring(0, { stiffness: 38, damping: 16 });
  const dusk = useTransform([progress, night], ([scroll, sky]: number[]) =>
    Math.min(1, Math.max(scroll / 0.75, sky, 0)),
  );
  const backY = useTransform(progress, [0, 1], ["0%", reduced ? "0%" : "160%"]);
  const frontY = useTransform(progress, [0, 1], ["0%", reduced ? "0%" : "-40%"]);
  const portraitY = useTransform(progress, [0, 1], ["0%", reduced ? "0%" : "12%"]);
  const portraitLight = useTransform(
    dusk,
    [0, 1],
    ["brightness(1.12) saturate(1.05)", "brightness(0.8) saturate(0.8)"],
  );

  useEffect(() => {
    if (reduced) night.jump(isNight ? 1 : 0);
    else night.set(isNight ? 1 : 0);
  }, [isNight, night, reduced]);

  return (
    <header className={isNight ? "hero is-night" : "hero"} ref={ref} id="top">
      <Strait dusk={dusk} />

      <Lantern
        isNight={isNight}
        onPull={() => setIsNight((value) => !value)}
      />

      <h1 aria-label="Hamza Lagzouli">
        {lines.map((line, lineIndex) => (
          <motion.span
            className="line"
            key={line}
            aria-hidden="true"
            style={{ y: lineIndex === 0 ? backY : frontY }}
          >
            {[...line].map((letter, index) => (
              <motion.span
                key={index}
                initial={reduced ? false : { y: "115%", rotate: 8 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{
                  duration: 1.1,
                  delay: 0.15 + lineIndex * 0.15 + index * 0.045,
                  ease,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.span>
        ))}
      </h1>

      <motion.div className="portrait" style={{ y: portraitY }}>
        <motion.img
          src={portrait}
          width={920}
          height={955}
          alt="Portrait de Hamza Lagzouli"
          style={{ filter: portraitLight }}
          initial={reduced ? false : { y: "35%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.3, delay: 0.35, ease }}
        />
      </motion.div>

      <motion.div
        className="intro"
        initial={reduced ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.95, ease }}
      >
        <p>
          Développeur full stack à Tanger. Je construis des applications avec
          Java, Spring Boot et React, et les serveurs qui les font tourner.
        </p>
        <div className="actions">
          <a className="button" href="#projets">
            Voir mes projets
          </a>
          <a className="button quiet" href={cv} download="CV_Hamza_Lagzouli.pdf">
            Télécharger mon CV
          </a>
        </div>
      </motion.div>
    </header>
  );
};

export default Hero;
