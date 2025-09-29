import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path';
import { viteStaticCopy } from 'vite-plugin-static-copy';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
  viteStaticCopy({
    targets: [
      {
        src: 'node_modules/pdfjs-dist/build/pdf.worker.min.js',
        dest: ''
      }
    ]
  }),
  ],

  build: {
    outDir: '../public/cloudflare',
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'), // Entry for the main page
        docs: path.resolve(__dirname, 'docs.html'),  // Entry for the docs page
      },
      output: {
        // The entry JS file (change from the default `index.js`)
        entryFileNames: 'index.js', // Outputs to 'public/cloudflare/index.js'
        chunkFileNames: '[name].js', // This will output other chunks with their respective names
        assetFileNames: '[name][extname]' // Default handling for assets like images, CSS, etc.
      }
    }
  },
  // cache: {
  //   build: false,
  // },
  // server: {
  //   watch: {
  //     usePolling: true, // Forces polling for file changes (more reliable on large projects)
  //     interval: 100,    // Adjust polling interval if necessary
  //   },
  // },
})
