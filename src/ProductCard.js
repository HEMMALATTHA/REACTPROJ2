import React from "react";
import "./ProductCard.css"; // optional for styling

const ProductCard = ({ title, price, isAvailable, discount = 0, image }) => {
  return (
    <div className="product-card">
      <img src={image} alt={title} className="product-img" />
      <h2>{title}</h2>
      <p>Price: ${price}</p>
      {discount > 0 && <p className="discount">Discount: {discount}%</p>}

      {isAvailable ? (
        <p className="available">✅ Available</p>
      ) : (
        <p className="out-of-stock">❌ Out of Stock</p>
      )}
    </div>
  );
};

export default ProductCard;
