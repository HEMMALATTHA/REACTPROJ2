import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
import React from "react";
import ProductList from "./components/ProductList";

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
