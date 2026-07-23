"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";

const categoryColors: Record<string, string> = {
  Languages:              "text-signal border-signal/20 bg-signal/6",
  Frameworks:             "text-violet border-violet/20 bg-violet/6",
  "Developer Tools":      "text-signal border-signal/15 bg-signal/4",
  Libraries:              "text-violet border-violet/15 bg-violet/4",
  Domains:                "text-amber border-amber/20 bg-amber/6",
  "Leadership & Soft Skills": "text-ink-muted border-border bg-white/3",
};

const categoryGlow: Record<string, string> = {
  Languages:              "rgba(0,229,255,0.15)",
  Frameworks:             "rgba(139,92,246,0.15)",
  "Developer Tools":      "rgba(0,229,255,0.1)",
  Libraries:              "rgba(139,92,246,0.1)",
  Domains:                "rgba(245,158,11,0.12)",
  "Leadership & Soft Skills": "rgba(100,116,139,0.08)",
};

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Capabilities"
          title="What I build with"
          description="Tools I reach for daily, grouped by the role they play — not just a list, but a working kit."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <div
                className="glass-card group h-full rounded-2xl p-6"
                style={{
                  boxShadow: `0 0 0 1px rgba(148,163,184,0.07), inset 0 1px 0 rgba(255,255,255,0.03)`,
                }}
              >
                <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${(categoryColors[group.category] ?? "text-signal").split(" ")[0]}`}>
                  {group.category}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded-full border px-3 py-1 text-[11px] font-mono transition-all duration-200 group-hover:scale-[1.01] ${categoryColors[group.category] ?? "text-ink-muted border-border bg-white/3"}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
