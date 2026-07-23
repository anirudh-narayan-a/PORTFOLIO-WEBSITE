"use client";

import { motion } from "framer-motion";
import { GraduationCap, Trophy, Users } from "lucide-react";
import { education, clubs, achievements } from "@/data/education";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

export default function Education() {
  return (
    <section id="education" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Education & Involvement" title="Foundations" />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            {education.map((item, i) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <GlassCard className="flex gap-4 p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-signal/10 text-signal">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-ink">
                      {item.degree}
                    </h3>
                    <p className="text-sm text-ink-muted">{item.institution}</p>
                    <div className="mt-2 flex flex-wrap gap-3 font-mono text-xs text-ink-faint">
                      <span>{item.period}</span>
                      <span>·</span>
                      <span>{item.location}</span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}

            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.15 }}
              >
                <GlassCard className="flex gap-4 p-6" strong>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-signal/10 text-signal">
                    <Trophy size={20} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-ink">{a.title}</h3>
                    <p className="text-sm text-ink-muted">{a.description}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <div className="space-y-5">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-faint">
              <Users size={14} /> Club Activities
            </p>
            {clubs.map((club, i) => (
              <motion.div
                key={club.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <GlassCard className="p-5">
                  <h3 className="font-display text-sm font-semibold text-ink">
                    {club.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{club.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
