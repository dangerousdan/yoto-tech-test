import { Hono } from 'hono/tiny'
import { compress } from 'hono/compress'
import { getProduct } from './getProduct'
import { getProducts, queryValidator } from './getProducts'
import { validator } from 'hono/validator'

export const createServer = () => {
  const app = new Hono()

  app
    .use(compress())
    .get('/products', validator('query', queryValidator), async (c) => {
      const query = c.req.valid('query')
      const product = await getProducts(query)
      return c.json(product)
    })
    .get('/products/:id', async (c) => {
      const id = c.req.param('id')
      const product = await getProduct(id)
      return c.json(product)
    })

  return app
}
