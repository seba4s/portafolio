// Smoke e2e: compila, levanta `vite preview` y recorre la página con Playwright (Chromium).
// Uso: npm run e2e  (opción --no-build para reutilizar dist/). Sale con código ≠ 0 si algo falla.
// Capturas en e2e/screenshots/ (ignorado por git).
import { spawn, spawnSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SHOTS = join(ROOT, 'e2e', 'screenshots')
const PORT = 4173
const BASE = `http://localhost:${PORT}`
const WIDTHS = [375, 768, 1440]
const THEMES = ['dark', 'light']

const require = createRequire(import.meta.url)
let chromium
try {
  ;({ chromium } = require('playwright'))
} catch {
  console.error('No se encontró "playwright". Ejecuta npm install (y npx playwright install chromium si falta el navegador).')
  process.exit(1)
}

const failures = []
const check = (ok, msg) => {
  console.log(`${ok ? '  ✓' : '  ✗'} ${msg}`)
  if (!ok) failures.push(msg)
}

function build() {
  if (process.argv.includes('--no-build')) return
  const res = spawnSync(join(ROOT, 'node_modules', '.bin', 'vite'), ['build', '--logLevel', 'error'], {
    cwd: ROOT,
    stdio: 'inherit',
  })
  if (res.status !== 0) {
    console.error('vite build falló')
    process.exit(1)
  }
}

function startPreview() {
  const proc = spawn(
    join(ROOT, 'node_modules', '.bin', 'vite'),
    ['preview', '--port', String(PORT), '--strictPort'],
    { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'], detached: true },
  )
  let log = ''
  proc.stdout.on('data', (d) => (log += d))
  proc.stderr.on('data', (d) => (log += d))
  const stop = () => {
    try {
      process.kill(-proc.pid, 'SIGTERM')
    } catch {
      /* ya terminó */
    }
  }
  return { proc, stop, getLog: () => log }
}

async function waitForServer(preview, timeoutMs = 20000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    if (preview.proc.exitCode !== null) break
    try {
      const res = await fetch(BASE)
      if (res.ok) return
    } catch {
      /* aún no escucha */
    }
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error(`vite preview no respondió en ${BASE}\n${preview.getLog()}`)
}

/** Contexto con tema y movimiento fijados antes de que cargue la app. */
async function newPage(browser, { width, height, theme = 'dark', reducedMotion = 'no-preference' }) {
  const context = await browser.newContext({
    viewport: { width, height: height ?? (width < 768 ? 812 : 900) },
    deviceScaleFactor: 1,
    reducedMotion,
    colorScheme: theme,
  })
  await context.addInitScript((t) => window.localStorage.setItem('portfolio-theme', t), theme)
  const page = await context.newPage()
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  return { context, page, errors }
}

/** Recorre la página hasta el final (dispara las entradas de sección) y vuelve arriba. */
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6)
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 120))
    }
    window.scrollTo(0, document.documentElement.scrollHeight)
    await new Promise((r) => setTimeout(r, 900))
    // Arriba otra vez: el parallax del hero y el header fijo quedan en su estado inicial para la captura.
    window.scrollTo(0, 0)
    await new Promise((r) => setTimeout(r, 900))
  })
}

const overflow = (page) =>
  page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }))

async function run() {
  build()
  mkdirSync(SHOTS, { recursive: true })
  const preview = startPreview()
  let browser
  try {
    await waitForServer(preview)
    browser = await chromium.launch()

    for (const theme of THEMES) {
      for (const width of WIDTHS) {
        console.log(`\n[${theme} · ${width}px]`)
        const { context, page, errors } = await newPage(browser, { width, theme })
        await page.goto(BASE, { waitUntil: 'networkidle' })
        check((await page.getAttribute('html', 'data-theme')) === theme, `tema ${theme} aplicado`)
        await scrollThrough(page)
        const { scrollWidth, innerWidth } = await overflow(page)
        check(scrollWidth <= innerWidth, `sin scroll horizontal (scrollWidth ${scrollWidth} ≤ innerWidth ${innerWidth})`)
        await page.screenshot({ path: join(SHOTS, `page-${theme}-${width}.png`), fullPage: true })
        check(errors.length === 0, `sin errores de consola${errors.length ? `: ${errors.join(' | ')}` : ''}`)
        await context.close()
      }
    }

    console.log('\n[deep link ?proyecto=]')
    {
      const { context, page, errors } = await newPage(browser, { width: 1440 })
      await page.goto(`${BASE}/?proyecto=clinican`, { waitUntil: 'networkidle' })
      const dialog = page.getByRole('dialog')
      await dialog.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {})
      check(await dialog.isVisible(), '/?proyecto=clinican muestra el diálogo')
      check(/CLINICAN/i.test((await dialog.textContent().catch(() => '')) ?? ''), 'el diálogo es el de CLINICAN')
      await page.screenshot({ path: join(SHOTS, 'dialog-clinican-1440.png') })
      check(errors.length === 0, `sin errores de consola${errors.length ? `: ${errors.join(' | ')}` : ''}`)
      await context.close()
    }
    {
      const { context, page, errors } = await newPage(browser, { width: 375 })
      await page.goto(`${BASE}/?proyecto=clinican`, { waitUntil: 'networkidle' })
      await page.getByRole('dialog').waitFor({ state: 'visible', timeout: 5000 }).catch(() => {})
      check(await page.getByRole('dialog').isVisible(), '/?proyecto=clinican muestra el diálogo a 375px')
      await page.screenshot({ path: join(SHOTS, 'dialog-clinican-375.png') })
      check(errors.length === 0, `sin errores de consola${errors.length ? `: ${errors.join(' | ')}` : ''}`)
      await context.close()
    }
    {
      const { context, page, errors } = await newPage(browser, { width: 1440 })
      await page.goto(`${BASE}/?proyecto=foo`, { waitUntil: 'networkidle' })
      await page.waitForTimeout(500)
      check((await page.getByRole('dialog').count()) === 0, '/?proyecto=foo no muestra ningún diálogo')
      check(errors.length === 0, `sin errores de consola${errors.length ? `: ${errors.join(' | ')}` : ''}`)
      await context.close()
    }

    console.log('\n[menú en pantallas bajas]')
    for (const [width, height] of [
      [1366, 657],
      [667, 375],
    ]) {
      const { context, page, errors } = await newPage(browser, { width, height })
      await page.goto(BASE, { waitUntil: 'networkidle' })
      await page.getByRole('button', { name: /^Menú/ }).click()
      const dialog = page.getByRole('dialog')
      await dialog.waitFor({ state: 'visible', timeout: 5000 })
      await page.waitForTimeout(900) // entrada del overlay (clip-path)
      const themeButton = dialog.getByRole('button', { name: /^Tema:/ })
      await themeButton.scrollIntoViewIfNeeded()
      await page.waitForTimeout(200)
      const box = await themeButton.boundingBox()
      const inViewport = box !== null && box.y >= 0 && box.y + box.height <= height && box.x + box.width <= width
      check(inViewport, `${width}×${height}: el botón de tema del menú se puede alcanzar (y=${box?.y ?? '–'})`)
      check(await themeButton.isVisible(), `${width}×${height}: el botón de tema es visible`)
      await page.screenshot({ path: join(SHOTS, `menu-${width}x${height}.png`) })
      check(errors.length === 0, `sin errores de consola${errors.length ? `: ${errors.join(' | ')}` : ''}`)
      await context.close()
    }

    console.log('\n[movimiento reducido]')
    for (const width of [375, 1440]) {
      const { context, page, errors } = await newPage(browser, { width, reducedMotion: 'reduce' })
      await page.goto(BASE, { waitUntil: 'networkidle' })
      await scrollThrough(page)
      const { scrollWidth, innerWidth } = await overflow(page)
      check(scrollWidth <= innerWidth, `reduce · ${width}px sin scroll horizontal`)
      await page.screenshot({ path: join(SHOTS, `page-reduced-${width}.png`), fullPage: true })
      check(errors.length === 0, `reduce · ${width}px carga sin errores${errors.length ? `: ${errors.join(' | ')}` : ''}`)
      await context.close()
    }
  } finally {
    await browser?.close()
    preview.stop()
  }
}

run()
  .then(() => {
    if (failures.length) {
      console.error(`\nE2E FAIL: ${failures.length} comprobación(es) fallida(s)`)
      failures.forEach((f) => console.error(`  - ${f}`))
      process.exit(1)
    }
    console.log('\nE2E PASS')
  })
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
