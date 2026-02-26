import { fetchEcomData, type JsonCircularObject } from '~/utils/fetchEcomData'
import { coerceString } from '~/utils/parseCoersion'
import { parseCurrency, parsePrice } from './price'
import parseStock from './stock'
import parseAge from './age'
import { requireField } from '~/utils/sanitisers'

export async function parseAll() {
  const unparsed = await fetchEcomData()

  const data = await Promise.all(
    unparsed.map((product) =>
      parseMain(product).catch((e) => {
        console.error(e)
        return undefined
      })
    )
  ).then((data) => data.filter((o) => o !== undefined))

  return data
}

export async function parseSingle(uuid: string) {
  // @TODO parse only uuid
  // we're assuming here that uuid is always correctly formatted
  const unparsed = await fetchEcomData()
  const item = unparsed.find((item) => item.uuid === uuid)

  if (!item) {
    throw new Error('Product not found')
  }

  return parseMain(item)
}

async function parseMain(item: JsonCircularObject) {
  const data = {
    // common
    uuid: requireField(coerceString(item.uuid)),
    handle: requireField(coerceString(item.handle)),
    store: requireField(coerceString(item.store)),
    title: requireField(coerceString(item.title)),
    type: requireField(coerceString(item.type)),

    price: requireField(parsePrice(item)),
    currency: requireField(parseCurrency(item)),
    stock: requireField(parseStock(item)),
    age: parseAge(item),
  }

  return data
}
