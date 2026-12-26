import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the site under /evtino-dnes/.
export default defineConfig({
  base: '/evtino-dnes/',
  plugins: [react()],
})
