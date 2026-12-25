import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // The second build (--ssr) only feeds scripts/prerender.mjs
  // assetsInlineLimit 0: fonts and icons stay files, so they can be preloaded and cached
  build: isSsrBuild ? { copyPublicDir: false, assetsInlineLimit: 0 } : {
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        // React in its own long-lived file, so a content edit doesn't re-download it
        manualChunks(id) {
          return /node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id) ? 'react' : undefined
        },
      },
    },
  },
}))
