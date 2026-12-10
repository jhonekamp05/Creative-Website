import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig({
  base: '/Creative-Website/',
  plugins: [react()],
  publicDir: false,
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
  },
});
