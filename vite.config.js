import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  experimental: {
    bundledDev: true,
  },
  plugins: [vue()],
})
