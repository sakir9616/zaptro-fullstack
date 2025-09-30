import React from "react";
import { Link } from "react-router-dom";
import './sakir.css';

function Navbar() {
  const location = false;

  return (
    <div className="bg-white py-2 shadow-2xl">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4">
        {/* Logo and Address */}
        <div className="flex gap-7 items-center">
          <Link to="/">
            <h1 className="font-bold text-4xl">
              <span className="text-red-500 font-serif">Z</span>aptro
            </h1>
          
            <h2 className="font-bold text-2xl text-pink-500">Shop</h2>
          </Link>

          <div className="flex gap-1 cursor-pointer text-gray-700 items-center">
            <span className="font-semibold">
              {location ? <div>Your Address</div> : "Add Address"}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-6">
          <ul className="flex gap-6 items-center text-xl font-semibold">
            <li className="links">
              <Link to="/">Home</Link>
            </li>
            <li className="links">
              <Link to="/products">Products</Link>
            </li>
            <li className="links">
              <Link to="/about">About</Link>
            </li>
            <li className="links">
              <Link to="/contact">Contact</Link>
            </li>
          </ul>

          {/* Cart */}
          <Link to="/card" className="flex items-center gap-1 text-lg font-medium">
            <span role="img" aria-label="cart">🛒</span>
            <span>Card</span>
          </Link>

          {/* Sign In */}
          <div className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
            <Link to="/login">
              <span>Sign In</span>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Navbar;

