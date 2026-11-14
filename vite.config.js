import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { securityHeaders } from './security-headers.js';

const vendor = (pkgs) => new RegExp(`node_modules[\\\\/](${pkgs.join('|')})[\\\\/]`);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Accept any Host header so Cloudflare Tunnel URLs aren't blocked.
    // Dev server only — this does not affect production builds.
    allowedHosts: true,
  },
  build: {
    // Never ship source maps to production.
    sourcemap: false,
    // Inline tiny assets only; the hero derivatives must stay real files so
    // the browser can pick a size from srcset and cache them independently.
    assetsInlineLimit: 4096,
    rolldownOptions: {
      output: {
        // Stable vendor chunks: app-code edits don't bust the library caches.
        codeSplitting: {
          groups: [
            { name: 'react', test: vendor(['react', 'react-dom', 'scheduler']), priority: 30 },
            { name: 'scroll', test: vendor(['gsap', '@gsap', 'lenis']), priority: 20 },
          ],
        },
      },
    },
  },
  // `vite preview` serves the production build with the real security headers.
  preview: {
    headers: securityHeaders({ local: true }),
  },
});
