import {
  BriefcaseBusiness,
  Clock,
  Code,
  Contact,
  Download,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
} from "lucide-react";
import cv from "../assets/CV.pdf";
import linkedin from "../assets/icons/linkedin.svg";
import { person } from "../data";
import { external } from "../links";
import GitHubMark from "./GitHubMark";
import LocalTime from "./LocalTime";

const Overview = () => (
  <>
    <section className="panel" aria-label="En bref">
      <ul className="facts">
        <li>
          <Code aria-hidden="true" />
          Trois ans d’expérience en informatique
        </li>
        <li>
          <BriefcaseBusiness aria-hidden="true" />
          Cherche un poste junior
        </li>
        <li>
          <MapPin aria-hidden="true" />
          Tanger, Maroc
        </li>
        <li>
          <Clock aria-hidden="true" />
          <span>
            <LocalTime />
          </span>
        </li>
        <li>
          <GraduationCap aria-hidden="true" />
          Licence en génie informatique
        </li>
        <li>
          <Languages aria-hidden="true" />
          Arabe, français, anglais
        </li>
        <li>
          <Mail aria-hidden="true" />
          <a href={`mailto:${person.email}`}>{person.email}</a>
        </li>
      </ul>
    </section>

    <section className="panel panel-flush" aria-label="Liens">
      <ul className="links">
        <li>
          <a href={person.linkedin} {...external}>
            <img src={linkedin} width={36} height={36} alt="" />
            <span>
              <strong>LinkedIn</strong>
              <span>hamza-lagzouli</span>
            </span>
          </a>
        </li>
        <li>
          <a href={person.github} {...external}>
            <GitHubMark />
            <span>
              <strong>GitHub</strong>
              <span>lagzouli-hamza</span>
            </span>
          </a>
        </li>
        <li>
          <a href={cv} download="CV_Hamza_Lagzouli.pdf">
            <span className="link-icon">
              <Download size={20} aria-hidden="true" />
            </span>
            <span>
              <strong>Mon CV</strong>
              <span>Télécharger le PDF</span>
            </span>
          </a>
        </li>
        <li>
          <a href="/hamza-lagzouli.vcf" download>
            <span className="link-icon">
              <Contact size={20} aria-hidden="true" />
            </span>
            <span>
              <strong>Mon contact</strong>
              <span>Enregistrer la fiche</span>
            </span>
          </a>
        </li>
      </ul>
    </section>
  </>
);

export default Overview;
