import { useEffect, useState } from "react";
import { Award } from "lucide-react";
import Cover from "./components/Cover";
import Experience from "./components/Experience";
import Header from "./components/Header";
import Overview from "./components/Overview";
import Palette from "./components/Palette";
import Profile from "./components/Profile";
import Projects from "./components/Projects";
import Section from "./components/Section";
import Tags from "./components/Tags";
import { certifications, otherSkills, person } from "./data";
import { technologies } from "./technologies";
import { useTheme } from "./theme";
import { useCopy } from "./useCopy";

const App = () => {
  const { theme, toggle } = useTheme();
  const [isSearching, setIsSearching] = useState(false);
  const { copied, copy } = useCopy(person.email);

  useEffect(() => {
    const open = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsSearching((value) => !value);
      }
    };
    window.addEventListener("keydown", open);
    return () => window.removeEventListener("keydown", open);
  }, []);

  return (
    <>
      <a className="skip" href="#projets">
        Aller aux projets
      </a>
      <Header theme={theme} onToggleTheme={toggle} onSearch={() => setIsSearching(true)} />

      <main className="column" id="top">
        <Cover />
        <Profile />
        <Overview />

        <Section id="a-propos" title="À propos">
          <div className="prose">
            <p>
              Je construis des applications web complètes : l’API et la
              sécurité avec <strong>Java et Spring Boot</strong>, l’interface
              avec <strong>React</strong>, la base de données avec{" "}
              <strong>MySQL</strong> ou <strong>PostgreSQL</strong>.
            </p>
            <p>
              Trois ans en entreprise à Tanger m’ont appris l’autre côté :
              configurer les serveurs et le réseau, aider les utilisateurs et
              automatiser ce qui leur faisait perdre du temps.
            </p>
          </div>
        </Section>

        <Projects />
        <Experience />

        <Section id="technologies" title="Technologies">
          <ul className="stack">
            {technologies.map(({ name, icon }) => (
              <li key={name}>
                <img className={`tech-${name.toLowerCase()}`} src={icon} width={24} height={24} alt="" />
                {name}
              </li>
            ))}
          </ul>
          <div className="also">
            <Tags items={otherSkills} />
          </div>
        </Section>

        <Section id="certificats" title="Certificats">
          <ul className="entries">
            {certifications.map(({ title, issuer }) => (
              <li key={title} className="entry entry-plain entry-small">
                <Award size={20} aria-hidden="true" />
                <div className="entry-text">
                  <h3 className="entry-title">{title}</h3>
                  <p className="entry-detail">{issuer}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <div className="prose">
            <p>
              Vous cherchez un développeur full stack junior ? Écrivez-moi en
              français, en anglais ou en arabe.
            </p>
            <p className="actions">
              <a className="button" href={`mailto:${person.email}`}>
                M’écrire
              </a>
              <button className="button quiet" type="button" onClick={copy}>
                <span aria-live="polite">
                  {copied ? "Adresse copiée" : "Copier mon adresse"}
                </span>
              </button>
            </p>
          </div>
        </Section>
      </main>

      <footer>
        <p>Conçu et développé par Hamza Lagzouli, à Tanger.</p>
      </footer>

      <Palette
        open={isSearching}
        onClose={() => setIsSearching(false)}
        onToggleTheme={toggle}
      />
    </>
  );
};

export default App;
