import { fetchEcomData, type JsonCircular } from '~/utils/fetchEcomData'

type ObjectPaths = Record<string, number>

/**
 * This was the first attempt to visualise the data to see what we're working with.
 * @usage bun src/debug/objectPaths
 */
export function traverseJson(item: JsonCircular) {
  const objectPaths: ObjectPaths = {}
  traverse(item)
  return objectPaths

  function traverse(item: JsonCircular, path: string[] = []) {
    if (item === null) {
      return
    }
    if (Array.isArray(item)) {
      return item.forEach((item) => traverse(item, [...path, '[]']))
    }
    if (typeof item === 'object') {
      return Object.entries(item).forEach(([key, value]) => {
        traverse(value, [...path, key])
      })
    }
    const fullPath = [...path, typeof item].join('.')

    if (!objectPaths[fullPath]) {
      objectPaths[fullPath] = 0
    }
    objectPaths[fullPath]++
  }
}

if (import.meta.main) {
  const paths = await fetchEcomData().then(traverseJson)
  console.log(paths)
  console.log(`${Object.keys(paths).length} different keys`)
}
