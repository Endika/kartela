import { expect, it } from 'vitest'
import { DEFAULT_LIMITS, dragRatio, releaseSide } from '../src/ui/drag-rules'

const WIDTH = 400 // threshold distance: 100 px

it('publishes the drag as a share of the threshold distance', () => {
  expect(dragRatio(50, WIDTH, DEFAULT_LIMITS)).toBe(0.5)
})

it.each([
  ['far enough left', -100, 1000, 'left'],
  ['short and slow', 99, 1000, null],
  ['a fast flick', 60, 100, 'right'],
  ['a fast wobble under the minimum', 8, 1, null],
])('%s: %i px in %i ms commits to %s', (_label, dx, elapsed, side) => {
  expect(releaseSide(dx, elapsed, WIDTH, DEFAULT_LIMITS)).toBe(side)
})
