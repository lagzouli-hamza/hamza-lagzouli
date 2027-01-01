import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type DisclosureProps = {
  media: ReactNode;
  title: string;
  detail: string;
  defaultOpen?: boolean;
  children: ReactNode;
};

const Disclosure = ({ media, title, detail, defaultOpen = false, children }: DisclosureProps) => {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <li className={open ? "entry is-open" : "entry"}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="entry-media">{media}</span>
          <span className="entry-text">
            <span className="entry-title">{title}</span>
            <span className="entry-detail">{detail}</span>
          </span>
          <ChevronDown className="entry-arrow" size={18} aria-hidden="true" />
        </button>
      </h3>
      <div className="entry-fold" id={id} inert={!open}>
        <div>
          <div className="entry-body">{children}</div>
        </div>
      </div>
    </li>
  );
};

export default Disclosure;
