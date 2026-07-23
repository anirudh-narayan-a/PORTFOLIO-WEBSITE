"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";
import { profile } from "@/data/profile";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";

type FormState = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof FormState, string>>;

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function validate(): Errors {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email";
    if (form.message.trim().length < 10) next.message = "Message should be at least 10 characters";
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setStatus("sent");
          setForm({ name: "", email: "", message: "" });
          setTimeout(() => setStatus("idle"), 4000);
        } else {
          setErrors({ message: data.error || "Failed to send message." });
        }
      } catch (err) {
        setErrors({ message: "An unexpected error occurred. Please try again." });
      }
    }
  }

  return (
    <section id="contact" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          description="Open to internships, collaborations, and interesting problems in AI, security, or product."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-4">
            {[
              { icon: Mail, label: "Email", value: profile.email, href: profile.social.email, color: "from-signal to-violet" },
              { icon: Phone, label: "Phone", value: profile.phone, href: undefined, color: "from-violet to-signal" },
              { icon: MapPin, label: "Location", value: profile.location, href: undefined, color: "from-signal/70 to-violet/70" },
            ].map(({ icon: Icon, label, value, href, color }) => (
              <div key={label} className="glass-card flex items-center gap-4 rounded-2xl p-5">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-base`}>
                  <Icon size={17} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">{label}</p>
                  {href ? (
                    <a href={href} className="text-[13px] text-ink hover:text-signal transition-colors">{value}</a>
                  ) : (
                    <p className="text-[13px] text-ink">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="border-gradient glass-strong rounded-2xl p-6 md:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-ink-faint">
                  Name
                </label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-border/60 bg-base-raised/60 px-4 py-3 text-[13px] text-ink placeholder:text-ink-faint backdrop-blur-sm focus:border-signal/40 focus:outline-none focus:ring-1 focus:ring-signal/30 transition-colors"
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-ink-faint">
                  Email
                </label>
                <input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-border/60 bg-base-raised/60 px-4 py-3 text-[13px] text-ink placeholder:text-ink-faint backdrop-blur-sm focus:border-signal/40 focus:outline-none focus:ring-1 focus:ring-signal/30 transition-colors"
                  placeholder="you@example.com"
                />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-ink-faint">
                  Message
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  className="w-full resize-none rounded-xl border border-border/60 bg-base-raised/60 px-4 py-3 text-[13px] text-ink placeholder:text-ink-faint backdrop-blur-sm focus:border-signal/40 focus:outline-none focus:ring-1 focus:ring-signal/30 transition-colors"
                  placeholder="What are you building?"
                />
                {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
              </div>

              <MagneticButton
                as="button"
                className="btn-magic flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.15em] text-base font-semibold"
              >
                <motion.span
                  key={status}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2"
                >
                  {status === "sent" ? (
                    <>
                      <Check size={14} /> Message sent
                    </>
                  ) : (
                    <>
                      <Send size={14} /> Send message
                    </>
                  )}
                </motion.span>
              </MagneticButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
