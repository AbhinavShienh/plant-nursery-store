import React from "react";

export default function CartItem({ item, inc, dec, remove }) {
  return (
    <div className="cart-item">
      <img src={item.img} alt={item.name} className="cart-thumb" />
      <div className="cart-info">
        <h4>{item.name}</h4>
        <div className="unit-price">${item.price}</div>
        <div className="qty-control">
          <button onClick={() => dec(item.id)} className="qty-btn">-</button>
          <span className="qty">{item.qty}</span>
          <button onClick={() => inc(item.id)} className="qty-btn">+</button>
        </div>
        <div className="line-total">Total: ${item.qty * item.price}</div>
        <button className="btn delete" onClick={() => remove(item.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
