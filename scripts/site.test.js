// Checks the site for broken links and mistakes that are easy to miss by eye.
// Usage: node --test scripts/site.test.js   (GitHub also runs it on every push)

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://1123faisal.github.io/portfolio/';
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const pages = [
  ...fs.readdirSync(ROOT).filter(f => f.endsWith('.html')),
  ...fs.readdirSync(path.join(ROOT, 'projects')).filter(f => f.endsWith('.html')).map(f => 'projects/' + f),
];

// The page's own markup, without scripts and styles
const markup = html => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '');
const idsIn = html => [...markup(html).matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);

// The file in this folder that a link points to, or null for links to other sites
function localFile(page, link) {
  const url = new URL(link.replace(/&amp;/g, '&'), SITE + page);
  if (!url.href.startsWith(SITE)) return null;
  const file = decodeURIComponent(url.pathname.slice(new URL(SITE).pathname.length));
  return { file: file || 'index.html', anchor: decodeURIComponent(url.hash.slice(1)) };
}

for (const page of pages) {
  const html = read(page);

  test(`${page}: links, images and anchors point to something that exists`, () => {
    for (const [, link] of markup(html).matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const target = localFile(page, link);
      if (!target) continue;
      assert.ok(fs.existsSync(path.join(ROOT, target.file)), `${link} is missing`);
      if (target.anchor && target.file.endsWith('.html')) {
        assert.ok(idsIn(read(target.file)).includes(target.anchor), `${link}: nothing has that id`);
      }
    }
  });

  test(`${page}: ids are unique`, () => {
    const ids = idsIn(html);
    assert.deepStrictEqual(ids.filter((id, i) => ids.indexOf(id) !== i), []);
  });

  test(`${page}: structured data is valid and its images exist`, () => {
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const { image } = JSON.parse(json);
      if (image) assert.ok(fs.existsSync(path.join(ROOT, localFile(page, image).file)), `${image} is missing`);
    }
  });
}

test('sitemap lists every page once, except the 404 page', () => {
  const listed = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => localFile('', m[1]).file);
  assert.deepStrictEqual(listed.sort(), pages.filter(p => p !== '404.html').sort());
});

test('no page mentions a notice period', () => {
  for (const page of pages) assert.doesNotMatch(read(page), /notice period/i, page);
});

test('no page links to a site or app that no longer exists', () => {
  const gone = /healthsafetoday\.com|play\.google\.com\/store\/apps\/details\?id=branded\.m50f2798b62f74124bf6ebe4f53bd3cb6/;
  for (const file of [...pages, 'README.md']) assert.doesNotMatch(read(file), gone, file);
});

test('there is a 404 page, and its links work from any address', () => {
  // GitHub shows this page at the address that was not found, so relative links would break
  for (const [, link] of markup(read('404.html')).matchAll(/\shref="([^"]+)"/g)) {
    assert.match(link, /^(\/portfolio\/|https:|mailto:)/);
  }
});

test('the services section links to each Upwork service', () => {
  const section = read('index.html').match(/<section id="services"[\s\S]*?<\/section>/)?.[0] ?? '';
  const ids = [...section.matchAll(/href="https:\/\/www\.upwork\.com\/services\/product\/[a-z0-9-]+-(\d+)"/g)].map(m => m[1]);
  assert.deepStrictEqual(ids, ['2137576027554873004', '2137591880614779067', '2137592626511013553']);
});

test('only courses with a certificate are listed as certifications', () => {
  const earned = ['Node.js', 'React.js', 'Go', 'LLM Engineer', 'htmx', 'Micro Frontends with React', 'GenAI'];
  const html = read('index.html');
  const pills = html.split('<span class="cat-title">Certifications</span>')[1].split('</section>')[0];
  assert.deepStrictEqual([...pills.matchAll(/<span class="pill">([^<]+)<\/span>/g)].map(m => m[1]), earned);
  assert.deepStrictEqual([...html.matchAll(/"EducationalOccupationalCredential", "name": "([^"]+)"/g)].map(m => m[1]), earned);
  assert.ok(read('README.md').includes(earned.join(' · ')), 'README.md lists different certifications');
});

test('the Angular range reaches the version used on ForSite, and Flutter is not listed as a skill', () => {
  for (const file of ['index.html', 'README.md']) {
    const text = read(file);
    assert.match(text, /Angular[ _]17–21/, `${file} has an old Angular range`);
    assert.doesNotMatch(text, /Flutter/, `${file} still lists Flutter`);
  }
});
