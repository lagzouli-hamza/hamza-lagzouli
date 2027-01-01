import { Factory, GraduationCap, Server } from "lucide-react";
import { education, experiences } from "../data";
import Disclosure from "./Disclosure";
import Section from "./Section";
import Tags from "./Tags";

const icons = [Server, Factory];

const Experience = () => (
  <>
    <Section id="experience" title="Expérience">
      <ul className="entries">
        {experiences.map((job, index) => {
          const Icon = icons[index];

          return (
            <Disclosure
              key={job.role}
              title={job.role}
              detail={`${job.place}, ${job.period}`}
              defaultOpen={index === 0}
              media={
                <span className="thumb thumb-icon">
                  <Icon size={22} aria-hidden="true" />
                </span>
              }
            >
              <ul className="points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {job.tags.length > 0 && <Tags items={job.tags} />}
            </Disclosure>
          );
        })}
      </ul>
    </Section>

    <Section id="formation" title="Formation">
      <ul className="entries">
        {education.map((item) => (
          <li key={item.title} className="entry entry-plain">
            <span className="thumb thumb-icon">
              <GraduationCap size={22} aria-hidden="true" />
            </span>
            <div className="entry-text">
              <h3 className="entry-title">{item.title}</h3>
              <p className="entry-detail">
                {item.place}, {item.period}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  </>
);

export default Experience;
