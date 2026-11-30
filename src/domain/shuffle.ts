import type { Random } from './ports'

export function shuffle<T>(items: readonly T[], random: Random): T[] {
  const copy = [...items]
  // Stryker disable next-line EqualityOperator: at i = 0 the only pick is the element itself
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j] as T, copy[i] as T]
  }
  return copy
}
