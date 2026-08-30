import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { site, nav } from "./data";
import { Check, Apple } from "lucide-react";
import AppStoreButtons, { GooglePlayIcon } from "./AppStoreButtons";

function Brand() {
  return (
    <Link href="/" className="nav__logo" aria-label={`${site.name} — home`}>
      <span className="nav__logo-mark">
        <Check size={18} strokeWidth={3} />
      </span>
      {site.name}
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
        <Brand />

        <nav className="nav__links" aria-label="Primary">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} className="nav__link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__apps">
          <a href="#apps" className="nav__app-icon" aria-label="Download on the App Store">
            <Apple size={18} fill="currentColor" />
          </a>
          <a href="#apps" className="nav__app-icon" aria-label="Get it on Google Play">
            <GooglePlayIcon />
          </a>
        </div>

        <button
          className={`nav__burger${open ? " is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {nav.links.map((l) => (
              <a key={l.href} href={l.href} className="mobile-menu__link" onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <div className="mobile-menu__apps">
              <AppStoreButtons />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
