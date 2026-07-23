"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { profile } from "@/data/profile";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import PhotoViewer from "@/components/ui/PhotoViewer";

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title={profile.about.headline} />

        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          {/* Left — text */}
          <div className="space-y-5">
            {profile.about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="leading-[1.8] text-[15px] text-ink-muted"
              >
                {p}
              </motion.p>
            ))}

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-10 sm:grid-cols-4">
              {profile.stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="glass-card rounded-2xl p-4 text-center"
                >
                  <AnimatedCounter value={s.value} />
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-ink-faint">
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — highlights + photo */}
          <div className="space-y-4">
            {/* Mini profile card with photo */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border-gradient glass-strong mb-6 overflow-hidden rounded-2xl"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <PhotoViewer
                  src="/profile.jpg"
                  alt="Anirudh Narayan"
                  className="h-full w-full"
                  imageClassName="object-cover object-[center_12%]"
                  badge="Open"
                  overlay={false}
                />
              </div>
              <div className="p-4">
                <p className="font-display text-base font-semibold text-ink">{profile.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-gradient-static mt-0.5">
                  {profile.role}
                </p>
              </div>
            </motion.div>

            {/* Highlights */}
            {profile.about.highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.1 }}
              >
                <GlassCard className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gradient-static">
                    {h.label}
                  </p>
                  <p className="mt-2 text-[13px] text-ink">{h.value}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
