import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Content-Security-Policy is applied to production builds only: the dev server needs
// inline scripts for React Fast Refresh. Keep in sync with public/_headers and vercel.json.
const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob: https:; connect-src 'self' https://api.web3forms.com https://*.api.sanity.io https://*.apicdn.sanity.io; object-src 'none'; base-uri 'self'; form-action 'self'";
const cspPlugin = () => ({
  name: 'inject-csp',
  transformIndexHtml(html, ctx) {
    if (ctx.server) return html;
    return html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />
    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`);
  },
});

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), cspPlugin()],
  base: '/',
  esbuild: {
    drop: mode === 'production' ? ['console', 'debugger'] : [],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-three': ['three'],
        }
      }
    }
  }
}));
