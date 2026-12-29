import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { education, experiences } from "../data";

const steps = [
  ...experiences.map(({ role, ...rest }) => ({ title: role, ...rest })),
  ...education.map((item) => ({ ...item, points: [] as string[] })),
];

const Path = () => {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.6", "end 0.6"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const top = useTransform(scaleY, [0, 1], ["0%", "100%"]);

  return (
    <section className="path" id="parcours" aria-labelledby="path-title">
      <div className="wrap">
        <h2 id="path-title">Parcours</h2>
        <ol className="steps" ref={ref}>
          <li className="rail" aria-hidden="true">
            <motion.span className="trace" style={{ scaleY }} />
            <motion.span className="sun" style={{ top }} />
          </li>
          {steps.map((step) => (
            <motion.li
              key={step.title}
              className="step"
              initial={{ opacity: 0.25 }}
              whileInView={{ opacity: 1 }}
              viewport={{ margin: "0px 0px -38% 0px" }}
              transition={{ duration: 0.5 }}
            >
              <p className="period">{step.period}</p>
              <h3>{step.title}</h3>
              <p>{step.place}</p>
              {step.points.length > 0 && (
                <ul>
                  {step.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Path;
