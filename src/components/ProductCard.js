// src/components/ProductCard.js
import React from "react";

const ProductCard = ({ product, addToCart, inCart }) => {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <img src={product.image} alt={product.name} width="150" />
      <p style={{ color: "red", fontWeight: "bold" }}>${product.price}</p>
      <p>{product.description}</p>
      <button onClick={() => addToCart(product)} disabled={inCart}>
        {inCart ? "Added to Cart" : "Add to Cart"}
      </button>
    </div>
  );
};

export default ProductCard;
