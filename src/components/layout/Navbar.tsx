"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { profile } from "@/data/profile";
import MagneticButton from "@/components/ui/MagneticButton";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <a
          href="#top"
          className="group relative font-display text-base font-semibold tracking-wide text-ink"
        >
          <span className="relative z-10">
            {profile.initials}
            <span className="text-gradient-static">.</span>
          </span>
          <span className="absolute -inset-2 -z-10 rounded-lg bg-signal/5 opacity-0 blur-sm transition-opacity group-hover:opacity-100" />
        </a>

        {/* Desktop Nav — glassmorphic pill */}
        <nav
          className={`hidden items-center gap-1 rounded-full px-2 py-1.5 md:flex transition-all duration-500 ${
            scrolled ? "glass-nav" : ""
          }`}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onMouseEnter={() => setActive(link.href)}
              onMouseLeave={() => setActive("")}
              className="relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted transition-all duration-200 hover:text-signal"
            >
              {active === link.href && (
                <motion.span
                  layoutId="nav-bg"
                  className="absolute inset-0 rounded-full bg-signal/8"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </a>
          ))}
        </nav>

        {/* Resume CTA */}
        <div className="hidden md:block">
          <MagneticButton
            as="a"
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-magic inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-signal"
          >
            <Download size={13} />
            Resume
          </MagneticButton>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="glass-nav rounded-full p-2.5 text-ink md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="glass-nav mx-4 mt-3 flex flex-col rounded-2xl p-4 md:hidden"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 font-mono text-xs uppercase tracking-[0.15em] text-ink-muted transition-colors hover:bg-signal/8 hover:text-signal"
              >
                {link.label}
              </motion.a>
            ))}
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center gap-2 rounded-xl px-4 py-3 font-mono text-xs uppercase tracking-[0.15em] text-signal"
            >
              <Download size={13} /> Resume
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
