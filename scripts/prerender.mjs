import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const serverDir = path.resolve(distDir, 'server');

function escapeHtmlText(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function run() {
  const indexHtmlPath = path.resolve(distDir, 'index.html');
  const templateOutPath = path.resolve(serverDir, 'template.html');
  const rawTemplate = fs.readFileSync(indexHtmlPath, 'utf8');

  fs.mkdirSync(serverDir, {recursive: true});
  fs.writeFileSync(templateOutPath, rawTemplate, 'utf8');

  const {render} = await import(path.resolve(serverDir, 'entry-server.mjs'));
  const {ALL_INDEXABLE_ROUTES} = await import(path.resolve(rootDir, 'src/data/seo.ts'));

  const siteOrigin = (
    process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
      ? process.env.APP_URL
      : process.env.CF_PAGES_URL || 'https://palm-beach-hotel.pages.dev'
  ).replace(/\/+$/, '');

  const routesToRender = [...ALL_INDEXABLE_ROUTES, '/404'];

  for (const route of routesToRender) {
    const rendered = render(route, siteOrigin);
    const safeTitle = escapeHtmlText(rendered.title);
    const safeDesc = escapeHtmlText(rendered.description);

    const html = rawTemplate
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
      .replace(
        /<meta\s+name="description"[\s\S]*?\/>/,
        `<meta name="description" content="${safeDesc}" />`,
      )
      .replace(
        /<meta\s+property="og:title"[\s\S]*?\/>/,
        `<meta property="og:title" content="${safeTitle}" />`,
      )
      .replace(
        /<meta\s+property="og:description"[\s\S]*?\/>/,
        `<meta property="og:description" content="${safeDesc}" />`,
      )
      .replace(
        /<meta\s+name="twitter:title"[\s\S]*?\/>/,
        `<meta name="twitter:title" content="${safeTitle}" />`,
      )
      .replace(
        /<meta\s+name="twitter:description"[\s\S]*?\/>/,
        `<meta name="twitter:description" content="${safeDesc}" />`,
      )
      .replace('<!--ssr-head-->', rendered.headHtml)
      .replace('<!--ssr-outlet-->', rendered.html);

    if (route === '/') {
      fs.writeFileSync(indexHtmlPath, html, 'utf8');
    } else if (route === '/404') {
      fs.writeFileSync(path.resolve(distDir, '404.html'), html, 'utf8');
    } else {
      const targetDir = path.resolve(distDir, route.replace(/^\//, ''));
      fs.mkdirSync(targetDir, {recursive: true});
      fs.writeFileSync(path.resolve(targetDir, 'index.html'), html, 'utf8');
    }
  }

  console.log(`Prerendered ${routesToRender.length} static routes into dist/.`);
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
