import { useRef } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";

type LanternProps = {
  isNight: boolean;
  onPull: () => void;
};

const star = "M0-7l1.9 2.4 3-.3-.3 3L7 0 4.600 1.900l.3 3-3-.3L0 7l-1.900-2.400-3 .3.3-3L-7 0l2.400-1.900-.3-3 3 .3z";

// A lantern on a cord: pulling it (or pressing it) turns the scene to night
const Lantern = ({ isNight, onPull }: LanternProps) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const wasDragged = useRef(false);
  const cord = useTransform([x, y], ([dx, dy]: number[]) => `M30 -400L${30 + dx} ${4 + dy}`);
  const lean = useTransform(x, [-60, 60], [14, -14]);

  const press = () => {
    if (wasDragged.current) {
      wasDragged.current = false;
      return;
    }
    animate(y, [0, 26, 0], { duration: 0.5, ease: "easeOut" });
    onPull();
  };

  return (
    <div className={isNight ? "lantern is-lit" : "lantern"}>
      <svg className="lantern-cord" viewBox="0 0 60 84" aria-hidden="true">
        <motion.path d={cord} />
      </svg>
      <motion.button
        type="button"
        aria-label={isNight ? "Revoir le soleil" : "Voir la nuit"}
        style={{ x, y, rotate: lean }}
        drag
        dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
        dragElastic={{ top: 0.05, right: 0.3, bottom: 0.55, left: 0.3 }}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 9 }}
        onPointerDown={() => {
          wasDragged.current = false;
        }}
        onDragStart={() => {
          wasDragged.current = true;
        }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 30) onPull();
        }}
        onClick={press}
      >
        <svg viewBox="0 0 60 84" aria-hidden="true">
          <circle className="lantern-metal" cx="30" cy="6" r="4" />
          <path className="lantern-metal" d="M30 9c3 7 15 9 17 19H13C15 18 27 16 30 9z" />
          <path className="lantern-glass" d="M12 31h36l5 24-9 15H16L7 55z" />
          <path className="lantern-lines" d="M22 31l-2 24 4 15M38 31l2 24-4 15M7 55h46" />
          <path className="lantern-star" transform="translate(30 44)" d={star} />
          <path className="lantern-metal" d="M10 28h40v4H10zM15 69h30l-4 6H19zM27 75h6l-3 8z" />
        </svg>
      </motion.button>
      <span className="lantern-hint" aria-hidden="true">
        {isNight ? "Encore" : "Tirez"}
      </span>
    </div>
  );
};

export default Lantern;
