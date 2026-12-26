import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the site under /koshnichka/.
export default defineConfig({
  base: '/koshnichka/',
  plugins: [react()],
})
