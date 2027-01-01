import { ArrowUpRight } from "lucide-react";
import { external } from "../links";
import type { Project } from "../projects";

const ProjectLinks = ({ project }: { project: Project }) => {
  if (project.links.length === 0) return null;

  return (
    <p className="entry-links">
      {project.links.map((link) => (
        <a key={link.href} href={link.href} {...external}>
          {link.label}
          <span className="hidden"> de {project.name}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      ))}
    </p>
  );
};

export default ProjectLinks;
