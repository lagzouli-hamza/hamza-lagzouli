import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { person } from "../data";
import { projects } from "../projects";

type PaletteProps = {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
};

type Command = { label: string; run: () => void };

const visit = (address: string) => () => {
  window.location.href = address;
};

const plain = (text: string) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const Palette = ({ open, onClose, onToggleTheme }: PaletteProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const commands: Command[] = [
    { label: "Aller aux projets", run: visit("#projets") },
    { label: "Aller à l’expérience", run: visit("#experience") },
    { label: "Aller aux technologies", run: visit("#technologies") },
    { label: "Aller aux certificats", run: visit("#certificats") },
    { label: `Écrire à ${person.email}`, run: visit(`mailto:${person.email}`) },
    { label: "Changer de thème", run: onToggleTheme },
    { label: "Ouvrir LinkedIn", run: () => window.open(person.linkedin, "_blank", "noopener") },
    { label: "Ouvrir GitHub", run: () => window.open(person.github, "_blank", "noopener") },
    ...projects.filter(({ links }) => links.length > 0).map(({ name, links }) => ({
      label: `Lire le code de ${name}`,
      run: () => window.open(links[links.length - 1].href, "_blank", "noopener"),
    })),
  ];
  const results = commands.filter(({ label }) => plain(label).includes(plain(query)));

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  const finish = () => {
    setQuery("");
    setActive(0);
    onClose();
  };

  const choose = (command?: Command) => {
    if (!command) return;
    dialog.current?.close();
    command.run();
  };

  return (
    <dialog
      ref={dialog}
      className="palette"
      aria-label="Rechercher sur le site"
      onClose={finish}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
    >
      <label className="palette-field">
        <Search size={18} aria-hidden="true" />
        <input
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={results[active] && `palette-${active}`}
          aria-label="Rechercher"
          placeholder="Que cherchez-vous ?"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={(event) => {
            const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
            if (step && results.length > 0) {
              event.preventDefault();
              setActive((active + step + results.length) % results.length);
            }
            if (event.key === "Enter") choose(results[active]);
          }}
        />
      </label>
      <ul id="palette-list" role="listbox" aria-label="Actions">
        {results.map((command, index) => (
          <li
            key={command.label}
            id={`palette-${index}`}
            role="option"
            aria-selected={index === active}
            onPointerMove={() => setActive(index)}
            onClick={() => choose(command)}
          >
            {command.label}
          </li>
        ))}
      </ul>
      {results.length === 0 && (
        <p className="palette-empty">Aucun résultat. Essayez « projets » ou « GitHub ».</p>
      )}
    </dialog>
  );
};

export default Palette;
