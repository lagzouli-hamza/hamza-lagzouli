import { useState, type PointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { projects } from "../projects";
import Flow from "./Flow";

const spring = { stiffness: 260, damping: 28, mass: 0.6 };

const Preview = ({ image }: { image?: string }) =>
  image ? <img src={image} alt="" /> : <Flow decorative />;

const Projects = () => {
  const [active, setActive] = useState<number | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, spring);
  const y = useSpring(pointerY, spring);

  const follow = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    // Stay between the project name and its description
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    pointerX.set(Math.min(event.clientX - box.left, box.width - 46 * rem));
    pointerY.set(event.clientY - box.top);
  };

  const enter = (index: number, event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (active === null) {
      x.jump(pointerX.get());
      y.jump(pointerY.get());
    }
    setActive(index);
  };

  return (
    <section className="index" aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title">Projets</h2>
        <ul
          className="index-list"
          onPointerMove={follow}
          onPointerLeave={() => setActive(null)}
        >
          {projects.map((project, index) => (
            <li key={project.slug}>
              <a
                className={`index-row is-${project.slug}`}
                href={`#projet-${project.slug}`}
                onPointerEnter={(event) => enter(index, event)}
              >
                <span className="index-thumb" aria-hidden="true">
                  <Preview image={project.image} />
                </span>
                <span className="index-name">{project.name}</span>
                <span className="index-text">
                  <span>{project.summary}</span>
                  <span className="index-stack">{project.stack}</span>
                </span>
              </a>
            </li>
          ))}
          <motion.li
            className="index-preview"
            aria-hidden="true"
            style={{ x, y }}
            animate={{
              opacity: active === null ? 0 : 1,
              scale: active === null ? 0.7 : 1,
            }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="index-reel"
              style={{ transform: `translateY(${(active ?? 0) * -100}%)` }}
            >
              {projects.map((project) => (
                <div key={project.slug} className={`is-${project.slug}`}>
                  <Preview image={project.image} />
                </div>
              ))}
            </div>
          </motion.li>
        </ul>
      </div>
    </section>
  );
};

export default Projects;
