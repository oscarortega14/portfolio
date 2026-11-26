import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { seoMeta } from './src/data/seoMeta';

const SITE = 'https://oortega14.com';

function escapeAttr(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

/**
 * Escribe un HTML por ruta conocida (canonical, título y descripción ya en el HTML, sin esperar al JS)
 * y un 404.html con noindex. Vercel sirve solo esos archivos; lo demás responde 404 de verdad.
 */
function staticRoutes(): Plugin {
  let outDir = 'dist';
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');

      for (const [route, byLocale] of Object.entries(seoMeta)) {
        // Googlebot navega en inglés, así que el HTML estático usa los textos en inglés (igual que el JS).
        const { title, description } = byLocale.en;
        const t = escapeAttr(title);
        const d = escapeAttr(description);
        const html = template
          .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
          .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${t}`)
          .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${d}`)
          .replace('</head>', `  <link rel="canonical" href="${SITE}${route}" />\n  </head>`);
        const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
        fs.mkdirSync(path.dirname(path.join(outDir, file)), { recursive: true });
        fs.writeFileSync(path.join(outDir, file), html);
      }

      const notFound = template
        .replace(/<title>[^<]*<\/title>/, '<title>404 — Oscar Ortega</title>')
        .replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>');
      fs.writeFileSync(path.join(outDir, '404.html'), notFound);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticRoutes()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
