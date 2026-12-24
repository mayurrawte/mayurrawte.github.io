import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Otherwise small font files for scripts the page never uses get inlined into the CSS.
  build: { assetsInlineLimit: 0 },
});
