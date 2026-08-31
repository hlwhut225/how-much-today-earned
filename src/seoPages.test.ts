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

  const publicPages = [
    ['index.html', 'See what you have earned today, minute by minute.'],
    ['hourly-wage-calculator/index.html', 'Hourly Wage Calculator'],
    ['daily-pay-calculator/index.html', 'Daily Pay Calculator'],
    ['monthly-salary-calculator/index.html', 'Monthly Salary Calculator'],
  ] as const;

  test.each(publicPages)('%s includes search-ready content', (path, heading) => {
    const page = readPage(path);

    expect(page).toContain('<html lang="en">');
    expect(page).toContain('name="description"');
    expect(page).toContain(`<h1>${heading}</h1>`);
    expect(page).toContain('href="/app/"');
    expect(page).toContain('href="/hourly-wage-calculator/"');
    expect(page).toContain('href="/daily-pay-calculator/"');
    expect(page).toContain('href="/monthly-salary-calculator/"');
  });
});
