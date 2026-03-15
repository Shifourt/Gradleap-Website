import path, { resolve } from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from "rollup-plugin-visualizer";
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [
      react(),
      ViteImageOptimizer({
        // Global condition: Aggressively compress to try and hit low sizes
        png: { quality: 70 },
        jpeg: { quality: 70 },
        webp: { lossless: true },
        // You can also log files that remain too big
      }),
      visualizer({
        open: true,
        gzipSize: true,
        filename: 'stats.html'
      })
    ],
    base: '/',
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
        // Forces ESM icons to help with tree-shaking
        'lucide-react/icons': path.resolve(__dirname, 'node_modules/lucide-react/dist/esm/icons'),
      }
    },
    build: {
      // Optimization: Minify the output even further
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true, // removes console.logs in production
          drop_debugger: true
        }
      },
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),      // Student Site
          admin: resolve(__dirname, 'admin.html'),    // Admin Dashboard
        },
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('lucide-react')) {
                return 'vendor-ui-icons';
              }
              if (id.includes('framer-motion') || id.includes('motion-dom')) {
                return 'vendor-framer';
              }
              if (id.includes('react-dom') || id.includes('react-router-dom') || id === 'react') {
                return 'vendor-react-core';
              }
              if (id.includes('axios')) {
                return 'vendor-utils';
              }
              return 'vendor-others';
            }
          },
        },
      },
      chunkSizeWarningLimit: 800, // Increased to account for the isolated icon library
    }
  };
});