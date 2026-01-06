import { fileURLToPath, URL } from 'node:url'
import path from 'path'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers'

import postcssUrl from 'postcss-url'
import Components from 'unplugin-vue-components/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    viteSingleFile(),
    
    Components({
      dirs: ['src/components', 'src/ui'],
      extensions: ['vue'],
      deep: true,
      resolvers: [
        AntDesignVueResolver({
          importStyle: false, // css in js
        }),
      ],
      dts: 'src/components.d.ts',
    }),
  ],
  build: {
    outDir: path.resolve(__dirname, './media/'),
    target: 'es2015',
    rollupOptions: {
      // input: {
      //   ui: path.relative(__dirname, './src/ui/index.html'),
      // },
      output: {
        entryFileNames: '[name].js',
      },
    },
  },
  css: {
    postcss: {
      plugins: [postcssUrl({ url: 'inline' })],
    },
  },

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
