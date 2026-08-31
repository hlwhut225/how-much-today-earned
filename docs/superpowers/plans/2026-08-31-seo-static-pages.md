# SEO Static Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish crawler-readable English landing pages while keeping the Chinese, browser-local earnings calculator at `/app/`.

**Architecture:** Configure Vite as a five-entry multi-page application. Four plain semantic HTML pages carry indexable English content in the initial response; the React application moves behind `app/index.html` and retains the current `src/main.tsx` entry point and localStorage behavior.

**Tech Stack:** Vite 8, React 19, TypeScript 7, Vitest 4, Testing Library.

**Spec:** `docs/superpowers/specs/2026-08-31-seo-static-pages-design.md`

## Global Constraints

- Public SEO copy is English; calculator UI remains Chinese and all personal earnings remain in browser-local storage.
- Public pages must be readable with JavaScript disabled and must not mount React.
- Public routes are `/`, `/hourly-wage-calculator/`, `/daily-pay-calculator/`, and `/monthly-salary-calculator/`; `/app/` has `noindex`.
- Do not add a backend, account system, tracking SDK, exchange-rate API, SSR framework, canonical URL, robots.txt, or sitemap.xml in this change.
- Preserve the existing income-calculation tests and localStorage key/value behavior.

---

## File Structure

- `index.html` — crawler-readable English homepage.
- `hourly-wage-calculator/index.html` — crawler-readable hourly-pay landing page.
- `daily-pay-calculator/index.html` — crawler-readable daily-pay landing page.
- `monthly-salary-calculator/index.html` — crawler-readable monthly-salary landing page.
- `app/index.html` — Chinese `noindex` React entry document.
- `src/styles.css` — shared public-page styles plus existing dashboard styles.
- `vite.config.ts` — Vite multi-page input mapping.
- `src/seoPages.test.ts` — source-level assertions for required public page structure and `/app/` index policy.
- `src/buildOutput.test.ts` — checks built output contains each independent HTML entry and no React mount script in public pages.

### Task 1: Add multi-page entry points and protect the calculator route

**Files:**
- Create: `app/index.html`
- Modify: `vite.config.ts`
- Modify: `index.html`
- Test: `src/seoPages.test.ts`

**Interfaces:**
- Consumes: `src/main.tsx` as the existing React mount script.
- Produces: Vite input entries named `home`, `hourly`, `daily`, `monthly`, and `app`; `/app/` serves the unchanged React application.

- [ ] **Step 1: Write the failing entry-point assertions**

```ts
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
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- src/seoPages.test.ts`

Expected: FAIL because `app/index.html` does not exist and the current root HTML mounts React.

- [ ] **Step 3: Move the React document and configure all Vite inputs**

Create `app/index.html` with the existing Chinese document shell, add `<meta name="robots" content="noindex">`, and keep `<script type="module" src="/src/main.tsx"></script>`. Replace root `index.html` with a semantic English shell containing no root mount or script. In `vite.config.ts`, use `fileURLToPath(new URL(..., import.meta.url))` and `build.rollupOptions.input`:

```ts
input: {
  home: fileURLToPath(new URL('./index.html', import.meta.url)),
  hourly: fileURLToPath(new URL('./hourly-wage-calculator/index.html', import.meta.url)),
  daily: fileURLToPath(new URL('./daily-pay-calculator/index.html', import.meta.url)),
  monthly: fileURLToPath(new URL('./monthly-salary-calculator/index.html', import.meta.url)),
  app: fileURLToPath(new URL('./app/index.html', import.meta.url)),
},
```

- [ ] **Step 4: Run the focused test to verify it passes**

Run: `npm test -- src/seoPages.test.ts`

Expected: PASS for the calculator’s `noindex` policy and root page’s lack of a React mount.

- [ ] **Step 5: Commit the independently working route structure**

```bash
git add app/index.html index.html vite.config.ts src/seoPages.test.ts
git commit -m "feat: split calculator into app route"
```

### Task 2: Author indexable English content pages and responsive shared styling

**Files:**
- Create: `hourly-wage-calculator/index.html`
- Create: `daily-pay-calculator/index.html`
- Create: `monthly-salary-calculator/index.html`
- Modify: `index.html`
- Modify: `src/styles.css`
- Modify: `src/seoPages.test.ts`

**Interfaces:**
- Consumes: public route URLs and `app/index.html` from Task 1.
- Produces: five interlinked navigation targets, all public pages with title, description, English language marker, meaningful heading, formula/FAQ content, and a CTA to `/app/`.

- [ ] **Step 1: Extend the failing content tests**

```ts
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
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- src/seoPages.test.ts`

Expected: FAIL because the three calculator landing-page documents have not been created and homepage content is absent.

- [ ] **Step 3: Implement semantic page copy and layout**

For each public document, add unique `<title>`, concise `meta name="description"`, matching Open Graph title/description, header navigation to all public routes, a primary `<main>`, one exact `<h1>`, explanatory sections, formula/assumptions, two or more FAQ items, and a visible `<a href="/app/">Open the calculator</a>`.

Use this shared page shape, adapting the main content to each pay type:

```html
<body class="marketing-page">
  <header class="site-header">...</header>
  <main>
    <section class="marketing-hero">...</section>
    <section class="content-section">...</section>
    <section class="faq" aria-labelledby="faq-title">...</section>
  </main>
  <footer class="site-footer">...</footer>
</body>
```

Append scoped `.marketing-page`, `.site-header`, `.marketing-hero`, `.content-section`, `.calculator-link`, `.faq`, and responsive mobile rules to `src/styles.css`; do not alter dashboard class behavior.

- [ ] **Step 4: Run the public content test to verify it passes**

Run: `npm test -- src/seoPages.test.ts`

Expected: PASS for all four public documents.

- [ ] **Step 5: Commit the complete content surface**

```bash
git add index.html hourly-wage-calculator/index.html daily-pay-calculator/index.html monthly-salary-calculator/index.html src/styles.css src/seoPages.test.ts
git commit -m "feat: add crawler-readable wage calculator pages"
```

### Task 3: Verify generated HTML and document local development URLs

**Files:**
- Create: `src/buildOutput.test.ts`
- Modify: `README.md`

**Interfaces:**
- Consumes: Vite multi-page entries from Tasks 1–2.
- Produces: repeatable assertion that build output includes all static pages and README commands/URLs for reviewers.

- [ ] **Step 1: Write the failing build-output test**

```ts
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
```

- [ ] **Step 2: Run build then test to verify its initial state**

Run: `npm run build; npm test -- src/buildOutput.test.ts`

Expected: The test initially fails until the multi-page build configuration and content pages from Tasks 1–2 are present; after those tasks it passes.

- [ ] **Step 3: Add build verification and usage documentation**

Keep the test above as a post-build regression check. Update README with these development URLs and clarify that public pages are static while `/app/` is the private local calculator:

```text
http://127.0.0.1:5173/
http://127.0.0.1:5173/hourly-wage-calculator/
http://127.0.0.1:5173/daily-pay-calculator/
http://127.0.0.1:5173/monthly-salary-calculator/
http://127.0.0.1:5173/app/
```

Also state that production canonical URLs, `robots.txt`, and `sitemap.xml` must be added only after a real public domain is selected.

- [ ] **Step 4: Run the full verification suite**

Run: `npm run build; npm test`

Expected: build exits 0 and all existing calculator tests plus both SEO tests pass.

- [ ] **Step 5: Commit verification and documentation**

```bash
git add src/buildOutput.test.ts README.md
git commit -m "test: verify static seo build output"
```
