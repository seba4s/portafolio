import { defineConfig, type Plugin } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { PHOTO_SIZES } from './src/app/components/hero/photo'

/**
 * La foto del hero es el LCP, pero la pinta React: el navegador no la descubre hasta ejecutar el JS.
 * En build se inyecta un preload responsive (mismos srcset/sizes que el <source> AVIF del hero)
 * para que se descargue en paralelo al bundle. Si el navegador no soporta AVIF, lo ignora.
 */
function preloadHeroPhoto(): Plugin {
  let base = '/'
  return {
    name: 'preload-hero-photo',
    apply: 'build',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const files = Object.keys(ctx.bundle ?? {})
        const find = (w: number) => files.find((f) => new RegExp(`/sebas-${w}-[\\w-]+\\.avif$`).test(f))
        const [small, large] = [find(600), find(1200)]
        if (!small || !large) return
        return [
          {
            tag: 'link',
            injectTo: 'head',
            attrs: {
              rel: 'preload',
              as: 'image',
              type: 'image/avif',
              imagesrcset: `${base}${small} 600w, ${base}${large} 1200w`,
              imagesizes: PHOTO_SIZES,
              fetchpriority: 'high',
            },
          },
        ]
      },
    },
  }
}

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    preloadHeroPhoto(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
