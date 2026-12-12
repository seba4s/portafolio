import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => cleanup())

type Listener = (e: { matches: boolean; media: string }) => void

/**
 * Reemplaza window.matchMedia; las consultas no listadas devuelven false.
 * Devuelve `setMatches(query, value)` para disparar eventos `change`.
 */
export function mockMatchMedia(matches: Record<string, boolean> = {}) {
  const state = { ...matches }
  const listeners = new Map<string, Set<Listener>>()
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      get matches() {
        return state[query] ?? false
      },
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: (_: string, cb: Listener) => {
        if (!listeners.has(query)) listeners.set(query, new Set())
        listeners.get(query)!.add(cb)
      },
      removeEventListener: (_: string, cb: Listener) => {
        listeners.get(query)?.delete(cb)
      },
      dispatchEvent: vi.fn(),
    }),
  })
  return {
    setMatches(query: string, value: boolean) {
      state[query] = value
      listeners.get(query)?.forEach((cb) => cb({ matches: value, media: query }))
    },
  }
}

class FakeIntersectionObserver {
  readonly root = null
  readonly rootMargin = ''
  readonly thresholds = []
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
  takeRecords = () => []
}

mockMatchMedia()
vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
