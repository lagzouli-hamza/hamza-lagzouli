import { useEffect, useRef, type PointerEvent } from "react";
import { prefersStill, star } from "../motion";

const columns = 20;
const rows = 5;
const size = 40;
const joints =
  "M36 20h4M20 36v4M20 0v4M0 20h4M31.300 8.700L40 0M8.700 31.300L0 40M31.300 31.300L40 40M8.700 8.700L0 0";

// A few tiles stay coloured
const painted = new Set([7, 24, 28, 46, 49, 53, 65, 71, 88]);

const tiles = Array.from({ length: columns * rows }, (_, index) => ({
  column: index % columns,
  row: Math.floor(index / columns),
}));

// Zellige wall: a wave turns the stars, from the tile you touch
const Cover = () => {
  const wall = useRef<SVGSVGElement>(null);

  const ripple = (column: number, row: number, isFirst = false) => {
    if (prefersStill()) return;

    wall.current?.querySelectorAll(".cover-star").forEach((element, index) => {
      const tile = tiles[index];
      const distance = Math.hypot(tile.column - column, tile.row - row);

      element.animate(
        [
          { transform: isFirst ? "rotate(-90deg) scale(0)" : "none" },
          {
            transform: "rotate(45deg) scale(0.6)",
            fill: "var(--accent)",
            stroke: "var(--accent)",
            offset: 0.4,
          },
          { transform: "rotate(90deg)" },
        ],
        {
          duration: 1000,
          delay: distance * 65,
          easing: "ease-in-out",
          fill: "backwards",
        },
      );
    });
  };

  useEffect(() => {
    const element = wall.current;
    if (!element) return;

    let isVisible = true;
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(element);
    ripple(2, 4, true);

    const timer = window.setInterval(() => {
      if (!isVisible || document.hidden) return;
      ripple(Math.random() * columns, Math.random() * rows);
    }, 7000);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const touch = (event: PointerEvent<SVGSVGElement>) => {
    const matrix = event.currentTarget.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      matrix.inverse(),
    );
    ripple(point.x / size - 0.5, point.y / size - 0.5);
  };

  return (
    <svg
      ref={wall}
      className="cover"
      viewBox={`0 0 ${columns * size} ${rows * size}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      onPointerDown={touch}
    >
      {tiles.map(({ column, row }, index) => (
        <g
          key={index}
          className={painted.has(index) ? "is-painted" : undefined}
          transform={`translate(${column * size} ${row * size})`}
        >
          <rect width={size} height={size} fill="transparent" />
          <path className="cover-joints" d={joints} />
          <path className="cover-star" d={star} />
        </g>
      ))}
    </svg>
  );
};

export default Cover;
