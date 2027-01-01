import { useEffect, useRef } from "react";
import { prefersStill, star } from "../motion";

// The pointer itself is a CSS cursor. This outline trails behind it and
// opens up over anything that can be clicked
const Cursor = () => {
  const halo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = halo.current;
    if (!element || prefersStill() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const target = { x: 0, y: 0 };
    const place = { x: 0, y: 0 };
    let frame = 0;
    let isShown = false;

    const draw = () => {
      const gapX = target.x - place.x;
      const gapY = target.y - place.y;
      place.x += gapX * 0.18;
      place.y += gapY * 0.18;
      element.style.translate = `${place.x}px ${place.y}px`;
      element.style.rotate = `${(place.x + place.y) * 0.45}deg`;
      // Rest once the outline has caught up
      frame = Math.hypot(gapX, gapY) > 0.1 ? requestAnimationFrame(draw) : 0;
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!isShown) {
        Object.assign(place, target);
        isShown = true;
        element.classList.add("is-shown");
      }
      const isActive = Boolean(
        (event.target as Element).closest?.("a, button, .card, .cover, [role='option']"),
      );
      element.classList.toggle("is-active", isActive);
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const press = () => element.classList.add("is-pressed");
    const release = () => element.classList.remove("is-pressed");
    const leave = () => {
      isShown = false;
      element.classList.remove("is-shown");
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="halo" ref={halo} aria-hidden="true">
      <svg viewBox="2 2 36 36">
        <path d={star} />
      </svg>
    </div>
  );
};

export default Cursor;
