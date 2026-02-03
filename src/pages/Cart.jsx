import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { cart } = useContext(CartContext)
  const total = cart.reduce((s, i) => s + i.price, 0)

  return (
    <div className="container">
      <h2>Cart Items</h2>
      {cart.length === 0 ? <p>No items in cart</p> : (
        <>
          <ul>
            {cart.map((i, idx) => <li key={idx}>{i.name} - ₹ {i.price}</li>)}
          </ul>
          <h3>Total: ₹ {total}</h3>
          <Link to="/invoice"><button>Generate Invoice</button></Link>
        </>
      )}
    </div>
  )
}
