import { parseAll, parseSingle } from '~/parseData'

const uuid = process.argv[2]

/**
 * @usage bun src/cli {uuid?}
 */
if (uuid) {
  const product = await parseSingle(uuid)
  console.log(product)
} else {
  const products = await parseAll()
  console.log(products)
}
