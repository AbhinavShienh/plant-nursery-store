// src/pages/Products.js
import React from "react";
import ProductCard from "../components/ProductCard";
import "./Products.css";

const Products = ({ cart, addToCart }) => {
  const categories = {
    "Aromatic Fragrant Plants": [
      { id: 1, name: "Lavender", price: 20, description: "Calming scent, used in aromatherapy.", image: "/images/lavender.jpg" },
      { id: 2, name: "Jasmine", price: 18, description: "Sweet fragrance, promotes relaxation.", image: "/images/jasmine.jpg" },
      { id: 3, name: "Rosemary", price: 15, description: "Invigorating scent, often used in cooking.", image: "/images/rosemary.jpg" },
      { id: 4, name: "Mint", price: 12, description: "Refreshing herb, used in teas & food.", image: "/images/mint.jpg" },
      { id: 5, name: "Lemon Balm", price: 14, description: "Mild lemon scent, soothing properties.", image: "/images/lemon-balm.jpg" },
      { id: 6, name: "Hyacinth", price: 22, description: "Fragrant spring flower.", image: "/images/hyacinth.jpg" },
    ],
    "Air Purifying Plants": [
      { id: 7, name: "Snake Plant", price: 15, description: "Produces oxygen at night, improves air quality.", image: "/images/snake.jpg" },
      { id: 8, name: "Spider Plant", price: 12, description: "Filters formaldehyde and xylene from air.", image: "/images/spider.jpg" },
      { id: 9, name: "Peace Lily", price: 18, description: "Removes mold spores and purifies air.", image: "/images/peace.jpg" },
      { id: 10, name: "Boston Fern", price: 16, description: "Excellent air humidifier.", image: "/images/boston-fern.jpg" },
      { id: 11, name: "Rubber Plant", price: 20, description: "Absorbs airborne chemicals, easy care.", image: "/images/rubber-plant.jpg" },
      { id: 12, name: "Aloe Vera", price: 14, description: "Purifies air & has healing gel.", image: "/images/aloe-vera.jpg" },
    ],
  };

  return (
    <div className="products-page">
      {Object.keys(categories).map((category) => (
        <div key={category}>
          <h2 style={{ textAlign: "center", marginTop: "30px" }}>{category}</h2>
          <div className="products-container">
            {categories[category].map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inCart={cart.some((item) => item.id === product.id)}
                addToCart={addToCart}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
