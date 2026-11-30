import { expect, it } from 'vitest'
import { DEFAULT_LIMITS, dragRatio, releaseSide } from '../src/ui/drag-rules'

const WIDTH = 400 // threshold distance: 100 px

it.each([
  [50, 0.5],
  [-100, -1],
  [300, 1],
])('a drag of %i px is at %s of the way', (dx, ratio) => {
  expect(dragRatio(dx, WIDTH, DEFAULT_LIMITS)).toBe(ratio)
})

it.each([
  ['far enough right', 100, 1000, 'right'],
  ['far enough left', -100, 1000, 'left'],
  ['short and slow', 99, 1000, null],
  ['a fast flick', 60, 100, 'right'],
  ['a flick just under the speed', 59, 100, null],
  ['a fast wobble under the minimum', 8, 1, null],
  ['the shortest real flick', 9, 0, 'right'],
])('%s commits to %s', (_label, dx, elapsed, side) => {
  expect(releaseSide(dx, elapsed, WIDTH, DEFAULT_LIMITS)).toBe(side)
})
