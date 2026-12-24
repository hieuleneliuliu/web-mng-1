import { cpSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function preserveLegacyStaticGame(): Plugin {
  return {
    name: 'preserve-legacy-static-game-assets',
    closeBundle() {
      // The game data/audio/scene viewer are still served from the established
      // `assets/` URL space. React/Vite builds the shared UI island, then this
      // copies the unbundled case assets next to Vite's hashed bundle assets.
      const out = resolve('dist/assets');
      mkdirSync(out, { recursive: true });
      cpSync(resolve('assets'), out, { recursive: true });
    },
  };
}

export default defineConfig({
  plugins: [react(), preserveLegacyStaticGame()],
  server: { host: '0.0.0.0', allowedHosts: true },
  preview: { host: '0.0.0.0', allowedHosts: true },
});
