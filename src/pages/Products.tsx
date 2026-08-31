import { useState, useEffect } from 'react'
import { useCartStore } from '../store/cartStore'
import { useCurrency } from '../hooks/useCurrency'
import AdBanner from '../components/AdBanner'
import { toast } from 'react-toastify'
import '../styles/products.css'

interface Product {
  _id: string
  name: string
  price: number
  description: string
  image: string
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])
  const addItem = useCartStore(state => state.addItem)
  const { formatPrice } = useCurrency()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products')
      const data = await response.json()
      setProducts(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch products:', error)
    }
  }

  const handleAddToCart = (product: Product) => {
    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image
    })
    toast.success('Added to cart!')
  }

  return (
    <div className="products-container">
      <AdBanner />
      <h1 className="products-title">Products</h1>
      <div className="products-grid">
        {products.map(product => (
          <div key={product._id} className="product-card">
            <img src={product.image} alt={product.name} />
            <div className="product-card-content">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p className="price">{formatPrice(product.price)}</p>
              <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
