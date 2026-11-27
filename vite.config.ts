import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Serve the standalone AngularJS 1.x app at /angularjs-app/ during development
      // and copy it to dist/angularjs-app during production builds.
      {
        name: 'serve-angularjs-app',
        configureServer(server) {
          const angularRoot = path.resolve(__dirname, 'doctor-booking-system/angularjs-app');
          server.middlewares.use('/angularjs-app', (req, res, next) => {
            const urlPath = (req.url || '/').split('?')[0];
            const safeRel = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
            const target = path.join(
              angularRoot,
              safeRel === '/' || safeRel === '' ? 'index.html' : safeRel
            );
            if (fs.existsSync(target) && fs.statSync(target).isFile()) {
              const ext = path.extname(target).toLowerCase();
              res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
              fs.createReadStream(target).pipe(res);
              return;
            }
            next();
          });
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const angularSrc = path.resolve(__dirname, 'doctor-booking-system/angularjs-app');
          const angularDist = path.join(distDir, 'angularjs-app');
          if (fs.existsSync(distDir) && fs.existsSync(angularSrc)) {
            fs.cpSync(angularSrc, angularDist, {recursive: true, force: true});
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." still resolve in production builds.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.join(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
