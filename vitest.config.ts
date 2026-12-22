import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary', 'json', 'html'],
      thresholds: {
        lines: 95,
        functions: 95,
        branches: 90,
        statements: 95,
      },
      exclude: [
        'node_modules/**',
        'dist/**',
        '.astro/**',
        '**/*.d.ts',
        '**/*.config.*',
        'src/pages/**',
      ],
    },
  },
});
