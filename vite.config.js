import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'paper-corrector-precache-list',
      generateBundle(_, bundle) {
        const files = Object.keys(bundle).filter((name) => /\.(?:js|mjs|css|png|svg|woff2?)$/.test(name));
        this.emitFile({
          type: 'asset',
          fileName: 'precache-manifest.json',
          source: JSON.stringify(files.map((file) => `/${file}`)),
        });
      },
    },
  ],
});
