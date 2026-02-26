import { parseAll } from '~/parseData'
import {
  coerseArrayToBoolean,
  coerseArrayToNumber,
  coerseArrayToString,
} from '~/utils/parseCoersion'

type Filters = {
  limit: number
  offset: number
  store: string | undefined
  age: number | undefined
  inStock: boolean | undefined
  minPrice: number | undefined
  maxPrice: number | undefined
}

type Value = Record<string, string | string[]>

export const queryValidator = (value: Value): Filters => {
  const limit = coerseArrayToNumber(value.limit) ?? 10
  const offset = coerseArrayToNumber(value.offset) ?? 0
  const store = coerseArrayToString(value.store)
  const inStock = coerseArrayToBoolean(value['in-stock'])
  const age = coerseArrayToNumber(value.age)
  const minPrice = coerseArrayToNumber(value['min-price'])
  const maxPrice = coerseArrayToNumber(value['max-price'])

  return { limit, offset, store, age, inStock, minPrice, maxPrice }
}

export async function getProducts(filters: Filters) {
  let products = await parseAll()

  if (filters.store) {
    products = products.filter((product) => product.store === filters.store)
  }

  if (filters.inStock !== undefined) {
    products = products.filter((product) =>
      filters.inStock ? product.stock > 0 : product.stock <= 0
    )
  }

  if (filters.age) {
    products = products.filter((product) => {
      const hasAge = product.age

      return (
        hasAge &&
        product.age!.min <= filters.age! &&
        product.age!.max >= filters.age!
      )
    })
  }

  if (filters.minPrice) {
    products = products.filter((product) => product.price >= filters.minPrice!)
  }

  if (filters.maxPrice) {
    products = products.filter((product) => product.price <= filters.maxPrice!)
  }

  return products.slice(filters.offset, filters.offset + filters.limit)
}
