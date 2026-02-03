import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div className="navbar">
      <h2>Amazon UI</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
      </div>
    </div>
  )
}
