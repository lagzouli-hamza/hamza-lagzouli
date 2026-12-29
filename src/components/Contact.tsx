import { useState } from "react";
import cv from "../assets/CV.pdf";
import { person } from "../data";
import { external } from "../links";
import Strait from "./Strait";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="contact" id="contact">
      <Strait />
      <div className="wrap">
        <h2>On construit quelque chose{"\u00a0"}?</h2>
        <p>
          Je cherche un poste de développeur full stack junior. Écrivez-moi en
          français, en anglais ou en arabe.
        </p>
        <a className="email" href={`mailto:${person.email}`}>
          {person.email}
        </a>
        <div className="actions">
          <button className="button" type="button" onClick={copy}>
            <span aria-live="polite">
              {copied ? "Adresse copiée" : "Copier l’adresse"}
            </span>
          </button>
          <a className="button quiet" href={person.linkedin} {...external}>
            LinkedIn
          </a>
          <a className="button quiet" href={person.github} {...external}>
            GitHub
          </a>
          <a className="button quiet" href={cv} download="CV_Hamza_Lagzouli.pdf">
            CV
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
