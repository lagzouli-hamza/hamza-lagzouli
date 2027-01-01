import { useEffect, useRef, type PointerEvent } from "react";
import { prefersStill } from "../motion";

const name = "Hamza Lagzouli";
const normal = 750;

// The font is variable: letters gain weight in a wave, then under the pointer
const Name = () => {
  const title = useRef<HTMLHeadingElement>(null);

  const letters = () =>
    Array.from(title.current?.querySelectorAll<HTMLElement>("[data-letter]") ?? []);

  const wave = () => {
    if (prefersStill()) return;
    letters().forEach((letter, index) => {
      letter.animate(
        [
          { fontWeight: normal },
          { fontWeight: 200, offset: 0.3 },
          { fontWeight: 900, offset: 0.65 },
          { fontWeight: normal },
        ],
        { duration: 1100, delay: index * 55, easing: "ease-in-out" },
      );
    });
  };

  useEffect(wave, []);

  const follow = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || prefersStill()) return;
    for (const letter of letters()) {
      const box = letter.getBoundingClientRect();
      const distance = Math.abs(event.clientX - box.left - box.width / 2);
      letter.style.fontWeight = String(Math.round(900 - Math.min(distance / 110, 1) * 620));
    }
  };

  const rest = () => {
    for (const letter of letters()) letter.style.fontWeight = "";
  };

  return (
    <h1
      ref={title}
      onPointerMove={follow}
      onPointerLeave={rest}
      onPointerDown={(event) => event.pointerType !== "mouse" && wave()}
    >
      <span className="hidden">{name}</span>
      <span aria-hidden="true">
        {[...name].map((letter, index) => (
          <span key={index} data-letter>
            {letter}
          </span>
        ))}
      </span>
    </h1>
  );
};

export default Name;
