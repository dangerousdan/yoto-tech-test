import { expect, it } from 'vitest'
import parseStock from '~/parseData/stock'
import parseStockV1 from '~/parseData/old/stock.v1'
import parseStockV2 from '~/parseData/old/stock.v2'

const data = [
  {
    stock: 10,
  },
  {
    stockLevel: 20,
  },
  {
    availability: {
      stock: 30,
    },
  },
  {
    inventory: {
      stockLevel: 40,
    },
  },
  {
    missing: true,
  },
  {
    inventory: {
      stockLevel: '50',
    },
  },
  {
    inventory: {
      stockLevel: true,
    },
  },
]

it('manual:can transform union types', () => {
  const result = data.map(parseStock)
  expect(result).toEqual([10, 20, 30, 40, undefined, 50, undefined])
})

it('v2:can transform union types', () => {
  const result = data.map(parseStockV2)
  expect(result).toEqual([10, 20, 30, 40, undefined, 50, 1])
})

it('v1:can transform union types (zod)', () => {
  const result = data.map(parseStockV1)
  expect(result).toEqual([10, 20, 30, 40, undefined, 50, 1])
})
