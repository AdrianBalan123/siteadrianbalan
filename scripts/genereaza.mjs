// Regenerează TOATE paginile HTML din șabloane (assets/js/template.js)
// și din datele articolelor (data/articole.json + data/continut/*.html).
// Rulează după ce modifici designul sau textele din assets/js/content.js:
//   node scripts/genereaza.mjs
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createHash } from 'node:crypto';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const p = (...x) => path.join(root, ...x);

// cache busting: the pages ask for style.css?v=<hash>, so every change reaches visitors right away
const hash = createHash('sha256');
for (const f of ['assets/css/style.css', 'assets/js/main.js', 'assets/js/early.js', 'assets/js/brain.js', 'assets/js/home.js', 'assets/css/home.css']) hash.update(readFileSync(p(f)));
writeFileSync(p('assets/js/version.js'), `// generat de scripts/genereaza.mjs — nu edita de mână
export const V = '${hash.digest('hex').slice(0, 10)}';
`);
const T = await import('../assets/js/template.js');

const list = JSON.parse(readFileSync(p('data/articole.json'), 'utf8'));

writeFileSync(p('index.html'), T.homePage(list));
writeFileSync(p('articole.html'), T.articlesPage(list));
writeFileSync(p('despre.html'), T.aboutPage());
writeFileSync(p('servicii.html'), T.servicesPage());
writeFileSync(p('contact.html'), T.contactPage());
writeFileSync(p('confidentialitate.html'), T.privacyPage());
writeFileSync(p('404.html'), T.notFoundPage());
writeFileSync(p('sitemap.xml'), T.sitemap(list));

// English version of the main pages (articles stay in Romanian): /en, /en/about, /en/services, /en/contact, /en/privacy
mkdirSync(p('en'), { recursive: true });
writeFileSync(p('en.html'), T.homePage(list, 'en'));
writeFileSync(p('en', 'about.html'), T.aboutPage('en'));
writeFileSync(p('en', 'services.html'), T.servicesPage('en'));
writeFileSync(p('en', 'contact.html'), T.contactPage('en'));
writeFileSync(p('en', 'privacy.html'), T.privacyPage('en'));

mkdirSync(p('articole'), { recursive: true });
const keep = new Set();
for (const a of T.published(list)) {
  const content = readFileSync(p('data/continut', `${a.slug}.html`), 'utf8');
  writeFileSync(p('articole', `${a.slug}.html`), T.articlePage(a, content));
  keep.add(`${a.slug}.html`);
}
for (const f of readdirSync(p('articole'))) if (!keep.has(f)) rmSync(p('articole', f));

console.log(`Gata: 7 pagini + 5 în engleză + ${keep.size} articole generate.`);
