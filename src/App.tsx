import { MotionConfig } from "motion/react";
import Brief from "./components/Brief";
import CaseStudy from "./components/CaseStudy";
import Contact from "./components/Contact";
import Glag from "./components/Glag";
import Hero from "./components/Hero";
import Khotoba from "./components/Khotoba";
import Nav from "./components/Nav";
import Path from "./components/Path";
import Projects from "./components/Projects";
import Sgme from "./components/Sgme";
import SkillPit from "./components/SkillPit";
import { certifications, skills } from "./data";

const App = () => (
  <MotionConfig reducedMotion="user">
    <a className="skip" href="#projets">
      Aller aux projets
    </a>

    <Nav />

    <Hero />
    <Brief />

    <main id="projets">
      <Projects />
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
    <CaseStudy />
  </MotionConfig>
);

export default App;
