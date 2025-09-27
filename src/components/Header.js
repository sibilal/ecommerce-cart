import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
function Header({ itemCount, searchQuery, onSearchChange }) {
  return (
    <header className="site-header">
      <div className="header-content">
        <Link to="/" className="brand-logo">ShopCart</Link>
        <div className="search-container"> <input type="text"placeholder="Search products..." value={searchQuery} onChange={(e) => onSearchChange(e.target.value)} className="search-input"/> </div>
        <Link to="/cart" className="cart-link"> <div className="cart-icon"> <span className="icon-text">🛒</span> {itemCount > 0 && ( <span className="item-count-badge">{itemCount}</span> )}</div> </Link>
      </div>
    </header>
  );
}
export default Header;