import { useCartStore } from '../store/cartStore'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import '../styles/cart.css'

export default function Cart() {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore()
  const navigate = useNavigate()

  const handleCheckout = async () => {
    if (items.length === 0) {
      toast.info('Your cart is empty')
      return
    }

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          items: items.map(({ productId, quantity }) => ({ productId, quantity }))
        })
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok || !data.orderId) {
        throw new Error(data.error || 'Checkout failed')
      }
      clearCart()
      navigate(`/order-confirmation/${data.orderId}`)
      toast.success('Order placed successfully!')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Checkout failed')
    }
  }

  return (
    <div className="cart-container">
      <h1 className="cart-title">Shopping Cart</h1>
      {items.length === 0 ? (
        <div className="empty-cart-state">
          <p>Your cart is empty</p>
          <button onClick={() => navigate('/')} className="checkout-btn" style={{ width: 'auto', padding: '0.75rem 2rem' }}>
            Go Shopping
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map(item => (
              <div key={item.productId} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <h3 className="item-name">{item.name}</h3>
              <p className="item-price">{formatPrice(item.price)}</p>
                  <div className="quantity-controls">
                    <button className="qty-btn" onClick={() => updateQuantity(item.productId, item.quantity - 1)}>−</button>
                    <input
                      type="number"
                      className="qty-input"
                      min={1}
                      value={item.quantity}
                      onChange={(e) => {
                        const quantity = parseInt(e.target.value, 10)
                        if (Number.isNaN(quantity)) return
                        updateQuantity(item.productId, quantity)
                      }}
                    />
                    <button className="qty-btn" onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>
                  </div>
                  <button onClick={() => removeItem(item.productId)} className="remove-btn">Remove</button>
                </div>
                <div className="item-subtotal">
                   <p className="subtotal">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>
            <div className="summary-row">
              <span className="summary-label">Items ({items.length})</span>
              <span className="summary-value">${items.reduce((acc, item) => acc + (item.price * item.quantity), 0).toFixed(2)}</span>
            </div>
            <div className="summary-total">
              <span className="summary-label">Total</span>
              <span className="summary-value">${getTotal().toFixed(2)}</span>
            </div>
            <button onClick={handleCheckout} className="checkout-btn">Checkout</button>
          </div>
        </div>
      )}
    </div>
  )
}
