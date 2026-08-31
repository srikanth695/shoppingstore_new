import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseProductPayload } from './productPayload.js'

test('requires name, description, price, and stock on create', () => {
  assert.throws(() => parseProductPayload({}), { status: 400 })
  const product = parseProductPayload({
    name: ' Milk 1L ',
    description: 'Full cream',
    price: '48.5',
    stock: 12
  })
  assert.equal(product.name, 'Milk 1L')
  assert.equal(product.price, 48.5)
  assert.equal(product.stock, 12)
  assert.equal(product.category, 'General')
  assert.ok(product.image)
})

test('rejects negative stock and allows partial updates', () => {
  assert.throws(() => parseProductPayload({ stock: -1 }, { partial: true }), { status: 400 })
  const patch = parseProductPayload({ stock: 8 }, { partial: true })
  assert.deepEqual(patch, { stock: 8 })
})
