import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const stops = [
  { code: "DISP", label: "Dispatched", place: "Rotterdam, NL", time: "Mon 08:14", note: "Handed to line-haul, sealed in trailer 20-B." },
  { code: "TRAN", label: "In transit", place: "Calais → Dover ferry", time: "Mon 22:40", note: "Crossing the Channel. Next scan at UK sort." },
  { code: "OUT",  label: "Out for delivery", place: "London N1, driver Amara", time: "Tue 09:02", note: "On van 34 · 4 stops before yours." },
  { code: "DLVD", label: "Delivered", place: "Front desk · signed A.K.", time: "Tue 10:47", note: "Photo on file. Weather: 11°C, light rain." },
];

export function Journey() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.to(".journey-line-fill", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 60%",
          end: "bottom 40%",
          scrub: 0.8,
          onUpdate: (self) => {
            const idx = Math.min(stops.length - 1, Math.floor(self.progress * stops.length));
            setActive(idx);
          },
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={rootRef} className="relative w-full bg-ink px-6 py-28 md:px-10 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <header className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mono-tag">§ 02 · live journey</span>
            <h2 className="mt-3 max-w-3xl font-display text-5xl md:text-7xl">
              A parcel on a Tuesday.
              <br />
              <span className="text-bone/50">Frame by frame.</span>
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-bone/60">
            Sample shipment TP-84-2039-EN. Scroll to follow it from a Dutch warehouse to a north-London front desk.
          </p>
        </header>

        {/* Timeline rail */}
        <div className="relative">
          <div className="absolute left-0 right-0 top-6 h-px bg-bone/15 md:top-8" />
          <div className="absolute left-0 top-6 h-px w-full origin-left bg-lime md:top-8">
            <div className="journey-line-fill h-full w-full origin-left scale-x-0 bg-lime" />
          </div>

          <ol className="relative grid grid-cols-2 gap-y-16 md:grid-cols-4 md:gap-y-0 md:gap-x-6">
            {stops.map((s, i) => {
              const on = i <= active;
              return (
                <li key={s.code} className="relative pl-0 pt-16 md:pt-20">
                  <motion.span
                    aria-hidden
                    initial={false}
                    animate={{
                      backgroundColor: on ? "rgb(201,255,61)" : "rgb(11,11,12)",
                      borderColor: on ? "rgb(201,255,61)" : "rgba(244,244,240,0.35)",
                      scale: i === active ? 1.35 : 1,
                    }}
                    transition={{ duration: 0.35 }}
                    className="absolute left-0 top-3 h-5 w-5 rounded-full border-2 md:top-5"
                  />
                  <div className="mono-tag">{s.code} · {s.time}</div>
                  <h3 className="mt-2 font-display text-2xl md:text-3xl">{s.label}</h3>
                  <p className="mt-1 text-sm text-bone/80">{s.place}</p>
                  <motion.p
                    initial={false}
                    animate={{ opacity: on ? 1 : 0.3, y: on ? 0 : 4 }}
                    transition={{ duration: 0.4 }}
                    className="mt-3 max-w-[22ch] text-sm text-bone/55"
                  >
                    {s.note}
                  </motion.p>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Detail card */}
        <div className="mt-16 grid gap-6 rounded-2xl border border-bone/10 bg-ink-soft p-6 md:grid-cols-3 md:p-8">
          <div>
            <div className="mono-tag">now</div>
            <p className="mt-2 font-display text-3xl">{stops[active].label}</p>
            <p className="text-bone/60">{stops[active].place}</p>
          </div>
          <div>
            <div className="mono-tag">weight · dims</div>
            <p className="mt-2 font-mono text-lg">2.4 kg · 34×24×12 cm</p>
          </div>
          <div>
            <div className="mono-tag">ETA</div>
            <p className="mt-2 font-mono text-lg text-lime">
              Tue · 10:47 <span className="text-bone/50">local</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
