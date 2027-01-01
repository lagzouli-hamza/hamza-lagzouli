const columns = 20;
const rows = 5;
const size = 40;

// Eight-pointed star of Moroccan zellige, on a 40 unit tile
const star = "M20 4l4.700 4.700h6.600v6.600L36 20l-4.700 4.700v6.600h-6.600L20 36l-4.700-4.700H8.700v-6.600L4 20l4.700-4.700V8.700h6.600z";
const joints = "M36 20h4M20 36v4M20 0v4M0 20h4M31.300 8.700L40 0M8.700 31.300L0 40M31.300 31.300L40 40M8.700 8.700L0 0";

// A few tiles stay coloured
const painted = new Set([7, 24, 28, 46, 49, 53, 65, 71, 88]);

const tiles = Array.from({ length: columns * rows }, (_, index) => ({
  x: (index % columns) * size,
  y: Math.floor(index / columns) * size,
}));

// Tiles light up under the pointer, then fade
const Cover = () => (
  <svg
    className="cover"
    viewBox={`0 0 ${columns * size} ${rows * size}`}
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    {tiles.map(({ x, y }, index) => (
      <g
        key={`${x}-${y}`}
        className={painted.has(index) ? "is-painted" : undefined}
        transform={`translate(${x} ${y})`}>
        <rect width={size} height={size} fill="transparent" />
        <path className="cover-joints" d={joints} />
        <path className="cover-star" d={star} />
      </g>
    ))}
  </svg>
);

export default Cover;
