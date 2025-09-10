import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Header from "./components/Header";

function App() {
  const [cart, setCart] = useState([]);

  
  const addToCart = (product) => {
    if (!cart.find((item) => item.id === product.id)) {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };


  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <Router>
      {/*  pass totalItems instead of cart.length */}
      <Header cartCount={totalItems} />  

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/products"
          element={<Products cart={cart} addToCart={addToCart} />}
        />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
      </Routes>
    </Router>
  );
}

export default App;
