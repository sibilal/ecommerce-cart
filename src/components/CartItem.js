import React from 'react';
import './CartItem.css';
function CartItem({ item, onRemove, onUpdateQuantity }) {
  return (
    <div className="cart-item">
      <div className="item-image">
        <img src={item.image} alt={item.title} />
      </div>
      <div className="item-details">
        <h3 className="item-name">{item.title}</h3>
        <p className="item-price">${item.price.toFixed(2)}</p>
      </div>
      <div className="item-actions">
        <div className="quantity-controls">
          <button className="quantity-button" onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}> - </button>
          <span className="quantity">{item.quantity}</span>
          <button className="quantity-button"onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}> + </button>
        </div>
        <button className="remove-button"onClick={() => onRemove(item.id)}> Remove </button>
      </div>
      <div className="item-total">
        ${(item.price * item.quantity).toFixed(2)}
      </div>
    </div>
  );
}
export default CartItem;