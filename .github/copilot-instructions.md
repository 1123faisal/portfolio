# Project Guidelines

## Project Overview
Personal resume and portfolio site for Faisal Khan — Senior Full-Stack Engineer (Angular + Node.js/MEAN).
Static HTML/CSS/JS only. No build tools, no npm, no frameworks, no JavaScript bundlers.
Hosted on GitHub Pages at `https://1123faisal.github.io/portfolio/`.

## Files
| File | Purpose |
|------|---------|
| `index.html` | Portfolio website with light and dark themes (main page) |
| `Faisal_Khan_Resume.docx` | Combined resume (Frontend + Full-Stack / MEAN) in DOCX, linked in the footer |
| `Faisal_Khan_Resume.pdf` | Same resume in PDF, linked in the top menu and the hero button |
| `404.html` | Shown by GitHub Pages for addresses that don't exist. Its links must start with `/portfolio/` |
| `faisal-khan.jpg` | Profile photo asset |
| `og-image.jpg` | 1200x630 social preview image (Open Graph / Twitter) |
| `_src/projects/*.md` | Long-form case studies (source text). Not published: GitHub Pages skips folders that start with `_`. |
| `projects/*.html` | Rendered case study pages linked from the project cards. Regenerate them after editing the matching `.md` file with `node scripts/build-projects.js`. |
| `scripts/build-projects.js` | Markdown-to-HTML converter for the `_src/projects/*.md` case studies (run from the repo root) |
| `scripts/site.test.js` | Checks links, ids, structured data and the sitemap: `node --test scripts/site.test.js`. GitHub runs it on every push |
| `README.md` | GitHub profile README (mirrors bio, skills and projects) |

## Design Conventions

### Resume (`Faisal_Khan_Resume.docx`)
- One combined DOCX that includes both the Frontend and Full-Stack (MEAN) content
- Heading color: `#1A2B4C` (navy), contact text: `#555555` (grey)
- Resume files: `Faisal_Khan_Resume.docx` (footer) and `Faisal_Khan_Resume.pdf` (top menu and hero button). Keep them in sync.

### Portfolio (`index.html`)
- Light and dark themes via CSS custom properties: dark values in `:root`, light values in `[data-theme="light"]`
- Theme toggle in the nav saves the choice in `localStorage` key `fk-theme`; first visit follows `prefers-color-scheme`. The case study pages in `projects/` use the same theme variables and toggle
- Dark theme: accent `--accent: #00d4ff` (cyan), background `--bg: #0d0f14`, text `--text: #eef0f8`
- Light theme: accent `--accent: #00728f` (teal), background `--bg: #f5f7fa`, text `--text: #10141c`
- Fonts via Google Fonts: Inter for headings, body and code (no other font families; `--ff-display`, `--ff-body` and `--ff-mono` all use Inter)
- All styles and scripts are inline inside `index.html`
- Includes JSON-LD structured data and Open Graph meta tags — keep them accurate
- Inline JavaScript handles: theme toggle, canvas background, typewriter, nav, mobile menu, scroll reveal, scroll progress, back-to-top, copy email, contact form (Formspree), and the AI twin chat widget (iframe at `https://ai-twin-chat.onrender.com/`, reloaded with `__theme=light` or `__theme=dark` to match the page theme)
- Keep progressive enhancement: content must stay visible with JavaScript disabled (`noscript` rules) or when a script fails (the `reveal-on` class)

## Conventions
- **No external CSS/JS files** — keep everything self-contained in each HTML file
- **Semantic HTML** — use `<address>`, `<section>`, `<article>`, `<time>` etc. appropriately
- Do not nest interactive elements (for example, a `<button>` inside an `<a>`)
- Do not put `aria-live` on content that changes very often (for example, the typewriter text)
- Preserve existing `<meta>` SEO tags and structured data when editing content
- When updating skills or experience, mirror relevant changes across `index.html`, `Faisal_Khan_Resume.docx`, `README.md` and the matching `_src/projects/*.md` file
