import { useAuthStore } from '../store/authStore'
import { useNavigate, Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import '../styles/navbar.css'

export default function Navbar() {
  const { logout, user } = useAuthStore()
  const { items } = useCartStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">🛒 ShoppingStore</Link>
        <div className="nav-menu">
          <Link to="/" className="nav-link">Products</Link>
          <Link to="/orders" className="nav-link">Orders</Link>
          <Link to="/cart" className="nav-link">
            Cart <span className="cart-count">{items.length}</span>
          </Link>
          <span className="user-info">{user?.name}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </div>
    </nav>
  )
}
