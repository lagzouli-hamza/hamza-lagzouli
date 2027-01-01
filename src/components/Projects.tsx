import { useEffect, useRef, useState, type PointerEvent } from "react";
import { flushSync } from "react-dom";
import { prefersStill } from "../motion";
import { projects } from "../projects";
import ProjectLinks from "./ProjectLinks";
import ProjectSheet from "./ProjectSheet";
import ProjectStage from "./ProjectStage";
import Section from "./Section";
import Tags from "./Tags";

const prefix = "#projet-";
const read = () =>
  projects.find((project) => prefix + project.slug === window.location.hash);

const tilt = (event: PointerEvent<HTMLElement>) => {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  event.currentTarget.style.setProperty("--tilt-x", `${y * -7}deg`);
  event.currentTarget.style.setProperty("--tilt-y", `${x * 7}deg`);
  event.currentTarget.style.setProperty("--shift", `${x * -14}px`);
};

const settle = (event: PointerEvent<HTMLElement>) => {
  for (const name of ["--tilt-x", "--tilt-y", "--shift"]) {
    event.currentTarget.style.removeProperty(name);
  }
};

// The address decides which sheet is open: it can be shared, and the
// phone's back button closes it
const Projects = () => {
  const [open, setOpen] = useState(read);
  const shown = useRef(open);
  const cameFromPage = useRef(false);

  const show = (next = read()) => {
    const moving = next ?? shown.current;
    if (next === shown.current) return;
    shown.current = next;

    const card = document.querySelector<HTMLElement>(`#carte-${moving?.slug} .stage`);
    if (!card || prefersStill() || !document.startViewTransition) {
      setOpen(next);
      return;
    }

    // The card's picture travels to the sheet, and back
    if (next) card.style.viewTransitionName = "stage";
    const transition = document.startViewTransition(() => {
      card.style.viewTransitionName = next ? "" : "stage";
      flushSync(() => setOpen(next));
    });
    transition.finished.finally(() => {
      card.style.viewTransitionName = "";
    });
  };

  useEffect(() => {
    const sync = () => show();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const close = () => {
    if (cameFromPage.current) {
      cameFromPage.current = false;
      window.history.back();
      return;
    }
    window.history.replaceState(null, "", window.location.pathname);
    show(undefined);
  };

  return (
    <Section id="projets" title="Projets">
      <ul className="cards">
        {projects.map((project) => (
          <li key={project.slug} id={`carte-${project.slug}`}>
            <article className="card" onPointerMove={tilt} onPointerLeave={settle}>
              <ProjectStage project={project} />
              <div className="card-body">
                <h3>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => {
                      cameFromPage.current = true;
                      window.history.pushState(null, "", prefix + project.slug);
                      show(project);
                    }}
                  >
                    {project.name}
                  </button>
                  {project.status && <span className="status">{project.status}</span>}
                </h3>
                <p>{project.summary}</p>
                <Tags items={project.stack.slice(0, 4)} />
                <ProjectLinks project={project} />
              </div>
            </article>
          </li>
        ))}
      </ul>
      <ProjectSheet project={open} onClose={close} />
    </Section>
  );
};

export default Projects;
