import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";

const links = [
  { label: "How", href: "/#how" },
  { label: "Journey", href: "/#journey" },
  { label: "Services", href: "/#services" },
  { label: "FAQ", href: "/#faq" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    
    // Check if user is logged in
    setIsLoggedIn(!!localStorage.getItem("userLoggedIn"));
    
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4"
    >
      <motion.nav
        animate={{
          marginTop: scrolled ? 10 : 22,
          paddingTop: scrolled ? 10 : 16,
          paddingBottom: scrolled ? 10 : 16,
          width: scrolled ? "min(720px, 96%)" : "min(1180px, 100%)",
          backgroundColor: scrolled ? "rgba(10,10,24,0.72)" : "rgba(10,10,24,0)",
          borderColor: scrolled ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0)",
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-between rounded-full border px-5 backdrop-blur-md md:px-6"
      >
        <Link to="/" className="flex items-center gap-2 font-display text-lg tracking-tight">
          <span className="grid h-6 w-6 place-items-center rounded-sm bg-lime text-ink">
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M1 3.5 6 1l5 2.5M1 3.5v5L6 11m-5-7.5L6 6m0 5V6m0 0 5-2.5m0 0v5L6 11" />
            </svg>
          </span>
          <span>TrackPro</span>
        </Link>

        <ul className="hidden items-center gap-6 text-sm text-bone/70 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-bone">
                {l.label}
              </a>
            </li>
          ))}
          {isLoggedIn ? (
            <li>
              <Link to="/account" className="transition-colors text-lime font-semibold hover:text-lime/80">
                Dashboard
              </Link>
            </li>
          ) : (
            <>
              <li>
                <Link to="/login" className="transition-colors hover:text-bone">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="transition-colors hover:text-bone">
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>

        <a
          href="/#track"
          className="group inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-sm font-medium text-ink transition-transform duration-200 hover:scale-[0.97]"
        >
          Track a parcel
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
        </a>
      </motion.nav>
    </motion.header>
  );
}
