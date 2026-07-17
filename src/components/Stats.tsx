import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 2.1, suffix: "B", label: "parcels observed since 2019", decimals: 1 },
  { value: 240, suffix: "+", label: "carriers on one shared API", decimals: 0 },
  { value: 99.94, suffix: "%", label: "of ETAs land within the promised hour", decimals: 2 },
  { value: 38, suffix: "s", label: "average time to a human agent", decimals: 0 },
];

function Counter({ to, decimals, suffix }: { to: number; decimals: number; suffix: string }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const obj = { n: 0 };
    const tw = gsap.to(obj, {
      n: to,
      duration: 2.2,
      ease: "power3.out",
      onUpdate: () => setV(obj.n),
      scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
    });
    return () => {
      tw.kill();
    };
  }, [to]);
  return (
    <span ref={ref} className="tabular-nums">
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="w-full bg-bone px-6 py-28 text-ink md:px-10 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <header className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mono-tag !text-ink/60">§ 04 · in numbers</span>
            <h2 className="mt-3 max-w-3xl font-display text-5xl md:text-7xl">
              What seven years
              <br />
              <span className="text-ink/45">of watching looks like.</span>
            </h2>
          </div>
        </header>

        <div className="grid grid-cols-1 divide-y divide-ink/15 md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={i} className="px-2 py-8 first:pl-0 last:pr-0 md:px-8">
              <div className="font-display text-6xl md:text-7xl">
                <Counter to={s.value} decimals={s.decimals} suffix={s.suffix} />
              </div>
              <p className="mt-4 max-w-[22ch] text-sm text-ink/70">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
