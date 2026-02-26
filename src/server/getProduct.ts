import { HTTPException } from 'hono/http-exception'
import { parseSingle } from '~/parseData'

export async function getProduct(id: string) {
  return parseSingle(id).catch(() => {
    throw new HTTPException(404, { message: 'Product not found' })
  })
}
