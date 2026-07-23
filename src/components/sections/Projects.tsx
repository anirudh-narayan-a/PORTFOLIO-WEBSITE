"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Award, Zap } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import ScanReveal from "@/components/ui/ScanReveal";

const categories = ["All", "AI/ML", "Cybersecurity", "Computer Vision"] as const;

const categoryColor: Record<string, string> = {
  "AI/ML": "tag-signal",
  "Cybersecurity": "tag-violet",
  "Computer Vision": "tag-signal",
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4 }}
    >
      <ScanReveal>
        <div className={`glass-card flex h-full flex-col rounded-2xl p-6 ${project.featured ? "border-gradient" : ""}`}>
          {/* Top row */}
          <div className="flex items-start justify-between gap-3">
            <span className={categoryColor[project.category] ?? "tag-signal"}>
              {project.category}
            </span>
            <span className="font-mono text-[10px] text-ink-faint">{project.period}</span>
          </div>

          {/* Title */}
          <h3 className="mt-4 font-display text-[1.05rem] font-bold leading-snug text-ink">
            {project.title}
          </h3>

          {/* Award */}
          {project.award && (
            <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-amber">
              <Award size={12} />
              {project.award}
            </div>
          )}

          <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">
            {project.description}
          </p>

          {/* Feature bullets */}
          <ul className="mt-4 space-y-1.5">
            {project.features.map((f) => (
              <li key={f} className="flex gap-2 text-[12px] text-ink-muted">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-signal/60" />
                {f}
              </li>
            ))}
          </ul>

          {/* Tech stack */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border/60 bg-base-raised px-2.5 py-0.5 font-mono text-[10px] text-ink-faint"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="mt-5 flex gap-5 border-t border-border/50 pt-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-[11px] text-ink-muted transition-colors hover:text-signal"
            >
              <Github size={13} /> Code
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-mono text-[11px] text-ink-muted transition-colors hover:text-signal"
              >
                <ExternalLink size={13} /> Live
              </a>
            )}
            {project.featured && (
              <span className="ml-auto flex items-center gap-1 font-mono text-[10px] text-violet">
                <Zap size={10} /> Featured
              </span>
            )}
          </div>
        </div>
      </ScanReveal>
    </motion.div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory = active === "All" || p.category === active;
      const matchesQuery =
        query.trim() === "" ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.stack.some((s) => s.toLowerCase().includes(query.toLowerCase()));
      return matchesCategory && matchesQuery;
    });
  }, [active, query]);

  return (
    <section id="projects" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects"
          description="Three systems, one pattern: turning an unreadable signal into a safe, fast decision."
        />

        {/* Filter + Search bar */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Glassmorphic filter tabs */}
          <div className="glass-nav flex flex-wrap gap-1 rounded-full px-2 py-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`relative rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-all duration-200 ${
                  active === cat
                    ? "text-base bg-gradient-to-r from-signal to-violet shadow-[0_0_16px_rgba(0,229,255,0.2)]"
                    : "text-ink-muted hover:text-signal"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tech..."
            className="glass-card rounded-full px-5 py-2.5 text-[13px] text-ink placeholder:text-ink-faint focus:outline-none focus:ring-1 focus:ring-signal/40 sm:w-64"
          />
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-16 text-center font-mono text-sm text-ink-faint">
            No projects match that search.
          </p>
        )}
      </div>
    </section>
  );
}
