/**
 * export-gefeisites.mjs
 *
 * Generic GeFeiSites export utility for built Astro output (dist/).
 * - Extracts title, description, canonical, and ALL JSON-LD blocks into head_patch.
 * - Safely merges theme-tokens.css + optional site custom CSS + built CSS
 *   without stripping .prose, table, or @media rules.
 */
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

export function extractHeadMetadata(html) {
  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';

  const descMatch = html.match(/<meta\s+[^>]*name=["']description["'][^>]*>/i);
  const descContentMatch = descMatch?.[0].match(/content=["']([^"']*)["']/i);
  const description = descContentMatch ? descContentMatch[1].trim() : '';

  const canonMatch = html.match(/<link\s+[^>]*rel=["']canonical["'][^>]*>/i);
  const canonHrefMatch = canonMatch?.[0].match(/href=["']([^"']*)["']/i);
  const canonical = canonHrefMatch ? canonHrefMatch[1].trim() : '';

  const jsonLdBlocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi)]
    .map((m) => m[0].trim())
    .filter(Boolean);

  const headParts = [];
  if (canonical) {
    headParts.push(`<link rel="canonical" href="${canonical}">`);
  }
  headParts.push(...jsonLdBlocks);

  return {
    title,
    description,
    canonical,
    jsonLdBlocks,
    headPatch: headParts.join('\n'),
  };
}

export function mergeThemeStyles(builtCss, localTokensCss = '', customThemeCss = '', siteSlug = 'game-wiki') {
  const safeSlug = String(siteSlug || 'game-wiki').replace(/[^a-z0-9._-]+/gi, '-').toLowerCase();
  const header = `/* GeFeiSites single-source theme bundle (${safeSlug}) */\n:root { --site-theme-id: "${safeSlug}"; }`;
  return [header, localTokensCss.trim(), customThemeCss.trim(), builtCss.trim()]
    .filter(Boolean)
    .join('\n\n') + '\n';
}

function walkFiles(dir, ext) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, ext));
    } else if (entry.name.endsWith(ext)) {
      results.push(full);
    }
  }
  return results;
}

export function exportDistToGeFeiSites({
  distDir,
  outDir,
  tokensCssPath = '',
  customThemeCssPath = '',
  siteSlug = 'game-wiki',
}) {
  if (!fs.existsSync(distDir)) {
    throw new Error(`dist directory not found: ${distDir}`);
  }

  const localTokensCss = tokensCssPath && fs.existsSync(tokensCssPath) ? fs.readFileSync(tokensCssPath, 'utf8') : '';
  const customThemeCss = customThemeCssPath && fs.existsSync(customThemeCssPath) ? fs.readFileSync(customThemeCssPath, 'utf8') : '';
  const builtCssFiles = walkFiles(distDir, '.css').sort();
  const builtCss = builtCssFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n\n');
  const mergedStyleCss = mergeThemeStyles(builtCss, localTokensCss, customThemeCss, siteSlug);

  const themeDir = path.join(outDir, 'theme');
  const pagesDir = path.join(outDir, 'pages');
  fs.mkdirSync(themeDir, { recursive: true });
  fs.mkdirSync(pagesDir, { recursive: true });
  fs.writeFileSync(path.join(themeDir, 'style.css'), mergedStyleCss, 'utf8');

  const htmlFiles = walkFiles(distDir, '.html').sort();
  const routes = [];

  for (const htmlPath of htmlFiles) {
    const rel = path.relative(distDir, htmlPath).split(path.sep).join('/');
    if (rel === '404.html' || rel.startsWith('landing/') || rel.startsWith('zh/landing/')) {
      continue;
    }
    const route = rel === 'index.html' ? '/' : `/${rel.replace(/index\.html$/, '')}`;
    const html = fs.readFileSync(htmlPath, 'utf8');
    const meta = extractHeadMetadata(html);
    const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i);
    const bodyHtml = bodyMatch ? bodyMatch[1].trim() : html;

    const safeFileKey = route === '/' ? 'index' : route.replace(/^\/|\/$/g, '').replace(/\//g, '__');
    fs.writeFileSync(
      path.join(pagesDir, `${safeFileKey}.json`),
      JSON.stringify({ route, ...meta, bodyHtml }, null, 2),
      'utf8',
    );

    routes.push({
      route,
      title: meta.title,
      description: meta.description,
      canonical: meta.canonical,
      jsonLdCount: meta.jsonLdBlocks.length,
      headPatch: meta.headPatch,
    });
  }

  const manifest = {
    siteSlug,
    generatedAt: new Date().toISOString(),
    styleBytes: Buffer.byteLength(mergedStyleCss, 'utf8'),
    pageCount: routes.length,
    routes,
  };
  fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  return manifest;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const root = process.cwd();
  const distDir = path.resolve(root, 'dist');
  const outDir = path.resolve(root, 'gefeisites-export');
  const tokensCssPath = path.resolve(root, 'src/styles/theme-tokens.css');
  const customThemeCssPath = path.resolve(root, 'theme/style.css');
  const siteSlug = path.basename(root);
  const manifest = exportDistToGeFeiSites({ distDir, outDir, tokensCssPath, customThemeCssPath, siteSlug });
  console.log(`✅ Exported ${manifest.pageCount} routes and ${manifest.styleBytes} bytes of style.css to ${outDir}`);
}
