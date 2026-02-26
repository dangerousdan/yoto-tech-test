import type { JsonCircular, JsonCircularObject } from '~/utils/fetchEcomData'
import { coerceNumber } from '~/utils/parseCoersion'

export default function getStock(data: JsonCircularObject) {
  const allowedTypes = ['number', 'string', 'boolean']

  const paths = getPaths(data, [
    ['stock'],
    ['stockLevel'],
    ['availability', 'stock'],
    ['inventory', 'stockLevel'],
  ])

  // @ts-expect-error this is old. wont-fix I've had enough of types today
  return findMatchingPath({ allowedTypes, paths, coerce: coerceNumber })
}

const getPaths = (
  data: JsonCircularObject,
  paths: string[][]
): JsonCircular[] => {
  return paths.map((path) => {
    return path.reduce((acc, key) => {
      return acc?.[key] as JsonCircularObject
    }, data)
  })
}

type FindMatchingPathConfig = {
  paths: JsonCircular[]
  allowedTypes: string[]
  coerce?: (value: unknown) => number | undefined
}

export const findMatchingPath = (config: FindMatchingPathConfig) => {
  const matched = config.paths.find((value) =>
    config.allowedTypes.includes(typeof value)
  )
  return config.coerce ? config.coerce(matched) : matched
}
