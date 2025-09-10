import React from "react";
import { Link } from "react-router-dom";
import "./Cart.css";

export default function Cart({ cart, setCart }) {
  // Increase quantity
  const increaseQty = (product) => {
    setCart(
      cart.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  // Decrease quantity
  const decreaseQty = (product) => {
    setCart(
      cart.map((item) =>
        item.id === product.id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  // Delete item
  const removeItem = (product) => {
    setCart(cart.filter((item) => item.id !== product.id));
  };

  // Total cart amount
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="cart-container">
      <h2>Total Cart Amount: ${totalAmount}</h2>

      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="item-details">
              <h3>{item.name}</h3>
              <p>${item.price}</p>
              <div className="qty-controls">
                <button onClick={() => decreaseQty(item)}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => increaseQty(item)}>+</button>
              </div>
              <p>Total: ${item.price * item.qty}</p>
              <button className="delete-btn" onClick={() => removeItem(item)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-actions">
        <Link to="/products">
          <button className="btn">Continue Shopping</button>
        </Link>
        <button className="btn checkout">Checkout</button>
      </div>
    </div>
  );
}
