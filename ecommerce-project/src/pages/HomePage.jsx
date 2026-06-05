import { Header } from '../components/Header'
import './HomePage.css'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { formatMoney } from '../utils/money'
import { Product } from './Product'

export function HomePage () {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
      const loadCart = async () => {
      const response = await axios.get('/api/cart-items?expand=product')
      setCart(response.data)
    }

  useEffect(() => {
    const getHomeData = async () => {
      const response = await axios.get('/api/products')
      setProducts(response.data)
    }
    getHomeData()
  }, [])

  useEffect(() => {
    loadCart()
  }, [])

  return (
    <>
      <title>Ecommerce Project</title>

      <Header cart={cart} loadCart={loadCart()} />

      <div className='home-page'>
        <div className='products-grid'>
          {products.map(product => {
            return (
              <Product key={product.id} product={product} loadCart={loadCart} />
            )
          })}
        </div>
      </div>
    </>
  )
}
