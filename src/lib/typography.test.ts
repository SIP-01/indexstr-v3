import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

describe('responsive typography baseline', () => {
  const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf8');

  it('defines a bounded, fluid type scale for body and headings', () => {
    expect(css).toContain('--type-body: clamp(');
    expect(css).toContain('--type-h1: clamp(');
    expect(css).toContain('--type-h2: clamp(');
    expect(css).toContain('--type-h3: clamp(');
  });

  it('keeps the document at user-scalable 100% instead of forcing a fixed pixel size', () => {
    expect(css).toContain('font-size: 100%;');
    expect(css).toContain('text-size-adjust: 100%;');
    expect(css).not.toMatch(/maximum-scale\s*=\s*1/);
  });

  it('includes a compact-phone typography pass and wrapping for long identifiers', () => {
    expect(css).toContain('@media (max-width: 640px)');
    expect(css).toContain('overflow-wrap: anywhere;');
  });
});
