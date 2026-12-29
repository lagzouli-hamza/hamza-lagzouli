import { person } from "../data";
import { external } from "../links";
import Flow from "./Flow";

const Glag = () => (
  <section className="glag" id="projet-glag" aria-labelledby="glag">
    <div className="wrap split">
      <div>
        <h2 id="glag">GLAG</h2>
        <p className="lead">
          Plusieurs boîtes Gmail réunies sur une seule page.
        </p>
        <p>
          Chaque compte se connecte avec Google OAuth 2.0. Les jetons sont
          chiffrés en AES-GCM côté serveur et ne passent jamais par le
          navigateur.
        </p>
        <p className="stack">Java, Spring Boot, PostgreSQL, API Gmail, React</p>
        <div className="actions">
          <a className="button" href="#etude-glag">
            Comment c’est construit
          </a>
          <a className="button quiet" href={`${person.github}/GLAG`} {...external}>
            Lire le code
          </a>
        </div>
      </div>

      <Flow />
    </div>
  </section>
);

export default Glag;
