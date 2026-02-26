import type { SanitiseFn } from './sanitiser'

/**
 * Also parses boolean value to 1 or 0.
 * if we dont want this, dont include boolean in the allowedTypes array
 */
export const coerceNumber: SanitiseFn<number> = (value) => {
  if (value === undefined) return
  if (typeof value === 'number') {
    return value
  }

  if (['string', 'boolean'].includes(typeof value)) {
    value = Number(value)
    if (!isNaN(value)) return value
  }
}

export const coerceString: SanitiseFn<string> = (value) => {
  if (typeof value === 'string') return value
  if (typeof value === 'number') return String(value)
  if (typeof value === 'boolean') return String(value)
}

/**
 * Http validation
 */
export const coerseArrayToNumber: SanitiseFn<number> = (value) => {
  if (Array.isArray(value)) {
    return coerceNumber(value[0])
  }
  return coerceNumber(value)
}

/**
 * Http validation
 */
export const coerseArrayToString: SanitiseFn<string> = (value) => {
  if (!value) return undefined
  return Array.isArray(value) ? (value[0] as string) : (value as string)
}

/**
 * Http validation
 */
export const coerseArrayToBoolean: SanitiseFn<boolean> = (value) => {
  if (!value) return undefined
  return Array.isArray(value)
    ? (value[0] as string) === 'true'
    : (value as string) === 'true'
}
