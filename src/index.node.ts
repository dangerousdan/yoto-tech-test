import { createServer } from './server'
import { serve } from '@hono/node-server'

const app = createServer()

const port = Number(process.env.PORT || 5088)

serve({
  fetch: app.fetch,
  port,
})

console.log(`Server running on port ${port}`)
