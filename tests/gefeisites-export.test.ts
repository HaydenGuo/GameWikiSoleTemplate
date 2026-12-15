import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  exportDistToGeFeiSites,
  extractHeadMetadata,
  mergeThemeStyles,
} from '../scripts/export-gefeisites.mjs';

describe('GeFeiSites export helpers', () => {
  it('preserves canonical and all JSON-LD scripts in headPatch', () => {
    const html = `<!doctype html><html><head>
      <title>FAQ</title>
      <meta name="description" content="Frequently asked questions." />
      <link rel="canonical" href="https://example.com/faq/" />
      <script type="application/ld+json">{"@type":"FAQPage"}</script>
      <script type="application/ld+json">{"@type":"BreadcrumbList"}</script>
    </head><body><h1>FAQ</h1></body></html>`;
    const meta = extractHeadMetadata(html);
    expect(meta.canonical).toBe('https://example.com/faq/');
    expect(meta.jsonLdBlocks).toHaveLength(2);
    expect(meta.headPatch).toContain('"@type":"FAQPage"');
    expect(meta.headPatch).toContain('"@type":"BreadcrumbList"');
  });

  it('merges theme tokens without stripping .prose or mobile media queries', () => {
    const merged = mergeThemeStyles(
      '.prose table { display: block; } @media (max-width: 640px) { [data-home-slot] { min-width: 0; } }',
      ':root { --font-sans: system-ui, sans-serif; }',
      '.custom-accent { color: red; }',
      'poe2-game.wiki',
    );
    expect(merged).toContain('--site-theme-id: "poe2-game.wiki"');
    expect(merged).toContain('--font-sans: system-ui, sans-serif;');
    expect(merged).toContain('.prose table');
    expect(merged).toContain('@media (max-width: 640px)');
    expect(merged).toContain('.custom-accent');
  });

  it('exports built dist fixture into theme/style.css, pages, and manifest.json', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gf-export-'));
    try {
      const distDir = path.join(tmp, 'dist');
      const outDir = path.join(tmp, 'out');
      const tokensPath = path.join(tmp, 'theme-tokens.css');
      fs.mkdirSync(path.join(distDir, 'faq'), { recursive: true });
      fs.writeFileSync(tokensPath, ':root { --radius: 0.5rem; }', 'utf8');
      fs.writeFileSync(path.join(distDir, 'styles.css'), '.prose h2 { font-weight: 700; }', 'utf8');
      fs.writeFileSync(
        path.join(distDir, 'index.html'),
        '<html><head><title>Home</title><meta name="description" content="Home desc." /><link rel="canonical" href="https://example.com/" /></head><body><h1>Home</h1></body></html>',
        'utf8',
      );
      fs.writeFileSync(
        path.join(distDir, 'faq', 'index.html'),
        '<html><head><title>FAQ</title><meta name="description" content="FAQ desc." /><script type="application/ld+json">{"@type":"FAQPage"}</script></head><body><h1>FAQ</h1></body></html>',
        'utf8',
      );

      const manifest = exportDistToGeFeiSites({
        distDir,
        outDir,
        tokensCssPath: tokensPath,
        siteSlug: 'test-wiki',
      });
      expect(manifest.pageCount).toBe(2);
      expect(fs.existsSync(path.join(outDir, 'theme', 'style.css'))).toBe(true);
      expect(fs.existsSync(path.join(outDir, 'manifest.json'))).toBe(true);
      const faqPayload = JSON.parse(fs.readFileSync(path.join(outDir, 'pages', 'faq.json'), 'utf8'));
      expect(faqPayload.headPatch).toContain('FAQPage');
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});
