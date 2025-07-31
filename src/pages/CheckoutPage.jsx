import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './CheckoutPage.css';

function CheckoutPage() {
  const { cartItems, dispatch } = useCart();
  const [form, setForm] = useState({ name: '', address: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleQuantityChange = (id, quantity) => {
    if (quantity >= 1) {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
    }
  };

  const handleRemove = id => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  };

  const handleInputChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.address || !form.email) return alert("Please fill all fields.");

    setSubmitted(true);
    dispatch({ type: 'CLEAR_CART' });
  };

  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  if (submitted) {
    return (
      <div className="container">
        <h2>Thank you for your purchase!</h2>
        <p>Order has been placed successfully.</p>
      </div>
    );
  }

  return (
    <div className="checkout-page container">
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-items">
            {cartItems.map(item => (
              <li key={item.id}>
                <img src={item.image} alt={item.name} />
                <div>
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={e => handleQuantityChange(item.id, parseInt(e.target.value))}
                    min="1"
                  />
                  <button onClick={() => handleRemove(item.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>

          <h3>Total: ₹{totalAmount}</h3>

          <h2>Checkout Form</h2>
          <form onSubmit={handleSubmit} className="checkout-form">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="address"
              placeholder="Shipping Address"
              value={form.address}
              onChange={handleInputChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleInputChange}
              required
            />
            <button type="submit">Place Order</button>
          </form>
        </>
      )}
    </div>
  );
}

export default CheckoutPage;
