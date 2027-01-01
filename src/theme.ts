import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

const read = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

// The first theme is set in index.html, before anything is painted
export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(read);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0d131c" : "#ffffff");
  }, [theme]);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing: the choice simply lasts for this visit
    }
  };

  return { theme, toggle };
};
