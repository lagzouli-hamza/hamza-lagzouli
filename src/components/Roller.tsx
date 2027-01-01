import { useEffect, useRef } from "react";
import { star } from "../motion";

// A star that rolls along the header line as the page scrolls
const Roller = () => {
  const track = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;

    const place = () => {
      const element = track.current;
      if (!element) return;
      const page = document.documentElement;
      const length = page.scrollHeight - window.innerHeight;
      const progress = length > 0 ? Math.min(Math.max(window.scrollY / length, 0), 1) : 0;
      const diameter = 18;
      const distance = progress * (element.clientWidth - diameter);

      element.style.setProperty("--distance", `${distance}px`);
      element.style.setProperty("--turn", `${(distance / diameter) * 2}rad`);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(place);
    };

    place();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <span className="roller" ref={track} aria-hidden="true">
      <svg viewBox="4 4 32 32" width={18} height={18}>
        <path d={star} />
      </svg>
    </span>
  );
};

export default Roller;
