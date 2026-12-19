# Project Guidelines

## Project Overview
Personal resume and portfolio site for Faisal Khan — Senior Angular & Frontend Engineer.
Static HTML/CSS/JS only. No build tools, no npm, no frameworks, no JavaScript bundlers.
Hosted on GitHub Pages at `https://1123faisal.github.io/portfolio/`.

## Files
| File | Purpose |
|------|---------|
| `index.html` | Portfolio website with light and dark themes (main page) |
| `faisal_khan_resume.html` | Print-optimized, single-page resume |
| `faisal_khan_resume.pdf` | PDF download version of the resume (regenerate from the HTML after edits) |
| `Faisal_Khan_Resume_Frontend.docx` | Frontend-focused DOCX resume (Angular & Frontend Engineer), linked in the footer |
| `Faisal_Khan_Resume_FullStack.docx` | Full-Stack (MEAN) DOCX resume, linked in the footer |
| `passport-img.jfif` | Profile photo asset |
| `og-image.png` | 1200x630 social preview image (Open Graph / Twitter) |
| `linkedin-Profile.pdf` | LinkedIn profile export |
| `_src/projects/*.md` | Long-form case studies (source text). Not published: GitHub Pages skips folders that start with `_`. |
| `projects/*.html` | Rendered case study pages linked from the project cards. Regenerate them after editing the matching `.md` file with `node scripts/build-projects.js`. |
| `scripts/build-projects.js` | Markdown-to-HTML converter for the `_src/projects/*.md` case studies (run from the repo root) |
| `README.md` | GitHub profile README (mirrors bio, skills and projects) |

## Design Conventions

### Resume (`faisal_khan_resume.html`)
- Accent color: `#00728f` (teal), heading color: `#005a73` (dark teal)
- Fonts via Google Fonts: Inter only, with `system-ui` fallback
- Page width: `860px`, padding: `44px 52px`
- All styles are inline in `<style>` inside `<head>` — no external CSS files
- Print-first layout; avoid changes that break `@media print`

### Portfolio (`index.html`)
- Light and dark themes via CSS custom properties: dark values in `:root`, light values in `[data-theme="light"]`
- Theme toggle in the nav saves the choice in `localStorage` key `fk-theme`; first visit follows `prefers-color-scheme`. The case study pages in `projects/` use the same theme variables and toggle
- Dark theme: accent `--accent: #00d4ff` (cyan), background `--bg: #0d0f14`, text `--text: #eef0f8`
- Light theme: accent `--accent: #00728f` (teal), background `--bg: #f5f7fa`, text `--text: #10141c`
- Fonts via Google Fonts: Inter for headings, body and code (no other font families; `--ff-display`, `--ff-body` and `--ff-mono` all use Inter)
- All styles and scripts are inline inside `index.html`
- Includes JSON-LD structured data and Open Graph meta tags — keep them accurate
- Inline JavaScript handles: theme toggle, canvas background, typewriter, nav, mobile menu, scroll reveal, scroll progress, back-to-top, copy email, contact form (Formspree), and the AI twin chat widget (iframe at `https://ai-twin-chat.onrender.com/`, reloaded with `__theme=light` or `__theme=dark` to match the page theme)
- Keep progressive enhancement: content must stay visible with JavaScript disabled (`noscript` rules)

## Conventions
- **No external CSS/JS files** — keep everything self-contained in each HTML file
- **Semantic HTML** — use `<address>`, `<section>`, `<article>`, `<time>` etc. appropriately
- Do not nest interactive elements (for example, a `<button>` inside an `<a>`)
- Do not put `aria-live` on content that changes very often (for example, the typewriter text)
- Preserve existing `<meta>` SEO tags and structured data when editing content
- When updating skills or experience, mirror relevant changes across `index.html`, `faisal_khan_resume.html`, `README.md` and the matching `_src/projects/*.md` file
- After editing `faisal_khan_resume.html`, regenerate `faisal_khan_resume.pdf` from it
