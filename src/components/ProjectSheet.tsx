import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Project } from "../projects";
import ProjectLinks from "./ProjectLinks";
import ProjectStage from "./ProjectStage";
import Tags from "./Tags";

type ProjectSheetProps = {
  project?: Project;
  onClose: () => void;
};

const ProjectSheet = ({ project, onClose }: ProjectSheetProps) => {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    document.documentElement.classList.toggle("is-reading", Boolean(project));
    if (project && !element.open) {
      element.showModal();
      element.scrollTop = 0;
    }
    if (!project && element.open) element.close();
  }, [project]);

  return (
    <dialog
      ref={dialog}
      className="sheet"
      aria-labelledby="sheet-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      {project && (
        <article>
          <button className="sheet-close" type="button" aria-label="Fermer" onClick={onClose}>
            <X size={20} />
          </button>
          <ProjectStage project={project} />
          <div className="sheet-body">
            <h2 id="sheet-title">
              {project.name}
              {project.status && <span className="status">{project.status}</span>}
            </h2>
            <p>{project.description}</p>
            <ul className="points">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {project.screen && (
              <figure className="shot">
                <picture>
                  <source
                    media="(max-width: 599px)"
                    srcSet={project.screen.phoneSrc}
                    width={780}
                    height={1056}
                  />
                  <img src={project.screen.src} width={2040} height={1275} alt={project.screen.alt} />
                </picture>
                <figcaption>{project.screen.note}</figcaption>
              </figure>
            )}
            <Tags items={project.stack} />
            <ProjectLinks project={project} />
          </div>
        </article>
      )}
    </dialog>
  );
};

export default ProjectSheet;
