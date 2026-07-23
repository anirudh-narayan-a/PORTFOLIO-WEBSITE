"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mb-14 max-w-2xl"
    >
      <span className="mb-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-signal">
        <span className="inline-block h-px w-8 bg-gradient-to-r from-signal to-violet/60" />
        {eyebrow}
        <span className="inline-block h-px w-4 bg-signal/30" />
      </span>
      <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">
        {title.split(" ").map((word, i, arr) =>
          i === arr.length - 1 ? (
            <span key={i} className="text-gradient">{word}</span>
          ) : (
            <span key={i}>{word} </span>
          )
        )}
      </h2>
      {description && (
        <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">{description}</p>
      )}
    </motion.div>
  );
}
