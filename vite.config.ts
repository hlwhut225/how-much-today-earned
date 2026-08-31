import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL('./index.html', import.meta.url)),
        hourly: fileURLToPath(new URL('./hourly-wage-calculator/index.html', import.meta.url)),
        daily: fileURLToPath(new URL('./daily-pay-calculator/index.html', import.meta.url)),
        monthly: fileURLToPath(new URL('./monthly-salary-calculator/index.html', import.meta.url)),
        app: fileURLToPath(new URL('./app/index.html', import.meta.url)),
      },
    },
  },
  test: {
    dir: './src',
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    globals: true,
  },
});
