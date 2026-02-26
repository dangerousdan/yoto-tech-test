import { bench } from 'vitest'
import * as z from 'zod/mini'
import { fetchEcomData, type JsonCircular } from '~/utils/fetchEcomData'

const config = {
  time: 1000,
  slice: 1000,
}

const unparsed = await fetchEcomData().then((o) => o.slice(0, config.slice))
const Products = z.array(
  z.object({
    uuid: z.coerce.string(),
    handle: z.coerce.string(),
  })
)

bench(
  'parse:zod',
  () => {
    Products.parse(unparsed)
  },
  { time: config.time }
)

const Product = z.object({
  uuid: z.coerce.string(),
  handle: z.coerce.string(),
})

bench(
  'parse:zod-safe',
  () => {
    unparsed
      .map((o) => Product.safeParse(o))
      .filter((r) => r.success)
      .map((o) => o.data)
  },
  { time: config.time }
)

bench(
  'parse:manual',
  () => {
    const toString = (o: JsonCircular) => {
      if (typeof o === 'string') return o
      if (typeof o === 'number') return String(o)
      return undefined
    }

    unparsed.map((item) => {
      return {
        uuid: toString(item.uuid),
        handle: toString(item.handle),
      }
    })
  },
  { time: config.time }
)
