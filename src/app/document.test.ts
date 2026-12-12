import { existsSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { tokens } from './design/tokens'

const html = readFileSync('index.html', 'utf8')

it('index.html enlaza el favicon SVG y el archivo existe con la paleta (lima sobre fondo oscuro)', () => {
  expect(html).toContain('<link rel="icon" type="image/svg+xml" href="/favicon.svg" />')
  expect(existsSync('public/favicon.svg')).toBe(true)
  const svg = readFileSync('public/favicon.svg', 'utf8')
  expect(svg).toContain(`fill="${tokens.dark.bg}"`)
  expect(svg).toContain(`fill="${tokens.dark.accent}"`)
  expect(svg).toMatch(/>SL</)
})
