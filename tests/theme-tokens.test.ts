import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '..');
const read = (relativePath: string) => readFileSync(resolve(root, relativePath), 'utf8');

describe('theme tokens and responsive prose styling', () => {
  it('defines customizable visual extension tokens in src/styles/theme-tokens.css', () => {
    const tokensPath = resolve(root, 'src/styles/theme-tokens.css');
    expect(existsSync(tokensPath)).toBe(true);
    const css = read('src/styles/theme-tokens.css');
    expect(css).toContain('--font-sans:');
    expect(css).toContain('--font-heading:');
    expect(css).toContain('--surface-table-header:');
    expect(css).toContain('--surface-verdict-bg:');
  });

  it('imports theme-tokens.css from BaseLayout.astro', () => {
    const layout = read('src/components/layout/BaseLayout.astro');
    expect(layout).toContain("import '../../styles/theme-tokens.css';");
  });

  it('keeps --brand tokens in globals.css and provides verdict, system font, and 390px guards', () => {
    const globals = read('src/styles/globals.css');
    expect(globals).toContain('--brand:');
    expect(globals).toContain('var(--font-sans');
    expect(globals).toContain('.seo-verdict-box');
    expect(globals).toContain('@media (max-width: 640px)');
    expect(globals).toContain('overscroll-behavior-inline: contain');
  });
});
