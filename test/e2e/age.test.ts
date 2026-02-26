import { describe, expect, it } from 'vitest'
import app from '~/index'
import type { getProducts } from '~/server/getProducts'

export type AppType = typeof app

describe('sanitiser', () => {
  it('can get an age range', async () => {
    const query = new URLSearchParams({ age: '9' })
    const res = await app.request(`/products?${query}`)

    expect(res.status).toBe(200)
    expect(res.headers.get('Content-Type')).toBe('application/json')

    const body = (await res.json()) as Awaited<ReturnType<typeof getProducts>>

    expect(body).toBeInstanceOf(Array)
    expect(body.length).toBe(10)

    expect(
      body.every((product) => product.age!.min! <= 9 && product.age!.max! >= 9)
    ).toBe(true)
  })
})
