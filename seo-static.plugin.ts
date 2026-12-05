import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { allPublicPages, renderHeadTags, absoluteUrl, type SeoStrings } from './src/config/seo';

const START = '<!--seo:start-->';
const END = '<!--seo:end-->';

const loadPages = (root: string) => {
  const read = (p: string) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
  const content = read('src/data/content.json');
  const sr = read('src/i18n/sr.json');
  const strings: SeoStrings = {
    ...sr.seo,
    breadcrumbHome: sr.nav.home,
    breadcrumbServices: sr.nav.services,
    breadcrumbBlog: sr.nav.blog,
  };
  return allPublicPages(strings, content);
};

/**
 * - On every dev start and build: writes public/sitemap.xml.
 * - After the build: writes one HTML file per public page with its own title,
 *   description, canonical, share tags and structured data.
 * Crawlers and link previews that do not run JavaScript read these files.
 */
export const seoStatic = (): Plugin => ({
  name: 'seo-static',
  buildStart() {
    const root = process.cwd();
    const urls = loadPages(root)
      .map((p) => {
        const lastmod = p.lastmod ? `\n    <lastmod>${p.lastmod.slice(0, 10)}</lastmod>` : '';
        return `  <url>\n    <loc>${absoluteUrl(p.path!)}</loc>${lastmod}\n  </url>`;
      })
      .join('\n');
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
    const file = path.join(root, 'public', 'sitemap.xml');
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== xml) fs.writeFileSync(file, xml);
  },
  closeBundle() {
    const root = process.cwd();
    const dist = path.join(root, 'dist');
    const indexFile = path.join(dist, 'index.html');
    if (!fs.existsSync(indexFile)) return;

    const template = fs.readFileSync(indexFile, 'utf8');
    const from = template.indexOf(START);
    const to = template.indexOf(END);
    if (from === -1 || to === -1) throw new Error('seo-static: SEO markers missing in index.html');
    const withHead = (tags: string) => `${template.slice(0, from)}${START}\n    ${tags}\n    ${template.slice(to)}`;

    const pages = loadPages(root);
    for (const page of pages) {
      const file = page.path === '/' ? indexFile : path.join(dist, `${page.path}.html`);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, withHead(renderHeadTags(page)));
    }
    console.log(`seo-static: ${pages.length} static pages`);
  },
});
