import { useState } from "react";
import { commitsByDay, commitsByRepo } from "../activity";
import { person } from "../data";
import { external } from "../links";
import Section from "./Section";

const weekdays = ["Lun", "", "Mer", "", "Ven", "", "Dim"];
const days = Array.from({ length: 31 }, (_, index) => index + 1);
const total = commitsByRepo.reduce((sum, { count }) => sum + count, 0);

const level = (count: number) =>
  count === 0 ? 0 : count < 3 ? 1 : count < 8 ? 2 : count < 15 ? 3 : 4;

const describe = (day: number) => {
  const count = commitsByDay[day] ?? 0;
  const date = `${day === 1 ? "1er" : day} décembre`;
  if (count === 0) return `${date} : aucun commit`;
  return `${date} : ${count} commit${count > 1 ? "s" : ""}`;
};

const Activity = () => {
  const [day, setDay] = useState<number>();

  return (
    <Section id="activite" title="Activité GitHub">
      <div className="activity">
        <div>
          <div
            className="calendar"
            role="img"
            aria-label={`${total} commits en décembre 2026, du 20 au 29 : ${Object.keys(commitsByDay)
              .map((key) => describe(Number(key)))
              .join(", ")}`}
            onPointerLeave={() => setDay(undefined)}
          >
            {weekdays.map((name, index) => (
              <span key={index} className="weekday">
                {name}
              </span>
            ))}
            {days.map((value) => (
              <span
                key={value}
                className="day"
                data-level={level(commitsByDay[value] ?? 0)}
                // The 1st of December 2026 is a Tuesday
                style={value === 1 ? { gridRowStart: 2 } : undefined}
                onPointerEnter={() => setDay(value)}
              />
            ))}
          </div>
          <p className="scale" aria-hidden="true">
            Moins
            {[0, 1, 2, 3, 4].map((value) => (
              <span key={value} className="day" data-level={value} />
            ))}
            Plus
          </p>
        </div>

        <ul className="repos">
          {commitsByRepo.map(({ name, repo, count }) => (
            <li key={repo}>
              <a href={`${person.github}/${repo}`} {...external}>
                {name}
              </a>
              <span>
                {count}
                <span className="hidden"> commits</span>
              </span>
            </li>
          ))}
        </ul>

        <p className="activity-note">
          {day ? (
            describe(day)
          ) : (
            <>
              {total} commits en décembre 2026 sur{" "}
              <a href={person.github} {...external}>
                GitHub
              </a>
            </>
          )}
        </p>
      </div>
    </Section>
  );
};

export default Activity;
