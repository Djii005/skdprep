import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Base path '/' untuk Vercel/domain sendiri. GitHub Pages project site
// (username.github.io/<repo>/) mengisi VITE_BASE_PATH lewat workflow CI.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  return {
    base: env.VITE_BASE_PATH || '/',
    plugins: [react(), tailwindcss()],
    build: {
      // Bundle app ~500 kB (bank soal ikut di JS). Pisahkan vendor React
      // agar cache browser awet antar-deploy: yang berubah tiap rilis
      // hanya chunk app, bukan React.
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (
              id.includes('/react/') ||
              id.includes('/react-dom/') ||
              id.includes('/scheduler/')
            ) {
              return 'react-vendor';
            }
            if (id.includes('lucide-react')) return 'icons';
            if (id.includes('@supabase')) return 'supabase';
            return undefined;
          },
        },
      },
    },
  };
});
