import { coerceNumber } from '~/utils/parseCoersion'
import { findMatchingPath } from '~/utils/parseHelpers'
import { sanitise } from '~/utils/sanitiser'
import { allowedTypes } from '~/utils/sanitisers'

export const parsePrice = findMatchingPath<number>({
  sanitiser: sanitise([allowedTypes('number', 'string'), coerceNumber]),
  paths: [['price'], ['price', 'amount'], ['pricing', 'current', 'amount']],
})

export const parseCurrency = findMatchingPath<string>({
  sanitiser: allowedTypes('string'),
  paths: [
    ['currency'],
    ['price', 'currency'],
    ['pricing', 'current', 'currency'],
  ],
})
