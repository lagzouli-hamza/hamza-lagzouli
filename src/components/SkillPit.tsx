import { useEffect, useRef } from "react";
import { skills } from "../data";

const items = skills.flatMap((group, index) =>
  group.items.map((name) => ({ name, group: index })),
);

// Skills fall into a pit and can be thrown around
const SkillPit = () => {
  const pitRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const pit = pitRef.current;

    if (!pit || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let stop = () => {};
    let cancelled = false;

    const start = async () => {
      const { default: Matter } = await import("matter-js");
      if (cancelled) return;

      const { Bodies, Body, Composite, Constraint, Engine } = Matter;
      const pills = [...pit.children] as HTMLElement[];
      const sizes = pills.map((pill) => [pill.offsetWidth, pill.offsetHeight]);
      const width = pit.clientWidth;

      pit.classList.add("is-live");

      const height = pit.clientHeight;
      const engine = Engine.create({ enableSleeping: true });
      const wall = { isStatic: true, friction: 0.3 };
      const bodies = sizes.map(([w, h], index) =>
        Bodies.rectangle(
          w / 2 + ((index * 197) % Math.max(1, width - w)),
          -60 - index * 46,
          w,
          h,
          {
            chamfer: { radius: h / 2 - 1 },
            restitution: 0.45,
            friction: 0.12,
            angle: ((index % 7) - 3) * 0.12,
          },
        ),
      );

      Composite.add(engine.world, [
        ...bodies,
        Bodies.rectangle(width / 2, height + 50, width * 3, 100, wall),
        Bodies.rectangle(-50, 0, 100, height * 8, wall),
        Bodies.rectangle(width + 50, 0, 100, height * 8, wall),
      ]);

      let grip: Matter.Constraint | null = null;
      let frame = 0;
      let last = performance.now();

      const position = (event: PointerEvent) => {
        const box = pit.getBoundingClientRect();
        return {
          x: Math.min(width, Math.max(0, event.clientX - box.left)),
          y: Math.min(height, event.clientY - box.top),
        };
      };

      const down = (event: PointerEvent) => {
        const index = pills.indexOf(event.target as HTMLElement);
        if (index < 0) return;
        const body = bodies[index];
        const point = position(event);
        Matter.Sleeping.set(body, false);
        pit.setPointerCapture(event.pointerId);
        grip = Constraint.create({
          pointA: point,
          bodyB: body,
          pointB: {
            x: point.x - body.position.x,
            y: point.y - body.position.y,
          },
          stiffness: 0.12,
          damping: 0.1,
          length: 0,
        });
        Composite.add(engine.world, grip);
      };

      const move = (event: PointerEvent) => {
        if (!grip) return;
        grip.pointA = position(event);
        for (const body of bodies) Matter.Sleeping.set(body, false);
      };

      const up = () => {
        if (grip) Composite.remove(engine.world, grip);
        grip = null;
      };

      const tick = (now: number) => {
        // Fixed steps keep the same fall speed on slow and fast screens
        const count = Math.min(5, Math.round((now - last) / 16));
        for (let step = 0; step < count; step += 1) Engine.update(engine, 16);
        if (count > 0) last = now;
        bodies.forEach((body, index) => {
          if (body.position.y > height + 80) {
            Body.setPosition(body, { x: width / 2, y: -40 });
          }
          const [w, h] = sizes[index];
          pills[index].style.transform =
            `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle}rad)`;
        });
        frame = requestAnimationFrame(tick);
      };

      const views = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        last = performance.now();
        if (entry.isIntersecting) frame = requestAnimationFrame(tick);
      });

      views.observe(pit);
      pit.addEventListener("pointerdown", down);
      pit.addEventListener("pointermove", move);
      pit.addEventListener("pointerup", up);
      pit.addEventListener("pointercancel", up);

      stop = () => {
        cancelAnimationFrame(frame);
        views.disconnect();
        pit.removeEventListener("pointerdown", down);
        pit.removeEventListener("pointermove", move);
        pit.removeEventListener("pointerup", up);
        pit.removeEventListener("pointercancel", up);
        pit.classList.remove("is-live");
        for (const pill of pills) pill.style.transform = "";
        Engine.clear(engine);
      };
    };

    const entrance = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        entrance.disconnect();
        void start();
      },
      { threshold: 0.35 },
    );

    let width = pit.clientWidth;
    let timer = 0;
    const resize = () => {
      if (pit.clientWidth === width) return;
      width = pit.clientWidth;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        stop();
        entrance.observe(pit);
      }, 250);
    };

    entrance.observe(pit);
    window.addEventListener("resize", resize);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("resize", resize);
      entrance.disconnect();
      stop();
    };
  }, []);

  return (
    <ul className="pit" ref={pitRef}>
      {items.map(({ name, group }) => (
        <li key={name} className={`pill tone-${group}`}>
          {name}
        </li>
      ))}
    </ul>
  );
};

export default SkillPit;
