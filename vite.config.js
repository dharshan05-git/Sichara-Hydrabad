import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function precompressDistPlugin() {
  const compressibleExts = new Set(['.js', '.css', '.html', '.svg', '.json']);
  let outDir = 'dist';

  return {
    name: 'precompress-dist',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir || 'dist');
    },
    closeBundle() {
      if (!fs.existsSync(outDir)) return;

      const walk = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const fullPath = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(fullPath);
          } else if (compressibleExts.has(path.extname(entry.name))) {
            const raw = fs.readFileSync(fullPath);
            if (raw.length < 1024) continue;
            fs.writeFileSync(`${fullPath}.gz`, zlib.gzipSync(raw, { level: 9 }));
            fs.writeFileSync(
              `${fullPath}.br`,
              zlib.brotliCompressSync(raw, {
                params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 },
              })
            );
          }
        }
      };

      walk(outDir);
    },
  };
}

export default defineConfig({
  plugins: [react(), precompressDistPlugin()],
  build: {
    sourcemap: false,
    minify: 'esbuild',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          icons: ['lucide-react'],
        },
      },
    },
  },
  server: {
    allowedHosts: ['.trycloudflare.com'],
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
