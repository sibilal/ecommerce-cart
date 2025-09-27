import React from 'react';
import { Link } from 'react-router-dom';
import CartItem from './CartItem';
import './ShoppingCart.css';
function ShoppingCart({ items, onRemoveItem, onUpdateQuantity, calculateTotal }) {
  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add some products to your cart</p>
        <Link to="/" className="continue-shopping-link"> Continue Shopping </Link>
      </div>
    );
  }
  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Shopping Cart</h2>
      <div className="cart-items"> {items.map(item => ( <CartItem key={item.id} item={item} onRemove={onRemoveItem} onUpdateQuantity={onUpdateQuantity} /> ))}
      </div>
      <div className="cart-summary">
        <div className="cart-total">
          <h3>Total: ${calculateTotal().toFixed(2)}</h3>
        </div>
        <div className="cart-actions"> <Link to="/" className="continue-shopping-link"> ← Continue Shopping </Link>
          <button className="checkout-button"> Proceed to Checkout </button>
        </div>
      </div>
    </div>
  );
}
export default ShoppingCart;