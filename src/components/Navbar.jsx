import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-brand-navy">SejjoParts</Link>

        <div className="flex items-center gap-4">
          <Link to="/products" className="text-sm text-gray-700 hover:text-brand-navy">Products</Link>
          <Link to="/cart" className="text-sm text-gray-700 hover:text-brand-navy">Cart</Link>
          <Link to="/login" className="px-3 py-1 rounded border border-brand-navy text-brand-navy text-sm">Login</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
