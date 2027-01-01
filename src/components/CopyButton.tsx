import type { CSSProperties } from "react";
import { star } from "../motion";
import { useCopy } from "../useCopy";

const sparks = Array.from({ length: 10 }, (_, index) => {
  const angle = (index / 10) * Math.PI * 2 + 0.3;
  const reach = 62 + (index % 3) * 22;
  return {
    "--x": `${Math.cos(angle) * reach * 1.5}px`,
    "--y": `${Math.sin(angle) * reach * 0.8}px`,
  } as CSSProperties;
});

const CopyButton = ({ text }: { text: string }) => {
  const { copied, copy } = useCopy(text);

  return (
    <button className="button quiet" type="button" onClick={copy}>
      <span aria-live="polite">{copied ? "Adresse copiée" : "Copier mon adresse"}</span>
      {copied &&
        sparks.map((style, index) => (
          <svg key={index} className="spark" style={style} viewBox="0 0 40 40" aria-hidden="true">
            <path d={star} />
          </svg>
        ))}
    </button>
  );
};

export default CopyButton;
