import { defineConfig } from 'vite'

export default defineConfig({
  root: 'src/',
  publicDir: '../static/',
  base: './',
  build: {
    outDir: '../docs', // هنخلى Vite يبنى جوه docs علشان GitHub Pages
    emptyOutDir: true
  }
})
