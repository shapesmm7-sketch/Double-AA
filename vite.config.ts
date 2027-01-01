import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const DEFAULT_SITE_URL = 'https://shapesmm7-sketch.github.io/Double-AA/';

function normalizeSiteUrl(raw: string): string {
  const trimmed = raw.trim();
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  return withScheme.endsWith('/') ? withScheme : `${withScheme}/`;
}

function resolveSiteUrl(rootDir: string): string {
  const envUrl = process.env.SITE_URL?.trim();
  if (envUrl) {
    return normalizeSiteUrl(envUrl);
  }

  for (const cnamePath of [path.resolve(rootDir, 'public/CNAME'), path.resolve(rootDir, 'CNAME')]) {
    if (fs.existsSync(cnamePath)) {
      const domain = fs
        .readFileSync(cnamePath, 'utf-8')
        .split(/\r?\n/)
        .map((line) => line.trim())
        .find((line) => line.length > 0);
      if (domain) {
        return normalizeSiteUrl(domain);
      }
    }
  }

  return DEFAULT_SITE_URL;
}

export default defineConfig(() => {
  const siteUrl = resolveSiteUrl(__dirname);

  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'custom-domain-seo-files',
        apply: 'build' as const,
        transformIndexHtml(html: string): string {
          return html.split(DEFAULT_SITE_URL).join(siteUrl);
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          for (const fileName of ['robots.txt', 'sitemap.xml']) {
            const filePath = path.resolve(distDir, fileName);
            if (fs.existsSync(filePath)) {
              const content = fs.readFileSync(filePath, 'utf-8');
              fs.writeFileSync(filePath, content.split(DEFAULT_SITE_URL).join(siteUrl), 'utf-8');
            }
          }

          const rootCname = path.resolve(__dirname, 'CNAME');
          const distCname = path.resolve(distDir, 'CNAME');
          if (fs.existsSync(rootCname) && !fs.existsSync(distCname)) {
            fs.copyFileSync(rootCname, distCname);
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
