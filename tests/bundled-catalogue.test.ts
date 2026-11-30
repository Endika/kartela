import { expect, it } from 'vitest'
import { bundledCatalogue } from '../src/adapters/bundled-catalogue'

it('serves posters from under the base the site is deployed at', () => {
  const catalogue = bundledCatalogue('/kartela/')
  const film = catalogue.all()[0]!
  expect(catalogue.posterUrl(film)).toBe(`/kartela/posters/${film.poster}`)
})
