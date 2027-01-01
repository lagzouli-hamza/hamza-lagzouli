import { useEffect, useRef, useState, type CSSProperties } from "react";
import { technologies } from "../technologies";

const Stack = () => {
  const list = useRef<HTMLUListElement>(null);
  const [isSeen, setIsSeen] = useState(false);

  useEffect(() => {
    if (!list.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsSeen(true);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(list.current);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={list} className={isSeen ? "stack is-seen" : "stack"}>
      {technologies.map(({ name, icon }, index) => (
        <li key={name} style={{ "--order": index } as CSSProperties}>
          <img className={`tech-${name.toLowerCase()}`} src={icon} width={24} height={24} alt="" />
          {name}
        </li>
      ))}
    </ul>
  );
};

export default Stack;
