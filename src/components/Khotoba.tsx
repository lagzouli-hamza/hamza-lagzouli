import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import invitation from "../assets/projects/khotoba-invitation.webp";
import leftDoor from "../assets/projects/khotoba-porte-gauche.webp";
import rightDoor from "../assets/projects/khotoba-porte-droite.webp";
import { person } from "../data";
import { external } from "../links";

const sparks = Array.from({ length: 26 }, (_, index) => {
  const angle = index * 2.399;
  const reach = 0.45 + ((index * 37) % 60) / 100;

  return {
    x: Math.cos(angle) * reach * 78,
    y: Math.sin(angle) * reach * 62 - 12,
    size: 8 + ((index * 13) % 16),
    turn: ((index * 71) % 360) - 180,
  };
});

type SparkProps = {
  spark: (typeof sparks)[number];
  open: MotionValue<number>;
};

const Spark = ({ spark, open }: SparkProps) => {
  const x = useTransform(open, [0.1, 1], ["0%", `${spark.x}cqw`]);
  const y = useTransform(open, [0.1, 1], ["0%", `${spark.y}cqh`]);
  const opacity = useTransform(open, [0.1, 0.3, 0.8, 1], [0, 1, 1, 0.55]);
  const rotate = useTransform(open, [0, 1], [0, spark.turn]);

  return (
    <motion.svg
      className="spark"
      viewBox="0 0 24 24"
      width={spark.size}
      height={spark.size}
      style={{ x, y, opacity, rotate }}
    >
      <path d="M12 0l2.8 5.2L20.5 3.5 18.8 9.2 24 12l-5.2 2.8 1.7 5.7-5.7-1.7L12 24l-2.8-5.2-5.7 1.7 1.7-5.7L0 12l5.2-2.8L3.5 3.5l5.7 1.7z" />
    </motion.svg>
  );
};

const Khotoba = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const open = useTransform(smooth, [0.12, 0.8], [0, 1]);
  const left = useTransform(open, [0, 1], [0, -112]);
  const right = useTransform(open, [0, 1], [0, 112]);
  const scale = useTransform(open, [0, 1], [0.86, 1]);
  const glow = useTransform(open, [0, 0.5, 1], [0, 1, 0.7]);

  return (
    <section className="khotoba" id="projet-khotoba" aria-labelledby="khotoba">
      <div className="runway" ref={ref}>
        <div className="stage">
          <motion.div className="halo" style={{ opacity: glow }} />
          <h2 id="khotoba">Khotoba</h2>
          <motion.div className="door" style={{ scale }}>
            <img
              src={invitation}
              width={976}
              height={1734}
              alt="Invitation de fiançailles Khotoba, avec les noms, la date et le lieu"
            />
            <motion.img
              className="leaf left"
              src={leftDoor}
              alt=""
              style={{ rotateY: left }}
            />
            <motion.img
              className="leaf right"
              src={rightDoor}
              alt=""
              style={{ rotateY: right }}
            />
          </motion.div>
          <div className="sparks" aria-hidden="true">
            {sparks.map((spark, index) => (
              <Spark key={index} spark={spark} open={open} />
            ))}
          </div>
        </div>
      </div>

      <div className="wrap columns after">
        <p className="lead">
          Des invitations de fiançailles marocaines que l’on ouvre comme une
          porte.
        </p>
        <div>
          <p>
            Le couple compose son invitation en français, en arabe ou en
            darija, puis l’envoie par WhatsApp. Chaque invité répond depuis son
            lien personnel et garde un QR code pour l’entrée. Les réponses
            arrivent en direct.
          </p>
          <p className="stack">
            JavaScript, Supabase, bot WhatsApp sur Railway, site sur Vercel
          </p>
          <div className="actions">
            <a
              className="button"
              href="https://khotoba-iota.vercel.app/invite.html?preview=1"
              {...external}
            >
              Voir la démo
            </a>
            <a className="button quiet" href="#etude-khotoba">
              Comment c’est construit
            </a>
            <a
              className="button quiet"
              href={`${person.github}/khotoba`}
              {...external}
            >
              Lire le code
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Khotoba;
