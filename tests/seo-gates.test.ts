import { describe, expect, it } from 'vitest';
import { auditHtmlDocument } from '../scripts/check-seo-gates';

const wrapHtml = (headExtra: string, body: string) => `<!doctype html>
<html lang="en">
<head>
  <title>Test Page</title>
  <meta name="description" content="Complete guide covering Shadow build progression, passive tree, and Spirit breakpoints." />
  ${headExtra}
</head>
<body>${body}</body>
</html>`;

describe('auditHtmlDocument SEO gates', () => {
  it('passes a clean page and allows empty alt="" on decorative images', () => {
    const html = wrapHtml(
      '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Article"}</script>',
      '<h1>Shadow Build Guide</h1><img src="/bg.png" alt="" aria-hidden="true" /><h2>Leveling</h2><img src="/chart.png" alt="Act 1 leveling path" />',
    );
    const res = auditHtmlDocument(html, '/builds/shadow/');
    expect(res.errors).toEqual([]);
    expect(res.warnings).toEqual([]);
  });

  it('errors on heading level skips and leaked body>sources text', () => {
    const html = wrapHtml('', '<h1>Filter Tool</h1><h3>Step 1</h3><p>body>sources</p>');
    const res = auditHtmlDocument(html, '/guides/filter/');
    expect(res.errors.some((e) => e.includes('heading level skip h1 -> h3'))).toBe(true);
    expect(res.errors.some((e) => e.includes('body>sources'))).toBe(true);
  });

  it('errors when an img tag is completely missing the alt attribute', () => {
    const html = wrapHtml('', '<h1>Boss Guide</h1><img src="/boss.png" />');
    const res = auditHtmlDocument(html, '/bosses/test/');
    expect(res.errors.some((e) => e.includes('missing alt attribute'))).toBe(true);
  });

  it('warns on truncated meta descriptions ending with ellipsis', () => {
    const html = `<!doctype html><html><head><meta name="description" content="Truncated summary..." /></head><body><h1>Title</h1></body></html>`;
    const res = auditHtmlDocument(html, '/guides/x/');
    expect(res.errors).toEqual([]);
    expect(res.warnings.some((w) => w.includes('ends with ellipsis'))).toBe(true);
  });

  it('requires FAQPage JSON-LD on /faq/ routes that render <details> items', () => {
    const body = '<h1>Game FAQ</h1><details><summary>Q1</summary><p>A1</p></details>';
    const missing = auditHtmlDocument(wrapHtml('', body), '/faq/');
    expect(missing.errors.some((e) => e.includes('FAQPage JSON-LD'))).toBe(true);

    const valid = auditHtmlDocument(
      wrapHtml('<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage"}</script>', body),
      '/faq/',
    );
    expect(valid.errors).toEqual([]);
  });
});
