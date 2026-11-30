import { expect, it } from 'vitest'
import { titleOf, type Film } from '../src/domain/film'
import { FILMS } from './support/fakes'

it('titles a film in the chosen language, or in English when that one is missing', () => {
  const film: Film = { ...FILMS[0]!, titles: { ...FILMS[0]!.titles, es: 'Título', eu: '' } }
  expect(titleOf(film, 'es')).toBe('Título')
  expect(titleOf(film, 'eu')).toBe(film.titles.en)
})
