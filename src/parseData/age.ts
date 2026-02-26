import type { JsonCircularObject } from '~/utils/fetchEcomData'
import { findMatchingPath } from '~/utils/parseHelpers'
import { sanitise } from '~/utils/sanitiser'
import { allowedTypes } from '~/utils/sanitisers'

export default function parseAge(data: JsonCircularObject) {
  const recommended = parseAgeRecommended(data)
  const min = recommended?.min ?? parseAgeMin(data)
  const max = recommended?.max ?? parseAgeMax(data)

  if (!min || !max) {
    return
  }

  return { min, max }
}

export const parseAgeMin = findMatchingPath<number>({
  sanitiser: allowedTypes('number'),
  paths: [
    ['age', 'min'],
    ['cards', '0', 'minAge'],
  ],
})

export const parseAgeMax = findMatchingPath<number>({
  sanitiser: allowedTypes('number'),
  paths: [
    ['age', 'max'],
    ['cards', '0', 'maxAge'],
  ],
})

const ageRegex = /(\d+)-(\d+)/

export const _parseAgeRecommended = findMatchingPath<number>({
  sanitiser: sanitise([
    allowedTypes('string'),
    (value) => (ageRegex.test(value as string) ? value : undefined),
  ]),
  paths: [['recommendedAge']],
})

export const parseAgeRecommended = (data: JsonCircularObject) => {
  const result = _parseAgeRecommended(data) as string | undefined

  if (result) {
    const matchedAges = result.match(ageRegex)
    return { min: Number(matchedAges![1]), max: Number(matchedAges![2]) }
  }
}
