import React from 'react';
import ProductCard from './ProductCard';
import './ProductListing.css';
function ProductListing({ products, isLoading, error, onAddToCart }) {
  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }
  if(error){
    return (
      <div className="error-container">
        <p>Something went wrong: {error}</p>
        <button className="retry-button" onClick={() => window.location.reload()}> Try Again </button>
      </div>
    );}
  if(products.length === 0){
    return (
      <div className="no-results">
        <h2>No products found</h2>
        <p>Try adjusting your search or browse all products</p>
      </div>
    );}
  return(
    <div className="products-section">
      <h2 className="section-title">Our Products</h2>
      <div className="products-grid"> {products.map(product =>( <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} /> ))}
      </div>
    </div>
  );
}
export default ProductListing;