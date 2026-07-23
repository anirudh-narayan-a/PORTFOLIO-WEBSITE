# Anirudh Narayan A — Portfolio

A premium, animated personal portfolio built with Next.js 15, React 19, TypeScript, Tailwind CSS, and Framer Motion. Content is derived from Anirudh's CV, rewritten into professional copy, and organized into editable data files so the site can be updated without touching component code.

## Design system

- **Palette:** near-black charcoal-navy base (`#0B0F14`) with a single signal-teal accent (`#34D9C4`) — an oscilloscope/scanner-readout feel that reflects the CV's actual work (spectral analysis, biometric scanning, packet inspection), rather than a generic purple SaaS look.
- **Type:** Space Grotesk (display), Inter (body), JetBrains Mono (labels/data/eyebrows).
- **Signature motif:** a "scan sweep" — a thin light line that sweeps across the hero and across project cards on hover — echoing the biometric/spectral scanning thread across all three featured projects.

## Getting started

This project is meant to be opened with **Claude Code** (or run locally with Node.js) since it needs `npm install` and a dev server — this chat environment can write the code but can't execute a Next.js build.

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

Requires Node.js 18.18+ (Node 20 LTS recommended).

## Project structure

```
src/
  app/
    layout.tsx        # fonts, metadata, providers
    page.tsx           # assembles all sections
    globals.css        # design tokens, glass/aurora/noise utilities
    sitemap.ts          # auto-generated sitemap.xml
    robots.ts           # auto-generated robots.txt
  components/
    layout/            # Navbar, Footer, SmoothScroll (Lenis), CursorGlow
    sections/           # Hero, About, Skills, Experience, Projects, Education, Contact
    ui/                 # GlassCard, MagneticButton, AnimatedCounter, ScanReveal, Aurora, SectionHeading
  data/                 # ← EDIT THESE to update content
    profile.ts          # name, bio, social links, resume URL, SEO
    experience.ts
    projects.ts
    skills.ts
    education.ts
  lib/utils.ts          # cn() class-merging helper
```

## Before you deploy — required steps

1. **Add real assets to `public/`:** `resume.pdf`, `favicon.ico`, `og-image.png` (see `public/ASSETS_NEEDED.md`).
2. **Update links in `src/data/profile.ts`:** your real GitHub URL, LinkedIn URL, and deployed domain (`seo.url`).
3. **Update `src/data/projects.ts`:** add real GitHub repo links and live demo URLs per project.
4. **Wire up the contact form:** it currently validates and shows a success state locally but doesn't send anywhere. Easiest options:
   - [Resend](https://resend.com) + a Next.js Route Handler (`src/app/api/contact/route.ts`)
   - [EmailJS](https://www.emailjs.com/) for a client-only integration
   - A simple `mailto:` fallback if you'd rather skip backend wiring entirely
5. **Optional:** add a real profile photo — swap the initials avatar in `Hero.tsx` for a `next/image` component once you have one.

## Deploying to Vercel

```bash
npm install -g vercel
vercel
```

Or connect the GitHub repo directly at [vercel.com/new](https://vercel.com/new) — Next.js projects deploy with zero config.

## Notes

- All content in `data/` was rewritten from the source CV, not copy-pasted — no fabricated metrics were added; only what the CV supports.
- Motion respects `prefers-reduced-motion` where meaningfully possible (cursor glow disables itself); Framer Motion's `whileInView` animations are subtle enough to leave as-is, but can be gated further behind a media query if desired.
