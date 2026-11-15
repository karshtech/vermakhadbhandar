import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1200,
    modulePreload: {
      resolveDependencies(filename, deps) {
        return deps.filter(
          (dep) =>
            !dep.includes('three') &&
            !dep.includes('react-three') &&
            !dep.includes('HeroScene') &&
            !dep.includes('gsap') &&
            !dep.includes('StorytellingSection') &&
            !dep.includes('CTASection') &&
            !dep.includes('HomeBelowTheFold') &&
            !dep.includes('Footer') &&
            !dep.includes('FloatingActions') &&
            !dep.includes('CustomCursor')
        );
      },
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three/')) {
            return 'three';
          }
          if (id.includes('node_modules/@react-three/')) {
            return 'react-three';
          }
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/')
          ) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/framer-motion/')) {
            return 'motion';
          }
          if (id.includes('node_modules/gsap/')) {
            return 'gsap';
          }
          if (
            id.includes('node_modules/react-router-dom/') ||
            id.includes('node_modules/@remix-run/') ||
            id.includes('node_modules/react-router/')
          ) {
            return 'router';
          }
          if (id.includes('node_modules/lucide-react/')) {
            return 'icons';
          }
        },
      },
    },
  },
});
