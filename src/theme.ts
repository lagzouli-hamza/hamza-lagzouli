import { useState } from "react";
import { flushSync } from "react-dom";
import { prefersStill } from "./motion";

export type Theme = "light" | "dark";

const read = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

const paint = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#0d131c" : "#ffffff");
};

// The new theme spreads in a circle from the button
const spread = (ready: Promise<void>) => {
  const box = document.querySelector("[data-theme-button]")?.getBoundingClientRect();
  const x = box ? box.left + box.width / 2 : window.innerWidth;
  const y = box ? box.top + box.height / 2 : 0;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 650,
          easing: "cubic-bezier(.5, 0, .2, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {
      // The browser skipped the transition: the theme has still changed
    });
};

// The first theme is set in index.html, before anything is painted
export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(read);

  const toggle = () => {
    const next = read() === "dark" ? "light" : "dark";
    const apply = () => {
      flushSync(() => setTheme(next));
      paint(next);
    };

    if (prefersStill() || !document.startViewTransition) apply();
    else spread(document.startViewTransition(apply).ready);

    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing: the choice simply lasts for this visit
    }
  };

  return { theme, toggle };
};
