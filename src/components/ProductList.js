import React, { useState } from "react";
import Product from "./Product";
import productsData from "../data/products";

const ProductList = () => {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <div>
      <h2>Products</h2>
      <div className="product-list">
        {productsData.map((p) => (
          <Product key={p.id} product={p} onAddToCart={handleAddToCart} />
        ))}
      </div>
      <div className="cart">
        <h3>Cart ({cart.length})</h3>
        {cart.map((item, idx) => (
          <div key={idx}>{item.name}</div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
