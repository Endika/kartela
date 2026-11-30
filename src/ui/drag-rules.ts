import type { Side } from '../domain/match'

export interface DragLimits {
  /** Fraction of the surface width the finger has to travel to commit. */
  threshold: number
  /** A flick this fast commits even if it never reached the threshold (px per ms). */
  velocity: number
}

export const DEFAULT_LIMITS: DragLimits = { threshold: 0.25, velocity: 0.6 }

/** A shorter flick is a tap that wobbled, however fast. */
const MIN_FLICK_PX = 8

/** How far along the drag is: -1 (fully left) … 1 (fully right). */
export function dragRatio(dx: number, width: number, limits: DragLimits): number {
  return Math.min(1, Math.max(-1, dx / (width * limits.threshold)))
}

/** The side a released drag commits to, or null when it should snap back. */
export function releaseSide(
  dx: number,
  elapsedMs: number,
  width: number,
  limits: DragLimits,
): Side | null {
  const distance = Math.abs(dx)
  const far = distance >= width * limits.threshold
  const fast = distance / Math.max(elapsedMs, 1) >= limits.velocity && distance > MIN_FLICK_PX
  if (!far && !fast) return null
  // Stryker disable next-line EqualityOperator: a drag of 0 px is neither far nor fast, so it never gets here
  return dx > 0 ? 'right' : 'left'
}
