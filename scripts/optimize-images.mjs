// Genera versiones WebP y AVIF de las fotos usadas en el sitio.
// Salida: src/assets/optimized/<nombre>-<ancho>.{webp,avif} para cada ancho de WIDTHS.
// Uso: npm run optimize:images (los archivos generados se versionan en git).
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(root, 'src/assets')
const OUT = path.join(SRC, 'optimized')

/** Fotos de origen (en src/assets) que usa el sitio. */
const IMAGES = ['sebas.jpg', 'fotodeperfil2.jpg']
const WIDTHS = [1200, 600]
const FORMATS = {
  webp: (img) => img.webp({ quality: 78, effort: 6 }),
  avif: (img) => img.avif({ quality: 55, effort: 6 }),
}

await mkdir(OUT, { recursive: true })

for (const file of IMAGES) {
  const name = path.parse(file).name
  for (const width of WIDTHS) {
    for (const [ext, encode] of Object.entries(FORMATS)) {
      const target = path.join(OUT, `${name}-${width}.${ext}`)
      const pipeline = sharp(path.join(SRC, file)).rotate().resize({ width, withoutEnlargement: true })
      const info = await encode(pipeline).toFile(target)
      console.log(`${path.relative(root, target)}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)} KB`)
    }
  }
}
