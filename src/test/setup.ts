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

const observers = new Set<FakeIntersectionObserver>()

/** IntersectionObserver falso: no dispara nada salvo que un test llame a `setIntersecting`. */
class FakeIntersectionObserver {
  readonly root = null
  readonly rootMargin = ''
  readonly thresholds = []
  readonly targets = new Set<Element>()
  readonly callback: IntersectionObserverCallback
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    observers.add(this)
  }
  observe = vi.fn((el: Element) => {
    this.targets.add(el)
  })
  unobserve = vi.fn((el: Element) => {
    this.targets.delete(el)
  })
  disconnect = vi.fn(() => {
    this.targets.clear()
    observers.delete(this)
  })
  takeRecords = () => []
}

/**
 * Simula que `target` entra (o sale) del viewport en todos los observers que lo observan;
 * sin `target`, afecta a todo elemento observado. Envolver en `act()`.
 */
export function setIntersecting(isIntersecting: boolean, target?: Element) {
  for (const observer of [...observers]) {
    const hits = [...observer.targets].filter((el) => !target || el === target)
    if (hits.length === 0) continue
    const entries = hits.map(
      (el) =>
        ({
          target: el,
          isIntersecting,
          intersectionRatio: isIntersecting ? 1 : 0,
          time: 0,
          boundingClientRect: el.getBoundingClientRect(),
          intersectionRect: el.getBoundingClientRect(),
          rootBounds: null,
        }) as IntersectionObserverEntry,
    )
    observer.callback(entries, observer as unknown as IntersectionObserver)
  }
}

mockMatchMedia()
vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
