
import React from "react";
import ProductList from "./ProductList";

function App() {
  const products = [
    {
      title: "Laptop",
      price: 800,
      isAvailable: true,
      discount: 10,
      image: "https://via.placeholder.com/150"
    },
    {
      title: "Smartphone",
      price: 500,
      isAvailable: false,
      image: "https://via.placeholder.com/150"
    },
    {
      title: "Headphones",
      price: 50,
      isAvailable: true,
      discount: 5,
      image: "https://via.placeholder.com/150"
    }
  ];

  return (
    <div className="App">
      <h1>🛒 Product Listing</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;
