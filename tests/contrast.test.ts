import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const css = readFileSync('src/styles/global.css', 'utf8');

function tokens(block: string): Record<string, string> {
  return Object.fromEntries([...block.matchAll(/--([a-z-]+):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2]]));
}

const dark = tokens(css.match(/:root\s*{([^}]*)}/)![1]);
const light = { ...dark, ...tokens(css.match(/prefers-color-scheme:\s*light\)\s*{\s*:root\s*{([^}]*)}/)![1]) };

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const pairs: [string, string][] = [
  ['text', 'bg'],
  ['text-muted', 'bg'],
  ['accent', 'bg'],
  ['accent', 'bg-alt'],
  ['text', 'bg-alt'],
  ['text-muted', 'bg-alt'],
  ['on-accent', 'accent'],
];

for (const [name, theme] of [['dark', dark], ['light', light]] as const) {
  for (const [fg, bg] of pairs) {
    test(`${name}: ${fg} on ${bg} has contrast of at least 4.5`, () => {
      expect(ratio(theme[fg], theme[bg])).toBeGreaterThanOrEqual(4.5);
    });
  }
}
