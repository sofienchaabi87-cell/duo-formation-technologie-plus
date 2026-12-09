import fs from 'node:fs/promises';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import React from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { createServer } from 'vite';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const vite = await createServer({
  configFile: path.join(root, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
});

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);

const renderRoute = (element) =>
  new Promise((resolve, reject) => {
    const output = new PassThrough();
    const chunks = [];
    output.on('data', (chunk) => chunks.push(chunk));
    output.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    output.on('error', reject);

    const stream = renderToPipeableStream(element, {
      onAllReady() {
        stream.pipe(output);
      },
      onShellError: reject,
      onError(error) {
        console.error('Prerender error:', error);
      },
    });
  });

try {
  const [{ default: App }, { RouterProvider }, { ThemeProvider }, seoData, catalogue, structuredData] =
    await Promise.all([
      vite.ssrLoadModule('/src/App.tsx'),
      vite.ssrLoadModule('/src/router/Router.tsx'),
      vite.ssrLoadModule('/src/context/ThemeContext.tsx'),
      vite.ssrLoadModule('/src/data/routesMeta.ts'),
      vite.ssrLoadModule('/src/data/catalogue.ts'),
      vite.ssrLoadModule('/src/seo/structuredData.ts'),
    ]);

  const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');
  const routes = Object.entries(seoData.ROUTES_SEO).filter(([route, meta]) =>
    route !== seoData.APP_ROUTES.admin && meta.robots !== seoData.NOINDEX_ROBOTS
  );
  const programs = catalogue.CATALOGUE_DATA;
  const programRoutes = programs
    .map((program) => [seoData.getProgrammeRoute(program), program])
    .filter(([route]) => !seoData.ROUTES_SEO[route]);
  const pages = [...routes.map(([route]) => [route, undefined]), ...programRoutes];

  for (const [route, program] of pages) {
    const app = React.createElement(
      ThemeProvider,
      null,
      React.createElement(
        RouterProvider,
        { initialPath: route },
        React.createElement(App)
      )
    );
    const markup = await renderRoute(app);
    const seo = program
      ? {
          title: program.seoTitle || `${program.title} — DUO Formation & Technologie Plus`,
          description:
            program.seoDescription ||
            `${program.description} (${program.category} • ${program.duration} • ${program.format}).`,
          robots: seoData.DEFAULT_ROBOTS,
          canonicalPath: seoData.getProgrammeRoute(program),
          ogType: 'article',
        }
      : seoData.ROUTES_SEO[route];
    const canonical = `${seoData.SITE_BASE_URL}${seo.canonicalPath === '/' ? '/' : seo.canonicalPath}`;
    let html = template.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(seo.title)}</title>`);
    html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(seo.description)}$2`);
    html = html.replace(/(<meta\s+name="robots"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(seo.robots)}$2`);
    html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/, `$1${escapeHtml(canonical)}$2`);
    html = html.replace(/(<meta\s+property="og:type"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(seo.ogType || 'website')}$2`);
    html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(seo.title)}$2`);
    html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(seo.description)}$2`);
    html = html.replace(/(<meta\s+property="og:url"\s+content=")[^"]*("\s*\/?>)/, `$1${escapeHtml(canonical)}$2`);

    const graph = structuredData.buildStructuredDataGraph(route, programs, program);
    if (graph) {
      const jsonLd = JSON.stringify(graph).replace(/</g, '\\u003c');
      html = html.replace('</head>', `<script type="application/ld+json">${jsonLd}</script></head>`);
    }

    const outputPath = route === '/' ? path.join(distDir, 'index.html') : path.join(distDir, `${route.slice(1)}.html`);
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, html, 'utf8');
    console.log(`Prerendered ${route}`);
  }
} finally {
  await vite.close();
}
