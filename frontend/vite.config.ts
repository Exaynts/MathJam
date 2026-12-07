import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    open: true,
    port: 3000,
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/abstracts/variables" as *;\n@use "@/styles/abstracts/mixins" as *;\n@use "@/styles/abstracts/functions" as *;\n@use "@/styles/abstracts/tokens" as *;\n`
      }
    }
  }
});