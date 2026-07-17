import { useState } from "react";

type Party = { name: string; address: string; city: string; country: string };

function PartyFieldset({
  title,
  role,
  value,
  onChange,
}: {
  title: string;
  role: string;
  value: Party;
  onChange: (v: Party) => void;
}) {
  const set = (k: keyof Party) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...value, [k]: e.target.value });
  return (
    <fieldset className="rounded-2xl border border-bone/12 bg-ink-soft p-6 md:p-8">
      <legend className="mono-tag px-2">{title}</legend>
      <p className="mb-6 text-sm text-bone/55">{role}</p>
      <div className="grid gap-5">
        {[
          { k: "name", label: "Full name", ph: "e.g. Amara Kaminski" },
          { k: "address", label: "Street & number", ph: "e.g. Prinsengracht 263" },
          { k: "city", label: "City & postcode", ph: "e.g. Amsterdam 1016 GV" },
          { k: "country", label: "Country", ph: "e.g. Netherlands" },
        ].map(({ k, label, ph }) => (
          <label key={k} className="block">
            <span className="mono-tag block">{label}</span>
            <input
              value={value[k as keyof Party]}
              onChange={set(k as keyof Party)}
              placeholder={ph}
              className="mt-2 w-full border-b border-bone/20 bg-transparent py-2 font-mono text-base text-bone placeholder:text-bone/30 focus:border-lime focus:outline-none"
              autoComplete="off"
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Contact() {
  const [from, setFrom] = useState<Party>({ name: "", address: "", city: "", country: "" });
  const [to, setTo] = useState<Party>({ name: "", address: "", city: "", country: "" });
  const [note, setNote] = useState("");

  return (
    <section id="contact" className="w-full bg-ink px-6 py-28 md:px-10 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <header className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <span className="mono-tag">§ 06 · start a shipment</span>
            <h2 className="mt-3 font-display text-5xl md:text-7xl">
              Two addresses.
              <br />
              <span className="text-bone/50">That's the whole form.</span>
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-bone/60 md:col-span-4">
            We calculate rates, print the label, and book pickup. You'll see the same tracking screen as everyone else, from minute one.
          </p>
        </header>

        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="grid gap-6 md:grid-cols-2"
        >
          <PartyFieldset title="from" role="Sender — where we collect" value={from} onChange={setFrom} />
          <PartyFieldset title="to" role="Recipient — where we deliver" value={to} onChange={setTo} />

          <label className="md:col-span-2 block rounded-2xl border border-bone/12 bg-ink-soft p-6 md:p-8">
            <span className="mono-tag">note to driver</span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              placeholder="e.g. Building 4, ring bell for the studio on the third floor."
              className="mt-3 w-full resize-none bg-transparent font-mono text-base text-bone placeholder:text-bone/30 focus:outline-none"
            />
          </label>

          <div className="md:col-span-2 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <p className="text-sm text-bone/55">By continuing you accept the terms. No card is charged yet.</p>
            <button
              type="submit"
              className="group inline-flex items-center gap-3 rounded-full bg-lime px-7 py-4 font-medium text-ink transition-transform duration-200 hover:scale-[0.97]"
            >
              Get a quote
              <span
                aria-hidden
                className="inline-block transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
