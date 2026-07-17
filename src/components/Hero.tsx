import { useState } from "react";
import { motion } from "framer-motion";
import { HeroScene } from "./HeroScene";
import { toast } from "sonner";
import { trackingDatabase } from "./TrackingResults";

export function Hero({ onTrack }: { onTrack: (code: string) => void }) {
  const [code, setCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = code.trim().toUpperCase();
    if (!cleanCode) {
      toast.error("Please enter a tracking number");
      return;
    }

    if (!trackingDatabase[cleanCode]) {
      toast.error(`Tracking number "${cleanCode}" not found. Try TRK123456789 or TRK987654321.`);
      return;
    }

    onTrack(cleanCode);
  };

  const handleTryCode = (sampleCode: string) => {
    setCode(sampleCode);
    onTrack(sampleCode);
  };

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <HeroScene />

      {/* Corner meta rails */}
      <div className="pointer-events-none absolute inset-x-0 top-24 z-10 flex items-start justify-between px-6 md:px-10">
        <div className="mono-tag flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
          live · 2 148 903 parcels
        </div>
        <div className="mono-tag hidden text-right md:block">
          51.9225° N<br />4.4792° E · rotterdam hq
        </div>
      </div>

      {/* Left rail — big index */}
      <div className="pointer-events-none absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 md:block md:left-10">
        <div className="mono-tag [writing-mode:vertical-rl] rotate-180">§ 00 · index</div>
      </div>

      {/* Right rail — coordinates ticker */}
      <div className="pointer-events-none absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 md:block md:right-10">
        <ul className="mono-tag space-y-1 text-right">
          <li>rtm → cdg <span className="text-lime">·</span> 04:22</li>
          <li>lhr → jfk <span className="text-lime">·</span> 07:41</li>
          <li>fra → sin <span className="text-coral">·</span> 12:08</li>
          <li>ams → nrt <span className="text-lime">·</span> 11:15</li>
        </ul>
      </div>

      {/* Main copy block — bottom-anchored */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-14 pt-40 md:px-10 md:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mono-tag mb-8 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-bone/40" />
          parcel intelligence — since 2019
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance max-w-[16ch] font-display text-[15vw] leading-[0.86] tracking-[-0.03em] md:text-[9vw] lg:text-[8.5rem]"
        >
          Every parcel,
          <br />
          <span className="italic text-lime">held in view</span>
          <br />
          <span className="inline-flex items-baseline gap-4">
            until
            <span className="inline-block h-[0.12em] w-[0.9em] translate-y-[-0.18em] bg-coral" aria-hidden />
            the door.
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-12 grid gap-10 md:grid-cols-[1fr_auto] md:items-end"
        >
          <form
            id="track"
            onSubmit={handleSubmit}
            className="group relative flex w-full max-w-xl items-center rounded-full border border-bone/25 bg-ink/60 pl-6 pr-2 backdrop-blur-md transition-colors focus-within:border-lime"
          >
            <label htmlFor="tracking" className="mono-tag mr-3 hidden shrink-0 sm:block">
              id
            </label>
            <input
              id="tracking"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="TP-84-2039-EN"
              className="peer w-full bg-transparent py-4 font-mono text-base tracking-wider text-bone placeholder:text-bone/30 focus:outline-none"
              autoComplete="off"
              spellCheck={false}
            />
            <button
              type="submit"
              className="my-1 inline-flex shrink-0 items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-medium text-ink transition-transform duration-200 hover:scale-[0.97]"
            >
              Track it
              <span aria-hidden>→</span>
            </button>
          </form>

          <div className="max-w-xs">
            <div className="text-pretty text-sm text-bone/60">
              Try:{" "}
              <button 
                onClick={() => handleTryCode("TRK123456789")} 
                className="underline text-lime hover:text-lime/80 font-mono font-bold mr-2 hover:scale-105 transition-transform inline-block bg-transparent border-0 cursor-pointer"
              >
                TRK123456789
              </button>
              <button 
                onClick={() => handleTryCode("TRK987654321")} 
                className="underline text-lime hover:text-lime/80 font-mono font-bold hover:scale-105 transition-transform inline-block bg-transparent border-0 cursor-pointer"
              >
                TRK987654321
              </button>
            </div>
            <p className="mono-tag mt-2">no account · no email</p>
          </div>
        </motion.div>

        {/* Bottom rail — small facts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="mt-14 grid grid-cols-2 gap-6 border-t border-bone/12 pt-6 md:grid-cols-4"
        >
          {[
            { k: "carriers", v: "240+" },
            { k: "eta accuracy", v: "99.94%" },
            { k: "human support", v: "38s avg" },
            { k: "cover", v: "€5k / parcel" },
          ].map((s) => (
            <div key={s.k}>
              <div className="mono-tag">{s.k}</div>
              <div className="mt-1 font-display text-2xl md:text-3xl">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#how"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 text-center"
        aria-label="Scroll to how it works"
      >
        <span className="mono-tag block">scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="mx-auto mt-1 block h-6 w-px bg-bone/40"
        />
      </motion.a>
    </section>
  );
}
