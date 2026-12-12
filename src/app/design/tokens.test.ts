import { readFileSync } from 'node:fs'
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

test('theme.css coincide con tokens.ts', () => {
  const css = readFileSync('src/styles/theme.css', 'utf8')
  expect(css).toContain(`--accent: ${tokens.dark.accent}`)
  expect(css).toContain(`--accent-text: ${tokens.light.accentText}`)
  expect(css).not.toMatch(/#22C55E|#0F172A/i)
})
