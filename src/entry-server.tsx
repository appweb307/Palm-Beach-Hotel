import React from 'react';
import {renderToString} from 'react-dom/server';
import App from './App.tsx';
import {resolveRouteSeo, buildStructuredData} from './data/seo.ts';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function render(url: string, origin: string) {
  const pathname = url.split('?')[0] || '/';
  const seo = resolveRouteSeo(pathname);
  const cleanOrigin = origin.replace(/\/+$/, '');
  const canonicalUrl = `${cleanOrigin}${seo.path}`;
  const ogImageUrl = seo.ogImage.startsWith('http')
    ? seo.ogImage
    : `${cleanOrigin}${seo.ogImage}`;

  const schemas = buildStructuredData(seo, cleanOrigin);
  const schemaScripts = schemas
    .map(
      (schema) =>
        `<script type="application/ld+json">${JSON.stringify(schema)}</script>`,
    )
    .join('\n    ');

  const headHtml = [
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    schemaScripts,
  ].join('\n    ');

  const html = renderToString(<App initialPath={pathname} />);

  return {
    html,
    headHtml,
    title: seo.title,
    description: seo.description,
    statusCode: seo.is404 ? 404 : 200,
  };
}
