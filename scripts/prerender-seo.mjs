import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const seoConfigPath = path.join(rootDir, 'src', 'config', 'seo-routes.json');

const seoManifest = JSON.parse(fs.readFileSync(seoConfigPath, 'utf8'));
const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function replaceMeta(html, attrName, attrKey, content) {
  const escaped = escapeHtml(content);
  const pattern = new RegExp(`(<meta\\s+${attrName}="${attrKey}"\\s+content=")[^"]*(")`, 'is');
  return html.replace(pattern, `$1${escaped}$2`);
}

let generated = 0;
for (const [routePath, meta] of Object.entries(seoManifest.routes)) {
  if (routePath === '/') continue;

  const canonicalUrl = `${seoManifest.siteOrigin}${meta.canonicalPath}`;
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
  );

  html = replaceMeta(html, 'name', 'description', meta.description);
  html = replaceMeta(html, 'property', 'og:title', meta.title);
  html = replaceMeta(html, 'property', 'og:description', meta.description);
  html = replaceMeta(html, 'property', 'og:url', canonicalUrl);
  html = replaceMeta(html, 'name', 'twitter:title', meta.title);
  html = replaceMeta(html, 'name', 'twitter:description', meta.description);

  if (meta.courseSchema) {
    const schemaScript = `    <script type="application/ld+json">\n${JSON.stringify(
      meta.courseSchema,
      null,
      2,
    )
      .split('\n')
      .map((line) => `      ${line}`)
      .join('\n')}\n    </script>\n  </head>`;
    html = html.replace('</head>', schemaScript);
  }

  const outDir = path.join(distDir, routePath.replace(/^\/+/, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  generated += 1;
}

console.log(`Prerendered SEO metadata for ${generated} routes into dist/.`);
