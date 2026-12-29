import { useEffect, useRef, useState } from "react";
import { projects } from "../projects";

const prefix = "#etude-";
const read = () =>
  projects.findIndex((project) => prefix + project.slug === window.location.hash);

// The address decides what is open, so a study can be shared and the
// phone's back button closes it
const CaseStudy = () => {
  const [index, setIndex] = useState(read);
  const dialog = useRef<HTMLDialogElement>(null);
  const cameFromPage = useRef(false);

  useEffect(() => {
    const sync = () => setIndex(read());
    const remember = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.(`a[href^="${prefix}"]`);
      if (!link || dialog.current?.contains(link)) return;
      cameFromPage.current = true;
      dialog.current?.style.setProperty("--from-x", `${event.clientX}px`);
      dialog.current?.style.setProperty("--from-y", `${event.clientY}px`);
    };

    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    document.addEventListener("click", remember, true);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
      document.removeEventListener("click", remember, true);
    };
  }, []);

  const open = index >= 0;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    document.documentElement.classList.toggle("is-reading", open);
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
    if (open) element.scrollTop = 0;
  }, [open, index]);

  const close = () => {
    if (cameFromPage.current) {
      cameFromPage.current = false;
      window.history.back();
      return;
    }
    window.history.replaceState(null, "", window.location.pathname);
    setIndex(-1);
  };

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <dialog
      ref={dialog}
      className={`study ${project ? `is-${project.slug}` : ""}`}
      aria-labelledby="study-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
    >
      {project && (
        <article className="wrap" key={project.slug}>
          <div className="study-bar">
            <button type="button" onClick={close}>
              Fermer
            </button>
          </div>
          <header>
            <h2 id="study-title">{project.name}</h2>
            <p className="lead">{project.need}</p>
            <p className="stack">{project.stack}</p>
          </header>

          <h3>Comment ça marche</h3>
          <ol className="study-steps">
            {project.steps.map((step) => (
              <li key={step.title}>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <h3>Deux choix techniques</h3>
          <div className="study-choices">
            {project.choices.map((choice) => (
              <section key={choice.title}>
                <h4>{choice.title}</h4>
                <p>{choice.text}</p>
              </section>
            ))}
          </div>

          <a
            className="study-next"
            href={prefix + next.slug}
            onClick={(event) => {
              event.preventDefault();
              window.history.replaceState(null, "", prefix + next.slug);
              setIndex(read());
            }}
          >
            <span>Projet suivant</span>
            <strong>{next.name}</strong>
          </a>
        </article>
      )}
    </dialog>
  );
};

export default CaseStudy;
