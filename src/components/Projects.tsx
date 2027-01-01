import { ArrowUpRight, Mail } from "lucide-react";
import { external } from "../links";
import { projects } from "../projects";
import Disclosure from "./Disclosure";
import Section from "./Section";
import Tags from "./Tags";

const Projects = () => (
  <Section id="projets" title="Projets">
    <ul className="entries">
      {projects.map((project, index) => (
        <Disclosure
          key={project.slug}
          title={project.name}
          detail={project.summary}
          defaultOpen={index === 0}
          media={
            project.image ? (
              <img className={`thumb thumb-${project.slug}`} src={project.image.src} alt="" />
            ) : (
              <span className="thumb thumb-icon">
                <Mail size={22} aria-hidden="true" />
              </span>
            )
          }
        >
          <div className={project.slug === "khotoba" ? "beside" : undefined}>
            {project.image && (
              <figure className="shot">
                <picture>
                  {project.phoneImage && (
                    <source
                      media="(max-width: 599px)"
                      srcSet={project.phoneImage.src}
                      width={project.phoneImage.width}
                      height={project.phoneImage.height}
                    />
                  )}
                  <img
                    src={project.image.src}
                    width={project.image.width}
                    height={project.image.height}
                    alt={project.image.alt}
                    loading="lazy"
                  />
                </picture>
                {project.image.note && <figcaption>{project.image.note}</figcaption>}
              </figure>
            )}
            <div>
              <p>{project.description}</p>
              <ul className="points">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
          <Tags items={project.stack} />
          <p className="entry-links">
            {project.links.map((link) => (
              <a key={link.href} href={link.href} {...external}>
                {link.label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </p>
        </Disclosure>
      ))}
    </ul>
  </Section>
);

export default Projects;
