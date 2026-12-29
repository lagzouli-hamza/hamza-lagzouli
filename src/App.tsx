import { MotionConfig, motion, useScroll } from "motion/react";
import Contact from "./components/Contact";
import Glag from "./components/Glag";
import Hero from "./components/Hero";
import Khotoba from "./components/Khotoba";
import Path from "./components/Path";
import Sgme from "./components/Sgme";
import SkillPit from "./components/SkillPit";
import { certifications, skills } from "./data";

const App = () => {
  const { scrollYProgress } = useScroll();

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#projets">
        Aller aux projets
      </a>

      <nav className="nav" aria-label="Navigation principale">
        <a href="#top">Accueil</a>
        <a href="#projets">Projets</a>
        <a href="#parcours">Parcours</a>
        <a href="#contact">Contact</a>
        <motion.span
          className="nav-progress"
          style={{ scaleX: scrollYProgress }}
        />
      </nav>

      <Hero />

      <main id="projets">
        <Khotoba />
        <Sgme />
        <Glag />
      </main>

      <Path />

      <section className="skills" aria-labelledby="skills-title">
        <div className="wrap">
          <h2 id="skills-title">Compétences</h2>
          <p className="keys">
            {skills.map((group, index) => (
              <span key={group.title} className={`key tone-${index}`}>
                {group.title}
              </span>
            ))}
          </p>
          <SkillPit />
          <div className="columns certificates">
            <h3>Certificats Cisco</h3>
            <ul>
              {certifications.map((certificate) => (
                <li key={certificate}>{certificate}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Contact />
    </MotionConfig>
  );
};

export default App;
