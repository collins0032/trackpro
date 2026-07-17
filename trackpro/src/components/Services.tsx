import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type S = { tag: string; title: string; body: string; kbd: string };

const services: S[] = [
  {
    tag: "01 · express",
    title: "Same-city, same-day",
    body: "Bike and van couriers in 28 cities. Door pickup within 45 minutes, live rider GPS, hand-off photo.",
    kbd: "→ EXP",
  },
  {
    tag: "02 · international",
    title: "Borders, handled",
    body: "Customs paperwork prefilled from your order data. Duty calculated at checkout, not after the fact.",
    kbd: "→ INT",
  },
  {
    tag: "03 · coverage",
    title: "Full-route insurance",
    body: "Every parcel covered up to €5,000, no separate policy. Claims resolved in 72 hours or less.",
    kbd: "→ COV",
  },
  {
    tag: "04 · support",
    title: "Humans, 24/7",
    body: "A real person on chat in under 40 seconds, any hour, any language in our top 12. No bot tree.",
    kbd: "→ SUP",
  },
];

function Card({ s, i }: { s: S; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [7, -7]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-9, 9]), { stiffness: 180, damping: 18 });
  const lx = useTransform(mx, [-1, 1], ["30%", "70%"]);
  const ly = useTransform(my, [-1, 1], ["30%", "70%"]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const accent = i % 2 === 0 ? "lime" : "coral";
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl border border-bone/10 bg-ink-soft p-7 will-change-transform"
    >
      <motion.div
        aria-hidden
        style={{ left: lx, top: ly }}
        className={`pointer-events-none absolute -z-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40 ${accent === "lime" ? "bg-lime" : "bg-coral"}`}
      />
      <div className="relative z-10 flex items-start justify-between">
        <span className="mono-tag">{s.tag}</span>
        <span className={`font-mono text-xs ${accent === "lime" ? "text-lime" : "text-coral"}`}>{s.kbd}</span>
      </div>
      <div className="relative z-10">
        <h3 className="font-display text-3xl md:text-4xl">{s.title}</h3>
        <p className="mt-3 max-w-sm text-pretty text-bone/65">{s.body}</p>
        <div className="mt-6 flex items-center gap-2 text-sm text-bone/70">
          <span
            className={`inline-block h-2 w-2 rounded-full ${accent === "lime" ? "bg-lime" : "bg-coral"}`}
          />
          available now
        </div>
      </div>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="w-full bg-ink px-6 py-28 md:px-10 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <header className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mono-tag">§ 03 · what we ship</span>
            <h2 className="mt-3 max-w-3xl font-display text-5xl md:text-7xl">
              Four services.
              <br />
              <span className="text-bone/50">No small print.</span>
            </h2>
          </div>
        </header>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {services.map((s, i) => (
            <Card key={s.tag} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
