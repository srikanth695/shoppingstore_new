/**
 * Validates and merges items in an order request.
 *
 * @param {Array} items - The array of items from the request body.
 * @returns {Array} An array of merged items with productId and quantity.
 * @throws {Error} If items are invalid or missing.
 */
export function validateAndMergeItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw Object.assign(new Error('Order must include at least one item'), { status: 400 })
  }

  const quantities = new Map()

  for (const item of items) {
    const productId = typeof item?.productId === 'string' ? item.productId.trim() : ''
    const quantity = Number(item?.quantity)

    if (!productId) {
      throw Object.assign(new Error('Each item must include a productId'), { status: 400 })
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw Object.assign(new Error('Each item must have a positive integer quantity'), { status: 400 })
    }

    quantities.set(productId, (quantities.get(productId) || 0) + quantity)
  }

  return [...quantities.entries()].map(([productId, quantity]) => ({ productId, quantity }))
}

/**
 * Builds a priced order from merged items and product catalog.
 *
 * @param {Array} mergedItems - The merged items to be priced.
 * @param {Array} products - The list of products from the database.
 * @returns {Object} An object containing orderItems and total.
 * @throws {Error} If products are not found or insufficient stock.
 */
export function buildPricedOrder(mergedItems, products) {
  const byId = new Map(products.map((product) => [product._id.toString(), product]))

  if (byId.size !== mergedItems.length) {
    throw Object.assign(new Error('One or more products not found'), { status: 400 })
  }

  const orderItems = []
  let total = 0

  for (const line of mergedItems) {
    const product = byId.get(line.productId)
    if (!product) {
      throw Object.assign(new Error('One or more products not found'), { status: 400 })
    }
    if (typeof product.stock === 'number' && product.stock < line.quantity) {
      throw Object.assign(new Error(`Insufficient stock for ${product.name}`), { status: 400 })
    }

    const price = Number(product.price)
    orderItems.push({
      productId: line.productId,
      name: product.name,
      price,
      quantity: line.quantity,
      unit: product.unit || 'pc'
    })
    total += price * line.quantity
  }

  return { orderItems, total }
}
