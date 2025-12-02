import { defineConfig } from 'vite'
import vue2 from '@vitejs/plugin-vue2'
import path from 'path'

export default defineConfig({
  plugins: [vue2()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
      'assets': path.resolve(__dirname, './assets'),
      'components': path.resolve(__dirname, './components'),
      'views': path.resolve(__dirname, './views'),
    }
  },
  server: {
    port: 3000,
    open: true
  }
})
