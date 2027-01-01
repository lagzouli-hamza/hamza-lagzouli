import { useEffect, useState } from "react";

const zone = "Africa/Casablanca";

const clock = (date: Date, timeZone?: string) => {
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
  const here = clock(date, zone);
  const visitor = clock(date);
  let gap = here.minutes - visitor.minutes;

  // The two places can be on different calendar days
  if (here.day !== visitor.day) gap += gap < 0 ? 1440 : -1440;
  if (gap === 0) return "même heure que vous";

  const hours = (Math.abs(gap) / 60).toLocaleString("fr-FR");
  return `${hours}\u00a0h de ${gap > 0 ? "plus" : "moins"} que vous`;
};

const LocalTime = () => {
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
    <>
      {time} <span className="muted">({describeGap(now)})</span>
    </>
  );
};

export default LocalTime;
