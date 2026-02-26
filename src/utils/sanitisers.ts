import type { JsonCircular } from './fetchEcomData'
import type { SanitiseFn } from './sanitiser'

/**
 * String lookup returns undefined by default. It's better to require afterwards
 * rather than throw then catch
 */
export const requireField = <T extends JsonCircular>(o: T | undefined): T => {
  if (o === undefined) {
    throw new Error(`Missing required field`)
  }
  return o
}

export const allowedTypes =
  <T extends JsonCircular[]>(...types: T): SanitiseFn<T[number]> =>
  (value) => {
    if (types.includes(typeof value)) {
      return value as T[number]
    }
  }
