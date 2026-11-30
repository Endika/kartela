import { expect, it } from 'vitest'
import { systemRandom } from '../src/adapters/seeded-random'

it('draws the system numbers in [0, 1)', () => {
  const value = systemRandom()
  expect(value).toBeGreaterThanOrEqual(0)
  expect(value).toBeLessThan(1)
})
