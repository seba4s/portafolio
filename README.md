# Portafolio

Portafolio personal de una sola página hecho con React, Vite y Tailwind CSS 4.

Requiere Node.js 22.22 o superior (`.nvmrc`: 22).

## Comandos

```bash
npm install              # instalar dependencias
npm run dev              # servidor de desarrollo
npm run build            # build de producción en dist/
npm test                 # tests con Vitest en modo watch
npm run test:run         # tests con Vitest una sola vez (CI)
npm run e2e              # smoke e2e: build + vite preview + Playwright (Chromium); --no-build reutiliza dist/
npm run optimize:images  # regenera las versiones WebP/AVIF de las fotos en src/assets/optimized/
```

`npm run e2e` usa el paquete `playwright` (devDependency) y necesita un Chromium instalado
(`npx playwright install chromium` si no lo tienes). Las capturas quedan en `e2e/screenshots/`.
