import { useParams, useNavigate } from 'react-router-dom'
import '../styles/confirmation.css'

export default function OrderConfirmation() {
  const { orderId } = useParams()
  const navigate = useNavigate()

  return (
    <div className="confirmation-container">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for your order.</p>
        <p><strong>Order ID:</strong> {orderId}</p>
        <p>Your order has been confirmed and will be shipped soon.</p>
        <div className="action-buttons">
          <button onClick={() => navigate('/')}>Continue Shopping</button>
          <button onClick={() => navigate('/orders')}>View My Orders</button>
        </div>
      </div>
    </div>
  )
}
