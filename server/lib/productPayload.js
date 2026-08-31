const DEFAULT_IMAGE = 'https://placehold.co/400x300?text=Grocery'

function httpError(message, status = 400) {
  return Object.assign(new Error(message), { status })
}

export function parseProductPayload(body, { partial = false } = {}) {
  const result = {}

  if (!partial || body.name !== undefined) {
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    if (!name) throw httpError('Name is required')
    result.name = name
  }

  if (!partial || body.description !== undefined) {
    const description = typeof body.description === 'string' ? body.description.trim() : ''
    if (!description) throw httpError('Description is required')
    result.description = description
  }

  if (!partial || body.price !== undefined) {
    const price = Number(body.price)
    if (!Number.isFinite(price) || price < 0) {
      throw httpError('Price must be a number 0 or greater')
    }
    result.price = price
  }

  if (!partial || body.stock !== undefined) {
    const stock = Number(body.stock)
    if (!Number.isInteger(stock) || stock < 0) {
      throw httpError('Stock must be a whole number 0 or greater')
    }
    result.stock = stock
  }

  if (!partial || body.image !== undefined) {
    const image = typeof body.image === 'string' ? body.image.trim() : ''
    result.image = image || DEFAULT_IMAGE
  }

  if (!partial || body.sku !== undefined) {
    result.sku = typeof body.sku === 'string' ? body.sku.trim() : ''
  }

  if (!partial || body.category !== undefined) {
    const category = typeof body.category === 'string' ? body.category.trim() : ''
    result.category = category || 'General'
  }

  if (!partial || body.unit !== undefined) {
    const unit = typeof body.unit === 'string' ? body.unit.trim() : ''
    result.unit = unit || 'pc'
  }

  return result
}
