import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  test: {
    projects: [
      {
        plugins: [react()],
        test: {
          name: 'web',
          environment: 'happy-dom',
          setupFiles: ['./vitest.setup.js'],
          // Vitest 4's restoreAllMocks no longer clears vi.fn call histories.
          clearMocks: true,
          include: ['src/**/*.test.{js,jsx}'],
        },
      },
      {
        test: {
          name: 'scripts',
          environment: 'node',
          include: ['scripts/**/*.test.js'],
        },
      },
    ],
    coverage: {
      provider: 'v8',
      include: ['src/**'],
      // markerIcons only wires shapes.js into Leaflet, which needs a DOM.
      // Its geometry is covered by shapes.test.js.
      // main.jsx is the ReactDOM entry point (3-line boilerplate) that
      // cannot be meaningfully unit-tested in Vitest.
      exclude: ['src/lib/markerIcons.js', 'src/main.jsx', 'src/**/*.test.{js,jsx}'],
      reporter: ['text', 'html', 'json-summary'],
      thresholds: {
        lines: 90,
        branches: 90,
        functions: 90,
        statements: 90,
      },
    },
  },
});
