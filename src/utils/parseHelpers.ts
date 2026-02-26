import type { JsonCircular, JsonCircularObject } from './fetchEcomData'
import { type SanitiseFn } from './sanitiser'

type FindMatchingPathConfig = {
  paths: string[][]
  sanitiser?: SanitiseFn
}

/**
 * Finds the first path that matches the allowed types
 *
 * Resolves paths one at a time, stops early
 * Returns undefined, its up to the calling function to decide if thats okay
 *
 * @TODO types dont propogate through this correctly. The `as T` is being used as
 * as escape hatch but it should be inferred from the sanitiser
 */
export const findMatchingPath =
  <T extends JsonCircular>(config: FindMatchingPathConfig) =>
  (data: JsonCircularObject) => {
    for (const path of config.paths) {
      const unsanitisedValue = resolvePath(data, path)

      if (unsanitisedValue === undefined) {
        continue
      }

      const value = config.sanitiser
        ? config.sanitiser(unsanitisedValue)
        : unsanitisedValue

      if (value !== undefined) {
        return value as T
      }
    }
  }

/**
 * Helps to narrow types of an object without asserting
 *
 * avoids `((data?.foo as JsonCircularObject)?.bar as JsonCircularObject)?.baz`
 */
const resolvePath = (
  data: JsonCircularObject,
  path: string[]
): JsonCircular => {
  return path.reduce((acc, key) => {
    return acc?.[key] as JsonCircularObject
  }, data)
}
