import { useAuthStore } from '../store/authStore'
import { useNavigate, Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import CurrencySelector from './CurrencySelector'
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
        <Link to="/" className="nav-logo">
          <span role="img" aria-label="cart">🛒</span>
          <span>ShoppingStore</span>
        </Link>

        <div className="nav-menu">
          <Link to="/" className="nav-link">Products</Link>
          <Link to="/orders" className="nav-link">Orders</Link>
          <Link to="/cart" className="nav-link cart-link">
            Cart
            {items.length > 0 && (
              <span className="cart-count">{items.length}</span>
            )}
          </Link>

          <CurrencySelector />

          {user && (
            <>
              {user.role === 'admin' && (
                <>
                  <Link to="/admin/products" className="nav-link admin-link">Manage Products</Link>
                  <Link to="/admin/users" className="nav-link admin-link">Manage Users</Link>
                </>
              )}
              <span className="user-info">{user.name}</span>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
