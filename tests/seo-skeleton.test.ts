import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '..');
const read = (relativePath: string) => readFileSync(resolve(root, relativePath), 'utf8');

describe('SEO skeleton and content-lint guards', () => {
  it('uses h2/h3 in DecisionFilter so above-the-fold tools avoid H1-to-H3 heading skips', () => {
    const src = read('src/components/mdx/DecisionFilter.astro');
    expect(src).toContain('<h2 class="mt-1 text-lg font-bold">{title}</h2>');
    expect(src).toContain('<h3 class="font-semibold">{item.label}</h3>');
    expect(src).not.toContain('<h3 class="mt-1 text-lg font-bold">{title}</h3>');
    expect(src).not.toContain('<h4 class="font-semibold">{item.label}</h4>');
  });

  it('avoids > separators in ArticlePage hidden template metadata', () => {
    const src = read('src/components/article/ArticlePage.astro');
    expect(src).not.toContain("ARTICLE_TEMPLATE.format.join('>')");
  });

  it('supports expanded Recent Updates, optional homepage editorial/FAQ, and FAQPage JSON-LD', () => {
    const src = read('src/components/home/HomePage.astro');
    expect(src).toContain('home.updates?.limit ?? 8');
    expect(src).toContain('home.editorial');
    expect(src).toContain('faqPageJsonLd');
    expect(src).toContain('width="1280"');
    expect(src).toContain('height="720"');
  });

  it('renders Recent Updates as a 4-column grid and Popular as a full-width 3-column row without duplicate cover title overlays', () => {
    const home = read('src/components/home/HomePage.astro');
    expect(home).toContain('lg:grid-cols-4');
    expect(home).toContain('<ul class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">');
    const cover = read('src/components/article/ArticleCover.astro');
    expect(cover).toContain('showOverlayTitle = false');
  });

  it('supports the horizontal feature card layout in ExploreModules', () => {
    const explore = read('src/components/home/ExploreModules.astro');
    expect(explore).toContain('home-explore-card--single');
    expect(explore).toContain('grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);');
    expect(explore).toContain('rounded-2xl');
  });

  it('supports optional category overview intro, sections, and summary table in ListPage', () => {
    const src = read('src/components/article/ListPage.astro');
    expect(src).toContain('overviewIntro');
    expect(src).toContain('overviewSections');
    expect(src).toContain('overviewTable');
  });

  it('supports optional internal link on FaqSection items', () => {
    const src = read('src/components/home/FaqSection.astro');
    expect(src).toContain('item.link');
  });

  it('checks default-locale FAQ completeness and description truncation in check-content', () => {
    const src = read('scripts/check-content.ts');
    expect(src).toContain('home.faq.items');
    expect(src).toContain('meta description');
  });
});
