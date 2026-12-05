import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' -> GitHub Pages (har qanday repo nomi) va Vercel'da ishlaydi
export default defineConfig({
  base: './',
  plugins: [react()],
})
