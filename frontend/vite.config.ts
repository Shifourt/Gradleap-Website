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
        svg: {
          multipass: true,
          plugins: [
            { name: 'removeViewBox', active: false },
            { name: 'sortAttrs', active: true },
          ],
        },
        png: { quality: 80 },
        jpeg: { quality: 75 },
        webp: { quality: 75 },
        avif: { quality: 60 },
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
        // 🚀 Ensures ESM icons are used to prevent tree-shaking leaks
        'lucide-react/icons': path.resolve(__dirname, 'node_modules/lucide-react/dist/esm/icons'),
      }
    },
    build: {
      minify: 'esbuild',
      target: 'esnext', // ⚡ Faster execution on modern 3G mobile browsers
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
          admin: resolve(__dirname, 'admin.html'),
        },
        output: {
          manualChunks(id) {
            // 🧠 THE CORE (The "Brain"): Group these to prevent "undefined" errors
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/react-router') ||
              id.includes('node_modules/scheduler/') ||
              id.includes('node_modules/axios/') ||
              id.includes('node_modules/zustand/')
            ) {
              return 'vendor-core';
            }

            // 📖 PDF ENGINE: Isolated for Digital Book access
            if (id.includes('pdfjs-dist') || id.includes('react-pdf')) {
              return 'vendor-pdf';
            }

            // ✍️ EDITORS: Isolated to Admin/Blog usage
            if (id.includes('quill') || id.includes('react-quill')) {
              return 'vendor-editor';
            }

            // 👑 ADMIN APP: Pure isolation for students
            if (
              id.includes('src/AdminApp') ||
              id.includes('src/adminPages/') ||
              id.includes('src/adminComponents/')
            ) {
              return 'vendor-admin';
            }

            // 🎨 UI & ICONS: Grouping icons with motion prevents namespace conflicts
            if (
              id.includes('lucide-react') ||
              id.includes('framer-motion') ||
              id.includes('motion-dom')
            ) {
              return 'vendor-ui';
            }

            // 📦 REMAINING LIBS
            if (id.includes('node_modules')) {
              return 'vendor-others';
            }
          },
        },
      },
      chunkSizeWarningLimit: 1000,
    }
  };
});