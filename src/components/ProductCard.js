import React from 'react';
import './ProductCard.css';
function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />
      </div>
      <div className="product-details">
        <h3 className="product-name">{product.title}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <p className="product-description">{product.description}</p>
        <button className="add-to-cart-button" onClick={() => onAddToCart(product)}> Add to Cart </button>
      </div>
    </div>
  );
}
export default ProductCard;