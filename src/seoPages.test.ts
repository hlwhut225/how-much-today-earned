import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, test } from 'vitest';

const readPage = (path: string) => readFileSync(resolve(path), 'utf8');

describe('SEO entry documents', () => {
  test('keeps the calculator out of search indexing', () => {
    const appPage = readPage('app/index.html');

    expect(appPage).toContain('name="robots" content="noindex"');
    expect(appPage).toContain('src="/src/main.tsx"');
  });

  test('does not mount React from the public homepage', () => {
    const home = readPage('index.html');

    expect(home).not.toContain('/src/main.tsx');
    expect(home).not.toContain('id="root"');
  });
});
