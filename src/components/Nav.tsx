import { useEffect, useState } from "react";
import { motion, useScroll } from "motion/react";

const links = [
  { id: "top", label: "Accueil" },
  { id: "projets", label: "Projets" },
  { id: "parcours", label: "Parcours" },
  { id: "contact", label: "Contact" },
];

const Nav = () => {
  const [current, setCurrent] = useState("top");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // Whichever section crosses the middle of the screen is the current one
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );

    for (const { id } of links) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="nav" aria-label="Navigation principale">
      {links.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={current === id ? "location" : undefined}
        >
          {current === id && (
            <motion.span
              className="nav-pill"
              layoutId="nav-pill"
              transition={{ type: "spring", stiffness: 420, damping: 36 }}
            />
          )}
          <span>{label}</span>
        </a>
      ))}
      <motion.span className="nav-progress" style={{ scaleX: scrollYProgress }} />
    </nav>
  );
};

export default Nav;
