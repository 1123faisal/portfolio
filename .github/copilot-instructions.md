# Project Guidelines

## Project Overview
Personal resume and portfolio site for Faisal Khan — Senior Angular & Frontend Engineer.
Static HTML/CSS/JS only. No build tools, no npm, no frameworks, no JavaScript bundlers.
Hosted on GitHub Pages at `https://1123faisal.github.io/portfolio/`.

## Files
| File | Purpose |
|------|---------|
| `index.html` | Dark-theme portfolio website (main page) |
| `faisal_khan_resume.html` | Print-optimized, single-page resume |
| `faisal_khan_resume.pdf` | PDF download version of the resume (regenerate from the HTML after edits) |
| `passport-img.jfif` | Profile photo asset |
| `og-image.png` | 1200x630 social preview image (Open Graph / Twitter) |
| `linkedin-Profile.pdf` | LinkedIn profile export |
| `_src/projects/*.md` | Long-form case studies (source text). Not published: GitHub Pages skips folders that start with `_`. |
| `projects/*.html` | Rendered case study pages linked from the project cards. Regenerate them after editing the matching `.md` file with `node scripts/build-projects.js`. |
| `scripts/build-projects.js` | Markdown-to-HTML converter for the `_src/projects/*.md` case studies (run from the repo root) |
| `README.md` | GitHub profile README (mirrors bio, skills and projects) |

## Design Conventions

### Resume (`faisal_khan_resume.html`)
- Accent color: `#1a4f9c` (blue), dark heading: `#0d2d6e`
- Fonts: system stack — `'Segoe UI', 'Helvetica Neue', Arial, sans-serif`
- Page width: `860px`, padding: `44px 52px`
- All styles are inline in `<style>` inside `<head>` — no external CSS files
- Print-first layout; avoid changes that break `@media print`

### Portfolio (`index.html`)
- Dark theme via CSS custom properties defined in `:root`
- Accent: `--accent: #00d4ff` (cyan), background: `--bg: #0d0f14`
- Fonts via Google Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (code)
- All styles and scripts are inline inside `index.html`
- Includes JSON-LD structured data and Open Graph meta tags — keep them accurate
- Inline JavaScript handles: canvas background, typewriter, nav, mobile menu, scroll reveal, scroll progress, back-to-top, copy email, contact form (Formspree), and the AI twin chat widget (iframe at `https://ai-twin-chat.onrender.com/`)
- Keep progressive enhancement: content must stay visible with JavaScript disabled (`noscript` rules)

## Conventions
- **No external CSS/JS files** — keep everything self-contained in each HTML file
- **Semantic HTML** — use `<address>`, `<section>`, `<article>`, `<time>` etc. appropriately
- Do not nest interactive elements (for example, a `<button>` inside an `<a>`)
- Do not put `aria-live` on content that changes very often (for example, the typewriter text)
- Preserve existing `<meta>` SEO tags and structured data when editing content
- When updating skills or experience, mirror relevant changes across `index.html`, `faisal_khan_resume.html`, `README.md` and the matching `_src/projects/*.md` file
- After editing `faisal_khan_resume.html`, regenerate `faisal_khan_resume.pdf` from it
