import { fetchEcomData } from '~/utils/fetchEcomData'
import { traverseJson } from './objectPaths'
import picocolors from 'picocolors'

const implemented = [
  '[].uuid.string',
  '[].handle.string',
  '[].store.string',
  '[].title.string',
  '[].type.string',
  // price & stock
  '[].price.number',
  '[].price.amount.number',
  '[].pricing.current.amount.number',
  '[].currency.string',
  '[].price.currency.string',
  '[].pricing.current.currency.string',
  '[].stock.number',
  '[].stockLevel.number',
  '[].availability.stock.number',
  '[].inventory.stockLevel.number',
  // age
  '[].age.min.number',
  '[].age.max.number',
  '[].cards.[].minAge.number',
  '[].cards.[].maxAge.number',
  '[].recommendedAge.string',
]

/**
 * Data grouped by path length, as this is the order we'll tackle them in
 */
if (import.meta.main) {
  const paths = await fetchEcomData().then(traverseJson)
  const groupedByLength = Object.groupBy(
    Object.keys(paths),
    (o) => o.split('.').length
  )

  Object.values(groupedByLength).forEach((o) => {
    o!.toSorted().forEach((o) => {
      const color = implemented.includes(o) ? picocolors.green : picocolors.red
      console.log(color(o))
    })
    console.log('')
  })
}
