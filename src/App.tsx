import { useEffect } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import OrderConfirmation from './pages/OrderConfirmation'
import AdminProducts from './pages/AdminProducts'
import AdminUsers from './pages/AdminUsers'
import AdminAds from './pages/AdminAds'
import Navbar from './components/Navbar'

function App() {
  const { user, checkAuth } = useAuthStore()

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {user ? (
          <>
            <Route path="/" element={<><Navbar /><Products /></>} />
            <Route path="/cart" element={<><Navbar /><Cart /></>} />
            <Route path="/orders" element={<><Navbar /><Orders /></>} />
            <Route path="/order-confirmation/:orderId" element={<><Navbar /><OrderConfirmation /></>} />
            {user.role === 'admin' && (
              <>
                <Route path="/admin/products" element={<><Navbar /><AdminProducts /></>} />
                <Route path="/admin/users" element={<><Navbar /><AdminUsers /></>} />
                <Route path="/admin/ads" element={<><Navbar /><AdminAds /></>} />
              </>
            )}
          </>
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </BrowserRouter>
  )
}

export default App
