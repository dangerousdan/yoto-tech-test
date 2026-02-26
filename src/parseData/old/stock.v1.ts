import * as z from 'zod'
import type { JsonCircular } from '~/utils/fetchEcomData'

/**
 * Attempt 1. Kept around for benchmarking
 */
export default function getStock(data: JsonCircular) {
  return StockZod.safeParse(data).success
    ? StockZod.safeParse(data).data
    : undefined
}

export const StockZod = z.union([
  z
    .object({
      stock: z.coerce.number(),
    })
    .transform((o) => o.stock),
  z
    .object({
      stockLevel: z.coerce.number(),
    })
    .transform((o) => o.stockLevel),
  z
    .object({
      availability: z.object({
        stock: z.coerce.number(),
      }),
    })
    .transform((o) => o.availability.stock),
  z
    .object({
      inventory: z.object({
        stockLevel: z.coerce.number(),
      }),
    })
    .transform((o) => o.inventory.stockLevel),
])
