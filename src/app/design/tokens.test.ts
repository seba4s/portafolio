import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { contrastRatio } from './contrast'
import { tokens } from './tokens'

test('contrastRatio conocido', () => {
  expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 1)
  expect(contrastRatio('#587000', '#F4F1EA')).toBeCloseTo(4.99, 1)
})

test.each(['dark', 'light'] as const)('texto AA en %s', (t) => {
  const k = tokens[t]
  for (const fg of [k.fg, k.fgMuted, k.accentText]) {
    expect(contrastRatio(fg, k.bg)).toBeGreaterThanOrEqual(4.5)
  }
  expect(contrastRatio(k.onAccent, k.accent)).toBeGreaterThanOrEqual(4.5)
})

test.each(['dark', 'light'] as const)('el anillo de foco contrasta ≥ 3:1 con el fondo en %s', (t) => {
  const k = tokens[t]
  expect(contrastRatio(k.focus, k.bg)).toBeGreaterThanOrEqual(3)
  expect(contrastRatio(k.focus, k.surface)).toBeGreaterThanOrEqual(3)
})

test('theme.css coincide con tokens.ts', () => {
  const css = readFileSync('src/styles/theme.css', 'utf8')
  expect(css).toContain(`--accent: ${tokens.dark.accent}`)
  expect(css).toContain(`--accent-text: ${tokens.light.accentText}`)
  // --focus: lima en oscuro, oliva en claro (lima sobre crema ≈ 1.03:1).
  expect(css).toMatch(/:root \{[^}]*--focus: var\(--accent\);/)
  expect(css).toMatch(/html\[data-theme='light'\] \{[^}]*--focus: var\(--accent-text\);/)
})

test('los anillos de foco usan --focus, no --accent', () => {
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' })
    .filter((f) => /\.(tsx|css)$/.test(f))
    .map((f) => join('src', f))
  const offenders = files.filter((f) => {
    const src = readFileSync(f, 'utf8')
    return /outline:[^;]*var\(--accent\)/.test(src) || /outline-accent\b/.test(src) || /inset 0 0 0 \d+px var\(--accent\)/.test(src)
  })
  expect(offenders).toEqual([])
})

/** Hex de la paleta anterior (sin '#', para que este mismo archivo no aparezca al buscarlos). */
const LEGACY_HEX = ['22C55E', '3B82F6', '0F172A', 'F9FAFB', '9CA3AF', '111827', '0B1222']

test('ningún archivo de src usa los colores de la paleta anterior', () => {
  const legacy = new RegExp(`#(${LEGACY_HEX.join('|')})\\b`, 'i')
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' })
    .filter((f) => /\.(tsx?|css)$/.test(f))
    .map((f) => join('src', f))
  expect(files.length).toBeGreaterThan(20)
  expect(files.filter((f) => legacy.test(readFileSync(f, 'utf8')))).toEqual([])
})
