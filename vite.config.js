import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset paths relative so the build works on GitHub Pages
// (project subpath or custom domain) without changes.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    // Vendor chunks (PageSpeed fix, 2026-12-18): hashed filenames let
    // browsers cache React/Supabase across deploys that only touch app
    // code, instead of re-downloading one monolithic bundle.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/@supabase')) return 'vendor-supabase';
          if (id.includes('node_modules/react')) return 'vendor-react';
          return undefined;
        },
      },
    },
  },
});
