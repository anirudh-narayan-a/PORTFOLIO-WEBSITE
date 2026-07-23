# Assets to add here

Drop these files into this `public/` folder — the code already references them:

- `resume.pdf` — your resume, linked from the navbar "Resume" button and hero CTA
- `favicon.ico` — browser tab icon (32x32 or 48x48)
- `og-image.png` — 1200x630 image used for social share previews (LinkedIn/Twitter/WhatsApp link previews)

## Also update in code

- `src/data/profile.ts` → `social.github`, `social.linkedin`, `seo.url` (your real deployed domain)
- `src/data/projects.ts` → each project's `github` and `demo` URLs
- Project screenshots: if you want per-project images, add them to `public/projects/` and extend the `Project` type + `ProjectCard` component with an `<Image>` (next/image) — happy to wire this up once you share the screenshots.
