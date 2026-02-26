import fs from 'node:fs/promises'
import path from 'node:path'

export type JsonPrimitive = string | number | boolean | null | undefined
export type JsonCircular =
  | JsonPrimitive
  | JsonCircular[]
  | { [key: string]: JsonCircular }
export type JsonCircularObject = { [key: string]: JsonCircular }

type FetchConfig = {
  from?: number
  to?: number
}

/**
 * Load the data and return the products Array
 * @throws if file not found or JSON parse error or invalid data format
 *
 * @note this is a massive bottleneck req/s are about 25x faster without re-reading this file
 */
export async function fetchEcomData(
  config?: FetchConfig
): Promise<JsonCircularObject[]> {
  const dataSource =
    process.argv[2] ??
    path.join(process.cwd(), 'ref/products_1000_mixed_schema.json')

  await fs.access(dataSource).catch(() => {
    throw new Error(`File not found: ${dataSource}`)
  })

  return fs
    .readFile(dataSource, 'utf8')
    .then(JSON.parse)
    .then((data) => {
      if (!data.products || !Array.isArray(data.products)) {
        throw new Error('Invalid data format')
      }
      return data.products.slice(config?.from ?? 0, config?.to ?? Infinity)
    })
}
