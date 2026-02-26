import { coerceNumber } from '~/utils/parseCoersion'
import { findMatchingPath } from '~/utils/parseHelpers'
import { sanitise } from '~/utils/sanitiser'
import { allowedTypes } from '~/utils/sanitisers'

export default findMatchingPath<number>({
  sanitiser: sanitise([allowedTypes('number', 'string'), coerceNumber]),
  paths: [
    ['stock'],
    ['stockLevel'],
    ['availability', 'stock'],
    ['inventory', 'stockLevel'],
  ],
})
