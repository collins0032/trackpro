import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    n: "01",
    title: "Drop the number",
    body: "Paste a TrackPro ID or any carrier reference. Our resolver figures out the carrier, the origin, and the routing profile in under 400 ms.",
  },
  {
    n: "02",
    title: "We watch the whole route",
    body: "Every scan, every warehouse, every customs stop. If your parcel sits still too long, we notice before you do.",
  },
  {
    n: "03",
    title: "You get the door knock",
    body: "A live map, a precise ETA, and a single message when it's actually 3 minutes away. No hourly noise, no marketing.",
  },
];

export function HowItWorks() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      const stepEls = gsap.utils.toArray<HTMLElement>(".how-step");

      if (isDesktop) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: `+=${stepEls.length * 90}%`,
            pin: true,
            scrub: 0.6,
          },
        });
        stepEls.forEach((el, i) => {
          tl.fromTo(
            el,
            { autoAlpha: 0, y: 60 },
            { autoAlpha: 1, y: 0, duration: 1, ease: "power2.out" },
            i * 1
          );
          if (i < stepEls.length - 1) {
            tl.to(el, { autoAlpha: 0.15, y: -30, duration: 1, ease: "power2.in" }, i * 1 + 0.75);
          }
        });

        gsap.to(".how-progress-fill", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: `+=${stepEls.length * 90}%`,
            scrub: true,
          },
        });
      } else {
        stepEls.forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 40 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 80%" },
            }
          );
        });
      }
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how"
      ref={rootRef}
      className="relative w-full bg-ink lg:h-[100svh] lg:overflow-hidden"
    >
      <div className="mx-auto grid h-full max-w-7xl grid-rows-[auto_1fr] gap-10 px-6 py-24 md:px-10 lg:py-28">
        <header className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mono-tag">§ 01 · how</span>
            <h2 className="mt-3 max-w-2xl font-display text-5xl md:text-7xl">
              Three steps.
              <br />
              <span className="text-bone/50">Then we take over.</span>
            </h2>
          </div>
          <div className="how-progress hidden h-px w-64 overflow-hidden bg-bone/15 lg:block">
            <div className="how-progress-fill h-full origin-left scale-x-0 bg-lime" />
          </div>
        </header>

        <div className="relative lg:grid lg:grid-cols-12 lg:gap-10">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="mono-tag">signal / route / arrival</div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="flex flex-col gap-16 lg:absolute lg:inset-0 lg:gap-0">
              {steps.map((s, i) => (
                <article
                  key={s.n}
                  className="how-step lg:absolute lg:inset-0 lg:flex lg:flex-col lg:justify-center"
                  style={{ zIndex: 10 + i }}
                >
                  <div className="flex items-baseline gap-6">
                    <span className="font-display text-6xl text-lime md:text-7xl">{s.n}</span>
                    <span className="mono-tag">step {i + 1} of 3</span>
                  </div>
                  <h3 className="mt-6 font-display text-4xl md:text-5xl">{s.title}</h3>
                  <p className="mt-5 max-w-lg text-pretty text-lg text-bone/70">{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
