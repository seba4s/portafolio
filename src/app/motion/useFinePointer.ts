import { useMediaQuery } from './useMediaQuery'

export function useFinePointer(): boolean {
  return useMediaQuery('(pointer: fine)')
}
