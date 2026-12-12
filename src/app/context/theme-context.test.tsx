import { readFileSync } from 'node:fs'
import { act, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { tokens } from '../design/tokens'
import { ThemeProvider, useTheme } from './theme-context'

const html = readFileSync('index.html', 'utf8')

function themeColor() {
  return document.querySelector('meta[name="theme-color"]')?.getAttribute('content')
}

/** Ejecuta el script inline (no módulo) de index.html, como haría el navegador antes de pintar. */
function runInlineThemeScript() {
  const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n')
  expect(script).toContain('portfolio-theme')
  new Function(script)()
}

let api: ReturnType<typeof useTheme> | null = null
function Probe() {
  api = useTheme()
  return null
}

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
  document.documentElement.className = ''
  const meta = document.createElement('meta')
  meta.name = 'theme-color'
  meta.content = '#000000'
  document.head.appendChild(meta)
})

afterEach(() => {
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.remove())
  api = null
})

describe('script anti-parpadeo de index.html', () => {
  it('va en <head>, antes del módulo de la app', () => {
    const head = html.slice(0, html.indexOf('</head>'))
    expect(head).toMatch(/<script>[\s\S]*portfolio-theme[\s\S]*<\/script>/)
  })

  it('sin tema guardado aplica oscuro', () => {
    runInlineThemeScript()
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(document.documentElement).toHaveClass('dark')
    expect(themeColor()).toBe(tokens.dark.bg)
  })

  it('con tema claro guardado lo aplica antes de montar React', () => {
    window.localStorage.setItem('portfolio-theme', 'light')
    runInlineThemeScript()
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    expect(document.documentElement).not.toHaveClass('dark')
    expect(themeColor()).toBe(tokens.light.bg)
  })

  it('un valor desconocido cae en oscuro', () => {
    window.localStorage.setItem('portfolio-theme', 'sepia')
    runInlineThemeScript()
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  })
})

describe('ThemeProvider', () => {
  it('actualiza <meta name="theme-color"> al cambiar de tema', () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    )
    expect(themeColor()).toBe(tokens.dark.bg)
    act(() => api!.toggleTheme())
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    expect(themeColor()).toBe(tokens.light.bg)
    expect(window.localStorage.getItem('portfolio-theme')).toBe('light')
  })
})
