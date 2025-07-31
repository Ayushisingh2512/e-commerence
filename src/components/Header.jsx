import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

function Header() {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="header">
      <div className="container">
        <h1><Link to="/">MyStore</Link></h1>
        <nav>
          <Link to="/checkout">Cart ({totalItems})</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
