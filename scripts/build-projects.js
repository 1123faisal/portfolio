// Convert _src/projects/*.md case studies into static HTML pages in projects/.
// Usage: node scripts/build-projects.js
// Edit the .md source files, then run this script again to update the HTML pages.
// The _src folder starts with an underscore, so GitHub Pages does not publish it.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, '_src', 'projects');
const OUT = path.join(ROOT, 'projects');

// [source .md file, output .html file, fallback title (only when the .md has no H1)]
const PAGES = [
  ['forsite.md', 'forsite.html'],
  ['Caidrive.md', 'caidrive.html'],
  ['Health Safe Today.md', 'health-safe-today.html', 'Health Safe Today'],
  ['Kamrad Finder.md', 'kamrad-finder.html'],
  ['localdeals.md', 'localdeals.html'],
  ['MARBLELIFE.md', 'marblelife.html'],
  ['Nikshala.md', 'nikshala.html'],
];

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function inline(text) {
  const codes = [];
  let s = esc(text);
  s = s.replace(/&amp;nbsp;/g, '&nbsp;');
  s = s.replace(/`([^`]+)`/g, (_, c) => {
    codes.push('<code>' + c + '</code>');
    return '\u0000' + (codes.length - 1) + '\u0000';
  });
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const ext = /^https?:\/\//i.test(href);
    const attrs = ext ? ' target="_blank" rel="noopener noreferrer"' : '';
    return '<a href="' + href + '"' + attrs + '>' + label + '</a>';
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[i]);
  return s;
}

function splitRow(line) {
  let t = line.trim();
  if (t.startsWith('|')) t = t.slice(1);
  if (t.endsWith('|')) t = t.slice(0, -1);
  return t.split('|').map(c => c.trim());
}

const isTableSep = l => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(l);
const startsBlock = l =>
  /^(#{1,6})\s+/.test(l) || /^```/.test(l) || /^>\s?/.test(l) ||
  /^---+\s*$/.test(l) || /^[-*]\s+/.test(l) || /^\d+\.\s+/.test(l) || l.includes('|');

function mdToHtml(md) {
  const lines = md.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) { i++; continue; }

    // Fenced code
    if (/^```/.test(line)) {
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++; // closing fence
      out.push('<pre><code>' + esc(buf.join('\n')) + '</code></pre>');
      continue;
    }

    // Heading
    let m = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (m) {
      const lvl = m[1].length;
      out.push('<h' + lvl + '>' + inline(m[2]) + '</h' + lvl + '>');
      i++;
      continue;
    }

    // Horizontal rule: section headings already have a top border
    if (/^---+\s*$/.test(line)) { i++; continue; }

    // Blockquote
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      let html = '';
      buf.forEach((b, idx) => {
        const hard = /  $/.test(b);
        const clean = b.replace(/\s+$/, '');
        if (idx < buf.length - 1) {
          html += inline(clean) + (hard ? '<br />\n' : '\n');
        } else {
          html += inline(clean);
        }
      });
      out.push('<blockquote><p>' + html.replace(/\n/g, ' ') + '</p></blockquote>');
      continue;
    }

    // Table
    if (line.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const head = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      let t = '<div class="table-wrap"><table><thead><tr>';
      head.forEach(h => { t += '<th>' + inline(h) + '</th>'; });
      t += '</tr></thead><tbody>';
      rows.forEach(r => {
        t += '<tr>';
        for (let c = 0; c < head.length; c++) t += '<td>' + inline(r[c] || '') + '</td>';
        t += '</tr>';
      });
      t += '</tbody></table></div>';
      out.push(t);
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ''));
        i++;
      }
      out.push('<ul>' + items.map(it => '<li>' + inline(it) + '</li>').join('') + '</ul>');
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ''));
        i++;
      }
      out.push('<ol>' + items.map(it => '<li>' + inline(it) + '</li>').join('') + '</ol>');
      continue;
    }

    // Paragraph
    const buf = [];
    while (i < lines.length && lines[i].trim() && !(buf.length && startsBlock(lines[i]))) {
      buf.push(lines[i]);
      i++;
    }
    let p = buf.map((b, idx) => {
      const hard = /  $/.test(b);
      return inline(b.replace(/\s+$/, '')) + (idx < buf.length - 1 && hard ? '<br />' : '');
    }).join(' ');
    out.push('<p>' + p + '</p>');
  }

  return out.join('\n');
}

function metaTitle(md, fallback) {
  const m = md.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : fallback;
}

function metaDescription(md) {
  const blocks = md.replace(/\r\n?/g, '\n').split(/\n\s*\n/);
  for (const b of blocks) {
    const t = b.trim();
    if (!t || t.startsWith('#') || t.startsWith('>') || t.startsWith('|') || t.startsWith('-') || t.startsWith('```')) continue;
    let s = t
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_`>#]/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (s.length < 25) continue;
    if (s.length > 158) s = s.slice(0, 155).replace(/\s+\S*$/, '') + '…';
    return s;
  }
  return 'Case study by Faisal Khan.';
}

const CSS = `
:root{--bg:#0d0f14;--bg-2:#13161d;--card:#1a1e28;--text:#eef0f8;--text-2:#8892a4;--text-3:#7c88a1;--accent:#00d4ff;--border:rgba(255,255,255,.09);--ff-display:'Space Grotesk',system-ui,sans-serif;--ff-body:'Inter',system-ui,sans-serif;--ff-mono:'JetBrains Mono','Courier New',monospace;}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:80px}
body{background:var(--bg);color:var(--text);font-family:var(--ff-body);line-height:1.75;overflow-x:hidden}
a{color:var(--accent);text-decoration:none}
a:hover{text-decoration:underline}
a:focus-visible,button:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:4px}
.wrap{max-width:920px;margin:0 auto;padding:0 24px}
.skip{position:fixed;top:-60px;left:16px;z-index:100;background:var(--accent);color:var(--bg);font-weight:700;padding:10px 18px;border-radius:8px}
.skip:focus{top:12px}
.site-head{background:rgba(13,15,20,.94);border-bottom:1px solid var(--border);position:sticky;top:0;z-index:50;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.head-in{display:flex;align-items:center;justify-content:space-between;gap:16px;height:64px}
.brand{display:flex;align-items:center;gap:9px;color:var(--text);font-family:var(--ff-display);font-weight:800;font-size:18px}
.brand:hover{text-decoration:none;color:var(--accent)}
.logo{width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#00d4ff,#0099cc);color:var(--bg);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800}
.back{font-family:var(--ff-display);font-size:14px;font-weight:600;white-space:nowrap}
main{padding:56px 0 72px}
#content:focus{outline:none}
.doc h1{font-family:var(--ff-display);font-size:clamp(32px,5vw,46px);font-weight:800;line-height:1.12;letter-spacing:-.5px;margin-bottom:22px}
.doc h2{font-family:var(--ff-display);font-size:clamp(23px,3.2vw,30px);font-weight:700;line-height:1.2;margin:48px 0 16px;padding-top:26px;border-top:1px solid var(--border);letter-spacing:-.2px}
.doc h3{font-family:var(--ff-display);font-size:19px;font-weight:700;margin:30px 0 10px;color:var(--text)}
.doc p{margin:0 0 16px;color:var(--text-2);font-size:15.5px}
.doc strong{color:var(--text);font-weight:600}
.doc ul,.doc ol{margin:0 0 20px;padding-left:24px;color:var(--text-2);font-size:15.5px}
.doc li{margin-bottom:8px}
.doc li::marker{color:var(--accent)}
.doc blockquote{background:var(--card);border:1px solid var(--border);border-left:3px solid var(--accent);border-radius:10px;padding:16px 20px;margin:0 0 24px}
.doc blockquote p{margin:0;font-size:14.5px;line-height:1.85;color:var(--text-2)}
.doc code{font-family:var(--ff-mono);font-size:.88em;background:rgba(0,212,255,.08);border:1px solid rgba(0,212,255,.16);color:var(--accent);padding:1px 5px;border-radius:4px}
.doc pre{background:var(--bg-2);border:1px solid var(--border);border-radius:12px;padding:18px 20px;overflow-x:auto;margin:0 0 22px}
.doc pre code{background:none;border:0;color:var(--text);padding:0;font-size:13px;line-height:1.65;white-space:pre}
.table-wrap{overflow-x:auto;margin:0 0 24px;border:1px solid var(--border);border-radius:12px;background:var(--card)}
.doc table{border-collapse:collapse;width:100%;min-width:520px;font-size:14px}
.doc th{text-align:left;font-family:var(--ff-display);font-size:12.5px;letter-spacing:.4px;text-transform:uppercase;color:var(--accent);background:rgba(0,212,255,.06);padding:11px 14px;border-bottom:1px solid var(--border);white-space:nowrap}
.doc td{padding:10px 14px;border-bottom:1px solid var(--border);color:var(--text-2);vertical-align:top}
.doc tbody tr:last-child td{border-bottom:0}
.doc td strong{color:var(--text)}
.site-foot{border-top:1px solid var(--border);background:var(--bg-2);padding:26px 0;font-size:13.5px;color:var(--text-3)}
.foot-in{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.foot-in a{color:var(--text-2)}
.foot-in a:hover{color:var(--accent)}
.foot-links{display:flex;gap:18px;flex-wrap:wrap}
@media (max-width:600px){main{padding:36px 0 56px}.head-in{height:58px}.brand{font-size:16px}.doc p,.doc ul,.doc ol{font-size:15px}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
`;

function page(title, desc, bodyHtml, canonical) {
  const fullTitle = title + ' — Faisal Khan';
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="${esc(desc)}" />
  <meta name="author" content="Faisal Khan" />
  <meta name="robots" content="index, follow" />
  <meta name="theme-color" content="#0d0f14" />
  <!-- Open Graph -->
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Faisal Khan Portfolio" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:title" content="${esc(fullTitle)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:image" content="https://1123faisal.github.io/portfolio/og-image.png" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Faisal Khan – Senior Angular &amp; Frontend Engineer" />
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(fullTitle)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="https://1123faisal.github.io/portfolio/og-image.png" />
  <meta name="twitter:image:alt" content="Faisal Khan – Senior Angular &amp; Frontend Engineer" />
  <!-- Canonical -->
  <link rel="canonical" href="${canonical}" />
  <title>${esc(fullTitle)}</title>
  <style>${CSS}</style>
</head>
<body>
<a class="skip" href="#content">Skip to main content</a>
<header class="site-head">
  <div class="wrap head-in">
    <a class="brand" href="../index.html"><span class="logo" aria-hidden="true">FK</span> Faisal Khan</a>
    <a class="back" href="../index.html#projects">← All projects</a>
  </div>
</header>
<main id="content" class="wrap" tabindex="-1">
  <article class="doc">
${bodyHtml}
  </article>
</main>
<footer class="site-foot">
  <div class="wrap foot-in">
    <span>Case study by Faisal Khan · Senior Angular &amp; Frontend Engineer</span>
    <div class="foot-links">
      <a href="../index.html">Portfolio</a>
      <a href="../index.html#contact">Contact</a>
      <a href="https://github.com/1123faisal" target="_blank" rel="noopener">GitHub</a>
      <a href="https://in.linkedin.com/in/1123faisal" target="_blank" rel="noopener">LinkedIn</a>
    </div>
  </div>
</footer>
</body>
</html>
`;
}

const BASE = 'https://1123faisal.github.io/portfolio/';
const today = new Date().toISOString().slice(0, 10);

const changed = [];

for (const [src, outName, fallbackTitle] of PAGES) {
  const md = fs.readFileSync(path.join(SRC, src), 'utf8');
  const title = metaTitle(md, fallbackTitle || src.replace(/\.md$/, ''));
  let body = mdToHtml(md);
  if (!/<h1>/.test(body)) body = '<h1>' + esc(title) + '</h1>\n' + body;
  const desc = metaDescription(md);
  const canonical = BASE + 'projects/' + outName;
  const html = page(title, desc, body, canonical);
  const outPath = path.join(OUT, outName);
  const old = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : null;
  if (old === html) {
    console.log(outName + ' <- ' + src + ' | unchanged');
  } else {
    fs.writeFileSync(outPath, html, 'utf8');
    changed.push(outName);
    console.log(outName + ' <- ' + src + ' | ' + title);
  }
}

// Set lastmod = today only for case study pages whose HTML changed.
const sitemapPath = path.join(ROOT, 'sitemap.xml');
if (changed.length && fs.existsSync(sitemapPath)) {
  let xml = fs.readFileSync(sitemapPath, 'utf8');
  let updated = 0;
  for (const outName of changed) {
    const loc = BASE + 'projects/' + outName;
    const re = new RegExp('(<loc>' + loc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '</loc>\\s*<lastmod>)[^<]*(</lastmod>)');
    if (re.test(xml)) {
      xml = xml.replace(re, '$1' + today + '$2');
      updated++;
    } else {
      console.warn('sitemap.xml: no entry for ' + loc);
    }
  }
  fs.writeFileSync(sitemapPath, xml, 'utf8');
  console.log('sitemap.xml: lastmod set to ' + today + ' for ' + updated + ' case study pages');
}
