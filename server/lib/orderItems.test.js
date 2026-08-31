import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateAndMergeItems, buildPricedOrder } from './orderItems.js'

test('rejects empty or missing items', () => {
  assert.throws(() => validateAndMergeItems([]), { status: 400 })
  assert.throws(() => validateAndMergeItems(undefined), { status: 400 })
})

test('rejects non-positive quantities', () => {
  assert.throws(
    () => validateAndMergeItems([{ productId: 'abc', quantity: 0 }]),
    { status: 400 }
  )
  assert.throws(
    () => validateAndMergeItems([{ productId: 'abc', quantity: 1.5 }]),
    { status: 400 }
  )
})

test('merges duplicate product lines', () => {
  const merged = validateAndMergeItems([
    { productId: 'p1', quantity: 2 },
    { productId: 'p1', quantity: 3 }
  ])
  assert.deepEqual(merged, [{ productId: 'p1', quantity: 5 }])
})

test('prices orders from catalog, not client values', () => {
  const merged = validateAndMergeItems([
    { productId: 'p1', quantity: 2, price: 0.01 }
  ])
  const { orderItems, total } = buildPricedOrder(merged, [
    { _id: 'p1', name: 'Mug', price: 10, stock: 5 }
  ])
  assert.equal(total, 20)
  assert.equal(orderItems[0].price, 10)
  assert.equal(orderItems[0].name, 'Mug')
})

test('rejects unknown products and oversell', () => {
  assert.throws(
    () => buildPricedOrder([{ productId: 'missing', quantity: 1 }], []),
    { status: 400 }
  )
  assert.throws(
    () => buildPricedOrder(
      [{ productId: 'p1', quantity: 3 }],
      [{ _id: 'p1', name: 'Mug', price: 10, stock: 2 }]
    ),
    { message: /Insufficient stock/ }
  )
})
