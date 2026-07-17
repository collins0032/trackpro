const links = [
  { label: "How it works", href: "#how" },
  { label: "Services", href: "#services" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="w-full bg-ink pb-8 pt-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-6">
          <a href="#top" className="flex items-center gap-2 font-display text-xl">
            <span className="grid h-6 w-6 place-items-center rounded-sm bg-lime text-ink">
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M1 3.5 6 1l5 2.5M1 3.5v5L6 11m-5-7.5L6 6m0 5V6m0 0 5-2.5m0 0v5L6 11" />
              </svg>
            </span>
            TrackPro
          </a>
          <p className="mt-4 max-w-sm text-pretty text-sm text-bone/60">
            Built in Rotterdam. Watching 2.1 billion parcels and counting, on a single, fast API.
          </p>
        </div>

        <div className="md:col-span-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-bone/70">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-bone">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-start justify-between gap-4 border-t border-bone/10 px-6 pt-6 text-sm text-bone/40 md:flex-row md:items-center md:px-10">
        <p>© 2026 TrackPro B.V. · KvK 76 209 118</p>
        <p className="mono-tag">all systems normal</p>
      </div>
    </footer>
  );
}
