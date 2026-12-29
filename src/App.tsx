import cv from "./assets/CV.pdf";
import portrait from "./assets/images/hamza.webp";
import inbox from "./assets/projects/glag-boites.webp";
import inboxMobile from "./assets/projects/glag-boites-mobile.webp";
import KhotobaDoor from "./components/KhotobaDoor";
import Screen from "./components/Screen";
import SgmeScreens from "./components/SgmeScreens";
import {
  certifications,
  education,
  experiences,
  person,
  skills,
} from "./data";

const external = { target: "_blank", rel: "noopener noreferrer" };

const App = () => (
  <>
    <a className="skip" href="#projets">
      Aller aux projets
    </a>

    <header className="hero">
      <nav aria-label="Navigation principale">
        <a className="brand" href="#top">
          Hamza
        </a>
        <a href="#projets">Projets</a>
        <a href="#parcours">Parcours</a>
        <a href="#contact">Contact</a>
      </nav>

      <img
        className="portrait"
        src={portrait}
        width={960}
        height={1280}
        alt="Hamza Lagzouli, assis au bord de l’eau au crépuscule"
      />

      <div className="intro" id="top">
        <h1>
          Hamza Lagzouli, développeur full stack à Tanger.
        </h1>
        <p>
          Je construis des applications complètes avec Java, Spring Boot et
          React. J’administre aussi les serveurs et les réseaux qui les font
          tourner.
        </p>
        <div className="actions">
          <a className="button" href="#projets">
            Voir mes projets
          </a>
          <a className="button quiet" href={cv} download="CV_Hamza_Lagzouli.pdf">
            Télécharger mon CV
          </a>
        </div>
      </div>
    </header>

    <main id="projets">
      <section className="project khotoba" aria-labelledby="khotoba">
        <div className="wrap split">
          <div className="copy">
            <h2 id="khotoba">Khotoba</h2>
            <p className="lead">
              Des invitations de fiançailles marocaines que l’on ouvre comme
              une porte. Essayez.
            </p>
            <p>
              Le couple compose son invitation en français, en arabe ou en
              darija, ajoute ses invités et l’envoie par WhatsApp. Chaque
              invité reçoit un lien personnel, répond, puis garde un QR code
              pour l’entrée. Le tableau des réponses se met à jour en direct.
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
              <a
                className="button quiet"
                href={`${person.github}/khotoba`}
                {...external}
              >
                Lire le code
              </a>
            </div>
          </div>
          <KhotobaDoor />
        </div>
      </section>

      <section className="project sgme" aria-labelledby="sgme">
        <div className="wrap">
          <div className="copy columns">
            <div>
              <h2 id="sgme">SGME</h2>
              <p className="lead">
                Tout le parc informatique d’une entreprise, de l’achat à la
                réparation.
              </p>
            </div>
            <div>
              <p>
                Un employé déclare une panne, un technicien la prend en charge,
                et chaque pièce utilisée sort automatiquement du stock. Quatre
                rôles, des alertes planifiées, un journal d’audit et des
                exports CSV.
              </p>
              <p className="stack">
                Java 17, Spring Boot, Spring Security, JWT, React, MySQL
              </p>
              <div className="actions">
                <a
                  className="button"
                  href={`${person.github}/SGME-`}
                  {...external}
                >
                  Lire le code
                </a>
              </div>
            </div>
          </div>
          <SgmeScreens />
          <p className="note">Captures réalisées avec des données fictives.</p>
        </div>
      </section>

      <section className="project glag" aria-labelledby="glag">
        <div className="wrap">
          <div className="copy columns">
            <div>
              <h2 id="glag">GLAG</h2>
              <p className="lead">
                Plusieurs boîtes Gmail, une seule page, aucun mot de passe
                stocké.
              </p>
            </div>
            <div>
              <p>
                Chaque compte se connecte avec Google OAuth 2.0. Les jetons
                sont chiffrés en AES-GCM côté serveur et ne passent jamais par
                le navigateur.
              </p>
              <p className="stack">
                Java, Spring Boot, PostgreSQL, API Gmail, React
              </p>
              <div className="actions">
                <a
                  className="button"
                  href={`${person.github}/GLAG`}
                  {...external}
                >
                  Lire le code
                </a>
              </div>
            </div>
          </div>
          <Screen
            desktop={inbox}
            mobile={inboxMobile}
            alt="Tableau de bord GLAG avec trois boîtes Gmail et leurs derniers messages"
          />
          <p className="note">Capture réalisée avec des données fictives.</p>
        </div>
      </section>
    </main>

    <section className="path" id="parcours" aria-labelledby="path-title">
      <div className="wrap">
        <h2 id="path-title">Parcours</h2>

        <div className="jobs">
          {experiences.map((job) => (
            <article key={job.place}>
              <p className="period">{job.period}</p>
              <div>
                <h3>{job.role}</h3>
                <p>{job.place}</p>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
          {education.map((item) => (
            <article key={item.title}>
              <p className="period">{item.period}</p>
              <div>
                <h3>{item.title}</h3>
                <p>{item.place}</p>
              </div>
            </article>
          ))}
        </div>

        <h2>Compétences</h2>
        <dl className="skills">
          {skills.map((skill) => (
            <div key={skill.title}>
              <dt>{skill.title}</dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
          <div>
            <dt>Certificats Cisco</dt>
            <dd>
              <ul>
                {certifications.map((certificate) => (
                  <li key={certificate}>{certificate}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <footer className="contact" id="contact">
      <div className="wrap">
        <h2>Vous cherchez un développeur full stack junior ?</h2>
        <p>
          Je suis disponible. Écrivez-moi, en français, en anglais ou en arabe.
        </p>
        <a className="email" href={`mailto:${person.email}`}>
          {person.email}
        </a>
        <div className="actions">
          <a className="button" href={person.linkedin} {...external}>
            LinkedIn
          </a>
          <a className="button quiet" href={person.github} {...external}>
            GitHub
          </a>
          <a className="button quiet" href={cv} download="CV_Hamza_Lagzouli.pdf">
            Télécharger mon CV
          </a>
        </div>
      </div>
    </footer>
  </>
);

export default App;
