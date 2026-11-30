import { expect, it } from 'vitest'
import { seededRandom } from '../src/adapters/seeded-random'
import { shuffle } from '../src/domain/shuffle'

it('shuffles a copy, Fisher–Yates over the whole range', () => {
  const items = [1, 2, 3, 4, 5]
  expect(shuffle(items, seededRandom(1))).toEqual([5, 3, 2, 1, 4])
  expect(items).toEqual([1, 2, 3, 4, 5])
})
