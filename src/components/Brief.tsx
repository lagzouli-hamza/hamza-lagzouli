import { useEffect, useState } from "react";
import { person } from "../data";

const zone = "Africa/Casablanca";

const minutesIn = (date: Date, timeZone?: string) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const read = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);

  return { day: read("day"), minutes: read("hour") * 60 + read("minute") };
};

const describeGap = (date: Date) => {
  const here = minutesIn(date, zone);
  const visitor = minutesIn(date);
  let gap = here.minutes - visitor.minutes;

  // The two places can be on different calendar days
  if (here.day !== visitor.day) gap += gap < 0 ? 1440 : -1440;
  if (gap === 0) return "même heure que chez vous";

  const hours = (Math.abs(gap) / 60).toLocaleString("fr-FR");
  return `${hours}\u00a0h de ${gap > 0 ? "plus" : "moins"} que chez vous`;
};

const Brief = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 10_000);
    return () => window.clearInterval(timer);
  }, []);

  const time = now.toLocaleTimeString("fr-FR", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="brief" aria-labelledby="brief-title">
      <div className="wrap">
        <h2 id="brief-title">En bref</h2>
        <dl>
          <div>
            <dt>Poste recherché</dt>
            <dd>Développeur full stack junior</dd>
          </div>
          <div>
            <dt>Je travaille avec</dt>
            <dd>Java, Spring Boot, React</dd>
          </div>
          <div>
            <dt>Tanger, Maroc</dt>
            <dd>
              {time}
              <small>{describeGap(now)}</small>
            </dd>
          </div>
          <div>
            <dt>Langues</dt>
            <dd>Arabe, français, anglais</dd>
          </div>
        </dl>
        <div className="actions">
          <a className="button" href={`mailto:${person.email}`}>
            M’écrire
          </a>
          <a className="button quiet" href="/hamza-lagzouli.vcf" download>
            Enregistrer mon contact
          </a>
        </div>
      </div>
    </section>
  );
};

export default Brief;
