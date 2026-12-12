import { act, fireEvent, render, renderHook, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mockMatchMedia } from '../../test/setup'

const lenisInstances: { destroy: ReturnType<typeof vi.fn>; raf: ReturnType<typeof vi.fn> }[] = []
vi.mock('lenis', () => ({
  default: vi.fn().mockImplementation(() => {
    const inst = { destroy: vi.fn(), raf: vi.fn(), scrollTo: vi.fn() }
    lenisInstances.push(inst)
    return inst
  }),
}))

import Lenis from 'lenis'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'
import { SmoothScroll } from './SmoothScroll'
import { CustomCursor } from './CustomCursor'

const RM = '(prefers-reduced-motion: reduce)'
const FINE = '(pointer: fine)'

beforeEach(() => {
  vi.mocked(Lenis).mockClear()
  lenisInstances.length = 0
})

describe('usePrefersReducedMotion', () => {
  it('devuelve true con movimiento reducido y reacciona a change', () => {
    const mm = mockMatchMedia({ [RM]: true })
    const { result } = renderHook(() => usePrefersReducedMotion())
    expect(result.current).toBe(true)
    act(() => mm.setMatches(RM, false))
    expect(result.current).toBe(false)
  })
})

describe('SmoothScroll', () => {
  it('no instancia Lenis con movimiento reducido', () => {
    mockMatchMedia({ [RM]: true })
    render(<SmoothScroll><p>hola</p></SmoothScroll>)
    expect(screen.getByText('hola')).toBeInTheDocument()
    expect(Lenis).not.toHaveBeenCalled()
  })

  it('instancia Lenis con movimiento normal y lo destruye al desmontar', () => {
    mockMatchMedia({ [RM]: false })
    const { unmount } = render(<SmoothScroll><p>hola</p></SmoothScroll>)
    expect(Lenis).toHaveBeenCalledTimes(1)
    unmount()
    expect(lenisInstances[0].destroy).toHaveBeenCalledTimes(1)
  })
})

describe('CustomCursor', () => {
  it('no renderiza nada sin (pointer: fine)', () => {
    mockMatchMedia({ [FINE]: false })
    const { container } = render(<CustomCursor />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renderiza un elemento aria-hidden con (pointer: fine) y limpia la clase has-custom-cursor', () => {
    mockMatchMedia({ [FINE]: true })
    const { container, unmount } = render(<CustomCursor />)
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull()
    expect(document.documentElement).toHaveClass('has-custom-cursor')
    unmount()
    expect(document.documentElement).not.toHaveClass('has-custom-cursor')
  })

  it('sobre un objetivo interactivo pasa a anillo con relleno transparente (no tapa el objetivo)', () => {
    mockMatchMedia({ [FINE]: true })
    const { container } = render(
      <>
        <CustomCursor />
        <button type="button">objetivo</button>
        <p>texto</p>
      </>,
    )
    const cursor = container.querySelector('[data-cursor-state]') as HTMLElement
    const ring = container.querySelector('[data-cursor-ring]') as HTMLElement
    expect(cursor).toHaveAttribute('data-cursor-state', 'dot')
    act(() => void fireEvent.pointerMove(screen.getByRole('button', { name: 'objetivo' })))
    expect(cursor).toHaveAttribute('data-cursor-state', 'ring')
    expect(ring).toHaveClass('bg-transparent')
    expect(ring.className).not.toMatch(/\bbg-accent\b/)
    act(() => void fireEvent.pointerMove(screen.getByText('texto')))
    expect(cursor).toHaveAttribute('data-cursor-state', 'dot')
  })
})
