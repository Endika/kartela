import { expect, it } from 'vitest'
import { seededRandom, systemRandom } from '../src/adapters/seeded-random'

it('replays the same mulberry32 sequence for a seed', () => {
  const random = seededRandom(1)
  expect([random(), random(), random()]).toEqual([
    0.6270739405881613, 0.002735721180215478, 0.5274470399599522,
  ])
})

it('draws the system numbers in [0, 1)', () => {
  const value = systemRandom()
  expect(value).toBeGreaterThanOrEqual(0)
  expect(value).toBeLessThan(1)
})
