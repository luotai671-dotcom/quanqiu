import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function serverSideGoAndDevRewrite() {
  const mapPath = path.resolve('server/aff-redirects.json');

  const send302 = (res, location) => {
    res.statusCode = 302;
    res.setHeader('Location', location);
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.end();
  };

  const attachGoMiddleware = (server) => {
    server.middlewares.use('/go', (req, res) => {
      const slug = String(req.url || '')
        .split('?')[0]
        .replace(/^\/+|\/+$/g, '')
        .toLowerCase();

      if (!slug) {
        send302(res, '/brands');
        return;
      }

      try {
        const map = JSON.parse(fs.readFileSync(mapPath, 'utf-8'));
        const entry = map[slug];
        if (entry && entry.targetUrl) {
          send302(res, entry.targetUrl);
          return;
        }
      } catch {
        // Fall through to fallback redirect
      }

      send302(res, '/brands');
    });
  };

  return {
    name: 'server-side-go-redirects',
    configureServer(server) {
      attachGoMiddleware(server);
      server.middlewares.use((req, _res, next) => {
        const rawUrl = String(req.url || '/');
        const pathname = rawUrl.split('?')[0];
        const hasExt = /\.[a-zA-Z0-9]+$/.test(pathname);
        if (
          !hasExt &&
          !pathname.startsWith('/@') &&
          !pathname.startsWith('/src/') &&
          !pathname.startsWith('/node_modules/') &&
          !pathname.startsWith('/go/')
        ) {
          req.url = '/template.html';
        }
        next();
      });
    },
    configurePreviewServer(server) {
      attachGoMiddleware(server);
      const distDir = path.resolve('dist');
      const isFile = (p) => {
        try {
          return p.startsWith(distDir) && fs.statSync(p).isFile();
        } catch {
          return false;
        }
      };
      server.middlewares.use((req, res, next) => {
        const rawPath = String(req.url || '/').split('?')[0];
        let decodedPath = rawPath;
        try {
          decodedPath = decodeURIComponent(rawPath);
        } catch {
          // Keep rawPath on malformed URI sequences
        }
        if (decodedPath === '/' || decodedPath.startsWith('/go/')) {
          next();
          return;
        }
        const rel = decodedPath.replace(/^\/+|\/+$/g, '');
        const exists =
          isFile(path.resolve(distDir, rel)) ||
          isFile(path.resolve(distDir, rel, 'index.html')) ||
          isFile(path.resolve(distDir, `${rel}.html`));
        if (exists) {
          next();
          return;
        }
        const notFoundFile = path.join(distDir, '404.html');
        if (isFile(notFoundFile)) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(fs.readFileSync(notFoundFile, 'utf-8'));
          return;
        }
        next();
      });
    }
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), serverSideGoAndDevRewrite()],
  build: {
    outDir: isSsrBuild ? 'dist-ssr' : 'dist',
    emptyOutDir: true,
    rollupOptions: isSsrBuild
      ? undefined
      : {
          input: path.resolve('template.html'),
          output: {
            manualChunks(id) {
              const norm = id.replace(/\\/g, '/');
              if (norm.includes('node_modules')) {
                return 'vendor-react';
              }
              if (norm.endsWith('/src/data/articles.json')) {
                return 'data-research';
              }
              if (
                norm.endsWith('/src/data/articles-tech.json') ||
                norm.endsWith('/src/data/articles-guides.json') ||
                norm.endsWith('/src/data/articles-commercial.json')
              ) {
                return 'data-library';
              }
              if (norm.endsWith('/src/data/network-tools-articles.json')) {
                return 'data-network-tools';
              }
              if (
                norm.endsWith('/src/data/ai-tools-articles.json') ||
                norm.endsWith('/src/data/topics.json') ||
                norm.endsWith('/src/data/services.json') ||
                norm.endsWith('/src/data/docs.json')
              ) {
                return 'data-catalog';
              }
              return undefined;
            }
          }
        }
  },
  ssr: {
    noExternal: ['react-router-dom']
  }
}));
