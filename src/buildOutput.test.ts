import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';

const publicOutput = [
  'dist/index.html',
  'dist/hourly-wage-calculator/index.html',
  'dist/daily-pay-calculator/index.html',
  'dist/monthly-salary-calculator/index.html',
];

test('build emits static, indexable public pages', () => {
  for (const path of publicOutput) {
    expect(existsSync(resolve(path))).toBe(true);
    expect(readFileSync(resolve(path), 'utf8')).toContain('Open the calculator');
  }

  expect(readFileSync(resolve('dist/index.html'), 'utf8')).not.toContain('/src/main.tsx');
  expect(readFileSync(resolve('dist/app/index.html'), 'utf8')).toContain('noindex');
});
