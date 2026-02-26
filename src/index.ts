import { createServer } from '~/server'

const app = createServer()

export default {
  ...app,
  port: Number(process.env.PORT || 5088),
}
