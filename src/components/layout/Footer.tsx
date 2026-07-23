import { Github, Linkedin, Mail, Instagram } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  const socials = [
    { href: profile.social.github, icon: Github, label: "GitHub" },
    { href: profile.social.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: profile.social.instagram, icon: Instagram, label: "Instagram" },
    { href: profile.social.email, icon: Mail, label: "Email" },
  ];

  return (
    <footer className="relative border-t border-border/50 px-6 py-10">
      {/* Subtle top glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/30 to-transparent" />

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div>
          <p className="font-display text-sm font-semibold text-ink">
            {profile.initials}
            <span className="text-gradient-static">.</span>
          </p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-ink-faint">
            © {new Date().getFullYear()} — Built signal by signal.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socials.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-base-raised text-ink-faint transition-all duration-200 hover:border-signal/40 hover:text-signal hover:shadow-[0_0_14px_rgba(0,229,255,0.18)]"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
