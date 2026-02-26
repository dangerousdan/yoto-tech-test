import { describe, expect, it } from 'vitest'
import { coerceNumber } from '~/utils/parseCoersion'
import { sanitise } from '~/utils/sanitiser'
import { allowedTypes } from '~/utils/sanitisers'

describe('sanitiser', () => {
  it('can run a sequence of functions', () => {
    const types = allowedTypes('number', 'string')
    const v1 = sanitise<number>([types, coerceNumber])

    expect(v1('3')).toBe(3)
    expect(v1('0')).toBe(0)
  })

  it('can reject types', () => {
    const types = allowedTypes('number')
    const v1 = sanitise([types, coerceNumber])

    expect(v1('3')).toBeUndefined()
    expect(v1(0)).toBe(0)
  })
})
