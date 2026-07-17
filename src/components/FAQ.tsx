import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const faqs = [
  {
    q: "Do I need an account to track a parcel?",
    a: "No. Paste a tracking ID and you'll see the route. Accounts only exist for people who want alerts, saved shipments, or the merchant dashboard.",
  },
  {
    q: "Which carriers do you cover?",
    a: "Around 240 today, including every major global carrier and most regional last-mile networks. If we don't cover yours, we usually add it within a week of the first request.",
  },
  {
    q: "How is the ETA calculated?",
    a: "A model trained on 2.1B historical shipments, adjusted live with the current day's scan cadence, traffic, weather, and known carrier delays. It updates every time a new scan lands.",
  },
  {
    q: "What happens if my parcel is lost?",
    a: "You open a claim from the shipment page. We pay out up to €5,000 within 72 hours, then we chase the carrier ourselves. You don't have to negotiate with anyone.",
  },
  {
    q: "Is there an API for merchants?",
    a: "Yes. REST and webhooks, one endpoint for tracking, one for label creation, one for claims. Full docs at trackpro.dev.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="w-full bg-ink px-6 py-28 md:px-10 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
        <header className="md:col-span-4">
          <span className="mono-tag">§ 05 · questions</span>
          <h2 className="mt-3 font-display text-5xl md:text-6xl">
            The five we get
            <br />
            <span className="text-bone/50">every week.</span>
          </h2>
        </header>

        <ul className="md:col-span-8">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={i} className="border-t border-bone/12 last:border-b">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="mono-tag">0{i + 1}</span>
                    <span className="font-display text-2xl md:text-3xl">{f.q}</span>
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="shrink-0 text-3xl leading-none text-lime"
                    aria-hidden
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 pl-10 pr-4 text-pretty text-bone/70">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
