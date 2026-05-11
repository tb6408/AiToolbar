// vite.config.js
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: {
        'aitoolbar':      'src/aitoolbar.js',
        'aitoolbar-init': 'src/aitoolbar-init.js',
      },
      formats: ['es', 'umd'],
      name: 'AiToolbar',
      fileName: (format, entryAlias) =>
        `${entryAlias}.${format === 'es' ? 'js' : 'umd.cjs'}`,
    },
  }
});
