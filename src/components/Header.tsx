import { Moon, Search, Sun } from "lucide-react";
import type { Theme } from "../theme";
import Roller from "./Roller";

type HeaderProps = {
  theme: Theme;
  onToggleTheme: () => void;
  onSearch: () => void;
};

const Header = ({ theme, onToggleTheme, onSearch }: HeaderProps) => (
  <header className="bar">
    <div className="bar-inner">
      <a className="bar-name" href="#top">
        Hamza Lagzouli
      </a>
      <nav aria-label="Navigation principale">
        <a href="#projets">Projets</a>
        <a href="#experience">Expérience</a>
        <a href="#contact">Contact</a>
      </nav>
      <button className="search" type="button" onClick={onSearch}>
        <Search size={16} aria-hidden="true" />
        <span>Rechercher</span>
        <kbd>Ctrl K</kbd>
      </button>
      <button
        className="icon-button"
        data-theme-button
        type="button"
        aria-label={theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre"}
        onClick={onToggleTheme}
      >
        <span key={theme}>
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </span>
      </button>
    </div>
    <Roller />
  </header>
);

export default Header;
