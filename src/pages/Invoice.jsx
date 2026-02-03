import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

export default function Invoice() {
  const { cart } = useContext(CartContext)
  const total = cart.reduce((s, i) => s + i.price, 0)

  return (
    <div className="container">
      <h2>Invoice</h2>
      {cart.map((i, idx) => <p key={idx}>{i.name} - ₹ {i.price}</p>)}
      <hr />
      <h3>Grand Total: ₹ {total}</h3>
    </div>
  )
}
