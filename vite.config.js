import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base ('./') so the build works both at a GitHub Pages project
// subpath (…github.io/portfolio_26/) and later at a custom-domain root.
// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
})
