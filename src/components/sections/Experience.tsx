"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've been building"
        />

        <div className="relative border-l border-gradient-to-b from-signal via-violet to-transparent pl-8" style={{borderImage: 'linear-gradient(to bottom, #FF334F, #FF5A36, transparent) 1'}}>
          {experience.map((job, i) => (
            <motion.div
              key={job.role + job.org}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative mb-10 last:mb-0"
            >
              <span className="absolute -left-[38px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-gradient-to-br from-signal to-violet shadow-[0_0_10px_rgba(0,229,255,0.5)]" />
              <div className="glass-card rounded-2xl p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {job.role}{" "}
                    <span className="text-ink-muted">— {job.org}</span>
                  </h3>
                  <span className="rounded-full border border-signal/20 bg-signal/8 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-signal">
                    {job.period}
                  </span>
                </div>
                <ul className="mt-4 space-y-2">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm text-ink-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal/60" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
