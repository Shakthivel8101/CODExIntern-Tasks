import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // IMPORTANT: This 'base' path is needed for GitHub Pages deployment.
  base: '/React-Slab-1-Project-2/',
  plugins: [react()],
});