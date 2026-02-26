import { bench, describe } from 'vitest'
import { fetchEcomData } from '~/utils/fetchEcomData'
import parseStock from '~/parseData/stock'
import parseStockV1 from '~/parseData/old/stock.v1'
import parseStockV2 from '~/parseData/old/stock.v2'

const config = {
  time: 1000,
  slice: 1000,
}

const unparsed = await fetchEcomData().then((o) => o.slice(0, config.slice))

describe('uniontransform', () => {
  bench(
    'v3.manual return early',
    () => {
      unparsed.map(parseStock)
    },
    { time: config.time }
  )

  bench(
    'v2.manual',
    () => {
      unparsed.map(parseStockV2)
    },
    { time: config.time }
  )

  bench(
    'v1.zod',
    () => {
      unparsed.map(parseStockV1)
    },
    { time: config.time }
  )
})
