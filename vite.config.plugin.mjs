// Used when building the Figma plugin
import path from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    target: 'node20',
    lib: {
      name: 'svgHistory',
      entry: path.resolve(__dirname, './src/extension.ts'),
      fileName: (format) => `extension.${format === 'cjs' ? 'cjs' : 'js'}`,
      formats: ['cjs'],
    },
    emptyOutDir: false,
    outDir: path.resolve(__dirname, './out'),
    rollupOptions: {
      external: ['vscode', 'fs', 'path', 'node:child_process', 'stream', 'string_decoder'],
    },
  },
  resolve: {
    alias: {
      '@common': path.resolve(__dirname, './src/common'),
    },
  },
})
