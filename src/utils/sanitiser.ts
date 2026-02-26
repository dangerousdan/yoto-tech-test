/**
 * A validator will perform checks on the data.
 * It also needs to modify the data, eg: coercing.
 *
 * Validators return undefined if the valud is rejected.
 *
 * So an array of them can be passed into the findMatchingPaths function
 * and they can be processed in a reducer (so they can be modified).
 */

import type { JsonCircular } from './fetchEcomData'

type Jsc = JsonCircular

export type SanitiseFn<T extends Jsc = Jsc> = (value: Jsc) => T | undefined

export const sanitise =
  <T extends Jsc>(fns: SanitiseFn<Jsc>[]): SanitiseFn<T> =>
  // @ts-expect-error @TODO the outer types work
  (item) => {
    let result = item

    for (const fn of fns) {
      result = fn(item)
      if (result === undefined) {
        // return early as soon as one fails
        break
      }
    }
    return result
  }
