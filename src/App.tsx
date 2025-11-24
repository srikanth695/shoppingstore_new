import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import OrderConfirmation from './pages/OrderConfirmation'
import Navbar from './components/Navbar'

function App() {
  const { token } = useAuthStore()

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {token ? (
          <>
            <Route path="/" element={<><Navbar /><Products /></>} />
            <Route path="/cart" element={<><Navbar /><Cart /></>} />
            <Route path="/orders" element={<><Navbar /><Orders /></>} />
            <Route path="/order-confirmation/:orderId" element={<><Navbar /><OrderConfirmation /></>} />
          </>
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </BrowserRouter>
  )
}

export default App
