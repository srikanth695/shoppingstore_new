import { useState, useEffect } from 'react'
import '../styles/orders.css'

interface Order {
  _id: string
  total: number
  status: string
  createdAt: string
  items: Array<{
    productId: string
    name: string
    quantity: number
    price: number
  }>
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      })
      const data = await response.json()
      setOrders(data)
    } catch (error) {
      console.error('Failed to fetch orders:', error)
    }
  }

  return (
    <div className="orders-container">
      <h1>My Orders</h1>
      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <h3>Order #{order._id}</h3>
                <span className="status">{order.status}</span>
              </div>
              <p>Total: ${order.total.toFixed(2)}</p>
              <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
              <div className="order-items">
                <h4>Items:</h4>
                {order.items.map((item, idx) => (
                  <p key={idx}>{item.name} x{item.quantity} - ${(item.price * item.quantity).toFixed(2)}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
