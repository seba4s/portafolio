/**
 * `sizes` de la foto del hero. La foto (5:4) se recorta a 4:5 con object-cover, así que se pinta
 * 1.5625× más ancha que el marco: móvil ≈ (100vw − 48px) × 1.56 ≈ 140vw; lg alto máx. 480px → 600px;
 * xl alto máx. 640px → 800px. Lo comparten Hero y el preload que inyecta vite.config.ts.
 */
export const PHOTO_SIZES = '(min-width: 1280px) 800px, (min-width: 1024px) 600px, 140vw'
