"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Instagram } from "lucide-react";
import Image from "next/image";
import { profile } from "@/data/profile";
import Aurora from "@/components/ui/Aurora";
import MagneticButton from "@/components/ui/MagneticButton";
import GlassCard from "@/components/ui/GlassCard";
import PhotoViewer from "@/components/ui/PhotoViewer";

const roles = [
  "AI/ML Engineer",
  "Computer Vision Builder",
  "Cybersecurity Enthusiast",
  "Full-Stack Developer",
];

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const speed = deleting ? 35 : 65;
    const pause = 1600;

    const timeout = setTimeout(() => {
      if (!deleting && text === current) {
        setTimeout(() => setDeleting(true), pause);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
        return;
      }
      setText((t) =>
        deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center px-6 pt-28 pb-16 overflow-hidden"
    >
      <Aurora />

      {/* ── Photo background — right side subtle portrait ── */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-full w-[55%] overflow-hidden">
          <div className="h-full w-full bg-mesh-2 bg-cover opacity-40" />
          {/* Subtle unified gradient instead of a photographic split */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-base/70 to-base" />
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        {/* ── Left — text content ── */}
        <div>
          {/* Status badge */}
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-signal/20 bg-signal/5 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-signal/80 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-signal shadow-[0_0_6px_rgba(56,189,248,0.6)]" />
            Available for opportunities
          </motion.span>

          {/* Heading */}
          <h1 className="font-display text-4xl font-bold leading-[1.08] text-ink sm:text-5xl md:text-[3.5rem] lg:text-[4rem]">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="block"
            >
              Hi, I&apos;m{" "}
              <span className="text-gradient">
                {profile.name.split(" ")[0]}{" "}
                {profile.name.split(" ")[1]}
              </span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-2 block font-semibold text-ink/70 text-2xl sm:text-3xl md:text-[1.8rem]"
            >
              {profile.tagline}.
            </motion.span>
          </h1>

          {/* Typewriter */}
          <div className="mt-6 h-8 font-mono text-lg text-ink-muted md:text-xl">
            <span className="text-gradient-static">{"> "}</span>
            <span className="text-ink/85">{typed}</span>
            <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse-glow bg-signal align-middle opacity-80" />
          </div>

          {/* Sub-description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink-muted"
          >
            Currently building identity-verification systems at Kerala State
            IT Mission, while leading business development and marketing on the
            side.{" "}
            <span className="text-ink/70">{profile.location}.</span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="btn-magic inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-base"
            >
              View Projects
              <ArrowUpRight size={14} />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#contact"
              className="btn-ghost-magic inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink"
            >
              Get in Touch
            </MagneticButton>
            <MagneticButton
              as="a"
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted transition-colors hover:text-signal"
            >
              <Download size={13} />
              Resume
            </MagneticButton>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.82 }}
            className="mt-10 flex items-center gap-5"
          >
            {[
              { href: profile.social.github, icon: Github, label: "GitHub" },
              { href: profile.social.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: profile.social.instagram, icon: Instagram, label: "Instagram" },
            ].map(({ href, icon: Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.15, y: -2 }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-base-raised text-ink-muted transition-colors hover:border-signal/35 hover:text-signal hover:shadow-[0_0_12px_rgba(56,189,248,0.18)]"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* ── Right — Profile card ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative mx-auto hidden md:block"
        >
          {/* Glow behind card */}
          <div className="absolute -inset-8 -z-10 rounded-[2.5rem] opacity-35 blur-3xl bg-gradient-cta" />

          <GlassCard strong className="w-72 animate-float overflow-hidden border-gradient p-0">
            {/* Profile photo — face-centered portrait crop */}
            <div className="relative h-72 w-full overflow-hidden rounded-t-2xl">
              <PhotoViewer
                src="/profile.jpg"
                alt="Anirudh Narayan"
                className="h-full w-full"
                imageClassName="object-cover object-[center_12%]"
                badge="Expand"
              />
              {/* Subtle gradient overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-base-card to-transparent" />
              {/* Live badge */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-signal/18 bg-base/80 px-3 py-1 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-signal shadow-[0_0_6px_rgba(56,189,248,0.6)]" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-signal/80">Live</span>
              </div>
            </div>

            {/* Card content */}
            <div className="p-5">
              <p className="font-display text-lg font-semibold text-ink">
                {profile.name}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint mt-0.5">
                {profile.role}
              </p>

              <div className="mt-4 space-y-2 border-t border-border pt-4 font-mono text-xs text-ink-muted">
                {[
                  { label: "Status", value: "Interning", valueClass: "text-signal" },
                  { label: "Location", value: "Trivandrum, IN" },
                  { label: "Focus", value: "AI · CV · Security", valueClass: "text-gradient-static" },
                ].map(({ label, value, valueClass }) => (
                  <div key={label} className="flex justify-between">
                    <span>{label}</span>
                    <span className={valueClass ?? ""}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
